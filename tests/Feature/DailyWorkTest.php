<?php

namespace Tests\Feature;

use App\Farm\CurrentFarm;
use App\Models\Farm;
use App\Models\Operation;
use App\Models\ReferenceList;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Tests\FarmTestCase;

/** Phase 2: the days of a shed, the list of today, people and phones, several farms, photos and the history. */
class DailyWorkTest extends FarmTestCase
{
    use RefreshDatabase;

    private function kinds(array $key): array
    {
        return array_column($this->state($key)['today_tasks'], 'task');
    }

    public function test_f009_f014_the_list_follows_what_was_written(): void
    {
        $owner = $this->signIn($this->farm());
        $batch = $this->batch($owner, 500, day: '2027-01-30');
        $this->assertEqualsCanonicalizing(["missing:$batch", "daily:$batch"], $this->kinds($owner));

        $this->done($owner, 'batch.daily', ['batch_id' => $batch, 'dead' => 0], '2027-01-30');
        $this->done($owner, 'batch.daily', ['batch_id' => $batch, 'dead' => 3], '2027-01-31');
        $answer = $this->done($owner, 'batch.daily', ['batch_id' => $batch, 'dead' => 1, 'water_ml' => 90000, 'temp_c10' => 315]);
        $this->assertSame([], $this->kinds($owner));
        $day = collect($this->state($owner)['batches'][0]['days'])->firstWhere('on', '2027-02-01');
        $this->assertEquals(['on' => '2027-02-01', 'written' => true, 'dead' => 1, 'water_ml' => 90000, 'temp_c10' => 315], $day);

        // Taken back without a new number: the day is missing again, not zero.
        $this->done($owner, 'entry.correct', ['operation_id' => $answer['id'], 'reason' => 'ভুল শেড']);
        $this->assertSame(["daily:$batch"], $this->kinds($owner));
        $this->assertNull(collect($this->state($owner)['batches'][0]['days'])->firstWhere('on', '2027-02-01'));
    }

    public function test_f002_a_batch_from_the_middle_is_not_asked_for_the_days_before(): void
    {
        $owner = $this->signIn($this->farm());
        $batch = $this->batch($owner, 1000, ['so_far' => ['dead' => 20, 'feed_g' => 900000, 'cost_p' => 5000000]], '2027-01-10');
        $this->assertNotContains("missing:$batch", $this->kinds($owner));
        $f = $this->figures($owner, $batch);
        $this->assertSame([980, 20, 900000, 5000000], [$f['left'], $f['dead'], $f['feed_g'], $f['cost_p']]);
    }

    public function test_f009_own_tasks_done_and_later(): void
    {
        $owner = $this->signIn($this->farm());
        $this->done($owner, 'task.save', ['id' => $id = (string) Str::uuid(), 'title' => 'চুন দেওয়া', 'due_on' => '2027-02-01', 'repeat_days' => 7]);
        $this->assertSame(["own:$id"], $this->kinds($owner));
        $this->done($owner, 'task.mark', ['task' => "own:$id", 'due_on' => '2027-02-01', 'state' => 'later', 'until' => '2027-02-02']);
        $this->assertSame([], $this->kinds($owner));
        Carbon::setTestNow('2027-02-02 06:00:00');
        $this->assertSame(["own:$id"], $this->kinds($owner));
        $this->done($owner, 'task.mark', ['task' => "own:$id", 'due_on' => '2027-02-01', 'state' => 'done'], '2027-02-02');
        $this->assertSame([], $this->kinds($owner));
        Carbon::setTestNow('2027-02-08 06:00:00');
        $this->assertSame(["own:$id"], $this->kinds($owner));
        // A daily entry is done by writing it, not by ticking it off.
        $this->assertSame('bad_data', $this->write($owner, 'task.mark', ['task' => 'daily:'.Str::uuid(), 'due_on' => '2027-02-08', 'state' => 'done'])['code']);
    }

