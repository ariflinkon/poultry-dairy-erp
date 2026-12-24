<?php

namespace Tests\Feature;

use App\Models\ReferenceList;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Str;
use Tests\FarmTestCase;

/** F074 to F085: vaccines, medicine from the cupboard, care of the herd and early signals. */
class HealthTest extends FarmTestCase
{
    use RefreshDatabase;

    private function rows(array $key, string $batch): array
    {
        return array_values(array_filter($this->state($key)['vaccinations'], fn ($v) => $v['batch_id'] === $batch));
    }

    public function test_a_new_batch_gets_its_days_from_the_approved_list_with_the_source(): void
    {
        $key = $this->signIn($this->farm());
        $batch = $this->batch($key, 1000, [], '2027-02-01');
        $rows = $this->rows($key, $batch);
        $this->assertSame(['2027-02-07', '2027-02-11', '2027-02-19', '2027-02-25'], array_column($rows, 'due_on'));
        $this->assertStringContainsString('sau.edu.bd', $rows[0]['source']);
        // The same plan is not put on twice.
        $this->assertSame(0, $this->done($key, 'vaccine.start', ['batch_id' => $batch])['result']['rows']);
    }

    public function test_without_an_approved_list_no_day_is_invented(): void
    {
        $key = $this->signIn($this->farm());
        $this->assertSame([], $this->rows($key, $this->batch($key, 500, ['kind' => 'sonali'], '2027-02-01')));
        ReferenceList::query()->update(['approved_at' => null]);
        $this->assertSame([], $this->rows($key, $this->batch($key, 500, [], '2027-02-01')));
    }

    public function test_a_batch_that_ran_before_the_app_is_not_asked_for_old_days(): void
    {
        $key = $this->signIn($this->farm());
        $batch = $this->batch($key, 1000, ['so_far' => ['dead' => 3]], '2027-01-18');
        $this->assertSame(['2027-02-05', '2027-02-11'], array_column($this->rows($key, $batch), 'due_on'));
    }

    public function test_a_vaccine_uses_whole_vials_and_can_be_taken_back(): void
    {
        $key = $this->signIn($this->farm());
        $batch = $this->batch($key, 1500, [], '2027-01-26');
        $this->done($key, 'item.save', ['id' => $item = (string) Str::uuid(), 'kind' => 'vaccine', 'name' => 'টিকা', 'pack' => 1000, 'cold' => true]);
        $this->done($key, 'stock.buy', ['item_id' => $item, 'qty' => 3000, 'cost_p' => 90000, 'lot_no' => 'B7', 'expires_on' => '2027-02-20']);
        $id = $this->rows($key, $batch)[0]['id'];
        $this->assertContains("vaccine:$id", array_column($this->state($key)['today_tasks'], 'task'));
        $this->assertContains("expires:$item", array_column($this->state($key)['today_tasks'], 'task'));

        $given = $this->done($key, 'vaccine.give', ['id' => $id, 'count' => 1480, 'vials' => 2, 'item_id' => $item, 'lot_no' => 'B7', 'expires_on' => '2027-02-20', 'cold' => true, 'given_by' => 'রহিম']);
        $this->assertSame(60000, $given['result']['cost_p']);
        $row = $this->rows($key, $batch)[0];
        $this->assertSame(['done', 1480, 'B7', true], [$row['state'], $row['count'], $row['lot_no'], $row['cold']]);
        $this->assertSame(1000, collect($this->state($key)['items'])->firstWhere('id', $item)['in_store']);
        $this->assertSame('wrong_state', $this->write($key, 'vaccine.give', ['id' => $id])['code']);

        $this->done($key, 'entry.correct', ['operation_id' => $given['id'], 'reason' => 'ভুল ব্যাচ']);
        $this->assertSame('due', $this->rows($key, $batch)[0]['state']);
        $this->assertSame(3000, collect($this->state($key)['items'])->firstWhere('id', $item)['in_store']);
    }

    public function test_a_repeated_vaccine_of_the_herd_comes_back(): void
    {
        $key = $this->signIn($this->farm());
        $this->cow($key);
        $this->done($key, 'vaccine.save', ['id' => $id = (string) Str::uuid(), 'species' => 'cow', 'name' => 'ক্ষুরা রোগ', 'due_on' => '2027-02-01', 'source' => 'ডা. করিম', 'repeat_days' => 180]);
        $this->assertSame('2027-07-31', $this->done($key, 'vaccine.give', ['id' => $id, 'count' => 1])['result']['next_on']);
        $this->assertSame('bad_data', $this->write($key, 'vaccine.save', ['id' => (string) Str::uuid(), 'species' => 'cow', 'name' => 'x', 'due_on' => '2027-02-01'])['code'], 'a day without a source');
    }

