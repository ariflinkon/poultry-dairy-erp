<?php

namespace App\Http\Controllers;

use App\Calc\Calc;
use App\Farm\CurrentFarm;
use App\Farm\HerdBook;
use App\Farm\Holds;
use App\Farm\License;
use App\Farm\Photo;
use App\Models\Animal;
use App\Models\Farm;
use App\Models\File;
use App\Models\Share;
use App\Ops\Desk;
use App\Ops\Refused;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Str;

/** The card of an animal for sale (F063), for people without an account. It shows what the farmer put on it and nothing else. */
class SharesController extends Controller
{
    /** The address is told once. The farm keeps only its hash, so a copy of the database opens no page. */
    public function store(Request $request): JsonResponse
    {
        $me = app(CurrentFarm::class)->membership();
        $token = $request->attributes->get('token');
        if (! $me->can('sell') || ! License::mayWrite($token->client, null)) {
            return $this->no($me->can('sell') ? 'package_ended' : 'not_allowed', 403);
        }
        $d = $request->validate([
            'id' => 'required|uuid', 'animal_id' => 'required|uuid', 'price_p' => 'nullable|integer|min:0', 'weight_g' => 'nullable|integer|between:200,2000000', 'guess' => 'boolean',
            'place' => 'nullable|string|max:160', 'phone' => 'nullable|string|max:20', 'note' => 'nullable|string|max:300', 'days' => 'required|integer|between:1,60',
            'photos' => 'array|max:4', 'photos.*' => 'uuid',
        ]);
        $animal = Animal::whereNotIn('state', HerdBook::GONE)->find($d['animal_id']);
        $photos = File::where('removed', false)->where('kind', 'photo')->where('animal_id', $d['animal_id'])->whereIn('id', $d['photos'] ?? [])->pluck('id');
        if (! $animal || $photos->count() !== count($d['photos'] ?? [])) {
            return $this->no('not_found', 422);
        }
        try {
            Holds::check('meat', Calc::dhakaDate(now()->timestamp), 'animal_id', $animal->id, null);
        } catch (Refused $e) {
            return response()->json(['error' => ['code' => $e->reason, 'message' => $e->getMessage()]], 422);
        }
        // One animal has one card at a time.
        Share::where('about_id', $animal->id)->whereNull('revoked_at')->update(['revoked_at' => now()]);
        $secret = Str::random(40);
        Share::create(['id' => $d['id'], 'user_id' => $me->user_id, 'kind' => 'animal_sale', 'about_id' => $animal->id, 'token_hash' => hash('sha256', $secret), 'expires_at' => now()->addDays($d['days']),
            'data' => array_diff_key($d, ['id' => 1, 'animal_id' => 1, 'days' => 1, 'photos' => 1]) + ['photos' => $photos->all(), 'farm' => Farm::findOrFail($me->farm_id)->name]
                + $animal->only('name', 'tag', 'species', 'sex', 'breed', 'born_on')]);
        Desk::note('share.add', ['id' => $d['id'], 'animal_id' => $animal->id], $token->client, $token->device);

        return response()->json(['id' => $d['id'], 'url' => url("s/$secret")]);
    }

    public function end(Request $request): JsonResponse
    {
        $me = app(CurrentFarm::class)->membership();
        $share = Share::find($request->validate(['id' => 'required|uuid'])['id']);
        $ability = match ($share?->kind) {
            VetLinkController::KIND => 'people', SensorsController::KIND => 'farm.manage', default => 'sell'
        };
        if (! $me->can($ability) || ! $share) {
            return $this->no($share ? 'not_allowed' : 'not_found', $share ? 403 : 404);
        }
        $token = $request->attributes->get('token');
        if ($share->kind === VetLinkController::KIND) {
            VetLinkController::close($share);
            Desk::note('vet.end', ['id' => $share->id, 'name' => $share->data['name']], $token->client, $token->device);

            return response()->json(['ok' => true]);
        }
        $share->update(['revoked_at' => now()]);
        Desk::note($share->kind === SensorsController::KIND ? 'sensor.end' : 'share.end', ['id' => $share->id] + ($share->kind === SensorsController::KIND ? ['name' => $share->data['name']] : ['animal_id' => $share->about_id]), $token->client, $token->device);

        return response()->json(['ok' => true]);
    }

    public function page(string $secret): Response
    {
        $share = $this->find($secret);

        return response()->view($share ? 'sale-card' : 'share-ended', $share ? ['c' => $share->data, 'secret' => $secret, 'until' => $share->expires_at] : [], $share ? 200 : 404)
            ->withHeaders(['Cache-Control' => 'no-store, private', 'X-Robots-Tag' => 'noindex, nofollow']);
    }

    public function photo(string $secret, int $at): Response
    {
        $share = $this->find($secret);
        $id = $share?->data['photos'][$at] ?? null;
        abort_unless($id && File::withoutGlobalScope('farm')->where('farm_id', $share->farm_id)->where('removed', false)->whereKey($id)->exists(), 404);
        $body = Photo::jpeg($share->farm_id, $id, 1280);
        abort_unless($body !== null, 404);

        return response($body, 200, ['Content-Type' => 'image/jpeg', 'Cache-Control' => 'private, max-age=600', 'X-Robots-Tag' => 'noindex']);
    }

    private function find(string $secret): ?Share
    {
        return Share::withoutGlobalScope('farm')->where('kind', 'animal_sale')->where('token_hash', hash('sha256', $secret))->whereNull('revoked_at')->where('expires_at', '>', now())->first();
    }

    private function no(string $code, int $status): JsonResponse
    {
        return response()->json(['error' => ['code' => $code, 'message' => __("refused.$code")]], $status);
    }
}
