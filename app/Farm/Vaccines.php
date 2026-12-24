<?php

namespace App\Farm;

use App\Calc\Calc;
use App\Models\Batch;
use App\Models\Operation;
use App\Models\ReferenceList;
use App\Models\Vaccination;
use App\Ops\Before;
use Ramsey\Uuid\Uuid;

/** Plans of vaccines (F074). The days come from an approved list with a source; without one the farmer or the vet writes them. */
final class Vaccines
{
    /** @return int how many days were put on the batch */
    public static function plan(Operation $op, Batch $batch): int
    {
        $list = ReferenceList::where('kind', 'vaccine_plan')->whereNotNull('approved_at')->where('starts_on', '<=', $op->work_date)->orderByDesc('starts_on')->orderByDesc('version')->get()
            ->first(fn ($l) => in_array($batch->kind, $l->data['kinds'], true));
        $n = 0;
        foreach ($list?->data['rows'] ?? [] as $i => $row) {
            $until = Calc::addDays($batch->placed_on, $row['to']);
            // The same row of the same batch has the same id, so a plan is never put on twice.
            $id = Uuid::uuid5($batch->id, "vaccine:{$list->id}:$i")->toString();
            // What lay before the batch came into the app is not asked for afterwards.
            if ($until < max($batch->counted_from, $op->work_date) || Vaccination::find($id)) {
                continue;
            }
            Before::make($op, Vaccination::create(['id' => $id, 'batch_id' => $batch->id, 'name' => $row['name'], 'way' => $row['way'], 'due_on' => Calc::addDays($batch->placed_on, $row['from']),
                'until_on' => $until, 'source' => mb_substr($list->source, 0, 300)]));
            $n++;
        }

        return $n;
    }

    /** The approved plans for the kinds of this farm, so that a phone can put one on a batch without a network. */
    public static function lists(array $kinds): array
    {
        return ReferenceList::where('kind', 'vaccine_plan')->whereNotNull('approved_at')->orderByDesc('starts_on')->orderByDesc('version')->get()
            ->filter(fn ($l) => array_intersect($l->data['kinds'], $kinds) !== [])->map(fn ($l) => $l->only('id', 'starts_on', 'source') + $l->data)->values()->all();
    }
}
