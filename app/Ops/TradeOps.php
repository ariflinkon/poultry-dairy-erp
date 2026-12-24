<?php

namespace App\Ops;

use App\Calc\Calc;
use App\Farm\Ledger;
use App\Farm\Store;
use App\Models\Animal;
use App\Models\Batch;
use App\Models\Item;
use App\Models\Operation;
use App\Models\Party;
use App\Models\StockLot;

/** Buying, selling milk, costs and debts. */
class TradeOps
{
    #[Op('stock.buy', 'buy', [
        'item_id' => 'required|uuid', 'qty' => 'required|integer|min:1', 'cost_p' => 'required|integer|min:0',
        'paid_p' => 'nullable|integer|min:0', 'account' => 'in:'.Pays::FROM, 'party_id' => 'nullable|uuid',
        'lot_no' => 'nullable|string|max:40', 'expires_on' => 'nullable|date_format:Y-m-d',
        // What the same would have cost in cash, and after how many days the dealer wants the money.
        'cash_p' => 'nullable|integer|min:1', 'credit_days' => 'nullable|integer|between:1,1000',
    ])]
    public function buy(Operation $op, array $d, bool $accepted = false): array
    {
        $item = Item::lockForUpdate()->findOr($d['item_id'], fn () => throw new Refused('not_found'));
        if ($item->party_id !== null) {
            throw new Refused('company_item');
        }
        // The purchase stands in one account for a moment, so that cash and credit are split in one place.
        Pays::cost($op, 'buying', [], $d['cost_p'], $d['paid_p'] ?? $d['cost_p'], $d['account'] ?? 'cash', $d['party_id'] ?? null);
        Store::buy($op, $item, $d['qty'], $d['cost_p'], ['buying']);
        StockLot::create(['operation_id' => $op->id, 'item_id' => $item->id, 'party_id' => $d['party_id'] ?? null, 'work_date' => $op->work_date, 'qty' => $d['qty'], 'cost_p' => $d['cost_p']]
            + array_intersect_key($d, array_flip(['lot_no', 'expires_on', 'cash_p', 'credit_days'])));

        return ['in_store' => Ledger::balance('stock', 'store', ['item_id' => $item->id])];
    }

    #[Op('expense.add', 'expense', [
        'kind' => 'required|in:medicine,litter,labour,transport,power,rent,repair,fuel,vet,other', 'amount_p' => 'required|integer|min:1',
        'batch_id' => 'nullable|uuid|prohibits:animal_id', 'animal_id' => 'nullable|uuid', 'note' => 'nullable|string|max:200',
        'paid_p' => 'nullable|integer|min:0', 'account' => 'in:'.Pays::FROM, 'party_id' => 'nullable|uuid',
        // A cost shared by several batches: each gets its part, and the parts add up to the amount. The part without a batch stays with the rest of the farm.
        'shares' => 'array|between:2,50|prohibits:batch_id,animal_id', 'shares.*.batch_id' => 'nullable|uuid|distinct', 'shares.*.weight' => 'required|integer|min:0',
    ])]
    public function expense(Operation $op, array $d, bool $accepted = false): array
    {
        $paid = [$d['amount_p'], $d['paid_p'] ?? $d['amount_p'], $d['account'] ?? 'cash', $d['party_id'] ?? null];
        if (isset($d['shares'])) {
            $parts = Calc::split($d['amount_p'], array_column($d['shares'], 'weight')) ?? throw new Refused('no_shares');
            Pays::cost($op, 'shared', ['grade' => $d['kind']], ...$paid);
            foreach ($d['shares'] as $i => $share) {
                if (! isset($share['batch_id'])) {
                    continue;
                }
                $this->openBatch($share['batch_id']);
                Ledger::move($op, 'money', ['shared', ['grade' => $d['kind']]], ['batch', ['batch_id' => $share['batch_id'], 'grade' => $d['kind']]], $parts[$i]);
            }

            return ['parts_p' => $parts];
        }
        if (isset($d['batch_id'])) {
            $this->openBatch($d['batch_id']);
        } elseif (isset($d['animal_id'])) {
            Animal::findOr($d['animal_id'], fn () => throw new Refused('not_found'));
        }
        $account = isset($d['batch_id']) ? 'batch' : (isset($d['animal_id']) ? 'animal' : 'shared');
        Pays::cost($op, $account, ['batch_id' => $d['batch_id'] ?? null, 'animal_id' => $d['animal_id'] ?? null, 'grade' => $d['kind']], ...$paid);

        return [];
    }

    /** Money that is neither cost nor income: what the owner puts in or takes out, what was there at the start, or from one purse to another. */
    #[Op('purse.move', 'see.money', ['from' => 'required|in:owner,'.Pays::ACCOUNTS, 'to' => 'required|different:from|in:owner,'.Pays::ACCOUNTS, 'amount_p' => 'required|integer|min:1', 'note' => 'nullable|string|max:200'])]
    public function purse(Operation $op, array $d, bool $accepted = false): array
    {
        Ledger::move($op, 'money', [$d['from']], [$d['to']], $d['amount_p']);

        return [];
    }

    #[Op('milk.sell', 'sell', [
        // The slip of the collection centre: its fat, and what it says it will pay.
        'fat_x100' => 'nullable|integer|between:0,2000', 'centre_p' => 'nullable|integer|min:0',
        'ml' => 'required|integer|min:1', 'price_p' => 'required|integer|min:0', 'paid_p' => 'nullable|integer|min:0', 'account' => 'in:'.Pays::FROM, 'party_id' => 'nullable|uuid',
    ])]
    public function milk(Operation $op, array $d, bool $accepted = false): array
    {
        $amount = Calc::amount($d['ml'], $d['price_p']);
        FlockOps::managerLimit($amount);
        Ledger::move($op, 'milk', ['tank'], ['sold'], $d['ml']);
        Pays::income($op, 'milk', [], $amount, $d['paid_p'] ?? $amount, $d['account'] ?? 'cash', $d['party_id'] ?? null);

        return ['amount_p' => $amount, 'left_ml' => Ledger::balance('milk', 'tank')] + (isset($d['centre_p']) ? ['short_p' => $amount - $d['centre_p']] : []);
    }

    #[Op('debt.pay', 'expense', ['party_id' => 'required|uuid', 'way' => 'required|in:give,receive', 'amount_p' => 'required|integer|min:1', 'account' => 'in:'.Pays::ACCOUNTS])]
    public function debt(Operation $op, array $d, bool $accepted = false): array
    {
        Party::findOr($d['party_id'], fn () => throw new Refused('not_found'));
        $about = ['party_id' => $d['party_id']];
        $give = $d['way'] === 'give';
        $balance = Ledger::locked('money', $give ? 'payable' : 'receivable', $about)->qty;
        if ($d['amount_p'] > abs($balance)) {
            throw new Refused('more_than_debt', ['debt' => abs($balance)]);
        }
        $give
            ? Ledger::move($op, 'money', [$d['account'] ?? 'cash'], ['payable', $about], $d['amount_p'])
            : Ledger::move($op, 'money', ['receivable', $about], [$d['account'] ?? 'cash'], $d['amount_p']);

        return ['left_p' => abs($balance) - $d['amount_p']];
    }

    /** What somebody owed on the day when the farm began with the app. No money moves. */
    #[Op('debt.open', 'see.money', ['party_id' => 'required|uuid', 'way' => 'required|in:we_owe,owes_us', 'amount_p' => 'required|integer|min:1', 'note' => 'nullable|string|max:200'])]
    public function oldDebt(Operation $op, array $d, bool $accepted = false): array
    {
        Party::findOr($d['party_id'], fn () => throw new Refused('not_found'));
        $about = ['party_id' => $d['party_id']];
        $d['way'] === 'owes_us'
            ? Ledger::move($op, 'money', ['opening'], ['receivable', $about], $d['amount_p'])
            : Ledger::move($op, 'money', ['payable', $about], ['opening'], $d['amount_p']);

        return [];
    }

    private function openBatch(string $id): void
    {
        if (Batch::findOr($id, fn () => throw new Refused('not_found'))->state === 'closed') {
            throw new NeedsReview('batch_closed');
        }
    }
}
