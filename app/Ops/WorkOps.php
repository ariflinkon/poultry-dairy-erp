<?php

namespace App\Ops;

use App\Farm\CurrentFarm;
use App\Models\Animal;
use App\Models\Batch;
use App\Models\File;
use App\Models\Membership;
use App\Models\Operation;
use App\Models\Task;
use App\Models\TaskMark;
use App\Models\Unit;

/** The list of today: own tasks, and what was done or put off. */
class WorkOps
{
    #[Op('task.save', 'daily', [
        'id' => 'required|uuid', 'title' => 'required|string|max:160', 'unit_id' => 'nullable|uuid', 'batch_id' => 'nullable|uuid', 'animal_id' => 'nullable|uuid', 'group' => 'nullable|in:'.CattleOps::GROUPS,
        'for_id' => 'nullable|integer', 'due_on' => 'required|date_format:Y-m-d', 'time' => 'nullable|date_format:H:i', 'repeat_days' => 'nullable|integer|between:1,366',
    ])]
    public function save(Operation $op, array $d, bool $accepted = false): array
    {
        foreach (['unit_id' => Unit::class, 'batch_id' => Batch::class, 'animal_id' => Animal::class, 'for_id' => Membership::class] as $field => $model) {
            if (isset($d[$field])) {
                $model::findOr($d[$field], fn () => throw new Refused('not_found'));
            }
        }

        if (isset($d['unit_id'])) {
            FarmOps::reach($d['unit_id']);
        }

        return ['task' => Task::updateOrCreate(['id' => $d['id']], $d)->id];
    }

    #[Op('task.end', 'daily', ['id' => 'required|uuid'])]
    public function end(Operation $op, array $d, bool $accepted = false): array
    {
        Task::findOr($d['id'], fn () => throw new Refused('not_found'))->update(['ended' => true]);

        return [];
    }

    #[Op('task.mark', 'daily', [
        'task' => ['required', 'string', 'max:80', 'regex:/^(own|weigh|feed_low|hold_ends|widen|light|rest|book|heat|return|calve|milk_drop|signal|stock_low|expires|feed_step|isolated|arrives|silage|cut|loan|visit|lift|ill|paper):[0-9a-f-]{36}$|^(hot|cold):\d{4}-\d\d-\d\d$|^report:(week|month)$/'], 'due_on' => 'required|date_format:Y-m-d',
        'state' => 'required|in:done,later', 'until' => 'required_if:state,later|nullable|date_format:Y-m-d|after:due_on',
    ])]
    public function mark(Operation $op, array $d, bool $accepted = false): array
    {
        TaskMark::updateOrCreate(['task' => $d['task'], 'due_on' => $d['due_on']], ['operation_id' => $op->id, 'state' => $d['state'], 'until' => $d['state'] === 'later' ? $d['until'] : null]);

        return [];
    }

    /** A photo or spoken note that should no longer be shown. The history still says that it was there. */
    #[Op('file.remove', 'daily', ['id' => 'required|uuid'])]
    public function removeFile(Operation $op, array $d, bool $accepted = false): array
    {
        $file = File::findOr($d['id'], fn () => throw new Refused('not_found'));
        if ($file->user_id !== $op->user_id && ! app(CurrentFarm::class)->membership()->can('accept')) {
            throw new Refused('not_allowed');
        }
        $file->update(['removed' => true]);

        return [];
    }
}
