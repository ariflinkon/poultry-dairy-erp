<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Str;
use Tests\FarmTestCase;

/** Phase 3: from the brooder to the report card, eggs and the hatchery. */
class BirdsTest extends FarmTestCase
{
    use RefreshDatabase;

    private function id(): string
    {
        return (string) Str::uuid();
    }

    private function row(array $key, string $list, string $id): ?array
    {
        return collect($this->state($key)[$list])->firstWhere('id', $id);
    }

    private function dayOf(array $key, string $batch, string $on): ?array
    {
        return collect($this->row($key, 'batches', $batch)['days'])->firstWhere('on', $on);
    }

    public function test_f019_chicks_from_a_hatchery_partly_on_credit(): void
    {
        $me = $this->signIn($this->farm());
        $this->done($me, 'party.save', ['id' => $hatchery = $this->id(), 'kind' => 'hatchery', 'name' => 'হ্যাচারি']);
        $batch = $this->batch($me, 1000, ['free' => 20, 'dead_on_way' => 5, 'chick_g' => 42, 'price_p' => 5500, 'paid_p' => 3_000_000, 'party_id' => $hatchery]);
        $this->assertSame([1015, $hatchery], [$this->figures($me, $batch)['placed'], $this->row($me, 'batches', $batch)['hatchery_id']]);
        $this->assertSame(2_500_000, $this->row($me, 'parties', $hatchery)['we_owe_p']);
    }

    public function test_f020_f024_signs_belong_to_the_day_and_the_last_word_counts(): void
    {
        $farm = $this->farm();
        $me = $this->signIn($farm);
        $batch = $this->batch($me);
        $this->done($me, 'batch.brood', ['batch_id' => $batch, 'sign' => 'huddled', 'temp_c10' => 301]);
        $this->assertSame('more_than_dead', $this->write($me, 'batch.signs', ['batch_id' => $batch, 'signs' => ['heat' => 1]])['code']);
        $this->done($me, 'batch.daily', ['batch_id' => $batch, 'dead' => 5]);
        $this->assertSame('more_than_dead', $this->write($me, 'batch.signs', ['batch_id' => $batch, 'signs' => ['heat' => 4, 'legs' => 2]])['code']);
        $this->assertSame('bad_data', $this->write($me, 'batch.signs', ['batch_id' => $batch, 'signs' => ['newcastle' => 1]])['code'], 'an illness is not a sign');
        $this->done($me, 'batch.signs', ['batch_id' => $batch, 'signs' => ['heat' => 5]]);
        $this->done($me, 'batch.signs', ['batch_id' => $batch, 'signs' => ['heat' => 3, 'unknown' => 2]]);
        $day = $this->dayOf($me, $batch, '2027-02-01');
        $this->assertSame(['huddled', 301, ['heat' => 3, 'unknown' => 2]], [$day['brood'], $day['temp_c10'], $day['signs']]);
    }

    public function test_f027_the_report_card_keeps_what_later_batches_are_compared_with(): void
    {
        $farm = $this->farm();
        [$me, $manager, $worker] = [$this->signIn($farm), $this->signIn($farm, 'manager'), $this->signIn($farm, 'worker')];
        $feed = $this->feed($me, 2_750_000, 21_450_000);
        $batch = $this->batch($me, 1000, ['price_p' => 5000]);
        $this->done($me, 'batch.daily', ['batch_id' => $batch, 'dead' => 45, 'feed' => [['item_id' => $feed, 'g' => 2_750_000]]]);
        $this->done($me, 'batch.signs', ['batch_id' => $batch, 'signs' => ['heat' => 40]]);
        $this->done($me, 'batch.weigh', ['batch_id' => $batch, 'avg_g' => 900], '2027-01-18');
        $this->done($me, 'batch.weigh', ['batch_id' => $batch, 'avg_g' => 1900]);
        $this->done($me, 'batch.sell', ['batch_id' => $batch, 'birds' => 955, 'weight_g' => 1_814_500, 'price_p' => 16500]);

        // The manager asks, the owner closes.
        $this->assertSame('asked', $this->write($manager, 'batch.close', ['batch_id' => $batch])['code']);
        $this->done($me, 'batch.close', ['batch_id' => $batch, 'note' => 'গরমে ফ্যান বাড়াব']);
        $this->assertNull($this->row($me, 'batches', $batch));
        $past = $this->row($me, 'past', $batch);
        $this->assertSame([[[21, 900], [35, 1900]], [$feed => 2_750_000], ['heat' => 40], 'গরমে ফ্যান বাড়াব', 152],
            [$past['figures']['weights'], $past['figures']['feeds'], $past['figures']['signs'], $past['figures']['note'], $past['figures']['fcr_x100']]);
        $this->assertSame([29_939_250 - 26_450_000, null], [$past['figures']['profit_p'], $this->row($manager, 'past', $batch)['figures']['profit_p'] ?? null]);
        $this->assertArrayNotHasKey('past', $this->state($worker));
    }

