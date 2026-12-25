<?php

namespace App\Farm;

use App\Models\ReferenceList;
use App\Ops\FarmOps;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

/**
 * The lists of the super admin: what is not known to the code and never guessed. Each has a source, a version and somebody who approved it.
 * A version is never changed. A new one is written beside it, waits for its approval, and running batches keep the one they began with.
 */
final class Lists
{
    private const ANIMALS = ['kinds'];

    /** What a lesson can be about (F141). The app shows it beside the forms of that work. */
    public const TOPICS = ['daily', 'brooding', 'weigh', 'eggs', 'milk', 'heat', 'calving', 'calf', 'feed', 'medicine', 'vaccine', 'sick', 'dead', 'clean', 'worker', 'sell', 'money', 'app'];

    private const TOPIC_NAMES = 'daily, brooding, weigh, eggs, milk, heat, calving, calf, feed, medicine, vaccine, sick, dead, clean, worker, sell, money, app';

    /** Columns of the table that is pasted in: [type, must it be there]. `x10`, `x100` and `p` are written with a decimal point and kept as whole numbers. */
    public const KINDS = [
        'breed' => ['name' => 'Breed standards', 'expert' => true, 'fields' => ['kind'], 'help' => 'One line for each day of age. For laying, one line for each week with the day it begins.',
            'columns' => ['day' => ['int', true], 'weight_g' => ['int', false], 'feed_g' => ['int', false], 'water_ml' => ['int', false], 'lay_percent' => ['x10', false], 'temp_c' => ['x10', false], 'light_hours' => ['minutes', false]]],
        'vaccine_plan' => ['name' => 'Vaccine plans', 'expert' => true, 'fields' => self::ANIMALS, 'help' => 'The day of age when a vaccine may first be given, and the last day.',
            'columns' => ['from' => ['int', true], 'to' => ['int', true], 'name' => ['text', true], 'way' => ['text', false]]],
        'medicine' => ['name' => 'Medicines and withdrawal', 'expert' => true, 'fields' => [], 'help' => 'Days after the last dose, as the label says. Leave a cell empty when the label says nothing: an empty cell holds the sale, a 0 does not.',
            'columns' => ['name' => ['text', true], 'maker' => ['text', false], 'antibiotic' => ['yes', false], 'meat_days' => ['int', false], 'milk_days' => ['int', false], 'egg_days' => ['int', false]]],
        'nutrient' => ['name' => 'Nutrients of feedstuffs', 'expert' => true, 'fields' => [], 'help' => 'Energy in kcal for a kilogram, everything else in percent.',
            'columns' => ['name' => ['text', true], 'energy' => ['int', false], 'protein' => ['x100', false], 'fibre' => ['x100', false], 'calcium' => ['x100', false], 'phosphorus' => ['x100', false], 'lysine' => ['x100', false], 'methionine' => ['x100', false], 'dry' => ['x100', false], 'most' => ['x10', false]]],
        'market' => ['name' => 'Market prices', 'expert' => false, 'fields' => ['district'], 'help' => 'Taka for a kilogram of living weight, for one egg or for a litre of milk.',
            'columns' => ['what' => ['what', true], 'low' => ['p', true], 'high' => ['p', true]]],
        'alert' => ['name' => 'Warnings of disease', 'expert' => true, 'fields' => ['words', 'kinds', 'district', 'until'], 'help' => 'Never the name or the place of a farm.', 'columns' => []],
        'service' => ['name' => 'Services nearby', 'expert' => false, 'fields' => ['what', 'phone', 'district', 'upazila'], 'help' => 'A hospital for animals, a laboratory or a public office, with its public number.', 'columns' => []],
        'lesson' => ['name' => 'Lessons', 'expert' => true, 'fields' => ['words', 'kinds', 'what'], 'help' => 'A minute of reading beside the work it is about, one step on each line, never a dose, a withdrawal period or a day of a vaccine. In "What it is" write one of: '.self::TOPIC_NAMES.'.', 'columns' => []],
    ];

    public const WHAT = [...FarmOps::KINDS, 'eggs', 'milk', 'beef'];

    /** @return array<string, array> what the page of the super admin draws */
    public static function described(): array
    {
        return array_map(fn (array $k) => ['name' => $k['name'], 'expert' => $k['expert'], 'fields' => $k['fields'], 'help' => $k['help'], 'columns' => array_keys($k['columns']),
            'must' => array_keys(array_filter($k['columns'], fn ($c) => $c[1]))], self::KINDS);
    }

