<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Everything anybody writes on a farm, from the web or a phone. Never deleted: it is also the history.
        Schema::create('operations', function (Blueprint $t) {
            $t->id();
            $t->foreignId('farm_id')->constrained();
            $t->uuid('uuid');
            $t->string('type', 40);
            $t->foreignId('user_id')->constrained();
            $t->string('client', 3);
            $t->string('device', 64)->nullable();
            $t->date('work_date');
            $t->timestamp('device_at')->nullable();
            $t->timestamp('received_at')->useCurrent();
            $t->json('data');
            $t->char('data_hash', 64);
            $t->string('status', 10); // done, review, refused, reversed
            $t->json('result')->nullable();
            $t->unsignedBigInteger('about_id')->nullable(); // the operation this one meets, corrects or answers
            $t->string('spot', 120)->nullable();            // same shed and day, or same cow and milking
            $t->unique(['farm_id', 'uuid']);
            $t->index(['farm_id', 'spot', 'status']);
            $t->index(['farm_id', 'work_date']);
            $t->index(['farm_id', 'status']);
        });

        // Signed quantities. The lines of one operation add up to zero in every ledger, so nothing appears or vanishes.
        Schema::create('ledger_lines', function (Blueprint $t) {
            $t->id();
            $t->foreignId('farm_id')->constrained();
            $t->foreignId('operation_id')->constrained();
            $t->string('ledger', 10);  // birds, stock, eggs, milk, money
            $t->string('account', 30);
            $t->uuid('batch_id')->nullable();
            $t->uuid('item_id')->nullable();
            $t->uuid('animal_id')->nullable();
            $t->uuid('party_id')->nullable();
            $t->uuid('unit_id')->nullable();
            $t->string('grade', 12)->nullable();
            $t->date('work_date');
            $t->bigInteger('qty');
            $t->index(['farm_id', 'ledger', 'account', 'work_date']);
            $t->index(['farm_id', 'batch_id', 'ledger']);
            $t->index(['farm_id', 'animal_id', 'ledger']);
        });

        // The stored total of each account, locked while it changes and checked against the lines every night.
        Schema::create('ledger_balances', function (Blueprint $t) {
            $t->id();
            $t->foreignId('farm_id')->constrained();
            $t->char('key_hash', 40);
            $t->string('ledger', 10);
            $t->string('account', 30);
            $t->uuid('batch_id')->nullable();
            $t->uuid('item_id')->nullable();
            $t->uuid('animal_id')->nullable();
            $t->uuid('party_id')->nullable();
            $t->uuid('unit_id')->nullable();
            $t->string('grade', 12)->nullable();
            $t->bigInteger('qty')->default(0);
            $t->unique(['farm_id', 'key_hash']);
            $t->index(['farm_id', 'ledger', 'account']);
        });

        // Measured values that are no quantity in a ledger: water, temperature, weight, fat.
        Schema::create('readings', function (Blueprint $t) {
            $t->id();
            $t->foreignId('farm_id')->constrained();
            $t->foreignId('operation_id')->constrained();
            $t->string('metric', 24);
            $t->uuid('batch_id')->nullable();
            $t->uuid('animal_id')->nullable();
            $t->uuid('unit_id')->nullable();
            $t->date('work_date');
            $t->bigInteger('value');
            $t->boolean('void')->default(false);
            $t->index(['farm_id', 'batch_id', 'metric', 'work_date']);
            $t->index(['farm_id', 'animal_id', 'metric', 'work_date']);
        });
    }
};
