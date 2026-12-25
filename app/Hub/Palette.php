<?php

namespace App\Hub;

/** The colours and letters that the super admin chose, and every shade that the web and the phone make of them. Milk stays blue and danger stays red: they say something. */
final class Palette
{
    /** main: letters on buttons and the sign-in of the website, with white on it. accent: buttons and the pages about birds, with main on it. */
    public const START = ['main' => '#1F1B16', 'accent' => '#FFC832'];

    /** Ready pairs. None is blue (cattle) or red (danger). */
    public const THEMES = [
        ['name' => 'Yolk', 'main' => '#1F1B16', 'accent' => '#FFC832'], ['name' => 'Young leaf', 'main' => '#16301C', 'accent' => '#A8D672'],
        ['name' => 'Mint', 'main' => '#0F3B34', 'accent' => '#8FDCC0'], ['name' => 'Mango', 'main' => '#3A2208', 'accent' => '#FFB45C'],
        ['name' => 'Mustard field', 'main' => '#2B3310', 'accent' => '#E4D34A'], ['name' => 'Night blue', 'main' => '#1F3A5F', 'accent' => '#FFD166'],
        ['name' => 'Clay', 'main' => '#4A2A1A', 'accent' => '#F0BE98'], ['name' => 'Lilac', 'main' => '#3B2A52', 'accent' => '#D3BFEE'],
    ];

    /** Name for the admin, family, file in public/brand-fonts. The phone app keeps its own letters. */
    public const FONTS = [
        'font' => ['anek' => ['Anek Bangla', 'Anek Bangla', 'anek-bangla-bengali'], 'noto' => ['Noto Sans Bengali', 'Noto Sans Bengali', 'noto-sans-bengali-bengali'], 'baloo' => ['Baloo Da 2', 'Baloo Da 2', 'baloo-da-2-bengali'], 'serif' => ['Noto Serif Bengali', 'Noto Serif Bengali', 'noto-serif-bengali-bengali']],
        'font_en' => ['anek' => ['Anek', 'Anek Latin', 'anek-bangla-latin'], 'inter' => ['Inter', 'Inter', 'inter-latin'], 'source' => ['Source Sans 3', 'Source Sans 3', 'source-sans-3-latin'], 'atkinson' => ['Atkinson Hyperlegible Next', 'Atkinson Hyperlegible Next', 'atkinson-hyperlegible-next-latin']],
    ];

    private const RANGES = ['font' => 'U+0951-0952,U+0964-0965,U+0980-09FE,U+200C-200D,U+20B9,U+25CC', 'font_en' => 'U+0000-00FF,U+2010-2027,U+2030-205E,U+2190-2193,U+2212'];

    /** From resources/css/app.css, which look.dart shares. */
    private const INK = '#1F1B16';

    private const NIGHT_GROUND = '#17140F';

    private const NIGHT_INK = '#F3EDE1';

    /** Null for the colours that are built in. @return array{on: string, accent: string, press: list<string>, field: list<string>, night: list<string>, tint: string, night_tint: string}|null */
    public static function shades(string $main, string $accent): ?array
    {
        if ([$main, $accent] === array_values(self::START)) {
            return null;
        }
        $night = 72;
        while ($night < 96 && self::contrast(self::mix($accent, self::NIGHT_GROUND, $night), self::NIGHT_INK) < 6) {
            $night += 3;
        }

        return ['on' => $main, 'accent' => $accent, 'press' => [self::mix($accent, '#FFFFFF', 15), self::mix($accent, '#000000', 4)], 'field' => [self::mix($accent, '#FFFFFF', 42), $accent, self::mix($accent, '#000000', 7)],
            'night' => [self::mix($accent, self::NIGHT_GROUND, $night), self::mix($accent, self::NIGHT_GROUND, min(98, $night + 9)), self::mix($accent, self::NIGHT_GROUND, min(99, $night + 18))],
            'tint' => self::mix($accent, '#FFFFFF', 80), 'night_tint' => self::mix($accent, self::NIGHT_GROUND, 38)];
    }

