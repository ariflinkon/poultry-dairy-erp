<?php

namespace App\Farm;

/** One value of a report, as words on paper and as a number in Excel. */
final class Cell
{
    public static function said(string $type, string|int|null $v): string
    {
        return match (true) {
            $v === null || $v === '' => '',
            $type === 'date' => Words::date($v),
            $type === 'count' => ($v < 0 ? '−' : '').Words::number(abs($v)),
            $type === 'kg' => Words::kg($v),
            $type === 'gram' => Words::number($v).' '.__('report.units.gram'),
            $type === 'litre' => Words::litre($v),
            $type === 'taka' => Words::taka($v),
            $type === 'percent' => Words::digits(intdiv($v, 10).'.'.($v % 10)).'%',
            $type === 'ratio' => Words::digits(sprintf('%d.%02d', intdiv($v, 100), $v % 100)),
            default => (string) $v,
        };
    }

    /** With its unit in the heading, so that Excel can go on counting with it. */
    public static function counted(string $type, string|int|null $v): string|int|float|null
    {
        return $v === null || is_string($v) ? $v : match ($type) {
            'kg', 'litre' => $v / 1000, 'taka', 'ratio' => $v / 100, 'percent' => $v / 10, default => $v,
        };
    }

    /** The unit that stands in the heading of Excel. */
    public static function unit(string $type): ?string
    {
        return in_array($type, ['kg', 'gram', 'litre', 'taka', 'percent'], true) ? __("report.units.$type") : null;
    }

    public static function right(string $type): bool
    {
        return ! in_array($type, ['text', 'date'], true);
    }
}
