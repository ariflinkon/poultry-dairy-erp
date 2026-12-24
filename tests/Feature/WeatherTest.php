<?php

namespace Tests\Feature;

use App\Farm\Weather;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Http;
use Tests\FarmTestCase;

/** F090: the forecast of the district, in the way api.met.no asks for. */
class WeatherTest extends FarmTestCase
{
    use RefreshDatabase;

    private function hours(int $highC): array
    {
        $rows = [];
        for ($i = 0; $i < 60; $i++) {
            $at = Carbon::parse('2027-02-01T06:00:00Z')->addHours($i);
            $rows[] = ['time' => $at->toIso8601ZuluString(), 'data' => ['instant' => ['details' => ['air_temperature' => $at->copy()->timezone('Asia/Dhaka')->hour === 14 ? $highC : 20.4, 'relative_humidity' => 61.0]]]];
        }

        return ['properties' => ['timeseries' => $rows]];
    }

    public function test_the_day_before_the_heat_is_told_by_the_farmers_mark(): void
    {
        config(['farm.weather.agent' => 'farm-test/1.0 https://example.com']);
        $key = $this->signIn($this->farm());
        $this->done($key, 'farm.save', ['district' => 'Gazipur', 'settings' => ['hot_c10' => 360]]);
        Http::fake(['api.met.no/*' => Http::sequence()->push($this->hours(37), 200, ['Expires' => 'Mon, 01 Feb 2027 07:00:00 GMT', 'Last-Modified' => 'Mon, 01 Feb 2027 05:00:00 GMT'])->push('', 304, ['Expires' => 'Mon, 01 Feb 2027 09:00:00 GMT'])]);
        $this->artisan('farm:weather')->assertSuccessful();
        $this->artisan('farm:weather')->assertSuccessful();
        Http::assertSentCount(1); // not before it has run out
        Http::assertSent(fn ($r) => $r->header('User-Agent')[0] === 'farm-test/1.0 https://example.com' && preg_match('/lat=\d+\.\d{1,2}&lon=\d+\.\d{1,2}$/', $r->url()));

        $s = $this->state($key);
        $this->assertSame(['2027-02-02', 370, 204], [$s['around']['weather']['days'][0]['on'], $s['around']['weather']['days'][0]['high_c10'], $s['around']['weather']['days'][0]['low_c10']]);
        $this->assertSame(Weather::SOURCE, $s['around']['weather']['source']);
        $this->assertSame(370, collect($s['today_tasks'])->firstWhere('task', 'hot:2027-02-02')['n']);

        Carbon::setTestNow('2027-02-01 07:30:00');
        $this->artisan('farm:weather')->assertSuccessful();
        Http::assertSent(fn ($r) => $r->hasHeader('If-Modified-Since', 'Mon, 01 Feb 2027 05:00:00 GMT'));
        $this->assertSame(370, $this->state($key)['around']['weather']['days'][0]['high_c10']);
    }

    public function test_without_a_contact_nobody_is_asked(): void
    {
        config(['farm.weather.agent' => null]);
        $key = $this->signIn($this->farm());
        $this->done($key, 'farm.save', ['district' => 'Gazipur']);
        Http::fake();
        $this->artisan('farm:weather')->assertSuccessful();
        Http::assertNothingSent();
        $this->assertNull($this->state($key)['around']['weather']);
    }

    public function test_every_district_has_a_place_in_bangladesh(): void
    {
        $this->assertCount(64, Weather::places());
        foreach (Weather::places() as $p) {
            $this->assertTrue($p['lat'] > 2050 && $p['lat'] < 2670 && $p['lon'] > 8800 && $p['lon'] < 9270 && $p['upazilas'] !== [], $p['id']);
        }
    }
}
