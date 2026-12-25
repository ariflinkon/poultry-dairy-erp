<?php

namespace Tests\Feature;

use App\Farm\CurrentFarm;
use App\Farm\Erase;
use App\Models\Account;
use App\Models\Farm;
use App\Models\Membership;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Tests\FarmTestCase;

/** The owner takes everything away (section 13), and the pages about it that the stores ask for. */
class LeavingTest extends FarmTestCase
{
    use RefreshDatabase;

    public function test_after_seven_days_nothing_of_the_customer_is_left_and_nothing_of_others_is_touched(): void
    {
        $owner = $this->signIn($farm = $this->farm());
        $second = Farm::create(['account_id' => $farm->account_id, 'name' => 'খামার ২', 'kinds' => ['dairy']]);
        $other = $this->farm();
        $theirs = $this->signIn($other);
        // The owner also works in the farm of somebody else, and stays there.
        app(CurrentFarm::class)->run($other->id, fn () => Membership::create(['user_id' => $farm->account->owner_id, 'role' => 'manager']));
        $worker = $this->signIn($farm, 'worker');
        $this->done($owner, 'expense.add', ['kind' => 'rent', 'amount_p' => 100]);
        $this->done($theirs, 'expense.add', ['kind' => 'rent', 'amount_p' => 100]);
        Storage::disk('local')->put("farms/$farm->id/x", 'x');
        $count = fn (int $id) => array_sum(array_map(fn ($t) => DB::table($t)->where('farm_id', $id)->count(), Erase::tables()));
        $kept = $count($other->id);

        $this->ask($worker, 'POST', 'account/leave', ['on' => true])->assertStatus(403);
        $at = $this->ask($owner, 'POST', 'account/leave', ['on' => true])->assertOk()->json('at');
        $this->assertSame(now()->addDays(7)->timestamp, $at);
        $this->assertSame($at, $this->state($worker)['erase_at']);
        $this->ask($owner, 'POST', 'account/leave', ['on' => false])->assertOk();
        Carbon::setTestNow(now()->addDays(8));
        $this->artisan('farm:erase-left')->assertSuccessful();
        $this->assertNotNull(Farm::find($farm->id));

        $this->ask($owner, 'POST', 'account/leave', ['on' => true])->assertOk();
        Carbon::setTestNow(now()->addDays(6));
        $this->artisan('farm:erase-left');
        $this->assertNotNull(Farm::find($farm->id));
        Carbon::setTestNow(now()->addDays(2));
        $this->artisan('farm:erase-left');
        $this->assertSame([0, 0, $kept], [$count($farm->id), $count($second->id), $count($other->id)]);
        $this->assertNull(Account::find($farm->account_id));
        $this->assertNotNull(User::find($farm->account->owner_id));
        $this->assertFalse(Storage::disk('local')->exists("farms/$farm->id/x"));
        $this->ask($owner, 'GET', 'state')->assertStatus(401);
        $this->ask($theirs, 'GET', 'state')->assertOk();
    }

    public function test_it_can_be_asked_for_when_the_package_has_ended(): void
    {
        $owner = $this->signIn($this->farm(['status' => 'expired', 'ends_at' => now()->subYear()->timestamp]));
        $this->ask($owner, 'POST', 'account/leave', ['on' => true])->assertOk();
    }

    public function test_the_two_pages_open_without_an_account_in_both_languages(): void
    {
        $this->get('/privacy')->assertOk()->assertSee('গোপনীয়তা নীতি')->assertDontSee('noindex')->assertDontSee(':days');
        $this->get('/privacy?lang=en')->assertOk()->assertSee('Privacy policy');
        $this->get('/delete-account')->assertOk()->assertSee('৭ দিনের মধ্যে');
        $this->get('/delete-account?lang=en')->assertOk()->assertSee('Within 7 days');
        $this->assertSame($this->shape(__('policy', [], 'bn')), $this->shape(__('policy', [], 'en')));
    }

    private function shape(array $a): array
    {
        return array_map(fn ($v) => is_array($v) ? $this->shape($v) : '', $a);
    }
}
