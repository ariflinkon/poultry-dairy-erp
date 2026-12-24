<?php

namespace Tests\Feature;

use App\Hub\Hub;
use App\Models\Account;
use App\Models\Farm;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Tests\FarmTestCase;

class HubTest extends FarmTestCase
{
    use RefreshDatabase;

    private const ACCESS = ['license' => 'LIC-1', 'plan' => 'both-s', 'trial' => true, 'status' => 'active', 'ends_at' => 1900000000, 'grace_until' => null, 'entitlements' => self::BOTH];

    protected function setUp(): void
    {
        parent::setUp();
        config(['hub.secret' => str_repeat('s', 40)]);
        Http::preventStrayRequests();
    }

    private function fromHub(string $path, array $data, ?string $signature = null)
    {
        $body = json_encode($data);
        $time = (string) time();

        return $this->call('POST', "/site/$path", [], [], [], ['CONTENT_TYPE' => 'application/json', 'HTTP_ACCEPT' => 'application/json',
            'HTTP_X_GX_TIMESTAMP' => $time, 'HTTP_X_GX_SIGNATURE' => $signature ?? Hub::signature('site-to-tool', "/site/$path", $time, $body)], $body);
    }

    private function person(int $id = 12): array
    {
        return ['user' => ['id' => $id, 'name' => 'আজল', 'locale' => 'bn'], 'access' => self::ACCESS, 'locale' => 'bn'];
    }

    private function makeFarm(): void
    {
        $this->fromHub('setup/save', $this->person() + ['answers' => ['company' => 'রহমান খামার', 'kinds' => ['broiler', 'dairy']]])->assertOk();
    }

    public function test_the_first_setup_makes_one_farm_even_when_sent_twice(): void
    {
        $this->fromHub('setup', $this->person())->assertOk()->assertJsonPath('ready', false)->assertJsonCount(13, 'fields.0.options');
        $this->fromHub('setup/save', $this->person() + ['answers' => ['company' => 'x', 'kinds' => ['dragon']]])->assertStatus(422)->assertJsonStructure(['errors' => ['answers.kinds.0']]);
        $this->makeFarm();
        $this->makeFarm();
        $this->assertSame(1, Farm::count());
        $this->fromHub('setup', $this->person())->assertJsonPath('ready', true);
    }

    public function test_unsigned_calls_are_refused(): void
    {
        $this->fromHub('setup', $this->person(), str_repeat('0', 64))->assertStatus(401);
        // A signature for the other direction does not work here.
        $body = json_encode($this->person());
        $this->fromHub('setup', $this->person(), Hub::signature('tool-to-site', '/site/setup', (string) time(), $body))->assertStatus(401);
    }

    public function test_sign_in_on_the_web_and_out_again(): void
    {
        $this->makeFarm();
        $away = $this->get('/login')->assertRedirect()->headers->get('Location');
        parse_str(parse_url($away, PHP_URL_QUERY), $query);
        $this->assertMatchesRegularExpression('/^[A-Za-z0-9]{32,64}$/', $query['state']);
        Http::fake(['*/session' => Http::response(['ok' => true] + $this->person())]);

        $this->get('/sso?code=abc&state=wrong')->assertRedirect('/login');
        $away = $this->get('/login')->headers->get('Location');
        parse_str(parse_url($away, PHP_URL_QUERY), $query);
        $this->get('/sso?code=abc&state='.$query['state'])->assertRedirect('/');
        $this->getJson('/api/v1/state')->assertOk()->assertJsonPath('farm.name', 'রহমান খামার')->assertJsonPath('me.role', 'owner');

        $this->fromHub('sign-out', ['user' => 12])->assertOk();
        $this->getJson('/api/v1/state')->assertStatus(401);
        $this->assertStringContainsString('/close?time=', $this->post('/logout')->headers->get('Location'));
    }

    public function test_the_phone_gets_its_key_once_and_only_with_its_secret(): void
    {
        $this->makeFarm();
        Http::fake(['*/session' => Http::response(['ok' => true] + $this->person())]);
        $code = function (string $secret) {
            parse_str(parse_url($this->get('/login?app='.hash('sha256', $secret))->headers->get('Location'), PHP_URL_QUERY), $query);
            parse_str(parse_url($this->get('/sso?code=abc&state='.$query['state'])->headers->get('Location'), PHP_URL_QUERY), $back);

            return $back['code'];
        };
        $secret = str_repeat('k', 40);
        $body = ['code' => $code($secret), 'secret' => str_repeat('x', 40), 'device' => 'phone-123'];
        $this->postJson('/api/v1/app-key', $body)->assertStatus(422);
        $this->postJson('/api/v1/app-key', ['secret' => $secret] + $body)->assertStatus(422); // the wrong try used it up
        $body = ['code' => $code($secret), 'secret' => $secret, 'device' => 'phone-123'];
        $key = $this->postJson('/api/v1/app-key', $body)->assertOk()->json('key');
        $this->withHeader('Authorization', "Bearer $key")->getJson('/api/v1/state')->assertOk();
    }

    public function test_a_changed_licence_is_asked_for_and_silence_keeps_the_last_answer(): void
    {
        $this->makeFarm();
        $phone = $this->signIn(Farm::first());
        $this->fromHub('access-changed', ['user' => 12])->assertOk();
        Http::fake(['*/access' => Http::sequence()->push([], 500)->push(['ok' => true, 'access' => ['status' => 'suspended'] + self::ACCESS])]);
        $this->state($phone);
        $this->assertSame('active', Account::first()->access['status']);
        $this->travel(2)->minutes();
        $this->state($phone);
        $this->assertSame('package_ended', $this->write($phone, 'farm.save', ['name' => 'x'])['code']);
    }
}
