<?php

namespace App\Calc;

use Brick\Math\BigInteger;
use Brick\Math\RoundingMode;
use DateTimeImmutable;
use DateTimeZone;

/**
 * Every rule of the farm's arithmetic. No database, no clock, no float.
 * Money in paisa, weight in grams, milk in millilitres. Rounded once, at the end, half away from zero.
 * The phone has the same functions in clients/core/lib/src/calc.dart; shared/calc-vectors.json tests both.
 */
final class Calc
{
    /** The product of the factors divided by the divisor, exact until the one rounding. */
    public static function ratio(array $factors, int|array $divisor): int
    {
        $top = array_reduce($factors, fn ($p, $f) => $p->multipliedBy($f), BigInteger::one());
        $bottom = array_reduce((array) $divisor, fn ($p, $f) => $p->multipliedBy($f), BigInteger::one());

        return self::half($top, $bottom);
    }

    private static function half(BigInteger $top, BigInteger $bottom): int
    {
        return $top->dividedBy($bottom, RoundingMode::HalfUp)->toInt();
    }

    // Birds

    public static function birdsLeft(int $placed, int $dead, int $culled, int $sold, int $moved): int
    {
        return $placed - $dead - $culled - $sold - $moved;
    }

    public static function liveWeight(int $birds, int $avgG): int
    {
        return $birds * $avgG;
    }

    public static function fcrX100(int $feedG, int $weightG): ?int
    {
        return $weightG > 0 ? self::ratio([$feedG, 100], $weightG) : null;
    }

    /** Survival % × average kg × 100 ÷ (days × FCR), written with the total weight so that nothing is rounded on the way. */
    public static function epef(int $placed, int $weightG, int $ageDays, int $feedG): ?int
    {
        return $placed > 0 && $ageDays > 0 && $feedG > 0
            ? self::ratio([10, $weightG, $weightG], [$placed, $ageDays, $feedG]) : null;
    }

    public static function costPerKg(int $costP, int $weightG): ?int
    {
        return $weightG > 0 ? self::ratio([$costP, 1000], $weightG) : null;
    }

    public static function saleVerdict(int $priceP, int $costP): string
    {
        return ['loss', 'even', 'profit'][($priceP <=> $costP) + 1];
    }

    /** What one more day brings: tomorrow's value less today's, less feed and other costs. Birds may be a fraction. */
    public static function keepOneDay(int $birds, int $avgG, int $gainG, int $feedG, int $feedPriceP, int $otherP, int $deathPer100k, int $priceTodayP, int $priceTomorrowP): array
    {
        $all = 100000 * 1000;
        $product = fn (int ...$f) => array_reduce($f, fn ($p, $x) => $p->multipliedBy($x), BigInteger::one());
        $gain = self::half(
            $product($birds, 100000 - $deathPer100k, $avgG + $gainG, $priceTomorrowP)
                ->minus($product($birds, 100000, $avgG, $priceTodayP))
                ->minus($product($birds, 100000, $feedG, $feedPriceP))
                ->minus($product($otherP, $all)),
            BigInteger::of($all),
        );

        return ['gainP' => $gain, 'advice' => $gain > 0 ? 'keep' : 'sell'];
    }

    /** @param list<array{birds: int, weightG: int, amountP: int}> $sales */
    public static function batchResult(int $placed, int $ageDays, int $feedG, int $costP, array $sales): array
    {
        $weight = array_sum(array_column($sales, 'weightG'));
        $income = array_sum(array_column($sales, 'amountP'));

        return [
            'birds' => array_sum(array_column($sales, 'birds')),
            'weightG' => $weight,
            'incomeP' => $income,
            'profitP' => $income - $costP,
            'fcrX100' => self::fcrX100($feedG, $weight),
            'epef' => self::epef($placed, $weight, $ageDays, $feedG),
            'costPerKgP' => self::costPerKg($costP, $weight),
        ];
    }

    // Eggs

    public static function layRateX10(int $eggs, int $hens): ?int
    {
        return $hens > 0 ? self::ratio([$eggs, 1000], $hens) : null;
    }

