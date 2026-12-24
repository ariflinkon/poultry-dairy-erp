<?php

namespace Tests\Feature;

use App\Models\AccessToken;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;
use Tests\FarmTestCase;

/** F081 and test 20 of the brief: after the end or the recall of the vet's link nothing at all can be seen. */
class VetLinkTest extends FarmTestCase
{
    use RefreshDatabase;

    private function link(array $key, int $days = 7): array
    {
        $made = $this->ask($key, 'POST', 'vet-links', ['id' => $id = (string) Str::uuid(), 'name' => 'ডা. করিম', 'days' => $days])->assertOk()->json();

        return [$id, parse_url($made['url'], PHP_URL_PATH)];
    }

    /** Presses the button and gives the key that the browser then holds. */
    private function enter(string $path): array
    {
        $this->flushSession();
        $this->withoutHeader('Authorization')->post($path)->assertRedirect('/');

        return ['client' => 'web', 'secret' => session('farm_token')];
    }

    public function test_the_vet_sees_health_and_no_money_also_with_the_mobile_package(): void
    {
        $owner = $this->signIn($this->farm(['entitlements' => ['platforms' => ['android', 'ios']]]));
        $cow = $this->cow($owner);
        [, $path] = $this->link($owner);
        $this->get($path)->assertOk()->assertSee('ডা. করিম')->assertHeader('X-Robots-Tag', 'noindex, nofollow');
        $this->assertSame(0, AccessToken::where('client', 'web')->count(), 'looking at the page opens nothing');

        $vet = $this->enter($path);
        $s = $this->state($vet);
        $this->assertSame('vet', $s['me']['role']);
        $this->assertCount(1, $s['animals']);
        foreach (['purses', 'parties', 'people', 'links', 'waiting'] as $hidden) {
            $this->assertArrayNotHasKey($hidden, $s);
        }
        $this->assertArrayNotHasKey('market', $s['around']);
        $this->assertArrayNotHasKey('loan', $s['books']);
        $this->done($vet, 'advice.save', ['id' => $advice = (string) Str::uuid(), 'animal_id' => $cow, 'text' => 'তিন দিন পর আবার দেখব']);
        $this->done($vet, 'treatment.save', ['id' => (string) Str::uuid(), 'animal_id' => $cow, 'medicine' => 'x', 'starts_on' => '2027-02-01', 'last_dose_on' => '2027-02-02']);
        $this->assertSame('not_allowed', $this->write($vet, 'expense.add', ['kind' => 'vet', 'amount_p' => 100])['code']);
        $this->ask($vet, 'GET', 'books/profit')->assertForbidden();
        $this->assertSame($advice, $this->state($owner)['books']['advice'][0]['id']);
        $this->assertTrue($this->state($owner)['holds'][0]['vet']);
    }

    public function test_after_its_end_the_link_shows_nothing(): void
    {
        $owner = $this->signIn($this->farm());
        [, $path] = $this->link($owner, 7);
        $vet = $this->enter($path);
        Carbon::setTestNow(now()->addDays(7)->addMinute());
        $this->ask($vet, 'GET', 'state')->assertUnauthorized();
        $this->get($path)->assertNotFound()->assertDontSee('ডা. করিম');
        $this->post($path)->assertRedirect($path);
        $this->assertSame(1, AccessToken::where('client', 'web')->count(), 'no new key after the end');
    }

    public function test_recalled_by_the_farmer_it_closes_at_once(): void
    {
        $farm = $this->farm();
        $owner = $this->signIn($farm);
        [$id, $path] = $this->link($owner);
        $vet = $this->enter($path);
        $this->state($vet);
        $this->ask($this->signIn($farm, 'manager'), 'POST', 'shares/end', ['id' => $id])->assertForbidden();
        $this->ask($owner, 'POST', 'shares/end', ['id' => $id])->assertOk();
        $this->ask($vet, 'GET', 'state')->assertUnauthorized();
        $this->get($path)->assertNotFound();
        $this->assertSame([], $this->state($owner)['links']);
        // The page of the browser says so, instead of a sign-in that a vet does not have.
        $this->withSession(['farm_token' => $vet['secret'], 'guest' => true])->get('/')->assertNotFound();
    }

    public function test_only_the_owner_gives_a_link(): void
    {
        $farm = $this->farm();
        foreach (['manager', 'worker', 'accountant', 'vet'] as $role) {
            $this->ask($this->signIn($farm, $role), 'POST', 'vet-links', ['id' => (string) Str::uuid(), 'name' => 'x', 'days' => 1])->assertForbidden();
        }
    }
}
