<?php

namespace App\Models;

use App\Farm\BelongsToFarm;
use Illuminate\Database\Eloquent\Model;

class LedgerBalance extends Model
{
    use BelongsToFarm;

    public $timestamps = false;

    protected $guarded = ['farm_id'];
}
