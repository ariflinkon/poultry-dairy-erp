<?php

namespace App\Farm;

use App\Calc\Calc;
use App\Models\Animal;
use App\Models\AnimalEvent;
use App\Models\Batch;
use App\Models\Farm;
use App\Models\Item;
use App\Models\LedgerLine;
use App\Models\Membership;
use App\Models\Operation;
use App\Models\Party;
use App\Models\Record;
use App\Models\Treatment;
use App\Models\Unit;
use App\Models\User;
use App\Models\Vaccination;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Lang;

/**
 * The reports of a span of days (F130) and the papers for an office (F131). Each is a list of tables with typed columns,
 * so that the PDF and the Excel file say the same.
 *
 * @phpstan-type Table array{title: string, cols: list<array{string, string}>, rows: list<list<string|int|null>>, sum?: list<string|int|null>, note?: string}
 */
final class Report
{
    /** Who may ask for which. Nobody is shown the sum of sheds that are not theirs. */
    public const NEEDS = ['production' => 'accept', 'feed' => 'accept', 'health' => 'see.health', 'money' => 'see.money', 'official' => 'farm.manage', 'all' => 'farm.manage'];

    private bool $money;

    private Collection $batches;

    private Collection $animals;

    private Collection $units;

    public function __construct(private readonly Membership $me, private readonly string $from, private readonly string $to)
    {
        $this->money = $me->can('see.money');
        $this->batches = Batch::orderBy('placed_on')->get()->keyBy('id');
        $this->animals = Animal::get()->keyBy('id');
        $this->units = Unit::orderBy('name')->get()->keyBy('id');
    }

    public static function may(Membership $me, string $what): bool
    {
        return $me->can(self::NEEDS[$what]) || (in_array($what, ['production', 'feed'], true) && $me->can('see.money'));
    }

    /** @return list<Table> tables without any line are left out */
    public function of(string $what): array
    {
        if ($what === 'all') {
            return array_merge(...array_map(fn ($w) => $this->of($w), array_values(array_filter(['production', 'feed', 'health', 'money'], fn ($w) => self::may($this->me, $w)))));
        }
        $tables = match ($what) {
            'production' => [$this->totals(), $this->flocks(), $this->days()],
            'feed' => [$this->eaten(), $this->bought(), $this->stock()],
            'health' => [$this->deaths(), $this->medicines(), $this->vaccines()],
            'money' => $this->money(),
            'official' => [$this->facts(), $this->here(), $this->papers(), $this->vaccines(), $this->medicines(), $this->deaths()],
        };

        return array_values(array_filter($tables, fn ($t) => $t['rows'] !== []));
    }

    private function table(string $title, array $cols, iterable $rows, ?array $sum = null, ?string $note = null): array
    {
        return ['title' => __("report.$title"), 'cols' => array_map(fn ($k, $type) => [__("report.$k"), $type], array_keys($cols), $cols), 'rows' => collect($rows)->values()->all(), 'sum' => $sum, 'note' => $note === null ? null : __("report.$note")];
    }

    private function about(object $r): string
    {
        $batch = $this->batches->get($r->batch_id);
        $animal = $this->animals->get($r->animal_id);

        return match (true) {
            $batch !== null => implode(', ', array_filter([$this->units->get($batch->unit_id)?->name, $batch->name])),
            $animal !== null => implode(', ', array_filter([$animal->tag, $animal->name])),
            default => __('report.whole_farm'),
        };
    }

    private function totals(): array
    {
        $sum = DayBook::between($this->from, $this->to, false);
        $days = Calc::ageDays($this->from, $this->to) + 1;
        $rows = [];
        foreach (['dead' => 'count', 'culled' => 'count', 'eggs' => 'count', 'milk_ml' => 'litre', 'feed_g' => 'kg'] as $key => $type) {
            if ($sum[$key] !== 0) {
                $rows[] = [__("report.$key"), Cell::said($type, $sum[$key]), ($a = Calc::ratio([$sum[$key]], $days)) === 0 ? null : Cell::said($type, $a)];
            }
        }

        return $this->table('totals', ['what' => 'text', 'total' => 'said', 'a_day' => 'said'], $rows);
    }

