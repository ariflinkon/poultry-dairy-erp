<?php

namespace App\Http\Controllers;

use App\Calc\Calc;
use App\Farm\Books;
use App\Farm\Cell;
use App\Farm\CurrentFarm;
use App\Farm\Everything;
use App\Farm\FarmState;
use App\Farm\Pdf;
use App\Farm\Photo;
use App\Farm\Report;
use App\Farm\Xlsx;
use App\Models\Animal;
use App\Models\Farm;
use App\Models\LedgerLine;
use App\Models\Operation;
use App\Models\Party;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Validation\Rule;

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

    /** Two years. A longer span is taken in parts, or the shared host gives up. */
    private const REPORT_DAYS = 731;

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

    /** The receipt of one sale (F101), for the buyer who stands beside. */
    public function sale(Request $request, int $id): Response|JsonResponse
    {
        $me = app(CurrentFarm::class)->membership();
        $op = Operation::where('status', 'done')->whereIn('type', ['batch.sell', 'eggs.out', 'milk.sell', 'other.sell', 'animal.sell'])->find($id);
        // Who may not see the money of the farm prints only what they sold themselves.
        if (! $op || ! $me->can('sell') || (! $me->can('see.debts') && $op->user_id !== $me->user_id)) {
            return $this->no('not_found', 404);
        }
        $this->language($request);
        $amount = $op->result['amount_p'] ?? $op->data['price_p'];
        $subject = isset($op->data['animal_id']) ? Animal::find($op->data['animal_id']) : null;

        return $this->file('sale', ['s' => ['farm' => ['name' => Farm::findOrFail($me->farm_id)->name]], 'op' => $op, 'd' => $op->data, 'amount' => $amount, 'paid' => $op->data['paid_p'] ?? $amount,
            'buyer' => isset($op->data['party_id']) ? Party::find($op->data['party_id'])?->name : null, 'animal' => $subject], __('paper.sale'));
    }

    /** The bill of one house or buyer for a month: what they took, what they paid, and what is open from before (F103). */
    public function bill(Request $request, string $party): Response|JsonResponse
    {
        $me = app(CurrentFarm::class)->membership();
        $found = Party::find($party);
        if (! $found || ! $me->can('see.debts')) {
            return $this->no($found ? 'not_allowed' : 'not_found', $found ? 403 : 404);
        }
        $month = $request->validate(['month' => ['nullable', 'regex:/^\d{4}-(0[1-9]|1[0-2])$/']])['month'] ?? substr(Calc::dhakaDate(now()->timestamp), 0, 7);
        $this->language($request);
        $lines = collect(Books::party($party))->where('account', 'receivable');

        return $this->file('bill', ['s' => ['farm' => ['name' => Farm::findOrFail($me->farm_id)->name]], 'party' => $found->name, 'month' => $month,
            'before' => $lines->filter(fn ($l) => $l['on'] < "$month-01")->sum('p'), 'lines' => $lines->filter(fn ($l) => str_starts_with($l['on'], $month))->values(),
            'sales' => Books::sales($party, "$month-01", "$month-31")], __('paper.bill'));
    }

    /** Production, feed, health, money (F130) or the papers for an office (F131), for a span of days, as PDF or Excel. */
    public function report(Request $request): Response|JsonResponse
    {
        $d = $request->validate(['what' => ['required', Rule::in(array_keys(Report::NEEDS))], 'from' => 'required|date_format:Y-m-d', 'to' => 'required|date_format:Y-m-d|after_or_equal:from', 'as' => 'nullable|in:pdf,xlsx']);
        $me = app(CurrentFarm::class)->membership();
        if (! Report::may($me, $d['what'])) {
            return $this->no('not_allowed', 403);
        }
        if (Calc::ageDays($d['from'], $d['to']) > self::REPORT_DAYS) {
            return $this->no('too_long', 422);
        }
        $this->language($request);
        $tables = (new Report($me, $d['from'], $d['to']))->of($d['what']);
        $title = __("report.kinds.{$d['what']}");
        if (($d['as'] ?? 'pdf') === 'pdf') {
            return $this->file('report', ['s' => ['farm' => ['name' => Farm::findOrFail($me->farm_id)->name]], 'title' => $title, 'from' => $d['from'], 'to' => $d['to'], 'tables' => $tables, 'foot' => 'report.foot'], $title);
        }
        $sheets = [];
        foreach ($tables as $t) {
            $sheets[$t['title']] = [array_map(fn ($c) => $c[0].(($unit = Cell::unit($c[1])) === null ? '' : " ($unit)"), $t['cols']),
                ...array_map(fn ($row) => array_map(fn ($c, $v) => Cell::counted($c[1], $v), $t['cols'], $row), $t['rows'])];
        }

        return $this->excel($sheets ?: [$title => [[__('report.nothing')]]], "{$d['what']}-{$d['from']}-{$d['to']}");
    }

    /** Everything the farm has written, in one Excel file (F140). It is there as long as the farm is, also when the package has ended. */
    public function all(Request $request): Response|JsonResponse
    {
        if (! app(CurrentFarm::class)->membership()->can('farm.manage')) {
            return $this->no('not_allowed', 403);
        }
        $this->language($request);

        return $this->excel((new Everything)->sheets(), 'farm-'.Calc::dhakaDate(now()->timestamp));
    }

    /** @param array<string, iterable<list<string|int|float|null>>> $sheets */
    private function excel(array $sheets, string $name): Response
    {
        return response(Xlsx::make($sheets), 200, ['Content-Type' => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'Cache-Control' => 'no-store, private', 'X-Content-Type-Options' => 'nosniff',
            'Content-Disposition' => "attachment; filename=\"$name.xlsx\""]);
    }

    private function language(Request $request): void
    {
        $request->validate(['lang' => 'nullable|in:bn,en']);
        app()->setLocale($request->query('lang') ?? app()->getLocale());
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
        $this->language($request);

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