    public function test_a_worker_gives_but_does_not_plan(): void
    {
        $farm = $this->farm();
        $owner = $this->signIn($farm);
        $batch = $this->batch($owner, 100, [], '2027-01-26');
        $unit = collect($this->state($owner)['batches'])->firstWhere('id', $batch)['unit_id'];
        $worker = $this->signIn($farm, 'worker', member: ['unit_ids' => [$unit]]);
        $id = $this->rows($worker, $batch)[0]['id'];
        $this->assertSame('not_allowed', $this->write($worker, 'vaccine.skip', ['id' => $id, 'reason' => 'পরে দেব'])['code']);
        $this->assertSame('not_allowed', $this->write($worker, 'vaccine.give', ['id' => $id, 'cost_p' => 500])['code']);
        $this->done($worker, 'vaccine.give', ['id' => $id, 'count' => 100]);
        $other = $this->rows($owner, $this->batch($owner, 100, [], '2027-01-26'))[0]['id'];
        $this->assertSame('not_your_shed', $this->write($worker, 'vaccine.give', ['id' => $other])['code']);
    }

    public function test_medicine_out_of_the_cupboard_is_a_cost_of_the_batch(): void
    {
        $key = $this->signIn($this->farm());
        $batch = $this->batch($key);
        $this->done($key, 'item.save', ['id' => $item = (string) Str::uuid(), 'kind' => 'medicine', 'name' => 'ওষুধ']);
        $this->done($key, 'stock.buy', ['item_id' => $item, 'qty' => 1000, 'cost_p' => 50000]);
        $saved = $this->done($key, 'treatment.save', ['id' => $id = (string) Str::uuid(), 'batch_id' => $batch, 'medicine' => 'ওষুধ', 'starts_on' => '2027-02-01', 'last_dose_on' => '2027-02-01', 'item_id' => $item, 'used' => 200]);
        $this->assertSame(10000, $saved['result']['cost_p']);
        $this->done($key, 'treatment.use', ['treatment_id' => $id, 'item_id' => $item, 'used' => 100]);
        $this->assertSame(15000, $this->figures($key, $batch)['costs_p']['medicine']);
        $this->assertSame(0, $this->figures($key, $batch)['feed_g'], 'medicine is no feed');
        // Taken back, the medicine is in the cupboard again and holds nothing.
        $this->done($key, 'entry.correct', ['operation_id' => $saved['id'], 'reason' => 'ভুল লেখা']);
        $this->assertSame(900, collect($this->state($key)['items'])->firstWhere('id', $item)['in_store']);
        $this->assertSame([], $this->state($key)['holds']);
    }

    public function test_a_wormer_without_a_known_period_holds_the_milk_of_every_cow(): void
    {
        $key = $this->signIn($this->farm());
        [$a, $b] = [$this->cow($key), $this->cow($key)];
        $this->assertSame('bad_data', $this->write($key, 'herd.care', ['what' => 'worms', 'animals' => [$a]])['code']);
        $this->done($key, 'herd.care', ['what' => 'worms', 'animals' => [$a, $b], 'medicine' => 'কৃমির ওষুধ', 'advised_by' => 'ডা. করিম']);
        $holds = $this->state($key)['holds'];
        $this->assertCount(2, $holds);
        $this->assertNull($holds[0]['milk_days']);
        $this->done($key, 'herd.care', ['what' => 'hooves', 'animals' => [$a, $b]]);
        $this->assertCount(2, $this->state($key)['holds']);
    }

    /** Tests 18 and 19 of the brief. */
    public function test_feed_and_water_below_the_own_week_is_a_signal_that_names_no_disease(): void
    {
        $key = $this->signIn($this->farm());
        $batch = $this->batch($key, 1000, [], '2027-01-20');
        $feed = $this->feed($key, 5000000, 30000000);
        for ($day = 24; $day <= 30; $day++) {
            if ($day !== 27) { // a day that nobody wrote is not a day without feed
                $this->done($key, 'batch.daily', ['batch_id' => $batch, 'feed' => [['item_id' => $feed, 'g' => 100000]], 'water_ml' => 200000], "2027-01-$day");
            }
        }
        $this->done($key, 'batch.daily', ['batch_id' => $batch, 'feed' => [['item_id' => $feed, 'g' => 84000]], 'water_ml' => 168000], '2027-01-31');
        $signal = collect($this->state($key)['today_tasks'])->firstWhere('task', "signal:$batch");
        $this->assertSame(['feed', 'water'], $signal['what']);
        $this->assertSame(-160, $signal['change']['feed']);
        $this->assertTrue($signal['estimated']);
        $words = strtolower(json_encode($signal));
        foreach (['disease', 'medicine', 'রোগ', 'ওষুধ', 'antibiotic'] as $word) {
            $this->assertStringNotContainsString($word, $words);
        }
    }
}
