<?php

namespace App\Farm;

use App\Calc\Calc;
use App\Models\Farm;
use App\Models\ReferenceList;
use App\Models\Unit;

/** Breed standards from an approved list with a source. Without one there is no line to compare with, never an invented one. */
final class Standards
{
    /** The version that holds on the day the batch starts. The batch keeps it to the end. */
    public static function pick(string $kind, ?string $breed, string $day): ?int
    {
        if ($breed === null) {
            return null;
        }

        return self::approved('breed')->where('starts_on', '<=', $day)->where(fn ($q) => $q->where('code', $breed)->orWhere('name', $breed))
            ->orderByDesc('starts_on')->orderByDesc('version')->get()->firstWhere('data.kind', $kind)?->id;
    }

    /** @return list<array{code: string, name: string, kind: string}> */
    public static function breeds(array $kinds): array
    {
        return self::approved('breed')->orderBy('name')->orderByDesc('version')->get()->unique('code')->filter(fn ($l) => in_array($l->data['kind'], $kinds, true))
            ->map(fn ($l) => ['code' => $l->code, 'name' => $l->name, 'kind' => $l->data['kind']])->values()->all();
    }

    /** @param iterable<int> $ids */
    public static function rows(iterable $ids): array
    {
        return ReferenceList::whereIn('id', $ids)->get()->mapWithKeys(fn ($l) => [$l->id => ['name' => $l->name, 'source' => $l->source, 'days' => $l->data['days']]])->all();
    }

    public static function crowded(?Unit $unit, int $birds): bool
    {
        return $unit !== null && Calc::crowded($birds, $unit->capacity, $unit->length_cm, $unit->width_cm, Farm::findOrFail($unit->farm_id)->setting('floor_sqft_x100'));
    }

    private static function approved(string $kind)
    {
        return ReferenceList::where('kind', $kind)->whereNotNull('approved_at');
    }
}
