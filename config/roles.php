<?php

/*
 * What each role may do (section 7 of docs/SPEC.md). The server checks this for every operation and every answer.
 * "ask.*" means the work is written down as a request that the owner or manager accepts.
 */
return [
    'owner' => ['farm.manage', 'daily', 'batch.open', 'batch.close', 'treat', 'hold.override', 'vaccine.plan', 'sell', 'weigh', 'expense', 'buy',
        'see.money', 'see.debts', 'see.production', 'see.health', 'month.lock', 'people', 'accept'],
    'manager' => ['daily', 'batch.open', 'treat', 'sell', 'weigh', 'expense', 'buy', 'see.production', 'see.health', 'accept',
        'ask.batch.close', 'ask.vaccine.plan'],
    // Given by the owner, one by one.
    'manager_extra' => ['see.money', 'see.debts'],
    'worker' => ['daily', 'weigh', 'see.production', 'ask.treat', 'ask.expense'],
    'vet' => ['treat', 'vaccine.plan', 'see.production', 'see.health'],
    'accountant' => ['expense', 'see.money', 'see.debts', 'see.production', 'month.lock'],
];
