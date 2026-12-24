<?php

namespace App\Farm;

use App\Calc\Calc;

/**
 * What there is to do now, worked out from the state of the farm alone. The phone does the same without a network
 * (clients/core/lib/src/today.dart); shared/today-vectors.json holds the examples that both must pass.
 */
final class Today
{
    private const LOW_DAYS = 3;

    private const LOOK_BACK = 30;

    /** Days a step of a plan stays in the list when nobody says that it is done, and days before the chicks to book them. */
    private const STEP_DAYS = 3;

    private const BOOK_DAYS = 7;

    /** Days before the calving to make things ready, and days in which a newborn is looked after. */
    private const READY_DAYS = 14;

    private const CARE_DAYS = 3;

    /** Days before a vaccine to buy it, and before something in the cupboard spoils. */
    private const VACCINE_DAYS = 2;

    private const EXPIRY_DAYS = 30;

    private const LOAN_DAYS = 3;

    private const SAFETY_DAYS = 7;

    /** Days before a paper of the farm ends, because an office takes its time. */
    private const PAPER_DAYS = 30;

    /** @return list<array{task: string, kind: string, due_on: string, time: ?string, about: ?string, n: ?int, title?: string, what?: list<string>}> */
    public static function tasks(array $s): array
    {
        if (! in_array('daily', $s['me']['can'], true)) {
            return [];
        }
        $today = $s['today'];
        $set = $s['farm']['settings'] ?? [];
        // A farm in the easy mode is asked to weigh only when it wants that.
        $weigh = ($s['farm']['mode'] ?? null) !== 'easy' || in_array('weigh', $set['extras'] ?? [], true);
        $list = [];
        $add = function (string $task, string $due, ?string $time = null, ?string $about = null, ?int $n = null, array $more = []) use (&$list, $s, $today) {
            foreach ($s['marks'] ?? [] as $m) {
                if ($m['task'] === $task && (($m['state'] === 'done' && $m['due_on'] === $due) || ($m['state'] === 'later' && $m['until'] > $today))) {
                    return;
                }
            }
            $list[] = ['task' => $task, 'kind' => explode(':', $task)[0], 'due_on' => $due, 'time' => $time, 'about' => $about, 'n' => $n] + $more;
        };

        foreach ($s['batches'] ?? [] as $b) {
            if (! in_array($b['state'], ['running', 'selling'], true)) {
                continue;
            }
            $missing = self::missing($b, $today);
            if ($missing !== []) {
                $add("missing:{$b['id']}", $missing[0], null, $b['id'], count($missing));
            }
            if (! in_array($today, self::written($b), true)) {
                $add("daily:{$b['id']}", $today, $set['time_daily'] ?? '07:00', $b['id']);
            }
            $due = Calc::addDays($b['figures']['avg_on'] ?? $b['placed_on'], $set['weigh_days'] ?? 7);
            if ($weigh && $due <= $today) {
                $add("weigh:{$b['id']}", $due, null, $b['id']);
            }
            $signal = Signals::flock($b, $today, $set['signal_percent'] ?? 15);
            if ($signal !== null) {
                $add("signal:{$b['id']}", $signal['on'], null, $b['id'], null, array_diff_key($signal, ['on' => 1]));
            }
            // Of the steps of a plan only the latest one counts.
            foreach (['feed_step' => array_map(fn ($f) => ['day' => $f['day'], 'min' => null, 'stage' => $f['stage']], $b['plan']['feed'] ?? []), 'widen' => array_map(fn ($day) => ['day' => $day, 'min' => null], $b['plan']['widen'] ?? []), 'light' => $b['plan']['light'] ?? []] as $what => $steps) {
                $age = Calc::ageDays($b['placed_on'], $today);
                $steps = array_filter($steps, fn ($s) => $s['day'] <= $age && $s['day'] > $age - self::STEP_DAYS);
                if ($steps !== []) {
                    $step = array_reduce($steps, fn ($a, $s) => $a === null || $s['day'] > $a['day'] ? $s : $a);
                    $add("$what:{$b['id']}", Calc::addDays($b['placed_on'], $step['day']), null, $b['id'], $step['min'], isset($step['stage']) ? ['what' => [$step['stage']]] : []);
                }
            }
        }

        foreach ($s['vaccinations'] ?? [] as $v) {
            if ($v['state'] === 'due' && $v['due_on'] <= Calc::addDays($today, self::VACCINE_DAYS)) {
                $add("vaccine:{$v['id']}", $v['due_on'], null, $v['batch_id'] ?? $v['animal_id'] ?? null, null, ['title' => $v['name'], 'until' => $v['until_on']]);
            }
        }
        foreach ($s['units'] ?? [] as $u) {
            if ($u['state'] === 'resting' && ($u['rest_until'] ?? null) !== null && $u['rest_until'] <= $today) {
                $add("rest:{$u['id']}", $u['rest_until'], null, $u['id']);
            }
        }
        foreach ($s['plans'] ?? [] as $p) {
            $book = Calc::addDays($p['place_on'], -self::BOOK_DAYS);
            if ($p['place_on'] <= $today) {
                $add("place:{$p['id']}", $p['place_on'], null, $p['unit_id'], $p['birds']);
            } elseif ($book <= $today) {
                $add("book:{$p['id']}", $book, null, $p['unit_id'], $p['birds'], ['on' => $p['place_on']]);
            }
        }
        foreach ($s['hatches'] ?? [] as $h) {
            if ($h['hatched_on'] !== null) {
                continue;
            }
            $out = Calc::addDays($h['set_on'], $h['days']);
            $check = Calc::addDays($h['set_on'], $h['check_day']);
            if ($out <= $today) {
                $add("hatch:{$h['id']}", $out, null, null, $h['eggs'], ['title' => $h['name']]);
            } elseif ($check <= $today && $h['checked_on'] === null) {
                $add("candle:{$h['id']}", $check, null, null, $h['eggs'], ['title' => $h['name']]);
            }
        }

        $cows = count(array_filter($s['animals'] ?? [], fn ($a) => $a['state'] === 'milking'));
        foreach ($cows > 0 ? ['am' => '06:00', 'pm' => '16:00'] : [] as $session => $time) {
            $milked = array_filter($s['milk'] ?? [], fn ($m) => $m['on'] === $today && $m['session'] === $session);
            if ($milked === []) {
                $add("milk:$session", $today, $set["time_$session"] ?? $time, null, $cows);
            }
        }

        self::herd($s, $add);
        self::books($s, $add);

        foreach ($s['items'] ?? [] as $i) {
            $left = Calc::daysLeft($i['in_store'], $i['use_per_day'] ?? 0);
            if ($i['kind'] === 'feed' && $left !== null && $left <= self::LOW_DAYS) {
                $add("feed_low:{$i['id']}", $today, null, $i['id'], $left);
            } elseif (($i['low_qty'] ?? null) !== null && $i['in_store'] < $i['low_qty']) {
                $add("stock_low:{$i['id']}", $today, null, $i['id'], $i['in_store']);
            }
            if (($i['expires_on'] ?? null) !== null && $i['in_store'] > 0 && $i['expires_on'] <= Calc::addDays($today, self::EXPIRY_DAYS)) {
                $add("expires:{$i['id']}", $i['expires_on'], null, $i['id'], Calc::ageDays($today, $i['expires_on']));
            }
        }

        foreach ($s['holds'] ?? [] as $h) {
            $free = array_values(array_filter(['meat', 'milk', 'egg'], fn ($p) => ($h["{$p}_days"] ?? 0) > 0 && Calc::withdrawal($h['last_dose_on'], $h["{$p}_days"])['freeFrom'] === $today));
            if ($free !== []) {
                $add("hold_ends:{$h['id']}", $today, null, $h['batch_id'] ?? $h['animal_id'], null, ['what' => $free]);
            }
        }

        foreach ($s['tasks'] ?? [] as $t) {
            if (($t['for_id'] ?? null) !== null && $t['for_id'] !== $s['me']['id'] && ! in_array('accept', $s['me']['can'], true)) {
                continue;
            }
            // Of a repeated task only the latest day counts: ten missed days are not ten tasks.
            $due = $t['due_on'];
            if (($t['repeat_days'] ?? null) !== null && $due < $today) {
                $due = Calc::addDays($due, intdiv(Calc::ageDays($due, $today), $t['repeat_days']) * $t['repeat_days']);
            }
            if ($due <= $today) {
                $add("own:{$t['id']}", $due, $t['time'] ?? null, $t['unit_id'] ?? $t['batch_id'] ?? $t['animal_id'] ?? null, null, ['title' => $t['title']] + (isset($t['group']) ? ['group' => $t['group']] : []));
            }
        }

        // Older days first, then by the clock; what has no hour comes after what has one.
        usort($list, fn ($a, $b) => [$a['due_on'], $a['time'] ?? '99', $a['task']] <=> [$b['due_on'], $b['time'] ?? '99', $b['task']]);

        return $list;
    }