    public function test_f003_too_many_birds_give_a_warning(): void
    {
        $owner = $this->signIn($this->farm());
        $shed = $this->shed($owner, ['capacity' => 900]);
        $answer = $this->done($owner, 'batch.place', ['id' => (string) Str::uuid(), 'unit_id' => $shed, 'name' => '১', 'kind' => 'broiler', 'bought' => 1000]);
        $this->assertTrue($answer['result']['crowded']);
        $this->assertTrue($this->state($owner)['batches'][0]['crowded']);
    }

    public function test_f008_a_standard_shows_only_from_an_approved_list_and_a_batch_keeps_its_version(): void
    {
        $list = fn (int $version, string $from, bool $approved) => ReferenceList::create(['kind' => 'breed', 'code' => 'test-breed', 'version' => $version, 'name' => 'পরীক্ষার জাত', 'starts_on' => $from,
            'data' => ['kind' => 'broiler', 'days' => [['day' => 7, 'weight_g' => 100 + $version]]], 'source' => 'শুধু টেস্টের জন্য', 'approved_at' => $approved ? now() : null]);
        $owner = $this->signIn($this->farm());
        $list(1, '2026-01-01', false);
        $first = $this->batch($owner, 10, ['breed' => 'test-breed']);
        $this->assertSame([], $this->state($owner)['breeds']);
        $this->assertNull(collect($this->state($owner)['batches'])->firstWhere('id', $first)['standard_id']);

        $good = $list(2, '2026-01-01', true);
        $second = $this->batch($owner, 10, ['breed' => 'test-breed']);
        $list(3, '2026-06-01', true);
        $state = $this->state($owner);
        $this->assertSame($good->id, collect($state['batches'])->firstWhere('id', $second)['standard_id']);
        $this->assertSame(102, $state['standards'][$good->id]['days'][0]['weight_g']);
        $this->assertSame('শুধু টেস্টের জন্য', $state['standards'][$good->id]['source']);
    }

    public function test_f017_the_day_of_the_farm(): void
    {
        $owner = $this->signIn($this->farm());
        $batch = $this->batch($owner);
        $feed = $this->feed($owner, 100000, 700000);
        $this->done($owner, 'batch.daily', ['batch_id' => $batch, 'dead' => 4, 'feed' => [['item_id' => $feed, 'g' => 50000]]]);
        $this->done($owner, 'expense.add', ['kind' => 'labour', 'amount_p' => 60000]);
        $this->done($owner, 'milk.record', ['session' => 'am', 'cows' => [['animal_id' => $this->cow($owner), 'ml' => 7000]]]);
        $this->assertEquals(['on' => '2027-02-01', 'dead' => 4, 'culled' => 0, 'feed_g' => 50000, 'eggs' => 0, 'milk_ml' => 7000, 'cost_p' => 410000, 'income_p' => 0], $this->state($owner)['day']);
        $manager = $this->signIn(Farm::find($owner['farm']), 'manager');
        $this->assertArrayNotHasKey('cost_p', $this->state($manager)['day']);
    }

