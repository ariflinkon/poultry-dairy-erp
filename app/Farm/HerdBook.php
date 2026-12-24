<?php

namespace App\Farm;

use App\Calc\Calc;
use App\Models\Animal;
use App\Models\AnimalEvent;
use App\Models\Calving;
use App\Models\LedgerLine;
use App\Models\Membership;
use App\Models\MilkTest;
use App\Models\Operation;
use App\Models\Service;
use App\Models\Share;
use Illuminate\Support\Collection;

/** The herd as the state shows it: each animal with its life, its milk since calving and what it costs. */
final class HerdBook
{
    public const GONE = ['sold', 'dead', 'stolen'];

    private const MONTH = 30;

    /** @param Collection<int, Animal> $animals */
    public static function of(Collection $animals, string $today, bool $money, bool $whole): array
    {
        $ids = $animals->pluck('id')->all();
        $events = AnimalEvent::whereIn('animal_id', $ids)->where('void', false)->orderBy('work_date')->orderBy('id')->get()->groupBy('animal_id');
        $byVet = Operation::whereIn('type', ['cow.check', 'cow.lost', 'cow.udder', 'animal.score'])->whereIn('user_id', Membership::where('role', 'vet')->select('user_id'))->pluck('id')->flip();
        $laps = self::laps($ids);
        $month = self::month($ids, $today, $money);
        $gains = $money ? self::gains($events) : [];

        return [
            'animals' => $animals->map(fn ($a) => $a->only('id', 'unit_id', 'species', 'sex', 'name', 'tag', 'chip', 'breed', 'born_on', 'mother_id', 'father', 'state', 'state_since', 'milk_order',
                'calved_on', 'prev_calved_on', 'lactation', 'group', 'lot', 'target_g', 'target_on') + [
                    'care' => (object) ($a->care ?? []),
                    'events' => ($events[$a->id] ?? collect())->map(fn ($e) => ['on' => $e->work_date, 'kind' => $e->kind] + ($e->data ?? []) + ($byVet->has($e->operation_id) ? ['vet' => true] : []))->values(),
                    'laps' => $laps[$a->id] ?? [],
                    'month' => $month[$a->id] ?? ['ml' => 0, 'days' => 0] + ($money ? ['feed_p' => 0, 'other_p' => 0] : []),
                ] + ($money ? ['gain_p' => $gains[$a->id] ?? null] : []))->values(),
            'services' => Service::whereIn('animal_id', $ids)->orderBy('served_on')->orderBy('created_at')->get()
                ->map->only('id', 'animal_id', 'served_on', 'time', 'way', 'sire', 'sire_id', 'breed', 'technician_id', 'state', 'checked_on', 'ended_on'),
            'calvings' => Calving::whereIn('animal_id', $ids)->orderBy('calved_on')->get()
                ->map->only('id', 'animal_id', 'service_id', 'calved_on', 'time', 'ease', 'placenta', 'placenta_on', 'born', 'alive'),
        ] + ($whole ? self::whole($today, $money) : []);
    }

    /** What is about the whole barn and not about the cows of one worker. */
    private static function whole(string $today, bool $money): array
    {
        $gone = Animal::whereIn('state', self::GONE)->orderByDesc('state_since')->limit(100)->get();
        $sums = $money ? LedgerLine::where('ledger', 'money')->whereIn('account', ['animal', 'income'])->whereIn('animal_id', $gone->pluck('id'))
            ->groupBy('animal_id', 'account')->selectRaw('animal_id, account, SUM(qty) AS total')->get()->groupBy('animal_id') : collect();
        $from = Calc::addDays($today, -self::MONTH + 1);
        $days = [];
        foreach (LedgerLine::where('ledger', 'milk')->where('work_date', '>=', $from)->groupBy('work_date', 'account', 'grade')->selectRaw('work_date, account, grade, SUM(qty) AS total')->orderBy('work_date')->get() as $l) {
            $days[$l->work_date] ??= ['on' => $l->work_date, 'milked' => 0, 'sold' => 0, 'calf' => 0, 'home' => 0, 'wasted' => 0, 'held' => 0];
            $what = $l->grade === 'held' ? 'held' : ($l->account === 'cow' ? 'milked' : $l->account);
            if ($what !== 'tank') {
                $days[$l->work_date][$what] += $what === 'milked' ? -(int) $l->total : (int) $l->total;
            }
        }
        $sold = array_sum(array_column($days, 'sold'));
        $income = $money ? -(int) LedgerLine::where('ledger', 'money')->where('account', 'income')->where('grade', 'milk')->where('work_date', '>=', $from)->sum('qty') : 0;

        return [
            'gone' => $gone->map(fn ($a) => $a->only('id', 'name', 'tag', 'species', 'sex', 'breed', 'born_on', 'mother_id', 'father', 'lot', 'state', 'state_since')
                + ($money ? ['cost_p' => (int) $sums->get($a->id)?->firstWhere('account', 'animal')?->total, 'income_p' => -(int) $sums->get($a->id)?->firstWhere('account', 'income')?->total] : [])),
            'milk_days' => array_values($days),
            'tank_ml' => Ledger::balance('milk', 'tank'),
            'milk_tests' => MilkTest::where('void', false)->orderByDesc('work_date')->orderByDesc('id')->limit(60)->get()
                ->map->only('work_date', 'source', 'party_id', 'ml', 'fat_x100', 'snf_x100', 'density_x10', 'temp_c10'),
            'shares' => Share::whereNull('revoked_at')->where('expires_at', '>', now())->get()->map(fn ($s) => $s->only('id', 'kind', 'about_id') + ['until' => Calc::dhakaDate($s->expires_at->timestamp)]),
        ] + ($money ? ['milk_price_p' => $sold > 0 && $income > 0 ? Calc::ratio([$income, 1000], $sold) : null] : []);
    }

