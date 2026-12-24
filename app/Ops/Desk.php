<?php

namespace App\Ops;

use App\Calc\Calc;
use App\Farm\CurrentFarm;
use App\Farm\License;
use App\Models\Farm;
use App\Models\Operation;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use ReflectionClass;

/**
 * Takes in everything that anybody writes, from the web and from phones.
 * The same UUID gives the same answer again. What a phone wrote is never lost: when a rule refuses it, it waits in the list "needs a look".
 */
final class Desk
{
    private const HANDLERS = [FarmOps::class, FlockOps::class, HatchOps::class, DairyOps::class, CattleOps::class, HealthOps::class, TradeOps::class, MoneyOps::class, RecordOps::class, StaffOps::class, ContractOps::class, DealerOps::class, WorkOps::class, PeopleOps::class, DeskOps::class];

    /** @var array<string, array{0: class-string, 1: string, 2: Op}>|null */
    private static ?array $types = null;

    /** @return array<string, array{0: class-string, 1: string, 2: Op}> */
    public static function types(): array
    {
        if (self::$types === null) {
            self::$types = [];
            foreach (self::HANDLERS as $class) {
                foreach ((new ReflectionClass($class))->getMethods() as $method) {
                    foreach ($method->getAttributes(Op::class) as $attribute) {
                        $op = $attribute->newInstance();
                        self::$types[$op->type] = [$class, $method->getName(), $op];
                    }
                }
            }
        }

        return self::$types;
    }

    /**
     * @param  array{uuid: string, type: string, work_date: string, device_at?: ?int, data: array}  $entry
     * @return array{uuid: string, status: string, code?: string, message?: string, result?: array, id?: int}
     */
    public static function take(array $entry, string $client, ?string $device): array
    {
        $hash = hash_hmac('sha256', json_encode([$entry['type'], $entry['work_date'], $entry['data']]), config('app.key'));
        if ($old = Operation::where('uuid', $entry['uuid'])->first()) {
            return self::again($old, $hash);
        }
        try {
            return self::fresh($entry, $client, $device, $hash);
        } catch (UniqueConstraintViolationException $e) {
            // The phone sent it twice at the same moment, or an id is taken.
            $old = Operation::where('uuid', $entry['uuid'])->first();

            return $old ? self::again($old, $hash) : self::keep($entry, $client, $device, $hash, 'refused', 'id_taken', __('refused.id_taken'));
        } catch (Refused $e) {
            return self::keep($entry, $client, $device, $hash, 'refused', $e->reason, $e->getMessage());
        } catch (NeedsReview $e) {
            return self::keep($entry, $client, $device, $hash, 'review', $e->reason, $e->getMessage(), $e->aboutId, $e->spot);
        }
    }

    private static function fresh(array $entry, string $client, ?string $device, string $hash): array
    {
        [$class, $method, $op] = self::types()[$entry['type']] ?? throw new Refused('unknown_type');
        $member = app(CurrentFarm::class)->membership();
        if (! $member->can($op->ability) && ! $member->can("ask.{$op->ability}")) {
            throw new Refused('not_allowed');
        }
        $checked = Validator::make($entry['data'], $op->rules);
        if ($checked->fails()) {
            throw new Refused('bad_data', ['what' => $checked->errors()->first()]);
        }
        if ($entry['work_date'] > Calc::dhakaDate(now()->timestamp)) {
            throw new Refused('future_day');
        }
        self::unlocked($entry['work_date'], $entry['type']);
        // An entry written before the package ended may arrive later, only from a phone and only by the phone's trusted clock.
        if (! License::mayWrite($client, $entry['device_at'] ?? null)) {
            throw new Refused(License::suspended() ? 'suspended' : 'package_ended');
        }

        return DB::transaction(function () use ($entry, $client, $device, $hash, $class, $method, $op, $member, $checked) {
            $operation = self::store($entry, $client, $device, $hash, 'done');
            if (! $member->can($op->ability)) {
                $operation->update(['status' => 'review', 'result' => ['code' => 'asked']]);

                return self::answer($operation);
            }
            $result = app($class)->{$method}($operation, $checked->validated());
            $operation->update(['result' => $result]);

            return self::answer($operation);
        }, 3);
    }

