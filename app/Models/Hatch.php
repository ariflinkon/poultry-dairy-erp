<?php

namespace App\Models;

use App\Farm\BelongsToFarm;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Hatch extends Model
{
    use BelongsToFarm, HasUuids;

    protected $table = 'hatches';

    protected $guarded = ['farm_id'];
}
