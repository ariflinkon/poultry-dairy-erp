<?php

namespace App\Farm;

/** Numbers and days in the language of the reader, for the few pages that the server writes itself. */
final class Words
{
    private const MONTHS = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];

    private const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

    private static function bangla(): bool
    {
        return app()->getLocale() === 'bn';
    }

    public static function digits(string|int $text): string
    {
        return ! self::bangla() ? (string) $text : strtr((string) $text, array_combine(range(0, 9), ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯']));
    }

    /** ১২,৩৪,৫৬৭ */
    public static function number(int $n): string
    {
        return self::digits(preg_replace('/(?<=\d)(?=(\d\d)*\d{3}$)/', ',', (string) $n));
    }

    /** Whole taka, and the paisa only when there are some. */
    public static function taka(int $paisa): string
    {
        return ($paisa < 0 ? '−' : '').self::plain(abs($paisa));
    }

    private static function plain(int $paisa): string
    {
        return '৳'.self::number(intdiv($paisa, 100)).($paisa % 100 === 0 ? '' : '.'.self::digits(sprintf('%02d', $paisa % 100)));
    }

    public static function kg(int $g): string
    {
        return self::number(intdiv($g, 1000)).($g % 1000 < 100 ? '' : '.'.self::digits(intdiv($g % 1000, 100))).(self::bangla() ? ' কেজি' : ' kg');
    }

    /** Every gram of a weight that is paid for: ১.৮৫, ৯২, ২৩.৪৫৬ */
    public static function kilo(int $g): string
    {
        $rest = rtrim(sprintf('%03d', $g % 1000), '0');

        return self::number(intdiv($g, 1000)).($rest === '' ? '' : '.'.self::digits($rest)).(self::bangla() ? ' কেজি' : ' kg');
    }

    public static function litre(int $ml): string
    {
        return self::number(intdiv($ml, 1000)).($ml % 1000 < 100 ? '' : '.'.self::digits(intdiv($ml % 1000, 100))).(self::bangla() ? ' লিটার' : ' litres');
    }

    /** 2026-05 */
    public static function month(string $month): string
    {
        [$y, $m] = array_map(intval(...), explode('-', $month));

        return (self::bangla() ? self::MONTHS : self::MONTHS_EN)[$m - 1].' '.self::digits($y);
    }

    public static function date(string $day): string
    {
        [$y, $m, $d] = array_map(intval(...), explode('-', $day));

        return self::digits($d).' '.(self::bangla() ? self::MONTHS : self::MONTHS_EN)[$m - 1].' '.self::digits($y);
    }

    public static function age(string $born, string $today): string
    {
        [$y, $m, $d] = array_map(intval(...), explode('-', $born));
        [$ty, $tm, $td] = array_map(intval(...), explode('-', $today));
        $months = ($ty - $y) * 12 + $tm - $m - ($td < $d ? 1 : 0);

        if (! self::bangla()) {
            return $months < 1 ? 'under 1 month' : trim(($months >= 12 ? intdiv($months, 12).' years ' : '').($months % 12 > 0 ? ($months % 12).' months' : ''));
        }

        return $months < 1 ? '১ মাসের কম' : trim(($months >= 12 ? self::digits(intdiv($months, 12)).' বছর ' : '').($months % 12 > 0 ? self::digits($months % 12).' মাস' : ''));
    }
}
