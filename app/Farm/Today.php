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
            // Of the steps of a plan only the latest one counts.
            foreach (['widen' => array_map(fn ($day) => ['day' => $day, 'min' => null], $b['plan']['widen'] ?? []), 'light' => $b['plan']['light'] ?? []] as $what => $steps) {
                $age = Calc::ageDays($b['placed_on'], $today);
                $steps = array_filter($steps, fn ($s) => $s['day'] <= $age && $s['day'] > $age - self::STEP_DAYS);
                if ($steps !== []) {
                    $step = array_reduce($steps, fn ($a, $s) => $a === null || $s['day'] > $a['day'] ? $s : $a);
                    $add("$what:{$b['id']}", Calc::addDays($b['placed_on'], $step['day']), null, $b['id'], $step['min']);
                }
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

        foreach ($s['items'] ?? [] as $i) {
            $left = Calc::daysLeft($i['in_store'], $i['use_per_day'] ?? 0);
            if ($i['kind'] === 'feed' && $left !== null && $left <= self::LOW_DAYS) {
                $add("feed_low:{$i['id']}", $today, null, $i['id'], $left);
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
                $add("own:{$t['id']}", $due, $t['time'] ?? null, $t['unit_id'] ?? $t['batch_id'] ?? $t['animal_id'] ?? null, null, ['title' => $t['title']]);
            }
        }

        // Older days first, then by the clock; what has no hour comes after what has one.
        usort($list, fn ($a, $b) => [$a['due_on'], $a['time'] ?? '99', $a['task']] <=> [$b['due_on'], $b['time'] ?? '99', $b['task']]);

        return $list;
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