    /** The small books: the end of an isolation, orders, silage, grass, the safety list of the week and the next due of a loan. */
    private static function books(array $s, callable $add): void
    {
        $today = $s['today'];
        foreach (['isolate' => 'isolated', 'order' => 'arrives', 'silage' => 'silage', 'plot' => 'cut', 'visit' => 'visit', 'lift' => 'lift'] as $kind => $task) {
            foreach ($s['books'][$kind] ?? [] as $r) {
                if ($r['open'] && ($r['until'] ?? null) !== null && $r['until'] <= $today && ! isset($r['opened_on'])) {
                    $add("$task:{$r['id']}", $r['until'], null, $r['batch_id'] ?? $r['animal_id'] ?? $r['unit_id'] ?? $r['party_id'] ?? $r['grant_id'] ?? null, null, isset($r['name']) ? ['title' => $r['name']] : []);
                }
            }
        }
        foreach ($s['books']['loan'] ?? [] as $r) {
            $paid = $r['paid_p'] + $r['interest_p'];
            $dues = $r['dues'] ?? [];
            usort($dues, fn ($a, $b) => $a['on'] <=> $b['on']);
            foreach ($r['open'] ? $dues : [] as $due) {
                $paid -= $due['p'];
                if ($paid < 0) {
                    if ($due['on'] <= Calc::addDays($today, self::LOAN_DAYS)) {
                        $add("loan:{$r['id']}", $due['on'], null, $r['party_id'], min(-$paid, $due['p']));
                    }
                    break;
                }
            }
        }
        foreach ($s['sensors'] ?? [] as $r) {
            if ($r['wrong'] !== null) {
                $n = match ($r['wrong']) {
                    'hot', 'cold' => $r['last']['temp_c10'], 'ammonia' => $r['last']['ammonia_x10'], default => null
                };
                $add("sensor:{$r['id']}", $today, null, $r['unit_id'], $n, ['title' => $r['name'], 'what' => [$r['wrong']]]);
            }
        }
        // The forecast against the farmer's own marks, for today and tomorrow. Without a mark nothing is said.
        foreach ($s['around']['weather']['days'] ?? [] as $d) {
            if ($d['on'] >= $today && $d['on'] <= Calc::addDays($today, 1)) {
                foreach (['hot' => [$d['high_c10'], 1], 'cold' => [$d['low_c10'], -1]] as $what => [$c10, $sign]) {
                    $mark = $s['farm']['settings']["{$what}_c10"] ?? null;
                    if ($mark !== null && ($c10 - $mark) * $sign >= 0) {
                        $add("$what:{$d['on']}", $today, null, null, $c10, ['on' => $d['on']]);
                    }
                }
            }
        }
        foreach ($s['books']['paper'] ?? [] as $r) {
            if ($r['open'] && ($r['until'] ?? null) !== null && ($from = Calc::addDays($r['until'], -self::PAPER_DAYS)) <= $today) {
                $add("paper:{$r['id']}", $from, null, null, Calc::ageDays($today, $r['until']), ['title' => $r['name']]);
            }
        }
        foreach (in_array('accept', $s['me']['can'], true) ? $s['books']['ill'] ?? [] : [] as $r) {
            if ($r['open']) {
                $add("ill:{$r['id']}", $r['on'], null, null, null, ['title' => $r['who']]);
            }
        }
        // The day of the week or month on which the farmer wants the report: its span ends the day before.
        $r = $s['farm']['settings']['report'] ?? null;
        if ($r !== null && in_array('accept', $s['me']['can'], true)) {
            $month = substr($today, 0, 7);
            if ($r['every'] === 'week') {
                // The first of January 2024 was a Monday, day 1.
                $due = Calc::addDays($today, -((Calc::ageDays('2024-01-01', $today) + 7 - ($r['day'] - 1) % 7) % 7));
                [$from, $to] = [Calc::addDays($due, -7), Calc::addDays($due, -1)];
            } else {
                $day = sprintf('-%02d', $r['day']);
                $before = fn (string $m) => substr(Calc::addDays("$m-01", -1), 0, 7);
                $due = $month.$day <= $today ? $month.$day : $before($month).$day;
                $to = Calc::addDays(substr($due, 0, 7).'-01', -1);
                $from = substr($to, 0, 7).'-01';
            }
            $add("report:{$r['every']}", $due, null, null, null, ['from' => $from, 'to' => $to]);
        }
        // The list of the week is asked for once somebody began with it.
        $last = max(['', ...array_column($s['books']['safety'] ?? [], 'on')]);
        if ($last !== '' && ($due = Calc::addDays($last, self::SAFETY_DAYS)) <= $today) {
            $add('safety:week', $due);
        }
    }

