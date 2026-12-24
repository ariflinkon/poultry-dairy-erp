<?php

namespace App\Models;

use App\Farm\BelongsToFarm;
use Illuminate\Database\Eloquent\Model;

class Operation extends Model
{
    use BelongsToFarm;

    public $timestamps = false;

    protected $guarded = ['farm_id'];

    protected function casts(): array
    {
        return ['data' => 'array', 'result' => 'array', 'received_at' => 'datetime', 'device_at' => 'datetime'];
    }
}
