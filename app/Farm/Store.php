<?php

namespace App\Farm;

use App\Calc\Calc;
use App\Models\Item;
use App\Models\Operation;
use App\Ops\Refused;

/** Feed, medicine and the like: the quantity in the ledger `stock`, its value in the ledger `money`. */
final class Store
{
    /** @param array{0: string, 1?: array} $paidFrom the money account that pays: cash, bank or a dealer */
    public static function buy(Operation $op, Item $item, int $qty, int $costP, array $paidFrom): void
    {
        $about = ['item_id' => $item->id];
        Ledger::move($op, 'stock', ['outside'], ['store', $about], $qty);
        Ledger::move($op, 'money', $paidFrom, ['store', $about], $costP);
        $item->update(['price_p' => Calc::ratio([$costP, 1000], $qty)]);
        self::settle($op, $about);
    }

    /**
     * Uses something for a batch or an animal, at the average price of what is in store. Returns the value used.
     * More may be used than was written as bought: the last price then counts, and the shortage shows in the store.
     */
    public static function use(Operation $op, Item $item, int $qty, string $account, array $for): int
    {
        $about = ['item_id' => $item->id];
        $stock = Ledger::locked('stock', 'store', $about)->qty;
        $value = Ledger::locked('money', 'store', $about)->qty;
        $cost = match (true) {
            $stock > 0 && $value > 0 && $qty <= $stock => Calc::ratio([$value, $qty], $stock),
            $item->price_p !== null => Calc::ratio([$qty, $item->price_p], 1000),
            default => throw new Refused('price_missing', ['item' => $item->name]),
        };
        Ledger::move($op, 'stock', ['store', $about], ['used', $about + $for], $qty);
        Ledger::move($op, 'money', ['store', $about], [$account, $about + $for], $cost);
        self::settle($op, $about);

        return $cost;
    }

    /** An empty store has no value. What is left through a changed price goes to its own account. */
    private static function settle(Operation $op, array $about): void
    {
        if (Ledger::balance('stock', 'store', $about) === 0 && ($rest = Ledger::balance('money', 'store', $about)) !== 0) {
            Ledger::move($op, 'money', ['store', $about], ['price_difference', $about], $rest);
        }
    }
}
