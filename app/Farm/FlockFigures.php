<?php

namespace App\Farm;

use App\Calc\Calc;
use App\Models\Batch;
use App\Models\LedgerBalance;
use App\Models\LedgerLine;
use App\Models\Reading;

/** The figures of a batch, running or finished, from the ledgers. */
final class FlockFigures
{
    public static function of(Batch $batch, string $today): array
    {
        $about = ['batch_id' => $batch->id];
        $birds = fn (string $account) => Ledger::balance('birds', $account, $about);
        $left = $birds('shed');
        $feed = Ledger::total('stock', 'used', $about);
        $costs = LedgerBalance::where('ledger', 'money')->where('account', 'batch')->where($about)->groupBy('grade')
            ->selectRaw('grade, SUM(qty) AS total')->pluck('total', 'grade')->map(fn ($v) => (int) $v)->all();
        $cost = array_sum($costs);
        $income = -Ledger::total('money', 'income', $about);
        $soldG = (int) Reading::where('metric', 'sold_g')->where($about)->where('void', false)->sum('value');
        $last = Reading::where('metric', 'weight')->where($about)->where('void', false)->orderByDesc('work_date')->orderByDesc('id')->first();
        $liveG = $left * ($last->value ?? 0);
        $weight = $soldG + $liveG;
        $age = Calc::ageDays($batch->placed_on, $batch->closed_on ?? $today);
        // The weight is known only from the last weighing or sale. Feed and days after it would make a running batch look worse than it is.
        $soldOn = Reading::where('metric', 'sold_g')->where($about)->where('void', false)->max('work_date');
        $basis = $left > 0 ? max($last?->work_date, $soldOn) : null;
        $after = fn (string $ledger, array $accounts) => $basis === null ? 0
            : (int) LedgerLine::where('ledger', $ledger)->whereIn('account', $accounts)->where($about)->where('work_date', '>', $basis)->sum('qty');
        $feedThen = $feed - $after('stock', ['used']);
        $weightThen = $soldG + ($left + $after('birds', ['dead', 'culled'])) * ($last->value ?? 0);
        $ageThen = $basis === null ? $age : Calc::ageDays($batch->placed_on, $basis);
        // When all are sold, the weight that was paid for is known without any weighing before.
        $known = ($last !== null || ($left === 0 && $soldG > 0)) && $ageThen > 0;

        $eggs = LedgerBalance::where('ledger', 'eggs')->whereIn('account', ['laid', 'store'])->where($about)->where('qty', '!=', 0)->get();
        $lay = $eggs->isEmpty() ? null : self::layFrom($batch);
        $before = fn (string $ledger, string $account) => (int) LedgerLine::where('ledger', $ledger)->where('account', $account)->where($about)->where('work_date', '<', $lay)->sum('qty');

        return [
            'age_days' => $age, 'placed' => $batch->placed, 'left' => $left,
            'dead' => $birds('dead'), 'culled' => $birds('culled'), 'sold' => $birds('sold'), 'moved' => $birds('moved'),
            'death_x10' => Calc::ratio([$birds('dead'), 1000], max(1, $batch->placed)),
            'avg_g' => $last?->value, 'avg_on' => $last?->work_date, 'sold_g' => $soldG, 'live_g' => $liveG,
            'basis_on' => $basis, 'feed_g' => $feed,
            'fcr_x100' => $known ? Calc::fcrX100($feedThen, $weightThen) : null, 'epef' => $known ? Calc::epef($batch->placed, $weightThen, $ageThen, $feedThen) : null,
            'costs_p' => $costs, 'cost_p' => $cost, 'income_p' => $income, 'profit_p' => $income - $cost,
            'cost_per_kg_p' => Calc::costPerKg($cost, $weight),
            // What the birds still here have to bring, after what the sold ones brought.
            'no_loss_price_p' => $liveG > 0 ? Calc::costPerKg(max(0, $cost - $income), $liveG) : null,
            'eggs' => -(int) $eggs->where('account', 'laid')->sum('qty'), 'egg_store' => (object) $eggs->where('account', 'store')->pluck('qty', 'grade')->all(),
            // The day of the first eggs, the hens there were then, and what they had cost until then.
            'lay_from' => $lay, 'lay_hens' => $lay === null ? null : ($before('birds', 'shed') ?: $batch->placed),
            'rear_p' => $batch->plan['rear_p'] ?? ($lay === null ? null : $before('money', 'batch')),
        ];
    }

    private static function layFrom(Batch $batch): ?string
    {
        return LedgerLine::where('ledger', 'eggs')->where('account', 'laid')->where('batch_id', $batch->id)->groupBy('work_date')->havingRaw('SUM(qty) < 0')
            ->orderBy('work_date')->value('work_date');
    }

    /** What a finished batch is compared by later on: its weighings, its feeds, and what was seen on the dead. */
    public static function story(Batch $batch): array
    {
        $weights = Reading::where('metric', 'weight')->where('batch_id', $batch->id)->where('void', false)->orderBy('id')->get()
            ->mapWithKeys(fn ($r) => [Calc::ageDays($batch->placed_on, $r->work_date) => $r->value])->sortKeys();
        $feeds = LedgerBalance::where('ledger', 'stock')->where('account', 'used')->where('batch_id', $batch->id)->whereNotNull('item_id')->where('qty', '>', 0)->pluck('qty', 'item_id');

        return ['weights' => $weights->map(fn ($g, $day) => [$day, $g])->values()->all(), 'feeds' => (object) $feeds->all(), 'signs' => (object) DayBook::signs([$batch->id])];
    }
}
