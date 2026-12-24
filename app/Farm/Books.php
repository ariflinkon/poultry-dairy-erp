<?php

namespace App\Farm;

use App\Calc\Calc;
use App\Models\Animal;
use App\Models\Batch;
use App\Models\Farm;
use App\Models\Item;
use App\Models\LedgerLine;
use App\Models\Operation;
use App\Models\Party;
use App\Models\Record;
use App\Models\Treatment;
use App\Models\Unit;
use Illuminate\Support\Collection;

/** The accounts of the farm, read from the ledger `money`. Nothing here is stored, so no figure can differ from its lines. */
final class Books
{
    public const PURSES = ['cash', 'bkash', 'nagad', 'bank'];

    private const COSTS = ['batch', 'animal', 'shared'];

    /**
     * Income and costs line by line for each month, batch, shed, animal, or the whole farm.
     *
     * @return list<array{key: ?string, name: ?string, income: array<string, int>, cost: array<string, int>, own_p: int, wear_p: int, profit_p: int, with_own_p: int}>
     */
    public static function profit(string $by, string $from, string $to): array
    {
        $batches = Batch::get(['id', 'name', 'unit_id'])->keyBy('id');
        $animals = Animal::get(['id', 'name', 'tag', 'unit_id'])->keyBy('id');
        $unit = fn ($r) => $batches->get($r->batch_id)?->unit_id ?? $animals->get($r->animal_id)?->unit_id;
        $key = fn ($r, string $on) => match ($by) {
            'month' => substr($on, 0, 7), 'batch' => $r->batch_id, 'animal' => $r->animal_id, 'unit' => $unit($r), 'farm' => 'farm',
        };
        $rows = [];
        $at = function (?string $k) use (&$rows): string {
            $rows[$k ?? ''] ??= ['key' => $k, 'income' => [], 'cost' => [], 'own_p' => 0, 'wear_p' => 0];

            return $k ?? '';
        };
        // What a batch had cost before the app belongs to the batch, and to no month.
        $lines = LedgerLine::where('ledger', 'money')->whereIn('account', ['income', ...self::COSTS])->whereBetween('work_date', [$from, $to])
            ->when($by === 'month', fn ($q) => $q->where(fn ($q) => $q->whereNull('grade')->orWhere('grade', '!=', 'before')))
            ->groupBy('work_date', 'account', 'grade', 'batch_id', 'animal_id')->selectRaw('work_date, account, grade, batch_id, animal_id, SUM(qty) AS total')->get();
        foreach ($lines as $l) {
            $k = $at($key($l, $l->work_date));
            [$side, $sign] = $l->account === 'income' ? ['income', -1] : ['cost', 1];
            $grade = $l->grade ?? 'other';
            $rows[$k][$side][$grade] = ($rows[$k][$side][$grade] ?? 0) + $sign * (int) $l->total;
        }
        // Work of the family and what the house ate: beside the profit, never in the ledger.
        foreach (Record::where('kind', 'own')->whereBetween('on', [$from, $to])->get() as $r) {
            $rows[$at($key($r, $r->on))]['own_p'] += $r->data['what'] === 'labour' ? $r->data['amount_p'] : -$r->data['amount_p'];
        }
        if (in_array($by, ['month', 'farm'], true)) {
            foreach (Record::where('kind', 'machine')->where('on', '<=', $to)->get() as $r) {
                $worth = fn (string $on) => $on <= $r->on ? $r->data['price_p'] : self::worth($r, $on);
                for ($month = max(substr($from, 0, 7), substr($r->on, 0, 7)); $month <= substr($to, 0, 7); $month = substr(Calc::addDays("$month-01", 31), 0, 7)) {
                    $end = min($to, Calc::addDays(substr(Calc::addDays("$month-01", 31), 0, 7).'-01', -1));
                    $rows[$at($by === 'farm' ? 'farm' : $month)]['wear_p'] += $worth(Calc::addDays(max($from, "$month-01"), -1)) - $worth($end);
                }
            }
        }
        $units = Unit::pluck('name', 'id');
        ksort($rows);

        return array_values(array_map(function (array $r) use ($by, $batches, $animals, $units) {
            foreach (['income', 'cost'] as $side) {
                $r[$side] = array_filter($r[$side]);
            }
            $profit = array_sum($r['income']) - array_sum($r['cost']) - $r['wear_p'];

            return ['name' => match ($by) {
                'batch' => $batches->get($r['key'])?->name, 'unit' => $units[$r['key']] ?? null, 'animal' => $animals->get($r['key'])?->name ?? $animals->get($r['key'])?->tag, default => null,
            }, 'profit_p' => $profit, 'with_own_p' => $profit - $r['own_p']] + ['income' => (object) $r['income'], 'cost' => (object) $r['cost']] + $r;
        }, $rows));
    }

