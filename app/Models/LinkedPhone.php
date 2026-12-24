<?php

namespace App\Models;

use App\Farm\BelongsToFarm;
use Illuminate\Database\Eloquent\Model;

class LinkedPhone extends Model
{
    use BelongsToFarm;

    protected $guarded = ['farm_id'];
}
