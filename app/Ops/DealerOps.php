<?php

namespace App\Ops;

use App\Farm\Dealers;
use App\Models\Operation;

/** What a dealer or a company writes about the farms that let them look: visits of the field staff and the plan for lifting birds (F124, F125). */
class DealerOps
{
    #[Op('visit.save', 'visit', [
        'id' => 'required|uuid', 'grant_id' => 'required|uuid', 'flock' => 'nullable|string|max:80', 'avg_g' => 'nullable|integer|between:1,40000', 'dead' => 'nullable|integer|between:0,1000000',
        'seen' => 'nullable|string|max:1000', 'advice' => 'nullable|string|max:1000', 'until' => 'nullable|date_format:Y-m-d', 'open' => 'boolean',
    ])]
    public function visit(Operation $op, array $d, bool $accepted = false): array
    {
        self::client($d['grant_id']);

        return RecordOps::keep($op, 'visit', $d, open: isset($d['until']));
    }

    #[Op('lift.save', 'lift', [
        'id' => 'required|uuid', 'grant_id' => 'required|uuid', 'flock' => 'nullable|string|max:80', 'until' => 'required|date_format:Y-m-d', 'birds' => 'required|integer|between:1,1000000', 'g' => 'nullable|integer|between:1,4000000000',
        'vehicle' => 'nullable|string|max:120', 'buyer' => 'nullable|string|max:120', 'note' => 'nullable|string|max:300', 'open' => 'boolean',
    ])]
    public function lift(Operation $op, array $d, bool $accepted = false): array
    {
        self::client($d['grant_id']);

        return RecordOps::keep($op, 'lift', $d);
    }

    private static function client(string $grant): void
    {
        if (! Dealers::isDesk() || ! Dealers::grants()->contains('id', $grant)) {
            throw new Refused('grant_ended');
        }
    }
}