    public static function feedCostPerEgg(int $hens, int $feedG, int $feedPriceP, int $eggs): ?int
    {
        return $eggs > 0 ? self::ratio([$hens, $feedG, $feedPriceP], [1000, $eggs]) : null;
    }

    /** Feed, other costs and the part of rearing the hens, for one egg. */
    public static function eggCost(int $eggs, int $feedP, int $otherP, int $rearP): ?int
    {
        return $eggs > 0 ? self::ratio([$feedP + $otherP + $rearP], $eggs) : null;
    }

    /** What the hens cost before they laid, less what they bring at the end, spread evenly over the months in which they lay. */
    public static function rearShare(int $costP, int $endP, int $months, int $days): int
    {
        return self::ratio([max(0, $costP - $endP), $days, 12], [$months, 365]);
    }

    public static function partX10(int $part, int $whole): ?int
    {
        return $whole > 0 ? self::ratio([$part, 1000], $whole) : null;
    }

    /** After how many days something that falls evenly reaches a mark. Null when it does not fall. */
    public static function daysUntil(int $before, int $now, int $apart, int $need): ?int
    {
        if ($now <= $need) {
            return 0;
        }

        return $before > $now ? intdiv(($now - $need) * $apart + $before - $now - 1, $before - $now) : null;
    }

    // Milk

    /** The price moves by one step for every 0.1 of fat. */
    public static function fatPrice(int $baseP, int $baseFatX100, int $stepP, int $fatX100): int
    {
        return $baseP + self::ratio([$fatX100 - $baseFatX100, $stepP], 10);
    }

    /** @param list<int> $usedMl */
    public static function milkUnexplained(int $totalMl, array $usedMl): int
    {
        return $totalMl - array_sum($usedMl);
    }

    // Breeding

    public static function breedingDates(string $served, int $cycleDays, int $gestationDays, int $dryDays): array
    {
        return [
            'returnCheck' => self::addDays($served, $cycleDays),
            'dryOff' => self::addDays($served, $gestationDays - $dryDays),
            'calving' => self::addDays($served, $gestationDays),
        ];
    }

    /** Days since the last calving, and how many of them went by without a pregnancy beyond the goal. */
    public static function openDays(string $calved, ?string $served, string $today, int $goal): array
    {
        $open = self::ageDays($calved, $served ?? $today);

        return ['open' => $open, 'lost' => max(0, $open - $goal)];
    }

    /** The next heat on this day or later, counted on from the last one. */
    public static function nextHeat(string $last, int $cycleDays, string $from): string
    {
        $gone = max(0, self::ageDays($last, $from));

        return self::addDays($last, max(1, intdiv($gone + $cycleDays - 1, $cycleDays)) * $cycleDays);
    }

    /** About twelve hours after the heat was first seen: seen in the morning, serve in the evening. Minutes count from midnight. */
    public static function serveAt(string $seen, int $minute): array
    {
        $at = $minute + 720;

        return ['on' => self::addDays($seen, intdiv($at, 1440)), 'minute' => $at % 1440];
    }

    // Weight of an animal

    /** Girth × girth × length ÷ 300 in inches gives pounds; the same in centimetres and grams. A guess, not a weighing. */
    public static function tapeWeight(int $girthCm, int $lengthCm): int
    {
        return self::ratio([$girthCm, $girthCm, $lengthCm, 45_359_237], 491_611_920);
    }

    /** Grams a day between two weighings. */
    public static function dailyGain(int $fromG, int $toG, int $days): ?int
    {
        return $days > 0 ? self::ratio([$toG - $fromG], $days) : null;
    }

    /** A day of the moon calendar by the usual table. The sighting of the moon can move it by a day or two. */
    public static function moonDay(int $year, int $month, int $day): string
    {
        return self::addDays('1970-01-01', intdiv(11 * $year + 3, 30) + 354 * $year + 30 * $month - intdiv($month - 1, 2) + $day + 1948055 - 2440588);
    }

