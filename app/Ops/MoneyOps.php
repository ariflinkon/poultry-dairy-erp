<?php

namespace App\Ops;

use App\Calc\Calc;
use App\Farm\CurrentFarm;
use App\Farm\Ledger;
use App\Farm\Store;
use App\Models\Batch;
use App\Models\Farm;
use App\Models\Item;
use App\Models\Operation;
use App\Models\Party;
use App\Models\Record;

/** Loans, machines, partners, the count at the end of the day, other sales, mixing feed and counting the store. */
class MoneyOps
{
    #[Op('loan.save', 'see.money', [
        'id' => 'required|uuid', 'party_id' => 'required|uuid', 'amount_p' => 'required|integer|min:1', 'account' => 'in:'.Pays::ACCOUNTS, 'before' => 'boolean', 'note' => 'nullable|string|max:200',
        'dues' => 'array|max:240', 'dues.*.on' => 'required|date_format:Y-m-d', 'dues.*.p' => 'required|integer|min:1',
    ])]
    public function loan(Operation $op, array $d, bool $accepted = false): array
    {
        self::fresh($d['id']);
        RecordOps::keep($op, 'loan', $d + ['paid_p' => 0, 'interest_p' => 0]);
        // A loan from before the app brought no money now; it only is a debt.
        Ledger::move($op, 'money', ['loan', ['party_id' => $d['party_id']]], [($d['before'] ?? false) ? 'opening' : ($d['account'] ?? 'cash')], $d['amount_p']);

        return ['left_p' => $d['amount_p']];
    }

    #[Op('loan.pay', 'see.money', ['id' => 'required|uuid', 'amount_p' => 'required|integer|min:1', 'interest_p' => 'nullable|integer|min:0|lte:amount_p', 'account' => 'in:'.Pays::ACCOUNTS])]
    public function loanPay(Operation $op, array $d, bool $accepted = false): array
    {
        $loan = $this->record($d['id'], 'loan');
        $interest = $d['interest_p'] ?? 0;
        $part = $d['amount_p'] - $interest;
        $left = $loan->data['amount_p'] - $loan->data['paid_p'] - $part;
        if ($left < 0) {
            throw new Refused('more_than_debt', ['debt' => $left + $part]);
        }
        $from = [$d['account'] ?? 'cash'];
        Ledger::move($op, 'money', $from, ['loan', ['party_id' => $loan->party_id]], $part);
        Ledger::move($op, 'money', $from, ['shared', ['grade' => 'interest']], $interest);
        Before::change($op, $loan, ['open' => $left > 0, 'data' => ['paid_p' => $loan->data['paid_p'] + $part, 'interest_p' => $loan->data['interest_p'] + $interest] + $loan->data]);

        return ['left_p' => $left];
    }

    /** A machine or a building is no cost of one day: it wears over the months the farmer gives. */
    #[Op('machine.save', 'see.money', [
        'id' => 'required|uuid', 'name' => 'required|string|max:120', 'what' => 'required|in:machine,building,vehicle,other', 'price_p' => 'required|integer|min:1', 'months' => 'required|integer|between:1,600', 'end_p' => 'nullable|integer|min:0|lte:price_p', 'unit_id' => 'nullable|uuid',
        'before' => 'boolean', 'paid_p' => 'nullable|integer|min:0', 'account' => 'in:'.Pays::ACCOUNTS, 'party_id' => 'nullable|uuid',
    ])]
    public function machine(Operation $op, array $d, bool $accepted = false): array
    {
        self::fresh($d['id']);
        RecordOps::keep($op, 'machine', $d);
        ($d['before'] ?? false)
            ? Ledger::move($op, 'money', ['opening'], ['asset', ['grade' => 'machine']], $d['price_p'])
            : Pays::cost($op, 'asset', ['grade' => 'machine'], $d['price_p'], $d['paid_p'] ?? $d['price_p'], $d['account'] ?? 'cash', $d['party_id'] ?? null);

        return ['record' => $d['id']];
    }

    #[Op('partner.save', 'farm.manage', ['id' => 'required|uuid', 'name' => 'required|string|max:120', 'share_x100' => 'required|integer|between:0,10000', 'open' => 'boolean'])]
    public function partner(Operation $op, array $d, bool $accepted = false): array
    {
        $old = Record::lockForUpdate()->find($d['id']);
        $others = Record::where('kind', 'partner')->where('open', true)->where('id', '!=', $d['id'])->get()->sum('data.share_x100');
        if (($d['open'] ?? true) && $others + $d['share_x100'] > 10000) {
            throw new Refused('shares_over', ['left' => intdiv(10000 - $others, 100)]);
        }

        return RecordOps::keep($op, 'partner', $d + ['in_p' => $old?->data['in_p'] ?? 0, 'out_p' => $old?->data['out_p'] ?? 0]);
    }

    #[Op('partner.move', 'farm.manage', ['id' => 'required|uuid', 'way' => 'required|in:in,out', 'amount_p' => 'required|integer|min:1', 'account' => 'in:'.Pays::ACCOUNTS])]
    public function partnerMove(Operation $op, array $d, bool $accepted = false): array
    {
        $partner = $this->record($d['id'], 'partner');
        [$owner, $purse] = [['owner'], [$d['account'] ?? 'cash']];
        $d['way'] === 'in' ? Ledger::move($op, 'money', $owner, $purse, $d['amount_p']) : Ledger::move($op, 'money', $purse, $owner, $d['amount_p']);
        Before::change($op, $partner, ['data' => ["{$d['way']}_p" => $partner->data["{$d['way']}_p"] + $d['amount_p']] + $partner->data]);

        return [];
    }

    /** What is really in the purse at the end of the day. A difference is written and never hidden. */
    #[Op('purse.count', 'see.money', ['account' => 'required|in:'.Pays::ACCOUNTS, 'counted_p' => 'required|integer|min:0', 'note' => 'nullable|string|max:200'])]
    public function count(Operation $op, array $d, bool $accepted = false): array
    {
        $difference = $d['counted_p'] - Ledger::locked('money', $d['account'])->qty;
        Ledger::move($op, 'money', ['shared', ['grade' => 'count']], [$d['account']], $difference);

        return ['difference_p' => $difference];
    }

    #[Op('other.sell', 'sell', [
        'what' => 'required|in:dung,litter,bags,grass,other', 'amount_p' => 'required|integer|min:1', 'paid_p' => 'nullable|integer|min:0', 'account' => 'in:'.Pays::ACCOUNTS, 'party_id' => 'nullable|uuid',
        'batch_id' => 'nullable|uuid', 'qty' => 'nullable|integer|min:1', 'note' => 'nullable|string|max:200',
    ])]
    public function other(Operation $op, array $d, bool $accepted = false): array
    {
        FlockOps::managerLimit($d['amount_p']);
        if (isset($d['batch_id']) && Batch::findOr($d['batch_id'], fn () => throw new Refused('not_found'))->state === 'closed') {
            throw new NeedsReview('batch_closed');
        }
        Pays::income($op, $d['what'], ['batch_id' => $d['batch_id'] ?? null], $d['amount_p'], $d['paid_p'] ?? $d['amount_p'], $d['account'] ?? 'cash', $d['party_id'] ?? null);

        return ['amount_p' => $d['amount_p']];
    }

    /** The dealer took birds: what they owe us goes off what we owe them. */
    #[Op('debt.offset', 'expense', ['party_id' => 'required|uuid', 'amount_p' => 'required|integer|min:1'])]
    public function offset(Operation $op, array $d, bool $accepted = false): array
    {
        Party::findOr($d['party_id'], fn () => throw new Refused('not_found'));
        $about = ['party_id' => $d['party_id']];
        $most = min(-Ledger::locked('money', 'payable', $about)->qty, Ledger::locked('money', 'receivable', $about)->qty);
        if ($d['amount_p'] > $most) {
            throw new Refused('more_than_debt', ['debt' => max(0, $most)]);
        }
        Ledger::move($op, 'money', ['receivable', $about], ['payable', $about], $d['amount_p']);

        return [];
    }

    /** The round of one milking: every house its milk, on its own account until the bill of the month. */
    #[Op('milk.round', 'sell', ['session' => 'required|in:am,pm', 'lines' => 'required|array|between:1,300', 'lines.*.party_id' => 'required|uuid|distinct', 'lines.*.ml' => 'required|integer|between:0,1000000', 'lines.*.price_p' => 'required|integer|min:0'])]
    public function round(Operation $op, array $d, bool $accepted = false): array
    {
        if (! $accepted) {
            $op->update(['spot' => $spot = "round:{$op->work_date}:{$d['session']}"]);
            if ($other = Operation::where('spot', $spot)->where('status', 'done')->where('id', '!=', $op->id)->first()) {
                throw new NeedsReview('same_or_separate', $other->id, $spot);
            }
        }
        $sum = 0;
        foreach ($d['lines'] as $line) {
            $amount = Calc::amount($line['ml'], $line['price_p']);
            Ledger::move($op, 'milk', ['tank'], ['sold', ['party_id' => $line['party_id']]], $line['ml']);
            Pays::income($op, 'milk', [], $amount, 0, 'cash', $line['party_id']);
            $sum += $amount;
        }
        FlockOps::managerLimit($sum);

        return ['amount_p' => $sum, 'left_ml' => Ledger::balance('milk', 'tank')];
    }

    /** Ingredients go out of the store, mixed feed comes in, at what it really cost. */
    #[Op('feed.mix', 'buy', [
        'item_id' => 'required|uuid', 'made_g' => 'required|integer|between:1,1000000000', 'lines' => 'required|array|between:1,30', 'lines.*.item_id' => 'required|uuid|distinct|different:item_id', 'lines.*.g' => 'required|integer|between:1,1000000000',
        'extra_p' => 'nullable|integer|min:0', 'account' => 'in:'.Pays::ACCOUNTS,
    ])]
    public function mix(Operation $op, array $d, bool $accepted = false): array
    {
        $made = $this->item($d['item_id']);
        if ($d['made_g'] > array_sum(array_column($d['lines'], 'g'))) {
            throw new Refused('more_than_mixed');
        }
        $cost = $d['extra_p'] ?? 0;
        Ledger::move($op, 'money', [$d['account'] ?? 'cash'], ['mixing'], $cost);
        foreach ($d['lines'] as $line) {
            $cost += Store::take($op, $this->item($line['item_id']), $line['g'], ['mixed'], ['mixing']);
        }
        Store::buy($op, $made, $d['made_g'], $cost, ['mixing'], 'mixed');

        return ['cost_p' => $cost, 'kg_p' => $made->price_p];
    }

    /** What really is in the store (F071). What is missing is a loss of the farm and not feed that some batch ate. */
    #[Op('stock.count', 'buy', ['item_id' => 'required|uuid', 'counted' => 'required|integer|min:0', 'why' => 'nullable|in:wet,rats,torn,unknown,expired,wrong', 'note' => 'nullable|string|max:200'])]
    public function stock(Operation $op, array $d, bool $accepted = false): array
    {
        $item = $this->item($d['item_id']);
        $missing = Ledger::locked('stock', 'store', ['item_id' => $item->id])->qty - $d['counted'];
        if ($missing > 0) {
            Store::take($op, $item, $missing, ['lost', ['item_id' => $item->id]], ['shared', ['grade' => 'lost', 'item_id' => $item->id]]);
        } elseif ($missing < 0) {
            Store::found($op, $item, -$missing);
        }

        return ['missing' => $missing];
    }

    #[Op('plot.cut', 'daily', ['id' => 'required|uuid', 'g' => 'required|integer|between:1,1000000000'])]
    public function cut(Operation $op, array $d, bool $accepted = false): array
    {
        $plot = $this->record($d['id'], 'plot');
        if (isset($plot->data['item_id'])) {
            // Own grass was paid for as seed, water and labour already, so it comes into the store without a price of its own.
            Store::grown($op, $this->item($plot->data['item_id']), $d['g']);
        }
        $next = isset($plot->data['cut_days']) ? Calc::addDays($op->work_date, $plot->data['cut_days']) : null;
        Before::change($op, $plot, ['until' => $next, 'data' => ['cuts' => [...$plot->data['cuts'] ?? [], ['on' => $op->work_date, 'g' => $d['g']]]] + $plot->data]);

        return ['next_on' => $next];
    }

    /** Closes the books up to a day (F116). Nothing on or before it changes any more. */
    #[Op('month.lock', 'month.lock', ['until' => 'required|date_format:Y-m-d'])]
    public function lock(Operation $op, array $d, bool $accepted = false): array
    {
        $farm = Farm::lockForUpdate()->findOrFail(app(CurrentFarm::class)->id());
        if ($d['until'] >= $op->work_date) {
            throw new Refused('future_day');
        }
        if ($farm->locked_until !== null && $d['until'] <= $farm->locked_until) {
            throw new Refused('already_locked', ['until' => $farm->locked_until]);
        }
        $farm->update(['locked_until' => $d['until']]);

        return ['locked_until' => $d['until']];
    }

    #[Op('month.open', 'farm.manage', ['until' => 'nullable|date_format:Y-m-d', 'reason' => 'required|string|min:5|max:300'])]
    public function open(Operation $op, array $d, bool $accepted = false): array
    {
        Farm::whereKey(app(CurrentFarm::class)->id())->update(['locked_until' => $d['until'] ?? null]);

        return ['locked_until' => $d['until'] ?? null];
    }

    private static function fresh(string $id): void
    {
        if (Record::find($id)) {
            throw new Refused('id_taken');
        }
    }

    private function record(string $id, string $kind): Record
    {
        return Record::where('kind', $kind)->lockForUpdate()->findOr($id, fn () => throw new Refused('not_found'));
    }

    private function item(string $id): Item
    {
        return Item::lockForUpdate()->findOr($id, fn () => throw new Refused('not_found'));
    }
}
