<?php

/*
 * What each role may do (section 7 of docs/SPEC.md). The server checks this for every operation and every answer.
 * "ask.*" means the work is written down as a request that the owner or manager accepts.
 * "look" is to examine an animal and write what was found, which a vet does too.
 */
return [
    'owner' => ['farm.manage', 'daily', 'look', 'batch.open', 'batch.close', 'treat', 'hold.override', 'vaccine.plan', 'sell', 'weigh', 'expense', 'buy',
        'see.money', 'see.debts', 'see.production', 'see.health', 'month.lock', 'people', 'accept', 'visit', 'lift'],
    'manager' => ['daily', 'look', 'batch.open', 'treat', 'sell', 'weigh', 'expense', 'buy', 'see.production', 'see.health', 'accept', 'visit', 'lift',
        'ask.batch.close', 'ask.vaccine.plan'],
    // Given by the owner, one by one.
    'manager_extra' => ['see.money', 'see.debts'],
    'worker' => ['daily', 'look', 'weigh', 'see.production', 'ask.treat', 'ask.expense'],
    'vet' => ['look', 'treat', 'vaccine.plan', 'see.production', 'see.health'],
    // Of a dealer or a company: goes from farm to farm.
    'field' => ['daily', 'visit', 'see.production'],
    'accountant' => ['expense', 'see.money', 'see.debts', 'see.production', 'month.lock'],
];
