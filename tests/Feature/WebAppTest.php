<?php

namespace Tests\Feature;

use App\Models\AccessToken;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\FarmTestCase;

class WebAppTest extends FarmTestCase
{
    use RefreshDatabase;

    public function test_without_a_key_every_page_leads_to_the_sign_in(): void
    {
        foreach (['/', '/book', '/batch/any'] as $page) {
            $this->get($page)->assertRedirect('/login');
        }
        // An address of the API or of the hub never answers with the page.
        $this->getJson('/api/v1/nothing')->assertNotFound();
        $this->get('/site/nothing')->assertNotFound();
    }

    public function test_f006_the_page_runs_only_its_own_files_and_does_not_hold_the_key(): void
    {
        $secret = $this->signIn($this->farm(), client: 'web')['secret'];
        $page = $this->withSession(['farm_token' => $secret])->get('/farm')->assertOk()->assertDontSee($secret)->assertHeader('X-Frame-Options', 'DENY');
        $rules = $page->headers->get('Content-Security-Policy');
        $this->assertStringContainsString("default-src 'self'", $rules);
        $this->assertStringNotContainsString('unsafe', $rules);
        $this->assertStringContainsString('no-store', $page->headers->get('Cache-Control'));

        AccessToken::find($secret)->update(['revoked_at' => now()]);
        $this->withSession(['farm_token' => $secret])->get('/farm')->assertRedirect('/login')->assertSessionMissing('farm_token');
    }

    public function test_the_door_of_developers_is_closed_outside_their_computers(): void
    {
        $this->get('/dev/enter?key='.$this->signIn($this->farm(), client: 'web')['secret'])->assertRedirect('/login');
        $this->assertNull(session('farm_token'));
    }
}