    private function days(): array
    {
        $rows = [];
        foreach (DayBook::daily($this->from, $this->to) as $on => $d) {
            $rows[] = [$on, $d['dead'], $d['culled'], $d['eggs'], $d['milk_ml'], $d['feed_g']];
        }
        // What this farm does not have is no column of zeros.
        $cols = ['day' => 'date', 'dead' => 'count', 'culled' => 'count', 'eggs' => 'count', 'milk_ml' => 'litre', 'feed_g' => 'kg'];
        foreach (array_reverse(range(1, 5)) as $i) {
            if (array_sum(array_column($rows, $i)) === 0) {
                unset($cols[array_keys($cols)[$i]]);
                foreach ($rows as &$row) {
                    array_splice($row, $i, 1);
                }
                unset($row);
            }
        }

        return $this->table('days', $cols, count($cols) > 1 ? $rows : []);
    }

    private function running(): Collection
    {
        return $this->batches->filter(fn ($b) => $b->placed_on <= $this->to && ($b->closed_on === null || $b->closed_on >= $this->from));
    }

    private function flocks(): array
    {
        $rows = $this->running()->map(function ($b) {
            $f = $b->state === 'closed' ? $b->snapshot : FlockFigures::of($b, $this->to);

            return [$this->about((object) ['batch_id' => $b->id, 'animal_id' => null]), $b->placed_on, $b->closed_on, $f['placed'], $f['left'], $f['death_x10'], $f['avg_on'] > $b->placed_on ? $f['avg_g'] : null, $f['fcr_x100'], $f['eggs'] ?: null];
        });

        return $this->table('flocks', ['batch' => 'text', 'placed_on' => 'date', 'closed_on' => 'date', 'placed' => 'count', 'left' => 'count', 'death' => 'percent', 'avg_g' => 'gram', 'fcr' => 'ratio', 'eggs' => 'count'], $rows, null, 'flocks_note');
    }

    private function eaten(): array
    {
        $items = Item::pluck('name', 'id');
        $costs = LedgerLine::where('ledger', 'money')->whereIn('account', ['batch', 'animal', 'shared'])->where('grade', 'feed')->whereNotNull('item_id')->whereBetween('work_date', [$this->from, $this->to])
            ->groupBy('item_id', 'batch_id')->selectRaw('item_id, batch_id, SUM(qty) AS total')->toBase()->get()->keyBy(fn ($l) => "$l->item_id $l->batch_id");
        // The cows eat together, so they stand on one line.
        $lines = LedgerLine::where('ledger', 'stock')->where('account', 'used')->whereBetween('work_date', [$this->from, $this->to])
            ->groupBy('item_id', 'batch_id')->selectRaw('item_id, batch_id, SUM(qty) AS total')->toBase()->get()->filter(fn ($l) => (int) $l->total !== 0)->sortBy(fn ($l) => $this->batches->get($l->batch_id)?->placed_on ?? '9');
        $rows = $lines->map(fn ($l) => [$l->batch_id === null ? __('report.herd') : $this->about((object) ['batch_id' => $l->batch_id, 'animal_id' => null]), $items[$l->item_id] ?? '', (int) $l->total,
            ...($this->money ? [(int) ($costs->get("$l->item_id $l->batch_id")?->total ?? 0)] : [])])->values();
        $sum = [__('report.total'), null, $rows->sum(2), ...($this->money ? [$rows->sum(3)] : [])];

        return $this->table('eaten', ['who' => 'text', 'feed' => 'text', 'feed_g' => 'kg'] + ($this->money ? ['cost' => 'taka'] : []), $rows, $sum);
    }

    private function bought(): array
    {
        $items = Item::get()->keyBy('id');
        $parties = Party::pluck('name', 'id');
        $rows = Operation::where('type', 'stock.buy')->where('status', 'done')->whereBetween('work_date', [$this->from, $this->to])->orderBy('work_date')->orderBy('id')->get()
            ->filter(fn ($o) => $items->get($o->data['item_id'])?->kind === 'feed')
            ->map(fn ($o) => [$o->work_date, $items[$o->data['item_id']]->name, $parties[$o->data['party_id'] ?? ''] ?? null, $o->data['qty'], ...($this->money ? [$o->data['cost_p']] : [])])->values();

        return $this->table('bought', ['day' => 'date', 'feed' => 'text', 'dealer' => 'text', 'feed_g' => 'kg'] + ($this->money ? ['cost' => 'taka'] : []), $rows, [__('report.total'), null, null, $rows->sum(3), ...($this->money ? [$rows->sum(4)] : [])]);
    }

