<?php

namespace App\Http\Controllers;

use App\Farm\CurrentFarm;
use App\Farm\License;
use App\Models\AccessToken;
use App\Models\Farm;
use App\Models\Membership;
use App\Models\Share;
use App\Models\User;
use App\Ops\Desk;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

/** The vet comes in with a link of the farmer (F081): no account, no money figures, and an end that the farmer sets or brings forward. */
class VetLinkController extends Controller
{
    public const KIND = 'vet';

    public function store(Request $request): JsonResponse
    {
        $me = app(CurrentFarm::class)->membership();
        $token = $request->attributes->get('token');
        if (! $me->can('people') || ! License::mayWrite($token->client, null)) {
            return $this->no($me->can('people') ? 'package_ended' : 'not_allowed', 403);
        }
        $d = $request->validate(['id' => 'required|uuid', 'name' => 'required|string|max:120', 'days' => 'required|integer|between:1,90']);
        if (Share::withoutGlobalScope('farm')->find($d['id'])) {
            return $this->no('id_taken', 422);
        }
        $secret = Str::random(40);
        DB::transaction(function () use ($d, $me, $secret, $token) {
            $ends = now()->addDays($d['days']);
            $vet = Membership::create(['user_id' => User::create(['name' => $d['name'], 'locale' => app()->getLocale()])->id, 'role' => 'vet', 'ends_at' => $ends]);
            Share::create(['id' => $d['id'], 'user_id' => $me->user_id, 'kind' => self::KIND, 'about_id' => $d['id'], 'token_hash' => hash('sha256', $secret), 'expires_at' => $ends, 'data' => ['member' => $vet->id, 'name' => $d['name']]]);
            Desk::note('vet.link', ['id' => $d['id'], 'name' => $d['name'], 'days' => $d['days']], $token->client, $token->device);
        });

        return response()->json(['id' => $d['id'], 'url' => url("d/$secret")]);
    }

    /** Ends the link and everything that was opened with it, at once. */
    public static function close(Share $share): void
    {
        $share->update(['revoked_at' => now()]);
        Membership::whereKey($share->data['member'])->update(['ends_at' => now()]);
        AccessToken::where('farm_id', $share->farm_id)->where('membership_id', $share->data['member'])->whereNull('revoked_at')->update(['revoked_at' => now()]);
    }

    /** A page with one button, because a chat app that looks at the link beforehand must not come in with it. */
    public function page(string $secret): Response
    {
        $share = $this->find($secret);

        return response()->view($share ? 'vet-door' : 'share-ended', $share ? ['farm' => Farm::findOrFail($share->farm_id)->name, 'name' => $share->data['name'], 'secret' => $secret, 'until' => $share->expires_at] : [], $share ? 200 : 404)
            ->withHeaders(['Cache-Control' => 'no-store, private', 'X-Robots-Tag' => 'noindex, nofollow']);
    }

    public function enter(Request $request, string $secret): RedirectResponse
    {
        $share = $this->find($secret);
        if (! $share) {
            return redirect("d/$secret");
        }
        $key = app(CurrentFarm::class)->run($share->farm_id, fn () => AccessToken::issue(Membership::findOrFail($share->data['member']), 'web')[1]);
        $request->session()->invalidate();
        $request->session()->put(['farm_token' => $key, 'guest' => true]);

        return redirect('/');
    }

    private function find(string $secret): ?Share
    {
        return Share::withoutGlobalScope('farm')->where('kind', self::KIND)->where('token_hash', hash('sha256', $secret))->whereNull('revoked_at')->where('expires_at', '>', now())->first();
    }

    private function no(string $code, int $status): JsonResponse
    {
        return response()->json(['error' => ['code' => $code, 'message' => __("refused.$code")]], $status);
    }
}