    public function test_f134_a_worker_opens_a_linked_phone_with_a_pin(): void
    {
        $owner = $this->signIn($this->farm());
        $mine = $this->shed($owner);
        $other = $this->batch($owner);
        $id = $this->done($owner, 'person.save', ['name' => 'রফিক', 'phone' => '01700000000', 'role' => 'worker', 'unit_ids' => [$mine]])['result']['person'];
        // The number of the worker is nowhere in the open, also not in the history.
        $this->assertStringNotContainsString('01700000000', json_encode([DB::table('operations')->get(), DB::table('users')->get()]));
        $this->assertSame('01700000000', collect($this->state($owner)['people'])->firstWhere('id', $id)['phone']);

        $this->ask($owner, 'POST', "people/$id/pin", ['pin' => '12345'])->assertStatus(422);
        $this->ask($owner, 'POST', "people/$id/pin", ['pin' => '482913'])->assertOk();
        $this->assertStringNotContainsString('482913', json_encode(DB::table('operations')->get()));
        $code = $this->ask($owner, 'POST', 'people/link-code')->assertOk()->json('code');

        $phone = $this->withoutHeader('Authorization')->postJson('/api/v1/phone/link', ['code' => $code, 'device' => 'shed-phone', 'name' => 'শেডের ফোন'])->assertOk()->json();
        $this->assertSame([['id' => $id, 'name' => 'রফিক', 'role' => 'worker']], $phone['people']);
        $this->withoutHeader('Authorization')->postJson('/api/v1/phone/link', ['code' => $code, 'device' => 'other-phone', 'name' => 'x'])->assertStatus(422);

        // Without the linked phone the PIN is worth nothing.
        $this->withoutHeader('Authorization')->postJson('/api/v1/phone/pin', ['person' => $id, 'pin' => '482913'])->assertStatus(401);
        $try = fn (string $pin) => $this->withHeader('Authorization', 'Bearer '.$phone['phone_key'])->postJson('/api/v1/phone/pin', ['person' => $id, 'pin' => $pin]);
        $worker = ['client' => 'app', 'secret' => $try('482913')->assertOk()->json('key'), 'device' => 'shed-phone', 'farm' => $owner['farm']];
        $state = $this->state($worker);
        $this->assertSame([$mine], array_column($state['units'], 'id'));
        $this->assertSame([], $state['batches']);
        $this->assertArrayNotHasKey('people', $state);
        $this->assertArrayNotHasKey('day', $state);
        $this->assertSame('not_your_shed', $this->write($worker, 'batch.daily', ['batch_id' => $other, 'dead' => 1])['code']);

        foreach (range(1, 4) as $_) {
            $this->assertSame('pin_wrong', $try('000000')->assertStatus(422)->json('error.code'));
        }
        $this->assertSame('pin_locked', $try('000000')->json('error.code'));
        $this->assertSame('pin_locked', $try('482913')->json('error.code'));
        Carbon::setTestNow(now()->addMinutes(16));
        $try('482913')->assertOk();

        // The worker leaves: the next request already fails, and so does the PIN.
        $this->done($owner, 'person.stop', ['id' => $id]);
        $this->ask($worker, 'GET', 'state')->assertStatus(401);
        $this->assertSame('pin_wrong', $try('482913')->json('error.code'));
    }

    public function test_people_and_phones_are_for_the_owner_only(): void
    {
        $farm = $this->farm();
        $owner = $this->signIn($farm);
        $manager = $this->signIn($farm, 'manager');
        $this->ask($manager, 'POST', 'people/link-code')->assertStatus(403);
        $this->ask($manager, 'GET', 'phones')->assertStatus(403);
        $this->assertSame('not_allowed', $this->write($manager, 'person.save', ['name' => 'x', 'role' => 'manager'])['code']);
        // Nobody makes themselves or another person the owner, and the owner cannot be sent away.
        $me = $this->state($owner)['me']['id'];
        $this->assertSame('not_allowed', $this->write($owner, 'person.stop', ['id' => $me])['code']);
        $this->assertSame('bad_data', $this->write($owner, 'person.save', ['name' => 'x', 'role' => 'owner'])['code']);
        // Nor does an owner reach the people of another farm.
        $this->ask($this->signIn($this->farm()), 'POST', 'people/'.$this->state($manager)['me']['id'].'/pin', ['pin' => '111111'])->assertStatus(404);

        $this->assertContains($manager['device'], array_column($this->ask($owner, 'GET', 'phones')->json('phones'), 'device'));
        $this->ask($owner, 'POST', 'phones/remove', ['device' => $manager['device']])->assertOk();
        $this->assertSame('wipe', $this->ask($manager, 'GET', 'state')->assertStatus(401)->json('error.code'));
    }

    public function test_f005_several_farms_have_their_own_books(): void
    {
        $owner = $this->signIn($this->farm());
        $this->batch($owner, 700);
        $new = $this->ask($owner, 'POST', 'farms', ['name' => 'দ্বিতীয় খামার', 'kinds' => ['dairy']])->assertOk()->json('person');
        $second = ['secret' => $this->ask($owner, 'POST', 'farms/switch', ['person' => $new])->assertOk()->json('key')] + $owner;
        $this->assertSame([], $this->state($second)['batches']);
        $this->done($second, 'expense.add', ['kind' => 'power', 'amount_p' => 5000]);
        $farms = $this->ask($second, 'GET', 'farms')->assertOk()->json('farms');
        $this->assertSame([[700, 0], [0, 5000]], array_map(fn ($f) => [$f['birds'], $f['month']['cost_p']], $farms));
        $this->assertSame([false, true], array_column($farms, 'here'));
        // Another person's farm is not in the list and cannot be entered.
        $stranger = $this->signIn($this->farm());
        $this->assertCount(1, $this->ask($stranger, 'GET', 'farms')->json('farms'));
        $this->ask($stranger, 'POST', 'farms/switch', ['person' => $new])->assertStatus(404);
    }

