<?php

namespace App\Ops;

use App\Calc\Calc;
use App\Farm\CurrentFarm;
use App\Farm\Holds;
use App\Farm\Ledger;
use App\Farm\Store;
use App\Models\Animal;
use App\Models\AnimalEvent;
use App\Models\Calving;
use App\Models\Item;
use App\Models\Operation;
use App\Models\Party;
use App\Models\Service;

/** The life of a cow, buffalo, goat or sheep: heat, service, calving, calves, weight and the end. No other change of state is taken. */
class CattleOps
{
    public const GROUPS = 'high,low,dry,pregnant,heifer,calf,fattening';

    private const GONE = ['sold', 'dead', 'stolen'];

    #[Op('cow.heat', 'daily', ['animal_id' => 'required|uuid', 'time' => 'nullable|date_format:H:i', 'signs' => 'array|max:10', 'signs.*' => 'in:stands,mounts,mucus,restless,bellows,less_milk,less_feed,swollen'])]
    public function heat(Operation $op, array $d, bool $accepted = false): array
    {
        $cow = $this->female($d['animal_id']);
        $service = $this->running($cow);
        // In heat again after a service: that service did not take. A pregnant cow stays pregnant until somebody has checked her.
        if ($service?->state !== 'pregnant' && $service !== null && $op->work_date > $service->served_on) {
            Before::change($op, $service, ['state' => 'returned', 'ended_on' => $op->work_date]);
        }
        $this->event($op, $cow, 'heat', ['time' => $d['time'] ?? null, 'signs' => $d['signs'] ?? []]);

        return ['returned' => $service?->state === 'returned', 'warning' => $service?->state === 'pregnant' ? 'heat_while_pregnant' : null];
    }

