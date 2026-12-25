<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // The day on which everything of this customer goes, because the owner asked for it.
        Schema::table('accounts', fn (Blueprint $t) => $t->timestamp('erase_at')->nullable()->index());
    }

    public function down(): void
    {
        Schema::table('accounts', fn (Blueprint $t) => $t->dropColumn('erase_at'));
    }
};
