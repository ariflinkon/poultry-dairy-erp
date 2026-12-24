<?php

namespace Tests\Feature;

use App\Farm\CurrentFarm;
use App\Farm\Ledger;
use App\Models\LedgerLine;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Tests\FarmTestCase;

class EntriesTest extends FarmTestCase
{
    use RefreshDatabase;

    private function assertBooksAreRight(array $key): void
    {
        app(CurrentFarm::class)->run($key['farm'], function () {
            $this->assertSame([], Ledger::mismatches());
            $sums = LedgerLine::query()->toBase()->selectRaw('operation_id, ledger, SUM(qty) AS total')->groupBy('operation_id', 'ledger')->having('total', '!=', 0)->count();
            $this->assertSame(0, $sums, 'an operation made or lost something');
        });
    }

    public function test_t01_t02_t03_a_batch_from_chicks_to_closing(): void
    {
        $me = $this->signIn($this->farm());
        $feed = $this->feed($me, 2_750_000, 21_450_000);
        $batch = $this->batch($me, 1000, ['price_p' => 5000]);
        $this->done($me, 'batch.daily', ['batch_id' => $batch, 'dead' => 45, 'feed' => [['item_id' => $feed, 'g' => 2_750_000]]]);
        foreach (['medicine' => 13000, 'litter' => 4500, 'labour' => 15000, 'transport' => 5000, 'power' => 3500, 'other' => 3000] as $kind => $taka) {
            $this->done($me, 'expense.add', ['kind' => $kind, 'amount_p' => $taka * 100, 'batch_id' => $batch]);
        }
        $this->done($me, 'batch.weigh', ['batch_id' => $batch, 'avg_g' => 1900]);

        $running = $this->figures($me, $batch);
        $this->assertSame([955, 35, 152, 342, 30_850_000, 17002, 17002],
            [$running['left'], $running['age_days'], $running['fcr_x100'], $running['epef'], $running['cost_p'], $running['cost_per_kg_p'], $running['no_loss_price_p']]);

        $this->assertSame('birds_left', $this->write($me, 'batch.close', ['batch_id' => $batch])['code']);
        $this->done($me, 'batch.sell', ['batch_id' => $batch, 'birds' => 955, 'weight_g' => 1_814_500, 'price_p' => 16500]);
        $end = $this->done($me, 'batch.close', ['batch_id' => $batch])['result'];
        $this->assertSame([152, 342, 17002, 29_939_250 - 30_850_000], [$end['fcr_x100'], $end['epef'], $end['cost_per_kg_p'], $end['profit_p']]);
        $this->assertBooksAreRight($me);

        // Closed means locked: a late entry is kept for a person to look at, a correction is refused.
        $late = $this->write($me, 'batch.daily', ['batch_id' => $batch, 'dead' => 1]);
        $this->assertSame(['review', 'batch_closed'], [$late['status'], $late['code']]);
        $this->assertCount(1, array_filter($this->state($me)['waiting'], fn ($w) => $w['id'] === $late['id']));
    }

    /** Between two weighings the birds eat and grow, but nobody knows yet how much. The ratio stays that of the last weighing. */
    public function test_feed_after_the_last_weighing_does_not_worsen_the_ratio(): void
    {
        $me = $this->signIn($this->farm());
        $feed = $this->feed($me, 5_000_000, 39_000_000);
        $batch = $this->batch($me, 1000, ['price_p' => 5000]);
        $this->done($me, 'batch.daily', ['batch_id' => $batch, 'dead' => 45, 'feed' => [['item_id' => $feed, 'g' => 2_750_000]]], '2027-01-29');
        $this->done($me, 'batch.weigh', ['batch_id' => $batch, 'avg_g' => 1900], '2027-01-29');
        $then = $this->figures($me, $batch);
        $this->done($me, 'batch.daily', ['batch_id' => $batch, 'dead' => 5, 'feed' => [['item_id' => $feed, 'g' => 150_000]]]);
        $now = $this->figures($me, $batch);
        $this->assertSame([152, $then['epef']], [$then['fcr_x100'], $now['epef']]);
        $this->assertSame([152, 2_900_000, 950, '2027-01-29'], [$now['fcr_x100'], $now['feed_g'], $now['left'], $now['basis_on']]);
    }

