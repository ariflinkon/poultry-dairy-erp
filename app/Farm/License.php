<?php

namespace App\Farm;

use App\Models\Farm;

/**
 * What the package allows, from the last answer of geckox.net (kept in accounts.access).
 * Entitlement `platforms` lists `web` and `android`/`ios`. Reading and export go on after the end; writing stops when the extra days are over.
 */
final class License
{
    public static function access(): ?array
    {
        return Farm::findOrFail(app(CurrentFarm::class)->id())->account->access;
    }

    /** Is this kind of client part of the package? A browser on a phone is also the web. */
    public static function covers(string $client): bool
    {
        $platforms = self::access()['entitlements']['platforms'] ?? [];

        return $client === 'web' ? in_array('web', $platforms, true) : (bool) array_intersect(['android', 'ios'], $platforms);
    }

    public static function mayWrite(string $client, ?int $writtenAt = null): bool
    {
        $access = self::access();
        if ($access === null || in_array($access['status'] ?? null, ['suspended', 'revoked'], true)) {
            return false;
        }
        $end = $access['grace_until'] ?? $access['ends_at'] ?? null;
        $now = now()->timestamp;
        // A phone may bring what it wrote in time. Without a time, or with one from the future, now counts.
        $moment = $client === 'app' && $writtenAt !== null ? min($writtenAt, $now) : $now;

        return $end === null || $moment <= $end;
    }
}