    /** Notes in the history something that did not come as an entry, such as a linked phone. Never the secret itself. */
    public static function note(string $type, array $data, string $client, ?string $device = null, ?int $by = null): Operation
    {
        $entry = ['uuid' => (string) Str::uuid(), 'type' => $type, 'work_date' => Calc::dhakaDate(now()->timestamp), 'data' => $data];

        return self::store($entry, $client, $device, hash('sha256', $entry['uuid']), 'done', by: $by);
    }

    /** Runs an entry that waited: a person has looked at it and said yes. */
    public static function accept(Operation $waiting): array
    {
        [$class, $method, $op] = self::types()[$waiting->type];
        $data = Validator::make($waiting->data, $op->rules)->validate();
        self::unlocked($waiting->work_date, $waiting->type);
        $result = app($class)->{$method}($waiting, $data, accepted: true);
        $waiting->update(['status' => 'done', 'result' => $result]);

        return $result;
    }

    /** A closed month stays as it is. */
    public static function unlocked(string $day, string $type = ''): void
    {
        $until = Farm::whereKey(app(CurrentFarm::class)->id())->value('locked_until');
        if ($until !== null && $day <= $until && ! str_starts_with($type, 'month.')) {
            throw new Refused('month_locked', ['until' => $until]);
        }
    }

    private static function again(Operation $old, string $hash): array
    {
        return hash_equals($old->data_hash, $hash)
            ? self::answer($old)
            : ['uuid' => $old->uuid, 'status' => 'refused', 'code' => 'uuid_reused', 'message' => __('refused.uuid_reused')];
    }

    private static function keep(array $entry, string $client, ?string $device, string $hash, string $status, string $code, string $message, ?int $aboutId = null, ?string $spot = null): array
    {
        // On the web the person sees the refusal at once and can change the form.
        if ($client === 'web' && $status === 'refused') {
            return ['uuid' => $entry['uuid'], 'status' => 'refused', 'code' => $code, 'message' => $message];
        }
        try {
            $kept = self::store($entry, $client, $device, $hash, $status, ['code' => $code, 'message' => $message], $aboutId, $spot);
        } catch (UniqueConstraintViolationException $e) {
            // The same entry, sent twice at once, was kept by the other request in the meantime.
            $old = Operation::where('uuid', $entry['uuid'])->first() ?? throw $e;

            return self::again($old, $hash);
        }

        return self::answer($kept);
    }

    private static function store(array $entry, string $client, ?string $device, string $hash, string $status, ?array $result = null, ?int $aboutId = null, ?string $spot = null, ?int $by = null): Operation
    {
        return Operation::create([
            'uuid' => $entry['uuid'], 'type' => $entry['type'], 'work_date' => $entry['work_date'], 'data' => $entry['data'],
            'data_hash' => $hash, 'user_id' => $by ?? app(CurrentFarm::class)->membership()->user_id, 'client' => $client, 'device' => $device,
            'device_at' => isset($entry['device_at']) ? now()->setTimestamp($entry['device_at']) : null, 'received_at' => now(),
            'status' => $status, 'result' => $result, 'about_id' => $aboutId, 'spot' => $spot,
        ]);
    }

    private static function answer(Operation $op): array
    {
        $answer = ['uuid' => $op->uuid, 'id' => $op->id, 'status' => $op->status];
        if (in_array($op->status, ['refused', 'review'], true)) {
            return $answer + ['code' => $op->result['code'] ?? null, 'message' => $op->result['message'] ?? __('refused.'.($op->result['code'] ?? 'asked')), 'about' => $op->about_id];
        }

        return $answer + ['result' => $op->result ?? []];
    }
}
