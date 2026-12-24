<?php

namespace App\Farm;

use App\Calc\Calc;
use App\Models\LedgerLine;
use App\Models\Operation;
use App\Models\Reading;
use Illuminate\Database\Eloquent\Builder;

/** The farm day by day, read from the ledgers. */
final class DayBook
{
    /** How far back the daily entries go in the state. Weighings go back to the first day, for the line of the flock. */
    private const DAYS = 60;

    /**
     * @param  list<string>  $batches
     * @return array<string, list<array>> for each batch its days, oldest first
     */
    public static function flocks(array $batches, string $today): array
    {
        if ($batches === []) {
            return [];
        }
        $from = Calc::addDays($today, -self::DAYS);
        $book = [];
        $put = function (string $batch, string $on, string $what, int|bool $value) use (&$book) {
            $book[$batch][$on] ??= ['on' => $on, 'written' => false];
            $book[$batch][$on][$what] = $value;
        };
        $lines = self::lines()->whereIn('batch_id', $batches)->where('work_date', '>=', $from)
            ->where(fn ($q) => $q->where(fn ($q) => $q->where('ledger', 'birds')->whereIn('account', ['dead', 'culled']))
                ->orWhere(fn ($q) => $q->where('ledger', 'stock')->where('account', 'used'))
                ->orWhere(fn ($q) => $q->where('ledger', 'eggs')->where('account', 'laid')))
            ->groupBy('batch_id', 'work_date', 'ledger', 'account')->selectRaw('batch_id, work_date, ledger, account, SUM(qty) AS total')->get();
        foreach ($lines as $l) {
            $what = ['birds' => $l->account, 'stock' => 'feed_g', 'eggs' => 'eggs'][$l->ledger];
            if ((int) $l->total !== 0) {
                $put($l->batch_id, $l->work_date, $what, abs((int) $l->total));
            }
        }
        $names = ['water' => 'water_ml', 'temp' => 'temp_c10', 'weight' => 'weight_g'];
        $readings = Reading::whereIn('batch_id', $batches)->where('void', false)->whereIn('metric', array_keys($names))
            ->where(fn ($q) => $q->where('metric', 'weight')->orWhere('work_date', '>=', $from))->orderBy('id')->get();
        foreach ($readings as $r) {
            // Two people wrote water for one shed as separate entries: it adds up. Of weight and temperature the last one counts.
            $before = $r->metric === 'water' ? ($book[$r->batch_id][$r->work_date]['water_ml'] ?? 0) : 0;
            $put($r->batch_id, $r->work_date, $names[$r->metric], $before + $r->value);
        }
        foreach (Operation::where('type', 'batch.daily')->where('status', 'done')->where('work_date', '>=', $from)->whereNotNull('spot')->get(['spot', 'work_date']) as $o) {
            $batch = explode(':', $o->spot)[1];
            if (in_array($batch, $batches, true)) {
                $put($batch, $o->work_date, 'written', true);
            }
        }
        foreach ($book as &$days) {
            ksort($days);
            $days = array_values($days);
        }

        return $book;
    }

    /**
     * The milkings of the last two weeks, as they were written.
     *
     * @param  ?list<string>  $only  the cows this person may see, or null for all
     */
    public static function milk(string $today, ?array $only): array
    {
        $list = [];
        foreach (Operation::where('type', 'milk.record')->where('status', 'done')->where('work_date', '>', Calc::addDays($today, -14))->orderBy('id')->get() as $o) {
            $key = "{$o->work_date} {$o->data['session']}";
            $list[$key] ??= ['on' => $o->work_date, 'session' => $o->data['session'], 'cows' => [], 'total_ml' => 0];
            foreach ($o->data['cows'] ?? [] as $cow) {
                if ($only === null || in_array($cow['animal_id'], $only, true)) {
                    $list[$key]['cows'][$cow['animal_id']] = $cow['ml'];
                }
            }
            $list[$key]['total_ml'] += $only === null ? ($o->data['total_ml'] ?? 0) : 0;
        }
        ksort($list);

        return array_map(fn ($m) => ['cows' => (object) $m['cows']] + $m, array_values($list));
    }

    /** @return array<string, int> what of each thing goes in a day, over the days of the last week on which some of it was used */
    public static function usePerDay(string $today): array
    {
        return LedgerLine::where('ledger', 'stock')->where('account', 'used')->whereNotNull('item_id')->where('work_date', '>', Calc::addDays($today, -7))
            ->groupBy('item_id')->selectRaw('item_id, SUM(qty) AS total, COUNT(DISTINCT work_date) AS days')->get()
            ->mapWithKeys(fn ($l) => [$l->item_id => Calc::ratio([(int) $l->total], (int) $l->days)])->all();
    }

    /** Costs and income of a span of days. */
    public static function span(string $from, string $to): array
    {
        $sum = self::lines()->where('ledger', 'money')->whereBetween('work_date', [$from, $to])->whereIn('account', ['batch', 'animal', 'shared', 'income'])
            ->groupBy('account')->selectRaw('account, SUM(qty) AS total')->pluck('total', 'account')->map(fn ($v) => (int) $v);

        return ['cost_p' => $sum->except('income')->sum(), 'income_p' => -($sum['income'] ?? 0)];
    }

    /** One day of the whole farm, for the message of the evening. */
    public static function day(string $on, bool $money): array
    {
        $sum = self::lines()->where('work_date', $on)->groupBy('ledger', 'account')->selectRaw('ledger, account, SUM(qty) AS total')->get()
            ->mapWithKeys(fn ($l) => ["{$l->ledger}.{$l->account}" => (int) $l->total]);
        $of = fn (string ...$keys) => array_sum(array_map(fn ($k) => $sum[$k] ?? 0, $keys));

        return ['on' => $on, 'dead' => $of('birds.dead'), 'culled' => $of('birds.culled'), 'feed_g' => $of('stock.used'), 'eggs' => -$of('eggs.laid'), 'milk_ml' => -$of('milk.cow'),
            // Costs that move between a batch and the shared costs cancel out here, so none counts twice.
        ] + ($money ? ['cost_p' => $of('money.batch', 'money.animal', 'money.shared'), 'income_p' => -$of('money.income')] : []);
    }

    /**
     * Without what a batch brought along from the time before the farm began with the app: that is a total, and no day of its own.
     */
    private static function lines(): Builder
    {
        return LedgerLine::where(fn ($q) => $q->where(fn ($q) => $q->where('ledger', 'money')->where(fn ($q) => $q->whereNull('grade')->orWhere('grade', '!=', 'before')))
            ->orWhere(fn ($q) => $q->where('ledger', '!=', 'money')->whereNotIn('operation_id', Operation::where('type', 'batch.place')->select('id'))));
    }
}
