<?php

namespace Tests;

use App\Farm\CurrentFarm;
use App\Farm\Ledger;
use App\Models\AccessToken;
use App\Models\Account;
use App\Models\Farm;
use App\Models\Membership;
use App\Models\User;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;
use Illuminate\Testing\TestResponse;

/** Speaks to the farm only through the API, as the web and the phones do. */
abstract class FarmTestCase extends TestCase
{
    protected const BOTH = ['platforms' => ['web', 'android', 'ios']];

    protected function setUp(): void
    {
        parent::setUp();
        Carbon::setTestNow('2027-02-01 06:00:00'); // noon in Dhaka
    }

    protected function farm(array $access = []): Farm
    {
        $account = Account::create(['owner_id' => User::create(['name' => 'মালিক'])->id, 'name' => 'খামার',
            'access' => $access + ['status' => 'active', 'ends_at' => now()->addYear()->timestamp, 'entitlements' => self::BOTH]]);

        return Farm::create(['account_id' => $account->id, 'name' => 'খামার', 'kinds' => ['broiler', 'dairy']]);
    }

    /** @return array{farm: int, secret: string, client: string, device: ?string} */
    protected function signIn(Farm $farm, string $role = 'owner', string $client = 'app', ?string $device = null, array $member = []): array
    {
        return app(CurrentFarm::class)->run($farm->id, function () use ($farm, $role, $client, $device, $member) {
            $user = $role === 'owner' ? $farm->account->owner_id : User::create(['name' => $role])->id;
            $membership = Membership::firstOrCreate(['user_id' => $user], ['role' => $role] + $member);
            $device ??= $client === 'app' ? 'phone-'.Str::random(6) : null;
            [, $secret] = AccessToken::issue($membership, $client, $device);

            return ['farm' => $farm->id, 'secret' => $secret, 'client' => $client, 'device' => $device];
        });
    }

    protected function ask(array $key, string $method, string $path, array $body = []): TestResponse
    {
        $this->flushSession();
        $call = $key['client'] === 'web'
            ? $this->withoutHeader('Authorization')->withSession(['farm_token' => $key['secret']])
            : $this->withHeader('Authorization', 'Bearer '.$key['secret']);

        return $call->json($method, "/api/v1/$path", $body);
    }

    protected function entry(string $type, array $data, ?string $day = null, ?int $at = null): array
    {
        return ['uuid' => (string) Str::uuid(), 'type' => $type, 'work_date' => $day ?? '2027-02-01', 'device_at' => $at ?? now()->timestamp, 'data' => $data];
    }

    /** Writes one entry and gives the answer. */
    protected function write(array $key, string $type, array $data, ?string $day = null, ?int $at = null): array
    {
        return $this->send($key, [$this->entry($type, $data, $day, $at)])[0];
    }

    protected function send(array $key, array $entries): array
    {
        return $this->ask($key, 'POST', 'entries', ['entries' => $entries])->assertOk()->json('answers');
    }

    protected function done(array $key, string $type, array $data, ?string $day = null): array
    {
        $answer = $this->write($key, $type, $data, $day);
        $this->assertSame('done', $answer['status'], $type.': '.json_encode($answer, JSON_UNESCAPED_UNICODE));

        return $answer;
    }

    protected function state(array $key): array
    {
        return $this->ask($key, 'GET', 'state')->assertOk()->json();
    }

    protected function shed(array $key, array $more = []): string
    {
        $this->done($key, 'unit.save', $more + ['id' => $id = (string) Str::uuid(), 'name' => 'শেড '.Str::random(4), 'type' => 'shed']);

        return $id;
    }

    protected function batch(array $key, int $birds = 1000, array $more = [], string $day = '2026-12-28'): string
    {
        $unit = $more['unit_id'] ?? $this->shed($key);
        $this->done($key, 'batch.place', $more + ['id' => $id = (string) Str::uuid(), 'unit_id' => $unit, 'name' => 'ব্যাচ', 'kind' => 'broiler', 'bought' => $birds], $day);

        return $id;
    }

    protected function cow(array $key, array $more = []): string
    {
        $this->done($key, 'animal.save', $more + ['id' => $id = (string) Str::uuid(), 'species' => 'cow', 'sex' => 'f', 'tag' => Str::random(8), 'state' => 'milking']);

        return $id;
    }

    protected function feed(array $key, int $grams, int $costP): string
    {
        $this->done($key, 'item.save', ['id' => $id = (string) Str::uuid(), 'kind' => 'feed', 'name' => 'খাদ্য']);
        $this->done($key, 'stock.buy', ['item_id' => $id, 'qty' => $grams, 'cost_p' => $costP], '2026-12-28');

        return $id;
    }

    protected function figures(array $key, string $batch): array
    {
        return collect($this->state($key)['batches'])->firstWhere('id', $batch)['figures'];
    }

    protected function books(array $key, string $what, array $ask = []): array
    {
        return $this->ask($key, 'GET', "books/$what?".http_build_query($ask))->assertOk()->json();
    }

    /** Every line has its other side, and the stored totals are what the lines add up to. */
    protected function even(array $key): void
    {
        $this->assertSame(0, array_sum(array_column($this->books($key, 'balance')['trial'], 'p')));
        $this->assertTrue($this->books($key, 'balance')['even'], json_encode($this->books($key, 'balance')));
        app(CurrentFarm::class)->run($key['farm'], fn () => $this->assertSame([], Ledger::mismatches()));
    }
}
