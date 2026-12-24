<?php

namespace App\Ops;

use App\Models\Animal;
use App\Models\Batch;
use App\Models\Operation;
use App\Models\Treatment;

/** Medicine and its withdrawal period. The app never fills in a dose or a period by itself. */
class HealthOps
{
    #[Op('treatment.save', 'treat', [
        'id' => 'required|uuid', 'batch_id' => 'required_without:animal_id|uuid|prohibits:animal_id', 'animal_id' => 'required_without:batch_id|uuid', 'medicine' => 'required|string|max:120',
        'antibiotic' => 'nullable|boolean', 'reason' => 'nullable|string|max:200', 'dose' => 'nullable|string|max:120', 'advised_by' => 'nullable|string|max:120',
        'starts_on' => 'required|date_format:Y-m-d', 'last_dose_on' => 'required|date_format:Y-m-d|after_or_equal:starts_on',
        'meat_days' => 'nullable|integer|between:0,400', 'milk_days' => 'nullable|integer|between:0,400', 'egg_days' => 'nullable|integer|between:0,400',
        // Where the days come from: the label or the vet. Without a source there are no days.
        'period_source' => 'nullable|required_with:meat_days,milk_days,egg_days|string|max:200',
        'state' => 'nullable|in:running,ended,failed',
    ])]
    public function save(Operation $op, array $d, bool $accepted = false): array
    {
        isset($d['batch_id'])
            ? Batch::findOr($d['batch_id'], fn () => throw new Refused('not_found'))
            : Animal::findOr($d['animal_id'], fn () => throw new Refused('not_found'));
        $old = Treatment::find($d['id']);
        if ($old && ($old->batch_id !== ($d['batch_id'] ?? null) || $old->animal_id !== ($d['animal_id'] ?? null))) {
            throw new Refused('id_taken');
        }

        return ['treatment' => Treatment::updateOrCreate(['id' => $d['id']], $d)->id];
    }
}