    // Stock and money

    public static function daysLeft(int $stock, int $perDay): ?int
    {
        return $perDay > 0 ? intdiv(max(0, $stock), $perDay) : null;
    }

    /** More birds than the shed holds, by its written capacity or by the floor each bird needs. A square foot is 929.0304 cm². */
    public static function crowded(int $birds, ?int $capacity, ?int $lengthCm, ?int $widthCm, ?int $sqftX100): bool
    {
        return ($capacity !== null && $birds > $capacity)
            || ($lengthCm !== null && $widthCm !== null && $sqftX100 !== null && $lengthCm * $widthCm * 1_000_000 < $birds * $sqftX100 * 9_290_304);
    }

    /** Worth asking once before it is saved: many times yesterday's number, and not a small number. */
    public static function unusual(int $value, ?int $yesterday, int $times, int $least): bool
    {
        return $yesterday !== null && $value >= $least && $value >= max(1, $yesterday) * $times;
    }

    /** Quantity in grams or millilitres, price for a kilogram or a litre. */
    public static function amount(int $qty, int $priceP): int
    {
        return self::ratio([$qty, $priceP], 1000);
    }

    public static function creditCost(int $cashP, int $creditP, int $days): array
    {
        $extra = $creditP - $cashP;

        return [
            'extraP' => $extra,
            'percentX10' => $cashP > 0 ? self::ratio([$extra, 1000], $cashP) : null,
            'yearPercent' => $cashP > 0 && $days > 0 ? self::ratio([$extra, 365, 100], [$cashP, $days]) : null,
        ];
    }

    /**
     * Shares whose sum is exactly the amount. Paisa left over go to the largest remainders, the first one when equal.
     *
     * @param  list<int>  $weights
     * @return list<int>|null
     */
    public static function split(int $amountP, array $weights): ?array
    {
        $total = array_sum($weights);
        if ($total <= 0 || min($weights) < 0) {
            return null;
        }
        $sign = $amountP < 0 ? -1 : 1;
        $shares = $rests = [];
        foreach ($weights as $i => $weight) {
            [$q, $r] = BigInteger::of(abs($amountP))->multipliedBy($weight)->quotientAndRemainder($total);
            $shares[$i] = $q->toInt();
            $rests[$i] = $r->toInt();
        }
        $order = array_keys($weights);
        usort($order, fn ($a, $b) => $rests[$b] <=> $rests[$a] ?: $a <=> $b);
        $left = abs($amountP) - array_sum($shares);
        for ($i = 0; $i < $left; $i++) {
            $shares[$order[$i]]++;
        }

        return array_map(fn ($s) => $s * $sign, $shares);
    }

    // Debts, needs and money ahead

    /**
     * What is still owed and how old it is, when the oldest is always paid first. Payments have a minus.
     *
     * @param  list<array{on: string, p: int}>  $lines
     */
    public static function aging(array $lines, string $today): array
    {
        $paid = -array_sum(array_filter(array_column($lines, 'p'), fn ($p) => $p < 0));
        $debts = array_values(array_filter($lines, fn ($l) => $l['p'] > 0));
        usort($debts, fn ($a, $b) => $a['on'] <=> $b['on']);
        $out = ['leftP' => array_sum(array_column($lines, 'p')), 'to30' => 0, 'to60' => 0, 'to90' => 0, 'over90' => 0, 'oldestOn' => null];
        foreach ($debts as $debt) {
            $off = min($paid, $debt['p']);
            $paid -= $off;
            if (($left = $debt['p'] - $off) > 0) {
                $age = self::ageDays($debt['on'], $today);
                $out[$age <= 30 ? 'to30' : ($age <= 60 ? 'to60' : ($age <= 90 ? 'to90' : 'over90'))] += $left;
                $out['oldestOn'] ??= $debt['on'];
            }
        }

        return $out;
    }

