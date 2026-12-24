<?php

namespace Tests\Feature;

use App\Farm\Around;
use App\Farm\CurrentFarm;
use App\Farm\Ledger;
use App\Models\ReferenceList;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Str;
use Illuminate\Testing\TestResponse;
use Tests\FarmTestCase;
use ZipArchive;

/** F065 to F119: store, mixing, dealers, loans, sales, prices and the accounts. */
class BooksTest extends FarmTestCase
{
    use RefreshDatabase;

    private function id(): string
    {
        return (string) Str::uuid();
    }

    private function party(array $key, string $kind, string $name = 'করিম'): string
    {
        $this->done($key, 'party.save', ['id' => $id = $this->id(), 'kind' => $kind, 'name' => $name]);

        return $id;
    }

    private function books(array $key, string $what, array $ask = []): array
    {
        return $this->ask($key, 'GET', "books/$what?".http_build_query($ask))->assertOk()->json();
    }

    private function item(array $key, string $id): array
    {
        return collect($this->state($key)['items'])->firstWhere('id', $id);
    }

    private function even(array $key): void
    {
        $this->assertSame(0, array_sum(array_column($this->books($key, 'balance')['trial'], 'p')));
        $this->assertTrue($this->books($key, 'balance')['even'], json_encode($this->books($key, 'balance')));
        app(CurrentFarm::class)->run($key['farm'], fn () => $this->assertSame([], Ledger::mismatches()));
    }

    public function test_mixed_feed_costs_what_its_parts_cost(): void
    {
        $key = $this->signIn($this->farm());
        $corn = $this->feed($key, 100000, 400000);
        $bran = $this->feed($key, 50000, 100000);
        $this->done($key, 'item.save', ['id' => $mix = $this->id(), 'kind' => 'feed', 'name' => 'নিজের মিশ্রণ']);
        $lines = [['item_id' => $corn, 'g' => 60000], ['item_id' => $bran, 'g' => 40000]];
        $this->assertSame('more_than_mixed', $this->write($key, 'feed.mix', ['item_id' => $mix, 'made_g' => 100001, 'lines' => $lines])['code']);
        $made = $this->done($key, 'feed.mix', ['item_id' => $mix, 'made_g' => 98000, 'lines' => $lines, 'extra_p' => 10000]);
        $this->assertSame([330000, 3367], [$made['result']['cost_p'], $made['result']['kg_p']]);
        $this->assertSame([40000, 10000, 98000], [$this->item($key, $corn)['in_store'], $this->item($key, $bran)['in_store'], $this->item($key, $mix)['in_store']]);
        $this->even($key);
        $this->done($key, 'entry.correct', ['operation_id' => $made['id'], 'reason' => 'ভুল ওজন']);
        $this->assertSame([100000, 0], [$this->item($key, $corn)['in_store'], $this->item($key, $mix)['in_store']]);
        $this->even($key);
    }

    public function test_limits_of_a_mix_are_kept_only_with_the_name_of_who_gave_them(): void
    {
        $key = $this->signIn($this->farm());
        $limit = ['name' => 'লেয়ার', 'source' => 'পুষ্টিবিদ', 'least' => ['protein' => 1700]];
        $this->done($key, 'farm.save', ['settings' => ['mix_limits' => [$limit]]]);
        $this->assertSame([$limit], $this->state($key)['farm']['settings']['mix_limits']);
        $this->assertNotSame('done', $this->write($key, 'farm.save', ['settings' => ['mix_limits' => [['source' => ''] + $limit]]])['status']);
        $this->assertNotSame('done', $this->write($key, 'farm.save', ['settings' => ['mix_limits' => [['least' => ['magic' => 1]] + $limit]]])['status']);
    }

    public function test_what_is_missing_from_the_store_is_a_loss_of_the_farm(): void
    {
        $key = $this->signIn($this->farm());
        $feed = $this->feed($key, 1000000, 6000000);
        $this->assertSame(50000, $this->done($key, 'stock.count', ['item_id' => $feed, 'counted' => 950000, 'why' => 'rats'])['result']['missing']);
        $this->assertSame(300000, $this->books($key, 'profit', ['by' => 'farm'])['rows'][0]['cost']['lost']);
        $this->done($key, 'stock.count', ['item_id' => $feed, 'counted' => 960000]);
        $this->assertSame(960000, $this->item($key, $feed)['in_store']);
        $this->even($key);
    }