    public function test_t12_three_lifts_end_like_one(): void
    {
        $ends = [];
        foreach ([[[955, 1_814_500]], [[300, 570_000], [300, 570_000], [355, 674_500]]] as $lifts) {
            $me = $this->signIn($this->farm());
            $feed = $this->feed($me, 2_750_000, 21_450_000);
            $batch = $this->batch($me, 1000, ['price_p' => 5000]);
            $this->done($me, 'batch.daily', ['batch_id' => $batch, 'dead' => 45, 'feed' => [['item_id' => $feed, 'g' => 2_750_000]]]);
            foreach ($lifts as [$birds, $grams]) {
                $this->done($me, 'batch.sell', ['batch_id' => $batch, 'birds' => $birds, 'weight_g' => $grams, 'price_p' => 14000]);
            }
            $ends[] = $this->done($me, 'batch.close', ['batch_id' => $batch])['result'];
        }
        $this->assertSame($ends[0], $ends[1]);
    }

    public function test_the_same_entry_twice_counts_once(): void
    {
        $me = $this->signIn($this->farm());
        $batch = $this->batch($me);
        $entry = $this->entry('batch.daily', ['batch_id' => $batch, 'dead' => 3]);
        $first = $this->send($me, [$entry, $entry]);
        $this->assertSame($first[0], $first[1]);
        $this->assertSame($first[0], $this->send($me, [$entry])[0]);
        $this->assertSame(997, $this->figures($me, $batch)['left']);
        $entry['data']['dead'] = 4;
        $this->assertSame('uuid_reused', $this->send($me, [$entry])[0]['code']);
    }

    public function test_t22_two_phones_write_the_same_deaths(): void
    {
        foreach (['same' => 995, 'separate' => 990] as $choice => $left) {
            $farm = $this->farm();
            [$one, $two] = [$this->signIn($farm), $this->signIn($farm, 'manager')];
            $batch = $this->batch($one);
            $this->done($one, 'batch.daily', ['batch_id' => $batch, 'dead' => 5]);
            $second = $this->write($two, 'batch.daily', ['batch_id' => $batch, 'dead' => 5]);
            $this->assertSame(['review', 'same_or_separate'], [$second['status'], $second['code']]);
            $this->assertSame(995, $this->figures($one, $batch)['left'], 'nothing is added before somebody answers');
            $this->done($one, 'review.decide', ['operation_id' => $second['id'], 'choice' => $choice]);
            $this->assertSame($left, $this->figures($one, $batch)['left'], $choice);
            $this->assertSame('already_decided', $this->write($one, 'review.decide', ['operation_id' => $second['id'], 'choice' => $choice])['code']);
            $this->assertBooksAreRight($one);
        }
    }

    public function test_the_same_deaths_do_not_take_the_feed_of_the_second_entry_along(): void
    {
        $farm = $this->farm();
        [$one, $two] = [$this->signIn($farm), $this->signIn($farm, 'manager')];
        $feed = $this->feed($one, 1_000_000, 7_000_000);
        $batch = $this->batch($one);
        $this->done($one, 'batch.daily', ['batch_id' => $batch, 'dead' => 5]);
        $second = $this->write($two, 'batch.daily', ['batch_id' => $batch, 'dead' => 5, 'feed' => [['item_id' => $feed, 'g' => 50_000]]]);
        $this->done($one, 'review.decide', ['operation_id' => $second['id'], 'choice' => 'same']);
        $figures = $this->figures($one, $batch);
        $this->assertSame([995, 50_000], [$figures['left'], $figures['feed_g']]);
    }

