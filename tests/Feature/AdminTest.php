<?php

namespace Tests\Feature;

use App\Farm\Channels;
use App\Farm\Lists;
use App\Hub\Face;
use App\Hub\Hub;
use App\Hub\Palette;
use App\Models\AccountPhone;
use App\Models\AppSetting;
use App\Models\Farm;
use App\Models\Message;
use App\Models\ReferenceList;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Testing\TestResponse;
use Tests\FarmTestCase;

/** The super admin at geckox.net: lists with their source, the look, channels, phones and customers. */
class AdminTest extends FarmTestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        config(['hub.secret' => str_repeat('s', 40)]);
        Http::preventStrayRequests();
        Storage::fake('local');
    }

    private function admin(string $path, array $data = []): TestResponse
    {
        $body = json_encode((object) $data);
        $time = (string) time();

        return $this->call('POST', "/site/$path", [], [], [], ['CONTENT_TYPE' => 'application/json', 'HTTP_ACCEPT' => 'application/json',
            'HTTP_X_GX_TIMESTAMP' => $time, 'HTTP_X_GX_SIGNATURE' => Hub::signature('site-to-tool', "/site/$path", $time, $body)], $body);
    }

    private function list(array $more): TestResponse
    {
        return $this->admin('admin/lists/save', $more + ['name' => 'পরীক্ষা', 'source' => 'শুধু টেস্টের জন্য', 'starts_on' => '2027-01-01']);
    }

    public function test_only_geckox_gets_in(): void
    {
        $this->postJson('/site/admin/customers')->assertStatus(401);
        $this->postJson('/site/face')->assertStatus(401);
        $this->admin('admin/nothing')->assertNotFound();
    }

    public function test_the_admin_sees_who_asked_to_be_deleted(): void
    {
        $owner = $this->signIn($this->farm());
        $asked = fn () => $this->admin('admin/customers')->assertOk()->json('items.0.delete_requested_at');
        $this->assertNull($asked());
        $this->ask($owner, 'POST', 'account/leave', ['on' => true])->assertOk();
        $this->assertSame(now()->toIso8601String(), $asked());
    }

    public function test_a_list_counts_only_after_somebody_approved_it_and_an_old_batch_keeps_its_own(): void
    {
        $owner = $this->signIn($this->farm());
        $id = $this->list(['kind' => 'breed', 'code' => 'x', 'data' => ['kind' => 'broiler'], 'rows' => "day\tweight_g\ttemp_c\tlight_hours\n0\t৪২\t32.5\t23.5\n7\t180\t29\t"])->assertOk()->json('id');
        $this->assertSame([], $this->state($owner)['breeds']);
        $this->admin('admin/lists/approve', ['id' => $id])->assertStatus(422);
        $this->admin('admin/lists/approve', ['id' => $id, 'by' => 'ডা. পরীক্ষা'])->assertOk()->assertJsonPath('items.0.approved_by', 'ডা. পরীক্ষা');
        $batch = $this->batch($owner, 10, ['breed' => 'x'], '2027-01-01');
        $row = fn () => $this->state($owner)['standards'][collect($this->state($owner)['batches'])->firstWhere('id', $batch)['standard_id']]['days'][0];
        $this->assertSame(['day' => 0, 'weight_g' => 42, 'temp_c10' => 325, 'light_min' => 1410], $row());

        $new = $this->list(['kind' => 'breed', 'code' => 'x', 'data' => ['kind' => 'broiler'], 'rows' => "day,weight_g\n0,50"])->assertJsonPath('version', 2)->json('id');
        $this->admin('admin/lists/approve', ['id' => $new, 'by' => 'ডা. পরীক্ষা'])->assertOk();
        $this->admin('admin/lists/withdraw', ['id' => $id])->assertOk();
        $this->assertSame(42, $row()['weight_g']);
        $this->admin('admin/lists')->assertJsonPath('items.1.batches', 1)->assertJsonPath('items.1.withdrawn', true);
    }

    public function test_a_table_with_a_mistake_is_refused_with_its_line(): void
    {
        foreach ([
            ['breed', ['kind' => 'broiler'], "day,weight_g\n1,40\n1,41", 'Twice'], ['breed', ['kind' => 'broiler'], "day,weight_g\n1,4o", 'Line 2'], ['breed', ['kind' => 'broiler'], "day,colour\n1,2", 'Unknown column'],
            ['breed', ['kind' => 'dragon'], "day\n1", 'no such'], ['vaccine_plan', ['kinds' => ['layer']], "from,to,name\n9,7,ND", 'before the first'], ['market', [], "what,low,high\nbroiler,170.5,160", 'below'],
            ['market', ['district' => 'Paris'], "what,low,high\nbroiler,1,2", 'district'], ['medicine', [], "name,meat_days\nx,7.5", 'Line 2'], ['service', ['what' => 'x'], '', 'district'],
        ] as [$kind, $data, $rows, $says]) {
            $answer = $this->list(['kind' => $kind, 'data' => $data, 'rows' => $rows])->assertStatus(422);
            $this->assertStringContainsString($says, json_encode($answer->json('errors')));
        }
        $this->list(['kind' => 'market', 'source' => '', 'rows' => "what,low,high\nbroiler,1,2"])->assertStatus(422);
    }

    public function test_an_approved_medicine_fills_a_form_and_an_empty_cell_stays_unknown(): void
    {
        $farm = $this->farm();
        $id = $this->list(['kind' => 'medicine', 'source' => 'প্যাকেটের লেখা', 'rows' => "name\tmaker\tantibiotic\tmeat_days\tmilk_days\nক\tখ\tyes\t0\t"])->json('id');
        $this->assertSame([], (array) $this->state($this->signIn($farm))['known']);
        $this->admin('admin/lists/approve', ['id' => $id, 'by' => 'ডা. পরীক্ষা']);
        $this->assertSame([['id' => "$id-0", 'name' => 'ক', 'maker' => 'খ', 'source' => 'প্যাকেটের লেখা', 'values' => ['antibiotic' => true, 'meat_days' => 0]]], $this->state($this->signIn($farm))['known']['medicine']);
        $this->assertArrayNotHasKey('medicine', (array) $this->state($this->signIn($farm, 'accountant'))['known']);
    }

    public function test_f141_a_lesson_is_read_only_after_an_expert_and_only_where_it_belongs(): void
    {
        $birds = $this->signIn($this->farm());
        $worker = $this->signIn(Farm::findOrFail($birds['farm']), 'worker');
        $write = fn (array $data) => $this->list(['kind' => 'lesson', 'code' => $data['what'], 'name' => 'ডিম রাখা', 'data' => $data]);
        $this->assertStringContainsString('about one of', json_encode($write(['words' => 'x', 'what' => 'dragons'])->assertStatus(422)->json('errors')));
        $write(['what' => 'eggs'])->assertStatus(422);
        $id = $write(['what' => 'Eggs ', 'words' => "এক\nদুই", 'kinds' => ['layer', 'broiler']])->assertOk()->json('id');
        $cows = $write(['what' => 'milk', 'words' => 'এক', 'kinds' => ['goat']])->assertOk()->json('id');
        $this->assertSame([], $this->state($worker)['lessons']);
        $this->admin('admin/lists/approve', ['id' => $id, 'by' => 'ডা. পরীক্ষা'])->assertOk();
        $this->admin('admin/lists/approve', ['id' => $cows, 'by' => 'ডা. পরীক্ষা'])->assertOk();
        $this->assertSame([['id' => $id, 'topic' => 'eggs', 'title' => 'ডিম রাখা', 'words' => "এক\nদুই"]], $this->state($worker)['lessons']);
        $this->admin('admin/lists/withdraw', ['id' => $id])->assertOk();
        $this->assertSame([], $this->state($worker)['lessons']);
    }

    public function test_f141_the_drafts_wait_for_approval_and_are_never_written_twice(): void
    {
        $drafts = require database_path('lessons/bn.php');
        $this->artisan('farm:lessons')->assertSuccessful();
        $this->artisan('farm:lessons')->assertSuccessful();
        $this->assertSame(count($drafts), ReferenceList::where('kind', 'lesson')->whereNull('approved_at')->count());
        $this->assertSame([], $this->state($this->signIn($this->farm()))['lessons']);
        foreach ($drafts as $l) {
            $this->assertLessThanOrEqual(600, mb_strlen($l['words']), $l['code']);
            // No dose, no withdrawal period and no day of a vaccine: the only number is the length of a PIN.
            $this->assertSame([], array_diff(preg_match_all('/[0-9০-৯]+/u', $l['words'], $m) ? $m[0] : [], $l['code'] === 'app-people' ? ['৬'] : []), $l['code']);
        }
        $this->assertEqualsCanonicalizing(Lists::TOPICS, array_values(array_unique(array_column($drafts, 'topic'))));
        // The apps know the same topics.
        preg_match('/topics = \[(.*?)\]/s', file_get_contents(base_path('clients/core/lib/src/lessons.dart')), $m);
        preg_match_all("/'([a-z]+)'/", $m[1], $names);
        $this->assertSame(Lists::TOPICS, $names[1]);
    }

    public function test_a_new_logo_is_on_the_web_and_on_phones_and_can_go_back(): void
    {
        $key = $this->signIn($this->farm());
        $svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9"><path d="M0 0h9v9z" fill="#123456"/></svg>';
        foreach (['<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>', '<svg xmlns="http://www.w3.org/2000/svg" onload="x()"/>', '<svg xmlns="http://www.w3.org/2000/svg"><use href="https://evil.example/x"/></svg>',
            '<svg xmlns="http://www.w3.org/2000/svg"><style>@import "x"</style></svg>', '<!DOCTYPE svg [<!ENTITY a "b">]><svg xmlns="http://www.w3.org/2000/svg"/>', 'GIF89a'] as $bad) {
            $this->admin('admin/branding/save', ['name' => 'ক', 'name_en' => 'K', 'pictures' => ['icon' => base64_encode($bad)]])->assertStatus(422);
        }
        $told = $this->admin('admin/branding/save', ['name' => 'নতুন নাম', 'name_en' => 'New name', 'pictures' => ['icon' => base64_encode($svg)]])->assertOk()->json();
        $this->assertSame($told, $this->admin('face')->json());
        $face = $this->state($key)['face'];
        $this->assertSame([$told['pictures']['icon'], 'নতুন নাম'], [$face['icon'], $face['name']]);
        $this->getJson('/api/v1/face')->assertJsonPath('icon', $face['icon']);
        $this->get(parse_url($face['icon'], PHP_URL_PATH))->assertOk()->assertHeader('Content-Type', 'image/svg+xml')->assertContent($svg);
        $page = $this->withSession(['farm_token' => $this->signIn(Farm::first(), 'owner', 'web')['secret']])->get('/')->assertSee('নতুন নাম')->assertSee($face['icon']);
        $this->assertStringNotContainsStringIgnoringCase('geckox', strip_tags($page->content()));
        $this->admin('admin/branding/back')->assertJsonPath('name', 'খামার')->assertJsonPath('pictures.icon', null)->assertJsonPath('before.name', 'নতুন নাম');
    }

    public function test_titles_colours_and_letters_are_chosen_and_what_cannot_be_read_is_refused(): void
    {
        $names = ['name' => 'নতুন নাম', 'name_en' => 'New name'];
        $page = $this->admin('admin/branding')->assertOk()->assertJsonPath('title', null)->assertJsonPath('main', '#1F1B16')->assertJsonCount(8, 'themes')->json();
        $this->assertNull(Face::shown()['look']);
        $this->assertSame('', Face::css());
        foreach (array_reverse($page['themes']) as $theme) {
            $this->admin('admin/branding/save', $names + ['main' => $theme['main'], 'accent' => $theme['accent']])->assertOk()->assertJsonPath('accent', $theme['accent']);
            foreach (Face::shown()['look']['night'] ?? [] as $under) {
                $this->assertGreaterThanOrEqual(4.5, Palette::contrast('#F3EDE1', $under), $theme['name']);
            }
        }
        foreach ([...$page['font_files']['bn'], ...$page['font_files']['en']] as $file) {
            $this->assertFileExists(public_path('brand-fonts/'.basename($file)));
        }
        $this->admin('admin/branding/save', $names + ['title' => 'নতুন নাম: খামারের হিসাব', 'title_en' => null, 'main' => '#0f3b34', 'accent' => '#8FDCC0', 'font' => 'baloo', 'font_en' => 'inter'])->assertOk()->assertJsonPath('title_en', null);
        $key = $this->signIn($this->farm(), 'owner', 'web');
        app()->setLocale('bn'); // the calls of the admin, in the same process, spoke English
        $this->withSession(['farm_token' => $key['secret']])->get('/')->assertSee('<title>নতুন নাম: খামারের হিসাব</title>', false)->assertSee('--yolk:#8FDCC0', false)->assertSee("--letters:'Inter','Baloo Da 2'", false)->assertSee('/mark/0f3b34-8fdcc0.svg');
        $this->assertSame(['on' => '#0F3B34', 'accent' => '#8FDCC0'], array_slice($this->state($key)['face']['look'], 0, 2));
        $this->get('/mark/0f3b34-8fdcc0.svg')->assertOk()->assertSee('#0f3b34', false)->assertDontSee('#FFC832', false);
        $this->get('/app.webmanifest')->assertOk()->assertJsonPath('name', 'নতুন নাম: খামারের হিসাব');
        $this->admin('admin/branding/save', $names + ['main' => '#FFC832'])->assertStatus(422);
        $this->admin('admin/branding/save', $names + ['accent' => '#1F5F99'])->assertStatus(422)->assertJsonPath('message', 'Dark letters cannot be read on this supporting colour. Choose a lighter one.');
        $this->admin('admin/branding/back')->assertOk()->assertJsonPath('main', '#1F1B16');
    }

    private function channels(string $sms, ?int $quota = null, array $carrier = []): TestResponse
    {
        $channels = Channels::all();
        $channels['sms'] = ['mode' => $sms, 'cost' => 35, 'plans' => array_map(fn () => ['on' => true, 'quota' => $quota], $channels['sms']['plans'])];

        return $this->admin('admin/channels/save', ['channels' => $channels, 'carriers' => ['sms' => $carrier, 'whatsapp' => []]]);
    }

    /** T30: off leaves no trace and the server refuses it. */
    public function test_an_automatic_channel_that_is_off_cannot_be_seen_or_used(): void
    {
        $farm = $this->farm();
        $owner = $this->signIn($farm);
        $this->done($owner, 'party.save', ['id' => $buyer = (string) Str::uuid(), 'kind' => 'buyer', 'name' => 'রহিম', 'phone' => '০১৭১২-৩৪৫৬৭৮']);
        $batch = $this->batch($owner);
        $this->done($owner, 'batch.sell', ['batch_id' => $batch, 'birds' => 10, 'weight_g' => 20000, 'price_p' => 15000, 'party_id' => $buyer, 'paid_p' => 0]);
        $send = fn (?string $id = null, array $key = []) => $this->ask($key ?: $owner, 'POST', 'messages', ['id' => $id ?? (string) Str::uuid(), 'channel' => 'sms', 'party_id' => $buyer]);

        $this->assertSame(['share'], array_keys($this->state($owner)['channels']));
        $send()->assertNotFound();
        $this->channels('on')->assertStatus(422);
        $this->assertSame('off', Channels::all()['sms']['mode']);

        $this->channels('test')->assertOk();
        $send($id = (string) Str::uuid())->assertJsonPath('state', 'test');
        $send($id)->assertJsonPath('state', 'test');
        $send()->assertStatus(422)->assertJsonPath('error.code', 'asked_today');
        $this->assertSame(1, Message::withoutGlobalScope('farm')->count());
        $send(null, $this->signIn($farm, 'worker'))->assertForbidden();

        $answer = $this->channels('on', 2, ['url' => 'https://sms.example/send', 'method' => 'POST', 'fields' => 'k={key}&to={to}&m={text}&s={sender}', 'sender' => 'FARM', 'ok' => '202', 'key' => 'very-secret'])->assertOk();
        $this->assertStringNotContainsString('very-secret', $answer->content());
        $this->assertStringNotContainsString('very-secret', (string) AppSetting::find('carriers')->getRawOriginal('value'));
        Carbon::setTestNow('2027-02-02 06:00:00');
        Http::fake(['sms.example/*' => Http::response('202 ok')]);
        $send()->assertJsonPath('state', 'sent');
        Http::assertSent(fn ($r) => $r['to'] === '8801712345678' && $r['k'] === 'very-secret' && str_contains($r['m'], '৳৩,০০০'));
        Carbon::setTestNow('2027-02-03 06:00:00');
        $send()->assertStatus(422)->assertJsonPath('error.code', 'messages_used');
        $row = $this->admin('admin/report', ['month' => '2027-02'])->assertJsonCount(1, 'rows')->json('rows.0');
        $this->assertSame([1, 1], [$row['messages'], $row['test']]);
        $this->assertSame(35 * $row['parts'], $row['cost']);
        $this->assertStringNotContainsString('1712345678', json_encode($row));
    }

    /** T29: the limit of phones, a stopped licence and an app that is too old. */
    public function test_phones_beyond_the_package_and_old_apps_get_clear_words(): void
    {
        $farm = $this->farm(['license' => 'LIC-1']);
        User::whereKey($farm->account->owner_id)->update(['hub_id' => 12]);
        $owner = $this->signIn($farm);
        $link = function (string $device) use ($owner) {
            $code = $this->ask($owner, 'POST', 'people/link-code')->json('code');

            return $this->flushHeaders()->postJson('/api/v1/phone/link', ['code' => $code, 'device' => $device, 'name' => 'শেডের ফোন'], ['X-App' => 'android 3 1.0.2']);
        };
        Http::fake(['*/devices' => Http::sequence()->push(['ok' => true, 'device' => ['id' => 31]])->push(['ok' => false, 'error' => ['code' => 'DEVICE_LIMIT_REACHED', 'max_devices' => 1]], 403)->push('', 503), '*/devices/sign-out' => Http::response(['ok' => true])]);
        $link('phone-aaaa')->assertOk();
        Http::assertSent(fn ($r) => preg_match('/^[0-9A-Z]{26}$/', $r['device_id']) && strlen($r['public_key']) === 86 && $r['app_version'] === '1.0.2' && $r['license'] === 'LIC-1');
        $refused = $link('phone-bbbb')->assertForbidden()->assertJsonPath('error.code', 'phones_full');
        $this->assertStringContainsString('সর্বোচ্চ ১টি', $refused->json('error.message'));
        // A silent server does not keep a farmer out.
        $link('phone-cccc')->assertOk();
        $this->assertSame(['phone-aaaa', 'phone-cccc'], AccountPhone::pluck('device')->all());
        $this->ask($owner, 'POST', 'phones/remove', ['device' => 'phone-aaaa'])->assertOk();
        Http::assertSent(fn ($r) => str_ends_with($r->url(), 'sign-out') && $r['device'] === 31);
        $this->assertSame(1, AccountPhone::count());

        Cache::forever('app-releases', ['android' => ['version' => '2', 'build' => 9, 'min_build' => 5]]);
        $this->withHeader('X-App', 'android 4 1.0.3')->ask($owner, 'GET', 'state')->assertStatus(426)->assertJsonPath('error.code', 'update_needed');
        $this->withHeader('X-App', 'android 5 1.0.4')->ask($owner, 'GET', 'state')->assertOk();
    }

    public function test_a_stopped_customer_reads_on_and_the_support_looks_only_when_the_owner_allows_it(): void
    {
        $farm = $this->farm(['trial' => true]);
        $owner = $this->signIn($farm);
        $this->batch($owner);
        $this->done($owner, 'party.save', ['id' => (string) Str::uuid(), 'kind' => 'buyer', 'name' => 'গোপন ক্রেতা', 'phone' => '01712345678']);
        $one = $this->admin('admin/customers', ['state' => 'trial'])->assertJsonPath('total', 1)->json('items.0');
        $this->assertSame(1000, $one['usage']['birds']['used']);
        $this->admin('admin/customers', ['state' => 'active'])->assertJsonPath('total', 0);
        $this->admin('admin/overview')->assertOk()->assertJsonPath('states.trial', 1);

        $this->admin('admin/customer/logs', ['company' => $one['id']])->assertForbidden();
        $this->ask($this->signIn($farm, 'manager'), 'POST', 'support', ['on' => true])->assertForbidden();
        $this->ask($owner, 'POST', 'support', ['on' => true])->assertOk();
        $seen = $this->admin('admin/customer/logs', ['company' => $one['id']])->assertOk()->content();
        foreach (['গোপন ক্রেতা', '01712345678', 'price', 'cost'] as $secret) {
            $this->assertStringNotContainsString($secret, json_encode(json_decode($seen), JSON_UNESCAPED_UNICODE));
        }
        $this->assertDatabaseHas('operations', ['farm_id' => $farm->id, 'type' => 'support.look']);
        Carbon::setTestNow(now()->addHours(25));
        $this->admin('admin/customer/logs', ['company' => $one['id']])->assertForbidden();

        $this->admin('admin/customer/suspend', ['company' => $one['id'], 'suspend' => true, 'reason' => 'পরীক্ষা'])->assertJsonPath('state', 'suspended');
        $this->assertSame('suspended', $this->write($owner, 'party.save', ['id' => (string) Str::uuid(), 'kind' => 'buyer', 'name' => 'খ'])['code']);
        $this->state($owner);
        $this->admin('admin/customer/suspend', ['company' => $one['id'], 'suspend' => false])->assertJsonPath('state', 'trial');
    }
}
