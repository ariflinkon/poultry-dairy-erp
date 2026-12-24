<?php

namespace App\Ops;

use RuntimeException;

/** The operation breaks a rule of the farm. The code is for the app, the text says what to do. */
class Refused extends RuntimeException
{
    public function __construct(public readonly string $reason, public readonly array $facts = [])
    {
        parent::__construct(__("refused.$reason", $facts));
    }
}
