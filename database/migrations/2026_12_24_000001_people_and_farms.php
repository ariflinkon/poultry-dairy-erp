<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // A person. Owners come from geckox.net (hub_id); workers exist only here and sign in with a PIN on a linked phone.
        Schema::create('users', function (Blueprint $t) {
            $t->id();
            $t->unsignedBigInteger('hub_id')->nullable()->unique();
            $t->string('name', 120);
            $t->text('phone')->nullable(); // encrypted
            $t->string('locale', 5)->default('bn');
            $t->timestamps();
        });

        // Who pays. `access` is the last answer of geckox.net about the package.
        Schema::create('accounts', function (Blueprint $t) {
            $t->id();
            $t->foreignId('owner_id')->unique()->constrained('users');
            $t->string('name', 160);
            $t->json('access')->nullable();
            $t->timestamp('access_at')->nullable();
            $t->boolean('access_stale')->default(false);
            $t->timestamps();
        });

        Schema::create('farms', function (Blueprint $t) {
            $t->id();
            $t->foreignId('account_id')->constrained();
            $t->string('name', 160);
            $t->json('kinds');
            $t->string('mode', 10)->default('easy');
            $t->json('settings')->nullable();
            $t->timestamps();
        });

        Schema::create('memberships', function (Blueprint $t) {
            $t->id();
            $t->foreignId('farm_id')->constrained();
            $t->foreignId('user_id')->constrained();
            $t->string('role', 12);
            $t->json('unit_ids')->nullable(); // a worker's own sheds
            $t->json('extra')->nullable();    // what the owner allows a manager on top
            $t->string('pin_hash')->nullable();
            $t->unsignedTinyInteger('pin_misses')->default(0);
            $t->timestamp('pin_locked_until')->nullable();
            $t->timestamp('ends_at')->nullable();
            $t->timestamps();
            $t->unique(['farm_id', 'user_id']);
        });

        // A key of one person on one farm, for the web or for a phone. Only the hash is kept.
        Schema::create('access_tokens', function (Blueprint $t) {
            $t->id();
            $t->foreignId('farm_id')->constrained();
            $t->foreignId('membership_id')->constrained()->cascadeOnDelete();
            $t->char('hash', 64)->unique();
            $t->string('client', 3); // web, app
            $t->string('device', 64)->nullable();
            $t->boolean('wipe')->default(false);
            $t->timestamp('used_at')->nullable();
            $t->timestamp('revoked_at')->nullable();
            $t->timestamps();
        });
    }
};