    public function test_f028_the_shed_is_cleaned_and_rests_as_long_as_the_farmer_said(): void
    {
        $me = $this->signIn($this->farm());
        $shed = $this->shed($me);
        $this->done($me, 'unit.state', ['id' => $shed, 'state' => 'cleaning'], '2027-01-15');
        $this->done($me, 'unit.state', ['id' => $shed, 'state' => 'disinfecting'], '2027-01-17');
        $this->assertSame('wrong_state', $this->write($me, 'unit.state', ['id' => $shed, 'state' => 'ready'])['code']);
        $this->done($me, 'unit.state', ['id' => $shed, 'state' => 'resting', 'rest_days' => 14], '2027-01-18');
        $state = $this->state($me);
        $this->assertSame('2027-02-01', $state['units'][0]['rest_until']);
        $this->assertSame(["rest:$shed"], array_column($state['today_tasks'], 'task'));
        $chicks = ['id' => $this->id(), 'unit_id' => $shed, 'name' => 'x', 'kind' => 'broiler', 'bought' => 10];
        $this->assertSame('shed_not_ready', $this->write($me, 'batch.place', $chicks)['code']);
        $this->done($me, 'batch.place', ['id' => $this->id(), 'before_ready' => true] + $chicks);
        $this->assertSame(['running', null], [$this->state($me)['units'][0]['state'], $this->state($me)['units'][0]['rest_until']]);
    }

    public function test_f029_a_plan_comes_into_the_list_of_today_and_leaves_it(): void
    {
        $farm = $this->farm();
        [$me, $manager] = [$this->signIn($farm), $this->signIn($farm, 'manager')];
        $this->done($me, 'plan.save', ['id' => $id = $this->id(), 'kind' => 'broiler', 'birds' => 1000, 'place_on' => '2027-02-05', 'sell_on' => '2027-03-10', 'cost_p' => 25_000_000]);
        $this->assertContains("book:$id", array_column($this->state($me)['today_tasks'], 'task'));
        $this->assertSame(25_000_000, $this->row($me, 'plans', $id)['cost_p']);
        $this->assertArrayNotHasKey('cost_p', $this->row($manager, 'plans', $id));
        $this->done($me, 'plan.end', ['id' => $id, 'state' => 'dropped']);
        $this->assertSame([], $this->state($me)['plans']);
    }

