<?php

namespace Tests\Feature;

use App\Models\AccessToken;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\FarmTestCase;

class AccessTest extends FarmTestCase
{
    use RefreshDatabase;

    public function test_t24_a_worker_sees_neither_money_nor_other_sheds(): void
    {
        $farm = $this->farm();
        $owner = $this->signIn($farm);
        [$mine, $other] = [$this->shed($owner), $this->shed($owner)];
        $here = $this->batch($owner, 500, ['unit_id' => $mine, 'price_p' => 5000]);
        $there = $this->batch($owner, 600, ['unit_id' => $other]);
        $this->feed($owner, 1_000_000, 7_000_000);
        $worker = $this->signIn($farm, 'worker', member: ['unit_ids' => [$mine]]);

        $state = $this->state($worker);
        $this->assertSame([$mine], array_column($state['units'], 'id'));
        $this->assertSame([$here], array_column($state['batches'], 'id'));
        $raw = json_encode($state);
        $this->assertDoesNotMatchRegularExpression('/"[a-z_]*(cost|income|profit|price|purses|parties|owe|paisa)[a-z_]*"/', $raw);
        $this->assertStringNotContainsString($there, $raw);

        $this->assertSame('not_your_shed', $this->write($worker, 'batch.daily', ['batch_id' => $there, 'dead' => 1])['code']);
        $this->assertSame('not_allowed', $this->write($worker, 'batch.sell', ['batch_id' => $here, 'birds' => 1, 'weight_g' => 1, 'price_p' => 1])['code']);
        $daily = $this->done($worker, 'batch.daily', ['batch_id' => $here, 'dead' => 1]);
        $this->assertDoesNotMatchRegularExpression('/_p"/', json_encode($daily));

        // An expense of a worker is a request until the owner says yes.
        $asked = $this->write($worker, 'expense.add', ['kind' => 'fuel', 'amount_p' => 50_000, 'batch_id' => $here]);
        $this->assertSame(['review', 'asked'], [$asked['status'], $asked['code']]);
        $this->assertSame(2_500_000, $this->figures($owner, $here)['cost_p']);
        $this->done($owner, 'review.decide', ['operation_id' => $asked['id'], 'choice' => 'accept']);
        $this->assertSame(2_550_000, $this->figures($owner, $here)['cost_p']);
    }

    public function test_a_manager_cannot_accept_what_only_the_owner_may_do(): void
    {
        $farm = $this->farm();
        [$owner, $manager] = [$this->signIn($farm), $this->signIn($farm, 'manager')];
        $batch = $this->batch($owner, 5);
        $this->done($owner, 'batch.sell', ['batch_id' => $batch, 'birds' => 5, 'weight_g' => 9000, 'price_p' => 14000]);
        $asked = $this->write($manager, 'batch.close', ['batch_id' => $batch]);
        $this->assertSame('asked', $asked['code']);
        $this->assertSame('not_allowed', $this->write($manager, 'review.decide', ['operation_id' => $asked['id'], 'choice' => 'accept'])['code']);
        $this->done($owner, 'review.decide', ['operation_id' => $asked['id'], 'choice' => 'accept']);
        $this->assertArrayNotHasKey('purses', $this->state($manager));
        $this->assertArrayHasKey('purses', $this->state($this->signIn($farm, 'accountant')));
        $this->assertSame('not_allowed', $this->write($this->signIn($farm, 'accountant'), 'batch.daily', ['batch_id' => $batch, 'dead' => 1])['code']);
    }

    public function test_t26_the_package_decides_between_web_and_app(): void
    {
        foreach (['app' => ['android', 'ios'], 'web' => ['web']] as $bought => $platforms) {
            $farm = $this->farm(['entitlements' => ['platforms' => $platforms]]);
            foreach (['app', 'web'] as $client) {
                $answer = $this->ask($this->signIn($farm, client: $client), 'GET', 'state');
                $answer->assertStatus($client === $bought ? 200 : 403);
                if ($client !== $bought) {
                    $this->assertSame("{$client}_not_in_package", $answer->json('error.code'));
                    $this->assertArrayNotHasKey('batches', $answer->json());
                    $this->assertDoesNotMatchRegularExpression('/https?:|৳|দাম|কিনুন|price|buy/u', $answer->json('error.message'));
                }
            }
        }
    }

    public function test_the_key_of_the_web_does_not_work_as_the_key_of_an_app(): void
    {
        $web = $this->signIn($this->farm(), client: 'web');
        $this->ask(['client' => 'app'] + $web, 'GET', 'state')->assertStatus(401);
    }

    public function test_t28_after_the_end_reading_goes_on_and_writing_stops(): void
    {
        $farm = $this->farm();
        $phone = $this->signIn($farm);
        $batch = $this->batch($phone);
        $end = now()->subDay()->timestamp;
        $farm->account->update(['access' => ['status' => 'expired', 'ends_at' => $end - 7 * 86400, 'grace_until' => $end, 'entitlements' => self::BOTH]]);

        $this->assertCount(1, $this->state($phone)['batches']);
        $this->assertSame('package_ended', $this->write($phone, 'batch.daily', ['batch_id' => $batch, 'dead' => 1])['code']);
        $this->assertSame('package_ended', $this->write($this->signIn($farm, client: 'web'), 'batch.daily', ['batch_id' => $batch, 'dead' => 1], at: $end - 60)['code']);
        // Written on the phone in time, sent too late.
        $this->assertSame('done', $this->write($phone, 'batch.daily', ['batch_id' => $batch, 'dead' => 1], '2027-01-30', $end - 60)['status']);
    }

    public function test_a_removed_phone_is_told_to_wipe(): void
    {
        $phone = $this->signIn($this->farm());
        AccessToken::find($phone['secret'])->update(['revoked_at' => now(), 'wipe' => true]);
        $this->ask($phone, 'GET', 'state')->assertStatus(401)->assertJsonPath('error.code', 'wipe');
    }

    public function test_one_busy_phone_locks_out_neither_its_neighbours_nor_the_sign_in(): void
    {
        $farm = $this->farm();
        [$busy, $other] = [$this->signIn($farm, device: 'busy'), $this->signIn($farm, device: 'other')];
        for ($i = 0; $i < 240; $i++) {
            $this->ask($busy, 'GET', 'farms')->assertOk();
        }
        $this->ask($busy, 'GET', 'farms')->assertStatus(429);
        $this->ask($other, 'GET', 'farms')->assertOk();
        $this->assertNotSame(429, $this->getJson('/api/v1/phone/people')->status());
        $this->assertSame(404, $this->get('/s/'.str_repeat('a', 40))->status());
    }

    public function test_nobody_enters_without_a_key(): void
    {
        $this->getJson('/api/v1/state')->assertStatus(401);
        $this->postJson('/api/v1/entries', ['entries' => []])->assertStatus(401);
    }
}
