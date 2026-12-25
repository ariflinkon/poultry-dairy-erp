<?php

namespace App\Farm;

use App\Calc\Calc;
use App\Models\AppSetting;
use App\Models\Batch;
use App\Models\Farm;
use App\Models\LedgerLine;

/**
 * How farms that agreed to it do on average (F129). Each farm is worked out inside its own walls and gives one number for each
 * figure; what is kept is the average alone, without a farm, and only when enough farms stand behind it.
 */
final class Averages
{
    public const LEAST_FARMS = 20;

    private const BATCH = ['fcr_x100', 'death_x10', 'epef', 'cost_per_kg_p', 'profit_each_p'];

    /** Once a week: a farm that joins or leaves cannot be guessed from one day to the next. */
    public static function renew(): void
    {
        $today = Calc::dhakaDate(now()->timestamp);
        $all = [];
        foreach (Farm::whereNull('sample')->where('settings->share_figures', true)->pluck('id') as $id) {
            foreach (app(CurrentFarm::class)->run($id, fn () => self::own($today)) as $kind => $figures) {
                foreach ($figures as $figure => $value) {
                    $all[$kind][$figure][] = $value;
                }
            }
        }
        $rows = [];
        foreach ($all as $kind => $figures) {
            foreach ($figures as $figure => $values) {
                if (count($values) >= self::LEAST_FARMS) {
                    $rows[$kind][$figure] = self::average($values);
                }
            }
        }
        AppSetting::keep('averages', ['on' => $today, 'rows' => $rows]);
    }

    /** The tenth at each end is left out, so that one wrong entry does not pull the average along. */
    private static function average(array $values): int
    {
        sort($values);
        $cut = intdiv(count($values), 10);
        $kept = array_slice($values, $cut, count($values) - 2 * $cut);

        return Calc::ratio([array_sum($kept)], count($kept));
    }

    /**
     * The figures of the farm that is signed in: finished batches of a year, laying hens and cows in milk of thirty days.
     *
     * @return array<string, array<string, int>> by kind
     */
    public static function own(string $today): array
    {
        $own = [];
        foreach (Batch::where('state', 'closed')->where('closed_on', '>', Calc::addDays($today, -365))->get()->groupBy('kind') as $kind => $batches) {
            foreach (self::BATCH as $figure) {
                $values = $batches->map(fn ($b) => $figure === 'profit_each_p' ? Calc::ratio([$b->snapshot['profit_p']], max(1, $b->snapshot['placed'])) : $b->snapshot[$figure])->filter(fn ($v) => $v !== null);
                // Hens are not judged by the feed for a kilogram of meat.
                if ($values->isNotEmpty() && ($figure === 'death_x10' || $batches->every(fn ($b) => ($b->snapshot['eggs'] ?? 0) === 0))) {
                    $own[$kind][$figure] = Calc::ratio([$values->sum()], $values->count());
                }
            }
        }
        $from = Calc::addDays($today, -30);
        foreach (Batch::whereIn('state', ['running', 'selling'])->get()->groupBy('kind') as $kind => $batches) {
            $eggs = $days = 0;
            foreach ($batches as $b) {
                $lay = LedgerLine::where('ledger', 'eggs')->where('account', 'laid')->where('batch_id', $b->id)->min('work_date');
                foreach ($lay === null ? [] : DayBook::layWeeks($b->id, $b->placed_on, $lay, Calc::addDays($today, -1)) as $w) {
                    if (Calc::addDays($b->placed_on, 7 * $w['week']) >= $from) {
                        $eggs += $w['eggs'];
                        $days += $w['hen_days'];
                    }
                }
            }
            if ($days > 0) {
                $own[$kind]['lay_x10'] = Calc::ratio([$eggs, 1000], $days);
            }
        }
        // Milk that was written for each cow. A total for the barn does not say how many cows gave it.
        $milk = LedgerLine::where('ledger', 'milk')->where('account', 'cow')->whereNotNull('animal_id')->where('work_date', '>', $from)->where('work_date', '<', $today)
            ->groupBy('animal_id', 'work_date')->havingRaw('SUM(qty) < 0')->selectRaw('SUM(qty) AS total')->toBase()->pluck('total');
        if ($milk->isNotEmpty()) {
            $own['dairy']['milk_ml'] = Calc::ratio([-(int) $milk->sum()], $milk->count());
        }

        return $own;
    }

    /** What a farm sees: nothing of others unless it gives its own. */
    public static function shown(Farm $farm, string $today): array
    {
        if ($farm->setting('share_figures') !== true) {
            return ['joined' => false, 'rows' => []];
        }
        $kept = AppSetting::read('averages');
        $own = self::own($today);
        $rows = [];
        foreach ($kept['rows'] ?? [] as $kind => $figures) {
            foreach ($figures as $figure => $value) {
                if (isset($own[$kind][$figure])) {
                    $rows[] = ['kind' => $kind, 'figure' => $figure, 'own' => $own[$kind][$figure], 'others' => $value];
                }
            }
        }

        return ['joined' => true, 'on' => $kept['on'] ?? null, 'rows' => $rows];
    }
}