    /** What the animals need: heat, a look after the service, drying off, calving, calves, and a cow whose milk drops. */
    private static function herd(array $s, callable $add): void
    {
        $today = $s['today'];
        $set = $s['farm']['settings'] ?? [];
        $running = $last = [];
        foreach ($s['services'] ?? [] as $v) {
            $last[$v['animal_id']] = max($last[$v['animal_id']] ?? '', $v['served_on']);
            if ($v['ended_on'] === null && in_array($v['state'], ['waiting', 'pregnant', 'unknown'], true)) {
                $running[$v['animal_id']] = $v;
            }
        }
        foreach ($s['animals'] ?? [] as $a) {
            $rules = Herd::rules($set, $a['species'] ?? 'cow');
            $id = $a['id'];
            if ($a['state'] === 'calf') {
                $care = $a['care'] ?? [];
                $age = ($a['born_on'] ?? null) === null ? null : Calc::ageDays($a['born_on'], $today);
                $what = array_values(array_filter(['colostrum', 'navel'], fn ($w) => ! isset($care[$w === 'navel' ? 'navel_on' : 'colostrum_min'])));
                if ($age !== null && $age <= self::CARE_DAYS && $what !== []) {
                    $add("calf:$id", $a['born_on'], null, $id, null, ['what' => $what]);
                }
                if ($age !== null && isset($set['wean_days']) && $age >= $set['wean_days']) {
                    $add("wean:$id", Calc::addDays($a['born_on'], $set['wean_days']), null, $id, $age);
                }

                continue;
            }
            if (($a['sex'] ?? null) !== 'f') {
                continue;
            }
            $v = $running[$id] ?? null;
            $calving = $v !== null && $rules['gestation'] !== null ? Calc::addDays($v['served_on'], $rules['gestation']) : null;
            if ($v === null) {
                $heats = array_column(array_filter($a['events'] ?? [], fn ($e) => $e['kind'] === 'heat'), 'on');
                $seen = max([$last[$id] ?? '', ...$heats]);
                $rested = ($a['calved_on'] ?? null) === null || Calc::ageDays($a['calved_on'], $today) >= $rules['wait'];
                if ($seen !== '' && $seen >= ($a['calved_on'] ?? '') && $rested && $rules['cycle'] !== null) {
                    $next = Calc::nextHeat($seen, $rules['cycle'], Calc::addDays($today, -1));
                    if ($next <= Calc::addDays($today, 1)) {
                        $add("heat:$id", $next < $today ? $next : $today, null, $id, null, ['on' => $next]);
                    }
                }
            } elseif ($v['state'] !== 'pregnant') {
                $back = $rules['cycle'] === null ? null : Calc::addDays($v['served_on'], $rules['cycle']);
                $check = $rules['check'] === null ? null : Calc::addDays($v['served_on'], $rules['check']);
                if ($check !== null && $check <= $today) {
                    if ($v['state'] === 'waiting') {
                        $add("pregnancy:{$v['id']}", $check, null, $id, Calc::ageDays($v['served_on'], $today));
                    }
                } elseif ($back !== null && $back <= $today && Calc::ageDays($back, $today) <= self::STEP_DAYS) {
                    $add("return:{$v['id']}", $back, null, $id);
                }
            }
            if ($calving !== null && $v['state'] === 'pregnant') {
                if ($a['state'] === 'milking' && $rules['dry'] !== null && ($dry = Calc::addDays($calving, -$rules['dry'])) <= $today) {
                    $add("dry:$id", $dry, null, $id, Calc::ageDays($today, $calving));
                }
                if (($ready = Calc::addDays($calving, -self::READY_DAYS)) <= $today) {
                    $add("calve:{$v['id']}", $ready, null, $id, Calc::ageDays($today, $calving), ['on' => $calving]);
                }
            }
            if ($a['state'] === 'milking' && ($percent = self::milkDrop($s['milk'] ?? [], $id, $today, $set['signal_percent'] ?? 15)) !== null) {
                $add("milk_drop:$id", $today, null, $id, $percent);
            }
        }
        foreach ($s['calvings'] ?? [] as $c) {
            if ($c['placenta'] === 'waiting') {
                $add("placenta:{$c['id']}", $c['calved_on'], $c['time'] ?? null, $c['animal_id']);
            }
        }
    }

