<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Str;
use Tests\FarmTestCase;

/** Section 11 of the brief: what a package opens, how large the farm may be, and what never stops. */
class PackageTest extends FarmTestCase
{
    use RefreshDatabase;

    private function owner(array $most): array
    {
        return $this->signIn($this->farm(['entitlements' => ['platforms' => ['web', 'android', 'ios']] + $most]));
    }

    public function test_the_size_stops_a_new_batch_and_not_the_daily_work(): void
    {
        $owner = $this->owner(['max_birds' => 1500, 'max_cattle' => 1]);
        $batch = $this->batch($owner, 1000);
        $this->assertSame(['birds' => 500, 'cattle' => 1, 'batches' => null], $this->state($owner)['room']);
        $more = fn (int $birds, array $so = []) => $this->write($owner, 'batch.place', ['id' => (string) Str::uuid(), 'unit_id' => $this->shed($owner), 'name' => 'B', 'kind' => 'broiler', 'bought' => $birds] + $so);
        $this->assertSame('no_room_birds', $more(501)['code']);
        $this->done($owner, 'batch.daily', ['batch_id' => $batch, 'dead' => 100]);
        $this->assertSame('done', $more(600)['status'], 'what died makes room');
        $this->assertSame('no_room_birds', $more(700, ['so_far' => ['dead' => 500]])['code'], 'only the birds that are left count');

        $cow = $this->cow($owner);
        $this->assertSame('no_room_cattle', $this->write($owner, 'animal.save', ['id' => (string) Str::uuid(), 'species' => 'cow', 'sex' => 'f', 'name' => 'x', 'state' => 'open'])['code']);
        $this->done($owner, 'animal.save', ['id' => $cow, 'species' => 'cow', 'sex' => 'f', 'name' => 'New name', 'state' => 'milking']);
        $this->done($owner, 'cow.calve', ['id' => (string) Str::uuid(), 'animal_id' => $cow, 'ease' => 'easy', 'placenta' => 'out', 'young' => [['id' => (string) Str::uuid(), 'sex' => 'f', 'alive' => true]]]);
        $this->assertCount(2, $this->state($owner)['animals'], 'a calf is born whatever the package says');
    }

    public function test_the_size_counts_all_farms_of_the_owner_and_no_other(): void
    {
        $owner = $this->owner(['max_birds' => 1500, 'max_batches' => 2]);
        $this->batch($this->owner(['max_birds' => 1500]), 1400);
        $this->batch($owner, 1000);
        $this->ask($owner, 'POST', 'farms', ['name' => 'দ্বিতীয়', 'kinds' => ['broiler']])->assertOk();
        $second = collect($this->ask($owner, 'GET', 'farms')->json('farms'))->firstWhere('name', 'দ্বিতীয়');
        $this->assertNotNull($second);
        $this->assertSame(500, $this->state($owner)['room']['birds']);
    }
}
