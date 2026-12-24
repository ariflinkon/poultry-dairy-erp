<?php

namespace App\Models;

use App\Farm\BelongsToFarm;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Membership extends Model
{
    use BelongsToFarm;

    protected $guarded = ['farm_id'];

    protected $hidden = ['pin_hash'];

    protected function casts(): array
    {
        return ['unit_ids' => 'array', 'extra' => 'array', 'pin_locked_until' => 'datetime', 'ends_at' => 'datetime'];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function can(string $ability): bool
    {
        return in_array($ability, config("roles.{$this->role}", []), true)
            || ($this->role === 'manager' && in_array($ability, config('roles.manager_extra'), true) && in_array($ability, $this->extra ?? [], true));
    }

    /** A worker reaches only the sheds given to them; everybody else reaches all of the farm. */
    public function reaches(?string $unitId): bool
    {
        return $this->role !== 'worker' || ($unitId !== null && in_array($unitId, $this->unit_ids ?? [], true));
    }
}
