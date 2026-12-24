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
    public static function flocks(array $batches, string $today, bool $money): array
    {
        if ($batches === []) {
            return [];
        }
        $from = Calc::addDays($today, -self::DAYS);
        $book = [];
        $put = function (string $batch, string $on, string $what, mixed $value) use (&$book) {
            $book[$batch][$on] ??= ['on' => $on, 'written' => false];
            $book[$batch][$on][$what] = $value;
        };
        $lines = self::lines()->whereIn('batch_id', $batches)->where('work_date', '>=', $from)
            ->where(fn ($q) => $q->where(fn ($q) => $q->where('ledger', 'birds')->whereIn('account', ['dead', 'culled', 'sold', 'moved', 'outside']))
                ->orWhere(fn ($q) => $q->where('ledger', 'stock')->where('account', 'used'))
                ->orWhere(fn ($q) => $q->where('ledger', 'eggs')->where('account', 'laid'))
                ->when($money, fn ($q) => $q->orWhere(fn ($q) => $q->where('ledger', 'money')->where('account', 'batch'))
                    ->orWhere(fn ($q) => $q->where('ledger', 'money')->where('account', 'income')->where('grade', 'eggs'))))
            ->groupBy('batch_id', 'work_date', 'ledger', 'account', 'grade')->selectRaw('batch_id, work_date, ledger, account, grade, SUM(qty) AS total')->get();
        $sums = [];
        foreach ($lines as $l) {
            $what = match ("{$l->ledger}.{$l->account}") {
                'birds.outside' => 'came', 'stock.used' => 'feed_g', 'eggs.laid' => 'eggs', 'money.batch' => $l->grade === 'feed' ? 'feed_p' : 'other_p', 'money.income' => 'eggs_p', default => $l->account,
            };
            // What came in stands on the giving side of the ledger, with a minus.
            $total = in_array($what, ['came', 'eggs', 'eggs_p'], true) ? -(int) $l->total : (int) $l->total;
            $sums[$l->batch_id][$l->work_date][$what] = ($sums[$l->batch_id][$l->work_date][$what] ?? 0) + $total;
            if ($what === 'eggs' && $total !== 0) {
                $sums[$l->batch_id][$l->work_date]['grades'][$l->grade] = $total;
            }
        }
        foreach ($sums as $batch => $days) {
            foreach ($days as $on => $day) {
                foreach (array_filter($day) as $what => $total) {
                    $put($batch, $on, $what, $total);
                }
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
        foreach (Operation::whereIn('type', ['batch.signs', 'batch.brood'])->where('status', 'done')->where('work_date', '>=', $from)->orderBy('id')->get() as $o) {
            if (in_array($o->data['batch_id'], $batches, true)) {
                $o->type === 'batch.brood'
                    ? $put($o->data['batch_id'], $o->work_date, 'brood', $o->data['sign'])
                    : $put($o->data['batch_id'], $o->work_date, 'signs', (object) array_filter($o->data['signs']));
            }
        }
        foreach ($book as &$days) {
            ksort($days);
            $days = array_values($days);
        }

        return $book;
    }

    /**
     * What was seen on the dead, over the whole life of these batches or in a span of days.
     *
     * @return array<string, int>
     */
    public static function signs(array $batches, string $from = '0', string $to = '9'): array
    {
        $last = $sums = [];
        foreach (Operation::where('type', 'batch.signs')->where('status', 'done')->orderBy('id')->get() as $o) {
            if (in_array($o->data['batch_id'], $batches, true) && $o->work_date >= $from && $o->work_date <= $to) {
                $last["{$o->data['batch_id']} {$o->work_date}"] = $o->data['signs'];
            }
        }
        foreach ($last as $signs) {
            foreach (array_filter($signs) as $sign => $n) {
                $sums[$sign] = ($sums[$sign] ?? 0) + $n;
            }
        }

        return $sums;
    }

    /**
     * The laying of a batch week by week from its first egg: eggs, and hens times days, so that a rate can be worked out.
     *
     * @return list<array{week: int, eggs: int, hen_days: int}>
     */
    public static function layWeeks(string $batch, string $placedOn, string $layFrom, string $today): array
    {
        $eggs = $change = [];
        $lines = LedgerLine::where('batch_id', $batch)->where(fn ($q) => $q->where(fn ($q) => $q->where('ledger', 'birds')->where('account', 'shed'))
            ->orWhere(fn ($q) => $q->where('ledger', 'eggs')->where('account', 'laid')))->groupBy('work_date', 'ledger')->selectRaw('work_date, ledger, SUM(qty) AS total')->get();
        foreach ($lines as $l) {
            $l->ledger === 'eggs' ? $eggs[$l->work_date] = -(int) $l->total : $change[$l->work_date] = (int) $l->total;
        }
        $hens = array_sum(array_filter($change, fn ($on) => $on < $layFrom, ARRAY_FILTER_USE_KEY));
        $weeks = [];
        for ($on = $layFrom; $on <= $today; $on = Calc::addDays($on, 1)) {
            $hens += $change[$on] ?? 0;
            // A day on which nobody wrote eggs is left out on both sides: it is not a day without eggs.
            if (isset($eggs[$on])) {
                $week = intdiv(Calc::ageDays($placedOn, $on), 7);
                $weeks[$week] ??= ['week' => $week, 'eggs' => 0, 'hen_days' => 0];
                $weeks[$week]['eggs'] += $eggs[$on];
                $weeks[$week]['hen_days'] += $hens;
            }
        }

        return array_values($weeks);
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
        return ['on' => $on] + self::between($on, $on, $money);
    }

    /** What happened on the whole farm from one day to another. */
    public static function between(string $from, string $to, bool $money): array
    {
        $sum = self::lines()->whereBetween('work_date', [$from, $to])->groupBy('ledger', 'account')->selectRaw('ledger, account, SUM(qty) AS total')->get()
            ->mapWithKeys(fn ($l) => ["{$l->ledger}.{$l->account}" => (int) $l->total]);
        $of = fn (string ...$keys) => array_sum(array_map(fn ($k) => $sum[$k] ?? 0, $keys));

        return ['dead' => $of('birds.dead'), 'culled' => $of('birds.culled'), 'feed_g' => $of('stock.used'), 'eggs' => -$of('eggs.laid'), 'milk_ml' => -$of('milk.cow'),
            // Costs that move between a batch and the shared costs cancel out here, so none counts twice.
        ] + ($money ? ['cost_p' => $of('money.batch', 'money.animal', 'money.shared'), 'income_p' => -$of('money.income')] : []);
    }

    /** @return array<string, array{dead: int, culled: int, feed_g: int, eggs: int, milk_ml: int}> each day of the whole farm on which something was written */
    public static function daily(string $from, string $to): array
    {
        $days = [];
        $names = ['birds.dead' => ['dead', 1], 'birds.culled' => ['culled', 1], 'stock.used' => ['feed_g', 1], 'eggs.laid' => ['eggs', -1], 'milk.cow' => ['milk_ml', -1]];
        foreach (self::lines()->whereBetween('work_date', [$from, $to])->where('ledger', '!=', 'money')->groupBy('work_date', 'ledger', 'account')->selectRaw('work_date, ledger, account, SUM(qty) AS total')->orderBy('work_date')->toBase()->get() as $l) {
            if ([$key, $sign] = $names["$l->ledger.$l->account"] ?? null) {
                $days[$l->work_date] ??= ['dead' => 0, 'culled' => 0, 'feed_g' => 0, 'eggs' => 0, 'milk_ml' => 0];
                $days[$l->work_date][$key] += $sign * (int) $l->total;
            }
        }

        return $days;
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
