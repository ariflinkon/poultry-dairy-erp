<?php

namespace Tests\Feature;

use App\Models\AccessToken;
use App\Models\Farm;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Artisan;
use Tests\FarmTestCase;

/** The sample farms of a developer computer: a farm of cattle alone has no trace of birds, and every role finds its way in. */
class DevFarmsTest extends FarmTestCase
{
    use RefreshDatabase;

    public function test_a_farm_of_cattle_alone_with_a_way_in_for_every_role(): void
    {
        $this->assertSame(0, Artisan::call('dev:farms', ['--only' => 'dairy', '--client' => 'app']));
        preg_match_all('/^(\w+) +(\S+)$/m', Artisan::output(), $found);
        $keys = array_combine($found[1], $found[2]);
        $this->assertSame(['owner', 'manager', 'worker', 'vet', 'field', 'accountant'], array_keys($keys));
        foreach ($keys as $role => $key) {
            $state = $this->withToken($key)->getJson('/api/v1/state')->assertOk()->json();
            $this->assertSame($role, $state['me']['role'] ?? $state['role'] ?? null);
        }
        $this->artisan('farm:check-ledgers')->assertSuccessful();
        $state = $this->withToken($keys['owner'])->getJson('/api/v1/state')->json();
        $this->assertSame([['dairy'], [], 1], [$state['farm']['kinds'], $state['batches'], count($state['units'])]);
        $this->assertGreaterThan(10, count($state['animals']));
    }

    public function test_never_on_the_live_site(): void
    {
        $this->app['env'] = 'production';
        $this->assertSame(1, Artisan::call('dev:farms'));
        $this->assertSame(0, Farm::count() + AccessToken::count());
    }
}
