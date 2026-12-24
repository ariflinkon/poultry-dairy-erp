<?php

namespace Tests\Feature;

use App\Farm\CurrentFarm;
use App\Farm\Ledger;
use App\Models\Farm;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Str;
use Tests\FarmTestCase;

/** F120 to F125, tests 10 and 25 of the specification: rearing for a company, and what a dealer may see. */
class ContractTest extends FarmTestCase
{
    use RefreshDatabase;

    private function id(): string
    {
        return (string) Str::uuid();
    }

    private function party(array $key, string $kind, string $name): string
    {
        $this->done($key, 'party.save', ['id' => $id = $this->id(), 'kind' => $kind, 'name' => $name]);

        return $id;
    }

    /** 1,000 chicks of the company, 45 dead, 2,750 kg of its feed, all taken at 1.9 kg. */
    private function contract(array $key): array
    {
        $company = $this->party($key, 'company', 'কোম্পানি');
        $batch = $this->batch($key, 1000);
        $this->done($key, 'contract.save', ['id' => $id = $this->id(), 'batch_id' => $batch, 'party_id' => $company, 'fee_p' => 1657, 'steps' => [['what' => 'fcr', 'way' => 'under', 'at' => 155, 'p' => 100]]], '2026-12-28');
        $item = $this->done($key, 'contract.give', ['id' => $id, 'way' => 'in', 'kind' => 'feed', 'name' => 'স্টার্টার', 'qty' => 2800000], '2026-12-28')['result']['item'];

        return [$id, $batch, $company, $item];
    }

    public function test_chicks_and_feed_of_the_company_are_no_cost_and_its_fee_is_the_income(): void
    {
        $key = $this->signIn($this->farm());
        [$id, $batch, $company, $item] = $this->contract($key);
        $this->assertSame('company_item', $this->write($key, 'stock.buy', ['item_id' => $item, 'qty' => 1000, 'cost_p' => 100])['code']);
        $this->assertSame('contract_there', $this->write($key, 'contract.save', ['id' => $this->id(), 'batch_id' => $batch, 'party_id' => $company, 'fee_p' => 1])['code']);
        $this->done($key, 'batch.daily', ['batch_id' => $batch, 'dead' => 45, 'feed' => [['item_id' => $item, 'g' => 2750000]]]);
        $this->done($key, 'expense.add', ['kind' => 'litter', 'amount_p' => 450000, 'batch_id' => $batch]);
        $this->assertSame('not_enough_stock', $this->write($key, 'contract.give', ['id' => $id, 'way' => 'back', 'kind' => 'feed', 'name' => 'স্টার্টার', 'qty' => 60000])['code']);
        $this->done($key, 'contract.give', ['id' => $id, 'way' => 'back', 'kind' => 'feed', 'name' => 'স্টার্টার', 'qty' => 50000]);
        $this->assertSame('birds_left', $this->write($key, 'contract.settle', ['id' => $id, 'weight_g' => 1, 'fee_p' => 1])['code']);
        $this->done($key, 'batch.sell', ['batch_id' => $batch, 'birds' => 955, 'weight_g' => 1814500, 'price_p' => 0, 'party_id' => $company]);
        $f = $this->figures($key, $batch);
        $this->assertSame([450000, 0, 152], [$f['cost_p'], $f['income_p'], $f['fcr_x100']]);
        $this->assertSame('contract_open', $this->write($key, 'batch.close', ['batch_id' => $batch])['code']);

        $done = $this->done($key, 'contract.settle', ['id' => $id, 'birds' => 955, 'weight_g' => 1800000, 'feed_g' => 2750000, 'fee_p' => 2982600, 'bonus_p' => 180000, 'cut_p' => 20000, 'paid_p' => 1000000]);
        $this->assertSame(['birds' => 955, 'weight_g' => 1814500, 'feed_g' => 2750000, 'fee_p' => 3006627, 'bonus_p' => 181450, 'cut_p' => 0, 'amount_p' => 3188077], $done['result']['ours']);
        $state = $this->state($key);
        $this->assertSame(3142600, $this->figures($key, $batch)['income_p']);
        $this->assertSame(2142600, collect($state['parties'])->firstWhere('id', $company)['owes_us_p']);
        $kept = $state['books']['contract'][0];
        $this->assertSame([false, 3142600, 3188077], [$kept['open'], $kept['settled']['amount_p'], $kept['ours']['amount_p']]);
        app(CurrentFarm::class)->run($key['farm'], fn () => $this->assertSame([], Ledger::mismatches()));

        // Written wrong: taken back, the contract is open again and nobody owes anything.
        $this->done($key, 'entry.correct', ['operation_id' => $done['id'], 'reason' => 'ভুল অঙ্ক']);
        $this->assertTrue($this->state($key)['books']['contract'][0]['open']);
        $this->assertSame(0, collect($this->state($key)['parties'])->firstWhere('id', $company)['owes_us_p']);
    }

