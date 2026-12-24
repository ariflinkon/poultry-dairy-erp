<?php

namespace App\Ops;

use App\Models\Animal;
use App\Models\AnimalEvent;
use App\Models\Calving;
use App\Models\Item;
use App\Models\LedgerLine;
use App\Models\Operation;
use App\Models\Party;
use App\Models\Record;
use App\Models\Service;
use App\Models\StockLot;
use App\Models\Treatment;
use App\Models\Vaccination;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\QueryException;

/** Remembers how a row was before an entry changed it, so that a wrong entry can be taken back. */
final class Before
{
    private const MODELS = ['animals' => Animal::class, 'services' => Service::class, 'calvings' => Calving::class, 'treatments' => Treatment::class,
        'vaccinations' => Vaccination::class, 'records' => Record::class, 'stock_lots' => StockLot::class, 'items' => Item::class, 'parties' => Party::class];

    public static function change(Operation $op, Model $row, array $new): void
    {
        self::note($op, $row, array_intersect_key($row->attributesToArray(), $new));
        $row->update($new);
    }

    public static function make(Operation $op, Model $row): Model
    {
        self::note($op, $row, null);

        return $row;
    }

    private static function note(Operation $op, Model $row, ?array $was): void
    {
        $op->update(['undo' => [...$op->undo ?? [], ['table' => $row->getTable(), 'id' => $row->getKey(), 'was' => $was]]]);
    }

    /** Puts the rows back, the last change first. Not when something later was built on them. */
    public static function restore(Operation $op): void
    {
        $steps = array_reverse($op->undo ?? []);
        foreach (array_unique(array_column($steps, 'id')) as $id) {
            if (Operation::where('id', '>', $op->id)->where('status', 'done')->where('undo', 'like', "%$id%")->exists()) {
                throw new Refused('later_entry');
            }
        }
        foreach ($steps as $step) {
            $row = self::MODELS[$step['table']]::lockForUpdate()->findOr($step['id'], fn () => throw new Refused('later_entry'));
            if ($step['was'] !== null) {
                $row->update($step['was']);

                continue;
            }
            if ($row instanceof Animal) {
                AnimalEvent::where('animal_id', $row->id)->where('operation_id', $op->id)->delete();
                if (AnimalEvent::where('animal_id', $row->id)->exists() || LedgerLine::where('animal_id', $row->id)->exists()) {
                    throw new Refused('later_entry');
                }
            }
            if (($row instanceof Animal || $row instanceof Item || $row instanceof Party)
                && Operation::where('id', '!=', $op->id)->where('type', '!=', 'entry.correct')->where('status', 'done')->where('data', 'like', "%{$step['id']}%")->exists()) {
                throw new Refused($row instanceof Animal ? 'later_entry' : 'still_used');
            }
            if ($row instanceof Item) {
                // Deliveries that were taken back themselves.
                StockLot::where('item_id', $row->id)->where('void', true)->delete();
            }
            try {
                $row->delete();
            } catch (QueryException) {
                throw new Refused('still_used');
            }
        }
        $op->update(['undo' => null]);
    }
}
