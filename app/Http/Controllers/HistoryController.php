<?php

namespace App\Http\Controllers;

use App\Calc\Calc;
use App\Farm\CurrentFarm;
use App\Models\Operation;
use App\Models\User;
use App\Ops\DeskOps;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/** Who wrote or changed what, and when. Nothing here can be deleted. */
class HistoryController extends Controller
{
    private const MOST = 50;

    public function __invoke(Request $request): JsonResponse
    {
        $d = $request->validate(['before' => 'integer', 'user_id' => 'integer', 'on' => 'date_format:Y-m-d', 'type' => 'string|max:40', 'about' => 'uuid']);
        $me = app(CurrentFarm::class)->membership();
        $rows = Operation::when(isset($d['before']), fn ($q) => $q->where('id', '<', $d['before']))
            // Workers and vets see what they wrote themselves.
            ->when(in_array($me->role, ['worker', 'vet'], true), fn ($q) => $q->where('user_id', $me->user_id))
            ->when(isset($d['user_id']), fn ($q) => $q->where('user_id', $d['user_id']))
            ->when(isset($d['on']), fn ($q) => $q->where('work_date', $d['on']))
            // An animal is named in the entry itself, also among many.
            ->when(isset($d['about']), fn ($q) => $q->where('data', 'like', '%'.$d['about'].'%'))
            ->when(isset($d['type']), fn ($q) => $q->where('type', $d['type']))
            ->when(! $me->can('people'), fn ($q) => $q->where('type', 'not like', 'person.%')->where('type', 'not like', 'phone.%'))
            ->orderByDesc('id')->limit(self::MOST + 1)->get();
        $names = User::whereIn('id', $rows->pluck('user_id')->unique())->pluck('name', 'id');
        $money = $me->can('see.money');
        $today = Calc::dhakaDate(now()->timestamp);

        return response()->json(['more' => $rows->count() > self::MOST, 'rows' => $rows->take(self::MOST)->map(fn ($o) => $o->only('id', 'type', 'work_date', 'status', 'client', 'about_id', 'user_id')
            + ['who' => $names[$o->user_id] ?? null, 'at' => $o->received_at->timestamp, 'written_at' => $o->device_at?->timestamp, 'code' => $o->result['code'] ?? null,
                'may_undo' => DeskOps::mayUndo($me, $o, $today),
                // One's own words are no secret, but a price that somebody else wrote may be.
                'data' => $money || $o->user_id === $me->user_id ? $o->data : self::withoutMoney($o->data)])->values()]);
    }

    private static function withoutMoney(array $data): array
    {
        foreach ($data as $k => $v) {
            if (is_string($k) && str_ends_with($k, '_p')) {
                unset($data[$k]);
            } elseif (is_array($v)) {
                $data[$k] = self::withoutMoney($v);
            }
        }

        return $data;
    }
}
