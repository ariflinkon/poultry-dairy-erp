<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Ids are made on the phone, so a shed or a cow can be added without a network.
        Schema::create('units', function (Blueprint $t) {
            $t->uuid('id')->primary();
            $t->foreignId('farm_id')->constrained();
            $t->string('name', 80);
            $t->string('type', 10); // shed, barn, pen
            $t->uuid('inside_id')->nullable();
            $t->string('floor', 10)->nullable(); // floor, cage
            $t->unsignedInteger('length_cm')->nullable();
            $t->unsignedInteger('width_cm')->nullable();
            $t->unsignedInteger('capacity')->nullable();
            $t->string('state', 12)->default('empty');
            $t->date('state_since')->nullable();
            $t->json('place')->nullable(); // on the farm map
            $t->timestamps();
        });

        Schema::create('batches', function (Blueprint $t) {
            $t->uuid('id')->primary();
            $t->foreignId('farm_id')->constrained();
            $t->foreignUuid('unit_id')->nullable()->constrained();
            $t->string('name', 80);
            $t->string('kind', 12);
            $t->string('breed', 60)->nullable();
            $t->string('state', 10)->default('running'); // planned, running, selling, sold, closed
            $t->boolean('isolated')->default(false);
            $t->date('placed_on');
            $t->unsignedInteger('placed');
            $t->unsignedInteger('chick_g')->nullable();
            $t->uuid('hatchery_id')->nullable();
            $t->unsignedBigInteger('standard_id')->nullable(); // version of the breed standard, fixed at the start
            $t->date('closed_on')->nullable();
            $t->json('snapshot')->nullable(); // figures as they were when the batch was closed
            $t->timestamps();
            $t->index(['farm_id', 'state']);
        });

        Schema::create('animals', function (Blueprint $t) {
            $t->uuid('id')->primary();
            $t->foreignId('farm_id')->constrained();
            $t->foreignUuid('unit_id')->nullable()->constrained();
            $t->string('species', 10); // cow, buffalo, goat, sheep
            $t->string('sex', 1);
            $t->string('name', 60)->nullable();
            $t->string('tag', 40)->nullable();
            $t->string('breed', 60)->nullable();
            $t->date('born_on')->nullable();
            $t->uuid('mother_id')->nullable();
            $t->string('father', 80)->nullable();
            $t->string('state', 10); // calf, heifer, served, pregnant, milking, dry, open, bull, sold, dead
            $t->date('state_since')->nullable();
            $t->unsignedSmallInteger('milk_order')->nullable();
            $t->timestamps();
            $t->unique(['farm_id', 'tag']);
            $t->index(['farm_id', 'state']);
        });

        Schema::create('items', function (Blueprint $t) {
            $t->uuid('id')->primary();
            $t->foreignId('farm_id')->constrained();
            $t->string('kind', 10); // feed, medicine, vaccine, semen, other
            $t->string('name', 120);
            $t->string('maker', 80)->nullable();
            $t->string('stage', 12)->nullable();
            $t->unsignedInteger('pack')->nullable(); // grams, millilitres or pieces in one bag or bottle
            $t->unsignedBigInteger('price_p')->nullable(); // last price of 1,000 grams, millilitres or pieces
            $t->timestamps();
        });

        // Dealers, hatcheries, buyers, lenders.
        Schema::create('parties', function (Blueprint $t) {
            $t->uuid('id')->primary();
            $t->foreignId('farm_id')->constrained();
            $t->string('kind', 10);
            $t->string('name', 120);
            $t->text('phone')->nullable(); // encrypted
            $t->unsignedBigInteger('credit_limit_p')->nullable();
            $t->timestamps();
        });

        Schema::create('treatments', function (Blueprint $t) {
            $t->uuid('id')->primary();
            $t->foreignId('farm_id')->constrained();
            $t->foreignUuid('batch_id')->nullable()->constrained();
            $t->foreignUuid('animal_id')->nullable()->constrained();
            $t->foreignUuid('item_id')->nullable()->constrained();
            $t->string('medicine', 120);
            $t->boolean('antibiotic')->nullable();
            $t->string('reason', 200)->nullable();
            $t->string('dose', 120)->nullable();
            $t->string('advised_by', 120)->nullable();
            $t->date('starts_on');
            $t->date('last_dose_on');
            // Null means unknown: the sale stays held and the farmer is sent to the vet. Never zero by itself.
            $t->unsignedSmallInteger('meat_days')->nullable();
            $t->unsignedSmallInteger('milk_days')->nullable();
            $t->unsignedSmallInteger('egg_days')->nullable();
            $t->string('period_source', 200)->nullable();
            $t->string('state', 10)->default('running'); // running, ended, failed, void
            $t->timestamps();
            $t->index(['farm_id', 'batch_id']);
            $t->index(['farm_id', 'animal_id']);
        });

        // Lists with a source, kept by the super admin: breed standards, vaccine plans, medicines, feed values, legal notes.
        Schema::create('reference_lists', function (Blueprint $t) {
            $t->id();
            $t->string('kind', 20);
            $t->string('code', 80);
            $t->unsignedInteger('version');
            $t->string('name', 160);
            $t->json('data');
            $t->text('source');
            $t->date('starts_on');
            $t->string('approved_by', 120)->nullable();
            $t->timestamp('approved_at')->nullable();
            $t->timestamps();
            $t->unique(['kind', 'code', 'version']);
        });
    }
};
