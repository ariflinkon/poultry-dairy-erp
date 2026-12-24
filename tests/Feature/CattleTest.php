<?php

namespace Tests\Feature;

use App\Farm\CurrentFarm;
use App\Farm\Ledger;
use App\Models\Share;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Tests\FarmTestCase;

/** Phase 4: the life of cattle, from the first milk to the sale. */
class CattleTest extends FarmTestCase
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

    private function serve(array $key, string $cow, string $day, array $more = []): string
    {
        $this->done($key, 'cow.serve', $more + ['id' => $id = $this->id(), 'animal_id' => $cow, 'way' => 'straw', 'sire' => 'BLRI-12'], $day);

        return $id;
    }

    private function refused(string $code, array $key, string $type, array $data, ?string $day = null): void
    {
        $this->assertSame($code, $this->write($key, $type, $data, $day)['code'] ?? 'done', $type);
    }

    private function kinds(array $key): array
    {
        return array_column($this->state($key)['today_tasks'], 'task');
    }

    public function test_f052_f053_f054_from_service_to_calf(): void
    {
        $me = $this->signIn($this->farm());
        $cow = $this->cow($me, ['name' => 'লালি', 'breed' => 'শাহিওয়াল', 'state' => 'open', 'calved_on' => '2025-11-01', 'lactation' => 2]);
        $first = $this->serve($me, $cow, '2026-03-01');
        // In heat again: the first one did not take.
        $this->done($me, 'cow.heat', ['animal_id' => $cow, 'time' => '06:30', 'signs' => ['stands', 'mucus']], '2026-03-22');
        $second = $this->serve($me, $cow, '2026-03-22', ['breed' => 'শাহিওয়াল']);
        $this->assertSame(['returned', 'waiting'], array_column($this->state($me)['services'], 'state'));
        $this->refused('wrong_state', $me, 'cow.check', ['service_id' => $first, 'result' => 'pregnant']);
        $this->refused('before_that', $me, 'cow.check', ['service_id' => $second, 'result' => 'pregnant'], '2026-03-01');
        $this->done($me, 'cow.check', ['service_id' => $second, 'result' => 'pregnant', 'by' => 'ডা. রহমান'], '2026-05-01');
        $this->refused('already_pregnant', $me, 'cow.serve', ['id' => $this->id(), 'animal_id' => $cow, 'way' => 'bull']);
        // 283 days after 22 March is 30 December.
        $this->done($me, 'cow.calve', ['id' => $calving = $this->id(), 'animal_id' => $cow, 'time' => '03:15', 'ease' => 'helped', 'placenta' => 'waiting',
            'young' => [['id' => $calf = $this->id(), 'sex' => 'f', 'alive' => true, 'name' => 'টুনি', 'weight_g' => 24000], ['id' => $this->id(), 'sex' => 'm', 'alive' => false]]], '2027-01-31');
        $now = $this->row($me, 'animals', $cow);
        $this->assertSame(['milking', '2027-01-31', '2025-11-01', 3], [$now['state'], $now['calved_on'], $now['prev_calved_on'], $now['lactation']]);
        $young = $this->row($me, 'animals', $calf);
        $this->assertSame(['calf', $cow, 'BLRI-12', 'শাহিওয়াল', 24000], [$young['state'], $young['mother_id'], $young['father'], $young['breed'], $young['events'][0]['g']]);
        $this->assertSame('calved', $this->row($me, 'services', $second)['state']);
        $this->assertEqualsCanonicalizing(["placenta:$calving", "calf:$calf"], array_values(array_filter($this->kinds($me), fn ($t) => preg_match('/^(placenta|calf):/', $t))));

        $this->done($me, 'cow.placenta', ['calving_id' => $calving]);
        $this->done($me, 'calf.care', ['animal_id' => $calf, 'colostrum_min' => 40, 'navel' => true]);
        $this->assertSame([], array_filter($this->kinds($me), fn ($t) => preg_match('/^(placenta|calf):/', $t)));
        $this->refused('still_calf', $me, 'cow.serve', ['id' => $this->id(), 'animal_id' => $calf, 'way' => 'bull']);
        $this->done($me, 'calf.wean', ['animal_id' => $calf]);
        $this->assertSame('heifer', $this->row($me, 'animals', $calf)['state']);
        $this->refused('wrong_state', $me, 'calf.wean', ['animal_id' => $calf]);
    }

    public function test_states_change_only_along_their_way(): void
    {
        $me = $this->signIn($this->farm());
        $bull = $this->cow($me, ['sex' => 'm', 'state' => 'bull']);
        $dry = $this->cow($me, ['state' => 'dry']);
        $this->refused('not_a_female', $me, 'cow.heat', ['animal_id' => $bull]);
        $this->refused('not_a_male', $me, 'cow.serve', ['id' => $this->id(), 'animal_id' => $dry, 'way' => 'bull', 'sire_id' => $dry]);
        $this->refused('wrong_state', $me, 'cow.dry', ['animal_id' => $dry]);
        // The form of the animal does not change what she is.
        $this->done($me, 'animal.save', ['id' => $dry, 'species' => 'cow', 'sex' => 'f', 'tag' => 'x1', 'state' => 'milking']);
        $this->assertSame('dry', $this->row($me, 'animals', $dry)['state']);
        $service = $this->serve($me, $dry, '2026-10-01');
        $this->done($me, 'cow.lost', ['service_id' => $service, 'note' => 'পড়ে গিয়েছিল']);
        $this->assertSame(['open', 'lost'], [$this->row($me, 'animals', $dry)['state'], $this->row($me, 'services', $service)['state']]);
        $this->done($me, 'animal.gone', ['animal_id' => $dry, 'way' => 'dead', 'reason' => 'সাপে কেটেছে']);
        $this->assertNull($this->row($me, 'animals', $dry));
        $this->assertSame('dead', $this->row($me, 'gone', $dry)['state']);
        $this->refused('animal_gone', $me, 'cow.heat', ['animal_id' => $dry]);
    }

    public function test_a_wrong_calving_is_taken_back_with_its_calf(): void
    {
        $me = $this->signIn($this->farm());
        $cow = $this->cow($me, ['state' => 'dry', 'calved_on' => '2025-12-01', 'lactation' => 1]);
        $service = $this->serve($me, $cow, '2026-04-20', ['cost_p' => 60000]);
        $write = fn () => ['id' => $this->id(), 'animal_id' => $cow, 'ease' => 'easy', 'placenta' => 'out', 'young' => [['id' => $this->id(), 'sex' => 'm', 'alive' => true, 'weight_g' => 21000]]];
        $wrong = $this->done($me, 'cow.calve', $data = $write());
        $this->done($me, 'entry.correct', ['operation_id' => $wrong['id'], 'reason' => 'ভুল গাভী']);
        $now = $this->state($me);
        $this->assertSame([['dry', '2025-12-01', 1]], array_map(fn ($a) => [$a['state'], $a['calved_on'], $a['lactation']], $now['animals']));
        $this->assertSame([[], 'waiting', null], [$now['calvings'], $now['services'][0]['state'], $now['services'][0]['ended_on']]);

        // The same entry with one thing put right keeps its ids.
        $again = $this->done($me, 'cow.calve', $data);
        $this->done($me, 'entry.correct', ['operation_id' => $again['id'], 'reason' => 'বকনা বাছুর', 'data' => array_replace_recursive($data, ['young' => [['sex' => 'f']]])]);
        $this->assertSame(['f'], array_values(array_map(fn ($a) => $a['sex'], array_filter($this->state($me)['animals'], fn ($a) => $a['state'] === 'calf'))));

        // What something later stands on is not pulled away.
        $served = collect($this->ask($me, 'GET', 'history?type=cow.serve')->json('rows'))->first()['id'];
        $this->refused('later_entry', $me, 'entry.correct', ['operation_id' => $served, 'reason' => 'ভুল তারিখ']);
        $this->assertSame('calved', $this->row($me, 'services', $service)['state']);
    }

    public function test_f044_f047_feed_of_a_group_and_what_each_cow_brings(): void
    {
        $farm = $this->farm();
        [$me, $manager] = [$this->signIn($farm), $this->signIn($farm, 'manager')];
        $cows = [$this->cow($me), $this->cow($me), $this->cow($me)];
        $feed = $this->feed($me, 100_000, 500_000);
        $this->done($me, 'herd.feed', ['animals' => $cows, 'group' => 'high', 'feed' => [['item_id' => $feed, 'g' => 20_000]]]);
        $this->done($me, 'milk.record', ['session' => 'am', 'cows' => [['animal_id' => $cows[0], 'ml' => 10000], ['animal_id' => $cows[1], 'ml' => 2000]]]);
        $this->done($me, 'milk.sell', ['ml' => 10000, 'price_p' => 6000]);
        $this->done($me, 'milk.use', ['way' => 'calf', 'ml' => 1500]);
        $now = $this->state($me);
        $feeds = collect($now['animals'])->map(fn ($a) => $a['month']['feed_p'])->all();
        $this->assertEqualsCanonicalizing([33334, 33333, 33333], $feeds);
        $this->assertSame([6000, 500], [$now['milk_price_p'], $now['tank_ml']]);
        $this->assertSame(['on' => '2027-02-01', 'milked' => 12000, 'sold' => 10000, 'calf' => 1500, 'home' => 0, 'wasted' => 0, 'held' => 0], $now['milk_days'][0]);
        $this->assertSame(100_000, $now['day']['cost_p']);
        // The money is not for a manager.
        $seen = $this->state($manager);
        $this->assertSame([['ml' => 10000, 'days' => 1]], array_values(array_filter(array_column($seen['animals'], 'month'), fn ($m) => $m['ml'] === 10000)));
        $this->assertArrayNotHasKey('milk_price_p', $seen);
        $this->done($me, 'animal.group', ['animals' => [$cows[1]], 'group' => 'low']);
        $this->assertSame('low', $this->row($me, 'animals', $cows[1])['group']);
    }

    public function test_f041_the_milk_since_calving_beside_the_time_before(): void
    {
        $me = $this->signIn($this->farm());
        $cow = $this->cow($me, ['calved_on' => '2025-12-20', 'lactation' => 1]);
        $milk = fn (string $on, string $session, int $ml) => $this->done($me, 'milk.record', ['session' => $session, 'cows' => [['animal_id' => $cow, 'ml' => $ml]]], $on);
        $milk('2025-12-28', 'am', 4000);
        $this->done($me, 'cow.dry', ['animal_id' => $cow], '2026-11-01');
        $this->done($me, 'cow.calve', ['id' => $this->id(), 'animal_id' => $cow, 'ease' => 'easy', 'placenta' => 'out', 'young' => [['id' => $this->id(), 'sex' => 'f', 'alive' => false]]], '2027-01-10');
        $milk('2027-01-18', 'am', 5000);
        $milk('2027-01-18', 'pm', 4000);
        $milk('2027-01-20', 'am', 6000);
        $this->assertSame([['from' => '2027-01-10', 'weeks' => [[1, 7500]]], ['from' => '2025-12-20', 'weeks' => [[1, 4000]]]], $this->row($me, 'animals', $cow)['laps']);
    }

    public function test_f061_f062_weight_by_tape_and_what_a_kilogram_cost(): void
    {
        $me = $this->signIn($this->farm());
        $ox = $this->cow($me, ['sex' => 'm', 'state' => 'bull', 'price_p' => 6_000_000]);
        $feed = $this->feed($me, 1_000_000, 4_000_000);
        $this->done($me, 'animal.target', ['animals' => [$ox], 'lot' => 'কোরবানি ২০২৭', 'target_g' => 350_000, 'target_on' => '2027-05-16']);
        $this->done($me, 'animal.weigh', ['animal_id' => $ox, 'weight_g' => 210_000], '2027-01-01');
        $this->done($me, 'herd.feed', ['animals' => [$ox], 'feed' => [['item_id' => $feed, 'g' => 100_000]]], '2027-01-01');
        $this->done($me, 'herd.feed', ['animals' => [$ox], 'feed' => [['item_id' => $feed, 'g' => 50_000]]], '2027-01-15');
        $this->assertSame(['weight_g' => 448414, 'guess' => true], $this->done($me, 'animal.weigh', ['animal_id' => $ox, 'girth_cm' => 180, 'length_cm' => 150], '2027-01-31')['result']);
        $now = $this->row($me, 'animals', $ox);
        // The feed before the first weighing made no part of the gain.
        $this->assertSame([200_000, 'কোরবানি ২০২৭', 'fattening', true], [$now['gain_p'], $now['lot'], $now['group'], $now['events'][1]['guess']]);
        $this->refused('bad_data', $me, 'animal.weigh', ['animal_id' => $ox, 'girth_cm' => 180]);
    }

    public function test_f048_a_sale_ends_the_account_and_a_medicine_stops_it(): void
    {
        $me = $this->signIn($this->farm());
        $ox = $this->cow($me, ['sex' => 'm', 'state' => 'bull', 'price_p' => 6_000_000]);
        $this->done($me, 'treatment.save', ['id' => $this->id(), 'animal_id' => $ox, 'medicine' => 'কৃমিনাশক', 'starts_on' => '2027-01-20', 'last_dose_on' => '2027-01-20', 'meat_days' => 14, 'period_source' => 'প্যাকেট']);
        $sale = ['animal_id' => $ox, 'price_p' => 9_500_000, 'weight_g' => 260_000];
        $this->refused('held', $me, 'animal.sell', $sale);
        $sold = $this->done($me, 'animal.sell', $sale + ['override_reason' => 'জবাই নয়, পালার জন্য']);
        $gone = $this->row($me, 'gone', $ox);
        $this->assertSame(['sold', 6_000_000, 9_500_000], [$gone['state'], $gone['cost_p'], $gone['income_p']]);
        $this->done($me, 'entry.correct', ['operation_id' => $sold['id'], 'reason' => 'বিক্রি বাতিল']);
        $this->assertSame('bull', $this->row($me, 'animals', $ox)['state']);
        $this->assertSame(3_500_000 - 3_500_000 - 6_000_000, $this->state($me)['purses']['cash']);
    }

    public function test_f045_f046_the_vet_may_look_but_not_milk(): void
    {
        $farm = $this->farm();
        [$me, $vet] = [$this->signIn($farm), $this->signIn($farm, 'vet')];
        $this->done($me, 'unit.save', ['id' => $barn = $this->id(), 'name' => 'Barn', 'type' => 'barn']);
        $worker = $this->signIn($farm, 'worker', member: ['unit_ids' => [$barn]]);
        $barn = $this->shed($me, ['type' => 'barn']);
        $cow = $this->cow($me, ['unit_id' => $barn]);
        $this->done($vet, 'cow.udder', ['animal_id' => $cow, 'quarters' => ['lf' => 0, 'rf' => 3, 'lr' => null, 'rr' => 0]]);
        $this->done($me, 'animal.score', ['animal_id' => $cow, 'score_x100' => 275]);
        $this->refused('bad_data', $me, 'animal.score', ['animal_id' => $cow, 'score_x100' => 280]);
        $this->refused('not_allowed', $vet, 'milk.record', ['session' => 'am', 'total_ml' => 1000]);
        $this->refused('not_your_shed', $worker, 'cow.heat', ['animal_id' => $cow]);
        $events = $this->row($me, 'animals', $cow)['events'];
        $this->assertSame([['on' => '2027-02-01', 'kind' => 'udder', 'lf' => 0, 'rf' => 3, 'lr' => null, 'rr' => 0, 'vet' => true], ['on' => '2027-02-01', 'kind' => 'score', 'x100' => 275]], $events);
    }

    public function test_f052_a_worker_who_pays_waits_for_the_owner(): void
    {
        $farm = $this->farm();
        $me = $this->signIn($farm);
        $barn = $this->shed($me, ['type' => 'barn']);
        $worker = $this->signIn($farm, 'worker', member: ['unit_ids' => [$barn]]);
        $cow = $this->cow($me, ['unit_id' => $barn, 'state' => 'open']);
        $asked = $this->write($worker, 'cow.serve', ['id' => $this->id(), 'animal_id' => $cow, 'way' => 'straw', 'cost_p' => 50000]);
        $this->assertSame(['review', 'asked'], [$asked['status'], $asked['code']]);
        $this->done($me, 'review.decide', ['operation_id' => $asked['id'], 'choice' => 'accept']);
        $seen = $this->state($worker);
        $this->assertCount(1, $seen['services']);
        $this->assertArrayNotHasKey('gone', $seen);
        $this->assertStringNotContainsString('_p"', json_encode($seen['animals']));
    }

    public function test_f043_own_test_beside_the_receipt(): void
    {
        $me = $this->signIn($this->farm());
        $this->done($me, 'party.save', ['id' => $centre = $this->id(), 'kind' => 'centre', 'name' => 'সংগ্রহ কেন্দ্র']);
        $this->done($me, 'milk.test', ['source' => 'own', 'fat_x100' => 400, 'density_x10' => 285, 'temp_c10' => 60]);
        $wrong = $this->done($me, 'milk.test', ['source' => 'centre', 'party_id' => $centre, 'ml' => 98000, 'fat_x100' => 370]);
        $this->refused('bad_data', $me, 'milk.test', ['source' => 'own']);
        $this->assertSame([370, 400], array_column($this->state($me)['milk_tests'], 'fat_x100'));
        $this->done($me, 'entry.correct', ['operation_id' => $wrong['id'], 'reason' => 'অন্য দিনের']);
        $this->assertCount(1, $this->state($me)['milk_tests']);
    }

    public function test_f059_a_goat_has_three_at_once_and_no_days_until_an_expert_wrote_them(): void
    {
        $me = $this->signIn($this->farm());
        $goat = $this->cow($me, ['species' => 'goat', 'state' => 'open']);
        $this->serve($me, $goat, '2026-09-10', ['way' => 'bull']);
        $this->assertSame([], array_filter($this->kinds($me), fn ($t) => ! str_starts_with($t, 'milk')));
        $this->done($me, 'farm.save', ['settings' => ['species' => ['goat' => ['gestation_days' => 150, 'check_days' => 40]]]]);
        $this->assertCount(1, array_filter($this->kinds($me), fn ($t) => str_starts_with($t, 'pregnancy')));
        $young = array_map(fn ($sex) => ['id' => $this->id(), 'sex' => $sex, 'alive' => true], ['f', 'm', 'm']);
        $this->done($me, 'cow.calve', ['id' => $this->id(), 'animal_id' => $goat, 'ease' => 'easy', 'placenta' => 'out', 'young' => $young]);
        $this->assertCount(3, array_filter($this->state($me)['animals'], fn ($a) => $a['mother_id'] === $goat && $a['species'] === 'goat'));
    }

    public function test_f063_the_card_shows_only_what_was_put_on_it_and_ends(): void
    {
        Storage::fake('local');
        $farm = $this->farm();
        [$me, $other] = [$this->signIn($farm), $this->signIn($this->farm())];
        $ox = $this->cow($me, ['sex' => 'm', 'state' => 'bull', 'name' => 'কালা পাহাড়', 'price_p' => 7_777_700]);
        $photo = $this->id();
        $this->withHeader('Authorization', 'Bearer '.$me['secret'])->post('/api/v1/files', ['id' => $photo, 'file' => UploadedFile::fake()->image('a.jpg', 1600, 1200), 'work_date' => '2027-02-01', 'animal_id' => $ox, 'part' => 'left'])->assertOk();
        $card = ['id' => $this->id(), 'animal_id' => $ox, 'price_p' => 12_500_000, 'weight_g' => 310_000, 'guess' => true, 'place' => 'সাভার', 'phone' => '01700000000', 'days' => 3, 'photos' => [$photo]];
        $this->ask($other, 'POST', 'shares', $card)->assertStatus(422);
        $url = $this->ask($me, 'POST', 'shares', $card)->assertOk()->json('url');
        $path = parse_url($url, PHP_URL_PATH);
        $this->assertMatchesRegularExpression('#/s/[A-Za-z0-9]{40}$#', $path);

        $page = $this->withoutHeader('Authorization')->get($path)->assertOk()->assertHeader('X-Robots-Tag', 'noindex, nofollow')->assertSee(['কালা পাহাড়', '৳১,২৫,০০০', '৩১০ কেজি', 'আনুমানিক', 'সাভার', '০১৭০০০০০০০০'])->assertDontSee('77,777');
        $this->assertStringNotContainsString('GeckoX', $page->getContent());
        $this->assertSame([1280, 960], array_slice(getimagesizefromstring($this->get("$path/0")->assertOk()->getContent()), 0, 2));
        $this->get("$path/1")->assertNotFound();
        // Neither the address nor the facts can be read in the database.
        app(CurrentFarm::class)->run($farm->id, function () use ($path) {
            $raw = json_encode(Share::first()->getAttributes());
            $this->assertStringNotContainsString(substr($path, -40), $raw);
            $this->assertStringNotContainsString('01700000000', $raw);
        });

        $this->travel(4)->days();
        $this->get($path)->assertNotFound()->assertSee('এই লিংক আর চলে না');
        $this->travelBack();
        $this->ask($me, 'POST', 'shares/end', ['id' => $card['id']])->assertOk();
        $this->get($path)->assertNotFound();
        $this->get("$path/0")->assertNotFound();
    }

    public function test_t14_every_ledger_of_a_herd_adds_up(): void
    {
        $farm = $this->farm();
        $me = $this->signIn($farm);
        $cows = [$this->cow($me, ['price_p' => 100_001]), $this->cow($me), $this->cow($me)];
        $feed = $this->feed($me, 7_000, 9_999);
        $this->done($me, 'item.save', ['id' => $straw = $this->id(), 'kind' => 'semen', 'name' => 'স্ট্র']);
        $this->done($me, 'stock.buy', ['item_id' => $straw, 'qty' => 3, 'cost_p' => 100_000]);
        $this->serve($me, $cows[1], '2027-01-01', ['item_id' => $straw, 'cost_p' => 777]);
        $this->serve($me, $cows[2], '2027-01-01', ['item_id' => $straw]);
        $this->done($me, 'herd.feed', ['animals' => $cows, 'feed' => [['item_id' => $feed, 'g' => 7_000]]]);
        app(CurrentFarm::class)->run($farm->id, function () use ($straw, $feed) {
            $this->assertSame([], Ledger::mismatches());
            $this->assertSame([1, 0, 0], [Ledger::balance('stock', 'store', ['item_id' => $straw]), Ledger::total('money', 'herd'), Ledger::balance('money', 'store', ['item_id' => $feed])]);
            $this->assertSame(100_001 + 9_999 + 777 + 66_667, Ledger::total('money', 'animal'));
        });
    }

    /** The text of a PDF, as a reader copies it. */
    private function words(string $pdf): string
    {
        $file = tempnam(sys_get_temp_dir(), 'pdf');
        file_put_contents($file, $pdf);
        if ($copy = getenv('KEEP_PDF')) {
            copy($file, $copy.'-'.substr(md5($pdf), 0, 6).'.pdf');
        }
        $text = (string) shell_exec('pdftotext -layout '.escapeshellarg($file).' - 2>/dev/null');
        unlink($file);

        return $text;
    }

    public function test_f049_files_for_the_bank_show_the_vet_apart_and_only_what_their_maker_may_see(): void
    {
        Storage::fake('local');
        $farm = $this->farm();
        [$me, $vet] = [$this->signIn($farm), $this->signIn($farm, 'vet')];
        $this->done($me, 'unit.save', ['id' => $barn = $this->id(), 'name' => 'Barn', 'type' => 'barn']);
        $worker = $this->signIn($farm, 'worker', member: ['unit_ids' => [$barn]]);
        $cow = $this->cow($me, ['unit_id' => $barn, 'name' => 'Lakshmi', 'tag' => 'A-11', 'breed' => 'Friesian', 'born_on' => '2022-01-15', 'calved_on' => '2027-01-01', 'lactation' => 2]);
        $this->done($me, 'milk.record', ['session' => 'am', 'cows' => [['animal_id' => $cow, 'ml' => 8000]]], '2027-01-31');
        $this->done($me, 'milk.sell', ['ml' => 8000, 'price_p' => 7000, 'paid_p' => 56000, 'account' => 'cash'], '2027-01-31');
        $this->done($me, 'treatment.save', ['id' => $this->id(), 'animal_id' => $cow, 'medicine' => 'FarmMed', 'reason' => 'fever', 'starts_on' => '2027-01-05', 'last_dose_on' => '2027-01-06'], '2027-01-06');
        $this->done($vet, 'treatment.save', ['id' => $this->id(), 'animal_id' => $cow, 'medicine' => 'VetMed', 'reason' => 'udder', 'starts_on' => '2027-01-10', 'last_dose_on' => '2027-01-12',
            'meat_days' => 5, 'milk_days' => 3, 'advised_by' => 'Dr. Rahman', 'period_source' => 'label'], '2027-01-12');
        $this->withHeader('Authorization', 'Bearer '.$me['secret'])->post('/api/v1/files', ['id' => $this->id(), 'file' => UploadedFile::fake()->image('a.jpg', 1600, 1200), 'work_date' => '2027-02-01', 'animal_id' => $cow, 'part' => 'left'])->assertOk();

        $paper = $this->ask($me, 'GET', "papers/animal/$cow?lang=en")->assertOk()->assertHeader('Content-Type', 'application/pdf');
        $text = $this->words($paper->getContent());
        $this->assertMatchesRegularExpression('/Written by the vet.*VetMed.*Written by the farm.*FarmMed/s', $text);
        foreach (['Lakshmi', 'A-11', 'Friesian', '5 years', '8 litres', '৳560', 'period not known', 'withheld 3 days'] as $word) {
            $this->assertStringContainsString($word, $text);
        }
        $this->assertStringNotContainsStringIgnoringCase('gecko', $paper->getContent());

        $seen = $this->words($this->ask($worker, 'GET', "papers/animal/$cow?lang=en")->assertOk()->getContent());
        $this->assertStringContainsString('Lakshmi', $seen);
        foreach (['VetMed', 'FarmMed', '৳'] as $word) {
            $this->assertStringNotContainsString($word, $seen);
        }
        $this->ask($worker, 'GET', 'papers/farm')->assertForbidden();
        $this->ask($this->signIn($this->farm()), 'GET', "papers/animal/$cow")->assertNotFound();

        $whole = $this->words($this->ask($me, 'GET', 'papers/farm?lang=en')->assertOk()->getContent());
        $this->assertMatchesRegularExpression('/January 2027\s+৳560\s/', $whole);
        $bangla = $this->ask($me, 'GET', "papers/animal/$cow?lang=bn")->assertOk()->getContent();
        $this->assertStringContainsString('HindSiliguri', $bangla);
        $this->words($bangla);
        $this->words($this->ask($me, 'GET', 'papers/farm?lang=bn')->getContent());
    }

    public function test_f040_tags_to_print_are_of_the_own_farm_only(): void
    {
        $me = $this->signIn($this->farm());
        foreach (range(1, 23) as $i) {
            $ids[] = $this->cow($me, ['name' => "Cow $i", 'tag' => "T-$i"]);
        }
        $pdf = $this->ask($me, 'GET', 'papers/tags')->assertOk()->getContent();
        $text = $this->words($pdf);
        $this->assertSame(23, preg_match_all('/T-\d+/', $text));
        $this->assertSame(1, preg_match_all('/T-\d+/', $this->words($this->ask($me, 'GET', 'papers/tags?ids='.$ids[4])->getContent())));
        $this->ask($this->signIn($this->farm()), 'GET', 'papers/tags?ids='.$ids[4])->assertNotFound();
    }

    public function test_history_of_one_animal_and_its_newest_portraits(): void
    {
        Storage::fake('local');
        $me = $this->signIn($this->farm());
        [$cow, $other] = [$this->cow($me), $this->cow($me)];
        $this->done($me, 'cow.heat', ['animal_id' => $cow, 'time' => '06:30', 'signs' => ['stands']]);
        $this->done($me, 'cow.heat', ['animal_id' => $other, 'time' => '07:30', 'signs' => ['stands']]);
        $rows = $this->ask($me, 'GET', "history?about=$cow")->assertOk()->getContent();
        $this->assertStringContainsString($cow, $rows);
        $this->assertStringNotContainsString($other, $rows);
        foreach ([$old = $this->id(), $new = $this->id()] as $i => $id) {
            $this->travel($i)->minutes();
            $this->withHeader('Authorization', 'Bearer '.$me['secret'])->post('/api/v1/files', ['id' => $id, 'file' => UploadedFile::fake()->image('a.jpg'), 'work_date' => '2026-01-01', 'animal_id' => $cow, 'part' => 'face'])->assertOk();
        }
        $this->assertSame([$new], array_column($this->state($me)['files'], 'id'));
    }
}
