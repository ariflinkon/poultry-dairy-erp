<?php

namespace Tests\Feature;

use App\Farm\Erase;
use App\Farm\Sample;
use App\Models\Account;
use App\Models\Farm;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Tests\FarmTestCase;

/** F142: an invented farm to look at without an account, and one of your own to try things out on and throw away. */
class SampleTest extends FarmTestCase
{
    use RefreshDatabase;

    private function rows(int $farm): int
    {
        return array_sum(array_map(fn ($t) => DB::table($t)->where('farm_id', $farm)->count(), Erase::tables()));
    }

    /** The whole sample goes in once here, so a rule that no longer fits it is found before a visitor finds it. */
    public function test_the_spare_farm_becomes_a_customers_own_and_goes_with_one_press(): void
    {
        $owner = $this->signIn($mine = $this->farm(['entitlements' => ['platforms' => ['web', 'android'], 'max_birds' => 5000]]), client: 'web');
        $this->ask($owner, 'POST', 'farms/sample')->assertStatus(503);
        $farm = Sample::renew(Sample::SPARE);
        $this->artisan('farm:check-ledgers')->assertSuccessful();
        $this->assertSame(0, Account::real()->whereKey($farm->account_id)->count());
        $this->ask($this->signIn(Farm::findOrFail($owner['farm']), 'worker', 'web'), 'POST', 'farms/sample')->assertStatus(403);

        $person = $this->ask($owner, 'POST', 'farms/sample')->assertOk()->json('person');
        $this->assertSame($person, $this->ask($owner, 'POST', 'farms/sample')->json('person'));
        $farm->refresh();
        $this->assertSame([Sample::OWN, $mine->account_id], [$farm->sample, $farm->account_id]);
        $key = $this->signIn($farm);
        $state = $this->state($key);
        $this->assertSame('own', $state['farm']['sample']);
        $this->assertGreaterThan(5, count($state['batches']) + count($state['past']));
        $this->assertGreaterThan(8, count($state['animals']));
        // There they write as they like, and nothing of it counts in the package or the books of the real farm.
        $this->done($key, 'expense.add', ['kind' => 'rent', 'amount_p' => 100]);
        $this->assertSame(5000, $this->state($owner)['room']['birds']);

        $before = $this->rows($mine->id);
        $this->ask($owner, 'POST', 'farms/sample/end')->assertStatus(403);
        $this->ask($key, 'POST', 'farms/sample/end')->assertOk()->assertJsonStructure(['key']);
        $this->assertSame([0, null], [$this->rows($farm->id), Farm::find($farm->id)]);
        // Only the new key to the real farm was added there.
        $this->assertSame($before + 1, $this->rows($mine->id));
        $this->assertDatabaseMissing('users', ['name' => 'কামাল হোসেন']);
        $this->artisan('farm:check-ledgers')->assertSuccessful();
    }

    public function test_the_farm_for_everybody_is_seen_without_an_account_and_takes_nothing(): void
    {
        $this->get('/demo')->assertNotFound();
        $this->postJson('/api/v1/sample')->assertNotFound();
        $farm = $this->farm();
        $farm->update(['sample' => Sample::SHOWN]);
        $this->signIn($farm);
        $this->get('/demo')->assertRedirect('/');
        $this->get('/')->assertOk();
        $this->getJson('/api/v1/state')->assertOk()->assertJsonPath('farm.sample', 'shown');
        $this->postJson('/api/v1/entries', ['entries' => []])->assertStatus(403)->assertJsonPath('error.code', 'sample');
        $phone = ['key' => $this->postJson('/api/v1/sample')->assertOk()->json('key')];
        $entry = $this->withToken($phone['key'])->postJson('/api/v1/entries', ['entries' => [['uuid' => (string) Str::uuid(), 'type' => 'farm.save', 'work_date' => '2027-02-01', 'data' => ['name' => 'x']]]]);
        $entry->assertStatus(403);
        $this->assertDatabaseMissing('operations', ['farm_id' => $farm->id, 'type' => 'farm.save']);
    }
}
