<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Once;

/** What the super admin sets for all farms. */
class AppSetting extends Model
{
    protected $primaryKey = 'key';

    protected $keyType = 'string';

    public $incrementing = false;

    protected $guarded = [];

    protected function casts(): array
    {
        return ['value' => 'encrypted:array'];
    }

    public static function read(string $key, array $else = []): array
    {
        return once(fn () => self::find($key)?->value) ?? $else;
    }

    public static function keep(string $key, array $value): void
    {
        self::updateOrCreate(['key' => $key], ['value' => $value]);
        Once::flush();
    }
}