    private function stock(): array
    {
        $left = LedgerLine::where('ledger', 'stock')->where('account', 'store')->where('work_date', '<=', $this->to)->groupBy('item_id')->selectRaw('item_id, SUM(qty) AS total')->pluck('total', 'item_id');
        $rows = Item::where('kind', 'feed')->orderBy('name')->get()->filter(fn ($i) => (int) ($left[$i->id] ?? 0) !== 0)->map(fn ($i) => [$i->name, (int) $left[$i->id]]);

        return $this->table('stock', ['feed' => 'text', 'feed_g' => 'kg'], $rows);
    }

    private function deaths(): array
    {
        $lines = LedgerLine::where('ledger', 'birds')->whereIn('account', ['dead', 'culled'])->whereBetween('work_date', [$this->from, $this->to])->groupBy('batch_id', 'account')->selectRaw('batch_id, account, SUM(qty) AS total')->toBase()->get()->groupBy('batch_id');
        $rows = $lines->map(function ($l, $id) {
            $signs = DayBook::signs([$id], $this->from, $this->to);
            arsort($signs);

            return [$this->about((object) ['batch_id' => $id, 'animal_id' => null]), (int) $l->where('account', 'dead')->sum('total'), (int) $l->where('account', 'culled')->sum('total'),
                implode(', ', array_map(fn ($s, $n) => __("report.signs.$s").' '.Words::digits($n), array_keys($signs), $signs))];
        })->filter(fn ($r) => $r[1] + $r[2] > 0);
        // An animal that died stands with its name.
        $why = AnimalEvent::where('kind', 'dead')->pluck('data', 'animal_id');
        $gone = $this->animals->where('state', 'dead')->whereBetween('state_since', [$this->from, $this->to])->map(fn ($a) => [$this->about((object) ['batch_id' => null, 'animal_id' => $a->id]), 1, 0, $why[$a->id]['reason'] ?? '']);

        return $this->table('deaths', ['who' => 'text', 'dead' => 'count', 'culled' => 'count', 'seen' => 'text'], $rows->values()->concat($gone->values()), null, 'signs_note');
    }

    private function medicines(): array
    {
        $rows = Treatment::where('state', '!=', 'void')->where('starts_on', '<=', $this->to)->where('last_dose_on', '>=', $this->from)->orderBy('starts_on')->get()->map(function ($t) {
            $held = [];
            foreach (['meat', 'milk', 'egg'] as $p) {
                // An unknown period is said to be unknown; it is never told as none.
                $held[] = __("report.$p").' '.($t->{"{$p}_days"} === null ? __('report.unknown') : __('report.n_days', ['n' => Words::digits($t->{"{$p}_days"})]));
            }

            return [$t->starts_on, $t->last_dose_on, $this->about($t), implode(', ', array_filter([$t->medicine, $t->antibiotic ? __('report.antibiotic') : null, $t->dose])), $t->reason, $t->advised_by, implode(', ', $held)];
        });

        return $this->table('medicines', ['first' => 'date', 'last' => 'date', 'who' => 'text', 'medicine' => 'text', 'why' => 'text', 'advised' => 'text', 'held' => 'text'], $rows);
    }

    private function vaccines(): array
    {
        $rows = Vaccination::where('state', 'done')->whereBetween('done_on', [$this->from, $this->to])->orderBy('done_on')->get()
            ->map(fn ($v) => [$v->done_on, $v->species !== null ? __('report.herd') : $this->about($v), $v->name, $v->count, $v->lot_no, $v->given_by]);

        return $this->table('vaccines', ['day' => 'date', 'who' => 'text', 'vaccine' => 'text', 'count' => 'count', 'lot' => 'text', 'by' => 'text'], $rows);
    }

