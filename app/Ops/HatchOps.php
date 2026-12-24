<?php

namespace App\Ops;

use App\Farm\Ledger;
use App\Models\Batch;
use App\Models\Hatch;
use App\Models\Operation;

/** The small hatchery: eggs in, the look through them, and the chicks. */
class HatchOps
{
    #[Op('hatch.save', 'batch.open', [
        'id' => 'required|uuid', 'species' => 'required|in:hen,duck,quail,other', 'name' => 'nullable|string|max:80', 'eggs' => 'required|integer|between:1,1000000',
        'days' => 'required|integer|between:10,60', 'check_day' => 'required|integer|min:1|lt:days',
        // Eggs of the own hens leave the store. Bought eggs were never in it.
        'batch_id' => 'nullable|uuid',
    ])]
    public function save(Operation $op, array $d, bool $accepted = false): array
    {
        $old = Hatch::lockForUpdate()->find($d['id']);
        if ($old?->hatched_on !== null) {
            throw new Refused('hatch_done');
        }
        if ($old) {
            // The number of eggs that came out of the store stays with the ledger.
            $old->update($old->batch_id === null ? array_diff_key($d, ['batch_id' => 1]) : array_intersect_key($d, array_flip(['name', 'days', 'check_day'])));

            return ['hatch' => $old->id];
        }
        if (isset($d['batch_id'])) {
            Batch::findOr($d['batch_id'], fn () => throw new Refused('not_found'));
            $about = ['batch_id' => $d['batch_id'], 'grade' => 'good'];
            Ledger::move($op, 'eggs', ['store', $about], ['hatch', $about], $d['eggs']);
        }

        return ['hatch' => Hatch::create($d + ['set_on' => $op->work_date])->id];
    }

    #[Op('hatch.check', 'daily', ['id' => 'required|uuid', 'clear' => 'required|integer|min:0', 'dead' => 'required|integer|min:0'])]
    public function check(Operation $op, array $d, bool $accepted = false): array
    {
        $hatch = $this->running($d['id']);
        if ($hatch->eggs < $d['clear'] + $d['dead']) {
            throw new Refused('more_than_eggs');
        }
        $hatch->update(['clear' => $d['clear'], 'dead' => $d['dead'], 'checked_on' => $op->work_date]);

        return ['left' => $hatch->eggs - $d['clear'] - $d['dead']];
    }

    #[Op('hatch.out', 'daily', ['id' => 'required|uuid', 'hatched' => 'required|integer|min:0', 'weak' => 'nullable|integer|min:0|lte:hatched'])]
    public function out(Operation $op, array $d, bool $accepted = false): array
    {
        $hatch = $this->running($d['id']);
        if ($d['hatched'] > $hatch->eggs - ($hatch->clear ?? 0) - ($hatch->dead ?? 0)) {
            throw new Refused('more_than_eggs');
        }
        $hatch->update(['hatched' => $d['hatched'], 'weak' => $d['weak'] ?? null, 'hatched_on' => $op->work_date]);

        return [];
    }

    private function running(string $id): Hatch
    {
        $hatch = Hatch::lockForUpdate()->findOr($id, fn () => throw new Refused('not_found'));
        if ($hatch->hatched_on !== null) {
            throw new Refused('hatch_done');
        }

        return $hatch;
    }
}