    /**
     * The milk of a day, week by week since the calving, for this time and the time before. A day nobody wrote is left out.
     *
     * @return array<string, list<array{from: string, weeks: list<array{0: int, 1: int}>}>>
     */
    private static function laps(array $ids): array
    {
        $rows = LedgerLine::join('animals', 'animals.id', '=', 'ledger_lines.animal_id')->where('ledger', 'milk')->where('account', 'cow')->whereIn('ledger_lines.animal_id', $ids)
            ->whereNotNull('calved_on')->whereRaw('work_date >= COALESCE(prev_calved_on, calved_on)')
            ->selectRaw('ledger_lines.animal_id AS cow, IF(work_date >= calved_on, calved_on, prev_calved_on) AS since, FLOOR(DATEDIFF(work_date, IF(work_date >= calved_on, calved_on, prev_calved_on)) / 7) AS week, -SUM(qty) AS ml, COUNT(DISTINCT work_date) AS days')
            ->groupBy('cow', 'since', 'week')->orderByDesc('since')->orderBy('week')->toBase()->get();
        $laps = [];
        foreach ($rows as $r) {
            if ((int) $r->ml > 0) {
                $laps[$r->cow][$r->since] ??= ['from' => $r->since, 'weeks' => []];
                $laps[$r->cow][$r->since]['weeks'][] = [(int) $r->week, Calc::ratio([(int) $r->ml], (int) $r->days)];
            }
        }

        return array_map('array_values', $laps);
    }

    /** Milk and costs of each animal in the last thirty days. What it cost to buy is not a cost of the month. */
    private static function month(array $ids, string $today, bool $money): array
    {
        $rows = LedgerLine::whereIn('animal_id', $ids)->where('work_date', '>', Calc::addDays($today, -self::MONTH))
            ->where(fn ($q) => $q->where(fn ($q) => $q->where('ledger', 'milk')->where('account', 'cow'))
                ->when($money, fn ($q) => $q->orWhere(fn ($q) => $q->where('ledger', 'money')->where('account', 'animal')->where('grade', '!=', 'bought'))))
            ->selectRaw("animal_id, IF(ledger = 'milk', 'ml', IF(grade = 'feed', 'feed_p', 'other_p')) AS what, SUM(qty) AS total, COUNT(DISTINCT work_date) AS days")->groupBy('animal_id', 'what')->toBase()->get();
        $month = [];
        foreach ($rows as $r) {
            $month[$r->animal_id] ??= ['ml' => 0, 'days' => 0] + ($money ? ['feed_p' => 0, 'other_p' => 0] : []);
            $month[$r->animal_id][$r->what] = $r->what === 'ml' ? -(int) $r->total : (int) $r->total;
            if ($r->what === 'ml') {
                $month[$r->animal_id]['days'] = (int) $r->days;
            }
        }

        return $month;
    }

    /**
     * What an animal cost between its first and its last weighing, so that a kilogram gained has a price.
     *
     * @param  Collection<string, Collection<int, AnimalEvent>>  $events
     * @return array<string, int>
     */
    private static function gains(Collection $events): array
    {
        $spans = $events->map(fn ($list) => $list->where('kind', 'weight')->pluck('work_date'))->filter(fn ($days) => $days->unique()->count() > 1)->map(fn ($days) => [$days->first(), $days->last()]);
        if ($spans->isEmpty()) {
            return [];
        }
        $gains = [];
        foreach (LedgerLine::where('ledger', 'money')->where('account', 'animal')->where('grade', '!=', 'bought')->whereIn('animal_id', $spans->keys())->where('work_date', '>=', $spans->min(fn ($s) => $s[0]))
            ->groupBy('animal_id', 'work_date')->selectRaw('animal_id, work_date, SUM(qty) AS total')->toBase()->get() as $r) {
            [$from, $to] = $spans[$r->animal_id];
            if ($r->work_date > $from && $r->work_date <= $to) {
                $gains[$r->animal_id] = ($gains[$r->animal_id] ?? 0) + (int) $r->total;
            }
        }

        return $gains;
    }
}