    public static function worth(Record $machine, string $on): int
    {
        return Calc::wear($machine->data['price_p'], $machine->data['end_p'] ?? 0, $machine->data['months'], $machine->on, $on)['worthP'];
    }

    /**
     * Every account with its total on a day. Debits stand with a plus and credits with a minus, and together they are zero.
     *
     * @return list<array{account: string, grade: ?string, p: int}>
     */
    public static function trial(string $on): array
    {
        return LedgerLine::where('ledger', 'money')->where('work_date', '<=', $on)->groupBy('account', 'grade')->selectRaw('account, grade, SUM(qty) AS total')->orderBy('account')->orderBy('grade')->get()
            ->map(fn ($l) => ['account' => $l->account, 'grade' => $l->grade, 'p' => (int) $l->total])->filter(fn ($l) => $l['p'] !== 0)->values()->all();
    }

    /** What the farm has, what it owes, and what is the owner's. */
    public static function balance(string $on): array
    {
        $sum = collect(self::trial($on))->groupBy('account')->map->sum('p');
        $of = fn (string ...$accounts) => array_sum(array_map(fn ($a) => $sum[$a] ?? 0, $accounts));
        $machines = Record::where('kind', 'machine')->where('on', '<=', $on)->get()->sum(fn ($m) => self::worth($m, $on));
        $has = array_map(fn ($a) => $of($a), array_combine(self::PURSES, self::PURSES)) + ['receivable' => $of('receivable'), 'advance' => $of('advance'), 'store' => $of('store', 'mixing', 'buying'), 'machines' => $machines];
        $owes = ['payable' => -$of('payable'), 'loan' => -$of('loan')];
        $result = -$of('income', ...self::COSTS, ...['price_difference']) - ($of('asset') - $machines);

        return ['on' => $on, 'has' => $has, 'owes' => $owes, 'owner' => ['put_in' => -$of('owner', 'opening'), 'result' => $result],
            'even' => array_sum($has) - array_sum($owes) + $of('owner', 'opening') - $result === 0,
            // Living animals were bought as a cost. What they are worth by the farm's own rule stands beside the balance.
            'living' => self::living($on)];
    }

    /** The present worth of cows by the rule in the settings (F119). Without a rule there is no value. */
    public static function living(string $on): ?array
    {
        $rule = Farm::findOrFail(app(CurrentFarm::class)->id())->setting('cow_worth');
        if (! isset($rule['months'])) {
            return null;
        }
        $bought = LedgerLine::where('ledger', 'money')->where('account', 'animal')->where('grade', 'bought')->where('work_date', '<=', $on)->groupBy('animal_id')->havingRaw('SUM(qty) > 0')
            ->selectRaw('animal_id, SUM(qty) AS total, MIN(work_date) AS day')->get()->keyBy('animal_id');
        $rows = Animal::whereNotIn('state', HerdBook::GONE)->whereIn('id', $bought->keys())->get()->map(function ($a) use ($bought, $rule, $on) {
            [$price, $day] = [(int) $bought[$a->id]->total, $bought[$a->id]->day];

            return ['id' => $a->id, 'name' => $a->name ?? $a->tag, 'worth_p' => Calc::wear($price, min($price, $rule['end_p'] ?? 0), $rule['months'], $day, $on)['worthP']];
        });

        return ['p' => $rows->sum('worth_p'), 'animals' => $rows->values()->all()];
    }

