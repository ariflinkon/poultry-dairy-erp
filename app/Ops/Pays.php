<?php

namespace App\Ops;

use App\Farm\Ledger;
use App\Models\Operation;
use App\Models\Party;

/** Money that comes in or goes out: part of it now, the rest on credit with a named person. */
final class Pays
{
    public const ACCOUNTS = 'cash,bkash,nagad,bank';

    /** Also what was paid before the farm began with the app: it counts in the result, and no purse of today changes. */
    public const FROM = self::ACCOUNTS.',opening';

    /** What was sold: income on one side, money and debt on the other. */
    public static function income(Operation $op, string $grade, array $about, int $amountP, int $paidP, string $account, ?string $partyId): void
    {
        self::split($amountP, $paidP, $partyId);
        $income = ['income', ['grade' => $grade] + $about];
        Ledger::move($op, 'money', $income, [$account], $paidP);
        Ledger::move($op, 'money', $income, ['receivable', ['party_id' => $partyId]], $amountP - $paidP);
    }

    /** What was spent, on the batch, the animal or the whole farm. */
    public static function cost(Operation $op, string $account, array $about, int $amountP, int $paidP, string $from, ?string $partyId): void
    {
        self::split($amountP, $paidP, $partyId);
        Ledger::move($op, 'money', [$from], [$account, $about], $paidP);
        Ledger::move($op, 'money', ['payable', ['party_id' => $partyId]], [$account, $about], $amountP - $paidP);
    }

    private static function split(int $amountP, int $paidP, ?string $partyId): void
    {
        if ($paidP > $amountP) {
            throw new Refused('paid_too_much');
        }
        if ($partyId !== null) {
            Party::findOr($partyId, fn () => throw new Refused('not_found'));
        } elseif ($paidP < $amountP) {
            throw new Refused('credit_needs_name');
        }
    }
}
