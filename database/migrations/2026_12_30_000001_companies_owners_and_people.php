<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Feed and medicine that belong to the company whose birds are reared.
        Schema::table('items', fn (Blueprint $t) => $t->foreignUuid('party_id')->nullable()->constrained());

        // What a farmer lets a dealer or a company see (F123). The farmer owns the row and can change or end it at any time.
        Schema::create('grants', function (Blueprint $t) {
            $t->uuid('id')->primary();
            $t->foreignId('farm_id')->constrained();
            $t->foreignUuid('party_id')->constrained();
            $t->foreignId('desk_id')->nullable()->constrained('farms');
            $t->string('token_hash', 64)->unique();
            $t->json('sees');
            $t->timestamp('expires_at')->nullable(); // of the invitation, until somebody took it
            $t->date('until')->nullable();
            $t->timestamp('taken_at')->nullable();
            $t->timestamp('revoked_at')->nullable();
            $t->timestamps();
            $t->index(['desk_id', 'revoked_at']);
            $t->index('farm_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('grants');
        Schema::table('items', fn (Blueprint $t) => $t->dropConstrainedForeignId('party_id'));
    }
};
