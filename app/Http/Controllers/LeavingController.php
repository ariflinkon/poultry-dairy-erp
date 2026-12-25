<?php

namespace App\Http\Controllers;

use App\Farm\CurrentFarm;
use App\Farm\Erase;
use App\Models\AppSetting;
use App\Models\Farm;
use App\Ops\Desk;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\View\View;

/** The owner takes everything away, in the app and on the web, and the two pages the stores ask for. */
class LeavingController extends Controller
{
    /** Works without a package too: nobody has to pay to be forgotten. */
    public function ask(Request $request): JsonResponse
    {
        $mine = app(CurrentFarm::class)->membership();
        $farm = Farm::findOrFail($mine->farm_id);
        if ($mine->role !== 'owner' || $farm->sample !== null) {
            return response()->json(['error' => ['code' => 'not_allowed', 'message' => __('refused.not_allowed')]], 403);
        }
        $on = $request->validate(['on' => 'required|boolean'])['on'];
        // Asked twice, the first day stands.
        $at = $on ? ($farm->account->erase_at ?? now()->addDays(Erase::DAYS)) : null;
        $farm->account->update(['erase_at' => $at]);
        Desk::note($on ? 'account.leave' : 'account.stay', [], $request->attributes->get('token')->client);

        return response()->json(['at' => $at?->timestamp]);
    }

    public function page(Request $request): View
    {
        app()->setLocale($request->query('lang') === 'en' ? 'en' : 'bn');

        return view('policy', ['what' => $request->path() === 'privacy' ? 'privacy' : 'leave', 'help' => AppSetting::read('general')['support_whatsapp'] ?? null, 'operator' => config('hub.operator')]);
    }
}