    public function test_a_loan_a_machine_and_a_partner_are_no_income_and_no_cost(): void
    {
        $key = $this->signIn($this->farm());
        $bank = $this->party($key, 'lender', 'ব্যাংক');
        $this->done($key, 'loan.save', ['id' => $loan = $this->id(), 'party_id' => $bank, 'amount_p' => 5000000, 'dues' => [['on' => '2027-02-02', 'p' => 1000000]]]);
        $this->assertSame(1000000, collect($this->state($key)['today_tasks'])->firstWhere('task', "loan:$loan")['n']);
        $this->done($key, 'machine.save', ['id' => $this->id(), 'name' => 'জেনারেটর', 'what' => 'machine', 'price_p' => 1200000, 'months' => 120]);
        $this->done($key, 'partner.save', ['id' => $partner = $this->id(), 'name' => 'ভাই', 'share_x100' => 4000]);
        $this->assertSame('shares_over', $this->write($key, 'partner.save', ['id' => $this->id(), 'name' => 'x', 'share_x100' => 6001])['code']);
        $this->done($key, 'partner.move', ['id' => $partner, 'way' => 'in', 'amount_p' => 2000000]);
        $b = $this->books($key, 'balance');
        $this->assertSame([5800000, 1200000, 5000000, 2000000, 0], [$b['has']['cash'], $b['has']['machines'], $b['owes']['loan'], $b['owner']['put_in'], $b['owner']['result']]);

        $paid = $this->done($key, 'loan.pay', ['id' => $loan, 'amount_p' => 1000000, 'interest_p' => 100000]);
        $this->assertSame(4100000, $paid['result']['left_p']);
        $this->assertNull(collect($this->state($key)['today_tasks'])->firstWhere('task', "loan:$loan"));
        $this->assertSame(['interest' => 100000], $this->books($key, 'profit', ['by' => 'farm'])['rows'][0]['cost']);
        $this->assertSame('more_than_debt', $this->write($key, 'loan.pay', ['id' => $loan, 'amount_p' => 4100001])['code']);
        $this->done($key, 'entry.correct', ['operation_id' => $paid['id'], 'reason' => 'ভুল কিস্তি']);
        $this->assertSame(0, $this->state($key)['books']['loan'][0]['paid_p']);
        $this->even($key);
    }

    public function test_a_machine_wears_month_by_month_in_the_profit(): void
    {
        $key = $this->signIn($this->farm());
        $this->done($key, 'machine.save', ['id' => $this->id(), 'name' => 'ফ্যান', 'what' => 'machine', 'price_p' => 1461000, 'months' => 48], '2026-11-30');
        $rows = collect($this->books($key, 'profit', ['by' => 'month', 'from' => '2026-11-01', 'to' => '2027-01-31'])['rows'])->keyBy('key');
        $this->assertSame([31000, 31000], [$rows['2026-12']['wear_p'], $rows['2027-01']['wear_p']]);
        $this->assertSame(1461000 - 63000, $this->books($key, 'balance')['has']['machines']);
        $this->even($key);
    }

    public function test_f132_this_time_a_year_ago_and_nothing_when_nothing_was_written(): void
    {
        $key = $this->signIn($farm = $this->farm());
        $this->assertSame(['from' => '2026-01-17', 'to' => '2026-02-15', 'was' => null], $this->books($key, 'ago'));
        $this->done($key, 'expense.add', ['kind' => 'power', 'amount_p' => 70000], '2026-01-17');
        $this->done($key, 'expense.add', ['kind' => 'power', 'amount_p' => 5000], '2026-02-15');
        $this->done($key, 'expense.add', ['kind' => 'power', 'amount_p' => 900], '2026-02-16');
        $this->done($key, 'expense.add', ['kind' => 'power', 'amount_p' => 900], '2026-01-16');
        $this->assertSame(75000, $this->books($key, 'ago')['was']['cost_p']);
        // A worker does not see money, so also not that of last year.
        $this->done($key, 'batch.daily', ['batch_id' => $this->batch($key, 500, [], '2026-01-18'), 'dead' => 3], '2026-01-20');
        $was = $this->books($this->signIn($farm, 'worker'), 'ago')['was'];
        $this->assertSame([3, false], [$was['dead'], isset($was['cost_p']) || isset($was['income_p'])]);
        // Nor does another farm see it.
        $this->assertNull($this->books($this->signIn($this->farm()), 'ago')['was']);
    }