    public function test_two_phones_milk_the_same_cow(): void
    {
        $farm = $this->farm();
        [$one, $two] = [$this->signIn($farm), $this->signIn($farm, 'manager')];
        [$a, $b] = [$this->cow($one), $this->cow($one)];
        $this->done($one, 'milk.record', ['session' => 'am', 'cows' => [['animal_id' => $a, 'ml' => 5000]]]);
        $this->done($two, 'milk.record', ['session' => 'pm', 'cows' => [['animal_id' => $a, 'ml' => 4000]]]);
        $second = $this->write($two, 'milk.record', ['session' => 'am', 'cows' => [['animal_id' => $a, 'ml' => 5000], ['animal_id' => $b, 'ml' => 7000]]]);
        $this->assertSame('same_or_separate', $second['code']);
        $this->done($one, 'review.decide', ['operation_id' => $second['id'], 'choice' => 'same']);
        $this->assertSame(16000, app(CurrentFarm::class)->run($one['farm'], fn () => Ledger::balance('milk', 'tank')));
    }

    public function test_a_refused_entry_of_a_phone_is_kept(): void
    {
        $farm = $this->farm();
        $phone = $this->signIn($farm);
        $batch = $this->batch($phone, 10);
        $answer = $this->write($phone, 'batch.daily', ['batch_id' => $batch, 'dead' => 11]);
        $this->assertSame(['refused', 'not_enough_birds'], [$answer['status'], $answer['code']]);
        $this->assertStringContainsString('10', $answer['message']);
        $this->assertCount(1, $this->state($phone)['waiting']);
        // On the web the form is still open, so nothing is kept.
        $this->assertSame('not_enough_birds', $this->write($this->signIn($farm, client: 'web'), 'batch.sell', ['batch_id' => $batch, 'birds' => 11, 'weight_g' => 1, 'price_p' => 1])['code']);
        $this->assertCount(1, $this->state($phone)['waiting']);
    }

    public function test_a_correction_turns_the_entry_around_and_deletes_nothing(): void
    {
        $me = $this->signIn($this->farm());
        $feed = $this->feed($me, 1_000_000, 7_000_000);
        $batch = $this->batch($me);
        $wrong = $this->done($me, 'batch.daily', ['batch_id' => $batch, 'dead' => 50, 'water_ml' => 9, 'feed' => [['item_id' => $feed, 'g' => 100_000]]]);
        $lines = DB::table('ledger_lines')->where('farm_id', $me['farm'])->count();
        $right = $this->done($me, 'entry.correct', ['operation_id' => $wrong['id'], 'reason' => 'ভুল চাপ', 'data' => ['batch_id' => $batch, 'dead' => 5, 'feed' => [['item_id' => $feed, 'g' => 50_000]]]]);
        $figures = $this->figures($me, $batch);
        $this->assertSame([995, 5, 50_000, 350_000], [$figures['left'], $figures['dead'], $figures['feed_g'], $figures['cost_p']]);
        $this->assertGreaterThan($lines, DB::table('ledger_lines')->where('farm_id', $me['farm'])->count());
        // The right entry can be corrected again; the wrong one is done with.
        $this->done($me, 'entry.correct', ['operation_id' => $right['result']['entry'], 'reason' => 'আবার']);
        $this->assertSame(1000, $this->figures($me, $batch)['left']);
        $this->assertSame('cannot_correct', $this->write($me, 'entry.correct', ['operation_id' => $wrong['id'], 'reason' => 'আবার'])['code']);
        $this->assertBooksAreRight($me);
    }

