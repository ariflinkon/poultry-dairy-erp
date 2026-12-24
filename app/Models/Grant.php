<?php

namespace App\Models;

use App\Farm\BelongsToFarm;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/** A farmer lets a dealer or a company see a part of the farm. */
class Grant extends Model
{
    use BelongsToFarm, HasUuids;

    protected $guarded = ['farm_id'];

    protected function casts(): array
    {
        return ['sees' => 'array', 'expires_at' => 'datetime', 'taken_at' => 'datetime', 'revoked_at' => 'datetime'];
    }

    public function party(): BelongsTo
    {
        return $this->belongsTo(Party::class);
    }
}
