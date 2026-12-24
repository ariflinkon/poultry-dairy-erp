<?php

namespace App\Farm;

use App\Calc\Calc;

/**
 * Early signals of a flock (F072, F079): the last written day against the flock's own seven days before it, for each living bird.
 * A signal is no disease. The phone works out the same (clients/core/lib/src/signals.dart).
 */
final class Signals
{
    /** Fewer dead than this in one day are no signal, however few there were before. */
    private const DEAD_LEAST = 5;

    private const DEAD_TIMES = 3;

    /** @return array{on: string, what: list<string>, change: array<string, int>, estimated: bool}|null */
    public static function flock(array $batch, string $today, int $limit): ?array
    {
        $days = array_column(array_filter($batch['days'] ?? [], fn ($d) => $d['written'] || isset($d['eggs'])), null, 'on');
        $on = isset($days[$today]) ? $today : Calc::addDays($today, -1);
        if (! isset($days[$on], $batch['figures']['left'])) {
            return null;
        }
        // The birds at the start of each day, counted back from now. Fewer birds eat less, and that is no signal.
        $birds = [];
        $count = $batch['figures']['left'];
        for ($d = $today; $d >= Calc::addDays($on, -7); $d = Calc::addDays($d, -1)) {
            $day = $days[$d] ?? array_column($batch['days'] ?? [], null, 'on')[$d] ?? [];
            $count += ($day['dead'] ?? 0) + ($day['culled'] ?? 0) + ($day['sold'] ?? 0) + ($day['moved'] ?? 0) - ($day['came'] ?? 0);
            $birds[$d] = $count;
        }
        $each = fn (string $d, string $what) => isset($days[$d][$what]) && $birds[$d] > 0 ? Calc::ratio([$days[$d][$what], 1000], $birds[$d]) : null;
        $line = fn (callable $of) => array_map(fn ($i) => $of(Calc::addDays($on, -$i)), range(7, 1));
        $change = [];
        $estimated = false;
        foreach (['feed_g' => 'feed', 'water_ml' => 'water', 'eggs' => 'eggs'] as $field => $name) {
            if (($now = $each($on, $field)) !== null) {
                $trend = Calc::trend($now, $line(fn ($d) => $each($d, $field)), $limit);
                if ($trend['signal'] === 'low') {
                    $change[$name] = $trend['changeX10'];
                    $estimated = $estimated || $trend['estimated'];
                }
            }
        }
        // Water for each kilogram of feed: a flock that suddenly drinks more is looked at as well.
        $thirst = fn (string $d) => isset($days[$d]['water_ml']) && ($days[$d]['feed_g'] ?? 0) > 0 ? Calc::ratio([$days[$d]['water_ml'], 1000], $days[$d]['feed_g']) : null;
        if (! isset($change['feed']) && ($now = $thirst($on)) !== null) {
            $trend = Calc::trend($now, $line($thirst), 2 * $limit);
            if ($trend['signal'] === 'high') {
                $change['water_high'] = $trend['changeX10'];
                $estimated = $estimated || $trend['estimated'];
            }
        }
        $dead = $days[$on]['dead'] ?? 0;
        $before = array_values(array_filter($line(fn ($d) => isset($days[$d]) ? $days[$d]['dead'] ?? 0 : null), fn ($n) => $n !== null));
        if ($dead >= self::DEAD_LEAST && count($before) >= 3 && $dead * count($before) >= self::DEAD_TIMES * array_sum($before)) {
            $change['dead'] = $dead;
        }

        return $change === [] ? null : ['on' => $on, 'what' => array_keys($change), 'change' => $change, 'estimated' => $estimated];
    }
}
