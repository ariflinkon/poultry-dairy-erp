<?php

namespace App\Farm;

use App\Models\Animal;
use App\Models\Batch;
use App\Models\File;
use App\Models\Item;
use App\Models\LedgerBalance;
use App\Models\LedgerLine;
use App\Models\Operation;
use App\Models\Party;
use App\Models\Reading;
use App\Models\Record;
use App\Models\Treatment;
use App\Models\Unit;
use App\Models\User;
use App\Models\Vaccination;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Collection;

/** All that a farm has written, for Excel (F140). Nothing is left out, and every line is read one after the other, however many there are. */
final class Everything
{
    /** Excel shows no more signs than this in one cell. */
    private const LONGEST = 32000;

    /** The unit of a quantity by its ledger: money in taka and milk in litres, the rest as it is counted. */
    private const PARTS = ['money' => 100, 'milk' => 1000];

    private Collection $units;

    private Collection $batches;

    private Collection $animals;

    private Collection $items;

    private Collection $parties;

    private Collection $people;

    public function __construct()
    {
        $this->units = Unit::pluck('name', 'id');
        $this->batches = Batch::pluck('name', 'id');
        $this->animals = Animal::get(['id', 'name', 'tag'])->mapWithKeys(fn ($a) => [$a->id => $a->tag ?: $a->name]);
        $this->items = Item::pluck('name', 'id');
        $this->parties = Party::get(['id', 'name'])->pluck('name', 'id');
        $this->people = User::whereIn('id', Operation::select('user_id')->distinct())->pluck('name', 'id');
    }

    /** @return array<string, iterable<list<string|int|float|null>>> */
    public function sheets(): array
    {
        $sheets = [];
        foreach (['units', 'batches', 'animals', 'weights', 'items', 'parties', 'treatments', 'vaccinations', 'records'] as $what) {
            $sheets[__("all.sheets.$what")] = $this->{$what}();
        }
        foreach (['birds', 'eggs', 'milk', 'stock', 'money'] as $ledger) {
            $sheets[__("all.sheets.$ledger")] = $this->ledger($ledger);
        }

        return $sheets + [__('all.sheets.files') => $this->files(), __('all.sheets.entries') => $this->entries()];
    }

    /** @param list<string> $cols */
    private static function head(array $cols): array
    {
        return array_map(fn ($c) => __("all.cols.$c"), $cols);
    }

    /** The word for something that the program keeps by a short name. What has no word stands as it is. */
    private static function word(string $list, ?string $value): ?string
    {
        return $value === null || $value === '' ? null : (trans()->has("all.$list.$value") ? __("all.$list.$value") : $value);
    }

    private static function yes(?bool $v): ?string
    {
        return $v === null ? null : __($v ? 'all.yes' : 'all.no');
    }

