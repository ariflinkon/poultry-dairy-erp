<?php

namespace App\Farm;

/** The days that a farm goes by. Those of cows are in the brief; those of other animals are empty until somebody who knows writes them. */
final class Herd
{
    /** From about this day on a vet can feel by hand whether a cow is pregnant (University of Wisconsin extension). */
    private const CHECK_DAYS = 35;

    /** @return array{cycle: ?int, gestation: ?int, dry: ?int, check: ?int, wait: int} */
    public static function rules(array $settings, string $species): array
    {
        $of = $species === 'cow' ? $settings : ($settings['species'][$species] ?? []);
        $cow = $species === 'cow';

        return [
            'cycle' => $of['cycle_days'] ?? ($cow ? 21 : null),
            'gestation' => $of['gestation_days'] ?? ($cow ? 283 : null),
            'dry' => $of['dry_days'] ?? ($cow ? 60 : null),
            'check' => $of['check_days'] ?? ($cow ? self::CHECK_DAYS : null),
            'wait' => $of['wait_days'] ?? ($cow ? 45 : 0),
        ];
    }
}
