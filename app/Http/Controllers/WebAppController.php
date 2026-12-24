<?php

namespace App\Http\Controllers;

use App\Models\AccessToken;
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
        if (! $token || $token->revoked_at) {
            // An old key would send the person around in a circle between here and the sign-in.
            $request->session()->forget(['farm_token', 'hub_id']);

            return redirect('/login');
        }

        return response()->view('app')->header('Cache-Control', 'no-store, private');
    }
}
