<?php

namespace App\Hub;

use App\Models\AppSetting;
use DOMDocument;
use DOMElement;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;

/** The name and the pictures of the app, set by the super admin and shown on the web, on phones and on the sign-in of geckox.net. The one before is kept. */
final class Face
{
    public const PICTURES = ['light', 'dark', 'icon', 'favicon', 'mail'];

    private const COLOURS = ['main' => '#1F1B16', 'accent' => '#FFC832', 'deep' => '#1F1B16', 'ground' => '#FBF7EE', 'ink' => '#1F1B16'];

    /** What may stand in an SVG. Everything else, scripts and addresses first of all, is a reason to refuse the file. */
    private const TAGS = ['svg', 'g', 'path', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon', 'defs', 'linearGradient', 'radialGradient', 'stop', 'clipPath', 'mask', 'use', 'symbol', 'title', 'desc', 'text', 'tspan', 'style', 'metadata'];

    /** @return array{name: string, name_en: string, pictures: array<string, ?string>} files, not addresses */
    private static function now(): array
    {
        return AppSetting::read('face') + ['name' => __('setup.app_name', locale: 'bn'), 'name_en' => __('setup.app_name', locale: 'en'), 'pictures' => array_fill_keys(self::PICTURES, null)];
    }

    /** For geckox.net: names, addresses of the pictures and the colours. */
    public static function told(): array
    {
        $now = self::now();
        $before = $now['before'] ?? null;

        return ['name' => $now['name'], 'name_en' => $now['name_en'], 'pictures' => array_map(self::url(...), $now['pictures']), 'colours' => self::COLOURS,
            'before' => $before === null ? null : ['name' => $before['name'], 'name_en' => $before['name_en']]];
    }

    /** For the web and the phones. Without a picture they show their own. */
    public static function shown(): array
    {
        $now = self::now();
        $p = $now['pictures'];

        return ['name' => $now['name'], 'name_en' => $now['name_en'], 'icon' => self::url($p['icon'] ?? $p['favicon']), 'favicon' => self::url($p['favicon'] ?? $p['icon']), 'light' => self::url($p['light']), 'dark' => self::url($p['dark'] ?? $p['light'])];
    }

    public static function name(): string
    {
        return self::now()[app()->getLocale() === 'en' ? 'name_en' : 'name'];
    }

    /** @param array<string, ?string> $pictures new ones in base64, null takes one away */
    public static function save(string $name, string $nameEn, array $pictures): void
    {
        $now = self::now();
        $kept = $now['pictures'];
        foreach (array_intersect_key($pictures, array_flip(self::PICTURES)) as $which => $file) {
            $kept[$which] = $file === null ? null : self::store($which, $file);
        }
        // Mail programs show no SVG: a PNG for a light background serves, else the plain name.
        if (array_key_exists('light', $pictures) && ! isset($pictures['mail'])) {
            $kept['mail'] = $kept['light'] !== null && str_ends_with($kept['light'], '.png') ? $kept['light'] : null;
        }
        AppSetting::keep('face', ['name' => $name, 'name_en' => $nameEn, 'pictures' => $kept, 'before' => array_diff_key($now, ['before' => 1])]);
    }

    public static function back(): bool
    {
        $now = self::now();
        if (! isset($now['before'])) {
            return false;
        }
        AppSetting::keep('face', $now['before'] + ['before' => array_diff_key($now, ['before' => 1])]);

        return true;
    }

    private static function url(?string $file): ?string
    {
        return $file === null ? null : url("face/$file");
    }

    /** The name of a file is the hash of what is in it, so a browser may keep it for ever. */
    private static function store(string $which, string $base64): string
    {
        $no = fn (string $words) => throw ValidationException::withMessages(["pictures.$which" => $words]);
        $bytes = base64_decode($base64, true);
        if ($bytes === false || $bytes === '' || strlen($bytes) > 2 * 1024 * 1024) {
            $no('A picture may have 2 MB at most.');
        }
        if (str_starts_with($bytes, "\x89PNG\r\n\x1a\n")) {
            $size = @getimagesizefromstring($bytes);
            if (! $size || $size[0] > 4000 || $size[1] > 4000) {
                $no('This PNG cannot be read, or is larger than 4000 pixels.');
            }
            $type = 'png';
        } else {
            $which === 'mail' && $no('For e-mails the logo has to be a PNG.');
            self::clean($bytes) || $no('Only a PNG or a plain SVG is taken. This file has parts in it that a logo does not need, such as scripts or addresses.');
            $type = 'svg';
        }
        $file = substr(hash('sha256', $bytes), 0, 40).".$type";
        Storage::disk('local')->put("face/$file", $bytes);

        return $file;
    }

    private static function clean(string $svg): bool
    {
        if (preg_match('/<!(DOCTYPE|ENTITY)/i', $svg) || preg_match('/<\?(?!xml\s)/i', $svg)) {
            return false;
        }
        $doc = new DOMDocument;
        $was = libxml_use_internal_errors(true);
        $read = $doc->loadXML($svg, LIBXML_NONET);
        libxml_clear_errors();
        libxml_use_internal_errors($was);
        if (! $read || $doc->documentElement?->localName !== 'svg') {
            return false;
        }
        /** @var DOMElement $e */
        foreach ($doc->getElementsByTagName('*') as $e) {
            if (! in_array($e->localName, self::TAGS, true)) {
                // Drawing programs leave notes of their own in "metadata". They are shown nowhere.
                for ($up = $e->parentNode; $up instanceof DOMElement && $up->localName !== 'metadata'; $up = $up->parentNode);
                if (! $up instanceof DOMElement) {
                    return false;
                }
            }
            if ($e->localName === 'style' && preg_match('/@import|url\s*\(\s*["\']?\s*(?!#)|expression|\\\\/i', $e->textContent)) {
                return false;
            }
            foreach ($e->attributes as $a) {
                $address = $a->localName === 'href' && ! str_starts_with(trim($a->value), '#');
                if (str_starts_with(strtolower($a->localName), 'on') || $address || preg_match('/javascript:|url\s*\(\s*["\']?\s*(?!#)/i', $a->value)) {
                    return false;
                }
            }
        }

        return true;
    }
}
