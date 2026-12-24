<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Account extends Model
{
    protected $guarded = [];

    protected function casts(): array
    {
        return ['access' => 'array', 'access_at' => 'datetime', 'access_stale' => 'boolean', 'suspended_at' => 'datetime'];
    }
}
