<?php

namespace App\Http\Controllers;

use App\Farm\CurrentFarm;
use App\Farm\FarmState;
use App\Farm\License;
use App\Models\Animal;
use App\Models\Batch;
use App\Models\File;
use App\Models\Membership;
use App\Models\Party;
use App\Models\Record;
use App\Models\Treatment;
use App\Models\Unit;
use App\Ops\Desk;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\Storage;

/** Photos and spoken notes, encrypted on the disk outside the public folder. */
class FilesController extends Controller
{
    private const KINDS = ['image/jpeg' => 'photo', 'image/png' => 'photo', 'image/webp' => 'photo', 'audio/mp4' => 'voice', 'audio/x-m4a' => 'voice', 'audio/aac' => 'voice', 'audio/x-hx-aac-adts' => 'voice', 'video/mp4' => 'voice', 'audio/webm' => 'voice', 'video/webm' => 'voice'];

    private const MOST_KB = 6144;

    /** Sent again with the same id, it is the same file. */
    public function store(Request $request): JsonResponse
    {
        $d = $request->validate([
            'id' => 'required|uuid', 'file' => 'required|file|max:'.self::MOST_KB, 'work_date' => 'required|date_format:Y-m-d', 'note' => 'nullable|string|max:300',
            'unit_id' => 'nullable|uuid', 'batch_id' => 'nullable|uuid', 'animal_id' => 'nullable|uuid', 'about_id' => 'nullable|uuid', 'part' => 'nullable|in:face,left,right',
        ]);
        $me = app(CurrentFarm::class)->membership();
        $token = $request->attributes->get('token');
        if (File::find($d['id'])) {
            return response()->json(['id' => $d['id']]);
        }
        if (! $me->can('daily') || ! License::mayWrite($token->client, null)) {
            return $this->no($me->can('daily') ? 'package_ended' : 'not_allowed', 403);
        }
        $unit = isset($d['unit_id']) ? Unit::find($d['unit_id'])?->id : null;
        $batch = isset($d['batch_id']) ? Batch::find($d['batch_id']) : null;
        $animal = isset($d['animal_id']) ? Animal::find($d['animal_id']) : null;
        if ((isset($d['unit_id']) && ! $unit) || (isset($d['batch_id']) && ! $batch) || (isset($d['animal_id']) && ! $animal)) {
            return $this->no('not_found', 422);
        }
        // A bill of a dealer, a prescription, a result of the laboratory: only for those who may see what it is about.
        $about = isset($d['about_id']) ? self::about($d['about_id']) : null;
        if (isset($d['about_id']) && (! $about || ! self::sees($me, $about))) {
            return $this->no('not_found', 422);
        }
        $unit ??= $batch?->unit_id ?? $animal?->unit_id ?? $about?->unit_id ?? $about?->batch?->unit_id ?? $about?->animal?->unit_id;
        if (! $me->reaches($unit)) {
            return $this->no('not_your_shed', 403);
        }
        // What the file is, is read from the file and not from its name.
        $mime = (string) $request->file('file')->getMimeType();
        if (! isset(self::KINDS[$mime])) {
            return $this->no('file_kind', 422);
        }
        $body = $request->file('file')->getContent();
        Storage::disk('local')->put(self::path($me->farm_id, $d['id']), Crypt::encryptString($body));
        File::create(['id' => $d['id'], 'user_id' => $me->user_id, 'kind' => self::KINDS[$mime], 'part' => $d['part'] ?? null, 'unit_id' => $unit, 'batch_id' => $batch?->id, 'animal_id' => $animal?->id, 'about_id' => $about?->id,
            'work_date' => $d['work_date'], 'mime' => $mime, 'bytes' => strlen($body), 'note' => $d['note'] ?? null]);
        Desk::note('file.add', array_filter(['id' => $d['id'], 'kind' => self::KINDS[$mime], 'unit_id' => $unit, 'batch_id' => $batch?->id, 'animal_id' => $animal?->id]), $token->client, $token->device);

        return response()->json(['id' => $d['id']]);
    }

    public function show(string $id): Response|JsonResponse
    {
        $file = File::where('removed', false)->find($id);
        $me = app(CurrentFarm::class)->membership();
        if (! $file || ! $me->can('see.production') || ! $me->reaches($file->unit_id) || ($file->about_id !== null && ! (($about = self::about($file->about_id)) && self::sees($me, $about)))) {
            return $this->no('not_found', 404);
        }

        return response(Crypt::decryptString(Storage::disk('local')->get(self::path($me->farm_id, $id))), 200, ['Content-Type' => $file->mime, 'Cache-Control' => 'private, max-age=86400',
            'X-Content-Type-Options' => 'nosniff', 'Content-Disposition' => 'inline', 'Content-Security-Policy' => "default-src 'none'"]);
    }

    public static function about(string $id): Party|Treatment|Record|null
    {
        return Party::find($id) ?? Treatment::find($id) ?? Record::find($id);
    }

    public static function sees(Membership $me, Party|Treatment|Record $about): bool
    {
        return match (true) {
            $about instanceof Party => $me->can('see.debts'),
            $about instanceof Treatment => $me->can('see.health') || $me->can('treat'),
            default => FarmState::seesBook($me, $about->kind),
        };
    }

    private static function path(int $farm, string $id): string
    {
        return "farms/$farm/$id";
    }

    private function no(string $code, int $status): JsonResponse
    {
        return response()->json(['error' => ['code' => $code, 'message' => __("refused.$code")]], $status);
    }
}
