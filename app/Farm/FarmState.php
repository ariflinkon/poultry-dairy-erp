<?php

namespace App\Farm;

use App\Calc\Calc;
use App\Models\Animal;
use App\Models\Batch;
use App\Models\Farm;
use App\Models\Item;
use App\Models\LedgerBalance;
use App\Models\Membership;
use App\Models\Operation;
use App\Models\Party;
use App\Models\Treatment;
use App\Models\Unit;

/** What this person may see of the farm, as one answer. What they may not see is not in it, not even as an empty field. */
final class FarmState
{
    private const MONEY = ['costs_p', 'cost_p', 'income_p', 'profit_p', 'cost_per_kg_p', 'no_loss_price_p'];

    public static function now(): array
    {
        $member = app(CurrentFarm::class)->membership();
        $farm = Farm::findOrFail($member->farm_id);
        $today = Calc::dhakaDate(now()->timestamp);
        $own = $member->role === 'worker' ? ($member->unit_ids ?? []) : null;
        $money = $member->can('see.money');
        $here = fn ($q) => $own === null ? $q : $q->whereIn('unit_id', $own);

        $state = [
            'today' => $today,
            'me' => ['name' => $member->user->name, 'role' => $member->role, 'can' => self::abilities($member)],
            'farm' => $farm->only('name', 'kinds', 'mode') + ['settings' => $money ? $farm->settings : array_diff_key($farm->settings ?? [], ['manager_sale_limit_p' => 1])],
        ];
        if (! $member->can('see.production')) {
            return $state;
        }
        $batches = $here(Batch::query())->where('state', '!=', 'closed')->orderBy('placed_on')->get();
        $animals = $here(Animal::query())->whereNotIn('state', ['sold', 'dead'])->orderBy('milk_order')->orderBy('name')->get();

        $state += [
            'units' => ($own === null ? Unit::query() : Unit::whereIn('id', $own))->orderBy('name')->get()->map->only('id', 'name', 'type', 'inside_id', 'floor', 'length_cm', 'width_cm', 'capacity', 'state', 'state_since', 'place'),
            'batches' => $batches->map(fn ($b) => $b->only('id', 'unit_id', 'name', 'kind', 'breed', 'state', 'isolated', 'placed_on')
                + ['figures' => array_diff_key(FlockFigures::of($b, $today), $money ? [] : array_flip(self::MONEY))]),
            'animals' => $animals->map->only('id', 'unit_id', 'species', 'sex', 'name', 'tag', 'breed', 'born_on', 'mother_id', 'state', 'state_since', 'milk_order'),
            'items' => self::items($money),
            // Everybody who writes or sells needs the lock, also without a network. Why the medicine was given is for health only.
            'holds' => Treatment::where('state', '!=', 'void')->where(fn ($q) => $q->whereIn('batch_id', $batches->pluck('id'))->orWhereIn('animal_id', $animals->pluck('id')))
                ->get()->map->only('id', 'batch_id', 'animal_id', 'starts_on', 'last_dose_on', 'meat_days', 'milk_days', 'egg_days', ...($member->can('see.health') ? ['medicine', 'reason', 'dose', 'antibiotic', 'advised_by', 'period_source', 'state'] : [])),
        ];
        if ($member->can('see.debts')) {
            $debts = LedgerBalance::where('ledger', 'money')->whereIn('account', ['payable', 'receivable'])->get()->groupBy('party_id');
            $state['parties'] = Party::orderBy('name')->get()->map(fn ($p) => $p->only('id', 'kind', 'name', 'phone', 'credit_limit_p')
                + ['we_owe_p' => -(int) $debts->get($p->id)?->firstWhere('account', 'payable')?->qty, 'owes_us_p' => (int) $debts->get($p->id)?->firstWhere('account', 'receivable')?->qty]);
        }
        if ($money) {
            $state['purses'] = LedgerBalance::where('ledger', 'money')->whereIn('account', ['cash', 'bkash', 'nagad', 'bank'])->pluck('qty', 'account');
        }
        if ($member->can('accept')) {
            $state['waiting'] = Operation::whereIn('status', ['review', 'refused'])->orderBy('id')->limit(200)->get()
                ->map(fn ($o) => $o->only('id', 'uuid', 'type', 'work_date', 'data', 'status', 'about_id', 'user_id') + ['code' => $o->result['code'] ?? null]);
        }

        return $state;
    }

    /** @return list<string> */
    private static function abilities(Membership $member): array
    {
        return array_values(array_filter(array_unique(array_merge(...array_values(config('roles')))), fn ($a) => $member->can($a)));
    }

    private static function items(bool $money): array
    {
        $stock = LedgerBalance::where('ledger', 'stock')->where('account', 'store')->pluck('qty', 'item_id');

        return Item::orderBy('name')->get()->map(fn ($i) => $i->only('id', 'kind', 'name', 'maker', 'stage', 'pack', ...($money ? ['price_p'] : [])) + ['in_store' => (int) ($stock[$i->id] ?? 0)])->all();
    }
}