    private static function data(?array $data): ?string
    {
        return $data === null || $data === [] ? null : mb_substr(json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES), 0, self::LONGEST);
    }

    /** By day where there is one, or else as they were written. */
    private static function lines(Builder $rows, ?string $day = null): iterable
    {
        return $day === null ? $rows->lazyById(1000) : $rows->orderBy($day)->orderBy('id')->lazy(1000);
    }

    private function units(): iterable
    {
        yield self::head(['name', 'kind', 'length_m', 'width_m', 'capacity', 'state']);
        foreach (self::lines(Unit::query(), 'name') as $u) {
            yield [$u->name, self::word('types', $u->type), $u->length_cm === null ? null : $u->length_cm / 100, $u->width_cm === null ? null : $u->width_cm / 100, $u->capacity, self::word('states', $u->state)];
        }
    }

    private function batches(): iterable
    {
        yield self::head(['name', 'kind', 'breed', 'shed', 'placed_on', 'placed', 'left', 'dead', 'culled', 'sold', 'state', 'closed_on', 'cost', 'income']);
        $birds = LedgerBalance::where('ledger', 'birds')->whereNotNull('batch_id')->get()->groupBy('batch_id')->map(fn ($r) => $r->groupBy('account')->map->sum('qty'));
        $money = LedgerBalance::where('ledger', 'money')->whereNotNull('batch_id')->whereIn('account', ['batch', 'income'])->get()->groupBy('batch_id')->map(fn ($r) => $r->groupBy('account')->map->sum('qty'));
        foreach (self::lines(Batch::query(), 'placed_on') as $b) {
            $of = fn (string $account) => (int) ($birds[$b->id][$account] ?? 0);
            yield [$b->name, self::word('kinds', $b->kind), $b->breed, $this->units[$b->unit_id] ?? null, $b->placed_on, $b->placed, $of('shed'), $of('dead'), $of('culled'), $of('sold'), self::word('states', $b->state), $b->closed_on,
                ($money[$b->id]['batch'] ?? 0) / 100, -($money[$b->id]['income'] ?? 0) / 100];
        }
    }

    private function animals(): iterable
    {
        yield self::head(['tag', 'name', 'kind', 'sex', 'breed', 'born_on', 'mother', 'father', 'state', 'since', 'calved_on', 'lactation', 'shed', 'chip']);
        foreach (self::lines(Animal::query(), 'created_at') as $a) {
            yield [$a->tag, $a->name, self::word('kinds', $a->species), self::word('sexes', $a->sex), $a->breed, $a->born_on, $this->animals[$a->mother_id] ?? null, $a->father, self::word('states', $a->state), $a->state_since, $a->calved_on, $a->lactation, $this->units[$a->unit_id] ?? null, $a->chip];
        }
    }

    /** Weights, water and warmth: everything that was measured. */
    private function weights(): iterable
    {
        yield self::head(['day', 'what', 'value', 'batch', 'animal', 'void']);
        foreach (self::lines(Reading::query()) as $r) {
            yield [$r->work_date, self::word('metrics', $r->metric), $r->metric === 'temp' ? $r->value / 10 : $r->value, $this->batches[$r->batch_id] ?? null, $this->animals[$r->animal_id] ?? null, $r->void ? __('all.yes') : null];
        }
    }

    private function items(): iterable
    {
        yield self::head(['name', 'kind', 'maker', 'pack', 'in_store', 'value_taka']);
        $have = LedgerBalance::whereIn('ledger', ['stock', 'money'])->where('account', 'store')->get()->groupBy('item_id')->map(fn ($r) => $r->groupBy('ledger')->map->sum('qty'));
        foreach (self::lines(Item::query(), 'name') as $i) {
            yield [$i->name, self::word('things', $i->kind), $i->maker, $i->pack, (int) ($have[$i->id]['stock'] ?? 0), ($have[$i->id]['money'] ?? 0) / 100];
        }
    }

    private function parties(): iterable
    {
        yield self::head(['name', 'kind', 'phone', 'we_get', 'we_owe', 'limit']);
        $open = LedgerBalance::where('ledger', 'money')->whereIn('account', ['payable', 'receivable'])->get()->groupBy('party_id')->map(fn ($r) => $r->groupBy('account')->map->sum('qty'));
        foreach (self::lines(Party::query(), 'name') as $p) {
            yield [$p->name, self::word('partners', $p->kind), $p->phone, ($open[$p->id]['receivable'] ?? 0) / 100, -($open[$p->id]['payable'] ?? 0) / 100, $p->credit_limit_p === null ? null : $p->credit_limit_p / 100];
        }
    }

    private function treatments(): iterable
    {
        yield self::head(['starts_on', 'last_dose_on', 'batch', 'animal', 'medicine', 'antibiotic', 'reason', 'dose', 'advised_by', 'meat_days', 'milk_days', 'egg_days', 'source', 'state']);
        foreach (self::lines(Treatment::query(), 'starts_on') as $t) {
            yield [$t->starts_on, $t->last_dose_on, $this->batches[$t->batch_id] ?? null, $this->animals[$t->animal_id] ?? null, $t->medicine, self::yes($t->antibiotic === null ? null : (bool) $t->antibiotic), $t->reason, $t->dose, $t->advised_by, $t->meat_days, $t->milk_days, $t->egg_days, $t->period_source, self::word('states', $t->state)];
        }
    }

    private function vaccinations(): iterable
    {
        yield self::head(['due_on', 'done_on', 'state', 'batch', 'animal', 'name', 'way', 'count', 'lot', 'expires_on', 'given_by', 'reason', 'source']);
        foreach (self::lines(Vaccination::query(), 'due_on') as $v) {
            yield [$v->due_on, $v->done_on, self::word('states', $v->state), $this->batches[$v->batch_id] ?? null, $this->animals[$v->animal_id] ?? null, $v->name, $v->way, $v->count, $v->lot_no, $v->expires_on, $v->given_by, $v->reason, $v->source];
        }
    }

    /** The small books: visitors, loans, machines, wages, papers and the like. */
    private function records(): iterable
    {
        yield self::head(['day', 'book', 'until', 'open', 'batch', 'animal', 'party', 'data']);
        foreach (self::lines(Record::where('kind', '!=', 'bring'), 'on') as $r) {
            yield [$r->on, self::word('books', $r->kind), $r->until, self::yes($r->open), $this->batches[$r->batch_id] ?? null, $this->animals[$r->animal_id] ?? null, $this->parties[$r->party_id] ?? null, self::data($r->data)];
        }
    }

    /** Each movement twice, out of one account and into another, so that every sheet adds up to zero. */
    private function ledger(string $ledger): iterable
    {
        yield self::head(['day', 'account', 'line', match ($ledger) {
            'money' => 'taka', 'milk' => 'litres', 'stock' => 'grams', default => 'count'
        }, 'batch', 'animal', 'item', 'party', 'entry']);
        $part = self::PARTS[$ledger] ?? 1;
        foreach (self::lines(LedgerLine::where('ledger', $ledger)) as $l) {
            yield [$l->work_date, self::word("accounts.$ledger", $l->account), self::word('grades', $l->grade), $part === 1 ? $l->qty : $l->qty / $part, $this->batches[$l->batch_id] ?? null, $this->animals[$l->animal_id] ?? null, $this->items[$l->item_id] ?? null, $this->parties[$l->party_id] ?? null, $l->operation_id];
        }
    }

    /** The photos and voices themselves are opened in the app; here stands which there are. */
    private function files(): iterable
    {
        yield self::head(['day', 'what', 'batch', 'animal', 'note', 'bytes']);
        foreach (self::lines(File::where('removed', false), 'work_date') as $f) {
            yield [$f->work_date, self::word('media', $f->kind), $this->batches[$f->batch_id] ?? null, $this->animals[$f->animal_id] ?? null, $f->note, $f->bytes];
        }
    }

    private function entries(): iterable
    {
        yield self::head(['entry', 'day', 'written_at', 'who', 'type', 'state', 'data']);
        foreach (self::lines(Operation::query()) as $o) {
            yield [$o->id, $o->work_date, $o->received_at->timezone('Asia/Dhaka')->format('Y-m-d H:i'), $this->people[$o->user_id] ?? null, $o->type, self::word('states', $o->status), self::data($o->data)];
        }
    }
}
