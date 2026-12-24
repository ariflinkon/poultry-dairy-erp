<?php

namespace App\Ops;

use App\Calc\Calc;
use App\Farm\CurrentFarm;
use App\Models\Farm;
use App\Models\Item;
use App\Models\Operation;
use App\Models\Party;
use App\Models\Unit;
use Illuminate\Database\Eloquent\Model;

/** The farm itself: its kinds, sheds, things in store and people it trades with. */
class FarmOps
{
    public const KINDS = ['broiler', 'sonali', 'layer', 'cock', 'duck', 'quail', 'turkey', 'pigeon', 'dairy', 'fattening', 'buffalo', 'goat', 'sheep'];

    #[Op('farm.save', 'farm.manage', [
        'name' => 'sometimes|string|max:160', 'kinds' => 'sometimes|array|min:1', 'kinds.*' => 'in:broiler,sonali,layer,cock,duck,quail,turkey,pigeon,dairy,fattening,buffalo,goat,sheep',
        'mode' => 'sometimes|in:easy,full', 'settings' => 'sometimes|array',
        'settings.cycle_days' => 'integer|between:1,60', 'settings.gestation_days' => 'integer|between:100,400', 'settings.dry_days' => 'integer|between:0,120',
        'settings.check_days' => 'integer|between:18,120', 'settings.wait_days' => 'integer|between:20,150',
        // What an expert said about the other animals. Empty until then.
        'settings.species' => 'array:buffalo,goat,sheep', 'settings.species.*' => 'array:cycle_days,gestation_days,dry_days,check_days,wait_days', 'settings.species.*.*' => 'nullable|integer|between:1,400',
        'settings.high_ml' => 'nullable|integer|between:500,60000', 'settings.wean_days' => 'nullable|integer|between:20,365', 'settings.open_day_p' => 'nullable|integer|min:0',
        'settings.milk_price' => 'nullable|array:base_p,fat_x100,step_p', 'settings.milk_price.*' => 'integer|min:0', 'settings.vet_phone' => 'nullable|string|max:20',
        // Whom somebody who works here tells when they are ill (F138).
        'settings.ill_name' => 'nullable|string|max:80', 'settings.ill_phone' => 'nullable|string|max:20',
        // Limits of a feed mix with who set them (F068). The app has none of its own.
        'settings.mix_limits' => 'nullable|array|max:20', 'settings.mix_limits.*' => 'array:name,source,least,most', 'settings.mix_limits.*.name' => 'required|string|max:80', 'settings.mix_limits.*.source' => 'required|string|min:2|max:200',
        'settings.mix_limits.*.least' => 'array:energy,protein,fibre,calcium,phosphorus,lysine,methionine,dry', 'settings.mix_limits.*.least.*' => 'integer|between:0,1000000', 'settings.mix_limits.*.most' => 'array:energy,protein,fibre,calcium,phosphorus,lysine,methionine,dry', 'settings.mix_limits.*.most.*' => 'integer|between:0,1000000',
        // On which day of the week (1 is Monday) or month the report is made (F130).
        'settings.report' => 'nullable|array:every,day', 'settings.report.every' => 'required_with:settings.report|in:week,month', 'settings.report.day' => 'required_with:settings.report|integer|between:1,28',
        // Giving its own figures to the average without a name (F129), and asking the own numbers (F133). Both are off until the farm says yes.
        'settings.share_figures' => 'boolean', 'settings.ask_own' => 'boolean',
        'settings.share_prices' => 'boolean', 'settings.cow_worth' => 'nullable|array:months,end_p', 'settings.cow_worth.months' => 'required_with:settings.cow_worth|integer|between:1,240', 'settings.cow_worth.end_p' => 'nullable|integer|min:0',
        'district' => 'nullable|string|max:40', 'upazila' => 'nullable|string|max:60',
        // From which heat and cold the farmer wants to be told a day before. Empty until the farmer or the vet gives them.
        'settings.hot_c10' => 'nullable|integer|between:200,500', 'settings.cold_c10' => 'nullable|integer|between:0,300',
        'settings.signal_percent' => 'integer|between:5,50', 'settings.bag_kg' => 'integer|between:1,100', 'settings.unusual_times' => 'integer|between:2,20',
        'settings.manager_sale_limit_p' => 'nullable|integer|min:0',
        'settings.feed_unit' => 'in:bag,kg,mon', 'settings.egg_unit' => 'in:piece,hali,dozen,tray', 'settings.mon_g' => 'integer|between:37000,42000',
        'settings.floor_sqft_x100' => 'nullable|integer|between:5,1000', 'settings.weigh_days' => 'integer|between:1,60',
        'settings.time_daily' => 'date_format:H:i', 'settings.time_am' => 'date_format:H:i', 'settings.time_pm' => 'date_format:H:i',
        'settings.extras' => 'array|max:40', 'settings.extras.*' => 'string|max:30', 'settings.yard' => 'array:w,h', 'settings.yard.*' => 'integer|between:100,10000',
    ])]
    public function farm(Operation $op, array $d, bool $accepted = false): array
    {
        $farm = Farm::findOrFail(app(CurrentFarm::class)->id());
        if (isset($d['settings'])) {
            $d['settings'] = array_merge($farm->settings ?? [], $d['settings']);
        }
        // Only what the rules know is kept.
        $farm->update($d);

        return ['farm' => $farm->only('name', 'kinds', 'mode', 'settings')];
    }

    #[Op('unit.save', 'farm.manage', [
        'id' => 'required|uuid', 'name' => 'required|string|max:80', 'type' => 'required|in:shed,barn,pen', 'inside_id' => 'nullable|uuid',
        'floor' => 'nullable|in:floor,cage', 'length_cm' => 'nullable|integer|between:1,100000', 'width_cm' => 'nullable|integer|between:1,100000',
        'capacity' => 'nullable|integer|between:1,1000000', 'place' => 'nullable|array:x,y,w,h', 'place.*' => 'integer|between:0,10000',
    ])]
    public function unit(Operation $op, array $d, bool $accepted = false): array
    {
        if (isset($d['inside_id'])) {
            Unit::findOr($d['inside_id'], fn () => throw new Refused('not_found'));
        }

        return ['unit' => Unit::updateOrCreate(['id' => $d['id']], $d)->id];
    }

    private const NEXT_STATE = ['empty' => ['cleaning'], 'cleaning' => ['disinfecting', 'resting'], 'disinfecting' => ['resting'], 'resting' => ['ready'], 'ready' => ['cleaning']];

    #[Op('unit.state', 'daily', ['id' => 'required|uuid', 'state' => 'required|in:cleaning,disinfecting,resting,ready', 'rest_days' => 'nullable|integer|between:1,120'])]
    public function unitState(Operation $op, array $d, bool $accepted = false): array
    {
        $unit = Unit::lockForUpdate()->findOr($d['id'], fn () => throw new Refused('not_found'));
        self::reach($unit->id);
        if (! in_array($d['state'], self::NEXT_STATE[$unit->state] ?? [], true)) {
            throw new Refused('wrong_state');
        }
        $unit->update(['state' => $d['state'], 'state_since' => $op->work_date,
            'rest_until' => $d['state'] === 'resting' && isset($d['rest_days']) ? Calc::addDays($op->work_date, $d['rest_days']) : null]);

        return ['state' => $unit->state];
    }

    #[Op('item.save', 'buy', [
        'id' => 'required|uuid', 'kind' => 'required|in:feed,medicine,vaccine,semen,other', 'name' => 'required|string|max:120', 'maker' => 'nullable|string|max:80',
        'stage' => 'nullable|in:starter,grower,finisher,layer,milk,other', 'pack' => 'nullable|integer|min:1', 'price_p' => 'nullable|integer|min:0', 'cold' => 'boolean', 'low_qty' => 'nullable|integer|between:1,1000000000',
    ])]
    public function item(Operation $op, array $d, bool $accepted = false): array
    {
        return ['item' => self::kept($op, Item::updateOrCreate(['id' => $d['id']], $d))];
    }

    #[Op('party.save', 'buy', [
        'id' => 'required|uuid', 'kind' => 'required|in:dealer,hatchery,buyer,lender,company,technician,vet,centre,other', 'name' => 'required|string|max:120',
        'phone' => 'nullable|string|max:20', 'credit_limit_p' => 'nullable|integer|min:0',
    ])]
    public function party(Operation $op, array $d, bool $accepted = false): array
    {
        return ['party' => self::kept($op, Party::updateOrCreate(['id' => $d['id']], $d))];
    }

    /** A name that was only just written down can be taken away again, as long as nothing speaks of it. */
    private static function kept(Operation $op, Model $row): string
    {
        return $row->wasRecentlyCreated ? Before::make($op, $row)->id : $row->id;
    }

    /** Many lines of an old book or an Excel file (F139). Its lines are entries like any other, and their ids begin like this one. */
    #[Op('bring.save', 'farm.manage', ['id' => 'required|uuid|ends_with:000000000000', 'what' => 'required|in:animals,parties,items,expenses,days,milk,sales', 'file' => 'nullable|string|max:200', 'count' => 'required|integer|between:1,6000'])]
    public function bring(Operation $op, array $d, bool $accepted = false): array
    {
        return RecordOps::keep($op, 'bring', $d);
    }

    /** Stops a worker from writing about a shed that is not theirs. */
    public static function reach(?string $unitId): void
    {
        if (! app(CurrentFarm::class)->membership()->reaches($unitId)) {
            throw new Refused('not_your_shed');
        }
    }
}
