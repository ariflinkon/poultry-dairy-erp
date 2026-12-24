<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class User extends Model
{
    protected $guarded = [];

    protected function casts(): array
    {
        return ['phone' => 'encrypted'];
    }

    protected $hidden = ['phone'];
}