    public function test_f128_farms_stand_beside_each_other_with_what_their_batches_did_in_a_year(): void
    {
        $key = $this->signIn($this->farm());
        $year = fn () => $this->ask($key, 'GET', 'farms')->assertOk()->json('farms.0.year');
        $this->assertSame(['batches' => 0, 'fcr_x100' => null, 'death_x10' => null, 'profit_p' => 0], $year());
        foreach ([10, 30] as $dead) {
            $batch = $this->batch($key, 1000);
            $this->done($key, 'batch.daily', ['batch_id' => $batch, 'dead' => $dead]);
            $this->done($key, 'batch.sell', ['batch_id' => $batch, 'birds' => 1000 - $dead, 'weight_g' => 1000000, 'price_p' => 10000, 'paid_p' => 10000000]);
            $this->done($key, 'batch.close', ['batch_id' => $batch]);
        }
        $got = $year();
        // One per cent and three per cent died: two on average. Both sales are the whole of the profit.
        $this->assertSame([2, 20, 20000000], [$got['batches'], $got['death_x10'], $got['profit_p']]);
    }

    public function test_the_book_of_a_dealer_shows_each_line_and_birds_pay_a_debt(): void
    {
        $key = $this->signIn($this->farm());
        $dealer = $this->party($key, 'dealer');
        $this->done($key, 'item.save', ['id' => $feed = $this->id(), 'kind' => 'feed', 'name' => 'স্টার্টার', 'pack' => 50000]);
        $this->done($key, 'stock.buy', ['item_id' => $feed, 'qty' => 500000, 'cost_p' => 3650000, 'cash_p' => 3450000, 'credit_days' => 35, 'paid_p' => 0, 'party_id' => $dealer], '2027-01-05');
        $wrong = $this->done($key, 'stock.buy', ['item_id' => $feed, 'qty' => 50000, 'cost_p' => 365000, 'paid_p' => 0, 'party_id' => $dealer], '2027-01-06');
        $this->done($key, 'entry.correct', ['operation_id' => $wrong['id'], 'reason' => 'দুবার লেখা']);
        $batch = $this->batch($key, 1000);
        $this->done($key, 'batch.sell', ['batch_id' => $batch, 'birds' => 100, 'weight_g' => 180000, 'price_p' => 15000, 'paid_p' => 0, 'party_id' => $dealer,
            'cages' => [['gross_g' => 100000, 'empty_g' => 8000], ['gross_g' => 95000, 'empty_g' => 7000]]]);
        $this->assertSame('more_than_debt', $this->write($key, 'debt.offset', ['party_id' => $dealer, 'amount_p' => 2700001])['code']);
        $this->done($key, 'debt.offset', ['party_id' => $dealer, 'amount_p' => 2700000]);
        $lines = $this->books($key, 'party', ['party' => $dealer])['lines'];
        $this->assertSame([-3650000, 2700000, 2700000, -2700000], array_column($lines, 'p'));
        $this->assertSame(['স্টার্টার', 500000], [$lines[0]['item'], $lines[0]['qty']]);
        $p = collect($this->state($key)['parties'])->firstWhere('id', $dealer);
        $this->assertSame([950000, 0, null], [$p['we_owe_p'], $p['owes_us_p'], $p['age']]);
        $this->even($key);
    }

    public function test_cages_must_add_up_to_the_weight(): void
    {
        $key = $this->signIn($this->farm());
        $sale = ['batch_id' => $this->batch($key), 'birds' => 10, 'weight_g' => 18000, 'price_p' => 15000];
        $this->assertSame('cages_differ', $this->write($key, 'batch.sell', $sale + ['cages' => [['gross_g' => 25000, 'empty_g' => 7001]]])['code']);
        $this->done($key, 'batch.sell', $sale + ['cages' => [['gross_g' => 25000, 'empty_g' => 7000]]]);
    }

