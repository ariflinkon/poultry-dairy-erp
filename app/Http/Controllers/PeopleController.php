<?php

namespace App\Http\Controllers;

use App\Farm\CurrentFarm;
use App\Hub\Phones;
use App\Models\AccessToken;
use App\Models\Farm;
use App\Models\LinkedPhone;
use App\Models\Membership;
use App\Ops\Desk;
use App\Ops\Refused;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

/** Phones of the farm: the owner links one with a QR code, and workers open it with their PIN. */
class PeopleController extends Controller
{
    private const TRIES = 5;

    private const LOCKED_MINUTES = 15;

    private function mine(): Membership
    {
        return app(CurrentFarm::class)->membership();
    }

    public function pin(Request $request, int $id): JsonResponse
    {
        if (! $this->mine()->can('people')) {
            return $this->no('not_allowed', 403);
        }
        $pin = $request->validate(['pin' => ['required', 'regex:/^\d{6}$/']])['pin'];
        $member = Membership::where('role', '!=', 'owner')->whereNull('ends_at')->findOrFail($id);
        $member->update(['pin_hash' => Hash::make($pin), 'pin_misses' => 0, 'pin_locked_until' => null]);
        // A new PIN also ends what the old one opened.
        AccessToken::where('membership_id', $id)->where('client', 'app')->whereNull('revoked_at')->update(['revoked_at' => now()]);
        Desk::note('person.pin', ['id' => $id], $request->attributes->get('token')->client);

        return response()->json(['ok' => true]);
    }

    /** What the QR code holds. It works once, for ten minutes. */
    public function linkCode(): JsonResponse
    {
        if (! $this->mine()->can('people')) {
            return $this->no('not_allowed', 403);
        }
        Cache::put('link:'.hash('sha256', $code = Str::random(32)), ['farm' => $this->mine()->farm_id, 'by' => $this->mine()->user_id], 600);

        return response()->json(['code' => $code, 'seconds' => 600]);
    }

    /** From the new phone, which has no key yet. */
    public function link(Request $request): JsonResponse
    {
        $d = $request->validate(['code' => 'required|string|size:32', 'device' => 'required|string|between:8,64', 'name' => 'required|string|max:80']);
        $found = Cache::pull('link:'.hash('sha256', $d['code']));
        if (! $found) {
            return $this->no('link_code_old');
        }

        try {
            Phones::enter(Farm::findOrFail($found['farm'])->account, $d['device'], $d['name'], $request);
        } catch (Refused $e) {
            return response()->json(['error' => ['code' => $e->reason, 'message' => $e->getMessage()]], 403);
        }

        return app(CurrentFarm::class)->run($found['farm'], function () use ($found, $d) {
            LinkedPhone::where('device', $d['device'])->whereNull('revoked_at')->update(['revoked_at' => now()]);
            LinkedPhone::create(['linked_by' => $found['by'], 'device' => $d['device'], 'name' => $d['name'], 'hash' => hash('sha256', $secret = Str::random(48))]);

            return response()->json(['phone_key' => $secret, 'people' => $this->withPin()]);
        });
    }

    /** Who can open this phone now. */
    public function onPhone(Request $request): JsonResponse
    {
        $phone = $this->phone($request);

        return $phone ? app(CurrentFarm::class)->run($phone->farm_id, fn () => response()->json(['people' => $this->withPin()])) : $this->no('phone_not_linked', 401);
    }

    public function pinSignIn(Request $request): JsonResponse
    {
        $d = $request->validate(['person' => 'required|integer', 'pin' => ['required', 'regex:/^\d{6}$/']]);
        $phone = $this->phone($request);
        if (! $phone) {
            return $this->no('phone_not_linked', 401);
        }

        return app(CurrentFarm::class)->run($phone->farm_id, fn () => DB::transaction(function () use ($d, $phone) {
            // The row is locked, so five tries at the same moment are five tries.
            $member = Membership::whereNotNull('pin_hash')->where(fn ($q) => $q->whereNull('ends_at')->orWhere('ends_at', '>', now()))->lockForUpdate()->find($d['person']);
            if (! $member) {
                return $this->no('pin_wrong');
            }
            if ($member->pin_locked_until?->isFuture()) {
                return $this->no('pin_locked');
            }
            if (! Hash::check($d['pin'], $member->pin_hash)) {
                $misses = $member->pin_misses + 1;
                $member->update($misses >= self::TRIES ? ['pin_misses' => 0, 'pin_locked_until' => now()->addMinutes(self::LOCKED_MINUTES)] : ['pin_misses' => $misses]);

                return $this->no($misses >= self::TRIES ? 'pin_locked' : 'pin_wrong');
            }
            $member->update(['pin_misses' => 0, 'pin_locked_until' => null]);
            [$token, $secret] = AccessToken::issue($member, 'app', $phone->device);
            $token->update(['device_name' => $phone->name]);

            return response()->json(['key' => $secret]);
        }));
    }

    /** All phones that hold a copy of the farm. */
    public function phones(): JsonResponse
    {
        if (! $this->mine()->can('people')) {
            return $this->no('not_allowed', 403);
        }
        $names = Membership::with('user')->get()->keyBy('id');
        $linked = LinkedPhone::whereNull('revoked_at')->get()->keyBy('device');
        $keys = AccessToken::where('farm_id', $this->mine()->farm_id)->where('client', 'app')->whereNull('revoked_at')->where('wipe', false)->orderByDesc('used_at')->get()->groupBy('device');

        return response()->json(['phones' => $linked->keys()->concat($keys->keys())->unique()->values()->map(fn ($device) => [
            'device' => $device, 'name' => $linked->get($device)?->name ?? $keys->get($device)?->first()->device_name, 'linked' => $linked->has($device),
            'people' => ($keys->get($device) ?? collect())->map(fn ($k) => $names->get($k->membership_id)?->user->name)->unique()->values(),
            'used_at' => $keys->get($device)?->max('used_at')?->timestamp,
        ])]);
    }

    /** A lost phone: at its next contact its copy is deleted. */
    public function removePhone(Request $request): JsonResponse
    {
        if (! $this->mine()->can('people')) {
            return $this->no('not_allowed', 403);
        }
        $device = $request->validate(['device' => 'required|string|max:64'])['device'];
        LinkedPhone::where('device', $device)->whereNull('revoked_at')->update(['revoked_at' => now()]);
        AccessToken::where('farm_id', $this->mine()->farm_id)->where('client', 'app')->where('device', $device)->update(['wipe' => true]);
        Phones::leave(Farm::findOrFail($this->mine()->farm_id)->account, $device);
        Desk::note('phone.remove', ['device' => $device], $request->attributes->get('token')->client);

        return response()->json(['ok' => true]);
    }

    private function phone(Request $request): ?LinkedPhone
    {
        $secret = $request->bearerToken();

        return $secret ? LinkedPhone::withoutGlobalScope('farm')->where('hash', hash('sha256', $secret))->whereNull('revoked_at')->first() : null;
    }

    private function withPin(): array
    {
        return Membership::with('user')->whereNotNull('pin_hash')->where(fn ($q) => $q->whereNull('ends_at')->orWhere('ends_at', '>', now()))->get()
            ->map(fn ($m) => ['id' => $m->id, 'name' => $m->user->name, 'role' => $m->role])->all();
    }

    private function no(string $code, int $status = 422): JsonResponse
    {
        return response()->json(['error' => ['code' => $code, 'message' => __("refused.$code")]], $status);
    }
}