    /** @throws ValidationException */
    public static function add(array $d): ReferenceList
    {
        $kind = self::KINDS[$d['kind']];
        $data = array_intersect_key(array_filter($d['data'] ?? [], fn ($v) => $v !== null && $v !== '' && $v !== []), array_flip($kind['fields']));
        foreach (['kind' => $data['kind'] ?? null, 'kinds' => $data['kinds'] ?? null] as $field => $value) {
            in_array($field, $kind['fields'], true) && $field !== 'kinds' && $value === null && self::no('data', 'Choose for which animal this is.');
            array_diff((array) $value, FarmOps::KINDS) === [] || self::no('data', 'There is no such kind of animal.');
        }
        if ($d['kind'] === 'vaccine_plan' && ! isset($data['kinds'])) {
            self::no('data', 'Choose for which animals this is.');
        }
        if (isset($data['district']) && ! in_array($data['district'], array_column(Weather::places(), 'id'), true)) {
            self::no('data', 'There is no such district.');
        }
        if ($d['kind'] === 'service') {
            isset($data['district']) || self::no('data', 'A service needs its district.');
            isset($data['what']) || self::no('data', 'Write what kind of service it is.');
        }
        if ($d['kind'] === 'alert') {
            isset($data['words']) || self::no('data', 'Write what a farmer should do.');
        }
        if ($d['kind'] === 'lesson') {
            isset($data['words']) || self::no('data', 'Write the steps, one on each line.');
            in_array($data['what'] = mb_strtolower(trim($data['what'] ?? '')), self::TOPICS, true) || self::no('data', 'A lesson is about one of: '.self::TOPIC_NAMES.'.');
        }
        // Everything that a page asks for is there, also when it is empty.
        $data += match ($d['kind']) {
            'market' => ['district' => null], 'alert' => ['district' => null, 'kinds' => [], 'until' => null], 'service' => ['upazila' => null, 'phone' => null], default => [],
        };
        if ($kind['columns'] !== []) {
            $data[['breed' => 'days', 'market' => 'prices'][$d['kind']] ?? 'rows'] = self::finish($d['kind'], self::rows($kind['columns'], (string) ($d['rows'] ?? '')));
        }

        return DB::transaction(function () use ($d, $data) {
            $code = mb_substr(trim($d['code'] ?? '') ?: $d['name'], 0, 80);
            $last = ReferenceList::where('kind', $d['kind'])->where('code', $code)->lockForUpdate()->max('version');

            return ReferenceList::create(['kind' => $d['kind'], 'code' => $code, 'version' => $last + 1, 'name' => $d['name'], 'source' => $d['source'], 'starts_on' => $d['starts_on'], 'data' => $data]);
        });
    }

    /** Reads a table that was copied from a spreadsheet: tabs or commas, with the names of the columns in the first line. */
    private static function rows(array $columns, string $text): array
    {
        $lines = array_values(array_filter(preg_split('/\R/', str_replace("\u{FEFF}", '', $text)), fn ($l) => trim($l, " \t,") !== ''));
        count($lines) > 1 || self::no('rows', 'Paste the table with the names of the columns in the first line.');
        count($lines) <= 2001 || self::no('rows', 'A list holds 2000 lines at most.');
        $by = str_contains($lines[0], "\t") ? "\t" : ',';
        $cells = fn (string $l) => array_map('trim', str_getcsv($l, $by, '"', ''));
        $head = array_map(fn ($h) => str_replace([' ', '%'], ['_', 'percent'], mb_strtolower($h)), $cells($lines[0]));
        $unknown = array_diff($head, array_keys($columns), ['']);
        $unknown === [] || self::no('rows', 'Unknown column: '.implode(', ', $unknown).'. The columns are '.implode(', ', array_keys($columns)).'.');
        foreach ($columns as $name => [, $must]) {
            $must && ! in_array($name, $head, true) && self::no('rows', "The column $name is missing.");
        }
        $rows = [];
        foreach (array_slice($lines, 1) as $i => $line) {
            $row = [];
            foreach ($cells($line) as $at => $value) {
                if (($head[$at] ?? '') === '' || $value === '') {
                    continue;
                }
                $row[$head[$at]] = self::read($columns[$head[$at]][0], strtr($value, array_combine(['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'], range(0, 9))), $i + 2, $head[$at]);
            }
            foreach ($columns as $name => [, $must]) {
                $must && ! isset($row[$name]) && self::no('rows', 'Line '.($i + 2).": $name is empty.");
            }
            $rows[] = $row;
        }

        return $rows;
    }