    public function test_a_round_of_milk_and_the_fat_of_the_centre(): void
    {
        $key = $this->signIn($this->farm());
        [$a, $b] = [$this->party($key, 'buyer', 'রহিমা'), $this->party($key, 'buyer', 'মিষ্টির দোকান')];
        $this->done($key, 'milk.record', ['session' => 'am', 'cows' => [['animal_id' => $this->cow($key), 'ml' => 20000]]]);
        $round = ['session' => 'am', 'lines' => [['party_id' => $a, 'ml' => 1000, 'price_p' => 8000], ['party_id' => $b, 'ml' => 9000, 'price_p' => 7000]]];
        $this->assertSame(71000, $this->done($key, 'milk.round', $round)['result']['amount_p']);
        $this->assertSame('review', $this->write($key, 'milk.round', $round)['status'], 'the same round twice is asked about');
        $sold = $this->done($key, 'milk.sell', ['ml' => 10000, 'price_p' => 4640, 'fat_x100' => 370, 'centre_p' => 45000, 'party_id' => $b, 'paid_p' => 0]);
        $this->assertSame([46400, 1400], [$sold['result']['amount_p'], $sold['result']['short_p']]);
        $buyers = collect($this->books($key, 'buyers')['rows'])->keyBy('name');
        $this->assertSame([19000, 109400 * 1000], [$buyers['মিষ্টির দোকান']['qty'], $buyers['মিষ্টির দোকান']['amount_p'] * 1000]);
    }

    public function test_old_debts_come_first_and_a_buyer_has_days_to_pay(): void
    {
        $key = $this->signIn($this->farm());
        $buyer = $this->party($key, 'buyer');
        $batch = $this->batch($key, 1000, [], '2026-11-01');
        foreach (['2026-12-01' => 100, '2027-01-20' => 50] as $day => $birds) {
            $this->done($key, 'batch.sell', ['batch_id' => $batch, 'birds' => $birds, 'weight_g' => $birds * 1000, 'price_p' => 10000, 'paid_p' => 0, 'party_id' => $buyer], $day);
        }
        $this->done($key, 'debt.pay', ['party_id' => $buyer, 'way' => 'receive', 'amount_p' => 1200000], '2027-01-30');
        $age = collect($this->state($key)['parties'])->firstWhere('id', $buyer)['age'];
        $this->assertSame([300000, 300000, '2027-01-20'], [$age['leftP'], $age['to30'], $age['oldestOn']]);
        // 10,000 taka after 60 days and 2,000 after 10.
        $this->assertSame(52, $this->books($key, 'buyers')['rows'][0]['days_to_pay']);
    }

    public function test_a_closed_month_does_not_change_until_the_owner_opens_it(): void
    {
        $farm = $this->farm();
        $key = $this->signIn($farm);
        $old = $this->done($key, 'expense.add', ['kind' => 'rent', 'amount_p' => 50000], '2027-01-10');
        $accountant = $this->signIn($farm, 'accountant');
        $this->done($accountant, 'month.lock', ['until' => '2027-01-31']);
        $this->assertSame('month_locked', $this->write($key, 'expense.add', ['kind' => 'rent', 'amount_p' => 1], '2027-01-31')['code']);
        $this->assertSame('month_locked', $this->write($key, 'entry.correct', ['operation_id' => $old['id'], 'reason' => 'ভুল'])['code']);
        $this->done($key, 'expense.add', ['kind' => 'rent', 'amount_p' => 1], '2027-02-01');
        $this->assertSame('not_allowed', $this->write($accountant, 'month.open', ['reason' => 'ভুল ছিল'])['code']);
        $this->done($key, 'month.open', ['reason' => 'ভাড়া ভুল ছিল']);
        $this->done($key, 'entry.correct', ['operation_id' => $old['id'], 'reason' => 'ভুল']);
    }

    public function test_the_count_of_the_purse_shows_the_difference(): void
    {
        $key = $this->signIn($this->farm());
        $this->done($key, 'purse.move', ['from' => 'owner', 'to' => 'cash', 'amount_p' => 100000]);
        $this->assertSame(-2500, $this->done($key, 'purse.count', ['account' => 'cash', 'counted_p' => 97500])['result']['difference_p']);
        $this->assertSame(97500, $this->state($key)['purses']['cash']);
        $this->even($key);
    }

    public function test_work_of_the_family_stands_beside_the_profit(): void
    {
        $key = $this->signIn($this->farm());
        $this->done($key, 'other.sell', ['what' => 'dung', 'amount_p' => 80000]);
        $this->done($key, 'own.save', ['id' => $this->id(), 'what' => 'labour', 'amount_p' => 50000]);
        $this->done($key, 'own.save', ['id' => $this->id(), 'what' => 'eggs', 'amount_p' => 10000]);
        $row = $this->books($key, 'profit', ['by' => 'month'])['rows'][0];
        $this->assertSame([80000, 40000], [$row['profit_p'], $row['with_own_p']]);
    }

