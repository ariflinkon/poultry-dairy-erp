<?php

namespace App\Ops;

use RuntimeException;

/** Nothing is wrong, but a person has to look: two phones wrote about the same thing, or the batch is closed. */
class NeedsReview extends RuntimeException
{
    public function __construct(public readonly string $reason, public readonly ?int $aboutId = null, public readonly ?string $spot = null)
    {
        parent::__construct(__("refused.$reason"));
    }
}
