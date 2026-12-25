<?php

namespace App\Farm;

use App\Models\Animal;
use App\Models\Batch;
use App\Models\Farm;
use App\Models\LedgerBalance;
use App\Ops\Refused;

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

    /** Stopped by the super admin: everything can still be read and taken out. */
    public static function suspended(): bool
    {
        return Farm::findOrFail(app(CurrentFarm::class)->id())->account->suspended_at !== null;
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
        if (self::suspended() || $access === null || in_array($access['status'] ?? null, ['suspended', 'revoked'], true)) {
            return false;
        }
        $end = $access['grace_until'] ?? $access['ends_at'] ?? null;
        $now = now()->timestamp;
        // A phone may bring what it wrote in time. Without a time, or with one from the future, now counts.
        $moment = $client === 'app' && $writtenAt !== null ? min($writtenAt, $now) : $now;

        return $end === null || $moment <= $end;
    }

    /**
     * How many more fit into the size of the package, in all farms of the owner together. Null is without a limit.
     * The size stops only what begins: a batch and an animal that comes from outside. A calf that is born and the daily work go on.
     *
     * @return array{birds: ?int, cattle: ?int, batches: ?int}
     */
    public static function room(): array
    {
        $here = Farm::findOrFail(app(CurrentFarm::class)->id());
        // A sample to try things out on takes no place of the package, and has no limit either.
        $most = $here->sample === null ? self::access()['entitlements'] ?? [] : [];
        $farms = Farm::whereNull('sample')->where('account_id', $here->account_id)->pluck('id');
        $running = Batch::withoutGlobalScope('farm')->whereIn('farm_id', $farms)->where('state', '!=', 'closed');
        $has = [
            'birds' => fn () => (int) LedgerBalance::withoutGlobalScope('farm')->whereIn('farm_id', $farms)->where('ledger', 'birds')->where('account', 'shed')->whereIn('batch_id', (clone $running)->select('id'))->sum('qty'),
            'cattle' => fn () => Animal::withoutGlobalScope('farm')->whereIn('farm_id', $farms)->whereNotIn('state', HerdBook::GONE)->count(),
            'batches' => fn () => $running->count(),
        ];

        return array_map(fn ($what) => isset($most["max_$what"]) ? max(0, $most["max_$what"] - $has[$what]()) : null, ['birds' => 'birds', 'cattle' => 'cattle', 'batches' => 'batches']);
    }

    /** @throws Refused */
    public static function fits(string $what, int $more): void
    {
        $room = self::room()[$what];
        if ($room !== null && $more > $room) {
            throw new Refused("no_room_$what", ['most' => self::access()['entitlements']["max_$what"], 'room' => $room]);
        }
    }
}
