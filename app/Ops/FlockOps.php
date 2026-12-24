<?php

namespace App\Ops;

use App\Calc\Calc;
use App\Farm\CurrentFarm;
use App\Farm\FlockFigures;
use App\Farm\Holds;
use App\Farm\Ledger;
use App\Farm\License;
use App\Farm\Standards;
use App\Farm\Store;
use App\Farm\Vaccines;
use App\Models\Batch;
use App\Models\BatchPlan;
use App\Models\Farm;
use App\Models\Item;
use App\Models\LedgerLine;
use App\Models\Operation;
use App\Models\Reading;
use App\Models\Record;
use App\Models\Unit;

/** Batches of birds: chicks in, the daily entry, weighing, eggs, sale and the end. */
class FlockOps
{
    #[Op('batch.place', 'batch.open', [
        'id' => 'required|uuid', 'unit_id' => 'required|uuid', 'name' => 'required|string|max:80',
        'kind' => 'required|in:broiler,sonali,layer,cock,duck,quail,turkey,pigeon', 'breed' => 'nullable|string|max:60',
        'bought' => 'required|integer|between:1,1000000', 'free' => 'integer|between:0,100000', 'dead_on_way' => 'integer|between:0,100000',
        'chick_g' => 'nullable|integer|between:1,5000', 'price_p' => 'integer|min:0', 'paid_p' => 'integer|min:0', 'account' => 'in:'.Pays::ACCOUNTS,
        'party_id' => 'nullable|uuid', 'so_far' => 'nullable|array:dead,culled,sold,sold_g,feed_g,cost_p,income_p', 'so_far.*' => 'integer|min:0',
        'before_ready' => 'boolean',
    ])]
    public function place(Operation $op, array $d, bool $accepted = false): array
    {
        $unit = Unit::lockForUpdate()->findOr($d['unit_id'], fn () => throw new Refused('not_found'));
        // A shed that was not cleaned and rested gives a warning; the farmer may still go on.
        if (! in_array($unit->state, ['empty', 'ready', 'running'], true) && ! ($d['before_ready'] ?? false)) {
            throw new Refused('shed_not_ready');
        }
        $placed = $d['bought'] + ($d['free'] ?? 0) - ($d['dead_on_way'] ?? 0);
        if ($placed < 1) {
            throw new Refused('no_birds');
        }
        $gone = $d['so_far'] ?? [];
        License::fits('birds', max(0, $placed - ($gone['dead'] ?? 0) - ($gone['culled'] ?? 0) - ($gone['sold'] ?? 0)));
        License::fits('batches', 1);
        $batch = Batch::create(['id' => $d['id'], 'unit_id' => $unit->id, 'name' => $d['name'], 'kind' => $d['kind'], 'breed' => $d['breed'] ?? null,
            'placed_on' => $op->work_date, 'counted_from' => empty($d['so_far']) ? $op->work_date : max($op->work_date, Calc::dhakaDate($op->received_at->timestamp)),
            'standard_id' => Standards::pick($d['kind'], $d['breed'] ?? null, $op->work_date), 'placed' => $placed, 'chick_g' => $d['chick_g'] ?? null, 'hatchery_id' => $d['party_id'] ?? null, 'state' => 'running']);
        $unit->update(['state' => 'running', 'state_since' => $op->work_date, 'rest_until' => null]);
        Vaccines::plan($op, $batch);
        $about = ['batch_id' => $batch->id];
        Ledger::move($op, 'birds', ['outside', $about], ['shed', $about], $placed);

        $price = $d['bought'] * ($d['price_p'] ?? 0);
        Pays::cost($op, 'batch', $about + ['grade' => 'chick'], $price, $d['paid_p'] ?? $price, $d['account'] ?? 'cash', $d['party_id'] ?? null);

        // A batch that was already running when the farm began with the app: what happened before, in one go.
        $before = $d['so_far'] ?? [];
        foreach (['dead', 'culled', 'sold'] as $way) {
            Ledger::move($op, 'birds', ['shed', $about], [$way, $about], $before[$way] ?? 0);
        }
        Ledger::move($op, 'stock', ['outside'], ['used', $about], $before['feed_g'] ?? 0);
        Ledger::move($op, 'money', ['opening'], ['batch', $about + ['grade' => 'before']], $before['cost_p'] ?? 0);
        Ledger::move($op, 'money', ['income', $about + ['grade' => 'birds']], ['opening'], $before['income_p'] ?? 0);
        $this->read($op, 'sold_g', $before['sold_g'] ?? 0, $batch);
        if (isset($d['chick_g'])) {
            $this->read($op, 'weight', $d['chick_g'], $batch);
        }

        return ['batch' => $batch->id, 'placed' => $placed, 'crowded' => Standards::crowded($unit, $placed)];
    }

    #[Op('batch.daily', 'daily', [
        'batch_id' => 'required|uuid', 'dead' => 'integer|between:0,1000000', 'culled' => 'integer|between:0,1000000',
        'feed' => 'array|max:10', 'feed.*.item_id' => 'required|uuid', 'feed.*.g' => 'required|integer|between:1,1000000000',
        'water_ml' => 'nullable|integer|min:0', 'temp_c10' => 'nullable|integer|between:-100,600', 'note' => 'nullable|string|max:500',
    ])]
    public function daily(Operation $op, array $d, bool $accepted = false): array
    {
        $batch = $this->open($op, $d['batch_id']);
        if (! $accepted) {
            $this->meet($op, "daily:{$batch->id}:{$op->work_date}", self::dailyParts($d));
        }
        $about = ['batch_id' => $batch->id];
        Ledger::move($op, 'birds', ['shed', $about], ['dead', $about], $d['dead'] ?? 0);
        Ledger::move($op, 'birds', ['shed', $about], ['culled', $about], $d['culled'] ?? 0);
        foreach ($d['feed'] ?? [] as $feed) {
            $item = Item::findOr($feed['item_id'], fn () => throw new Refused('not_found'));
            Store::use($op, $item, $feed['g'], 'batch', $about + ['grade' => 'feed']);
        }
        foreach (['water_ml' => 'water', 'temp_c10' => 'temp'] as $field => $metric) {
            if (isset($d[$field])) {
                $this->read($op, $metric, $d[$field], $batch);
            }
        }
        $this->settle($batch);

        return ['left' => Ledger::balance('birds', 'shed', $about)];
    }

    /** @return list<string> the parts of a daily entry that would count twice if two people wrote them */
    public static function dailyParts(array $d): array
    {
        return array_keys(array_filter([
            'dead' => ($d['dead'] ?? 0) > 0, 'culled' => ($d['culled'] ?? 0) > 0, 'feed' => ! empty($d['feed']), 'water_ml' => isset($d['water_ml']),
        ]));
    }

    /** What one could see on the birds that died. A sign is not an illness, and unknown stays unknown. */
    public const SIGNS = ['unknown', 'sudden', 'heat', 'crushed', 'weak', 'legs', 'belly', 'droppings', 'breathing', 'injury', 'predator'];

    /** Belongs to the deaths of that day. Written again, the last one counts. */
    #[Op('batch.signs', 'daily', ['batch_id' => 'required|uuid',
        'signs' => 'required|array:unknown,sudden,heat,crushed,weak,legs,belly,droppings,breathing,injury,predator', 'signs.*' => 'integer|between:0,1000000'])]
    public function signs(Operation $op, array $d, bool $accepted = false): array
    {
        $batch = $this->open($op, $d['batch_id']);
        $dead = (int) LedgerLine::where('ledger', 'birds')->where('account', 'dead')->where('batch_id', $batch->id)->where('work_date', $op->work_date)->sum('qty');
        if (array_sum($d['signs']) > $dead) {
            throw new Refused('more_than_dead', ['dead' => $dead]);
        }

        return ['dead' => $dead];
    }

    /** How the chicks lie under the brooder: that tells more than the thermometer. */
    #[Op('batch.brood', 'daily', ['batch_id' => 'required|uuid', 'sign' => 'required|in:even,huddled,far,side', 'temp_c10' => 'nullable|integer|between:-100,600'])]
    public function brood(Operation $op, array $d, bool $accepted = false): array
    {
        $batch = $this->open($op, $d['batch_id']);
        if (isset($d['temp_c10'])) {
            $this->read($op, 'temp', $d['temp_c10'], $batch);
        }

        return [];
    }

    /** What the farmer decided for this batch. Only what is sent changes. */
    #[Op('batch.set', 'batch.open', [
        'batch_id' => 'required|uuid', 'plan' => 'required|array:widen,light,light_source,lay_months,end_p,rear_p,feed,sell_on',
        // From which day the next kind of feed is given.
        'plan.feed' => 'nullable|array|max:6', 'plan.feed.*' => 'array:day,stage', 'plan.feed.*.day' => 'required|integer|between:1,900|distinct', 'plan.feed.*.stage' => 'required|in:starter,grower,finisher,layer',
        'plan.sell_on' => 'nullable|date_format:Y-m-d',
        'plan.widen' => 'nullable|array|max:20', 'plan.widen.*' => 'integer|between:1,60|distinct',
        'plan.light' => 'nullable|array|max:60', 'plan.light.*' => 'array:day,min', 'plan.light.*.day' => 'required|integer|between:0,900|distinct', 'plan.light.*.min' => 'required|integer|between:0,1440',
        'plan.light_source' => 'nullable|string|max:200',
        'plan.lay_months' => 'nullable|integer|between:1,36', 'plan.end_p' => 'nullable|integer|min:0', 'plan.rear_p' => 'nullable|integer|min:0',
    ])]
    public function set(Operation $op, array $d, bool $accepted = false): array
    {
        $batch = $this->open($op, $d['batch_id']);
        $batch->update(['plan' => array_merge($batch->plan ?? [], $d['plan'])]);

        return ['plan' => $batch->plan];
    }

    #[Op('plan.save', 'batch.open', [
        'id' => 'required|uuid', 'unit_id' => 'nullable|uuid', 'kind' => 'required|in:broiler,sonali,layer,cock,duck,quail,turkey,pigeon', 'title' => 'nullable|string|max:120',
        'birds' => 'required|integer|between:1,1000000', 'place_on' => 'required|date_format:Y-m-d', 'sell_on' => 'required|date_format:Y-m-d|after:place_on', 'cost_p' => 'nullable|integer|min:0',
    ])]
    public function plan(Operation $op, array $d, bool $accepted = false): array
    {
        if (isset($d['unit_id'])) {
            Unit::findOr($d['unit_id'], fn () => throw new Refused('not_found'));
        }

        return ['plan' => BatchPlan::updateOrCreate(['id' => $d['id']], $d)->id];
    }

    #[Op('plan.end', 'batch.open', ['id' => 'required|uuid', 'state' => 'required|in:done,dropped'])]
    public function planEnd(Operation $op, array $d, bool $accepted = false): array
    {
        BatchPlan::findOr($d['id'], fn () => throw new Refused('not_found'))->update(['state' => $d['state']]);

        return [];
    }

    #[Op('batch.weigh', 'weigh', [
        'batch_id' => 'required|uuid', 'weights' => 'required_without:avg_g|array|between:1,2000', 'weights.*' => 'integer|between:1,40000',
        'avg_g' => 'required_without:weights|integer|between:1,40000',
    ])]
    public function weigh(Operation $op, array $d, bool $accepted = false): array
    {
        $batch = $this->open($op, $d['batch_id']);
        $weights = $d['weights'] ?? null;
        $avg = $weights ? Calc::ratio([array_sum($weights)], count($weights)) : $d['avg_g'];
        $this->read($op, 'weight', $avg, $batch);
        $even = null;
        if ($weights && count($weights) >= 10) {
            // Uniformity: how many of the sample are within 10% of the average.
            $near = count(array_filter($weights, fn ($w) => abs($w - $avg) * 10 <= $avg));
            $even = Calc::ratio([$near, 1000], count($weights));
            $this->read($op, 'uniformity', $even, $batch);
        }

        return ['avg_g' => $avg, 'uniformity_x10' => $even];
    }

    #[Op('batch.sell', 'sell', [
        'batch_id' => 'required|uuid', 'birds' => 'required|integer|min:1', 'weight_g' => 'required|integer|min:1', 'price_p' => 'required|integer|min:0',
        // Cage by cage: the full weight and the weight of the empty cage. Together they must be the weight that is paid for.
        'cages' => 'array|max:400', 'cages.*.gross_g' => 'required|integer|between:1,1000000', 'cages.*.empty_g' => 'required|integer|min:0|lt:cages.*.gross_g', 'cages.*.birds' => 'nullable|integer|between:1,500',
        'paid_p' => 'nullable|integer|min:0', 'account' => 'in:'.Pays::ACCOUNTS, 'party_id' => 'nullable|uuid', 'override_reason' => 'nullable|string|min:5|max:300',
    ])]
    public function sell(Operation $op, array $d, bool $accepted = false): array
    {
        $batch = $this->open($op, $d['batch_id']);
        $passed = Holds::check('meat', $op->work_date, 'batch_id', $batch->id, $d['override_reason'] ?? null);
        if (isset($d['cages']) && array_sum(array_map(fn ($c) => $c['gross_g'] - $c['empty_g'], $d['cages'])) !== $d['weight_g']) {
            throw new Refused('cages_differ');
        }
        $amount = Calc::amount($d['weight_g'], $d['price_p']);
        self::managerLimit($amount);
        $about = ['batch_id' => $batch->id];
        Ledger::move($op, 'birds', ['shed', $about], ['sold', $about], $d['birds']);
        Pays::income($op, 'birds', $about, $amount, $d['paid_p'] ?? $amount, $d['account'] ?? 'cash', $d['party_id'] ?? null);
        $this->read($op, 'sold_g', $d['weight_g'], $batch);
        $this->settle($batch);

        return ['amount_p' => $amount, 'left' => Ledger::balance('birds', 'shed', $about), 'override' => $passed];
    }

    #[Op('batch.move', 'batch.open', ['batch_id' => 'required|uuid', 'to_id' => 'required|uuid|different:batch_id', 'birds' => 'required|integer|min:1'])]
    public function move(Operation $op, array $d, bool $accepted = false): array
    {
        $from = $this->open($op, $d['batch_id']);
        $to = $this->open($op, $d['to_id']);
        $before = Ledger::balance('birds', 'shed', ['batch_id' => $from->id]);
        $cost = Ledger::total('money', 'batch', ['batch_id' => $from->id]);
        Ledger::move($op, 'birds', ['shed', ['batch_id' => $from->id]], ['moved', ['batch_id' => $from->id]], $d['birds']);
        Ledger::move($op, 'birds', ['outside', ['batch_id' => $to->id]], ['shed', ['batch_id' => $to->id]], $d['birds']);
        // The birds take their share of the cost with them.
        Ledger::move($op, 'money', ['batch', ['batch_id' => $from->id, 'grade' => 'moved']], ['batch', ['batch_id' => $to->id, 'grade' => 'moved']],
            Calc::ratio([$cost, $d['birds']], $before));
        $to->increment('placed', $d['birds']);
        $this->settle($from);

        return ['left' => $before - $d['birds']];
    }

    #[Op('batch.close', 'batch.close', ['batch_id' => 'required|uuid', 'note' => 'nullable|string|max:500'])]
    public function close(Operation $op, array $d, bool $accepted = false): array
    {
        $batch = $this->open($op, $d['batch_id']);
        if (Ledger::balance('birds', 'shed', ['batch_id' => $batch->id]) !== 0) {
            throw new Refused('birds_left');
        }
        if (Record::where('kind', 'contract')->where('batch_id', $batch->id)->where('open', true)->exists()) {
            throw new Refused('contract_open');
        }
        $figures = FlockFigures::of($batch, $op->work_date);
        $snapshot = $figures + FlockFigures::story($batch) + ['note' => $d['note'] ?? null];
        $batch->update(['state' => 'closed', 'closed_on' => $op->work_date, 'snapshot' => $snapshot]);
        if (! Batch::where('unit_id', $batch->unit_id)->where('state', '!=', 'closed')->exists()) {
            $batch->unit->update(['state' => 'empty', 'state_since' => $op->work_date]);
        }

        return $figures;
    }

    private const GRADES = ['good', 'cracked', 'small', 'dirty'];

    #[Op('eggs.collect', 'daily', ['batch_id' => 'required|uuid', 'good' => 'integer|min:0', 'cracked' => 'integer|min:0', 'small' => 'integer|min:0', 'dirty' => 'integer|min:0'])]
    public function collect(Operation $op, array $d, bool $accepted = false): array
    {
        $batch = $this->open($op, $d['batch_id']);
        foreach (self::GRADES as $grade) {
            $about = ['batch_id' => $batch->id, 'grade' => $grade];
            Ledger::move($op, 'eggs', ['laid', $about], ['store', $about], $d[$grade] ?? 0);
        }

        return ['eggs' => array_sum(array_intersect_key($d, array_flip(self::GRADES)))];
    }

    #[Op('eggs.out', 'sell', [
        'batch_id' => 'required|uuid', 'grade' => 'required|in:good,cracked,small,dirty', 'pieces' => 'required|integer|min:1', 'way' => 'required|in:sold,home,broken',
        'price_p' => 'required_if:way,sold|integer|min:0', 'paid_p' => 'nullable|integer|min:0', 'account' => 'in:'.Pays::ACCOUNTS, 'party_id' => 'nullable|uuid',
        'override_reason' => 'nullable|string|min:5|max:300',
    ])]
    public function eggsOut(Operation $op, array $d, bool $accepted = false): array
    {
        $batch = Batch::findOr($d['batch_id'], fn () => throw new Refused('not_found'));
        $about = ['batch_id' => $batch->id, 'grade' => $d['grade']];
        $passed = $d['way'] === 'broken' ? null : Holds::check('egg', $op->work_date, 'batch_id', $batch->id, $d['override_reason'] ?? null);
        Ledger::move($op, 'eggs', ['store', $about], [$d['way'], $about], $d['pieces']);
        // The price is for 1,000 eggs, so that a price for a hali or a tray keeps its paisa.
        $amount = $d['way'] === 'sold' ? Calc::amount($d['pieces'], $d['price_p']) : 0;
        self::managerLimit($amount);
        Pays::income($op, 'eggs', ['batch_id' => $batch->id], $amount, $d['paid_p'] ?? $amount, $d['account'] ?? 'cash', $d['party_id'] ?? null);

        return ['amount_p' => $amount, 'left' => Ledger::balance('eggs', 'store', $about), 'override' => $passed];
    }

    public static function managerLimit(int $amountP): void
    {
        $farm = app(CurrentFarm::class);
        $limit = $farm->membership()->role === 'manager' ? Farm::findOrFail($farm->id())->setting('manager_sale_limit_p') : null;
        if ($limit !== null && $amountP > $limit) {
            throw new Refused('over_sale_limit');
        }
    }

    private function open(Operation $op, string $id): Batch
    {
        $batch = Batch::lockForUpdate()->findOr($id, fn () => throw new Refused('not_found'));
        FarmOps::reach($batch->unit_id);
        if ($op->work_date < $batch->placed_on) {
            throw new Refused('before_placed');
        }
        if ($batch->state === 'closed') {
            throw new NeedsReview('batch_closed');
        }

        return $batch;
    }

    /** Two phones, the same shed, the same day: neither added up nor thrown away, but asked. The batch row is locked already. */
    private function meet(Operation $op, string $spot, array $parts): void
    {
        $other = Operation::where('spot', $spot)->where('status', 'done')->where('id', '!=', $op->id)->orderBy('id')->get()
            ->first(fn ($o) => ($o->device !== $op->device || $o->user_id !== $op->user_id) && array_intersect($parts, self::dailyParts($o->data)));
        if ($other) {
            throw new NeedsReview('same_or_separate', $other->id, $spot);
        }
        $op->update(['spot' => $spot]);
    }

    private function read(Operation $op, string $metric, int $value, Batch $batch): void
    {
        if ($value !== 0 || $metric !== 'sold_g') {
            Reading::create(['operation_id' => $op->id, 'metric' => $metric, 'batch_id' => $batch->id, 'unit_id' => $batch->unit_id, 'work_date' => $op->work_date, 'value' => $value]);
        }
    }

    /** The state follows the birds. */
    public static function settle(Batch $batch): void
    {
        $about = ['batch_id' => $batch->id];
        $left = Ledger::balance('birds', 'shed', $about);
        $sold = Ledger::balance('birds', 'sold', $about);
        $state = $left === 0 ? 'sold' : ($sold > 0 ? 'selling' : 'running');
        if ($batch->state !== $state) {
            $batch->update(['state' => $state]);
        }
    }
}
