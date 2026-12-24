<?php

namespace App\Http\Controllers;

use App\Farm\FarmState;
use App\Ops\Desk;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class EntriesController extends Controller
{
    /** Takes up to 100 entries, in the order in which they were written. One that is refused does not stop the others. */
    public function store(Request $request): JsonResponse
    {
        $entries = $request->validate([
            'entries' => 'required|array|between:1,100', 'entries.*' => 'array:uuid,type,work_date,device_at,data',
            'entries.*.uuid' => 'required|uuid', 'entries.*.type' => 'required|string|max:40', 'entries.*.work_date' => 'required|date_format:Y-m-d',
            'entries.*.device_at' => 'nullable|integer|min:0', 'entries.*.data' => 'present|array',
        ])['entries'];
        $token = $request->attributes->get('token');

        return response()->json([
            'answers' => array_map(fn ($e) => Desk::take($e, $token->client, $token->device), $entries),
            'server_time' => now()->timestamp,
        ]);
    }

    public function state(): JsonResponse
    {
        return response()->json(FarmState::now() + ['server_time' => now()->timestamp]);
    }
}
