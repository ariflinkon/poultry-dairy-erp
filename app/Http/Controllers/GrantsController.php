<?php

namespace App\Http\Controllers;

use App\Farm\CurrentFarm;
use App\Farm\Dealers;
use App\Farm\License;
use App\Models\Grant;
use App\Models\Party;
use App\Ops\Desk;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

/** The farmer chooses what a dealer or a company may see, changes it and ends it (F123). */
class GrantsController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $me = app(CurrentFarm::class)->membership();
        if (! $me->can('people') || Dealers::isDesk()) {
            return $this->no('not_allowed', 403);
        }
        $d = $request->validate(['id' => 'required|uuid', 'party_id' => 'required|uuid', 'sees' => 'required|array|min:1', 'sees.*' => ['distinct', Rule::in(Dealers::PARTS)], 'until' => 'nullable|date_format:Y-m-d']);
        $token = $request->attributes->get('token');
        $old = Grant::find($d['id']);
        // To show less always works. To invite somebody or to show more is writing.
        $less = $old && array_diff($d['sees'], $old->sees) === [];
        if (! $less && ! License::mayWrite($token->client, null)) {
            return $this->no('package_ended', 403);
        }
        if ($old?->revoked_at !== null || ! Party::find($d['party_id'])) {
            return $this->no('not_found', 404);
        }
        $row = ['sees' => array_values($d['sees']), 'until' => $d['until'] ?? null];
        Desk::note('grant.save', $d, $token->client, $token->device);
        if ($old) {
            $old->update($row);

            return response()->json(['id' => $old->id]);
        }
        $secret = Str::random(40);
        Grant::create($row + ['id' => $d['id'], 'party_id' => $d['party_id'], 'token_hash' => hash('sha256', $secret), 'expires_at' => now()->addDays(7)]);

        return response()->json(['id' => $d['id'], 'url' => url("join/$secret")]);
    }

    /** By the farmer, or by the desk that no longer wants to look. */
    public function end(Request $request): JsonResponse
    {
        $me = app(CurrentFarm::class)->membership();
        $grant = Grant::withoutGlobalScope('farm')->where(fn ($q) => $q->where('farm_id', $me->farm_id)->orWhere('desk_id', $me->farm_id))->whereNull('revoked_at')->find($request->validate(['id' => 'required|uuid'])['id']);
        if (! $me->can('people') || ! $grant) {
            return $this->no($grant ? 'not_allowed' : 'not_found', $grant ? 403 : 404);
        }
        app(CurrentFarm::class)->run($grant->farm_id, fn () => $grant->update(['revoked_at' => now()]));
        $token = $request->attributes->get('token');
        Desk::note('grant.end', ['id' => $grant->id, 'party_id' => $grant->farm_id === $me->farm_id ? $grant->party_id : null], $token->client, $token->device);

        return response()->json(['ok' => true]);
    }

    /** The dealer opens the invitation. It works once. */
    public function take(Request $request): JsonResponse
    {
        $me = app(CurrentFarm::class)->membership();
        $token = $request->attributes->get('token');
        if (! $me->can('people') || ! Dealers::isDesk()) {
            return $this->no('no_desk', 403);
        }
        if (! License::mayWrite($token->client, null)) {
            return $this->no('package_ended', 403);
        }
        $secret = basename(trim($request->validate(['code' => 'required|string|max:300'])['code']));

        return DB::transaction(function () use ($secret, $me, $token) {
            $grant = Grant::withoutGlobalScope('farm')->where('token_hash', hash('sha256', $secret))->whereNull('revoked_at')->whereNull('taken_at')->where('expires_at', '>', now())->lockForUpdate()->first();
            if (! $grant || $grant->farm_id === $me->farm_id) {
                return $this->no('grant_used', 422);
            }
            $most = License::access()['entitlements']['max_contract_farms'] ?? null;
            if ($most !== null && Dealers::grants()->count() >= $most) {
                return $this->no('grants_full', 422, ['most' => $most]);
            }
            // The row is and stays the farmer's.
            app(CurrentFarm::class)->run($grant->farm_id, fn () => $grant->update(['desk_id' => $me->farm_id, 'taken_at' => now()]));
            Desk::note('grant.take', ['id' => $grant->id], $token->client, $token->device);

            return response()->json(['id' => $grant->id]);
        });
    }

    private function no(string $code, int $status, array $more = []): JsonResponse
    {
        return response()->json(['error' => ['code' => $code, 'message' => __("refused.$code", $more)]], $status);
    }
}