    /** @return list<Table> */
    private function money(): array
    {
        $all = Books::profit('farm', $this->from, $this->to)[0] ?? null;
        $name = fn (string $grade) => Lang::has("books.grade.$grade") ? __("books.grade.$grade") : __('books.grade.other');
        $lines = fn (string $side) => collect((array) ($all[$side] ?? []))->map(fn ($p, $grade) => [$name($grade), $p])->sortByDesc(1)->values();
        [$in, $out] = [$lines('income'), $lines('cost')];
        if (($all['wear_p'] ?? 0) !== 0) {
            $out->push([__('books.wear'), $all['wear_p']]);
        }
        $result = $all === null ? [] : [[__('report.income'), $in->sum(1)], [__('report.costs'), $out->sum(1)], [__('report.rest'), $all['profit_p']]];
        $batches = collect(Books::profit('batch', $this->from, $this->to))->filter(fn ($r) => $r['key'] !== null)
            ->map(fn ($r) => [$r['name'], array_sum((array) $r['income']), array_sum((array) $r['cost']), $r['profit_p']]);
        $debts = Party::orderBy('name')->get()->map(function ($p) {
            $sum = LedgerLine::where('ledger', 'money')->where('party_id', $p->id)->where('work_date', '<=', $this->to)->whereIn('account', ['payable', 'receivable', 'loan'])->groupBy('account')->selectRaw('account, SUM(qty) AS total')->pluck('total', 'account');

            return [$p->name, (int) ($sum['receivable'] ?? 0), -(int) ($sum['payable'] ?? 0) - (int) ($sum['loan'] ?? 0)];
        })->filter(fn ($r) => $r[1] !== 0 || $r[2] !== 0);

        return [
            $this->table('result', ['what' => 'text', 'amount' => 'taka'], $result, null, 'result_note'),
            $this->table('income_lines', ['what' => 'text', 'amount' => 'taka'], $in, [__('report.total'), $in->sum(1)]),
            $this->table('cost_lines', ['what' => 'text', 'amount' => 'taka'], $out, [__('report.total'), $out->sum(1)]),
            $this->table('batch_money', ['batch' => 'text', 'income' => 'taka', 'costs' => 'taka', 'rest' => 'taka'], $batches),
            ...($this->me->can('see.debts') ? [$this->table('debts', ['name' => 'text', 'we_get' => 'taka', 'we_owe' => 'taka'], $debts)] : []),
        ];
    }

    private function facts(): array
    {
        $farm = Farm::findOrFail(app(CurrentFarm::class)->id());
        $sheds = $this->units->map(fn ($u) => $u->name.($u->capacity ? ' ('.Words::number($u->capacity).')' : ''))->join(', ');
        $rows = [[__('report.name'), $farm->name], [__('report.owner'), User::find(Membership::where('role', 'owner')->value('user_id'))->name ?? ''], [__('report.kept'), collect($farm->kinds)->map(fn ($k) => __("paper.kinds.$k"))->join(', ')],
            [__('report.place'), self::place($farm)], [__('report.sheds'), $sheds]];

        return $this->table('facts', ['what' => 'text', 'written' => 'text'], array_filter($rows, fn ($r) => $r[1] !== ''));
    }

    private static function place(Farm $farm): string
    {
        $all = json_decode(file_get_contents(base_path('shared/places.json')), true)['districts'];
        $district = collect($all)->firstWhere('id', $farm->district);
        $upazila = collect($district['upazilas'] ?? [])->firstWhere(0, $farm->upazila);
        $bangla = app()->getLocale() === 'bn';

        return implode(', ', array_filter([$bangla ? $upazila[1] ?? $farm->upazila : $farm->upazila, $bangla ? $district['bn'] ?? $farm->district : $farm->district]));
    }

    private function here(): array
    {
        $birds = $this->batches->where('state', '!=', 'closed')->groupBy('kind')->map(fn ($all, $kind) => [__("paper.kinds.$kind"), $all->sum(fn ($b) => Ledger::balance('birds', 'shed', ['batch_id' => $b->id]))]);
        $animals = $this->animals->whereNotIn('state', HerdBook::GONE)->groupBy('species')->map(fn ($all, $kind) => [__("paper.kinds.$kind"), $all->count()]);

        return $this->table('here', ['kind' => 'text', 'number' => 'count'], $birds->values()->concat($animals->values()));
    }

    private function papers(): array
    {
        $rows = Record::where('kind', 'paper')->where('open', true)->orderBy('on')->get()->map(fn ($r) => [$r->data['name'], $r->data['number'] ?? null, $r->data['office'] ?? null, $r->data['given_on'] ?? null, $r->until]);

        return $this->table('papers', ['paper' => 'text', 'no' => 'text', 'office' => 'text', 'given_on' => 'date', 'until' => 'date'], $rows);
    }
}
