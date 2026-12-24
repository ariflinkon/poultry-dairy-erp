<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Work that people write down themselves. What follows from the farm (daily entry, weighing) is worked out, not stored.
        Schema::create('tasks', function (Blueprint $t) {
            $t->uuid('id')->primary();
            $t->foreignId('farm_id')->constrained();
            $t->string('title', 160);
            $t->uuid('unit_id')->nullable();
            $t->uuid('batch_id')->nullable();
            $t->uuid('animal_id')->nullable();
            $t->unsignedBigInteger('for_id')->nullable(); // membership
            $t->date('due_on');
            $t->string('time', 5)->nullable();
            $t->unsignedSmallInteger('repeat_days')->nullable();
            $t->boolean('ended')->default(false);
            $t->timestamps();
            $t->index(['farm_id', 'ended']);
        });

        // "Done" or "later" on one task of one day.
        Schema::create('task_marks', function (Blueprint $t) {
            $t->id();
            $t->foreignId('farm_id')->constrained();
            $t->foreignId('operation_id')->constrained();
            $t->string('task', 80);
            $t->date('due_on');
            $t->string('state', 5); // done, later
            $t->date('until')->nullable();
            $t->timestamps();
            $t->unique(['farm_id', 'task', 'due_on']);
        });

        // Photos and spoken notes. The file itself is encrypted on the disk.
        Schema::create('files', function (Blueprint $t) {
            $t->uuid('id')->primary();
            $t->foreignId('farm_id')->constrained();
            $t->foreignId('user_id')->constrained();
            $t->string('kind', 5); // photo, voice
            $t->uuid('unit_id')->nullable();
            $t->uuid('batch_id')->nullable();
            $t->uuid('animal_id')->nullable();
            $t->date('work_date');
            $t->string('mime', 40);
            $t->unsignedInteger('bytes');
            $t->string('note', 300)->nullable();
            $t->boolean('removed')->default(false);
            $t->timestamps();
            $t->index(['farm_id', 'work_date']);
        });

        // A phone that the owner linked with a QR code. Workers open it with their PIN.
        Schema::create('linked_phones', function (Blueprint $t) {
            $t->id();
            $t->foreignId('farm_id')->constrained();
            $t->foreignId('linked_by')->constrained('users');
            $t->string('device', 64);
            $t->string('name', 80);
            $t->char('hash', 64)->unique();
            $t->timestamp('revoked_at')->nullable();
            $t->timestamps();
        });

        Schema::table('access_tokens', fn (Blueprint $t) => $t->string('device_name', 80)->nullable()->after('device'));

        // From which day the daily entries of this batch are expected: later than the first day when the farm began with the app midway.
        Schema::table('batches', fn (Blueprint $t) => $t->date('counted_from')->nullable()->after('placed_on'));
    }
};
