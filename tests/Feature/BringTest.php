<?php

namespace Tests\Feature;

use App\Farm\CurrentFarm;
use App\Farm\Ledger;
use App\Models\Animal;
use App\Models\Party;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Str;
use Tests\FarmTestCase;

/** F139: an old book or an Excel file comes in as ordinary entries, and goes out again with one press. */
class BringTest extends FarmTestCase
{
    use RefreshDatabase;

    /** @return array{0: string, 1: list<array>} the id of the file, and what the server answered to its lines */
    private function bring(array $key, string $what, array $lines): array
    {
        $begin = substr((string) Str::uuid(), 0, 24);
        $this->done($key, 'bring.save', ['id' => $begin.'000000000000', 'what' => $what, 'file' => 'khata.xlsx', 'count' => count($lines)]);
        $entries = array_map(fn ($l, $n) => ['uuid' => $begin.sprintf('%012x', $n + 1)] + $this->entry($l[0], $l[1], $l[2] ?? null), $lines, array_keys($lines));

        return [$begin.'000000000000', $this->send($key, $entries)];
    }

    private function left(array $key): array
    {
        return $this->ask($key, 'GET', 'brings')->assertOk()->json('rows');
    }

    private function back(array $key, array $ids): array
    {
        return array_column($this->send($key, array_map(fn ($id) => $this->entry('entry.correct', ['operation_id' => $id, 'reason' => 'ফাইল থেকে আনা লেখা ফেরানো']), $ids)), 'status');
    }

    public function test_animals_come_in_and_go_out_again_but_not_one_that_something_was_written_about(): void
    {
        $key = $this->signIn($this->farm());
        $ids = [(string) Str::uuid(), (string) Str::uuid(), (string) Str::uuid()];
        [$file] = $this->bring($key, 'animals', array_map(fn ($id, $n) => ['animal.save', ['id' => $id, 'species' => 'cow', 'sex' => 'f', 'tag' => "K$n", 'state' => 'milking']], $ids, [1, 2, 3]));
        $row = $this->left($key)[0];
        $this->assertSame([$file, 'animals', 3, 3], [$row['id'], $row['what'], $row['count'], count($row['left'])]);
        $this->assertCount(3, $this->state($key)['animals']);
        $this->assertArrayNotHasKey('bring', $this->state($key)['books'] ?? []);

        $this->done($key, 'milk.record', ['session' => 'am', 'cows' => [['animal_id' => $ids[1], 'ml' => 5000]]]);
        $this->assertSame(['done', 'refused', 'done'], $this->back($key, $row['left']));
        $this->assertSame(['K2'], array_column($this->state($key)['animals'], 'tag'));
        $this->assertCount(1, $this->left($key)[0]['left']);
    }

    public function test_old_debts_old_stock_and_old_costs_change_no_purse_and_leave_nothing_behind(): void
    {
        $farm = $this->farm();
        $key = $this->signIn($farm);
        [$dealer, $buyer, $feed] = [(string) Str::uuid(), (string) Str::uuid(), (string) Str::uuid()];
        [, $said] = $this->bring($key, 'parties', [
            ['party.save', ['id' => $dealer, 'kind' => 'dealer', 'name' => 'রহিম ফিড']],
            ['debt.open', ['party_id' => $dealer, 'way' => 'we_owe', 'amount_p' => 4_500_000]],
            ['party.save', ['id' => $buyer, 'kind' => 'buyer', 'name' => 'করিম']],
            ['debt.open', ['party_id' => $buyer, 'way' => 'owes_us', 'amount_p' => 300_000]],
            ['item.save', ['id' => $feed, 'kind' => 'feed', 'name' => 'লেয়ার ফিড', 'pack' => 50000]],
            ['stock.buy', ['item_id' => $feed, 'qty' => 500_000, 'cost_p' => 3_000_000, 'account' => 'opening']],
            ['expense.add', ['kind' => 'labour', 'amount_p' => 1_200_000, 'account' => 'opening'], '2026-11-30'],
            ['other.sell', ['what' => 'dung', 'amount_p' => 50_000, 'account' => 'opening'], '2026-11-30'],
        ]);
        $this->assertSame(['done'], array_values(array_unique(array_column($said, 'status'))));
        $s = $this->state($key);
        $this->assertSame([], array_filter($s['purses'] ?? []));
        $owe = collect($s['parties'])->keyBy('id');
        $this->assertSame([4_500_000, 300_000], [$owe[$dealer]['we_owe_p'], $owe[$buyer]['owes_us_p']]);
        $this->assertSame([500_000, 6000], [$s['items'][0]['in_store'], $s['items'][0]['price_p']]);
        $this->even($key);

        // The last one first, so that a name goes when nothing speaks of it any more.
        $this->assertSame(['done'], array_values(array_unique($this->back($key, $this->left($key)[0]['left']))));
        app(CurrentFarm::class)->run($farm->id, fn () => $this->assertSame([0, 0, 0, 0], [Party::count(), Ledger::balance('money', 'store', ['item_id' => $feed]), Ledger::balance('money', 'payable', ['party_id' => $dealer]), Ledger::balance('money', 'opening')]));
        $this->even($key);
        $this->assertSame([], $this->left($key)[0]['left']);
    }

    public function test_a_later_change_of_an_animal_is_not_taken_back_as_if_it_never_was(): void
    {
        $farm = $this->farm();
        $key = $this->signIn($farm);
        $cow = $this->cow($key);
        $change = $this->done($key, 'animal.save', ['id' => $cow, 'species' => 'cow', 'sex' => 'f', 'name' => 'লালী', 'tag' => 'K9', 'state' => 'milking']);
        $this->assertSame('cannot_correct', $this->write($key, 'entry.correct', ['operation_id' => $change['id'], 'reason' => 'ভুল'])['code']);
        app(CurrentFarm::class)->run($farm->id, fn () => $this->assertSame('K9', Animal::findOrFail($cow)->tag));
    }

    public function test_only_who_runs_the_farm_brings_files_and_nobody_sees_those_of_another_farm(): void
    {
        $farm = $this->farm();
        $this->bring($this->signIn($farm), 'expenses', [['expense.add', ['kind' => 'other', 'amount_p' => 100, 'account' => 'opening']]]);
        $worker = $this->signIn($farm, 'worker');
        $this->assertSame('not_allowed', $this->write($worker, 'bring.save', ['id' => substr((string) Str::uuid(), 0, 24).'000000000000', 'what' => 'milk', 'count' => 1])['code']);
        $this->ask($worker, 'GET', 'brings')->assertStatus(403);
        $this->assertSame([], $this->left($this->signIn($this->farm())));
    }
}
