<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // `shown` is the farm that anybody may look at, `own` one that a customer tries things out on. Null is a real farm.
        Schema::table('farms', fn (Blueprint $t) => $t->string('sample', 8)->nullable()->index());
    }

    public function down(): void
    {
        Schema::table('farms', fn (Blueprint $t) => $t->dropColumn('sample'));
    }
};
