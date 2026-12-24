<?php

namespace App\Ops;

use App\Farm\Ledger;
use App\Models\Batch;
use App\Models\Operation;
use App\Models\Record;

/** Who is paid for work, on which days they came, what they got, and what keeps them safe (F131, F136, F138). */
class StaffOps
{
    /** Somebody who is paid. Whether they have a key to the app is another matter. */
    #[Op('hand.save', 'people', [
        'id' => 'required|uuid', 'name' => 'required|string|max:120', 'phone' => 'nullable|string|max:20', 'work' => 'nullable|string|max:120',
        'pay' => 'required|in:month,day', 'rate_p' => 'required|integer|between:1,100000000', 'from' => 'required|date_format:Y-m-d', 'bonus_p' => 'nullable|integer|min:0', 'note' => 'nullable|string|max:200', 'open' => 'boolean',
    ])]
    public function hand(Operation $op, array $d, bool $accepted = false): array
    {
        return RecordOps::keep($op, 'hand', $d);
    }

    /** Who came on one day: 2 a whole day, 1 half of it, 0 away. There is one line for a day, whoever writes it. */
    #[Op('attend.save', 'accept', ['id' => 'required|uuid', 'marks' => 'required|array|between:1,300', 'marks.*' => 'integer|between:0,2'])]
    public function attend(Operation $op, array $d, bool $accepted = false): array
    {
        $known = Record::where('kind', 'hand')->whereIn('id', array_keys($d['marks']))->count();
        if ($known !== count($d['marks'])) {
            throw new Refused('not_found');
        }
        $marks = array_map(intval(...), $d['marks']);
        $day = Record::where('kind', 'attend')->where('on', $op->work_date)->lockForUpdate()->first();
        if ($day === null) {
            return RecordOps::keep($op, 'attend', ['id' => $d['id'], 'marks' => $marks], open: false);
        }
        Before::change($op, $day, ['data' => ['marks' => $marks + $day->data['marks']]]);

        return ['record' => $day->id];
    }

    /**
     * Money for a worker. An advance is no cost yet: it stays open until it goes off a wage. A wage or a bonus is a cost in
     * full, also the part that was handed over earlier.
     */
    #[Op('wage.pay', 'see.money', [
        'id' => 'required|uuid', 'what' => 'required|in:wage,advance,bonus', 'amount_p' => 'required|integer|min:1', 'less_p' => 'nullable|integer|min:0|lte:amount_p|prohibited_if:what,advance',
        'month' => ['required_if:what,wage', 'nullable', 'regex:/^\d{4}-(0[1-9]|1[0-2])$/'], 'batch_id' => 'nullable|uuid|prohibited_unless:what,bonus', 'account' => 'in:'.Pays::ACCOUNTS, 'note' => 'nullable|string|max:200',
    ])]
    public function pay(Operation $op, array $d, bool $accepted = false): array
    {
        $hand = Record::where('kind', 'hand')->lockForUpdate()->findOr($d['id'], fn () => throw new Refused('not_found'));
        $purse = [$d['account'] ?? 'cash'];
        $open = $hand->data['advance_p'] ?? 0;
        $less = $d['less_p'] ?? 0;
        if ($less > $open) {
            throw new Refused('more_than_advance', ['advance' => $open]);
        }
        if ($d['what'] === 'advance') {
            Ledger::move($op, 'money', $purse, ['advance'], $d['amount_p']);
            $open += $d['amount_p'];
        } else {
            $batch = isset($d['batch_id']) ? Batch::findOr($d['batch_id'], fn () => throw new Refused('not_found')) : null;
            // The result of a closed batch is settled. What is paid for it later belongs to the farm.
            $cost = $batch && $batch->state !== 'closed' ? ['batch', ['batch_id' => $batch->id, 'grade' => 'labour']] : ['shared', ['grade' => 'labour']];
            Ledger::move($op, 'money', $purse, $cost, $d['amount_p'] - $less);
            Ledger::move($op, 'money', ['advance'], $cost, $less);
            $open -= $less;
        }
        $line = array_intersect_key($d, ['what' => 1, 'amount_p' => 1, 'less_p' => 1, 'month' => 1, 'batch_id' => 1]) + ['on' => $op->work_date];
        Before::change($op, $hand, ['data' => ['advance_p' => $open, 'paid' => array_slice([...$hand->data['paid'] ?? [], $line], -120)] + $hand->data]);

        return ['advance_p' => $open];
    }

    /** Somebody who works with the animals is ill (F138). Only the owner, the manager and who wrote it read this. */
    #[Op('ill.save', 'daily', ['id' => 'required|uuid', 'who' => 'required|string|max:120', 'fever' => 'required|boolean', 'near' => 'nullable|boolean', 'told' => 'nullable|string|max:120', 'note' => 'nullable|string|max:300', 'open' => 'boolean'])]
    public function ill(Operation $op, array $d, bool $accepted = false): array
    {
        return RecordOps::keep($op, 'ill', $d);
    }

    /** A paper of the farm with the day on which it ends (F131). */
    #[Op('paper.save', 'farm.manage', [
        'id' => 'required|uuid', 'what' => 'required|in:registration,licence,permit,insurance,test,other', 'name' => 'required|string|max:120', 'number' => 'nullable|string|max:80', 'office' => 'nullable|string|max:160',
        'given_on' => 'nullable|date_format:Y-m-d', 'until' => 'nullable|date_format:Y-m-d', 'note' => 'nullable|string|max:300', 'open' => 'boolean',
    ])]
    public function paper(Operation $op, array $d, bool $accepted = false): array
    {
        return RecordOps::keep($op, 'paper', $d);
    }
}
