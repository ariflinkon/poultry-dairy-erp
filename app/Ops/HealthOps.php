<?php

namespace App\Ops;

use App\Calc\Calc;
use App\Farm\CurrentFarm;
use App\Farm\Store;
use App\Farm\Vaccines;
use App\Models\Animal;
use App\Models\AnimalEvent;
use App\Models\Batch;
use App\Models\Item;
use App\Models\Operation;
use App\Models\Treatment;
use App\Models\Vaccination;

/** Medicine with its withdrawal period, vaccines, and care of the herd. The app never fills in a dose, a period or a day by itself. */
class HealthOps
{
    #[Op('treatment.save', 'treat', [
        'id' => 'required|uuid', 'batch_id' => 'required_without:animal_id|uuid|prohibits:animal_id', 'animal_id' => 'required_without:batch_id|uuid', 'medicine' => 'required|string|max:120',
        'antibiotic' => 'nullable|boolean', 'reason' => 'nullable|string|max:200', 'dose' => 'nullable|string|max:120', 'advised_by' => 'nullable|string|max:120',
        'starts_on' => 'required|date_format:Y-m-d', 'last_dose_on' => 'required|date_format:Y-m-d|after_or_equal:starts_on',
        'meat_days' => 'nullable|integer|between:0,400', 'milk_days' => 'nullable|integer|between:0,400', 'egg_days' => 'nullable|integer|between:0,400',
        // Where the days come from: the label or the vet. Without a source there are no days.
        'period_source' => 'nullable|required_with:meat_days,milk_days,egg_days|string|max:200',
        'state' => 'nullable|in:running,ended,failed',
        // From the farm's own cupboard, in millilitres, grams or pieces.
        'item_id' => 'nullable|uuid', 'used' => 'nullable|required_with:item_id|integer|between:1,100000000',
    ])]
    public function save(Operation $op, array $d, bool $accepted = false): array
    {
        $about = $this->about($d);
        $old = Treatment::lockForUpdate()->find($d['id']);
        if ($old && ($old->batch_id !== ($d['batch_id'] ?? null) || $old->animal_id !== ($d['animal_id'] ?? null))) {
            throw new Refused('id_taken');
        }
        $row = array_diff_key($d, ['used' => 1]);
        if ($old) {
            // What was taken from the cupboard is an entry of its own.
            Before::change($op, $old, array_diff_key($row, ['id' => 1, 'item_id' => 1]));

            return ['treatment' => $old->id];
        }
        $treatment = Before::make($op, Treatment::create($row));

        return ['treatment' => $treatment->id, 'cost_p' => isset($d['item_id']) ? $this->take($op, $d['item_id'], $d['used'], $about) : 0];
    }

    /** One more dose out of the cupboard. */
    #[Op('treatment.use', 'treat', ['treatment_id' => 'required|uuid', 'item_id' => 'required|uuid', 'used' => 'required|integer|between:1,100000000'])]
    public function use(Operation $op, array $d, bool $accepted = false): array
    {
        $t = Treatment::findOr($d['treatment_id'], fn () => throw new Refused('not_found'));

        return ['cost_p' => $this->take($op, $d['item_id'], $d['used'], $this->about($t->only('batch_id', 'animal_id')))];
    }

    #[Op('vaccine.save', 'vaccine.plan', [
        'id' => 'required|uuid', 'batch_id' => 'required_without_all:animal_id,species|uuid|prohibits:animal_id,species', 'animal_id' => 'nullable|uuid|prohibits:species', 'species' => 'nullable|in:cow,buffalo,goat,sheep',
        'name' => 'required|string|max:120', 'way' => 'nullable|string|max:80', 'due_on' => 'required|date_format:Y-m-d', 'until_on' => 'nullable|date_format:Y-m-d|after_or_equal:due_on',
        // Who said that this vaccine belongs on this day.
        'source' => 'required|string|min:2|max:300', 'repeat_days' => 'nullable|integer|between:7,1100',
    ])]
    public function plan(Operation $op, array $d, bool $accepted = false): array
    {
        if (! isset($d['species'])) {
            $this->about($d);
        }
        $old = Vaccination::lockForUpdate()->find($d['id']);
        if ($old && ($old->state !== 'due' || $old->batch_id !== ($d['batch_id'] ?? null))) {
            throw new Refused('wrong_state');
        }
        $old ? Before::change($op, $old, array_diff_key($d, ['id' => 1])) : Before::make($op, Vaccination::create($d));

        return ['vaccination' => $d['id']];
    }

    /** Puts the approved plan of this kind on a batch that runs already. */
    #[Op('vaccine.start', 'vaccine.plan', ['batch_id' => 'required|uuid'])]
    public function start(Operation $op, array $d, bool $accepted = false): array
    {
        $batch = Batch::findOr($d['batch_id'], fn () => throw new Refused('not_found'));

        return ['rows' => Vaccines::plan($op, $batch)];
    }

    #[Op('vaccine.give', 'daily', [
        'id' => 'required|uuid', 'count' => 'nullable|integer|between:1,1000000', 'vials' => 'nullable|integer|between:1,10000', 'item_id' => 'nullable|uuid', 'lot_no' => 'nullable|string|max:40',
        'expires_on' => 'nullable|date_format:Y-m-d', 'cold' => 'nullable|boolean', 'given_by' => 'nullable|string|max:120', 'cost_p' => 'nullable|integer|min:1|prohibits:item_id', 'account' => 'in:'.Pays::ACCOUNTS,
    ])]
    public function give(Operation $op, array $d, bool $accepted = false): array
    {
        $v = $this->due($d['id']);
        $about = $v->species === null ? $this->about($v->only('batch_id', 'animal_id')) : ['shared', []];
        $cost = 0;
        if (isset($d['item_id'])) {
            // An opened vial is used up, also when birds are left over for it.
            $item = Item::findOr($d['item_id'], fn () => throw new Refused('not_found'));
            $doses = isset($d['vials'], $item->pack) ? $d['vials'] * $item->pack : ($d['count'] ?? throw new Refused('bad_data', ['what' => 'count']));
            $cost = $this->take($op, $item->id, $doses, $about);
        } elseif (isset($d['cost_p'])) {
            if (! app(CurrentFarm::class)->membership()->can('expense')) {
                throw new Refused('not_allowed');
            }
            Pays::cost($op, $about[0], $about[1] + ['grade' => 'medicine'], $cost = $d['cost_p'], $d['cost_p'], $d['account'] ?? 'cash', null);
        }
        Before::change($op, $v, ['state' => 'done', 'done_on' => $op->work_date] + array_intersect_key($d, array_flip(['count', 'vials', 'item_id', 'lot_no', 'expires_on', 'cold', 'given_by'])));
        $next = null;
        if ($v->repeat_days !== null) {
            $next = Before::make($op, Vaccination::create($v->only('batch_id', 'animal_id', 'species', 'name', 'way', 'repeat_days', 'source') + ['due_on' => Calc::addDays($op->work_date, $v->repeat_days)]));
        }

        return ['next_on' => $next?->due_on, 'cost_p' => $cost];
    }

    #[Op('vaccine.skip', 'vaccine.plan', ['id' => 'required|uuid', 'reason' => 'required|string|min:3|max:200'])]
    public function skip(Operation $op, array $d, bool $accepted = false): array
    {
        Before::change($op, $this->due($d['id']), ['state' => 'skipped', 'done_on' => $op->work_date, 'reason' => $d['reason']]);

        return [];
    }

    /** Worms or hooves of several animals at once (F083). The dose is the vet's; the weight of each animal stands beside it in the app. */
    #[Op('herd.care', 'look', [
        'what' => 'required|in:worms,hooves,other', 'animals' => 'required|array|between:1,1000', 'animals.*' => 'uuid|distinct', 'note' => 'nullable|string|max:200',
        'medicine' => 'nullable|required_if:what,worms|string|max:120', 'dose' => 'nullable|string|max:120', 'advised_by' => 'nullable|string|max:120',
        'meat_days' => 'nullable|integer|between:0,400', 'milk_days' => 'nullable|integer|between:0,400', 'period_source' => 'nullable|required_with:meat_days,milk_days|string|max:200',
    ])]
    public function care(Operation $op, array $d, bool $accepted = false): array
    {
        $animals = Animal::whereIn('id', $d['animals'])->get();
        if ($animals->count() !== count($d['animals'])) {
            throw new Refused('not_found');
        }
        if (isset($d['medicine']) && ! app(CurrentFarm::class)->membership()->can('treat')) {
            throw new Refused('not_allowed');
        }
        foreach ($animals as $a) {
            FarmOps::reach($a->unit_id);
            AnimalEvent::create(['operation_id' => $op->id, 'animal_id' => $a->id, 'kind' => $d['what'], 'work_date' => $op->work_date, 'data' => array_intersect_key($d, ['note' => 1, 'medicine' => 1])]);
            // A medicine is a medicine: it locks milk and meat like any other, also when nobody knows for how long.
            if (isset($d['medicine'])) {
                Before::make($op, Treatment::create(['animal_id' => $a->id, 'reason' => $d['what'], 'starts_on' => $op->work_date, 'last_dose_on' => $op->work_date]
                    + array_intersect_key($d, array_flip(['medicine', 'dose', 'advised_by', 'meat_days', 'milk_days', 'period_source']))));
            }
        }

        return ['animals' => $animals->count()];
    }

    /** @return array{0: string, 1: array} the money account of the batch or the animal */
    private function about(array $d): array
    {
        if (isset($d['batch_id'])) {
            $batch = Batch::findOr($d['batch_id'], fn () => throw new Refused('not_found'));
            FarmOps::reach($batch->unit_id);

            return ['batch', ['batch_id' => $batch->id]];
        }
        $animal = Animal::findOr($d['animal_id'] ?? '', fn () => throw new Refused('not_found'));
        FarmOps::reach($animal->unit_id);

        return ['animal', ['animal_id' => $animal->id]];
    }

    private function take(Operation $op, string $item, int $qty, array $about): int
    {
        return Store::use($op, Item::findOr($item, fn () => throw new Refused('not_found')), $qty, $about[0], $about[1] + ['grade' => 'medicine']);
    }

    private function due(string $id): Vaccination
    {
        $v = Vaccination::lockForUpdate()->findOr($id, fn () => throw new Refused('not_found'));

        return $v->state === 'due' ? $v : throw new Refused('wrong_state');
    }
}
