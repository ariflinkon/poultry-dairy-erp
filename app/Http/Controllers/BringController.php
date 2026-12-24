<?php

namespace App\Http\Controllers;

use App\Farm\CurrentFarm;
use App\Models\Operation;
use App\Models\Record;
use Illuminate\Http\JsonResponse;

/** What was brought from Excel files, and which of those entries still count, the last one first (F139). */
class BringController extends Controller
{
    private const MOST = 20;

    public function __invoke(): JsonResponse
    {
        if (! app(CurrentFarm::class)->membership()->can('farm.manage')) {
            return response()->json(['error' => ['code' => 'not_allowed', 'message' => __('refused.not_allowed')]], 403);
        }

        return response()->json(['rows' => Record::where('kind', 'bring')->orderByDesc('created_at')->orderByDesc('id')->limit(self::MOST)->get()->map(function ($r) {
            // All the ids of one file begin the same way, and the last twelve digits count its entries.
            $made = Operation::where('uuid', 'like', substr($r->id, 0, 24).'%')->where('status', 'done');

            return ['id' => $r->id, 'on' => $r->on, 'what' => $r->data['what'], 'file' => $r->data['file'] ?? null, 'count' => $r->data['count'],
                'left' => $made->orderByDesc('id')->pluck('id')];
        })]);
    }
}