    public function test_f031_to_f037_a_laying_flock(): void
    {
        $farm = $this->farm();
        [$me, $worker] = [$this->signIn($farm), $this->signIn($farm, 'worker')];
        $feed = $this->feed($me, 10_000_000, 50_000_000);
        $batch = $this->batch($me, 1000, ['kind' => 'layer', 'price_p' => 4000], '2026-12-01');
        $this->done($me, 'batch.daily', ['batch_id' => $batch, 'dead' => 10, 'feed' => [['item_id' => $feed, 'g' => 1_000_000]]], '2027-01-20');
        $this->done($me, 'eggs.collect', ['batch_id' => $batch, 'good' => 80, 'cracked' => 5], '2027-01-30');
        $this->done($me, 'eggs.collect', ['batch_id' => $batch, 'good' => 15], '2027-01-30');
        $this->done($me, 'batch.daily', ['batch_id' => $batch, 'dead' => 1, 'feed' => [['item_id' => $feed, 'g' => 100_000]]], '2027-01-31');
        $this->done($me, 'eggs.collect', ['batch_id' => $batch, 'good' => 120], '2027-01-31');
        $this->done($me, 'eggs.out', ['batch_id' => $batch, 'grade' => 'good', 'pieces' => 30, 'way' => 'sold', 'price_p' => 1_100_000]);
        $this->done($me, 'eggs.out', ['batch_id' => $batch, 'grade' => 'cracked', 'pieces' => 2, 'way' => 'home']);

        $f = $this->figures($me, $batch);
        $this->assertSame([220, ['cracked' => 3, 'good' => 185], '2027-01-30', 990], [$f['eggs'], collect($f['egg_store'])->sortKeys()->all(), $f['lay_from'], $f['lay_hens']]);
        // Before the first egg: 1,000 chicks and a tonne of feed.
        $this->assertSame(4_000_000 + 5_000_000, $f['rear_p']);
        $day = $this->dayOf($me, $batch, '2027-01-30');
        $this->assertSame([100, ['cracked' => 5, 'good' => 95]], [$day['eggs'], collect($day['grades'])->sortKeys()->all()]);
        $this->assertSame(500_000, $this->dayOf($me, $batch, '2027-01-31')['feed_p']);
        $this->assertSame(33_000, $this->dayOf($me, $batch, '2027-02-01')['eggs_p']);
        $this->assertSame([['week' => 8, 'eggs' => 220, 'hen_days' => 990 + 989]], $this->row($me, 'batches', $batch)['lay_weeks']);

        $this->done($me, 'batch.set', ['batch_id' => $batch, 'plan' => ['lay_months' => 14, 'end_p' => 20_000_000, 'light' => [['day' => 60, 'min' => 660]]]]);
        $this->done($me, 'batch.set', ['batch_id' => $batch, 'plan' => ['light' => [['day' => 62, 'min' => 690]]]]);
        $this->assertSame([14, [['day' => 62, 'min' => 690]]], [$this->row($me, 'batches', $batch)['plan']['lay_months'], $this->row($me, 'batches', $batch)['plan']['light']]);
        $this->assertContains("light:$batch", array_column($this->state($me)['today_tasks'], 'task'));

        $app = json_encode($this->state($worker));
        foreach (['rear_p', 'end_p', 'feed_p', 'eggs_p', 'other_p'] as $money) {
            $this->assertStringNotContainsString("\"$money\"", $app);
        }
    }

    public function test_f038_eggs_of_the_own_hens_become_chicks(): void
    {
        $me = $this->signIn($this->farm());
        $batch = $this->batch($me, 100, ['kind' => 'duck']);
        $this->done($me, 'eggs.collect', ['batch_id' => $batch, 'good' => 60]);
        $eggs = ['id' => $id = $this->id(), 'species' => 'duck', 'eggs' => 50, 'days' => 28, 'check_day' => 7, 'batch_id' => $batch];
        $this->assertSame('not_enough_eggs', $this->write($me, 'hatch.save', ['eggs' => 61] + $eggs)['code']);
        $this->done($me, 'hatch.save', $eggs);
        $this->assertSame(['good' => 10], $this->figures($me, $batch)['egg_store']);
        $this->assertSame('more_than_eggs', $this->write($me, 'hatch.check', ['id' => $id, 'clear' => 50, 'dead' => 1])['code']);
        $this->done($me, 'hatch.check', ['id' => $id, 'clear' => 5, 'dead' => 2]);
        $this->assertSame('more_than_eggs', $this->write($me, 'hatch.out', ['id' => $id, 'hatched' => 44])['code']);
        $this->done($me, 'hatch.out', ['id' => $id, 'hatched' => 40, 'weak' => 1]);
        $this->assertSame([40, '2027-02-01'], [$this->row($me, 'hatches', $id)['hatched'], $this->row($me, 'hatches', $id)['hatched_on']]);
        $this->assertSame('hatch_done', $this->write($me, 'hatch.out', ['id' => $id, 'hatched' => 40])['code']);
    }

    public function test_who_sells_picks_a_name_but_sees_no_debts(): void
    {
        $farm = $this->farm();
        [$me, $manager, $worker] = [$this->signIn($farm), $this->signIn($farm, 'manager'), $this->signIn($farm, 'worker')];
        $this->done($me, 'party.save', ['id' => $this->id(), 'kind' => 'buyer', 'name' => 'পাইকার', 'phone' => '01700000000']);
        $this->assertSame(['id', 'kind', 'name'], array_keys($this->state($manager)['parties'][0]));
        $this->assertArrayNotHasKey('parties', $this->state($worker));
    }
}