    /** The book of one dealer or buyer, oldest first, with the entry behind every line. */
    public static function party(string $party): array
    {
        $lines = LedgerLine::where('ledger', 'money')->whereIn('account', ['payable', 'receivable', 'loan'])->where('party_id', $party)->orderBy('work_date')->orderBy('operation_id')->orderBy('account')->orderBy('id')->get();
        $ops = Operation::whereIn('id', $lines->pluck('operation_id')->unique())->get(['id', 'type', 'status', 'data'])->keyBy('id');
        $items = Item::pluck('name', 'id');

        // A corrected entry and its correction cancel out, and a dealer never saw either of them.
        return $lines->reject(fn ($l) => $ops[$l->operation_id]->status === 'reversed' || $ops[$l->operation_id]->type === 'entry.correct')
            ->map(fn ($l) => ['on' => $l->work_date, 'account' => $l->account, 'p' => (int) $l->qty, 'type' => $ops[$l->operation_id]->type, 'operation_id' => $l->operation_id,
                'item' => $items[$ops[$l->operation_id]->data['item_id'] ?? ''] ?? null, 'qty' => $ops[$l->operation_id]->data['qty'] ?? $ops[$l->operation_id]->data['weight_g'] ?? $ops[$l->operation_id]->data['pieces'] ?? $ops[$l->operation_id]->data['ml'] ?? null])->values()->all();
    }

    /** What one buyer took, sale by sale. @return list<array{on: string, what: string, qty: int, price_p: int, amount_p: int, session: ?string}> */
    public static function sales(string $party, string $from, string $to): array
    {
        $out = [];
        foreach (Operation::whereIn('type', ['batch.sell', 'eggs.out', 'milk.sell', 'milk.round', 'other.sell', 'animal.sell'])->where('status', 'done')->whereBetween('work_date', [$from, $to])->orderBy('work_date')->orderBy('id')->get() as $o) {
            $lines = $o->type === 'milk.round' ? $o->data['lines'] : [$o->data];
            foreach ($lines as $l) {
                if (($l['party_id'] ?? null) !== $party) {
                    continue;
                }
                [$what, $qty] = match ($o->type) {
                    'batch.sell' => ['birds', $l['weight_g']], 'eggs.out' => ['eggs', $l['pieces']], 'animal.sell' => ['animal', 1000], 'other.sell' => [$l['what'], 1000], default => ['milk', $l['ml']],
                };
                if ($qty > 0) {
                    $price = $l['price_p'] ?? $l['amount_p'];
                    $out[] = ['on' => $o->work_date, 'what' => $what, 'qty' => $qty, 'price_p' => $price, 'amount_p' => Calc::amount($qty, $price), 'session' => $o->data['session'] ?? null];
                }
            }
        }

        return $out;
    }

    /** @return Collection<string, array> how old the debt of each buyer is, the oldest paid first */
    public static function ages(string $today): Collection
    {
        return LedgerLine::where('ledger', 'money')->where('account', 'receivable')->orderBy('work_date')->orderBy('id')->get()->groupBy('party_id')
            ->map(fn ($lines) => Calc::aging($lines->map(fn ($l) => ['on' => $l->work_date, 'p' => (int) $l->qty])->all(), $today));
    }

    private const SALES = ['batch.sell' => ['birds', 'weight_g', 1000], 'eggs.out' => ['eggs', 'pieces', 1000], 'milk.sell' => ['milk', 'ml', 1000]];

    /** What each buyer pays on average, and after how many days (F109). */
    public static function buyers(string $from, string $to): array
    {
        $rows = [];
        $add = function (string $party, string $what, int $qty, int $amount) use (&$rows) {
            $row = &$rows["$party $what"];
            $row ??= ['party_id' => $party, 'what' => $what, 'qty' => 0, 'amount_p' => 0, 'times' => 0];
            $row['qty'] += $qty;
            $row['amount_p'] += $amount;
            $row['times']++;
        };
        foreach (Operation::whereIn('type', [...array_keys(self::SALES), 'milk.round'])->where('status', 'done')->whereBetween('work_date', [$from, $to])->get() as $o) {
            if ($o->type === 'milk.round') {
                foreach ($o->data['lines'] as $l) {
                    $l['ml'] === 0 ?: $add($l['party_id'], 'milk', $l['ml'], Calc::amount($l['ml'], $l['price_p']));
                }
            } elseif (isset($o->data['party_id'], $o->result['amount_p']) && $o->result['amount_p'] > 0) {
                [$what, $field] = self::SALES[$o->type];
                $add($o->data['party_id'], $what, $o->data[$field], $o->result['amount_p']);
            }
        }
        $names = Party::pluck('name', 'id');
        $days = self::daysToPay();

        return collect($rows)->filter(fn ($r) => $names->has($r['party_id']))->map(fn ($r) => $r + ['name' => $names[$r['party_id']], 'price_p' => Calc::ratio([$r['amount_p'], 1000], max(1, $r['qty'])), 'days_to_pay' => $days[$r['party_id']] ?? null])
            ->sortByDesc('price_p')->sortBy('what')->values()->all();
    }