    /**
     * Two books beside each other: the same amount within a few days is the same line. Each line is used once.
     *
     * @param  list<array{on: string, p: int}>  $ours
     * @param  list<array{on: string, p: int}>  $theirs
     */
    public static function matchLines(array $ours, array $theirs, int $within): array
    {
        $pairs = [];
        $left = array_keys($theirs);
        $alone = [];
        foreach ($ours as $i => $our) {
            $best = null;
            foreach ($left as $j) {
                $apart = abs(self::ageDays($our['on'], $theirs[$j]['on']));
                if ($theirs[$j]['p'] === $our['p'] && $apart <= $within && ($best === null || $apart < $best[1])) {
                    $best = [$j, $apart];
                }
            }
            if ($best === null) {
                $alone[] = $i;
            } else {
                $pairs[] = [$i, $best[0]];
                $left = array_values(array_diff($left, [$best[0]]));
            }
        }

        return ['pairs' => $pairs, 'onlyOurs' => $alone, 'onlyTheirs' => $left, 'differenceP' => array_sum(array_column($theirs, 'p')) - array_sum(array_column($ours, 'p'))];
    }

    /** What has to be bought for so many days. A part of a pack is a whole pack. */
    public static function needed(int $perDay, int $days, int $inStore, ?int $pack): array
    {
        $buy = max(0, $perDay * $days - max(0, $inStore));

        return ['total' => $perDay * $days, 'buy' => $buy, 'packs' => $pack === null ? null : intdiv($buy + $pack - 1, $pack)];
    }

    /**
     * The purse over the coming days: its lowest day and the first day on which it is short.
     *
     * @param  list<array{on: string, p: int}>  $moves
     */
    public static function cashAhead(int $cashP, array $moves): array
    {
        $days = [];
        foreach ($moves as $m) {
            $days[$m['on']] = ($days[$m['on']] ?? 0) + $m['p'];
        }
        ksort($days);
        $now = $low = $cashP;
        $lowOn = $shortOn = null;
        foreach ($days as $on => $p) {
            $now += $p;
            if ($lowOn === null || $now < $low) {
                [$low, $lowOn] = [$now, $on];
            }
            $shortOn ??= $now < 0 ? $on : null;
        }

        return ['endP' => $now, 'lowP' => $low, 'lowOn' => $lowOn, 'shortOn' => $shortOn];
    }

    /** Something that serves for years: what one month costs, and what it is worth now. */
    public static function wear(int $priceP, int $endP, int $months, string $boughtOn, string $on): array
    {
        // A month is 30.4375 days, 1461 for every 48, so that nothing is rounded before the end.
        $span = max(1, $months) * 1461;
        $gone = max(0, min($span, self::ageDays($boughtOn, $on) * 48));

        return ['monthP' => self::ratio([$priceP - $endP], max(1, $months)), 'worthP' => $priceP - self::ratio([$priceP - $endP, $gone], $span)];
    }

    /** One line of a ration for one animal a day. Without a weight that the rule asks for there is no amount. */
    public static function ration(?int $weightG, int $milkMl, bool $pregnant, int $per100kgG, int $perLitreG, int $fixedG, int $pregnantG): ?int
    {
        if ($per100kgG > 0 && $weightG === null) {
            return null;
        }

        return self::ratio([$per100kgG * ($weightG ?? 0) + $perLitreG * $milkMl * 100], 100000) + $fixedG + ($pregnant ? $pregnantG : 0);
    }

    /**
     * What a company pays for rearing its birds: a fee for each kilogram, a bonus when a figure is under a mark, a cut when it is over one.
     * Of several marks for the same figure only the one with the largest amount counts. An unknown figure gives neither.
     *
     * @param  list<array{what: string, way: string, at: int, p: int}>  $steps  p is for each kilogram
     */
    public static function contractPay(int $weightG, int $feeP, ?int $fcrX100, ?int $deathX10, array $steps): array
    {
        $best = [];
        foreach ($steps as $s) {
            $now = $s['what'] === 'fcr' ? $fcrX100 : $deathX10;
            if ($now !== null && ($s['way'] === 'under' ? $now < $s['at'] : $now > $s['at'])) {
                $best[$s['way']][$s['what']] = max($best[$s['way']][$s['what']] ?? 0, $s['p']);
            }
        }
        $fee = self::amount($weightG, $feeP);
        $bonus = self::amount($weightG, array_sum($best['under'] ?? []));
        $cut = self::amount($weightG, array_sum($best['over'] ?? []));

        return ['feeP' => $fee, 'bonusP' => $bonus, 'cutP' => $cut, 'totalP' => $fee + $bonus - $cut];
    }

