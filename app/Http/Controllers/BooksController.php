<?php

namespace App\Http\Controllers;

use App\Calc\Calc;
use App\Farm\Averages;
use App\Farm\Books;
use App\Farm\CurrentFarm;
use App\Farm\DayBook;
use App\Farm\Xlsx;
use App\Models\Farm;
use App\Models\Party;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

/** Accounts and comparisons that are too long for the state (F073, F078, F095, F109, F115, F116). */
class BooksController extends Controller
{
    private const NEEDS = ['profit' => 'see.money', 'balance' => 'see.money', 'buyers' => 'see.debts', 'feeds' => 'see.money', 'party' => 'see.debts', 'antibiotics' => 'see.health', 'excel' => 'see.money', 'ago' => 'see.production', 'others' => 'see.money'];

    public function __invoke(Request $request, string $what): JsonResponse|Response
    {
        if (! app(CurrentFarm::class)->membership()->can(self::NEEDS[$what])) {
            return response()->json(['error' => ['code' => 'not_allowed', 'message' => __('refused.not_allowed')]], 403);
        }
        $d = $request->validate(['from' => 'nullable|date_format:Y-m-d', 'to' => 'nullable|date_format:Y-m-d|after_or_equal:from', 'by' => 'nullable|in:month,batch,unit,animal,farm', 'party' => 'required_if:what,party|nullable|uuid', 'lang' => 'nullable|in:bn,en']);
        app()->setLocale($d['lang'] ?? app()->getLocale());
        $today = Calc::dhakaDate(now()->timestamp);
        $to = $d['to'] ?? $today;
        $from = $d['from'] ?? substr(Calc::addDays($to, -364), 0, 10);
        if ($what === 'party' && ! Party::find($d['party'] ?? '')) {
            return response()->json(['error' => ['code' => 'not_found', 'message' => __('refused.not_found')]], 404);
        }

        return $what === 'excel' ? $this->excel($from, $to) : response()->json(match ($what) {
            'profit' => ['from' => $from, 'to' => $to, 'rows' => Books::profit($d['by'] ?? 'month', $from, $to)],
            'balance' => ['trial' => Books::trial($to)] + Books::balance($to),
            'buyers' => ['rows' => Books::buyers($from, $to)],
            'feeds' => ['rows' => Books::feeds()],
            'party' => ['lines' => Books::party($d['party'])],
            'ago' => $this->ago($today),
            'others' => Averages::shown(Farm::findOrFail(app(CurrentFarm::class)->id()), $today),
            'antibiotics' => ['months' => Books::antibiotics($today)],
        });
    }

    /** The thirty days around this day one year ago (F132). Null when the farm had written nothing then. */
    private function ago(string $today): array
    {
        [$from, $to] = [Calc::addDays($today, -380), Calc::addDays($today, -351)];
        $was = DayBook::between($from, $to, app(CurrentFarm::class)->membership()->can('see.money'));

        return ['from' => $from, 'to' => $to, 'was' => array_filter($was) === [] ? null : $was];
    }

    /** The whole of the accounts for the accountant. Money in taka with two places, as a number. */
    private function excel(string $from, string $to): Response
    {
        $w = fn (string $key) => __("books.$key");
        $name = fn (string $kind, ?string $key) => $key === null ? '' : (trans()->has("books.$kind.$key") ? __("books.$kind.$key") : $key);
        $months = [[$w('month'), $w('line'), $w('income'), $w('cost')]];
        foreach (Books::profit('month', $from, $to) as $r) {
            foreach ((array) $r['income'] as $grade => $p) {
                $months[] = [$r['key'], $name('grade', $grade), $p / 100, null];
            }
            foreach ((array) $r['cost'] as $grade => $p) {
                $months[] = [$r['key'], $name('grade', $grade), null, $p / 100];
            }
            $r['wear_p'] === 0 ?: $months[] = [$r['key'], $w('wear'), null, $r['wear_p'] / 100];
        }
        $trial = [[$w('account'), $w('line'), $w('debit'), $w('credit')]];
        foreach (Books::trial($to) as $r) {
            $trial[] = [$name('accounts', $r['account']), $name('grade', $r['grade']), $r['p'] > 0 ? $r['p'] / 100 : null, $r['p'] < 0 ? -$r['p'] / 100 : null];
        }
        $b = Books::balance($to);
        $balance = [[$w('balance'), $to]];
        foreach (['has', 'owes', 'owner'] as $side) {
            $balance[] = [$w($side), null];
            foreach ($b[$side] as $key => $p) {
                $balance[] = ['   '.$name('accounts', $key), $p / 100];
            }
        }
        $batches = [[$w('batch'), $w('income'), $w('cost'), $w('profit')]];
        foreach (Books::profit('batch', '2000-01-01', $to) as $r) {
            $batches[] = [$r['name'] ?? $w('rest'), array_sum((array) $r['income']) / 100, array_sum((array) $r['cost']) / 100, $r['profit_p'] / 100];
        }

        return response(Xlsx::make([$w('profit') => $months, $w('batches') => $batches, $w('trial') => $trial, $w('balance') => $balance]), 200, [
            'Content-Type' => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'Content-Disposition' => "attachment; filename=\"accounts-$to.xlsx\"",
            'Cache-Control' => 'no-store, private', 'X-Content-Type-Options' => 'nosniff']);
    }
}
