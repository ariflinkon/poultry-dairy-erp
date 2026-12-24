<?php

namespace Tests\Feature;

use App\Farm\CurrentFarm;
use App\Farm\Ledger;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;
use Tests\FarmTestCase;

class HoldTest extends FarmTestCase
{
    use RefreshDatabase;

    private function treat(array $key, array $more): string
    {
        $this->done($key, 'treatment.save', $more + ['id' => $id = (string) Str::uuid(), 'medicine' => 'ওষুধ', 'starts_on' => '2027-01-03', 'last_dose_on' => '2027-01-05']);

        return $id;
    }

    public function test_t15_sale_opens_at_midnight_in_dhaka(): void
    {
        $me = $this->signIn($this->farm());
        $batch = $this->batch($me);
        $this->treat($me, ['batch_id' => $batch, 'meat_days' => 7, 'period_source' => 'প্যাকেট']);
        $sale = ['batch_id' => $batch, 'birds' => 1, 'weight_g' => 1500, 'price_p' => 14000];

        Carbon::setTestNow('2027-01-12 17:59:00');
        $held = $this->write($me, 'batch.sell', $sale, '2027-01-12');
        $this->assertSame('held', $held['code']);
        $this->assertStringContainsString('2027-01-12', $held['message']);
        // A phone that is a day ahead cannot sell on a day that has not come.
        $this->assertSame('future_day', $this->write($me, 'batch.sell', $sale, '2027-01-13')['code']);
        Carbon::setTestNow('2027-01-12 18:00:00');
        $this->done($me, 'batch.sell', $sale, '2027-01-13');
    }

    public function test_t17_an_unknown_period_holds_and_sends_to_the_vet(): void
    {
        $me = $this->signIn($this->farm());
        $batch = $this->batch($me);
        $this->treat($me, ['batch_id' => $batch]);
        $answer = $this->write($me, 'batch.sell', ['batch_id' => $batch, 'birds' => 1, 'weight_g' => 1500, 'price_p' => 14000]);
        $this->assertSame('period_unknown', $answer['code']);
        $this->assertStringContainsString('ডাক্তারকে জিজ্ঞেস করুন', $answer['message']);
    }

    public function test_days_without_a_source_are_not_taken(): void
    {
        $me = $this->signIn($this->farm());
        $this->assertSame('bad_data', $this->write($me, 'treatment.save', ['id' => (string) Str::uuid(), 'batch_id' => $this->batch($me), 'medicine' => 'x',
            'starts_on' => '2027-01-05', 'last_dose_on' => '2027-01-05', 'meat_days' => 3])['code']);
    }

    public function test_only_the_owner_passes_and_only_with_a_reason(): void
    {
        $farm = $this->farm();
        [$owner, $manager] = [$this->signIn($farm), $this->signIn($farm, 'manager')];
        $batch = $this->batch($owner);
        $this->treat($owner, ['batch_id' => $batch]);
        $sale = ['batch_id' => $batch, 'birds' => 1, 'weight_g' => 1500, 'price_p' => 14000, 'override_reason' => 'ডাক্তার ফোনে বলেছেন'];
        $this->assertSame('override_not_allowed', $this->write($manager, 'batch.sell', $sale)['code']);
        $this->assertSame('ডাক্তার ফোনে বলেছেন', $this->done($owner, 'batch.sell', $sale)['result']['override']['reason']);
    }

    public function test_t16_milk_of_a_held_cow_does_not_reach_the_tank(): void
    {
        $me = $this->signIn($this->farm());
        [$well, $sick] = [$this->cow($me), $this->cow($me)];
        $this->treat($me, ['animal_id' => $sick, 'last_dose_on' => '2027-01-31', 'milk_days' => 3, 'period_source' => 'ব্যবস্থাপত্র']);
        $answer = $this->done($me, 'milk.record', ['session' => 'am', 'mixed_held' => true, 'cows' => [['animal_id' => $well, 'ml' => 8000], ['animal_id' => $sick, 'ml' => 6000]]])['result'];
        $this->assertSame([14000, 6000, [$sick], 'can_mixed'], [$answer['total_ml'], $answer['held_ml'], $answer['held_cows'], $answer['warning']]);
        app(CurrentFarm::class)->run($me['farm'], function () {
            $this->assertSame([8000, 6000], [Ledger::balance('milk', 'tank'), Ledger::balance('milk', 'wasted', ['grade' => 'held'])]);
        });
        $this->assertSame('not_enough_milk', $this->write($me, 'milk.sell', ['ml' => 8001, 'price_p' => 7000])['code']);
    }

    public function test_eggs_are_held_too(): void
    {
        $me = $this->signIn($this->farm());
        $batch = $this->batch($me, 100, ['kind' => 'layer']);
        $this->done($me, 'eggs.collect', ['batch_id' => $batch, 'good' => 90]);
        $this->treat($me, ['batch_id' => $batch, 'last_dose_on' => '2027-01-31', 'egg_days' => 5, 'period_source' => 'প্যাকেট']);
        $this->assertSame('held', $this->write($me, 'eggs.out', ['batch_id' => $batch, 'grade' => 'good', 'pieces' => 30, 'way' => 'sold', 'price_p' => 1_000_000])['code']);
        $this->done($me, 'eggs.out', ['batch_id' => $batch, 'grade' => 'good', 'pieces' => 2, 'way' => 'broken']);
    }
}
