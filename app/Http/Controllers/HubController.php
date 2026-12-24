<?php

namespace App\Http\Controllers;

use App\Farm\CurrentFarm;
use App\Farm\Dealers;
use App\Hub\Hub;
use App\Models\AccessToken;
use App\Models\Account;
use App\Models\Farm;
use App\Models\Membership;
use App\Models\User;
use App\Ops\FarmOps;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

/** What geckox.net asks of this app (docs/online-tools.md there). Every call is signed. */
class HubController extends Controller
{
    /** Has this customer a farm? If not, the page over there asks for the two things the first day needs. */
    public function setup(Request $request): JsonResponse
    {
        app()->setLocale($request->json('locale') === 'en' ? 'en' : 'bn');
        $user = Hub::person($request->json('user'));
        $account = Account::where('owner_id', $user->id)->first();
        if ($account) {
            Hub::keepAccess($account, $request->json('access'));

            return response()->json(['ready' => true]);
        }
        $member = Membership::withoutGlobalScope('farm')->where('user_id', $user->id)->exists();
        if ($member && $request->json('access') === null) {
            return response()->json(['ready' => true]);
        }

        return response()->json(['ready' => false, 'member' => $member, 'fields' => [[
            'name' => 'kinds', 'type' => 'choices', 'label' => __('setup.kinds'), 'hint' => __('setup.kinds_hint'),
            'options' => array_map(fn ($k) => ['value' => $k, 'label' => __("setup.kind.$k")], self::kinds($request)),
        ]]]);
    }

    public function saveSetup(Request $request): JsonResponse
    {
        app()->setLocale($request->json('locale') === 'en' ? 'en' : 'bn');
        $check = Validator::make($request->json()->all(), [
            'answers.company' => 'required|string|max:160', 'answers.kinds' => 'required|array|min:1', 'answers.kinds.*' => 'in:'.implode(',', self::kinds($request)),
        ], attributes: ['answers.kinds' => __('setup.kinds'), 'answers.company' => __('setup.name')]);
        if ($check->fails()) {
            return response()->json(['errors' => $check->errors()], 422);
        }
        $user = Hub::person($request->json('user'));
        DB::transaction(function () use ($user, $request) {
            User::whereKey($user->id)->lockForUpdate()->first(); // sent twice at once makes one farm
            if (Account::where('owner_id', $user->id)->exists()) {
                return;
            }
            $account = Account::create(['owner_id' => $user->id, 'name' => $request->json('answers.company')]);
            Hub::keepAccess($account, $request->json('access'));
            $farm = Farm::create(['account_id' => $account->id, 'name' => $account->name, 'kinds' => in_array(Dealers::KIND, $request->json('answers.kinds'), true) ? [Dealers::KIND] : array_values(array_unique($request->json('answers.kinds')))]);
            app(CurrentFarm::class)->run($farm->id, fn () => Membership::create(['user_id' => $user->id, 'role' => 'owner']));
        });

        return response()->json(['ok' => true]);
    }

    /** A package for dealers and companies offers their panel first. */
    private static function kinds(Request $request): array
    {
        return [...(($request->json('access')['entitlements']['dealer_panel'] ?? false) ? [Dealers::KIND] : []), ...FarmOps::KINDS];
    }

    public function accessChanged(Request $request): JsonResponse
    {
        $owner = User::where('hub_id', (int) $request->json('user'))->value('id');
        Account::where('owner_id', $owner)->update(['access_stale' => true]);

        return response()->json(['ok' => true]);
    }

    /** "Sign out other devices" over there ends the browsers here. Phones have their own list, with their own button. */
    public function signOut(Request $request): JsonResponse
    {
        $members = Membership::withoutGlobalScope('farm')->where('user_id', User::where('hub_id', (int) $request->json('user'))->value('id'))->pluck('id');
        AccessToken::whereIn('membership_id', $members)->where('client', 'web')->whereNull('revoked_at')->update(['revoked_at' => now()]);

        return response()->json(['ok' => true]);
    }
}
