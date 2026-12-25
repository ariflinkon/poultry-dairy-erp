<?php

namespace App\Http\Controllers;

use App\Models\AccessToken;
use App\Models\Membership;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

/** The one page of the web app. What it shows comes from the same API as on the phone. */
class WebAppController extends Controller
{
    public function __invoke(Request $request): Response|RedirectResponse
    {
        $secret = $request->session()->get('farm_token');
        $token = $secret ? AccessToken::find($secret) : null;
        $ended = ! $token || $token->revoked_at || Membership::withoutGlobalScope('farm')->find($token->membership_id)?->ends_at?->isPast();
        if ($ended && $request->session()->pull('guest')) {
            $request->session()->forget('farm_token');

            // A vet has no account to sign in with; the farmer gives a new link.
            return response()->view('share-ended', status: 404)->header('Cache-Control', 'no-store, private');
        }
        // The sample is made anew every night, and its keys go with it.
        if ($ended && $request->session()->pull('sample')) {
            $request->session()->forget('farm_token');

            return redirect('/demo');
        }
        if ($ended) {
            // An old key would send the person around in a circle between here and the sign-in.
            $request->session()->forget(['farm_token', 'hub_id']);
            // The invitation of a farmer to a dealer works once, so it is still there after the sign-in.
            if (preg_match('~^join/[A-Za-z0-9]{40}$~', $request->path())) {
                $request->session()->put('after', '/'.$request->path());
            }

            return redirect('/login');
        }

        return response()->view('app')->header('Cache-Control', 'no-store, private');
    }
}
