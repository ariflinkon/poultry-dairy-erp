<?php

namespace App\Http\Controllers;

use App\Calc\Calc;
use App\Farm\CurrentFarm;
use App\Farm\License;
use App\Models\Record;
use App\Models\Share;
use App\Models\Unit;
use App\Ops\Desk;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Ramsey\Uuid\Uuid;

/**
 * A door for the thermometers of a house (F092). Any device that can send a web request is an adapter: it holds a key of its own,
 * which can write the air of one house and read nothing.
 */
class SensorsController extends Controller
{
    public const KIND = 'sensor';

    /** After so many hours without a word the farm is told that the device is silent. */
    private const SILENT_HOURS = 3;

    private const YEARS = 2;

    public function store(Request $request): JsonResponse
    {
        $me = app(CurrentFarm::class)->membership();
        $token = $request->attributes->get('token');
        if (! $me->can('farm.manage') || ! License::mayWrite($token->client, null)) {
            return $this->no($me->can('farm.manage') ? 'package_ended' : 'not_allowed', 403);
        }
        $d = $request->validate([
            'id' => 'required|uuid', 'name' => 'required|string|max:60', 'unit_id' => 'required|uuid',
            'low_c10' => 'nullable|integer|between:-100,600', 'high_c10' => 'nullable|integer|between:-100,600'.($request->input('low_c10') !== null ? '|gt:low_c10' : ''), 'ammonia_x10' => 'nullable|integer|between:1,2000',
        ]);
        if (! Unit::find($d['unit_id'])) {
            return $this->no('not_found', 422);
        }
        if (Share::withoutGlobalScope('farm')->find($d['id'])) {
            return $this->no('id_taken', 422);
        }
        $secret = Str::random(40);
        Share::create(['id' => $d['id'], 'user_id' => $me->user_id, 'kind' => self::KIND, 'about_id' => $d['unit_id'], 'token_hash' => hash('sha256', $secret), 'expires_at' => now()->addYears(self::YEARS),
            'data' => array_diff_key($d, ['id' => 1, 'unit_id' => 1])]);
        Desk::note('sensor.add', ['id' => $d['id'], 'name' => $d['name'], 'unit_id' => $d['unit_id']], $token->client, $token->device);

        return response()->json(['id' => $d['id'], 'url' => url('api/v1/sensor'), 'key' => $secret]);
    }

    /** One line a day for each device: the last figures and the ends of the day. The store of a farm must not fill up with thermometers. */
    public function take(Request $request): JsonResponse
    {
        $secret = (string) $request->bearerToken();
        $share = Share::withoutGlobalScope('farm')->where('kind', self::KIND)->where('token_hash', hash('sha256', $secret))->whereNull('revoked_at')->where('expires_at', '>', now())->first();
        if (! $share) {
            return $this->no('share_ended', 401);
        }
        $d = $request->validate([
            'temp_c' => 'nullable|required_without_all:humidity,ammonia_ppm|numeric|between:-10,60', 'humidity' => 'nullable|numeric|between:0,100', 'ammonia_ppm' => 'nullable|numeric|between:0,200',
        ]);
        $tenth = fn (string $key) => isset($d[$key]) ? (int) round($d[$key] * 10) : null;
        $now = array_filter(['temp_c10' => $tenth('temp_c'), 'humid' => isset($d['humidity']) ? (int) round($d['humidity']) : null, 'ammonia_x10' => $tenth('ammonia_ppm')], fn ($v) => $v !== null);
        app(CurrentFarm::class)->run($share->farm_id, fn () => DB::transaction(function () use ($share, $now) {
            $share = Share::lockForUpdate()->findOrFail($share->id);
            $share->update(['data' => ['last' => $now, 'at' => now()->timestamp] + $share->data]);
            $today = Calc::dhakaDate(now()->timestamp);
            $line = Record::firstOrNew(['id' => (string) Uuid::uuid5($share->id, $today)]);
            $was = $line->data ?? [];
            $ends = [];
            foreach (['temp_c10' => ['temp_low', 'temp_high'], 'ammonia_x10' => [null, 'ammonia_high']] as $key => [$low, $high]) {
                if (isset($now[$key])) {
                    $ends += [$high => max($was[$high] ?? $now[$key], $now[$key])] + ($low ? [$low => min($was[$low] ?? $now[$key], $now[$key])] : []);
                }
            }
            $line->fill(['kind' => 'air', 'user_id' => $share->user_id, 'unit_id' => $share->about_id, 'on' => $today, 'open' => false,
                'data' => $now + $ends + ['time' => now('Asia/Dhaka')->format('H:i'), 'sensor' => $share->data['name']] + $was])->save();
        }, 3));

        return response()->json(['ok' => true]);
    }

    /** @return list<array<string, mixed>> the devices of the houses this person sees, and what is wrong there now */
    public static function state(?array $own): array
    {
        return Share::where('kind', self::KIND)->whereNull('revoked_at')->where('expires_at', '>', now())->orderBy('created_at')->get()
            ->filter(fn ($s) => $own === null || in_array($s->about_id, $own, true))
            ->map(function ($s) {
                $d = $s->data;
                $last = $d['last'] ?? [];
                $over = fn (string $key, string $mark, int $sign) => isset($last[$key], $d[$mark]) && ($last[$key] - $d[$mark]) * $sign > 0;
                $wrong = match (true) {
                    ! isset($d['at']) => null,
                    $d['at'] < now()->subHours(self::SILENT_HOURS)->timestamp => 'silent',
                    $over('temp_c10', 'high_c10', 1) => 'hot',
                    $over('temp_c10', 'low_c10', -1) => 'cold',
                    $over('ammonia_x10', 'ammonia_x10', 1) => 'ammonia',
                    default => null,
                };

                return ['id' => $s->id, 'name' => $d['name'], 'unit_id' => $s->about_id, 'at' => $d['at'] ?? null, 'last' => (object) $last, 'wrong' => $wrong,
                    'low_c10' => $d['low_c10'] ?? null, 'high_c10' => $d['high_c10'] ?? null, 'ammonia_x10' => $d['ammonia_x10'] ?? null, 'until' => Calc::dhakaDate($s->expires_at->timestamp)];
            })->values()->all();
    }

    private function no(string $code, int $status): JsonResponse
    {
        return response()->json(['error' => ['code' => $code, 'message' => __("refused.$code")]], $status);
    }
}
