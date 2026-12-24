<?php

namespace Tests\Feature;

use App\Farm\BelongsToFarm;
use App\Farm\CurrentFarm;
use App\Models\Batch;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;
use LogicException;
use Tests\FarmTestCase;

class IsolationTest extends FarmTestCase
{
    use RefreshDatabase;

    /** Tables that belong to no single farm. A new table is either here, with a reason, or has a farm_id. */
    private const SHARED = ['migrations', 'cache', 'cache_locks', 'jobs', 'job_batches', 'failed_jobs',
        'users', 'accounts', 'farms',   // people and who pays
        'reference_lists', 'app_settings', // the super admin's lists and settings
        'account_phones'];              // phones that hold a place in the package of an account

    public function test_every_table_has_a_farm(): void
    {
        foreach (Schema::getTableListing(Schema::getCurrentSchemaName(), schemaQualified: false) as $table) {
            $this->assertTrue(in_array($table, self::SHARED, true) || Schema::hasColumn($table, 'farm_id'), "$table has no farm_id");
        }
    }

    public function test_every_model_with_a_farm_keeps_to_it(): void
    {
        foreach (glob(app_path('Models/*.php')) as $file) {
            $class = 'App\\Models\\'.basename($file, '.php');
            if (Schema::hasColumn((new $class)->getTable(), 'farm_id') && class_basename($class) !== 'AccessToken') {
                $this->assertContains(BelongsToFarm::class, class_uses_recursive($class), "$class");
            }
        }
    }

    public function test_without_a_farm_nothing_can_be_read(): void
    {
        $this->expectException(LogicException::class);
        app(CurrentFarm::class)->leave();
        Batch::count();
    }

    public function test_one_farm_never_reaches_another(): void
    {
        $mine = $this->signIn($this->farm());
        $theirs = $this->signIn($this->farm());
        $batch = $this->batch($theirs);
        $cow = $this->cow($theirs);

        $this->assertSame([], $this->state($mine)['batches']);
        $this->assertSame([], $this->state($mine)['animals']);
        $tries = [
            ['batch.daily', ['batch_id' => $batch, 'dead' => 1]],
            ['batch.sell', ['batch_id' => $batch, 'birds' => 1, 'weight_g' => 1, 'price_p' => 1]],
            ['milk.record', ['session' => 'am', 'cows' => [['animal_id' => $cow, 'ml' => 1]]]],
            ['treatment.save', ['id' => (string) Str::uuid(), 'batch_id' => $batch, 'medicine' => 'x', 'starts_on' => '2027-01-01', 'last_dose_on' => '2027-01-01']],
        ];
        foreach ($tries as [$type, $data]) {
            $this->assertSame('not_found', $this->write($mine, $type, $data)['code'], $type);
        }
        // The id of another farm's cow is simply taken: nothing of that cow changes.
        $this->assertSame('id_taken', $this->write($mine, 'animal.save', ['id' => $cow, 'species' => 'cow', 'sex' => 'f', 'name' => 'mine', 'state' => 'open'])['code']);
        // A farm id in the request changes nothing.
        $this->assertSame([], $this->ask($mine, 'GET', "state?farm_id={$theirs['farm']}")->json('batches'));
        $this->assertSame(1000, $this->figures($theirs, $batch)['left']);
    }
}
