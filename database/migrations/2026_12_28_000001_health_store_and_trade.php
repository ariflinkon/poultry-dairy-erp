<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // One vaccination of a batch, an animal or all animals of a species: due, done, or left out with a reason.
        Schema::create('vaccinations', function (Blueprint $t) {
            $t->uuid('id')->primary();
            $t->foreignId('farm_id')->constrained();
            $t->foreignUuid('batch_id')->nullable()->constrained();
            $t->foreignUuid('animal_id')->nullable()->constrained();
            $t->string('species', 10)->nullable();
            $t->string('name', 120);
            $t->string('way', 80)->nullable();
            $t->date('due_on');
            $t->date('until_on')->nullable();
            $t->unsignedSmallInteger('repeat_days')->nullable();
            $t->string('source', 300)->nullable();
            $t->string('state', 7)->default('due'); // due, done, skipped
            $t->date('done_on')->nullable();
            $t->unsignedInteger('count')->nullable();
            $t->unsignedSmallInteger('vials')->nullable();
            $t->uuid('item_id')->nullable();
            $t->string('lot_no', 40)->nullable();
            $t->date('expires_on')->nullable();
            $t->boolean('cold')->nullable(); // was it kept cold until it was given
            $t->string('given_by', 120)->nullable();
            $t->string('reason', 200)->nullable();
            $t->timestamps();
            $t->index(['farm_id', 'state', 'due_on']);
        });

        // Small books of the farm: visitors, weekly safety list, isolation, power cuts, air, dung, inquiries, orders, plots, machines and so on.
        // What is written in them may name people, so it is encrypted. Quantities and money stay in the ledger.
        Schema::create('records', function (Blueprint $t) {
            $t->uuid('id')->primary();
            $t->foreignId('farm_id')->constrained();
            $t->foreignId('user_id')->constrained();
            $t->string('kind', 12);
            $t->foreignUuid('unit_id')->nullable()->constrained();
            $t->foreignUuid('batch_id')->nullable()->constrained();
            $t->foreignUuid('animal_id')->nullable()->constrained();
            $t->foreignUuid('party_id')->nullable()->constrained();
            $t->date('on');
            $t->date('until')->nullable();
            $t->boolean('open')->default(true);
            $t->text('data');
            $t->timestamps();
            $t->index(['farm_id', 'kind', 'on']);
        });

        // One delivery of something that spoils, or that was bought on credit at another price than in cash.
        Schema::create('stock_lots', function (Blueprint $t) {
            $t->id();
            $t->foreignId('farm_id')->constrained();
            $t->foreignId('operation_id')->constrained();
            $t->foreignUuid('item_id')->constrained();
            $t->foreignUuid('party_id')->nullable()->constrained();
            $t->date('work_date');
            $t->unsignedBigInteger('qty');
            $t->unsignedBigInteger('cost_p');
            $t->unsignedBigInteger('cash_p')->nullable(); // what the same would have cost in cash
            $t->unsignedSmallInteger('credit_days')->nullable();
            $t->string('lot_no', 40)->nullable();
            $t->date('expires_on')->nullable();
            $t->boolean('void')->default(false);
            $t->index(['farm_id', 'item_id', 'work_date']);
        });

        Schema::table('items', function (Blueprint $t) {
            $t->boolean('cold')->default(false);
            $t->unsignedInteger('low_qty')->nullable(); // tell when less than this is left
        });

        // What a photo shows when it is no animal, batch or shed: a prescription, a bill, an inquiry.
        Schema::table('files', fn (Blueprint $t) => $t->uuid('about_id')->nullable()->after('animal_id')->index());

        Schema::table('farms', function (Blueprint $t) {
            $t->string('district', 40)->nullable();
            $t->string('upazila', 60)->nullable();
            $t->date('locked_until')->nullable(); // no entry on or before this day changes any more
        });

        // The starting plan that the owner's brief gives for broilers, with its source. The app asks to compare it with one's own vet.
        DB::table('reference_lists')->insert([
            'kind' => 'vaccine_plan', 'code' => 'broiler', 'version' => 1, 'name' => 'ব্রয়লার', 'starts_on' => '2026-12-24',
            'source' => 'শেরেবাংলা কৃষি বিশ্ববিদ্যালয়ের পাঠ, https://sau.edu.bd/public/uploads/pdf/dept/class_lecture/27_2021-09-16_6143238e9bdff.pdf',
            'data' => json_encode(['kinds' => ['broiler'], 'rows' => [
                ['from' => 6, 'to' => 7, 'name' => 'রানীক্ষেত', 'way' => 'চোখ বা নাকে ফোঁটা'],
                ['from' => 10, 'to' => 12, 'name' => 'গামবোরো', 'way' => 'খাবার পানি'],
                ['from' => 18, 'to' => 21, 'name' => 'রানীক্ষেত (লাসোটা)', 'way' => 'খাবার পানি'],
                ['from' => 24, 'to' => 30, 'name' => 'গামবোরো', 'way' => 'খাবার পানি'],
            ]], JSON_UNESCAPED_UNICODE),
            'approved_by' => 'docs/SPEC.md', 'approved_at' => now(), 'created_at' => now(), 'updated_at' => now(),
        ]);
    }
};
