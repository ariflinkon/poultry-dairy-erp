<?php

namespace App\Ops;

use Attribute;

/** Marks a method as the handler of one type of operation. */
#[Attribute(Attribute::TARGET_METHOD)]
final readonly class Op
{
    /** @param array<string, mixed> $rules Laravel validation rules for `data` */
    public function __construct(public string $type, public string $ability, public array $rules) {}
}
