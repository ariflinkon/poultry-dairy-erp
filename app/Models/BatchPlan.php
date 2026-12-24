<?php

namespace App\Models;

use App\Farm\BelongsToFarm;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class BatchPlan extends Model
{
    use BelongsToFarm, HasUuids;

    protected $table = 'batch_plans';

    protected $guarded = ['farm_id'];
}
