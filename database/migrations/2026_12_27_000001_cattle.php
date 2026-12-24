<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('animals', function (Blueprint $t) {
            $t->string('chip', 40)->nullable()->after('tag'); // number of an RFID or NFC tag
            $t->date('calved_on')->nullable();
            $t->date('prev_calved_on')->nullable();
            $t->unsignedTinyInteger('lactation')->default(0); // how many times she has calved
            $t->string('group', 10)->nullable(); // chosen by a person; empty means that it follows from the animal
            $t->json('care')->nullable(); // of a calf: minutes until the first milk, navel, weaning
            $t->string('lot', 60)->nullable(); // animals that are fattened together
            $t->unsignedInteger('target_g')->nullable();
            $t->date('target_on')->nullable();
            $t->unique(['farm_id', 'chip']);
        });

        // One service of a female: waiting, pregnant, returned, unknown, calved, lost.
        Schema::create('services', function (Blueprint $t) {
            $t->uuid('id')->primary();
            $t->foreignId('farm_id')->constrained();
            $t->foreignUuid('animal_id')->constrained();
            $t->date('served_on');
            $t->string('time', 5)->nullable();
            $t->string('way', 7); // straw, bull
            $t->string('sire', 80)->nullable(); // name or number on the straw
            $t->uuid('sire_id')->nullable(); // a male of this farm
            $t->string('breed', 60)->nullable();
            $t->foreignUuid('technician_id')->nullable()->constrained('parties');
            $t->string('state', 8)->default('waiting');
            $t->date('checked_on')->nullable();
            $t->date('ended_on')->nullable();
            $t->timestamps();
            $t->index(['farm_id', 'animal_id', 'served_on']);
        });

        Schema::create('calvings', function (Blueprint $t) {
            $t->uuid('id')->primary();
            $t->foreignId('farm_id')->constrained();
            $t->foreignUuid('animal_id')->constrained();
            $t->uuid('service_id')->nullable();
            $t->date('calved_on');
            $t->string('time', 5)->nullable();
            $t->string('ease', 6); // easy, helped, hard
            $t->string('placenta', 7); // out, waiting
            $t->date('placenta_on')->nullable();
            $t->unsignedTinyInteger('born');
            $t->unsignedTinyInteger('alive');
            $t->timestamps();
            $t->index(['farm_id', 'animal_id']);
        });

        // What was seen or done with one animal: heat, weight, condition, udder test, dry, weaned, gone.
        Schema::create('animal_events', function (Blueprint $t) {
            $t->id();
            $t->foreignId('farm_id')->constrained();
            $t->foreignId('operation_id')->constrained();
            $t->foreignUuid('animal_id')->constrained();
            $t->string('kind', 10);
            $t->date('work_date');
            $t->json('data')->nullable();
            $t->boolean('void')->default(false);
            $t->index(['farm_id', 'animal_id', 'work_date']);
        });

        Schema::create('milk_tests', function (Blueprint $t) {
            $t->id();
            $t->foreignId('farm_id')->constrained();
            $t->foreignId('operation_id')->constrained();
            $t->date('work_date');
            $t->string('source', 6); // own, centre
            $t->uuid('party_id')->nullable();
            $t->unsignedInteger('ml')->nullable();
            $t->unsignedSmallInteger('fat_x100')->nullable();
            $t->unsignedSmallInteger('snf_x100')->nullable();
            $t->unsignedSmallInteger('density_x10')->nullable(); // lactometer
            $t->smallInteger('temp_c10')->nullable();
            $t->boolean('void')->default(false);
            $t->index(['farm_id', 'work_date']);
        });

        // A page that somebody without an account may open. Only the hash of the address is kept.
        Schema::create('shares', function (Blueprint $t) {
            $t->uuid('id')->primary();
            $t->foreignId('farm_id')->constrained();
            $t->foreignId('user_id')->constrained();
            $t->string('kind', 12); // animal_sale
            $t->uuid('about_id');
            $t->char('token_hash', 64)->unique();
            $t->text('data'); // encrypted
            $t->timestamp('expires_at');
            $t->timestamp('revoked_at')->nullable();
            $t->timestamps();
            $t->index(['farm_id', 'about_id']);
        });

        // Of the photos of an animal: its face and its two sides.
        Schema::table('files', fn (Blueprint $t) => $t->string('part', 5)->nullable()->after('kind'));

        Schema::table('tasks', fn (Blueprint $t) => $t->string('group', 10)->nullable()->after('animal_id'));

        // How the rows were before this entry, so that a wrong one can be taken back.
        Schema::table('operations', fn (Blueprint $t) => $t->json('undo')->nullable()->after('result'));
    }
};
