<?php

namespace App\Farm;

use App\Calc\Calc;
use App\Models\Batch;
use App\Models\LedgerBalance;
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

        return [
            'age_days' => $age, 'placed' => $batch->placed, 'left' => $left,
            'dead' => $birds('dead'), 'culled' => $birds('culled'), 'sold' => $birds('sold'), 'moved' => $birds('moved'),
            'death_x10' => Calc::ratio([$birds('dead'), 1000], max(1, $batch->placed)),
            'avg_g' => $last?->value, 'avg_on' => $last?->work_date, 'sold_g' => $soldG, 'live_g' => $liveG,
            'feed_g' => $feed, 'fcr_x100' => Calc::fcrX100($feed, $weight), 'epef' => Calc::epef($batch->placed, $weight, $age, $feed),
            'costs_p' => $costs, 'cost_p' => $cost, 'income_p' => $income, 'profit_p' => $income - $cost,
            'cost_per_kg_p' => Calc::costPerKg($cost, $weight),
            // What the birds still here have to bring, after what the sold ones brought.
            'no_loss_price_p' => $liveG > 0 ? Calc::costPerKg(max(0, $cost - $income), $liveG) : null,
        ];
    }
}
