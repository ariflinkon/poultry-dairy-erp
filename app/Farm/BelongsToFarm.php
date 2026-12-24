<?php

namespace App\Farm;

use App\Models\Farm;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use LogicException;

/** Every model whose table has a farm_id uses this. Without a chosen farm it refuses to work instead of showing everything. */
trait BelongsToFarm
{
    protected static function bootBelongsToFarm(): void
    {
        static::addGlobalScope('farm', fn (Builder $q) => $q->where($q->qualifyColumn('farm_id'), app(CurrentFarm::class)->id()));
        static::creating(function ($model) {
            $model->farm_id = app(CurrentFarm::class)->id();
        });
        static::updating(function ($model) {
            if ($model->isDirty('farm_id') || $model->farm_id !== app(CurrentFarm::class)->id()) {
                throw new LogicException('A row never moves to another farm.');
            }
        });
    }

    public function farm(): BelongsTo
    {
        return $this->belongsTo(Farm::class);
    }
}