    public function test_the_manager_brings_in_the_feed_but_does_not_see_the_fee(): void
    {
        $farm = $this->farm();
        [$id] = $this->contract($this->signIn($farm));
        $manager = $this->signIn($farm, 'manager');
        $seen = $this->state($manager);
        $this->assertArrayNotHasKey('fee_p', $seen['books']['contract'][0]);
        $this->assertNotNull($seen['batches'][0]['company_id']);
        $this->done($manager, 'contract.give', ['id' => $id, 'way' => 'in', 'kind' => 'medicine', 'name' => 'ভিটামিন', 'qty' => 10]);
        $this->assertArrayNotHasKey('contract', $this->state($this->signIn($farm, 'worker'))['books']);
    }

    private function desk(array $entitlements = []): array
    {
        $farm = $this->farm(['entitlements' => $entitlements + ['dealer_panel' => true, 'max_contract_farms' => 2] + self::BOTH]);
        $farm->update(['kinds' => ['desk'], 'name' => 'ডিলার ঘর']);

        return $this->signIn($farm);
    }

    public function test_a_dealer_sees_only_what_the_farmer_allows_and_nothing_from_the_next_request_on(): void
    {
        $farmer = $this->signIn($this->farm());
        $dealer = $this->party($farmer, 'dealer', 'আমার ডিলার');
        $other = $this->party($farmer, 'dealer', 'গোপন ডিলার');
        $batch = $this->batch($farmer, 1000, ['price_p' => 5000]);
        $feed = $this->feed($farmer, 100000, 700000);
        $this->done($farmer, 'stock.buy', ['item_id' => $feed, 'qty' => 50000, 'cost_p' => 350000, 'paid_p' => 0, 'party_id' => $dealer]);
        $this->done($farmer, 'stock.buy', ['item_id' => $feed, 'qty' => 50000, 'cost_p' => 777700, 'paid_p' => 0, 'party_id' => $other]);
        $this->done($farmer, 'batch.daily', ['batch_id' => $batch, 'dead' => 10, 'feed' => [['item_id' => $feed, 'g' => 20000]]]);
        $this->done($farmer, 'batch.set', ['batch_id' => $batch, 'plan' => ['sell_on' => '2027-02-04']]);

        $desk = $this->desk();
        $this->assertSame([], $this->state($desk)['clients']);
        $got = $this->ask($farmer, 'POST', 'grants', ['id' => $grant = $this->id(), 'party_id' => $dealer, 'sees' => ['flocks', 'debt']])->assertOk()->json();
        // Another farmer cannot open it, and it works once.
        $this->assertSame('no_desk', $this->ask($this->signIn($this->farm()), 'POST', 'grants/take', ['code' => $got['url']])->assertStatus(403)->json('error.code'));
        $this->ask($desk, 'POST', 'grants/take', ['code' => $got['url']])->assertOk();
        $this->assertSame('grant_used', $this->ask($this->desk(), 'POST', 'grants/take', ['code' => $got['url']])->assertStatus(422)->json('error.code'));

        $client = $this->state($desk)['clients'][0];
        $this->assertSame([350000, 0], [$client['owes_us_p'], $client['we_owe_p']]);
        $this->assertSame([10, 990], [$client['batches'][0]['dead'], $client['batches'][0]['left']]);
        foreach (['fcr_x100', 'avg_g', 'sell_on'] as $hidden) {
            $this->assertArrayNotHasKey($hidden, $client['batches'][0]);
        }
        $this->assertArrayNotHasKey('feed', $client);
        // The debt with the other dealer, costs and profit are nowhere in the answer.
        $all = json_encode($this->ask($desk, 'GET', 'state')->json(), JSON_UNESCAPED_UNICODE);
        foreach (['777700', 'গোপন', 'profit_p', '5000000'] as $secret) {
            $this->assertStringNotContainsString($secret, json_encode($client, JSON_UNESCAPED_UNICODE).($secret === 'profit_p' ? '' : $all));
        }

        $this->ask($farmer, 'POST', 'grants', ['id' => $grant, 'party_id' => $dealer, 'sees' => ['growth', 'feed', 'sale']])->assertOk();
        $client = $this->state($desk)['clients'][0];
        $this->assertArrayNotHasKey('owes_us_p', $client);
        $this->assertArrayNotHasKey('dead', $client['batches'][0]);
        $this->assertSame(['2027-02-04', ['g' => 180000, 'days' => 9]], [$client['batches'][0]['sell_on'], $client['feed']]);

        $this->ask($farmer, 'POST', 'grants/end', ['id' => $grant])->assertOk();
        $this->assertSame([], $this->state($desk)['clients']);
        $this->assertSame('grant_ended', $this->write($desk, 'visit.save', ['id' => $this->id(), 'grant_id' => $grant, 'advice' => 'x'])['code']);
    }

