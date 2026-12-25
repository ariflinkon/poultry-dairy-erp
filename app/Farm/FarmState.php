<?php

namespace App\Farm;

use App\Calc\Calc;
use App\Http\Controllers\FilesController;
use App\Http\Controllers\SensorsController;
use App\Http\Controllers\VetLinkController;
use App\Hub\Face;
use App\Models\Animal;
use App\Models\AppSetting;
use App\Models\Batch;
use App\Models\BatchPlan;
use App\Models\Farm;
use App\Models\File;
use App\Models\Hatch;
use App\Models\Item;
use App\Models\LedgerBalance;
use App\Models\LedgerLine;
use App\Models\Membership;
use App\Models\Operation;
use App\Models\Party;
use App\Models\Record;
use App\Models\Share;
use App\Models\StockLot;
use App\Models\Task;
use App\Models\TaskMark;
use App\Models\Treatment;
use App\Models\Unit;
use App\Models\User;
use App\Models\Vaccination;
use Illuminate\Support\Collection;

/** What this person may see of the farm, as one answer. What they may not see is not in it, not even as an empty field. */
final class FarmState
{
    private const MONEY = ['costs_p', 'cost_p', 'income_p', 'profit_p', 'cost_per_kg_p', 'no_loss_price_p', 'rear_p'];