    /** The profit when feed costs so much more a kilogram and the birds bring so much more or less. */
    public static function whatIf(int $profitP, int $feedG, int $feedMoreP, int $weightG, int $priceMoreP): array
    {
        $feed = self::amount($feedG, $feedMoreP);
        $sale = self::amount($weightG, $priceMoreP);

        return ['feedP' => $feed, 'saleP' => $sale, 'profitP' => $profitP - $feed + $sale];
    }

    /**
     * What somebody earned in a month (F136). Paid by the month, only the days away go off; paid by the day, only the days
     * that were written count. Half days are why everything is counted twice.
     */
    public static function wage(string $pay, int $rateP, int $monthDays, int $countedDays, int $absentX2, int $presentX2): int
    {
        return $pay === 'day' ? self::ratio([$rateP, $presentX2], 2) : self::ratio([$rateP, max(0, 2 * $countedDays - $absentX2)], 2 * $monthDays);
    }

    // Withdrawal period

    /** Sale is held through the last day of the period. An unknown period is never taken as zero. */
    public static function withdrawal(string $lastDose, ?int $days): array
    {
        return $days === null
            ? ['known' => false, 'heldThrough' => null, 'freeFrom' => null]
            : ['known' => true, 'heldThrough' => self::addDays($lastDose, $days), 'freeFrom' => self::addDays($lastDose, $days + 1)];
    }

    public static function saleHeld(string $today, string $lastDose, ?int $days): bool
    {
        return $days === null || $today <= self::addDays($lastDose, $days);
    }

    // Early signal

    /**
     * Today against the farm's own last seven days. A missing day is left out, never counted as zero; three days are the least.
     *
     * @param  list<int|null>  $last7
     */
    public static function trend(int $today, array $last7, int $limitPercent): array
    {
        $known = array_values(array_filter($last7, fn ($v) => $v !== null));
        $estimated = count($known) < 7;
        $sum = array_sum($known);
        if (count($known) < 3 || $sum <= 0) {
            return ['average' => null, 'changeX10' => null, 'signal' => 'none', 'estimated' => $estimated];
        }
        $difference = $today * count($known) - $sum;
        $beyond = abs($difference) * 100 >= $sum * $limitPercent;

        return [
            'average' => self::ratio([$sum], count($known)),
            'changeX10' => self::ratio([$difference, 1000], $sum),
            'signal' => $beyond ? ($difference < 0 ? 'low' : 'high') : 'none',
            'estimated' => $estimated,
        ];
    }

    // Days

    public static function addDays(string $date, int $days): string
    {
        return self::day($date)->modify(sprintf('%+d days', $days))->format('Y-m-d');
    }

    /** The day the chicks arrive is day 0. */
    public static function ageDays(string $placedOn, string $on): int
    {
        return intdiv(self::day($on)->getTimestamp() - self::day($placedOn)->getTimestamp(), 86400);
    }

    /** Dhaka has been at UTC+6 without summer time since 2010, so a phone needs no time zone table. */
    public static function dhakaDate(int $utcSeconds): string
    {
        return gmdate('Y-m-d', $utcSeconds + 21600);
    }

    /** A phone clock that was set back never goes before the last time seen from the server. */
    public static function trustedNow(int $phoneSeconds, int $lastServerSeconds): int
    {
        return max($phoneSeconds, $lastServerSeconds);
    }

    private static function day(string $date): DateTimeImmutable
    {
        return new DateTimeImmutable($date.' 00:00:00', new DateTimeZone('UTC'));
    }
}
