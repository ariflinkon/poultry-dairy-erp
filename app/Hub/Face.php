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
    public const PICTURES = ['light', 'dark', 'icon', 'favicon', 'mail', 'app'];

    /** The look besides the names and pictures. A title that is null follows the name. */
    private const START = ['title' => null, 'title_en' => null, 'font' => 'anek', 'font_en' => 'anek'] + Palette::START;

    /** What may stand in an SVG. Everything else, scripts and addresses first of all, is a reason to refuse the file. */
    private const TAGS = ['svg', 'g', 'path', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon', 'defs', 'linearGradient', 'radialGradient', 'stop', 'clipPath', 'mask', 'use', 'symbol', 'title', 'desc', 'text', 'tspan', 'style', 'metadata'];

    /** @return array<string, mixed> files, not addresses */
    private static function now(): array
    {
        $kept = AppSetting::read('face') + ['name' => __('setup.app_name', locale: 'bn'), 'name_en' => __('setup.app_name', locale: 'en'), 'pictures' => []] + self::START;

        return ['pictures' => $kept['pictures'] + array_fill_keys(self::PICTURES, null)] + $kept;
    }

    /** For geckox.net: names, titles, addresses of the pictures and the colours. */
    public static function told(): array
    {
        $now = self::now();

        return ['name' => $now['name'], 'name_en' => $now['name_en'], 'title' => $now['title'] ?? $now['name'], 'title_en' => $now['title_en'] ?? $now['name_en'], 'pictures' => array_map(self::url(...), $now['pictures']) + ['mark' => self::mark($now)],
            'colours' => ['main' => $now['main'], 'accent' => $now['accent'], 'deep' => $now['main'], 'ground' => '#FBF7EE', 'ink' => $now['main']]];
    }

    /** For the Branding page of the super admin: also what can be chosen, and the one before. */
    public static function page(): array
    {
        $now = self::now();
        $before = $now['before'] ?? null;

        return array_intersect_key($now, self::START) + ['themes' => Palette::THEMES, 'fonts' => Palette::names('font'), 'fonts_en' => Palette::names('font_en'), 'font_files' => ['bn' => Palette::files('font'), 'en' => Palette::files('font_en')],
            'mark' => url('mark').'/{main}-{accent}.svg', 'before' => $before === null ? null : ['name' => $before['name'], 'name_en' => $before['name_en']]] + self::told();
    }

    /** For the web and the phones. Without a picture they show their own; `look` is null while the colours are the ones they have. */
    public static function shown(): array
    {
        $now = self::now();
        $p = $now['pictures'];

        return ['name' => $now['name'], 'name_en' => $now['name_en'], 'title' => $now['title'] ?? $now['name'], 'title_en' => $now['title_en'] ?? $now['name_en'], 'icon' => self::url($p['icon'] ?? $p['favicon']), 'favicon' => self::url($p['favicon'] ?? $p['icon']), 'light' => self::url($p['light']), 'dark' => self::url($p['dark'] ?? $p['light']),
            'app' => $p['icon'] === null ? null : self::url($p['app']), 'mark' => self::mark($now), 'look' => Palette::shades($now['main'], $now['accent'])];
    }

    /** What a page adds after its own style sheet. */
    public static function css(): string
    {
        $now = self::now();

        return Palette::css($now['main'], $now['accent'], $now['font'], $now['font_en']);
    }

    public static function title(): string
    {
        return self::told()[app()->getLocale() === 'en' ? 'title_en' : 'title'];
    }

    /** @param array<string, mixed> $now */
    private static function mark(array $now): string
    {
        return url('mark/'.strtolower(ltrim($now['main'], '#').'-'.ltrim($now['accent'], '#')).'.svg');
    }

    public static function name(): string
    {
        return self::now()[app()->getLocale() === 'en' ? 'name_en' : 'name'];
    }

    /**
     * @param  array<string, mixed>  $sent  name, name_en, and of the look what changes; an empty title follows the name
     * @param  array<string, ?string>  $pictures  new ones in base64, null takes one away
     */
    public static function save(array $sent, array $pictures): void
    {
        $now = self::now();
        $new = ['name' => trim($sent['name']), 'name_en' => trim($sent['name_en'])];
        foreach (self::START as $key => $start) {
            $new[$key] = str_starts_with($key, 'title') && array_key_exists($key, $sent) ? (trim((string) $sent[$key]) ?: null) : ($sent[$key] ?? $now[$key]);
        }
        [$new['main'], $new['accent']] = [strtoupper($new['main']), strtoupper($new['accent'])];
        $recoloured = [$new['main'], $new['accent']] !== [$now['main'], $now['accent']];
        if ($recoloured && $problem = Palette::problem($new['main'], $new['accent'])) {
            throw ValidationException::withMessages(['main' => $problem]);
        }
        $kept = $now['pictures'];
        foreach (array_intersect_key($pictures, array_flip(self::PICTURES)) as $which => $file) {
            $kept[$which] = $file === null ? null : self::store($which, $file);
        }
        // Mail programs show no SVG: a PNG for a light background serves, else the plain name.
        if (array_key_exists('light', $pictures) && ! isset($pictures['mail'])) {
            $kept['mail'] = $kept['light'] !== null && str_ends_with($kept['light'], '.png') ? $kept['light'] : null;
        }
        // The icon of a phone was drawn from the icon or the colours before.
        if (! isset($pictures['app']) && ($recoloured || array_key_exists('icon', $pictures))) {
            $kept['app'] = null;
        }
        AppSetting::keep('face', $new + ['pictures' => $kept, 'before' => array_diff_key($now, ['before' => 1])]);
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
            in_array($which, ['mail', 'app'], true) && $no('For e-mails and phones the picture has to be a PNG.');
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
