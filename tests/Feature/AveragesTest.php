<?php

namespace Tests\Feature;

use App\Farm\Averages;
use App\Farm\CurrentFarm;
use App\Models\AppSetting;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\FarmTestCase;

/** F129: the average of other farms, only from those that agreed, only for them, and never of a few. */
class AveragesTest extends FarmTestCase
{
    use RefreshDatabase;

    /** A farm with cows that each gave this much on one day. */
    private function dairy(int $ml, bool $joins = true): array
    {
        $key = $this->signIn($this->farm());
        $cows = [$this->cow($key), $this->cow($key)];
        $this->done($key, 'milk.record', ['session' => 'am', 'cows' => [['animal_id' => $cows[0], 'ml' => $ml - 500], ['animal_id' => $cows[1], 'ml' => $ml + 500]]], '2027-01-30');
        $joins && $this->done($key, 'farm.save', ['settings' => ['share_figures' => true]]);

        return $key;
    }

    public function test_nineteen_farms_are_too_few_and_twenty_are_enough(): void
    {
        $first = $this->dairy(5000);
        for ($i = 1; $i < 19; $i++) {
            $this->dairy(10000);
        }
        $out = $this->dairy(50000, joins: false);
        Averages::renew();
        $this->assertSame(['joined' => true, 'on' => '2027-02-01', 'rows' => []], $this->books($first, 'others'));

        // The twentieth wrote a wrong number. The tenth at each end is left out: the average of sixteen times ten litres.
        $this->dairy(50000);
        Averages::renew();
        $this->assertSame([['kind' => 'dairy', 'figure' => 'milk_ml', 'own' => 5000, 'others' => 10000]], $this->books($first, 'others')['rows']);

        // Who gives nothing sees nothing, and what is kept names no farm.
        $this->assertSame(['joined' => false, 'rows' => []], $this->books($out, 'others'));
        $this->assertSame(['on', 'rows'], array_keys(AppSetting::read('averages')));
        $this->assertStringNotContainsString('farm', json_encode(AppSetting::read('averages')));

        // A farm that leaves is not in the next average, and is not shown it either.
        $this->done($first, 'farm.save', ['settings' => ['share_figures' => false]]);
        Averages::renew();
        $this->assertSame([], AppSetting::read('averages')['rows']);
        $this->assertFalse($this->books($first, 'others')['joined']);
    }

    public function test_it_is_off_until_the_owner_says_yes_and_a_worker_cannot(): void
    {
        $farm = $this->farm();
        $this->assertNull($farm->setting('share_figures'));
        $this->assertNull($farm->setting('ask_own'));
        $this->assertSame('not_allowed', $this->write($this->signIn($farm, 'worker'), 'farm.save', ['settings' => ['share_figures' => true]])['code']);
        $this->ask($this->signIn($farm, 'worker'), 'GET', 'books/others')->assertForbidden();
    }

    public function test_the_own_figures_come_from_finished_batches(): void
    {
        $key = $this->signIn($farm = $this->farm());
        $batch = $this->batch($key, 1000);
        $this->done($key, 'batch.daily', ['batch_id' => $batch, 'dead' => 20, 'culled' => 0], '2027-01-10');
        $this->done($key, 'batch.sell', ['batch_id' => $batch, 'birds' => 980, 'weight_g' => 1960000, 'price_p' => 15000], '2027-02-01');
        $this->done($key, 'batch.close', ['batch_id' => $batch]);
        $own = app(CurrentFarm::class)->run($farm->id, fn () => Averages::own('2027-02-01'));
        $this->assertSame(20, $own['broiler']['death_x10']);
        $this->assertArrayHasKey('profit_each_p', $own['broiler']);
    }
}
