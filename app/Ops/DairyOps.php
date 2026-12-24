<?php

namespace App\Ops;

use App\Farm\Holds;
use App\Farm\Ledger;
use App\Farm\License;
use App\Models\Animal;
use App\Models\Calving;
use App\Models\MilkTest;
use App\Models\Operation;
use App\Models\Party;
use App\Models\Unit;

/** Cows and their milk. */
class DairyOps
{
    #[Op('animal.save', 'batch.open', [
        'id' => 'required|uuid', 'species' => 'required|in:cow,buffalo,goat,sheep', 'sex' => 'required|in:f,m', 'unit_id' => 'nullable|uuid',
        'name' => 'required_without:tag|nullable|string|max:60', 'tag' => 'nullable|string|max:40', 'chip' => 'nullable|string|max:40', 'breed' => 'nullable|string|max:60',
        'born_on' => 'nullable|date_format:Y-m-d', 'mother_id' => 'nullable|uuid', 'father' => 'nullable|string|max:80',
        'state' => 'required|in:calf,heifer,open,milking,dry,bull', 'milk_order' => 'nullable|integer|between:0,60000',
        // How often she calved before she was written down here, and when the last time was.
        'calved_on' => 'nullable|date_format:Y-m-d', 'lactation' => 'nullable|integer|between:0,20',
        'price_p' => 'nullable|integer|min:0', 'paid_p' => 'nullable|integer|min:0', 'account' => 'in:'.Pays::ACCOUNTS, 'party_id' => 'nullable|uuid',
    ])]
    public function animal(Operation $op, array $d, bool $accepted = false): array
    {
        foreach (['unit_id' => Unit::class, 'mother_id' => Animal::class] as $field => $model) {
            if (isset($d[$field])) {
                $model::findOr($d[$field], fn () => throw new Refused('not_found'));
            }
        }
        $price = $d['price_p'] ?? 0;
        $money = array_intersect_key($d, array_flip(['price_p', 'paid_p', 'account', 'party_id']));
        $old = Animal::lockForUpdate()->find($d['id']);
        $row = array_diff_key($d, $money);
        if ($old) {
            // The state of an animal changes through what happens to it, not in the form.
            unset($row['state']);
            if (Calving::where('animal_id', $old->id)->exists()) {
                unset($row['calved_on'], $row['lactation']);
            }
            $old->update($row);
        } else {
            License::fits('cattle', 1);
            Before::make($op, Animal::create($row + ['state_since' => $op->work_date]));
            Pays::cost($op, 'animal', ['animal_id' => $d['id'], 'grade' => 'bought'], $price, $d['paid_p'] ?? $price, $d['account'] ?? 'cash', $d['party_id'] ?? null);
        }

        return ['animal' => $d['id']];
    }

    /** Everybody who milks may put the cows in the order in which they stand. */
    #[Op('milk.order', 'daily', ['order' => 'required|array|between:1,2000', 'order.*' => 'required|uuid|distinct'])]
    public function order(Operation $op, array $d, bool $accepted = false): array
    {
        $animals = Animal::whereIn('id', $d['order'])->orderBy('id')->lockForUpdate()->get()->keyBy('id');
        if ($animals->count() !== count($d['order'])) {
            throw new Refused('not_found');
        }
        $animals->each(fn ($a) => FarmOps::reach($a->unit_id));
        foreach ($d['order'] as $at => $id) {
            $animals[$id]->update(['milk_order' => $at]);
        }

        return ['cows' => count($d['order'])];
    }

    #[Op('milk.record', 'daily', [
        'session' => 'required|in:am,pm', 'cows' => 'required_without:total_ml|array|between:1,500', 'cows.*.animal_id' => 'required|uuid|distinct', 'cows.*.ml' => 'required|integer|between:0,60000',
        'total_ml' => 'required_without:cows|prohibits:cows|integer|between:1,100000000', 'mixed_held' => 'boolean',
    ])]
    public function milk(Operation $op, array $d, bool $accepted = false): array
    {
        $cows = collect($d['cows'] ?? []);
        $ids = $cows->pluck('animal_id')->sort()->values();
        $animals = Animal::whereIn('id', $ids)->orderBy('id')->lockForUpdate()->get()->keyBy('id');
        if ($animals->count() !== $ids->count()) {
            throw new Refused('not_found');
        }
        $animals->each(fn ($a) => FarmOps::reach($a->unit_id));
        if (! $accepted) {
            $this->meet($op, $ids->all());
        }
        $held = Holds::on('milk', $op->work_date, 'animal_id', $ids->all())->pluck('animal_id')->unique()->all();
        $kept = 0;
        foreach ($cows as $cow) {
            $about = ['animal_id' => $cow['animal_id']];
            // Milk of a cow under withdrawal never reaches the tank. It is counted as wasted.
            $stopped = in_array($cow['animal_id'], $held, true);
            Ledger::move($op, 'milk', ['cow', $about], $stopped ? ['wasted', ['grade' => 'held']] : ['tank'], $cow['ml']);
            $kept += $stopped ? $cow['ml'] : 0;
        }
        Ledger::move($op, 'milk', ['cow'], ['tank'], $d['total_ml'] ?? 0);

        return ['total_ml' => $cows->sum('ml') + ($d['total_ml'] ?? 0), 'held_ml' => $kept, 'held_cows' => array_values($held),
            // Already poured in: the whole can is suspect, and only the owner can decide.
            'warning' => ($d['mixed_held'] ?? false) && $kept > 0 ? 'can_mixed' : null];
    }

    #[Op('milk.use', 'daily', ['way' => 'required|in:calf,home,wasted', 'ml' => 'required|integer|min:1'])]
    public function use(Operation $op, array $d, bool $accepted = false): array
    {
        Ledger::move($op, 'milk', ['tank'], [$d['way']], $d['ml']);

        return ['left_ml' => Ledger::balance('milk', 'tank')];
    }

    /** What the milk is like: by the farm's own test, or as it stands on the receipt of the collection centre. */
    #[Op('milk.test', 'daily', [
        'source' => 'required|in:own,centre', 'party_id' => 'nullable|uuid', 'ml' => 'nullable|integer|between:1,100000000', 'fat_x100' => 'nullable|integer|between:50,1500',
        'snf_x100' => 'nullable|integer|between:100,2000', 'density_x10' => 'nullable|integer|between:50,500', 'temp_c10' => 'nullable|integer|between:-50,600',
    ])]
    public function test(Operation $op, array $d, bool $accepted = false): array
    {
        if (array_filter(array_diff_key($d, ['source' => 1, 'party_id' => 1]), fn ($v) => $v !== null) === []) {
            throw new Refused('bad_data', ['what' => 'fat']);
        }
        if (isset($d['party_id'])) {
            Party::findOr($d['party_id'], fn () => throw new Refused('not_found'));
        }
        MilkTest::create($d + ['operation_id' => $op->id, 'work_date' => $op->work_date]);

        return [];
    }

    /** The same cow, the same milking, another phone. */
    private function meet(Operation $op, array $ids): void
    {
        $spot = "milk:{$op->work_date}:{$op->data['session']}";
        $other = Operation::where('spot', $spot)->where('status', 'done')->where('id', '!=', $op->id)->orderBy('id')->get()
            ->first(fn ($o) => ($o->device !== $op->device || $o->user_id !== $op->user_id)
                && ($ids === [] ? isset($o->data['total_ml']) : array_intersect($ids, array_column($o->data['cows'] ?? [], 'animal_id'))));
        if ($other) {
            throw new NeedsReview('same_or_separate', $other->id, $spot);
        }
        $op->update(['spot' => $spot]);
    }
}
