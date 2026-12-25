<?php

namespace App\Http\Controllers;

use App\Farm\CurrentFarm;
use App\Farm\Erase;
use App\Farm\License;
use App\Farm\Sample;
use App\Models\AccessToken;
use App\Models\Farm;
use App\Models\Membership;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

/** Looking around in an invented farm (F142): without an account in the one for everybody, or in one of your own that you may also write in. */
class SampleController extends Controller
{
    /** Who is signed in keeps that and finds it again by signing in: the session at geckox.net goes on. */
    public function enter(Request $request): RedirectResponse
    {
        $key = $this->keyOf('web');
        abort_unless($key !== null, 404);
        $request->session()->invalidate();
        $request->session()->put(['farm_token' => $key, 'sample' => true]);

        return redirect('/');
    }

    /** The same for the phone app. */
    public function key(): JsonResponse
    {
        $key = $this->keyOf('app');

        return $key === null ? $this->no('not_found', 404) : response()->json(['key' => $key]);
    }

    private function keyOf(string $client): ?string
    {
        $member = Membership::withoutGlobalScope('farm')->where('role', 'owner')->whereIn('farm_id', Farm::where('sample', Sample::SHOWN)->select('id'))->latest('id')->first();

        return $member ? AccessToken::issue($member, $client)[1] : null;
    }

    public function make(Request $request): JsonResponse
    {
        $mine = app(CurrentFarm::class)->membership();
        if ($mine->role !== 'owner') {
            return $this->no('not_allowed', 403);
        }
        if (! License::mayWrite($request->attributes->get('token')->client, null)) {
            return $this->no('package_ended', 403);
        }
        $account = Farm::findOrFail($mine->farm_id)->account;
        // Two presses make one farm.
        $farm = Cache::lock("sample:$account->id", 20)->block(10, fn () => Farm::where('account_id', $account->id)->where('sample', Sample::OWN)->first() ?? Sample::give($account, User::findOrFail($mine->user_id)));
        if (! $farm) {
            return $this->no('sample_soon', 503);
        }

        return response()->json(['person' => Membership::withoutGlobalScope('farm')->where('farm_id', $farm->id)->where('user_id', $mine->user_id)->firstOrFail()->id]);
    }

    /** Away with it, and back to the farm that is real. */
    public function end(Request $request): JsonResponse
    {
        $mine = app(CurrentFarm::class)->membership();
        $farm = Farm::findOrFail($mine->farm_id);
        if ($mine->role !== 'owner' || $farm->sample !== Sample::OWN) {
            return $this->no('not_allowed', 403);
        }
        $home = Membership::withoutGlobalScope('farm')->where('user_id', $mine->user_id)->whereIn('farm_id', Farm::where('account_id', $farm->account_id)->whereNull('sample')->select('id'))->orderBy('id')->firstOrFail();
        $old = $request->attributes->get('token');
        [$new, $secret] = AccessToken::issue($home, $old->client, $old->device);
        $new->update(['device_name' => $old->device_name]);
        Erase::farm($farm);
        if ($old->client === 'web') {
            $request->session()->put('farm_token', $secret);

            return response()->json(['ok' => true]);
        }

        return response()->json(['key' => $secret]);
    }

    private function no(string $code, int $status): JsonResponse
    {
        return response()->json(['error' => ['code' => $code, 'message' => __("refused.$code")]], $status);
    }
}
