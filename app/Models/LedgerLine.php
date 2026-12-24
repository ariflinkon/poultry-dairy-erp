<?php

namespace App\Models;

use App\Farm\BelongsToFarm;
use Illuminate\Database\Eloquent\Model;
use LogicException;

class LedgerLine extends Model
{
    use BelongsToFarm;

    public $timestamps = false;

    protected $guarded = ['farm_id'];

    protected static function booted(): void
    {
        // A mistake is answered with a new operation that turns the lines around.
        static::updating(fn () => throw new LogicException('Ledger lines are never changed.'));
        static::deleting(fn () => throw new LogicException('Ledger lines are never deleted.'));
    }
}
