<?php

namespace App\Ops;

use App\Farm\CurrentFarm;
use App\Farm\Ledger;
use App\Models\AnimalEvent;
use App\Models\Batch;
use App\Models\Membership;
use App\Models\MilkTest;
use App\Models\Operation;
use App\Models\Reading;
use App\Models\StockLot;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;

/** What people decide about entries that wait, and corrections of entries that were wrong. */
class DeskOps
{
    /** Types whose whole effect is in the ledgers, the readings and the rows that Before remembers, so that turning those around undoes them. */
    private const CORRECTABLE = ['batch.daily', 'batch.weigh', 'batch.sell', 'eggs.collect', 'eggs.out', 'milk.record', 'milk.use', 'milk.sell', 'stock.buy', 'expense.add', 'debt.pay', 'debt.open', 'purse.move',
        'herd.feed', 'milk.test', 'animal.weigh', 'animal.score', 'animal.group', 'animal.target', 'animal.sell', 'animal.gone', 'calf.care', 'calf.wean',
        'cow.heat', 'cow.serve', 'cow.check', 'cow.lost', 'cow.calve', 'cow.placenta', 'cow.dry', 'cow.udder',
        'treatment.save', 'treatment.use', 'vaccine.save', 'vaccine.give', 'vaccine.skip', 'herd.care',
        'loan.save', 'loan.pay', 'machine.save', 'partner.move', 'purse.count', 'other.sell', 'debt.offset', 'milk.round', 'feed.mix', 'stock.count', 'plot.cut', 'record.end',
        'visitor.save', 'safety.save', 'isolate.save', 'power.save', 'air.save', 'waste.save', 'inquiry.save', 'sick.save', 'advice.save', 'plot.save', 'silage.save', 'ration.save',
        'recipe.save', 'nutrient.save', 'order.save', 'statement.save', 'customer.save', 'own.save',
        'contract.save', 'contract.give', 'contract.settle', 'visit.save', 'lift.save', 'hand.save', 'attend.save', 'wage.pay', 'ill.save', 'paper.save'];

    /** Only the entry that wrote the name down first. A later change of it is put right by changing it again. */
    private const MADE = ['animal.save', 'item.save', 'party.save'];

    private static function correctable(Operation $old): bool
    {
        return $old->status === 'done' && (in_array($old->type, self::CORRECTABLE, true) || (in_array($old->type, self::MADE, true) && ! empty($old->undo)));
    }

    #[Op('review.decide', 'accept', ['operation_id' => 'required|integer', 'choice' => 'required|in:same,separate,accept,reject'])]
    public function decide(Operation $op, array $d, bool $accepted = false): array
    {
        $waiting = Operation::lockForUpdate()->findOr($d['operation_id'], fn () => throw new Refused('not_found'));
        if ($waiting->status !== 'review') {
            throw new Refused('already_decided');
        }
        // Whoever says yes must be allowed to do it themselves.
        if (! app(CurrentFarm::class)->membership()->can(Desk::types()[$waiting->type][2]->ability)) {
            throw new Refused('not_allowed');
        }
        $twice = ($waiting->result['code'] ?? null) === 'same_or_separate';
        if ($twice !== in_array($d['choice'], ['same', 'separate'], true)) {
            throw new Refused('wrong_choice');
        }
        $op->update(['about_id' => $waiting->id]);
        if ($d['choice'] === 'reject') {
            $waiting->update(['status' => 'reversed']);

            return ['done' => false];
        }
        if ($d['choice'] === 'same') {
            $rest = $this->without($waiting, Operation::findOrFail($waiting->about_id));
            if ($rest === null) {
                $waiting->update(['status' => 'reversed']);

                return ['done' => false];
            }
            // What only the second person wrote, such as the feed, still counts.
            $kept = $waiting->data;
            $waiting->data = $rest;
            $result = Desk::accept($waiting);
            $waiting->update(['data' => $kept]);

            return ['done' => true, 'result' => $result];
        }

        return ['done' => true, 'result' => Desk::accept($waiting)];
    }

    /** The second entry without the parts that the first one has, or null when nothing is left. */
    private function without(Operation $second, Operation $first): ?array
    {
        $data = $second->data;
        if ($second->type === 'milk.record') {
            $known = array_column($first->data['cows'] ?? [], 'animal_id');
            $data['cows'] = array_values(array_filter($data['cows'] ?? [], fn ($c) => ! in_array($c['animal_id'], $known, true)));

            return $data['cows'] === [] ? null : $data;
        }
        $data = array_diff_key($data, array_flip(array_intersect(FlockOps::dailyParts($data), FlockOps::dailyParts($first->data))));

        return FlockOps::dailyParts($data) === [] && ! isset($data['temp_c10']) ? null : $data;
    }

    /** Workers correct their own entry of the same day. Everything else is for those who may accept. */
    public static function mayUndo(Membership $member, Operation $old, string $on): bool
    {
        return self::correctable($old) && $member->can('daily')
            && $member->can(Desk::types()[$old->type][2]->ability)
            && ($member->can('accept') || ($old->user_id === $member->user_id && $old->work_date === $on));
    }

    #[Op('entry.correct', 'daily', ['operation_id' => 'required|integer', 'reason' => 'required|string|min:3|max:200', 'data' => 'nullable|array'])]
    public function correct(Operation $op, array $d, bool $accepted = false): array
    {
        $old = Operation::lockForUpdate()->findOr($d['operation_id'], fn () => throw new Refused('not_found'));
        $member = app(CurrentFarm::class)->membership();
        [$class, $method, $rule] = Desk::types()[$old->type];
        if (! self::correctable($old)) {
            throw new Refused('cannot_correct');
        }
        if (! self::mayUndo($member, $old, $op->work_date)) {
            throw new Refused('not_allowed');
        }
        Desk::unlocked($old->work_date);
        $batch = isset($old->data['batch_id']) ? Batch::lockForUpdate()->find($old->data['batch_id']) : null;
        if ($batch?->state === 'closed') {
            throw new Refused('batch_locked');
        }
        // The correction belongs to the day of the first entry.
        $op->update(['about_id' => $old->id, 'work_date' => $old->work_date]);
        $old->update(['status' => 'reversed']);

        Ledger::reverse($old, $op);
        Before::restore($old);
        foreach ([Reading::class, AnimalEvent::class, MilkTest::class, StockLot::class] as $seen) {
            $seen::where('operation_id', $old->id)->update(['void' => true]);
        }
        $new = null;
        if (isset($d['data'])) {
            $check = Validator::make($d['data'], $rule->rules);
            if ($check->fails()) {
                throw new Refused('bad_data', ['what' => $check->errors()->first()]);
            }
            // The right entry is an entry like any other, so it can be corrected again.
            $new = Operation::create(['uuid' => (string) Str::uuid(), 'type' => $old->type, 'work_date' => $old->work_date, 'data' => $d['data'],
                'data_hash' => hash('sha256', $op->uuid), 'user_id' => $op->user_id, 'client' => $op->client, 'device' => $op->device,
                'device_at' => $op->device_at, 'received_at' => $op->received_at, 'status' => 'done', 'about_id' => $op->id, 'spot' => $old->spot]);
            $new->update(['result' => app($class)->{$method}($new, $check->validated(), accepted: true)]);
        }
        if ($batch) {
            FlockOps::settle($batch->refresh());
        }

        return ['corrected' => $old->id, 'entry' => $new?->id, 'result' => $new?->result];
    }
}