    /** @return array<string, int> days between a sale on credit and its payment, weighted by the money, the oldest paid first */
    private static function daysToPay(): array
    {
        $out = [];
        foreach (LedgerLine::where('ledger', 'money')->where('account', 'receivable')->orderBy('work_date')->orderBy('id')->get()->groupBy('party_id') as $party => $lines) {
            $open = [];
            $paid = $weight = 0;
            foreach ($lines as $l) {
                if ($l->qty > 0) {
                    $open[] = [$l->work_date, (int) $l->qty];

                    continue;
                }
                $pay = -(int) $l->qty;
                while ($pay > 0 && $open !== []) {
                    $part = min($pay, $open[0][1]);
                    $paid += $part;
                    $weight += $part * Calc::ageDays($open[0][0], $l->work_date);
                    $pay -= $part;
                    $open[0][1] -= $part;
                    if ($open[0][1] === 0) {
                        array_shift($open);
                    }
                }
            }
            if ($paid > 0) {
                $out[$party] = Calc::ratio([$weight], $paid);
            }
        }

        return $out;
    }

    /** Feed compared by what a kilogram of meat costs with it (F073). A batch counts for a feed that was at least four fifths of what it ate. */
    public static function feeds(): array
    {
        $items = Item::get()->keyBy('id');
        $rows = [];
        foreach (Batch::where('state', 'closed')->get() as $b) {
            $eaten = [];
            foreach ((array) ($b->snapshot['feeds'] ?? []) as $item => $g) {
                $name = $items->get($item)?->maker ?? $items->get($item)?->name;
                $name === null ?: $eaten[$name] = ($eaten[$name] ?? 0) + $g;
            }
            arsort($eaten);
            $maker = array_key_first($eaten);
            $weight = ($b->snapshot['sold_g'] ?? 0);
            if ($maker === null || $weight <= 0 || array_sum($eaten) * 4 > $eaten[$maker] * 5) {
                continue;
            }
            $rows[$maker] ??= ['maker' => $maker, 'batches' => 0, 'feed_g' => 0, 'feed_p' => 0, 'weight_g' => 0];
            $rows[$maker]['batches']++;
            $rows[$maker]['feed_g'] += $b->snapshot['feed_g'];
            $rows[$maker]['feed_p'] += $b->snapshot['costs_p']['feed'] ?? 0;
            $rows[$maker]['weight_g'] += $weight;
        }

        return collect($rows)->map(fn ($r) => $r + ['feed_kg_p' => Calc::ratio([$r['feed_p'], 1000], max(1, $r['feed_g'])), 'meat_kg_p' => Calc::ratio([$r['feed_p'], 1000], $r['weight_g']), 'fcr_x100' => Calc::fcrX100($r['feed_g'], $r['weight_g'])])
            ->sortBy('meat_kg_p')->values()->all();
    }

    /** Antibiotics month by month (F078): how many treatments, and what for. */
    public static function antibiotics(string $today): array
    {
        $first = substr(Calc::addDays($today, -365), 0, 7).'-01';
        $months = [];
        foreach (Treatment::where('state', '!=', 'void')->where('antibiotic', true)->where('starts_on', '>=', $first)->orderBy('starts_on')->get() as $t) {
            $month = substr($t->starts_on, 0, 7);
            $months[$month] ??= ['month' => $month, 'times' => 0, 'days' => 0, 'without_vet' => 0];
            $months[$month]['times']++;
            $months[$month]['days'] += Calc::ageDays($t->starts_on, $t->last_dose_on) + 1;
            $months[$month]['without_vet'] += $t->advised_by === null ? 1 : 0;
        }

        return array_values($months);
    }
}
