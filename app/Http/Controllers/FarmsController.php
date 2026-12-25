<?php

namespace App\Http\Controllers;

use App\Calc\Calc;
use App\Farm\Books;
use App\Farm\CurrentFarm;
use App\Farm\DayBook;
use App\Farm\Dealers;
use App\Farm\License;
use App\Hub\Phones;
use App\Models\AccessToken;
use App\Models\Batch;
use App\Models\Farm;
use App\Models\LedgerBalance;
use App\Models\Membership;
use App\Ops\Desk;
use App\Ops\FarmOps;
use App\Ops\Refused;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

/** The farms of one person: each with its own books, compared side by side. */
class FarmsController extends Controller
{
    public function list(): JsonResponse
    {
        $here = app(CurrentFarm::class)->id();
        $today = Calc::dhakaDate(now()->timestamp);

        return response()->json(['farms' => $this->memberships()->map(fn (Membership $m) => ['person' => $m->id, 'name' => ($farm = Farm::findOrFail($m->farm_id))->name, 'sample' => $farm->sample !== null, 'role' => $m->role, 'here' => $m->farm_id === $here]
            + app(CurrentFarm::class)->run($m->farm_id, fn () => $this->figures($m, $today)))->values()]);
    }

    private function figures(Membership $m, string $today): array
    {
        // A worker sees their own shed and nothing of the farm as a whole.
        if ($m->role === 'worker' || ! $m->can('see.production')) {
            return [];
        }
        $running = Batch::whereIn('state', ['running', 'selling'])->get();
        $month = substr($today, 0, 8).'01';

        return ['birds' => (int) LedgerBalance::where('ledger', 'birds')->where('account', 'shed')->sum('qty'), 'batches' => $running->count(), 'day' => DayBook::day($today, $m->can('see.money'))]
            + ($m->can('see.money') ? ['month' => DayBook::span($month, $today)] : []) + ['year' => $this->year($today, $m->can('see.money'))];
    }

    /** The finished batches of the last twelve months, and what the farm earned in them (F128). */
    private function year(string $today, bool $money): array
    {
        $from = Calc::addDays($today, -364);
        $done = Batch::where('state', 'closed')->where('closed_on', '>=', $from)->get(['snapshot'])->pluck('snapshot');
        $mean = function (string $key) use ($done) {
            $known = $done->pluck($key)->filter(fn ($v) => $v !== null);

            return $known->isEmpty() ? null : Calc::ratio([$known->sum()], $known->count());
        };

        return ['batches' => $done->count(), 'fcr_x100' => $mean('fcr_x100'), 'death_x10' => $mean('death_x10')]
            + ($money ? ['profit_p' => Books::profit('farm', $from, $today)[0]['profit_p'] ?? 0] : []);
    }

    public function add(Request $request): JsonResponse
    {
        $mine = app(CurrentFarm::class)->membership();
        if ($mine->role !== 'owner') {
            return $this->no('not_allowed', 403);
        }
        $token = $request->attributes->get('token');
        if (! License::mayWrite($token->client, null)) {
            return $this->no('package_ended', 403);
        }
        $d = $request->validate(['name' => 'required|string|max:160', 'kinds' => 'required|array|min:1', 'kinds.*' => [Rule::in([...FarmOps::KINDS, ...((License::access()['entitlements']['dealer_panel'] ?? false) ? [Dealers::KIND] : [])])]]);
        $member = DB::transaction(function () use ($d, $mine) {
            $farm = Farm::create(['account_id' => Farm::findOrFail($mine->farm_id)->account_id, 'name' => $d['name'], 'kinds' => in_array(Dealers::KIND, $d['kinds'], true) ? [Dealers::KIND] : array_values(array_unique($d['kinds']))]);

            return app(CurrentFarm::class)->run($farm->id, fn () => Membership::create(['user_id' => $mine->user_id, 'role' => 'owner']));
        });

        return response()->json(['person' => $member->id]);
    }

    /** A key belongs to one farm, so going to another farm means a new key. */
    public function switch(Request $request): JsonResponse
    {
        $to = $this->memberships()->firstWhere('id', $request->validate(['person' => 'required|integer'])['person']);
        if (! $to) {
            return $this->no('not_found', 404);
        }
        $token = $request->attributes->get('token');
        // A PIN opens the farm that linked the phone, and no other.
        if ($token->client === 'app' && $to->pin_hash !== null) {
            return $this->no('not_allowed', 403);
        }
        if ($token->client === 'app') {
            try {
                Phones::enter(Farm::findOrFail($to->farm_id)->account, $token->device, $token->device_name, $request);
            } catch (Refused $e) {
                return response()->json(['error' => ['code' => $e->reason, 'message' => $e->getMessage()]], 403);
            }
        }
        [$new, $secret] = AccessToken::issue($to, $token->client, $token->device);
        $new->update(['device_name' => $token->device_name]);
        if ($token->client === 'web') {
            $token->update(['revoked_at' => now()]);
            $request->session()->put('farm_token', $secret);

            return response()->json(['ok' => true]);
        }

        return response()->json(['key' => $secret]);
    }

    /** The owner lets the support look at how the farm is set up, for 24 hours, or ends it before that. */
    public function support(Request $request): JsonResponse
    {
        $mine = app(CurrentFarm::class)->membership();
        if ($mine->role !== 'owner') {
            return $this->no('not_allowed', 403);
        }
        $on = $request->validate(['on' => 'required|boolean'])['on'];
        $until = $on ? now()->addDay() : null;
        Farm::whereKey($mine->farm_id)->update(['support_until' => $until]);
        Desk::note($on ? 'support.open' : 'support.end', [], $request->attributes->get('token')->client);

        return response()->json(['until' => $until?->timestamp]);
    }

    /** @return Collection<int, Membership> */
    private function memberships(): Collection
    {
        $user = app(CurrentFarm::class)->membership()->user_id;

        return Membership::withoutGlobalScope('farm')->where('user_id', $user)->where(fn ($q) => $q->whereNull('ends_at')->orWhere('ends_at', '>', now()))->orderBy('id')->get();
    }

    private function no(string $code, int $status): JsonResponse
    {
        return response()->json(['error' => ['code' => $code, 'message' => __("refused.$code")]], $status);
    }
}
