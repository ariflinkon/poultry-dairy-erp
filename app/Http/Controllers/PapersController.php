<?php

namespace App\Http\Controllers;

use App\Calc\Calc;
use App\Farm\CurrentFarm;
use App\Farm\FarmState;
use App\Farm\Pdf;
use App\Farm\Photo;
use App\Models\LedgerLine;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

/**
 * PDF files for the bank, the insurer or a buyer (F049), and the tags of animals (F040). They are filled from the state
 * of the person who asks, so a paper never shows what its maker may not see.
 */
class PapersController extends Controller
{
    /** What the QR on a tag begins with. It carries only the number of the animal. */
    public const TAG = 'animal:';

    private const HEALTH = ['check', 'lost', 'udder', 'score'];

    private const MONTHS = 12;

    public function animal(Request $request, string $id): Response|JsonResponse
    {
        $s = $this->state($request);
        $a = collect($s['animals'] ?? [])->firstWhere('id', $id);
        if (! $a) {
            return $this->no('not_found', 404);
        }
        $farm = app(CurrentFarm::class)->id();
        $images = [];
        foreach (['left', 'face', 'right'] as $part) {
            $file = collect($s['files'])->first(fn ($f) => $f['animal_id'] === $id && $f['part'] === $part);
            if ($file && $jpeg = Photo::jpeg($farm, $file['id'], 900)) {
                $images[$part] = $jpeg;
            }
        }
        $health = in_array('see.health', $s['me']['can'], true);
        $events = collect($a['events']);
        // Vaccines, medicines and what was found by examining, in two lists: the vet's own and the farm's own.
        $care = ! $health ? collect() : collect($s['holds'])->where('animal_id', $id)->map(fn ($t) => ['on' => $t['starts_on'], 'kind' => 'treatment'] + $t)
            ->concat($events->whereIn('kind', self::HEALTH))->sortByDesc('on')->values();
        $mother = collect($s['animals'])->firstWhere('id', $a['mother_id']) ?? collect($s['gone'] ?? [])->firstWhere('id', $a['mother_id']);

        return $this->file('animal', [
            's' => $s, 'a' => $a, 'mother' => $mother, 'images' => array_keys($images), 'health' => $health,
            'byVet' => $care->filter(fn ($c) => $c['vet'] ?? false)->values(), 'byFarm' => $care->reject(fn ($c) => $c['vet'] ?? false)->values(),
            'weights' => $events->where('kind', 'weight')->sortByDesc('on')->take(8)->values(),
            'calvings' => collect($s['calvings'])->where('animal_id', $id)->sortByDesc('calved_on')->values(),
            'running' => collect($s['services'])->last(fn ($v) => $v['animal_id'] === $id && $v['ended_on'] === null),
        ], __('paper.animal'), $images);
    }

    public function farm(Request $request): Response|JsonResponse
    {
        $s = $this->state($request);
        if (! in_array('see.money', $s['me']['can'], true) || ! in_array('see.production', $s['me']['can'], true)) {
            return $this->no('not_allowed', 403);
        }
        $from = substr(Calc::addDays(substr($s['today'], 0, 7).'-15', -30 * (self::MONTHS - 1)), 0, 7).'-01';
        $months = [];
        foreach (LedgerLine::where('ledger', 'money')->where('work_date', '>=', $from)->whereIn('account', ['income', 'batch', 'animal', 'shared'])->where(fn ($q) => $q->whereNull('grade')->orWhere('grade', '!=', 'before'))
            ->selectRaw("LEFT(work_date, 7) AS month, IF(account = 'income', 'income', 'cost') AS what, SUM(qty) AS total")->groupBy('month', 'what')->orderBy('month')->toBase()->get() as $r) {
            $months[$r->month] ??= ['income' => 0, 'cost' => 0];
            $months[$r->month][$r->what] = $r->what === 'income' ? -(int) $r->total : (int) $r->total;
        }

        return $this->file('farm', ['s' => $s, 'months' => $months], __('paper.farm'));
    }

    /** A sheet of tags to cut out, 3 by 7 on A4. */
    public function tags(Request $request): Response|JsonResponse
    {
        $request->validate(['ids' => 'nullable|string|max:20000']);
        $ids = array_filter(explode(',', (string) $request->query('ids')));
        $animals = collect($this->state($request)['animals'] ?? [])->when($ids !== [], fn ($all) => $all->whereIn('id', $ids))->values();

        return $animals->isEmpty() ? $this->no('not_found', 404) : $this->file('tags', ['rows' => $animals->chunk(3)->map->values(), 'mark' => self::TAG], __('paper.tags'), [], 10);
    }

    private function state(Request $request): array
    {
        $request->validate(['lang' => 'nullable|in:bn,en']);
        app()->setLocale($request->query('lang') ?? app()->getLocale());

        return json_decode(json_encode(FarmState::now()), true);
    }

    private function file(string $view, array $data, string $title, array $images = [], int $foot = 22): Response
    {
        return response(Pdf::draw($view, $data, $title, $images, $foot), 200, ['Content-Type' => 'application/pdf', 'Cache-Control' => 'no-store, private', 'X-Content-Type-Options' => 'nosniff',
            'Content-Disposition' => "attachment; filename=\"$view.pdf\""]);
    }

    private function no(string $code, int $status): JsonResponse
    {
        return response()->json(['error' => ['code' => $code, 'message' => __("refused.$code")]], $status);
    }
}