    public function test_visits_and_liftings_reach_the_farmer_without_the_buyer(): void
    {
        $farmer = $this->signIn($this->farm());
        $url = $this->ask($farmer, 'POST', 'grants', ['id' => $grant = $this->id(), 'party_id' => $this->party($farmer, 'company', 'কোম্পানি'), 'sees' => ['flocks']])->json('url');
        $desk = $this->desk();
        $this->ask($desk, 'POST', 'grants/take', ['code' => $url])->assertOk();
        $this->assertSame('role_not_here', $this->write($farmer, 'person.save', ['name' => 'মাঠকর্মী', 'role' => 'field'])['code']);
        $this->done($desk, 'person.save', ['name' => 'মাঠকর্মী', 'role' => 'field']);
        $field = $this->signIn(Farm::find($desk['farm']), 'field');
        $this->assertArrayNotHasKey('owes_us_p', $this->state($field)['clients'][0]);
        $this->done($field, 'visit.save', ['id' => $this->id(), 'grant_id' => $grant, 'avg_g' => 850, 'advice' => 'পর্দা একটু খুলে দিন']);
        $this->assertSame('not_allowed', $this->write($field, 'lift.save', ['id' => $this->id(), 'grant_id' => $grant, 'until' => '2027-02-05', 'birds' => 500])['code']);
        $this->done($desk, 'lift.save', ['id' => $this->id(), 'grant_id' => $grant, 'until' => '2027-02-05', 'birds' => 500, 'vehicle' => 'ট্রাক', 'buyer' => 'গোপন ক্রেতা']);
        $notes = $this->state($farmer)['grants'][0];
        $this->assertSame('ডিলার ঘর', $notes['taken']);
        $this->assertEqualsCanonicalizing(['visit', 'lift'], array_column($notes['notes'], 'kind'));
        $this->assertStringNotContainsString('গোপন', json_encode($notes, JSON_UNESCAPED_UNICODE));
        $this->assertStringContainsString('পর্দা', json_encode($notes, JSON_UNESCAPED_UNICODE));
    }

    public function test_the_package_says_how_many_farms_a_dealer_looks_after(): void
    {
        $desk = $this->desk(['max_contract_farms' => 1]);
        foreach ([200, 422] as $status) {
            $farmer = $this->signIn($this->farm());
            $url = $this->ask($farmer, 'POST', 'grants', ['id' => $this->id(), 'party_id' => $this->party($farmer, 'dealer', 'ডিলার'), 'sees' => ['flocks']])->json('url');
            $this->ask($desk, 'POST', 'grants/take', ['code' => $url])->assertStatus($status);
        }
    }
}
