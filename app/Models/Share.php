<?php

namespace App\Models;

use App\Farm\BelongsToFarm;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Share extends Model
{
    use BelongsToFarm, HasUuids;

    protected $guarded = ['farm_id'];

    protected function casts(): array
    {
        return ['data' => 'encrypted:array', 'expires_at' => 'datetime', 'revoked_at' => 'datetime'];
    }
}
