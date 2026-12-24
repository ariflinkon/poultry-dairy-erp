<?php

namespace App\Models;

use App\Farm\BelongsToFarm;
use Illuminate\Database\Eloquent\Model;

class TaskMark extends Model
{
    use BelongsToFarm;

    protected $guarded = ['farm_id'];
}
