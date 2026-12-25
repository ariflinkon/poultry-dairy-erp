<?php

namespace App\Farm;

use App\Calc\Calc;
use App\Models\Account;
use App\Models\Farm;
use App\Models\Membership;
use App\Models\User;
use App\Ops\Desk;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use RuntimeException;

/**
 * An invented farm to look around in (F142). Its entries stand in `database/sample.json`, written by `tools/demo_farm.mjs --keep`, with days
 * counted back from today. They go in through the same door as everything else, so the sample shows what the app really does with them.
 */
final class Sample
{
    /** Anybody may look at it, and nobody can write in it. */
    public const SHOWN = 'shown';

    /** Belongs to a customer, who tries things out and throws it away. */
    public const OWN = 'own';

    /** Stands ready to become somebody's own, because making one takes a minute. */
    public const SPARE = 'spare';

    /** Makes one anew, so that its days are near today. Those from before go after the new one stands. */
    public static function renew(string $kind): Farm
    {
        $before = Farm::where('sample', $kind)->get();
        $farm = DB::transaction(function () use ($kind) {
            $account = Farm::whereIn('sample', [self::SHOWN, self::SPARE])->first()?->account ?? Account::create(['owner_id' => User::create(['name' => 'নমুনা মালিক', 'locale' => 'bn'])->id, 'name' => 'নমুনা খামার',
                'access' => ['status' => 'active', 'entitlements' => ['platforms' => ['web', 'android', 'ios']]]]);
            $farm = Farm::create(['account_id' => $account->id, 'name' => 'নমুনা খামার', 'kinds' => ['broiler', 'sonali', 'layer', 'dairy'], 'sample' => $kind]);
            $current = app(CurrentFarm::class);
            $current->as($current->run($farm->id, fn () => Membership::create(['user_id' => $account->owner_id, 'role' => 'owner'])), fn () => self::fill(self::lines()));

            return $farm;
        });
        $before->each(Erase::farm(...));

        return $farm;
    }

    /** Hands the spare one over to a customer. Null when somebody else just took it: the next one is ready in a few minutes. */
    public static function give(Account $account, User $owner): ?Farm
    {
        return DB::transaction(function () use ($account, $owner) {
            $farm = Farm::where('sample', self::SPARE)->lockForUpdate()->first();
            if ($farm) {
                $before = $farm->account->owner_id;
                $farm->update(['account_id' => $account->id, 'sample' => self::OWN]);
                foreach (Erase::tables('user_id') as $table) {
                    DB::table($table)->where('farm_id', $farm->id)->where('user_id', $before)->update(['user_id' => $owner->id]);
                }
            }

            return $farm;
        });
    }

    /** @return list<array{string, int, array<string, mixed>}> What was written, how many days ago, and its data, in the order in which it happened. */
    public static function lines(): array
    {
        return json_decode(file_get_contents(database_path('sample.json')), true, flags: JSON_THROW_ON_ERROR);
    }

    /** Writes the lines into the farm that is open now, with real days and ids. */
    public static function fill(array $lines): void
    {
        $today = Calc::dhakaDate(now()->timestamp);
        $ids = [];
        $text = preg_replace_callback('/@id:(\d+)/', function ($m) use (&$ids) {
            return $ids[$m[1]] ??= (string) Str::uuid();
        }, json_encode($lines, JSON_THROW_ON_ERROR));
        $text = preg_replace_callback('/@day:(-?\d+)/', fn ($m) => Calc::addDays($today, -(int) $m[1]), $text);
        foreach (json_decode($text, true, flags: JSON_THROW_ON_ERROR) as [$type, $ago, $data]) {
            $answer = Desk::take(['uuid' => (string) Str::uuid(), 'type' => $type, 'work_date' => Calc::addDays($today, -$ago), 'data' => $data], 'web', null);
            if ($answer['status'] !== 'done') {
                throw new RuntimeException("The sample does not fit any more: $type, $ago days ago. ".($answer['message'] ?? ''));
            }
        }
    }
}
