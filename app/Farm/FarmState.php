<?php

namespace App\Farm;

use App\Calc\Calc;
use App\Models\Animal;
use App\Models\Batch;
use App\Models\Farm;
use App\Models\File;
use App\Models\Item;
use App\Models\LedgerBalance;
use App\Models\Membership;
use App\Models\Operation;
use App\Models\Party;
use App\Models\Task;
use App\Models\TaskMark;
use App\Models\Treatment;
use App\Models\Unit;
use App\Models\User;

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
            'me' => ['id' => $member->id, 'name' => $member->user->name, 'role' => $member->role, 'can' => self::abilities($member)],
            'farm' => $farm->only('name', 'kinds', 'mode') + ['settings' => $money ? $farm->settings : array_diff_key($farm->settings ?? [], ['manager_sale_limit_p' => 1])],
            'breeds' => Standards::breeds($farm->kinds),
        ];
        if (! $member->can('see.production')) {
            return $state;
        }
        $batches = $here(Batch::query())->where('state', '!=', 'closed')->orderBy('placed_on')->get();
        $animals = $here(Animal::query())->whereNotIn('state', ['sold', 'dead'])->orderBy('milk_order')->orderBy('name')->get();

        $units = ($own === null ? Unit::query() : Unit::whereIn('id', $own))->orderBy('name')->get()->keyBy('id');
        $days = DayBook::flocks($batches->pluck('id')->all(), $today);
        $state += [
            'units' => $units->values()->map->only('id', 'name', 'type', 'inside_id', 'floor', 'length_cm', 'width_cm', 'capacity', 'state', 'state_since', 'place'),
            'batches' => $batches->map(fn ($b) => $b->only('id', 'unit_id', 'name', 'kind', 'breed', 'state', 'isolated', 'placed_on', 'counted_from', 'standard_id')
                + ['days' => $days[$b->id] ?? [], 'crowded' => Standards::crowded($units->get($b->unit_id), Ledger::balance('birds', 'shed', ['batch_id' => $b->id])), 'figures' => ['missing_days' => count(Today::missing($b->only('placed_on', 'counted_from') + ['days' => $days[$b->id] ?? []], $today))]
                    + array_diff_key(FlockFigures::of($b, $today), $money ? [] : array_flip(self::MONEY))]),
            'animals' => $animals->map->only('id', 'unit_id', 'species', 'sex', 'name', 'tag', 'breed', 'born_on', 'mother_id', 'state', 'state_since', 'milk_order'),
            'standards' => (object) Standards::rows($batches->pluck('standard_id')->filter()->unique()),
            'milk' => $animals->isEmpty() ? [] : DayBook::milk($today, $own === null ? null : $animals->pluck('id')->all()),
            'items' => self::items($money, $today),
            'tasks' => $here(Task::where('ended', false)->when($own !== null, fn ($q) => $q->where(fn ($q) => $q->whereNull('for_id')->orWhere('for_id', $member->id))))->orderBy('due_on')->get()
                ->map->only('id', 'title', 'unit_id', 'batch_id', 'animal_id', 'for_id', 'due_on', 'time', 'repeat_days'),
            'marks' => TaskMark::where('updated_at', '>', now()->subDays(60))->get()->map->only('task', 'due_on', 'state', 'until'),
            'files' => $here(File::where('removed', false)->where('work_date', '>=', Calc::addDays($today, -30)))->orderByDesc('created_at')->limit(300)->get()
                ->map->only('id', 'kind', 'unit_id', 'batch_id', 'animal_id', 'work_date', 'mime', 'bytes', 'note'),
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
            $rows = Operation::whereIn('status', ['review', 'refused'])->orderBy('id')->limit(200)->get();
            $names = User::whereIn('id', $rows->pluck('user_id')->unique())->pluck('name', 'id');
            $state['waiting'] = $rows->map(fn ($o) => $o->only('id', 'uuid', 'type', 'work_date', 'data', 'status', 'about_id', 'user_id')
                + ['who' => $names[$o->user_id] ?? null, 'code' => $o->result['code'] ?? null, 'message' => $o->result['message'] ?? __('refused.'.($o->result['code'] ?? 'asked'))]);
        }

        if ($member->can('people')) {
            $state['people'] = Membership::with('user')->where(fn ($q) => $q->whereNull('ends_at')->orWhere('ends_at', '>', now()))->orderBy('id')->get()
                ->map(fn ($m) => $m->only('id', 'role', 'unit_ids', 'extra') + ['name' => $m->user->name, 'phone' => $m->user->phone, 'pin' => $m->pin_hash !== null]);
        }
        if ($own === null) {
            $state['day'] = DayBook::day($today, $money);
        }
        // The phone works this list out by itself, also without a network. The web takes it from here.
        $state['today_tasks'] = Today::tasks(json_decode(json_encode($state), true));

        return $state;
    }

    /** @return list<string> */
    private static function abilities(Membership $member): array
    {
        return array_values(array_filter(array_unique(array_merge(...array_values(config('roles')))), fn ($a) => $member->can($a)));
    }

    private static function items(bool $money, string $today): array
    {
        $stock = LedgerBalance::where('ledger', 'stock')->where('account', 'store')->pluck('qty', 'item_id');

        $used = DayBook::usePerDay($today);

        return Item::orderBy('name')->get()->map(fn ($i) => $i->only('id', 'kind', 'name', 'maker', 'stage', 'pack', ...($money ? ['price_p'] : [])) + ['in_store' => (int) ($stock[$i->id] ?? 0), 'use_per_day' => $used[$i->id] ?? 0])->all();
    }
}
