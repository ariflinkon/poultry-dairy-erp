<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ReferenceList extends Model
{
    protected $guarded = [];

    protected function casts(): array
    {
        return ['data' => 'array', 'approved_at' => 'datetime'];
    }
}
