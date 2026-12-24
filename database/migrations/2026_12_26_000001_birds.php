<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // What the farmer decided for this batch: hours of light, days to widen the brooder, how long it will lay.
        Schema::table('batches', fn (Blueprint $t) => $t->json('plan')->nullable()->after('standard_id'));

        // Until when the farmer wants the shed to stay empty.
        Schema::table('units', fn (Blueprint $t) => $t->date('rest_until')->nullable()->after('state_since'));

        // Batches to come: when to put chicks in, so that they are ready for the day they should be sold.
        Schema::create('batch_plans', function (Blueprint $t) {
            $t->uuid('id')->primary();
            $t->foreignId('farm_id')->constrained();
            $t->foreignUuid('unit_id')->nullable()->constrained();
            $t->string('kind', 12);
            $t->string('title', 120)->nullable();
            $t->unsignedInteger('birds');
            $t->date('place_on');
            $t->date('sell_on');
            $t->unsignedBigInteger('cost_p')->nullable();
            $t->string('state', 8)->default('open'); // open, done, dropped
            $t->timestamps();
            $t->index(['farm_id', 'state']);
        });

        // Eggs in the small hatchery.
        Schema::create('hatches', function (Blueprint $t) {
            $t->uuid('id')->primary();
            $t->foreignId('farm_id')->constrained();
            $t->string('species', 10); // hen, duck, quail, other
            $t->string('name', 80)->nullable();
            $t->foreignUuid('batch_id')->nullable()->constrained(); // whose eggs
            $t->unsignedInteger('eggs');
            $t->date('set_on');
            $t->unsignedSmallInteger('days');
            $t->unsignedSmallInteger('check_day');
            $t->unsignedInteger('clear')->nullable(); // not fertile, seen at the check
            $t->unsignedInteger('dead')->nullable();
            $t->unsignedInteger('hatched')->nullable();
            $t->unsignedInteger('weak')->nullable();
            $t->date('checked_on')->nullable();
            $t->date('hatched_on')->nullable();
            $t->timestamps();
            $t->index(['farm_id', 'set_on']);
        });
    }
};
