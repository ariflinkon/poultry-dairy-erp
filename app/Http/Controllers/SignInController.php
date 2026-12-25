<?php

namespace App\Http\Controllers;

use App\Hub\Hub;
use App\Hub\Phones;
use App\Models\AccessToken;
use App\Models\Account;
use App\Models\Farm;
use App\Models\Membership;
use App\Models\User;
use App\Ops\Refused;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Str;
use Throwable;

/** Owners sign in at geckox.net. There is no password here. */
class SignInController extends Controller
{
    public function login(Request $request): RedirectResponse
    {
        abort_unless(Hub::ready(), 503, __('setup.hub_off'));
        // The phone app sends the hash of a secret that only it knows, so that nobody else can use the code it gets back.
        $app = $request->validate(['app' => ['nullable', 'regex:/^[a-f0-9]{64}$/']])['app'] ?? null;
        $signedIn = $request->session()->get('hub_id');
        if ($app === null && $signedIn !== null && (! $request->filled('as') || (int) $request->query('as') === $signedIn)) {
            return redirect('/');
        }
        $after = $request->session()->get('after');
        $request->session()->invalidate();
        $request->session()->put(['sso_state' => $state = Str::random(40), 'sso_app' => $app] + ($after ? ['after' => $after] : []));

        return redirect()->away(Hub::openUrl($state));
    }

    public function back(Request $request): RedirectResponse
    {
        $state = $request->session()->pull('sso_state');
        $app = $request->session()->pull('sso_app');
        if (! is_string($state) || ! hash_equals($state, (string) $request->query('state'))) {
            return redirect('/login');
        }
        try {
            $answer = Hub::call('session', ['code' => (string) $request->query('code')]);
        } catch (Throwable) {
            abort(503, __('setup.hub_silent'));
        }
        $user = Hub::person($answer['user']);
        if ($account = Account::where('owner_id', $user->id)->first()) {
            Hub::keepAccess($account, $answer['access'] ?? null);
        }
        $member = $this->member($user);
        if (! $member) {
            return redirect()->away(Hub::startUrl());
        }
        if ($app !== null) {
            Cache::put('app-code:'.hash('sha256', $code = Str::random(48)), ['member' => $member->id, 'hash' => $app], 60);

            return redirect()->away(config('hub.app_link').'?code='.$code);
        }
        $request->session()->regenerate();
        $request->session()->put(['hub_id' => $user->hub_id, 'farm_token' => AccessToken::issue($member, 'web')[1]]);

        return redirect($request->session()->pull('after', '/'));
    }

    /** The phone app trades the code of the browser for its own key. The code works once. */
    public function appKey(Request $request): JsonResponse
    {
        $data = $request->validate(['code' => 'required|string|size:48', 'secret' => 'required|string|between:32,128', 'device' => 'required|string|between:8,64', 'device_name' => 'nullable|string|max:80']);
        $found = Cache::pull('app-code:'.hash('sha256', $data['code']));
        $member = $found && hash_equals($found['hash'], hash('sha256', $data['secret'])) ? Membership::withoutGlobalScope('farm')->find($found['member']) : null;
        if (! $member) {
            return response()->json(['error' => ['code' => 'sign_in', 'message' => __('refused.sign_in')]], 422);
        }

        try {
            Phones::enter(Farm::findOrFail($member->farm_id)->account, $data['device'], $data['device_name'] ?? null, $request);
        } catch (Refused $e) {
            return response()->json(['error' => ['code' => $e->reason, 'message' => $e->getMessage()]], 403);
        }
        [$token, $secret] = AccessToken::issue($member, 'app', $data['device']);
        $token->update(['device_name' => $data['device_name'] ?? null]);

        return response()->json(['key' => $secret]);
    }

    public function logout(Request $request): RedirectResponse
    {
        if ($secret = $request->session()->get('farm_token')) {
            AccessToken::find($secret)?->update(['revoked_at' => now()]);
        }
        $user = User::where('hub_id', $request->session()->get('hub_id'))->whereNotNull('hub_id')->first();
        $request->session()->invalidate();

        return redirect()->away($user && Hub::ready() ? Hub::closeUrl($user) : config('hub.url'));
    }

    private function member(User $user): ?Membership
    {
        return Membership::withoutGlobalScope('farm')->where('user_id', $user->id)
            ->where(fn ($q) => $q->whereNull('ends_at')->orWhere('ends_at', '>', now()))
            ->orderByRaw("(SELECT sample FROM farms WHERE farms.id = memberships.farm_id) IS NOT NULL, role = 'owner' DESC")->orderBy('id')->first();
    }
}
