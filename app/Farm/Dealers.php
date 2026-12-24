<?php

namespace App\Farm;

use App\Calc\Calc;
use App\Models\Batch;
use App\Models\Farm;
use App\Models\Grant;
use App\Models\LedgerBalance;
use App\Models\Record;
use App\Models\User;
use Illuminate\Support\Collection;

/**
 * The panel of a dealer or a company (F122 to F125): a farm of the kind "desk" that keeps no animals and sees parts of other farms.
 * Nothing of them is copied. Every answer is read anew under the grant of the farmer, so an ended grant shows nothing at the next request.
 */
final class Dealers
{
    public const KIND = 'desk';

    /** What a farmer may let them see. Other dealers, prices of other buyers and the profit are in none of these. */
    public const PARTS = ['flocks', 'growth', 'feed', 'sale', 'debt'];

    public static function isDesk(): bool
    {
        return in_array(self::KIND, Farm::findOrFail(app(CurrentFarm::class)->id())->kinds, true);
    }

    /** The open grants given to this desk. */
    public static function grants(): Collection
    {
        return Grant::withoutGlobalScope('farm')->where('desk_id', app(CurrentFarm::class)->id())->whereNull('revoked_at')
            ->where(fn ($q) => $q->whereNull('until')->orWhere('until', '>=', Calc::dhakaDate(now()->timestamp)))->orderBy('taken_at')->get();
    }

    public static function clients(string $today, bool $money): array
    {
        return self::grants()->map(fn (Grant $g) => ['id' => $g->id, 'sees' => $g->sees, 'until' => $g->until]
            + app(CurrentFarm::class)->run($g->farm_id, fn () => self::look($g, $today, $money)))->all();
    }

    private static function look(Grant $g, string $today, bool $money): array
    {
        $farm = Farm::findOrFail($g->farm_id);
        $sees = fn (string $part) => in_array($part, $g->sees, true);
        $out = $farm->only('name', 'district', 'upazila');
        if ($sees('flocks') || $sees('growth') || $sees('sale')) {
            $out['batches'] = Batch::where('state', '!=', 'closed')->orderBy('placed_on')->get()->map(function (Batch $b) use ($sees, $today) {
                $f = FlockFigures::of($b, $today);

                return $b->only('id', 'name', 'kind', 'breed', 'placed_on', 'state') + ['age_days' => $f['age_days'], 'left' => $f['left']]
                    + ($sees('flocks') ? ['placed' => $f['placed'], 'dead' => $f['dead'], 'culled' => $f['culled'], 'death_x10' => $f['death_x10']] : [])
                    + ($sees('growth') ? ['avg_g' => $f['avg_g'], 'avg_on' => $f['avg_on'], 'fcr_x100' => $f['fcr_x100']] : [])
                    + ($sees('sale') ? ['sell_on' => $b->plan['sell_on'] ?? null] : []);
            })->all();
        }
        if ($sees('feed')) {
            $stock = (int) LedgerBalance::where('ledger', 'stock')->where('account', 'store')->whereIn('item_id', fn ($q) => $q->select('id')->from('items')->where('farm_id', $g->farm_id)->where('kind', 'feed'))->sum('qty');
            $out['feed'] = ['g' => $stock, 'days' => Calc::daysLeft($stock, array_sum(DayBook::usePerDay($today)))];
        }
        if ($sees('debt') && $money) {
            // Only what stands between the two of them.
            $about = ['party_id' => $g->party_id];
            $out['owes_us_p'] = -Ledger::balance('money', 'payable', $about);
            $out['we_owe_p'] = Ledger::balance('money', 'receivable', $about);
        }

        return $out;
    }

    /** For the farmer: whom they let look, and what those wrote about this farm. The buyer of a planned lifting is not told. */
    public static function given(): array
    {
        return Grant::with('party')->whereNull('revoked_at')->where(fn ($q) => $q->whereNotNull('taken_at')->orWhere('expires_at', '>', now()))
            ->where(fn ($q) => $q->whereNull('until')->orWhere('until', '>=', Calc::dhakaDate(now()->timestamp)))->orderBy('created_at')->get()
            ->map(fn (Grant $g) => $g->only('id', 'party_id', 'sees', 'until') + ['name' => $g->party->name, 'taken' => $g->desk_id === null ? null : Farm::find($g->desk_id)?->name, 'notes' => $g->desk_id === null ? [] : self::notes($g)])->all();
    }

    private static function notes(Grant $g): array
    {
        return app(CurrentFarm::class)->run($g->desk_id, function () use ($g) {
            $rows = Record::whereIn('kind', ['visit', 'lift'])->where('on', '>=', Calc::addDays(Calc::dhakaDate(now()->timestamp), -60))->orderByDesc('on')->orderByDesc('created_at')->get()->filter(fn ($r) => ($r->data['grant_id'] ?? null) === $g->id);
            $names = User::whereIn('id', $rows->pluck('user_id')->unique())->pluck('name', 'id');

            return $rows->map(fn ($r) => $r->only('kind', 'on', 'until', 'open') + ['who' => $names[$r->user_id] ?? null] + array_intersect_key($r->data, array_flip(['avg_g', 'dead', 'advice', 'birds', 'g', 'vehicle', 'flock'])))->values()->all();
        });
    }
}