    #[Op('cow.serve', 'daily', [
        'id' => 'required|uuid', 'animal_id' => 'required|uuid', 'time' => 'nullable|date_format:H:i', 'way' => 'required|in:straw,bull',
        'sire' => 'nullable|string|max:80', 'sire_id' => 'nullable|uuid', 'breed' => 'nullable|string|max:60', 'technician_id' => 'nullable|uuid', 'item_id' => 'nullable|uuid',
        'cost_p' => 'nullable|integer|min:0', 'paid_p' => 'nullable|integer|min:0', 'account' => 'in:'.Pays::ACCOUNTS,
    ])]
    public function serve(Operation $op, array $d, bool $accepted = false): array
    {
        $cow = $this->female($d['animal_id']);
        $cost = $d['cost_p'] ?? 0;
        if ($cost > 0 && ! $accepted && ! app(CurrentFarm::class)->membership()->can('expense')) {
            throw new NeedsReview('asked');
        }
        if (isset($d['technician_id'])) {
            Party::findOr($d['technician_id'], fn () => throw new Refused('not_found'));
        }
        if (isset($d['sire_id']) && Animal::findOr($d['sire_id'], fn () => throw new Refused('not_found'))->sex !== 'm') {
            throw new Refused('not_a_male');
        }
        if ($old = $this->running($cow)) {
            if ($old->state === 'pregnant') {
                throw new Refused('already_pregnant');
            }
            // Twice in one heat is one try more, and not a cow that came back.
            Before::change($op, $old, ['state' => 'returned', 'ended_on' => $op->work_date]);
        }
        Before::make($op, Service::create(['served_on' => $op->work_date] + array_intersect_key($d, array_flip(['id', 'animal_id', 'time', 'way', 'sire', 'sire_id', 'breed', 'technician_id']))));
        $about = ['animal_id' => $cow->id, 'grade' => 'service'];
        if (isset($d['item_id'])) {
            Store::use($op, Item::lockForUpdate()->findOr($d['item_id'], fn () => throw new Refused('not_found')), 1, 'animal', $about);
        }
        Pays::cost($op, 'animal', $about, $cost, $d['paid_p'] ?? $cost, $d['account'] ?? 'cash', $d['technician_id'] ?? null);

        return ['service' => $d['id']];
    }

    #[Op('cow.check', 'look', ['service_id' => 'required|uuid', 'result' => 'required|in:pregnant,empty,unknown', 'by' => 'nullable|string|max:80'])]
    public function check(Operation $op, array $d, bool $accepted = false): array
    {
        $service = $this->service($d['service_id'], ['waiting', 'unknown', 'pregnant']);
        $this->notBefore($op, $service->served_on);
        $state = ['pregnant' => 'pregnant', 'empty' => 'returned', 'unknown' => 'unknown'][$d['result']];
        Before::change($op, $service, ['state' => $state, 'checked_on' => $op->work_date, 'ended_on' => $state === 'returned' ? $op->work_date : null]);
        $this->event($op, $this->female($service->animal_id), 'check', ['result' => $d['result'], 'by' => $d['by'] ?? null]);

        return ['state' => $state];
    }

    /** She lost the calf before its time. */
    #[Op('cow.lost', 'look', ['service_id' => 'required|uuid', 'note' => 'nullable|string|max:200'])]
    public function lost(Operation $op, array $d, bool $accepted = false): array
    {
        $service = $this->service($d['service_id'], ['pregnant', 'unknown', 'waiting']);
        $this->notBefore($op, $service->served_on);
        $cow = $this->female($service->animal_id);
        Before::change($op, $service, ['state' => 'lost', 'ended_on' => $op->work_date]);
        if ($cow->state === 'dry') {
            Before::change($op, $cow, ['state' => 'open', 'state_since' => $op->work_date]);
        }
        $this->event($op, $cow, 'lost', ['note' => $d['note'] ?? null]);

        return [];
    }

    #[Op('cow.calve', 'daily', [
        'id' => 'required|uuid', 'animal_id' => 'required|uuid', 'time' => 'nullable|date_format:H:i', 'ease' => 'required|in:easy,helped,hard', 'placenta' => 'required|in:out,waiting',
        'young' => 'required|array|between:1,6', 'young.*.id' => 'required|uuid|distinct', 'young.*.sex' => 'required|in:f,m', 'young.*.alive' => 'required|boolean',
        'young.*.name' => 'nullable|string|max:60', 'young.*.tag' => 'nullable|string|max:40|distinct', 'young.*.weight_g' => 'nullable|integer|between:200,100000',
    ])]
    public function calve(Operation $op, array $d, bool $accepted = false): array
    {
        $cow = $this->female($d['animal_id']);
        if ($cow->calved_on !== null) {
            $this->notBefore($op, $cow->calved_on);
        }
        $service = $this->running($cow);
        if ($service) {
            $this->notBefore($op, $service->served_on);
            Before::change($op, $service, ['state' => 'calved', 'ended_on' => $op->work_date]);
        }
        $alive = array_filter($d['young'], fn ($c) => $c['alive']);
        Before::make($op, Calving::create(['id' => $d['id'], 'animal_id' => $cow->id, 'service_id' => $service?->id, 'calved_on' => $op->work_date, 'time' => $d['time'] ?? null, 'ease' => $d['ease'],
            'placenta' => $d['placenta'], 'placenta_on' => $d['placenta'] === 'out' ? $op->work_date : null, 'born' => count($d['young']), 'alive' => count($alive)]));
        Before::change($op, $cow, ['state' => 'milking', 'state_since' => $op->work_date, 'prev_calved_on' => $cow->calved_on, 'calved_on' => $op->work_date, 'lactation' => $cow->lactation + 1, 'group' => null]);
        $this->event($op, $cow, 'calve', ['ease' => $d['ease'], 'born' => count($d['young']), 'alive' => count($alive)]);
        foreach ($alive as $c) {
            $calf = Before::make($op, Animal::create(['id' => $c['id'], 'species' => $cow->species, 'sex' => $c['sex'], 'unit_id' => $cow->unit_id, 'name' => $c['name'] ?? null, 'tag' => $c['tag'] ?? null,
                'born_on' => $op->work_date, 'mother_id' => $cow->id, 'father' => $service?->sire, 'breed' => $service?->breed === $cow->breed ? $cow->breed : null, 'state' => 'calf', 'state_since' => $op->work_date]));
            if (isset($c['weight_g'])) {
                $this->event($op, $calf, 'weight', ['g' => $c['weight_g'], 'guess' => false]);
            }
        }

        return ['alive' => count($alive)];
    }

    #[Op('cow.placenta', 'daily', ['calving_id' => 'required|uuid'])]
    public function placenta(Operation $op, array $d, bool $accepted = false): array
    {
        $calving = Calving::lockForUpdate()->findOr($d['calving_id'], fn () => throw new Refused('not_found'));
        $this->female($calving->animal_id);
        if ($calving->placenta === 'out') {
            throw new Refused('wrong_state');
        }
        Before::change($op, $calving, ['placenta' => 'out', 'placenta_on' => $op->work_date]);

        return [];
    }

    #[Op('cow.dry', 'daily', ['animal_id' => 'required|uuid'])]
    public function dry(Operation $op, array $d, bool $accepted = false): array
    {
        $cow = $this->female($d['animal_id']);
        if ($cow->state !== 'milking') {
            throw new Refused('wrong_state');
        }
        Before::change($op, $cow, ['state' => 'dry', 'state_since' => $op->work_date, 'group' => null]);
        $this->event($op, $cow, 'dry');

        return [];
    }

    #[Op('calf.care', 'daily', ['animal_id' => 'required|uuid', 'colostrum_min' => 'required_without:navel|integer|between:0,2880', 'navel' => 'boolean'])]
    public function care(Operation $op, array $d, bool $accepted = false): array
    {
        $calf = $this->animal($d['animal_id']);
        if ($calf->state !== 'calf') {
            throw new Refused('wrong_state');
        }
        $care = $calf->care ?? [];
        isset($d['colostrum_min']) && $care['colostrum_min'] = $d['colostrum_min'];
        ($d['navel'] ?? false) && $care['navel_on'] = $op->work_date;
        Before::change($op, $calf, ['care' => $care]);

        return [];
    }

    /** No milk any more: a female is a heifer from now on, a male a bull. */
    #[Op('calf.wean', 'daily', ['animal_id' => 'required|uuid'])]
    public function wean(Operation $op, array $d, bool $accepted = false): array
    {
        $calf = $this->animal($d['animal_id']);
        if ($calf->state !== 'calf') {
            throw new Refused('wrong_state');
        }
        Before::change($op, $calf, ['state' => $calf->sex === 'f' ? 'heifer' : 'bull', 'state_since' => $op->work_date, 'group' => null, 'care' => ($calf->care ?? []) + ['weaned_on' => $op->work_date]]);
        $this->event($op, $calf, 'wean');

        return ['state' => $calf->state];
    }

    /** On the scale, or worked out from a tape around the chest. What the tape says is always marked as a guess. */
    #[Op('animal.weigh', 'weigh', [
        'animal_id' => 'required|uuid', 'weight_g' => 'required_without:girth_cm|prohibits:girth_cm|integer|between:200,2000000',
        'girth_cm' => 'nullable|integer|between:20,350', 'length_cm' => 'required_with:girth_cm|nullable|integer|between:20,350',
    ])]
    public function weigh(Operation $op, array $d, bool $accepted = false): array
    {
        $animal = $this->animal($d['animal_id']);
        $tape = isset($d['girth_cm']);
        $g = $tape ? Calc::tapeWeight($d['girth_cm'], $d['length_cm']) : $d['weight_g'];
        $this->event($op, $animal, 'weight', ['g' => $g, 'guess' => $tape] + ($tape ? ['girth_cm' => $d['girth_cm'], 'length_cm' => $d['length_cm']] : []));

        return ['weight_g' => $g, 'guess' => $tape];
    }

    #[Op('animal.score', 'look', ['animal_id' => 'required|uuid', 'score_x100' => 'required|integer|between:100,500|multiple_of:25'])]
    public function score(Operation $op, array $d, bool $accepted = false): array
    {
        $this->event($op, $this->animal($d['animal_id']), 'score', ['x100' => $d['score_x100']]);

        return [];
    }

    /** The udder test, quarter by quarter: 0 clean, 1 trace, 2 to 4 the marks 1 to 3; empty when the quarter gives no milk. */
    #[Op('cow.udder', 'look', ['animal_id' => 'required|uuid', 'quarters' => 'required|array:lf,rf,lr,rr|size:4', 'quarters.*' => 'nullable|integer|between:0,4'])]
    public function udder(Operation $op, array $d, bool $accepted = false): array
    {
        $this->event($op, $this->female($d['animal_id']), 'udder', $d['quarters']);

        return [];
    }

    #[Op('animal.group', 'batch.open', ['animals' => 'required|array|between:1,1000', 'animals.*' => 'uuid|distinct', 'group' => 'present|nullable|in:'.self::GROUPS])]
    public function group(Operation $op, array $d, bool $accepted = false): array
    {
        $this->all($d['animals'])->each(fn ($a) => Before::change($op, $a, ['group' => $d['group']]));

        return ['animals' => count($d['animals'])];
    }

    /** Animals fattened together, such as for Eid: the weight they should reach and the day. */
    #[Op('animal.target', 'batch.open', [
        'animals' => 'required|array|between:1,1000', 'animals.*' => 'uuid|distinct', 'lot' => 'present|nullable|string|max:60',
        'target_g' => 'nullable|integer|between:1000,2000000', 'target_on' => 'nullable|date_format:Y-m-d',
    ])]
    public function target(Operation $op, array $d, bool $accepted = false): array
    {
        $new = ['lot' => $d['lot'], 'target_g' => $d['target_g'] ?? null, 'target_on' => $d['target_on'] ?? null, 'group' => $d['lot'] === null ? null : 'fattening'];
        $this->all($d['animals'])->each(fn ($a) => Before::change($op, $a, $new));

        return ['animals' => count($d['animals'])];
    }

    /** Feed for many at once. It leaves the store as one amount, and each animal carries an equal part of its price. */
    #[Op('herd.feed', 'daily', [
        'animals' => 'required|array|between:1,1000', 'animals.*' => 'uuid|distinct', 'group' => 'nullable|in:'.self::GROUPS,
        'feed' => 'required|array|between:1,20', 'feed.*.item_id' => 'required|uuid|distinct', 'feed.*.g' => 'required|integer|between:1,100000000',
    ])]
    public function feed(Operation $op, array $d, bool $accepted = false): array
    {
        $this->all($d['animals']);
        // Paisa that are left over go to the first ones as they were written, on the phone as well.
        $ids = $d['animals'];
        $sum = 0;
        $lines = [];
        foreach (collect($d['feed'])->sortBy('item_id') as $f) {
            $cost = Store::use($op, Item::lockForUpdate()->findOr($f['item_id'], fn () => throw new Refused('not_found')), $f['g'], 'herd', ['grade' => 'feed']);
            $lines[] = ['herd', ['item_id' => $f['item_id'], 'grade' => 'feed'], -$cost];
            $sum += $cost;
        }
        foreach (Calc::split($sum, array_fill(0, count($ids), 1)) as $i => $part) {
            $lines[] = ['animal', ['animal_id' => $ids[$i], 'grade' => 'feed'], $part];
        }
        Ledger::post($op, 'money', $lines);

        return ['animals' => count($ids)];
    }

    #[Op('animal.sell', 'sell', [
        'animal_id' => 'required|uuid', 'price_p' => 'required|integer|min:0', 'paid_p' => 'nullable|integer|min:0', 'account' => 'in:'.Pays::ACCOUNTS, 'party_id' => 'nullable|uuid',
        'weight_g' => 'nullable|integer|between:200,2000000', 'reason' => 'nullable|string|max:200', 'override_reason' => 'nullable|string|min:5|max:300',
    ])]
    public function sell(Operation $op, array $d, bool $accepted = false): array
    {
        $animal = $this->animal($d['animal_id']);
        $passed = Holds::check('meat', $op->work_date, 'animal_id', $animal->id, $d['override_reason'] ?? null);
        FlockOps::managerLimit($d['price_p']);
        Pays::income($op, 'animal', ['animal_id' => $animal->id], $d['price_p'], $d['paid_p'] ?? $d['price_p'], $d['account'] ?? 'cash', $d['party_id'] ?? null);
        $this->gone($op, $animal, 'sold', array_intersect_key($d, ['weight_g' => 1, 'reason' => 1]));

        return ['override' => $passed];
    }

    #[Op('animal.gone', 'daily', ['animal_id' => 'required|uuid', 'way' => 'required|in:dead,stolen', 'reason' => 'required|string|max:200'])]
    public function lose(Operation $op, array $d, bool $accepted = false): array
    {
        $this->gone($op, $this->animal($d['animal_id']), $d['way'], ['reason' => $d['reason']]);

        return [];
    }

    /** The account of the animal ends here. */
    private function gone(Operation $op, Animal $animal, string $way, array $data): void
    {
        if ($animal->sex === 'f' && ($service = $this->running($animal))) {
            Before::change($op, $service, ['state' => 'unknown', 'ended_on' => $op->work_date]);
        }
        Before::change($op, $animal, ['state' => $way, 'state_since' => $op->work_date, 'group' => null]);
        $this->event($op, $animal, $way, $data);
    }

    private function animal(string $id): Animal
    {
        $animal = Animal::lockForUpdate()->findOr($id, fn () => throw new Refused('not_found'));
        FarmOps::reach($animal->unit_id);
        if (in_array($animal->state, self::GONE, true)) {
            throw new Refused('animal_gone');
        }

        return $animal;
    }

    private function female(string $id): Animal
    {
        $animal = $this->animal($id);
        if ($animal->sex !== 'f' || $animal->state === 'calf') {
            throw new Refused($animal->sex === 'f' ? 'still_calf' : 'not_a_female');
        }

        return $animal;
    }

    private function all(array $ids)
    {
        $animals = Animal::whereIn('id', $ids)->whereNotIn('state', self::GONE)->orderBy('id')->lockForUpdate()->get();
        if ($animals->count() !== count($ids)) {
            throw new Refused('not_found');
        }

        return $animals->each(fn ($a) => FarmOps::reach($a->unit_id));
    }

    /** The service that may still bring a calf. */
    private function running(Animal $cow): ?Service
    {
        return Service::where('animal_id', $cow->id)->whereIn('state', ['waiting', 'pregnant', 'unknown'])->whereNull('ended_on')->orderByDesc('served_on')->lockForUpdate()->first();
    }

    private function service(string $id, array $states): Service
    {
        $service = Service::lockForUpdate()->findOr($id, fn () => throw new Refused('not_found'));
        if ($service->ended_on !== null || ! in_array($service->state, $states, true)) {
            throw new Refused('wrong_state');
        }

        return $service;
    }

    private function notBefore(Operation $op, string $day): void
    {
        if ($op->work_date < $day) {
            throw new Refused('before_that');
        }
    }

    private function event(Operation $op, Animal $animal, string $kind, array $data = []): void
    {
        AnimalEvent::create(['operation_id' => $op->id, 'animal_id' => $animal->id, 'kind' => $kind, 'work_date' => $op->work_date, 'data' => $data]);
    }
}