    public function test_f015_a_photo_is_encrypted_and_stays_on_its_farm(): void
    {
        Storage::fake('local');
        $farm = $this->farm();
        $owner = $this->signIn($farm);
        $batch = $this->batch($owner);
        $photo = UploadedFile::fake()->image('shed.jpg', 200, 150);
        $bytes = $photo->getContent();
        $body = ['id' => $id = (string) Str::uuid(), 'file' => $photo, 'work_date' => '2027-02-01', 'batch_id' => $batch];
        $this->flushSession()->withHeader('Authorization', 'Bearer '.$owner['secret'])->post('/api/v1/files', $body, ['Accept' => 'application/json'])->assertOk();
        $this->post('/api/v1/files', $body, ['Accept' => 'application/json'])->assertOk();
        $this->assertCount(1, $this->state($owner)['files']);
        $this->assertStringNotContainsString(substr($bytes, 0, 20), Storage::disk('local')->get("farms/{$farm->id}/$id"));
        $this->assertSame($bytes, $this->ask($owner, 'GET', "files/$id")->assertOk()->getContent());

        $this->ask($this->signIn($this->farm()), 'GET', "files/$id")->assertStatus(404);
        $this->ask($this->signIn($farm, 'worker', member: ['unit_ids' => [$this->shed($owner)]]), 'GET', "files/$id")->assertStatus(404);
        // A name that ends in .jpg does not make a picture.
        file_put_contents($path = tempnam(sys_get_temp_dir(), 'farm'), '<?php echo 1;');
        $this->flushSession()->withHeader('Authorization', 'Bearer '.$owner['secret'])
            ->post('/api/v1/files', ['id' => (string) Str::uuid(), 'file' => new UploadedFile($path, 'a.jpg', 'image/jpeg', test: true), 'work_date' => '2027-02-01'], ['Accept' => 'application/json'])->assertStatus(422);
        $this->done($owner, 'file.remove', ['id' => $id]);
        $this->ask($owner, 'GET', "files/$id")->assertStatus(404);
    }

    public function test_a_picture_of_a_bill_or_a_medicine_is_only_for_those_who_may_see_that(): void
    {
        $farm = $this->farm();
        $owner = $this->signIn($farm);
        $this->done($owner, 'party.save', ['id' => $dealer = (string) Str::uuid(), 'kind' => 'dealer', 'name' => 'করিম']);
        $worker = $this->signIn($farm, 'worker', member: ['unit_ids' => [$this->shed($owner)]]);
        $send = fn (array $key, string $id, string $about) => $this->flushSession()->withHeader('Authorization', 'Bearer '.$key['secret'])
            ->post('/api/v1/files', ['id' => $id, 'file' => UploadedFile::fake()->image('bill.jpg'), 'work_date' => '2027-02-01', 'about_id' => $about], ['Accept' => 'application/json']);
        $send($owner, $bill = (string) Str::uuid(), $dealer)->assertOk();
        $this->assertSame($dealer, $this->state($owner)['files'][0]['about_id']);
        $this->ask($owner, 'GET', "files/$bill")->assertOk();
        // The worker neither sees it, nor hears of it, nor can put one there.
        $this->assertSame([], $this->state($worker)['files']);
        $this->ask($worker, 'GET', "files/$bill")->assertStatus(404);
        $send($worker, (string) Str::uuid(), $dealer)->assertStatus(422);
        // Of another farm there is nothing to put it on.
        $send($this->signIn($this->farm()), (string) Str::uuid(), $dealer)->assertStatus(422);
    }