    private function text(TestResponse $pdf): string
    {
        $file = tempnam(sys_get_temp_dir(), 'pdf');
        file_put_contents($file, $pdf->assertOk()->getContent());
        $text = (string) shell_exec('pdftotext -layout '.escapeshellarg($file).' - 2>/dev/null');
        unlink($file);

        return $text;
    }

    public function test_a_receipt_beside_the_scale_and_the_bill_of_the_month(): void
    {
        $farm = $this->farm();
        $key = $this->signIn($farm);
        $buyer = $this->party($key, 'buyer', 'Karim');
        $sale = $this->done($key, 'batch.sell', ['batch_id' => $this->batch($key), 'birds' => 10, 'weight_g' => 18450, 'price_p' => 16500, 'paid_p' => 200000, 'party_id' => $buyer, 'cages' => [['gross_g' => 25450, 'empty_g' => 7000, 'birds' => 10]]]);
        $text = $this->text($this->ask($key, 'GET', "papers/sale/{$sale['id']}?lang=en"));
        foreach (['Karim', '18.45 kg', '1.845 kg', '3,044.25', '1,044.25', '25.45 kg'] as $word) {
            $this->assertStringContainsString($word, $text);
        }
        $this->ask($this->signIn($farm, 'manager'), 'GET', "papers/sale/{$sale['id']}")->assertNotFound();
        $this->ask($this->signIn($this->farm()), 'GET', "papers/sale/{$sale['id']}")->assertNotFound();

        $this->done($key, 'milk.record', ['session' => 'am', 'cows' => [['animal_id' => $this->cow($key), 'ml' => 9000]]]);
        $this->done($key, 'milk.round', ['session' => 'am', 'lines' => [['party_id' => $buyer, 'ml' => 1500, 'price_p' => 8000]]]);
        $this->done($key, 'debt.pay', ['party_id' => $buyer, 'way' => 'receive', 'amount_p' => 4425]);
        $text = $this->text($this->ask($key, 'GET', "papers/bill/$buyer?lang=en&month=2027-02"));
        foreach (['Karim', '1.5 litres', '120', '44.25', '1,120'] as $word) {
            $this->assertStringContainsString($word, $text);
        }
    }

    public function test_excel_opens_and_holds_the_numbers(): void
    {
        $key = $this->signIn($this->farm());
        $this->done($key, 'other.sell', ['what' => 'dung', 'amount_p' => 80050, 'note' => '=1+1']);
        $file = tempnam(sys_get_temp_dir(), 'x');
        file_put_contents($file, $this->ask($key, 'GET', 'books/excel')->assertOk()->getContent());
        $zip = new ZipArchive;
        $this->assertTrue($zip->open($file));
        $this->assertStringContainsString('<v>800.5</v>', $zip->getFromName('xl/worksheets/sheet1.xml'));
        $this->assertStringContainsString('গোবর', $zip->getFromName('xl/worksheets/sheet1.xml'));
        for ($i = 0; $i < $zip->numFiles; $i++) {
            $this->assertNotFalse(simplexml_load_string($zip->getFromIndex($i)), $zip->getNameIndex($i));
        }
        unlink($file);
    }

    public function test_the_accounts_are_closed_for_those_who_may_not_see_money(): void
    {
        $farm = $this->farm();
        $this->done($this->signIn($farm), 'machine.save', ['id' => $this->id(), 'name' => 'x', 'what' => 'machine', 'price_p' => 1000, 'months' => 10]);
        foreach (['manager', 'worker', 'vet'] as $role) {
            $key = $this->signIn($farm, $role);
            foreach (['profit', 'balance', 'buyers', 'feeds', 'excel'] as $what) {
                $this->ask($key, 'GET', "books/$what")->assertForbidden();
            }
            $this->assertArrayNotHasKey('machine', $this->state($key)['books'] ?? []);
        }
    }

