<?php

namespace App\Models;

use App\Farm\BelongsToFarm;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Calving extends Model
{
    use BelongsToFarm, HasUuids;

    protected $guarded = ['farm_id'];
}