    public function test_the_history_says_which_entries_a_person_may_take_back(): void
    {
        $farm = $this->farm();
        $owner = $this->signIn($farm);
        $batch = $this->batch($owner);
        $unit = collect($this->state($owner)['batches'])->firstWhere('id', $batch)['unit_id'];
        $worker = $this->signIn($farm, 'worker', member: ['unit_ids' => [$unit]]);
        $this->done($worker, 'batch.daily', ['batch_id' => $batch, 'dead' => 1]);
        $rows = fn (array $key) => collect($this->ask($key, 'GET', 'history')->assertOk()->json('rows'))->keyBy('type');
        $this->assertTrue($rows($worker)['batch.daily']['may_undo']);
        $this->assertTrue($rows($owner)['batch.daily']['may_undo']);
        $this->assertFalse($rows($owner)['batch.place']['may_undo']);
        $this->travel(1)->days();
        $this->assertFalse($rows($worker)['batch.daily']['may_undo']);
        $this->assertTrue($rows($owner)['batch.daily']['may_undo']);
    }

    public function test_f137_the_history_says_who_changed_what_and_hides_prices(): void
    {
        $farm = $this->farm();
        $owner = $this->signIn($farm);
        $batch = $this->batch($owner);
        $first = $this->done($owner, 'batch.daily', ['batch_id' => $batch, 'dead' => 5]);
        $this->done($owner, 'entry.correct', ['operation_id' => $first['id'], 'reason' => 'গোনায় ভুল', 'data' => ['batch_id' => $batch, 'dead' => 6]]);
        $this->done($owner, 'expense.add', ['kind' => 'labour', 'amount_p' => 12300]);
        $rows = collect($this->ask($owner, 'GET', 'history')->assertOk()->json('rows'));
        $this->assertSame('reversed', $rows->firstWhere('id', $first['id'])['status']);
        $this->assertSame([$first['id'], 'গোনায় ভুল', 'মালিক'], [$rows->firstWhere('type', 'entry.correct')['about_id'], $rows->firstWhere('type', 'entry.correct')['data']['reason'], $rows->firstWhere('type', 'entry.correct')['who']]);

        $this->assertStringNotContainsString('12300', $this->ask($this->signIn($farm, 'manager'), 'GET', 'history')->assertOk()->getContent());
        $this->assertSame([], $this->ask($this->signIn($farm, 'worker', member: ['unit_ids' => []]), 'GET', 'history')->json('rows'));
        app(CurrentFarm::class)->run($farm->id, fn () => $this->assertSame(1, Operation::where('status', 'reversed')->count()));
    }

    public function test_money_that_the_owner_puts_in_is_no_income(): void
    {
        $farm = $this->farm();
        $owner = $this->signIn($farm);
        $this->done($owner, 'purse.move', ['from' => 'owner', 'to' => 'cash', 'amount_p' => 5000000]);
        $this->done($owner, 'purse.move', ['from' => 'cash', 'to' => 'bkash', 'amount_p' => 1200000]);
        $state = $this->state($owner);
        $this->assertEquals(['cash' => 3800000, 'bkash' => 1200000], $state['purses']);
        $this->assertSame([0, 0], [$state['day']['cost_p'], $state['day']['income_p']]);
        $worker = $this->signIn($farm, 'worker');
        $this->assertSame('not_allowed', $this->write($worker, 'purse.move', ['from' => 'cash', 'to' => 'owner', 'amount_p' => 100])['code']);
    }

    public function test_f011_the_order_of_the_cows(): void
    {
        $owner = $this->signIn($this->farm());
        $cows = [];
        foreach (['ক', 'খ', 'গ'] as $name) {
            $this->done($owner, 'animal.save', ['id' => $cows[] = (string) Str::uuid(), 'species' => 'cow', 'sex' => 'f', 'name' => $name, 'state' => 'milking']);
        }
        $this->done($owner, 'milk.order', ['order' => array_reverse($cows)]);
        $this->assertSame(['গ', 'খ', 'ক'], array_column($this->state($owner)['animals'], 'name'));
        $other = $this->signIn($this->farm());
        $this->assertSame('not_found', $this->write($other, 'milk.order', ['order' => $cows])['code']);
    }
}
