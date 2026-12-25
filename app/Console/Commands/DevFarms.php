<?php

namespace App\Console\Commands;

use App\Farm\CurrentFarm;
use App\Farm\Sample;
use App\Models\AccessToken;
use App\Models\Account;
use App\Models\Farm;
use App\Models\Membership;
use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

/** Four invented farms with a year of work, and a way in for every role, to look at on a developer computer. */
class DevFarms extends Command
{
    protected $signature = 'dev:farms {--only= : broiler, layer, dairy or mixed} {--client=web}';

    protected $description = 'Makes four sample farms with a year of work and prints a way in for every role (never in production)';

    private const FARMS = [
        'broiler' => ['নমুনা ব্রয়লার খামার', ['broiler']],
        'layer' => ['নমুনা লেয়ার খামার', ['layer']],
        'dairy' => ['নমুনা ডেইরি খামার', ['dairy']],
        'mixed' => ['নমুনা মিশ্র খামার', ['broiler', 'sonali', 'layer', 'dairy']],
    ];

    public function handle(CurrentFarm $current): int
    {
        if (! app()->environment('local', 'testing')) {
            $this->error('Only on a developer computer.');

            return self::FAILURE;
        }
        foreach ($this->option('only') ? [$this->option('only')] : array_keys(self::FARMS) as $which) {
            [$name, $kinds] = self::FARMS[$which];
            DB::transaction(function () use ($current, $name, $kinds) {
                $owner = User::create(['name' => 'নমুনা মালিক', 'locale' => 'bn']);
                $account = Account::create(['owner_id' => $owner->id, 'name' => $name, 'access' => ['status' => 'active',
                    'ends_at' => now()->addYear()->timestamp, 'entitlements' => ['platforms' => ['web', 'android', 'ios']]]]);
                $farm = Farm::create(['account_id' => $account->id, 'name' => $name, 'kinds' => $kinds]);
                $me = $current->run($farm->id, fn () => Membership::create(['user_id' => $owner->id, 'role' => 'owner']));
                $current->as($me, fn () => Sample::fill(self::only($kinds, $name)));
                $this->info($name);
                foreach (array_diff(array_keys(config('roles')), ['manager_extra']) as $role) {
                    $member = $role === 'owner' ? $me : $current->run($farm->id, fn () => Membership::create(['user_id' => User::create(['name' => "নমুনা $role", 'locale' => 'bn'])->id, 'role' => $role]));
                    $key = AccessToken::issue($member, $this->option('client'), "dev-$role")[1];
                    $this->line(str_pad($role, 12).($this->option('client') === 'web' ? url('dev/enter').'?key=' : '').$key);
                }
            });
        }

        return self::SUCCESS;
    }

    /** The lines of the sample farm that a farm with only these animals would have. */
    private static function only(array $kinds, string $name): array
    {
        $lines = Sample::lines();
        $cattle = in_array('dairy', $kinds, true);
        $about = $cattle ? [] : ['animal', 'cow', 'milk', 'herd', 'ration', 'plot', 'customer'];
        $homes = $gone = $kept = [];
        $top = PHP_INT_MAX;
        foreach ($lines as [$type, , $data]) {
            if ($type === 'batch.place') {
                $homes[$data['unit_id']][] = in_array($data['kind'], $kinds, true);
            } elseif ($type === 'unit.save' && $data['type'] === 'barn') {
                $homes[$data['id']] = [$cattle];
            }
        }
        // A house in which none of these animals ever stood is not there, nor anything that was written about it.
        foreach ($homes as $id => $stood) {
            $gone += in_array(true, $stood, true) ? [] : [$id => true];
        }
        foreach ($lines as [$type, $ago, $data]) {
            if ($type === 'person.save' && isset($data['unit_ids'])) {
                $data['unit_ids'] = array_values(array_filter($data['unit_ids'], fn ($id) => ! isset($gone[$id])));
            } elseif ($type === 'farm.save' && isset($data['kinds'])) {
                $data = ['name' => $name, 'kinds' => $kinds] + $data;
            }
            if (isset($data['place']) && ! isset($gone[$data['id']])) {
                $top = min($top, $data['place']['y'] - 40);
            }
            $strange = in_array(strtok($type, '.'), $about, true) || ($type === 'batch.place' && ! in_array($data['kind'], $kinds, true))
                || (str_starts_with($type, 'hatch.') && ! in_array('layer', $kinds, true)) || array_intersect_key(array_flip(self::ids($data)), $gone);
            if ($strange) {
                $gone += isset($data['id']) ? [$data['id'] => true] : [];
            } else {
                $kept[] = [$type, $ago, $data];
            }
        }
        // The map begins with the first house that is there.
        foreach ($kept as &$line) {
            if (isset($line[2]['place'])) {
                $line[2]['place']['y'] -= $top;
            }
        }
        unset($line);
        // Nor is feed bought that nobody there eats.
        $used = array_flip(array_merge(...array_map(fn ($line) => in_array($line[0], ['item.save', 'stock.buy', 'order.save'], true) ? [] : self::ids($line[2]), $kept)));

        return array_values(array_filter($kept, fn ($line) => match ($line[0]) {
            'item.save' => isset($used[$line[2]['id']]),
            'stock.buy' => isset($used[$line[2]['item_id']]),
            'order.save' => isset($used[$line[2]['lines'][0]['item_id']]),
            default => true,
        }));
    }

    /** @return list<string> */
    private static function ids(array $data): array
    {
        preg_match_all('/@id:\d+/', json_encode($data), $found);

        return $found[0];
    }
}
