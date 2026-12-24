<?php

namespace Tests\Feature;

use App\Models\Record;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Str;
use Illuminate\Testing\TestResponse;
use Tests\FarmTestCase;

/** F092: a device writes the air of its house with a key of its own, and nothing else. */
class SensorTest extends FarmTestCase
{
    use RefreshDatabase;

    private function reading(string $key, array $data): TestResponse
    {
        $this->flushSession();

        return $this->withToken($key)->postJson('/api/v1/sensor', $data);
    }

    public function test_a_device_writes_one_line_a_day_and_its_limits_make_a_task(): void
    {
        $owner = $this->signIn($this->farm());
        $unit = $this->shed($owner);
        $made = $this->ask($owner, 'POST', 'sensors', ['id' => $id = (string) Str::uuid(), 'name' => 'T1', 'unit_id' => $unit, 'high_c10' => 330])->assertOk()->json();
        $this->assertStringEndsWith('/api/v1/sensor', $made['url']);
        $this->assertNull($this->state($owner)['sensors'][0]['at'], 'no figure before the device sent one');

        $this->reading($made['key'], ['temp_c' => 29.96, 'humidity' => 64.6])->assertOk();
        $this->reading($made['key'], ['temp_c' => 27.5])->assertOk();
        $s = $this->state($owner);
        $this->assertNotContains('sensor', array_column($s['today_tasks'], 'kind'));
        $this->reading($made['key'], ['temp_c' => 33.4, 'ammonia_ppm' => 12])->assertOk();
        $s = $this->state($owner);
        $this->assertCount(1, $s['books']['air']);
        $this->assertSame([334, 275, 334, 65, 120, 'T1'], array_map(fn ($k) => $s['books']['air'][0][$k], ['temp_c10', 'temp_low', 'temp_high', 'humid', 'ammonia_x10', 'sensor']));
        $this->assertSame(['hot'], collect($s['today_tasks'])->firstWhere('task', "sensor:$id")['what']);

        $this->travel(4)->hours();
        $this->assertSame('silent', $this->state($owner)['sensors'][0]['wrong']);
    }

    public function test_the_key_opens_nothing_and_ends_when_the_owner_says_so(): void
    {
        $owner = $this->signIn($this->farm());
        $made = $this->ask($owner, 'POST', 'sensors', ['id' => $id = (string) Str::uuid(), 'name' => 'T1', 'unit_id' => $this->shed($owner)])->json();
        $this->withToken($made['key'])->getJson('/api/v1/state')->assertUnauthorized();
        $this->reading($made['key'], [])->assertUnprocessable();
        $this->reading($made['key'], ['temp_c' => 900])->assertUnprocessable();
        $this->reading(Str::random(40), ['temp_c' => 30])->assertUnauthorized();
        $this->ask($owner, 'POST', 'shares/end', ['id' => $id])->assertOk();
        $this->reading($made['key'], ['temp_c' => 30])->assertUnauthorized();
        $this->assertSame(0, Record::withoutGlobalScope('farm')->count());
    }

    public function test_only_the_owner_adds_a_device_and_only_to_a_house_of_the_farm(): void
    {
        $farm = $this->farm();
        $owner = $this->signIn($farm);
        $foreign = $this->shed($this->signIn($this->farm()));
        $this->ask($owner, 'POST', 'sensors', ['id' => (string) Str::uuid(), 'name' => 'T', 'unit_id' => $foreign])->assertUnprocessable();
        $worker = $this->signIn($farm, 'worker');
        $this->ask($worker, 'POST', 'sensors', ['id' => (string) Str::uuid(), 'name' => 'T', 'unit_id' => $this->shed($owner)])->assertForbidden();
    }
}
