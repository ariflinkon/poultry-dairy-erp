<?php

namespace App\Ops;

use App\Farm\CurrentFarm;
use App\Models\Animal;
use App\Models\Batch;
use App\Models\Item;
use App\Models\Operation;
use App\Models\Party;
use App\Models\Record;
use App\Models\Unit;

/** The small books of the farm: who came in, the weekly safety list, isolation, power cuts, air, dung, inquiries, advice, land and orders. */
class RecordOps
{
    private const ABOUT = ['unit_id' => Unit::class, 'batch_id' => Batch::class, 'animal_id' => Animal::class, 'party_id' => Party::class];

    #[Op('visitor.save', 'daily', [
        'id' => 'required|uuid', 'what' => 'required|in:person,vehicle,trays', 'who' => 'required|string|max:120', 'why' => 'nullable|string|max:120', 'unit_id' => 'nullable|uuid',
        // Null when nobody asked. That is not the same as no.
        'other_farm' => 'nullable|boolean', 'cleaned' => 'nullable|boolean',
    ])]
    public function visitor(Operation $op, array $d, bool $accepted = false): array
    {
        return self::keep($op, 'visitor', $d);
    }

    public const SAFETY = ['footbath', 'shoes', 'rats', 'wild_birds', 'fence', 'dead_out', 'water_clean', 'visitors'];

    /** Once a week. The mark is how many of the asked points were in order; a point nobody looked at does not count. */
    #[Op('safety.save', 'daily', ['id' => 'required|uuid', 'unit_id' => 'nullable|uuid', 'checks' => 'required|array:footbath,shoes,rats,wild_birds,fence,dead_out,water_clean,visitors|min:1', 'checks.*' => 'boolean', 'note' => 'nullable|string|max:300'])]
    public function safety(Operation $op, array $d, bool $accepted = false): array
    {
        $d['checks'] = array_map(boolval(...), $d['checks']);

        return self::keep($op, 'safety', $d + ['good' => count(array_filter($d['checks'])), 'of' => count($d['checks'])]);
    }

    #[Op('isolate.save', 'look', [
        'id' => 'required|uuid', 'why' => 'required|in:new,sick,suspect', 'batch_id' => 'nullable|uuid|required_without_all:animal_id,unit_id', 'animal_id' => 'nullable|uuid', 'unit_id' => 'nullable|uuid',
        'until' => 'nullable|date_format:Y-m-d', 'told' => 'nullable|string|max:120', 'note' => 'nullable|string|max:300',
    ])]
    public function isolate(Operation $op, array $d, bool $accepted = false): array
    {
        return self::keep($op, 'isolate', $d);
    }

    #[Op('power.save', 'daily', ['id' => 'required|uuid', 'unit_id' => 'nullable|uuid', 'from' => 'nullable|date_format:H:i', 'minutes' => 'required|integer|between:1,1440', 'generator_min' => 'nullable|integer|between:0,1440', 'diesel_ml' => 'nullable|integer|between:0,1000000', 'note' => 'nullable|string|max:200'])]
    public function power(Operation $op, array $d, bool $accepted = false): array
    {
        return self::keep($op, 'power', $d, open: false);
    }

    #[Op('air.save', 'daily', ['id' => 'required|uuid', 'unit_id' => 'required|uuid', 'time' => 'nullable|date_format:H:i', 'temp_c10' => 'nullable|required_without_all:humid,ammonia_x10|integer|between:-100,600', 'humid' => 'nullable|integer|between:0,100', 'ammonia_x10' => 'nullable|integer|between:0,2000'])]
    public function air(Operation $op, array $d, bool $accepted = false): array
    {
        return self::keep($op, 'air', $d, open: false);
    }

    /** Where dung, litter and dead birds went. Money for it is written as a sale. */
    #[Op('waste.save', 'daily', ['id' => 'required|uuid', 'what' => 'required|in:dung,litter,dead', 'way' => 'required|in:buried,burnt,compost,biogas,field,sold,given', 'g' => 'nullable|integer|between:1,100000000', 'count' => 'nullable|integer|between:1,1000000', 'unit_id' => 'nullable|uuid', 'batch_id' => 'nullable|uuid', 'note' => 'nullable|string|max:200'])]
    public function waste(Operation $op, array $d, bool $accepted = false): array
    {
        return self::keep($op, 'waste', $d, open: false);
    }

    #[Op('inquiry.save', 'look', [
        'id' => 'required|uuid', 'batch_id' => 'nullable|uuid|required_without:animal_id', 'animal_id' => 'nullable|uuid', 'seen' => 'required|string|max:500', 'count' => 'nullable|integer|between:1,1000000',
        'sample' => 'nullable|string|max:120', 'lab' => 'nullable|string|max:160', 'sent_on' => 'nullable|date_format:Y-m-d', 'result' => 'nullable|string|max:500', 'result_on' => 'nullable|date_format:Y-m-d', 'open' => 'boolean',
    ])]
    public function inquiry(Operation $op, array $d, bool $accepted = false): array
    {
        return self::keep($op, 'inquiry', $d);
    }

    /** What was seen, for the vet (F080). No disease and no medicine is named by the app. */
    #[Op('sick.save', 'daily', [
        'id' => 'required|uuid', 'batch_id' => 'nullable|uuid|required_without:animal_id', 'animal_id' => 'nullable|uuid', 'signs' => 'required|array|between:1,30', 'signs.*' => 'string|max:30|distinct',
        'since' => 'nullable|date_format:Y-m-d', 'count' => 'nullable|integer|between:1,1000000', 'note' => 'nullable|string|max:500', 'open' => 'boolean',
    ])]
    public function sick(Operation $op, array $d, bool $accepted = false): array
    {
        return self::keep($op, 'sick', $d);
    }

    #[Op('advice.save', 'treat', ['id' => 'required|uuid', 'batch_id' => 'nullable|uuid', 'animal_id' => 'nullable|uuid', 'text' => 'required|string|max:1000', 'by' => 'nullable|string|max:120', 'until' => 'nullable|date_format:Y-m-d', 'open' => 'boolean'])]
    public function advice(Operation $op, array $d, bool $accepted = false): array
    {
        return self::keep($op, 'advice', $d);
    }

    #[Op('plot.save', 'buy', [
        'id' => 'required|uuid', 'name' => 'required|string|max:80', 'crop' => 'required|string|max:80', 'area_x100' => 'nullable|integer|between:1,10000000', 'item_id' => 'nullable|uuid',
        'cut_days' => 'nullable|integer|between:7,400', 'until' => 'nullable|date_format:Y-m-d', 'open' => 'boolean',
    ])]
    public function plot(Operation $op, array $d, bool $accepted = false): array
    {
        self::item($d['item_id'] ?? null);

        return self::keep($op, 'plot', $d);
    }

    #[Op('silage.save', 'buy', ['id' => 'required|uuid', 'name' => 'required|string|max:80', 'g' => 'required|integer|between:1,1000000000', 'item_id' => 'nullable|uuid', 'until' => 'required|date_format:Y-m-d', 'opened_on' => 'nullable|date_format:Y-m-d', 'open' => 'boolean'])]
    public function silage(Operation $op, array $d, bool $accepted = false): array
    {
        self::item($d['item_id'] ?? null);

        return self::keep($op, 'silage', $d);
    }

    /** What the vet or the farmer decided to feed (F067): for each kilogram of weight, each litre of milk, or a fixed amount. */
    #[Op('ration.save', 'buy', [
        'id' => 'required|uuid', 'name' => 'required|string|max:80', 'for' => 'required|in:milking,dry,heifer,calf,fattening,bull', 'source' => 'required|string|min:2|max:200', 'morning' => 'nullable|integer|between:0,100',
        'lines' => 'required|array|between:1,20', 'lines.*.item_id' => 'nullable|uuid', 'lines.*.name' => 'required|string|max:80',
        'lines.*.per_100kg_g' => 'nullable|integer|between:0,20000', 'lines.*.per_litre_g' => 'nullable|integer|between:0,5000', 'lines.*.fixed_g' => 'nullable|integer|between:0,100000', 'lines.*.pregnant_g' => 'nullable|integer|between:0,20000', 'open' => 'boolean',
    ])]
    public function ration(Operation $op, array $d, bool $accepted = false): array
    {
        array_map(fn ($l) => self::item($l['item_id'] ?? null), $d['lines']);

        return self::keep($op, 'ration', $d);
    }

    #[Op('recipe.save', 'buy', ['id' => 'required|uuid', 'name' => 'required|string|max:80', 'item_id' => 'required|uuid', 'lines' => 'required|array|between:1,30', 'lines.*.item_id' => 'required|uuid|distinct', 'lines.*.g' => 'required|integer|between:1,100000000', 'open' => 'boolean'])]
    public function recipe(Operation $op, array $d, bool $accepted = false): array
    {
        array_map(fn ($l) => self::item($l['item_id']), [$d, ...$d['lines']]);

        return self::keep($op, 'recipe', $d);
    }

    /** What is in one kilogram of an ingredient, from the label or an expert. The app knows no values by itself. */
    #[Op('nutrient.save', 'buy', [
        'id' => 'required|uuid', 'item_id' => 'required|uuid', 'source' => 'required|string|min:2|max:200', 'values' => 'required|array:energy,protein,fibre,calcium,phosphorus,lysine,methionine,dry|min:1', 'values.*' => 'nullable|integer|between:0,1000000',
        'most_x10' => 'nullable|integer|between:0,1000', 'open' => 'boolean',
    ])]
    public function nutrient(Operation $op, array $d, bool $accepted = false): array
    {
        self::item($d['item_id']);

        return self::keep($op, 'nutrient', $d);
    }

    #[Op('order.save', 'buy', [
        'id' => 'required|uuid', 'party_id' => 'nullable|uuid', 'until' => 'nullable|date_format:Y-m-d', 'lines' => 'required|array|between:1,30', 'lines.*.item_id' => 'nullable|uuid', 'lines.*.name' => 'required|string|max:120', 'lines.*.qty' => 'required|integer|min:1',
        // What really came. Less than ordered stays visible.
        'lines.*.got' => 'nullable|integer|min:0', 'note' => 'nullable|string|max:300', 'open' => 'boolean',
    ])]
    public function order(Operation $op, array $d, bool $accepted = false): array
    {
        array_map(fn ($l) => self::item($l['item_id'] ?? null), $d['lines']);

        return self::keep($op, 'order', $d);
    }

    /** What the dealer says, line by line, to compare with one's own book (F095). */
    #[Op('statement.save', 'see.debts', ['id' => 'required|uuid', 'party_id' => 'required|uuid', 'lines' => 'required|array|between:1,300', 'lines.*.on' => 'required|date_format:Y-m-d', 'lines.*.p' => 'required|integer|not_in:0', 'lines.*.what' => 'nullable|string|max:120', 'open' => 'boolean'])]
    public function statement(Operation $op, array $d, bool $accepted = false): array
    {
        return self::keep($op, 'statement', $d);
    }

    /** The same milk every day to the same house. Only a day that is different is written. */
    #[Op('customer.save', 'sell', ['id' => 'required|uuid', 'party_id' => 'required|uuid', 'am_ml' => 'required|integer|between:0,1000000', 'pm_ml' => 'required|integer|between:0,1000000', 'price_p' => 'required|integer|min:0', 'open' => 'boolean'])]
    public function customer(Operation $op, array $d, bool $accepted = false): array
    {
        return self::keep($op, 'customer', $d);
    }

    /** Work of the family and what the house ate, at a price the farmer gives (F112). It is no money, so it stands beside the profit and not in it. */
    #[Op('own.save', 'expense', ['id' => 'required|uuid', 'what' => 'required|in:labour,eggs,milk,birds,other', 'amount_p' => 'required|integer|min:1', 'batch_id' => 'nullable|uuid', 'note' => 'nullable|string|max:200'])]
    public function own(Operation $op, array $d, bool $accepted = false): array
    {
        return self::keep($op, 'own', $d, open: false);
    }

    /** Closes a line of any of these books. */
    #[Op('record.end', 'daily', ['id' => 'required|uuid', 'note' => 'nullable|string|max:200'])]
    public function end(Operation $op, array $d, bool $accepted = false): array
    {
        $record = Record::lockForUpdate()->findOr($d['id'], fn () => throw new Refused('not_found'));
        FarmOps::reach($record->unit_id ?? $record->batch?->unit_id ?? $record->animal?->unit_id);
        if (! app(CurrentFarm::class)->membership()->can(self::ability($record->kind)) || in_array($record->kind, ['loan', 'machine', 'partner'], true)) {
            throw new Refused('not_allowed');
        }
        Before::change($op, $record, ['open' => false, 'data' => $record->data + ['ended_on' => $op->work_date] + (isset($d['note']) ? ['end_note' => $d['note']] : [])]);

        return [];
    }

    public static function ability(string $kind): string
    {
        return (Desk::types()["$kind.save"] ?? throw new Refused('not_found'))[2]->ability;
    }

    /** Written again with the same id, the line is changed; its first day stays. */
    public static function keep(Operation $op, string $kind, array $d, bool $open = true): array
    {
        $old = Record::lockForUpdate()->find($d['id']);
        if ($old && $old->kind !== $kind) {
            throw new Refused('id_taken');
        }
        $about = array_intersect_key($d, self::ABOUT);
        $unit = null;
        foreach (array_filter($about) as $field => $id) {
            $row = self::ABOUT[$field]::findOr($id, fn () => throw new Refused('not_found'));
            $unit = $field === 'unit_id' ? $row->id : ($unit ?? $row->unit_id ?? null);
        }
        if ($unit !== null) {
            FarmOps::reach($unit);
        }
        $row = $about + array_intersect_key($d, ['until' => 1]) + ['open' => $d['open'] ?? $old?->open ?? $open]
            + ['data' => array_diff_key($d, self::ABOUT + ['id' => 1, 'until' => 1, 'open' => 1])
                // What was not written in this form stays: the cuts of a field, and how the line ended.
                + array_intersect_key($old?->data ?? [], ['cuts' => 1, 'gave' => 1, 'settled' => 1, 'ours' => 1, 'ended_on' => 1, 'end_note' => 1, 'advance_p' => 1, 'paid' => 1])];
        $old ? Before::change($op, $old, $row) : Before::make($op, Record::create($row + ['id' => $d['id'], 'kind' => $kind, 'user_id' => $op->user_id, 'on' => $op->work_date]));

        return ['record' => $d['id']];
    }

    private static function item(?string $id): void
    {
        if ($id !== null) {
            Item::findOr($id, fn () => throw new Refused('not_found'));
        }
    }
}
