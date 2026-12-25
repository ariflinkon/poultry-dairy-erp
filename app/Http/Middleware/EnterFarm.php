<?php

namespace App\Http\Middleware;

use App\Farm\CurrentFarm;
use App\Farm\License;
use App\Farm\Sample;
use App\Hub\Hub;
use App\Hub\Phones;
use App\Models\AccessToken;
use App\Models\Farm;
use App\Models\Membership;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/** Finds the farm from the key alone. A farm id in the request is never looked at. */
class EnterFarm
{
    public function __construct(private readonly CurrentFarm $farm) {}

    public function handle(Request $request, Closure $next): Response
    {
        $bearer = $request->bearerToken();
        $secret = $bearer ?? ($request->hasSession() ? $request->session()->get('farm_token') : null);
        $token = $secret ? AccessToken::find($secret) : null;
        // The web keeps its key in the session and a phone sends it in the header. One does not pass for the other.
        if (! $token || $token->client !== ($bearer === null ? 'web' : 'app')) {
            return $this->no('sign_in', 401);
        }
        if ($token->wipe) {
            return $this->no('wipe', 401);
        }
        $member = $this->farm->run($token->farm_id, fn () => Membership::with('user')->find($token->membership_id));
        if ($token->revoked_at || ! $member || $member->ends_at?->isPast()) {
            return $this->no('sign_in', 401);
        }
        $this->farm->enter($member);
        $farm = Farm::findOrFail($member->farm_id);
        Hub::freshen($farm->account);
        app()->setLocale($member->user->locale);
        // A vet with a link comes in by the browser, also when the farm itself bought only the phone app.
        $guest = $member->role === 'vet' && $member->ends_at !== null;
        if (! $guest && ! License::covers($token->client)) {
            // No price and no link to buy: the stores do not allow it inside the app.
            return $this->no($token->client === 'app' ? 'app_not_in_package' : 'web_not_in_package', 403);
        }
        if ($token->client === 'app' && Phones::tooOld($request)) {
            return $this->no('update_needed', 426);
        }
        if ($farm->sample === Sample::SHOWN && ! $request->isMethod('GET')) {
            return $this->no('sample', 403);
        }
        $request->attributes->set('token', $token);
        if (! $token->used_at || $token->used_at->lt(now()->subMinutes(5))) {
            $app = $token->client === 'app' ? Phones::told($request) : null;
            $token->update(['used_at' => now()] + ($app === null || $app['build'] === null ? [] : ['platform' => $app['platform'], 'app_version' => $app['version']]));
        }

        return $next($request);
    }

    public function terminate(): void
    {
        $this->farm->leave();
    }

    private function no(string $code, int $status): Response
    {
        return response()->json(['error' => ['code' => $code, 'message' => __("refused.$code")]], $status);
    }
}
