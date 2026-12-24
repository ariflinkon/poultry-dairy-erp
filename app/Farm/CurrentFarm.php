<?php

namespace App\Farm;

use App\Models\Membership;
use LogicException;

/** The farm of this request. It is set from the signed-in key only, never from anything the request says. */
final class CurrentFarm
{
    private ?Membership $membership = null;

    private ?int $farmId = null;

    public function enter(Membership $membership): void
    {
        $this->membership = $membership;
        $this->farmId = $membership->farm_id;
    }

    /** For the night jobs, which go farm by farm and have no person. */
    public function run(int $farmId, callable $work): mixed
    {
        [$before, $this->farmId] = [$this->farmId, $farmId];
        try {
            return $work();
        } finally {
            $this->farmId = $before;
        }
    }

    public function leave(): void
    {
        $this->membership = $this->farmId = null;
    }

    public function id(): int
    {
        return $this->farmId ?? throw new LogicException('No farm is chosen, so no farm data can be read.');
    }

    public function membership(): Membership
    {
        return $this->membership ?? throw new LogicException('Nobody is signed in to a farm.');
    }
}
