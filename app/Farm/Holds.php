<?php

namespace App\Farm;

use App\Calc\Calc;
use App\Models\Treatment;
use App\Ops\Refused;
use Illuminate\Support\Collection;

/** The lock of the withdrawal period. A period nobody knows holds the sale just as well. */
final class Holds
{
    /** @return Collection<int, Treatment> treatments that hold this product on this day */
    public static function on(string $product, string $date, string $subject, string|array $ids): Collection
    {
        return Treatment::whereIn($subject, (array) $ids)->where('state', '!=', 'void')->where('starts_on', '<=', $date)->get()
            ->filter(fn ($t) => Calc::saleHeld($date, $t->last_dose_on, $t->{$product.'_days'}))->values();
    }

    /** Lets the sale pass, or stops it with the day it may go on. An owner may pass with a written reason, which stays in the history. */
    public static function check(string $product, string $date, string $subject, string $id, ?string $reason): ?array
    {
        $holds = self::on($product, $date, $subject, $id);
        if ($holds->isEmpty()) {
            return null;
        }
        $unknown = $holds->first(fn ($t) => $t->{$product.'_days'} === null);
        if ($reason !== null) {
            if (! app(CurrentFarm::class)->membership()->can('hold.override')) {
                throw new Refused('override_not_allowed');
            }

            return ['reason' => $reason, 'treatments' => $holds->pluck('id')->all()];
        }
        throw $unknown
            ? new Refused('period_unknown', ['medicine' => $unknown->medicine])
            : new Refused('held', ['until' => $holds->map(fn ($t) => Calc::withdrawal($t->last_dose_on, $t->{$product.'_days'})['heldThrough'])->max()]);
    }
}
