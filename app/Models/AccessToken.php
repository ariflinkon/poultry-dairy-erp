<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

/** Read before a farm is known, so it has no farm scope: it is found by its secret alone. */
class AccessToken extends Model
{
    protected $guarded = [];

    protected $hidden = ['hash'];

    protected function casts(): array
    {
        return ['used_at' => 'datetime', 'revoked_at' => 'datetime', 'wipe' => 'boolean'];
    }

    /** @return array{0: self, 1: string} the key and its secret, which is shown only now */
    public static function issue(Membership $membership, string $client, ?string $device = null): array
    {
        $secret = Str::random(48);
        $token = self::create(['farm_id' => $membership->farm_id, 'membership_id' => $membership->id,
            'hash' => hash('sha256', $secret), 'client' => $client, 'device' => $device]);

        return [$token, $secret];
    }

    public static function find(string $secret): ?self
    {
        return self::where('hash', hash('sha256', $secret))->first();
    }
}