    /**
     * By how many percent the milk of yesterday is below the cow's own seven days before it, or null.
     * A day on which a milking was not written says nothing and is left out.
     */
    public static function milkDrop(array $milk, string $cow, string $today, int $limit): ?int
    {
        $days = $times = [];
        foreach ($milk as $m) {
            if (isset($m['cows'][$cow]) && $m['on'] < $today) {
                $days[$m['on']] = ($days[$m['on']] ?? 0) + $m['cows'][$cow];
                $times[$m['on']] = ($times[$m['on']] ?? 0) + 1;
            }
        }
        $yesterday = Calc::addDays($today, -1);
        if (! isset($days[$yesterday]) || $times[$yesterday] < max($times)) {
            return null;
        }
        $before = [];
        for ($i = 7; $i > 0; $i--) {
            $on = Calc::addDays($yesterday, -$i);
            $before[] = ($times[$on] ?? 0) === max($times) ? $days[$on] : null;
        }
        $trend = Calc::trend($days[$yesterday], $before, $limit);

        return $trend['signal'] === 'low' ? Calc::ratio([-$trend['changeX10']], 10) : null;
    }

    /** Days before today without a daily entry. They stay empty until somebody writes them; no number is guessed. */
    public static function missing(array $batch, string $today): array
    {
        $written = array_flip(self::written($batch));
        $days = [];
        for ($d = max($batch['counted_from'] ?? $batch['placed_on'], Calc::addDays($today, -self::LOOK_BACK)); $d < $today; $d = Calc::addDays($d, 1)) {
            if (! isset($written[$d])) {
                $days[] = $d;
            }
        }

        return $days;
    }

    /** @return list<string> */
    private static function written(array $batch): array
    {
        return array_column(array_filter($batch['days'] ?? [], fn ($d) => $d['written']), 'on');
    }
}
