<?php

namespace App\Models;

use App\Farm\Sample;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class Account extends Model
{
    protected $guarded = [];

    /** Those of customers, and not the one that holds the farm for everybody to look at. */
    public function scopeReal(Builder $q): void
    {
        $q->whereNotIn('id', Farm::whereIn('sample', [Sample::SHOWN, Sample::SPARE])->select('account_id'));
    }

    protected function casts(): array
    {
        return ['access' => 'array', 'access_at' => 'datetime', 'access_stale' => 'boolean', 'suspended_at' => 'datetime', 'erase_at' => 'datetime'];
    }
}
