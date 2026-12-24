<?php

namespace App\Models;

use App\Farm\BelongsToFarm;
use Illuminate\Database\Eloquent\Model;

class StockLot extends Model
{
    use BelongsToFarm;

    public $timestamps = false;

    protected $guarded = ['farm_id'];

    protected function casts(): array
    {
        return ['void' => 'boolean'];
    }
}
