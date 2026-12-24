<?php

namespace App\Farm;

/** Numbers and days in Bangla, for the few pages that the server writes itself. */
final class Words
{
    private const MONTHS = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];

    public static function digits(string|int $text): string
    {
        return strtr((string) $text, array_combine(range(0, 9), ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯']));
    }

    /** ১২,৩৪,৫৬৭ */
    public static function number(int $n): string
    {
        return self::digits(preg_replace('/(?<=\d)(?=(\d\d)*\d{3}$)/', ',', (string) $n));
    }

    /** Whole taka, and the paisa only when there are some. */
    public static function taka(int $paisa): string
    {
        return '৳'.self::number(intdiv($paisa, 100)).($paisa % 100 === 0 ? '' : '.'.self::digits(sprintf('%02d', $paisa % 100)));
    }

    public static function kg(int $g): string
    {
        return self::number(intdiv($g, 1000)).($g % 1000 < 100 ? '' : '.'.self::digits(intdiv($g % 1000, 100))).' কেজি';
    }

    public static function date(string $day): string
    {
        [$y, $m, $d] = array_map(intval(...), explode('-', $day));

        return self::digits($d).' '.self::MONTHS[$m - 1].' '.self::digits($y);
    }

    public static function age(string $born, string $today): string
    {
        [$y, $m, $d] = array_map(intval(...), explode('-', $born));
        [$ty, $tm, $td] = array_map(intval(...), explode('-', $today));
        $months = ($ty - $y) * 12 + $tm - $m - ($td < $d ? 1 : 0);

        return $months < 1 ? '১ মাসের কম' : trim(($months >= 12 ? self::digits(intdiv($months, 12)).' বছর ' : '').($months % 12 > 0 ? self::digits($months % 12).' মাস' : ''));
    }
}