    private static function read(string $type, string $v, int $line, string $column): mixed
    {
        $bad = fn () => self::no('rows', "Line $line, $column: \"".mb_substr($v, 0, 40).'" is not understood.');
        if ($type === 'text') {
            return mb_substr($v, 0, 160);
        }
        if ($type === 'yes') {
            return match (mb_strtolower($v)) {
                'yes', 'y', '1', 'true', 'হ্যাঁ' => true, 'no', 'n', '0', 'false', 'না' => false, default => $bad()
            };
        }
        if ($type === 'what') {
            return in_array($v, self::WHAT, true) ? $v : $bad();
        }
        $places = ['int' => 0, 'x10' => 1, 'x100' => 2, 'p' => 2, 'minutes' => 2][$type];
        preg_match('/^(\d{1,7})(?:\.(\d{1,'.max(1, $places).'})0*)?$/', $v, $m) && ($places > 0 || ! isset($m[2])) || $bad();
        // Put together from its digits, so that no fraction is ever lost.
        $n = (int) ($m[1].str_pad($m[2] ?? '', $places, '0'));

        return $type === 'minutes' ? intdiv($n * 60 + 50, 100) : $n;
    }

    /** The names of the columns are for people. What the app reads is named by its unit. */
    private static function finish(string $kind, array $rows): array
    {
        $rename = ['breed' => ['lay_percent' => 'lay_x10', 'temp_c' => 'temp_c10', 'light_hours' => 'light_min'], 'nutrient' => ['most' => 'most_x10'], 'market' => ['low' => 'low_p', 'high' => 'high_p']][$kind] ?? [];
        $out = array_map(function (array $row) use ($rename) {
            $new = [];
            foreach ($row as $k => $v) {
                $new[$rename[$k] ?? $k] = $v;
            }

            return $new;
        }, $rows);
        $key = ['breed' => 'day', 'medicine' => 'name', 'nutrient' => 'name', 'market' => 'what'][$kind] ?? null;
        if ($key !== null) {
            $seen = array_map(fn ($r) => $r[$key].($kind === 'medicine' ? '|'.($r['maker'] ?? '') : ''), $out);
            $twice = array_diff_key($seen, array_unique($seen));
            $twice === [] || self::no('rows', 'Twice in the table: '.str_replace('|', ' ', implode(', ', array_unique($twice))).'.');
        }
        foreach ($out as $i => $r) {
            $at = 'Line '.($i + 2).': ';
            $kind === 'vaccine_plan' && $r['to'] < $r['from'] && self::no('rows', $at.'the last day is before the first.');
            $kind === 'market' && $r['high_p'] < $r['low_p'] && self::no('rows', $at.'the high price is below the low one.');
            max([0, ...array_intersect_key($r, ['meat_days' => 1, 'milk_days' => 1, 'egg_days' => 1])]) > 400 && self::no('rows', $at.'more than 400 days.');
            foreach (['protein', 'fibre', 'calcium', 'phosphorus', 'lysine', 'methionine', 'dry'] as $n) {
                ($r[$n] ?? 0) > 10000 && self::no('rows', $at."$n is above 100 percent.");
            }
        }
        $kind === 'breed' && usort($out, fn ($a, $b) => $a['day'] <=> $b['day']);

        return $out;
    }

    /** The newest approved version of each list. */
    public static function approved(string $kind, string $today)
    {
        return ReferenceList::where('kind', $kind)->whereNotNull('approved_at')->where('starts_on', '<=', $today)->orderByDesc('starts_on')->orderByDesc('version')->orderByDesc('id')->limit(2000)->get()->unique('code')->values();
    }

    /** What a form can be filled in with, so that a farmer need not copy a label: each line with the source it came from. */
    public static function known(string $kind, string $today): array
    {
        $out = [];
        foreach (self::approved($kind, $today) as $list) {
            foreach ($list->data['rows'] as $i => $r) {
                $out[] = ['id' => "$list->id-$i", 'name' => $r['name'], 'maker' => $r['maker'] ?? null, 'source' => mb_substr($list->source, 0, 200), 'values' => array_diff_key($r, ['name' => 1, 'maker' => 1])];
            }
        }
        usort($out, fn ($a, $b) => strcmp($a['name'], $b['name']));

        return $out;
    }

    /** The published lessons for these animals. */
    public static function lessons(array $kinds, string $today): array
    {
        return self::approved('lesson', $today)->filter(fn ($l) => ($l->data['kinds'] ?? []) === [] || array_intersect($l->data['kinds'], $kinds) !== [])->sortBy('id')
            ->map(fn ($l) => ['id' => $l->id, 'topic' => $l->data['what'], 'title' => $l->name, 'words' => $l->data['words']])->values()->all();
    }

    private static function no(string $field, string $words): never
    {
        throw ValidationException::withMessages([$field => $words]);
    }
}
