<?php

namespace App\Farm;

use Illuminate\Contracts\Database\Eloquent\CastsAttributes;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Crypt;

/** What somebody wrote, as JSON. Phone and identity numbers inside it are encrypted, as they are in their own tables. */
final class EntryData implements CastsAttributes
{
    private const SECRET = ['phone', 'nid'];

    private const MARK = 'enc:';

    public function get(Model $model, string $key, mixed $value, array $attributes): ?array
    {
        return $value === null ? null : $this->walk(json_decode($value, true), fn ($v) => is_string($v) && str_starts_with($v, self::MARK) ? Crypt::decryptString(substr($v, 4)) : $v);
    }

    public function set(Model $model, string $key, mixed $value, array $attributes): ?string
    {
        return $value === null ? null : json_encode($this->walk($value, fn ($v) => $v === null ? null : self::MARK.Crypt::encryptString((string) $v)), JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
    }

    private function walk(array $data, callable $change): array
    {
        foreach ($data as $k => $v) {
            $data[$k] = is_array($v) ? $this->walk($v, $change) : (in_array($k, self::SECRET, true) ? $change($v) : $v);
        }

        return $data;
    }
}
