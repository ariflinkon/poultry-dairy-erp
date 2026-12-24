<?php

namespace App\Ops;

use App\Calc\Calc;
use App\Farm\FlockFigures;
use App\Farm\Ledger;
use App\Models\Batch;
use App\Models\Item;
use App\Models\Operation;
use App\Models\Party;
use App\Models\Record;
use Ramsey\Uuid\Uuid;

/** Birds of a company, reared for a fee (F120, F121). Its chicks and its feed are no cost of the farm. */
class ContractOps
{
    #[Op('contract.save', 'see.money', [
        'id' => 'required|uuid', 'batch_id' => 'required|uuid', 'party_id' => 'required|uuid', 'fee_p' => 'required|integer|between:0,100000',
        // Under a mark a bonus, over a mark a cut, for each kilogram: FCR in hundredths, deaths in tenths of a percent.
        'steps' => 'array|max:12', 'steps.*.what' => 'required|in:fcr,death', 'steps.*.way' => 'required|in:under,over', 'steps.*.at' => 'required|integer|between:1,1000', 'steps.*.p' => 'required|integer|between:1,100000',
        'note' => 'nullable|string|max:300', 'open' => 'boolean',
    ])]
    public function save(Operation $op, array $d, bool $accepted = false): array
    {
        if (Record::where('kind', 'contract')->where('batch_id', $d['batch_id'])->where('open', true)->where('id', '!=', $d['id'])->exists()) {
            throw new Refused('contract_there');
        }

        return RecordOps::keep($op, 'contract', $d);
    }

    /** What the company brought, or took back. It lies in the store under its own name and has no price, so it never mixes with what the farm bought. */
    #[Op('contract.give', 'buy', ['id' => 'required|uuid', 'way' => 'required|in:in,back', 'kind' => 'required|in:feed,medicine', 'name' => 'required|string|max:80', 'qty' => 'required|integer|between:1,1000000000'])]
    public function give(Operation $op, array $d, bool $accepted = false): array
    {
        $contract = self::open($d['id']);
        FarmOps::reach($contract->batch->unit_id);
        $item = Item::firstOrCreate(['id' => self::itemId($contract->id, $d['kind'], $d['name'])], ['kind' => $d['kind'], 'name' => $d['name'], 'maker' => Party::find($contract->party_id)?->name, 'party_id' => $contract->party_id, 'price_p' => 0]);
        $store = ['store', ['item_id' => $item->id]];
        if ($d['way'] === 'back' && Ledger::locked('stock', ...$store)->qty < $d['qty']) {
            throw new Refused('not_enough_stock', ['have' => Ledger::balance('stock', ...$store)]);
        }
        Ledger::move($op, 'stock', $d['way'] === 'in' ? ['company'] : $store, $d['way'] === 'in' ? $store : ['company'], $d['qty']);
        Before::change($op, $contract, ['data' => ['gave' => [...$contract->data['gave'] ?? [], ['on' => $op->work_date] + array_diff_key($d, ['id' => 1])]] + $contract->data]);

        return ['item' => $item->id];
    }

    public static function itemId(string $contract, string $kind, string $name): string
    {
        return Uuid::uuid5($contract, "$kind:".trim($name))->toString();
    }

    /** The account of the company. Its figures are kept beside our own, and what it pays is the income of the batch. */
    #[Op('contract.settle', 'see.money', [
        'id' => 'required|uuid', 'birds' => 'nullable|integer|between:0,1000000', 'weight_g' => 'required|integer|between:1,4000000000', 'feed_g' => 'nullable|integer|between:0,4000000000',
        'fee_p' => 'required|integer|min:0', 'bonus_p' => 'nullable|integer|min:0', 'cut_p' => 'nullable|integer|min:0', 'paid_p' => 'nullable|integer|min:0', 'account' => 'in:'.Pays::ACCOUNTS, 'note' => 'nullable|string|max:300',
    ])]
    public function settle(Operation $op, array $d, bool $accepted = false): array
    {
        $contract = self::open($d['id']);
        $batch = Batch::lockForUpdate()->findOrFail($contract->batch_id);
        if (Ledger::balance('birds', 'shed', ['batch_id' => $batch->id]) !== 0) {
            throw new Refused('birds_left');
        }
        $ours = self::ours($contract, $batch, $op->work_date);
        $amount = $d['fee_p'] + ($d['bonus_p'] ?? 0) - ($d['cut_p'] ?? 0);
        $about = ['batch_id' => $batch->id];
        $amount >= 0
            ? Pays::income($op, 'contract', $about, $amount, $d['paid_p'] ?? $amount, $d['account'] ?? 'cash', $contract->party_id)
            : Pays::cost($op, 'batch', $about + ['grade' => 'contract'], -$amount, $d['paid_p'] ?? 0, $d['account'] ?? 'cash', $contract->party_id);
        Before::change($op, $contract, ['open' => false, 'data' => ['settled' => ['on' => $op->work_date, 'amount_p' => $amount] + array_diff_key($d, ['id' => 1, 'account' => 1]), 'ours' => $ours] + $contract->data]);

        return ['amount_p' => $amount, 'ours' => $ours];
    }

    /** By our own book: what was sold, what the company brought, and what its rules make of that. */
    public static function ours(Record $contract, Batch $batch, string $today): array
    {
        $f = $batch->state === 'closed' ? $batch->snapshot : FlockFigures::of($batch, $today);
        $weight = $f['sold_g'] + $f['live_g'];
        $pay = Calc::contractPay($weight, $contract->data['fee_p'], $f['fcr_x100'], $f['death_x10'], $contract->data['steps'] ?? []);
        $gave = array_sum(array_map(fn ($g) => $g['kind'] === 'feed' ? ($g['way'] === 'in' ? $g['qty'] : -$g['qty']) : 0, $contract->data['gave'] ?? []));

        return ['birds' => $f['sold'] + $f['left'], 'weight_g' => $weight, 'feed_g' => $gave, 'fee_p' => $pay['feeP'], 'bonus_p' => $pay['bonusP'], 'cut_p' => $pay['cutP'], 'amount_p' => $pay['totalP']];
    }

    private static function open(string $id): Record
    {
        $contract = Record::lockForUpdate()->findOr($id, fn () => throw new Refused('not_found'));

        return $contract->kind === 'contract' && $contract->open ? $contract : throw new Refused($contract->kind === 'contract' ? 'contract_over' : 'not_found');
    }
}
