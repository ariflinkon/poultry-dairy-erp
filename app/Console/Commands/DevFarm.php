<?php

namespace App\Console\Commands;

use App\Farm\CurrentFarm;
use App\Models\AccessToken;
use App\Models\Account;
use App\Models\Farm;
use App\Models\Membership;
use App\Models\User;
use Illuminate\Console\Command;

class DevFarm extends Command
{
    protected $signature = 'dev:farm {--client=app}';

    protected $description = 'Makes an empty farm and prints a key for it (never in production)';

    public function handle(CurrentFarm $current): int
    {
        if (! app()->environment('local', 'testing')) {
            $this->error('Only on a developer computer.');

            return self::FAILURE;
        }
        $user = User::create(['name' => 'মালিক']);
        $account = Account::create(['owner_id' => $user->id, 'name' => 'পরীক্ষার খামার', 'access' => ['status' => 'active',
            'ends_at' => now()->addYear()->timestamp, 'entitlements' => ['platforms' => ['web', 'android', 'ios']]]]);
        $farm = Farm::create(['account_id' => $account->id, 'name' => $account->name, 'kinds' => ['broiler', 'dairy']]);
        $member = $current->run($farm->id, fn () => Membership::create(['user_id' => $user->id, 'role' => 'owner']));
        $this->line(AccessToken::issue($member, $this->option('client'), 'dev-phone')[1]);

        return self::SUCCESS;
    }
}