    /** Why a pair cannot be read, or null. In English, for the admin of the website. */
    public static function problem(string $main, string $accent): ?string
    {
        if (self::contrast($main, '#FFFFFF') < 7) {
            return 'White letters stand on the main colour, and it is the colour of letters on buttons. Choose a darker one.';
        }
        $shades = self::shades($main, $accent);
        foreach ($shades === null ? [] : [...$shades['press'], ...$shades['field']] as $under) {
            if (min(self::contrast($main, $under), self::contrast(self::INK, $under)) < 4.5) {
                return 'Dark letters cannot be read on this supporting colour. Choose a lighter one.';
            }
        }

        return null;
    }

    /** What a page adds after its own style sheet. Empty while nothing was changed. */
    public static function css(string $main, string $accent, string $font, string $fontEn): string
    {
        $css = '';
        if ($s = self::shades($main, $accent)) {
            $field = fn (array $c): string => "linear-gradient(118deg,$c[0],$c[1] 52%,$c[2])";
            $css = ":root{--yolk:{$s['accent']};--on-yolk:{$s['on']};--tint:{$s['accent']};--press:linear-gradient(180deg,{$s['press'][0]},{$s['press'][1]});--yolk-field:{$field($s['field'])};--field-tint:{$s['tint']};--mark:color-mix(in srgb,{$s['accent']} 22%,transparent)}"
                .":root[data-look='night']{--yolk-field:{$field($s['night'])};--field-tint:{$s['night_tint']}}";
        }
        if ([$font, $fontEn] !== ['anek', 'anek']) {
            $names = [];
            foreach (['font_en' => $fontEn, 'font' => $font] as $key => $chosen) {
                [, $family, $file] = self::FONTS[$key][$chosen];
                $names[] = "'$family'";
                $css .= "@font-face{font-family:'$family';src:url('".self::file($file)."') format('woff2');font-weight:100 900;font-display:swap;unicode-range:".self::RANGES[$key].'}';
            }
            $css .= ':root{--letters:'.implode(',', $names).'}';
        }

        return $css;
    }

    /** @return array<string, string> */
    public static function names(string $key): array
    {
        return array_map(fn (array $f): string => $f[0], self::FONTS[$key]);
    }

    /** @return array<string, string> */
    public static function files(string $key): array
    {
        return array_map(fn (array $f): string => self::file($f[2]), self::FONTS[$key]);
    }

    /** The built-in sign in two colours of the brand. */
    public static function mark(string $main, string $accent): string
    {
        return strtr((string) file_get_contents(public_path('icon.svg')), ['#1F1B16' => $main, '#FFE08A' => self::mix($accent, '#FFFFFF', 42), '#FFC832' => $accent, '#F9AE0C' => self::mix($accent, '#000000', 7)]);
    }

    private static function file(string $name): string
    {
        return url("brand-fonts/$name-wght-normal.woff2");
    }

    private static function mix(string $a, string $b, int $percent): string
    {
        $parts = fn (string $c): array => array_map(hexdec(...), str_split(ltrim($c, '#'), 2));

        return vsprintf('#%02X%02X%02X', array_map(fn (int $x, int $y): int => intdiv($x * (100 - $percent) + $y * $percent, 100), $parts($a), $parts($b)));
    }

    /** As WCAG counts it: from 1 to 21, and words need 4.5. */
    public static function contrast(string $a, string $b): float
    {
        $light = function (string $colour): float {
            [$r, $g, $b] = array_map(fn (string $p): float => ($c = hexdec($p) / 255) <= 0.04045 ? $c / 12.92 : (($c + 0.055) / 1.055) ** 2.4, str_split(ltrim($colour, '#'), 2));

            return 0.2126 * $r + 0.7152 * $g + 0.0722 * $b;
        };
        [$x, $y] = [$light($a), $light($b)];

        return (max($x, $y) + 0.05) / (min($x, $y) + 0.05);
    }
}
