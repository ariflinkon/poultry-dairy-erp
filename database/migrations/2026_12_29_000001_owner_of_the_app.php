<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // What the super admin sets for everybody: the look, the channels and the support number.
        Schema::create('app_settings', function (Blueprint $t) {
            $t->string('key', 40)->primary();
            $t->longText('value'); // encrypted, because the keys of carriers are among it
            $t->timestamps();
        });

        Schema::table('accounts', function (Blueprint $t) {
            $t->timestamp('suspended_at')->nullable();
            $t->string('suspended_reason', 300)->nullable();
        });

        // A phone that holds a place in the package. geckox.net counts them; `hub_id` is its number there, empty while it has not answered.
        Schema::create('account_phones', function (Blueprint $t) {
            $t->id();
            $t->foreignId('account_id')->constrained()->cascadeOnDelete();
            $t->string('device', 64);
            $t->string('name', 80)->nullable();
            $t->string('platform', 10);
            $t->string('version', 20)->nullable();
            $t->string('public_key', 100);
            $t->unsignedBigInteger('hub_id')->nullable();
            $t->timestamps();
            $t->unique(['account_id', 'device']);
        });

        Schema::table('access_tokens', function (Blueprint $t) {
            $t->string('platform', 10)->nullable();
            $t->string('app_version', 20)->nullable();
        });

        // One message that went out by itself. The text and the number are not kept.
        Schema::create('messages', function (Blueprint $t) {
            $t->uuid('id')->primary();
            $t->foreignId('farm_id')->constrained();
            $t->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $t->uuid('party_id')->nullable();
            $t->string('channel', 10);
            $t->string('state', 10); // sending, sent, failed, test
            $t->unsignedSmallInteger('parts')->default(1);
            $t->unsignedInteger('cost_p')->default(0);
            $t->char('month', 7);
            $t->timestamps();
            $t->index(['month', 'channel', 'farm_id']);
        });

        // Until when the owner lets the support look (24 hours).
        Schema::table('farms', fn (Blueprint $t) => $t->timestamp('support_until')->nullable());
    }
};