    public function test_t11_a_shared_cost_keeps_every_paisa(): void
    {
        $me = $this->signIn($this->farm());
        $batches = [$this->batch($me), $this->batch($me), $this->batch($me)];
        $parts = $this->done($me, 'expense.add', ['kind' => 'power', 'amount_p' => 100_000, 'shares' => array_map(fn ($b) => ['batch_id' => $b, 'weight' => 1], $batches)])['result']['parts_p'];
        $this->assertSame([33334, 33333, 33333], $parts);
        $this->assertBooksAreRight($me);
    }

    public function test_t14_random_days_keep_every_ledger_right(): void
    {
        mt_srand(14);
        $me = $this->signIn($this->farm());
        $party = (string) Str::uuid();
        $this->done($me, 'party.save', ['id' => $party, 'kind' => 'buyer', 'name' => 'পাইকার']);
        $feed = $this->feed($me, 3_000_001, 21_000_007);
        $batches = [$this->batch($me, 700, ['price_p' => 4999]), $this->batch($me, 900, ['bought' => 900, 'free' => 18, 'dead_on_way' => 7])];
        $placed = [700, 911];
        $ok = 0;
        $entries = [];
        for ($i = 0; $i < 120; $i++) {
            $n = mt_rand(0, 1);
            $id = $batches[$n];
            $entries[] = $this->entry(...match (mt_rand(0, 5)) {
                0, 1, 2 => ['batch.daily', ['batch_id' => $id, 'dead' => mt_rand(0, 9), 'culled' => mt_rand(0, 3), 'feed' => [['item_id' => $feed, 'g' => mt_rand(1, 70_001)]]]],
                3 => ['batch.sell', ['batch_id' => $id, 'birds' => $b = mt_rand(1, 90), 'weight_g' => $b * mt_rand(900, 2100), 'price_p' => mt_rand(10_000, 18_001), 'paid_p' => mt_rand(0, 90_000), 'party_id' => $party]],
                4 => ['batch.move', ['batch_id' => $id, 'to_id' => $batches[1 - $n], 'birds' => mt_rand(1, 30)]],
                5 => ['stock.buy', ['item_id' => $feed, 'qty' => mt_rand(1, 500_000), 'cost_p' => mt_rand(1, 4_000_000)]],
            });
        }
        foreach (array_chunk($entries, 60) as $chunk) {
            $ok += count(array_filter($this->send($me, $chunk), fn ($a) => $a['status'] === 'done'));
        }
        $this->assertGreaterThan(60, $ok);
        $this->assertBooksAreRight($me);
        app(CurrentFarm::class)->run($me['farm'], function () use ($batches, $placed) {
            $all = fn (string $account) => Ledger::total('birds', $account);
            // What moved out of one batch came into the other from outside.
            $this->assertSame(array_sum($placed) + $all('moved'), -$all('outside'));
            $this->assertSame(array_sum($placed), $all('shed') + $all('dead') + $all('culled') + $all('sold'));
            foreach ($batches as $id) {
                $this->assertGreaterThanOrEqual(0, Ledger::balance('birds', 'shed', ['batch_id' => $id]));
            }
        });
    }

    public function test_a_changed_total_is_found_at_night(): void
    {
        $me = $this->signIn($this->farm());
        $this->batch($me);
        $this->artisan('farm:check-ledgers')->assertSuccessful();
        DB::table('ledger_balances')->where('farm_id', $me['farm'])->where('account', 'shed')->update(['qty' => 1001]);
        $this->artisan('farm:check-ledgers')->assertFailed();
    }

    public function test_t13_milk_that_is_not_accounted_for_is_shown(): void
    {
        $me = $this->signIn($this->farm());
        $this->done($me, 'milk.record', ['session' => 'am', 'total_ml' => 120_000]);
        $this->done($me, 'milk.sell', ['ml' => 100_000, 'price_p' => 7000]);
        $this->done($me, 'milk.use', ['way' => 'calf', 'ml' => 12_000]);
        $this->assertSame(3000, $this->done($me, 'milk.use', ['way' => 'home', 'ml' => 5000])['result']['left_ml']);
    }
}