    public function test_small_books_keep_to_the_shed_of_the_worker(): void
    {
        $farm = $this->farm();
        $owner = $this->signIn($farm);
        [$mine, $other] = [$this->shed($owner), $this->shed($owner)];
        $worker = $this->signIn($farm, 'worker', member: ['unit_ids' => [$mine]]);
        $this->done($worker, 'power.save', ['id' => $this->id(), 'unit_id' => $mine, 'minutes' => 40, 'diesel_ml' => 2000]);
        $this->assertSame('not_your_shed', $this->write($worker, 'power.save', ['id' => $this->id(), 'unit_id' => $other, 'minutes' => 40])['code']);
        $this->done($owner, 'air.save', ['id' => $this->id(), 'unit_id' => $other, 'temp_c10' => 310]);
        $this->assertSame(['power'], array_keys($this->state($worker)['books']));
        $saved = $this->done($worker, 'safety.save', ['id' => $id = $this->id(), 'checks' => ['footbath' => true, 'rats' => false]]);
        $row = $this->state($owner)['books']['safety'][0];
        $this->assertSame([1, 2], [$row['good'], $row['of']]);
        $this->done($worker, 'entry.correct', ['operation_id' => $saved['id'], 'reason' => 'ভুল', 'data' => ['id' => $id, 'checks' => ['footbath' => true]]]);
        $this->assertSame(1, $this->state($owner)['books']['safety'][0]['of']);
    }

    public function test_grass_that_was_cut_goes_into_the_store_and_the_next_day_is_set(): void
    {
        $key = $this->signIn($this->farm());
        $this->done($key, 'item.save', ['id' => $grass = $this->id(), 'kind' => 'feed', 'name' => 'নেপিয়ার']);
        $this->done($key, 'plot.save', ['id' => $plot = $this->id(), 'name' => 'পুকুরপাড়', 'crop' => 'নেপিয়ার', 'item_id' => $grass, 'cut_days' => 45]);
        $this->assertSame('2027-03-18', $this->done($key, 'plot.cut', ['id' => $plot, 'g' => 400000])['result']['next_on']);
        $this->assertSame(400000, $this->item($key, $grass)['in_store']);
        $this->done($key, 'herd.feed', ['animals' => [$this->cow($key)], 'feed' => [['item_id' => $grass, 'g' => 100000]]]);
        $this->even($key);
    }

    public function test_prices_carry_their_source_and_farmers_stay_nameless(): void
    {
        $farm = $this->farm();
        $key = $this->signIn($farm);
        $this->done($key, 'farm.save', ['district' => 'গাজীপুর']);
        $list = fn (?string $district, string $day, int $p) => ReferenceList::create(['kind' => 'market', 'code' => $district ?? 'bd', 'version' => (int) str_replace('-', '', $day), 'name' => 'দর', 'starts_on' => $day, 'source' => 'কৃষি বিপণন অধিদপ্তর',
            'approved_by' => 'admin', 'approved_at' => now(), 'data' => ['district' => $district, 'prices' => [['what' => 'broiler', 'low_p' => $p, 'high_p' => $p + 500]]]]);
        $list(null, '2027-02-01', 17000);
        $list('গাজীপুর', '2027-01-30', 16500);
        $list('বগুড়া', '2027-02-01', 9000);
        $price = $this->state($key)['around']['market'];
        $this->assertCount(1, $price);
        $this->assertSame([16500, '2027-01-30', 'কৃষি বিপণন অধিদপ্তর'], [$price[0]['low_p'], $price[0]['on'], $price[0]['source']]);

        $sell = function (int $price, bool $share = true) {
            $other = $this->farm();
            $k = $this->signIn($other);
            $this->done($k, 'farm.save', ['district' => 'গাজীপুর', 'settings' => ['share_prices' => $share]]);
            $this->done($k, 'batch.sell', ['batch_id' => $this->batch($k, 100), 'birds' => 10, 'weight_g' => 20000, 'price_p' => $price]);
        };
        foreach ([16000, 16200, 16400, 16600] as $p) {
            $sell($p);
        }
        $sell(99000); // far from the others
        $sell(16500, false); // did not join
        $this->assertSame([], Around::farmers('গাজীপুর', '2027-02-01'), 'four farms are too few');
        cache()->flush();
        $sell(16800);
        $this->assertSame([16000, 16800, 5], [($f = Around::farmers('গাজীপুর', '2027-02-01')[0])['low_p'], $f['high_p'], $f['farms']]);
        $this->assertArrayNotHasKey('farm_id', $f);
        $this->assertSame([], $this->state($key)['around']['farmers'], 'who gives nothing sees nothing');
    }
}