    /** What stands in a small book for those who may see money, and for nobody else. */
    private const PRICED = ['contract' => ['fee_p', 'steps', 'settled', 'ours'], 'hand' => ['pay', 'rate_p', 'bonus_p', 'advance_p', 'paid']];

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
            'farm' => $farm->only('name', 'kinds', 'mode', 'district', 'upazila', 'locked_until', 'sample') + ['settings' => $money ? $farm->settings : array_diff_key($farm->settings ?? [], ['manager_sale_limit_p' => 1])],
            // Everybody in the farm hears that it goes, so that nobody goes on writing into it.
            'erase_at' => $farm->account->erase_at?->timestamp,
            'breeds' => Standards::breeds($farm->kinds),
            'face' => Face::shown(),
        ];
        if (! $member->can('see.production')) {
            return $state;
        }
        $batches = $here(Batch::query())->where('state', '!=', 'closed')->orderBy('placed_on')->get();
        $animals = $here(Animal::query())->whereNotIn('state', HerdBook::GONE)->orderBy('milk_order')->orderBy('name')->get();

        // What the vet wrote with their own key is told apart from what the farm wrote.
        $byVet = Operation::where('type', 'treatment.save')->where('status', 'done')->whereIn('user_id', Membership::where('role', 'vet')->select('user_id'))->get()->pluck('data.id')->all();
        $units = ($own === null ? Unit::query() : Unit::whereIn('id', $own))->orderBy('name')->get()->keyBy('id');
        // Birds of a company are not sold by the farm, so whoever writes the sale has to know it.
        $companies = Record::where('kind', 'contract')->where('open', true)->pluck('party_id', 'batch_id');
        $days = DayBook::flocks($batches->pluck('id')->all(), $today, $money);
        $state += [
            'units' => $units->values()->map->only('id', 'name', 'type', 'inside_id', 'floor', 'length_cm', 'width_cm', 'capacity', 'state', 'state_since', 'rest_until', 'place'),
            'batches' => $batches->map(fn ($b) => $b->only('id', 'unit_id', 'name', 'kind', 'breed', 'state', 'isolated', 'placed_on', 'counted_from', 'standard_id', 'hatchery_id')
                + (isset($companies[$b->id]) ? ['company_id' => $companies[$b->id]] : [])
                + ['plan' => (object) array_diff_key($b->plan ?? [], $money ? [] : ['rear_p' => 1, 'end_p' => 1]), 'lay_weeks' => self::layWeeks($b, $today), 'days' => $days[$b->id] ?? [], 'crowded' => Standards::crowded($units->get($b->unit_id), Ledger::balance('birds', 'shed', ['batch_id' => $b->id])), 'figures' => ['missing_days' => count(Today::missing($b->only('placed_on', 'counted_from') + ['days' => $days[$b->id] ?? []], $today))]
                    + array_diff_key(FlockFigures::of($b, $today), $money ? [] : array_flip(self::MONEY))]),
            'standards' => (object) Standards::rows($batches->pluck('standard_id')->filter()->unique()),
            'milk' => $animals->isEmpty() ? [] : DayBook::milk($today, $own === null ? null : $animals->pluck('id')->all()),
            'items' => self::items($money, $today),
            'tasks' => $here(Task::where('ended', false)->where(fn ($q) => $q->whereNull('animal_id')->orWhereIn('animal_id', $animals->pluck('id')))->when($own !== null, fn ($q) => $q->where(fn ($q) => $q->whereNull('for_id')->orWhere('for_id', $member->id))))->orderBy('due_on')->get()
                ->map->only('id', 'title', 'unit_id', 'batch_id', 'animal_id', 'group', 'for_id', 'due_on', 'time', 'repeat_days'),
            'marks' => TaskMark::where('updated_at', '>', now()->subDays(60))->get()->map->only('task', 'due_on', 'state', 'until'),
            // The portraits of the animals always, of the other photos and notes the newest.
            'files' => $here(File::where('removed', false)->whereNull('part')->where(fn ($q) => $q->where('work_date', '>=', Calc::addDays($today, -30))->orWhereIn('animal_id', $animals->pluck('id'))))->orderByDesc('created_at')->limit(500)->get()
                ->concat(File::where('removed', false)->whereNotNull('part')->whereIn('animal_id', $animals->pluck('id'))->orderByDesc('created_at')->get()->unique(fn ($f) => $f->animal_id.$f->part))
                ->filter(fn ($f) => $f->about_id === null || (($about = FilesController::about($f->about_id)) && FilesController::sees($member, $about)))->values()
                ->map->only('id', 'kind', 'part', 'unit_id', 'batch_id', 'animal_id', 'about_id', 'work_date', 'mime', 'bytes', 'note'),
            'vaccinations' => self::vaccinations($batches->pluck('id')->all(), $animals, $own === null, $today),
            'vaccine_plans' => Vaccines::lists($farm->kinds),
            // Everybody who writes or sells needs the lock, also without a network. Why the medicine was given is for health only.
            'holds' => Treatment::where('state', '!=', 'void')->where(fn ($q) => $q->whereIn('batch_id', $batches->pluck('id'))->orWhereIn('animal_id', $animals->pluck('id')))
                ->get()->map(fn ($t) => $t->only('id', 'batch_id', 'animal_id', 'starts_on', 'last_dose_on', 'meat_days', 'milk_days', 'egg_days', ...($member->can('see.health') ? ['medicine', 'reason', 'dose', 'antibiotic', 'advised_by', 'period_source', 'state'] : []))
                    + ($member->can('see.health') ? ['vet' => in_array($t->id, $byVet, true)] : [])),
        ] + HerdBook::of($animals, $today, $money, $own === null);
        if ($own === null) {
            $state['past'] = Batch::where('state', 'closed')->orderByDesc('closed_on')->orderByDesc('updated_at')->limit(40)->get()
                ->map(fn ($b) => $b->only('id', 'unit_id', 'name', 'kind', 'breed', 'placed_on', 'closed_on', 'hatchery_id') + ['figures' => array_diff_key($b->snapshot, $money ? [] : array_flip(self::MONEY))]);
            $state['plans'] = BatchPlan::where('state', 'open')->orderBy('place_on')->get()->map(fn ($p) => $p->only('id', 'unit_id', 'kind', 'title', 'birds', 'place_on', 'sell_on', ...($money ? ['cost_p'] : [])));
            $state['hatches'] = Hatch::where('set_on', '>', Calc::addDays($today, -400))->orderByDesc('set_on')->get()
                ->map->only('id', 'species', 'name', 'batch_id', 'eggs', 'set_on', 'days', 'check_day', 'clear', 'dead', 'hatched', 'weak', 'checked_on', 'hatched_on');
        }
        // Who sells or buys picks a name. What that person owes is for those who may see debts.
        if ($member->can('sell') || $member->can('buy') || $member->can('see.debts')) {
            $owes = $member->can('see.debts');
            $ages = $owes ? Books::ages($today) : collect();
            $debts = $owes ? LedgerBalance::where('ledger', 'money')->whereIn('account', ['payable', 'receivable'])->get()->groupBy('party_id') : collect();
            $state['parties'] = Party::orderBy('name')->get()->map(fn ($p) => $p->only('id', 'kind', 'name') + (! $owes ? [] : $p->only('phone', 'credit_limit_p')
                + ['we_owe_p' => -(int) $debts->get($p->id)?->firstWhere('account', 'payable')?->qty, 'owes_us_p' => (int) $debts->get($p->id)?->firstWhere('account', 'receivable')?->qty, 'age' => ($ages[$p->id]['leftP'] ?? 0) > 0 ? $ages[$p->id] : null]));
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
        if (in_array(Dealers::KIND, $farm->kinds, true)) {
            $state['clients'] = Dealers::clients($today, $member->can('see.debts'));
        } elseif ($member->can('people')) {
            $state['grants'] = Dealers::given();
        }
        $state['books'] = self::books($member, $own, $today);
        // A price is for those who sell or see the money.
        $state['around'] = array_diff_key(Around::of($farm, $today), $money || $member->can('sell') ? [] : ['market' => 1, 'farmers' => 1]);
        if ($member->can('people')) {
            $state['links'] = Share::where('kind', VetLinkController::KIND)->whereNull('revoked_at')->where('expires_at', '>', now())->orderBy('expires_at')->get()
                ->map(fn ($l) => ['id' => $l->id, 'name' => $l->data['name'], 'until' => Calc::dhakaDate($l->expires_at->timestamp)]);
        }
        if ($member->role === 'owner') {
            $state['may_desk'] = (bool) (License::access()['entitlements']['dealer_panel'] ?? false);
        }
        if ($member->can('batch.open')) {
            $state['room'] = License::room();
        }
        // What the approved lists say, to fill in a form with. Each line carries its source.
        $state['known'] = (object) array_filter(['medicine' => $member->can('treat') ? Lists::known('medicine', $today) : [], 'nutrient' => $member->can('buy') ? Lists::known('nutrient', $today) : []]);
        $state['lessons'] = Lists::lessons($farm->kinds, $today);
        $mine = Channels::mine();
        $state['channels'] = (object) ($member->can('see.debts') && $member->can('sell') ? $mine : array_intersect_key($mine, ['share' => 1]));
        if ($member->can('farm.manage')) {
            $state['support_until'] = $farm->support_until?->isFuture() ? $farm->support_until->timestamp : null;
        }
        $state['help'] = AppSetting::read('general')['support_whatsapp'] ?? null;
        $state['sensors'] = SensorsController::state($own);
        if ($own === null) {
            $state['day'] = DayBook::day($today, $money);
        }
        // The phone works this list out by itself, also without a network. The web takes it from here.
        $state['today_tasks'] = Today::tasks(json_decode(json_encode($state), true));

        return $state;
    }

    /** The small books: what is still open, and what was written in the last months. */
    private static function books(Membership $member, ?array $own, string $today): object
    {
        $sees = fn (string $kind) => self::seesBook($member, $kind);

        return (object) Record::with('batch:id,unit_id', 'animal:id,unit_id')->where('kind', '!=', 'bring')->where(fn ($q) => $q->where('open', true)->orWhere('on', '>=', Calc::addDays($today, -120)))->orderByDesc('on')->orderByDesc('created_at')->limit(1500)->get()
            ->filter(fn ($r) => ($sees($r->kind) || ($r->kind === 'ill' && $r->user_id === $member->user_id)) && ($own === null || ($unit = $r->unit_id ?? $r->batch?->unit_id ?? $r->animal?->unit_id) === null || in_array($unit, $own, true)))
            ->map(fn ($r) => ['kind' => $r->kind] + $r->only('id', 'on', 'until', 'open', 'unit_id', 'batch_id', 'animal_id', 'party_id') + ($member->can('see.money') ? $r->data : array_diff_key($r->data, array_flip(self::PRICED[$r->kind] ?? []))))->groupBy('kind')->map->values()->all();
    }

    public static function seesBook(Membership $member, string $kind): bool
    {
        return match ($kind) {
            'loan', 'machine', 'partner', 'own' => $member->can('see.money'),
            'statement' => $member->can('see.debts'), 'customer' => $member->can('sell'), 'order', 'recipe', 'nutrient', 'contract' => $member->can('buy') || $member->can('see.money'),
            'hand' => $member->can('accept') || $member->can('see.money'), 'attend' => $member->can('accept') || $member->can('see.money'), 'ill' => $member->can('accept'), 'paper' => $member->can('farm.manage'),
            'sick', 'inquiry', 'advice' => $member->can('see.health') || $member->can('look'), default => true,
        };
    }

    private static function vaccinations(array $batches, Collection $animals, bool $all, string $today): array
    {
        return Vaccination::where(fn ($q) => $q->whereIn('batch_id', $batches)->orWhereIn('animal_id', $animals->pluck('id'))->when($all, fn ($q) => $q->orWhereNotNull('species')))
            ->where(fn ($q) => $q->where('state', 'due')->orWhereNotNull('batch_id')->orWhere('done_on', '>=', Calc::addDays($today, -400)))->orderBy('due_on')->orderBy('id')->get()
            ->map->only('id', 'batch_id', 'animal_id', 'species', 'name', 'way', 'due_on', 'until_on', 'repeat_days', 'source', 'state', 'done_on', 'count', 'vials', 'item_id', 'lot_no', 'expires_on', 'cold', 'given_by', 'reason')->all();
    }

    private static function layWeeks(Batch $batch, string $today): array
    {
        $from = LedgerLine::where('ledger', 'eggs')->where('account', 'laid')->where('batch_id', $batch->id)->min('work_date');

        return $from === null ? [] : DayBook::layWeeks($batch->id, $batch->placed_on, $from, $today);
    }

    /** @return list<string> */
    private static function abilities(Membership $member): array
    {
        return array_values(array_filter(array_unique(array_merge(...array_values(config('roles')))), fn ($a) => $member->can($a)));
    }

    /** The first day on which something that is still in store spoils. What came first is used first, so the newest deliveries are left. */
    private static function spoils(?Collection $lots, int $left): ?string
    {
        $first = null;
        foreach ($lots ?? [] as $lot) {
            if ($left <= 0) {
                break;
            }
            $left -= $lot->qty;
            $first = $lot->expires_on === null ? $first : min($first ?? $lot->expires_on, $lot->expires_on);
        }

        return $first;
    }

    private static function items(bool $money, string $today): array
    {
        $stock = LedgerBalance::where('ledger', 'stock')->where('account', 'store')->pluck('qty', 'item_id');

        $worth = $money ? LedgerBalance::where('ledger', 'money')->where('account', 'store')->pluck('qty', 'item_id') : [];
        $used = DayBook::usePerDay($today);
        $lots = StockLot::where('void', false)->orderByDesc('work_date')->orderByDesc('id')->get()->groupBy('item_id');

        return Item::orderBy('name')->get()->map(fn ($i) => $i->only('id', 'kind', 'name', 'maker', 'stage', 'pack', 'cold', 'low_qty', 'party_id', ...($money ? ['price_p'] : [])) + ($money ? ['value_p' => (int) ($worth[$i->id] ?? 0)] : []) + ['in_store' => (int) ($stock[$i->id] ?? 0), 'use_per_day' => $used[$i->id] ?? 0, 'expires_on' => self::spoils($lots->get($i->id), (int) ($stock[$i->id] ?? 0))])->all();
    }
}
