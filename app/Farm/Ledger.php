<?php

namespace App\Farm;

use App\Models\LedgerBalance;
use App\Models\LedgerLine;
use App\Models\Operation;
use App\Ops\Refused;
use Illuminate\Support\Facades\DB;
use LogicException;

/**
 * The only way to change a quantity. Call inside a transaction.
 * A move takes from one account and gives to another, so every ledger adds up to zero at any time.
 */
final class Ledger
{
    private const SUBJECTS = ['batch_id', 'item_id', 'animal_id', 'party_id', 'unit_id', 'grade'];

    /** Accounts that count real things and can therefore not go below zero. */
    private const REAL = ['birds:shed', 'eggs:store', 'milk:tank'];

    /**
     * @param  array{0: string, 1?: array<string, ?string>}  $from  account and what it is about
     * @param  array{0: string, 1?: array<string, ?string>}  $to
     */
    public static function move(Operation $op, string $ledger, array $from, array $to, int $qty): void
    {
        if ($qty === 0) {
            return;
        }
        self::post($op, $ledger, [[$from[0], $from[1] ?? [], -$qty], [$to[0], $to[1] ?? [], $qty]]);
    }

    /** @param list<array{0: string, 1: array<string, ?string>, 2: int}> $lines */
    public static function post(Operation $op, string $ledger, array $lines): void
    {
        if (array_sum(array_column($lines, 2)) !== 0) {
            throw new LogicException("The $ledger lines do not add up to zero.");
        }
        // Always in the same order, so that two operations never wait for each other.
        usort($lines, fn ($a, $b) => self::key($ledger, $a[0], $a[1]) <=> self::key($ledger, $b[0], $b[1]));
        foreach ($lines as [$account, $about, $qty]) {
            if ($qty === 0) {
                continue;
            }
            $balance = self::locked($ledger, $account, $about);
            $after = $balance->qty + $qty;
            if ($qty < 0 && $after < 0 && in_array("$ledger:$account", self::REAL, true)) {
                throw new Refused("not_enough_$ledger", ['have' => $balance->qty, 'asked' => -$qty]);
            }
            $balance->update(['qty' => $after]);
            LedgerLine::create([...self::about($about), 'operation_id' => $op->id, 'ledger' => $ledger, 'account' => $account,
                'work_date' => $op->work_date, 'qty' => $qty]);
        }
    }

    /** Turns every line of an operation around. */
    public static function reverse(Operation $old, Operation $by): void
    {
        LedgerLine::where('operation_id', $old->id)->orderBy('id')->get()->groupBy('ledger')->each(
            fn ($lines, $ledger) => self::post($by, $ledger, $lines->map(
                fn ($l) => [$l->account, $l->only(self::SUBJECTS), -$l->qty])->all()));
    }

    public static function balance(string $ledger, string $account, array $about = []): int
    {
        return (int) LedgerBalance::where('key_hash', self::key($ledger, $account, $about))->value('qty');
    }

    /** The sum over all subjects that match, such as the feed value of a whole batch. */
    public static function total(string $ledger, string|array $accounts, array $where = []): int
    {
        return (int) LedgerBalance::where('ledger', $ledger)->whereIn('account', (array) $accounts)->where($where)->sum('qty');
    }

    public static function locked(string $ledger, string $account, array $about = []): LedgerBalance
    {
        $key = self::key($ledger, $account, $about);
        $farm = app(CurrentFarm::class)->id();
        // First make sure that the row is there: two first writers meet at the unique key and not at a missing row.
        DB::table('ledger_balances')->insertOrIgnore([...self::about($about), 'farm_id' => $farm, 'key_hash' => $key,
            'ledger' => $ledger, 'account' => $account, 'qty' => 0]);

        return LedgerBalance::where('key_hash', $key)->lockForUpdate()->firstOrFail();
    }

    /** @return list<array{key: string, stored: int, lines: int}> accounts whose stored total is not the sum of their lines */
    public static function mismatches(): array
    {
        $sums = [];
        LedgerLine::query()->toBase()->selectRaw('ledger, account, '.implode(', ', self::SUBJECTS).', SUM(qty) AS total')
            ->groupBy(['ledger', 'account', ...self::SUBJECTS])->orderBy('ledger')->each(function ($r) use (&$sums) {
                $sums[self::key($r->ledger, $r->account, (array) $r)] = (int) $r->total;
            });
        $wrong = [];
        foreach (LedgerBalance::query()->toBase()->pluck('qty', 'key_hash') as $key => $stored) {
            if ((int) $stored !== ($sums[$key] ?? 0)) {
                $wrong[] = ['key' => $key, 'stored' => (int) $stored, 'lines' => $sums[$key] ?? 0];
            }
            unset($sums[$key]);
        }
        foreach ($sums as $key => $lines) {
            $wrong[] = ['key' => $key, 'stored' => 0, 'lines' => $lines];
        }

        return $wrong;
    }

    private static function about(array $about): array
    {
        return array_merge(array_fill_keys(self::SUBJECTS, null), array_intersect_key($about, array_flip(self::SUBJECTS)));
    }

    private static function key(string $ledger, string $account, array $about): string
    {
        return sha1(implode('|', [$ledger, $account, ...array_values(self::about($about))]));
    }
}
