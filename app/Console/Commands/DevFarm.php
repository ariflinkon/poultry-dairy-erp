<?php

namespace App\Console\Commands;

use App\Farm\CurrentFarm;
use App\Farm\Dealers;
use App\Models\AccessToken;
use App\Models\Account;
use App\Models\Farm;
use App\Models\Membership;
use App\Models\ReferenceList;
use App\Models\User;
use Illuminate\Console\Command;

class DevFarm extends Command
{
    protected $signature = 'dev:farm {--client=app} {--desk : The panel of a dealer}';

    protected $description = 'Makes an empty farm and prints a key for it (never in production)';

    public function handle(CurrentFarm $current): int
    {
        if (! app()->environment('local', 'testing')) {
            $this->error('Only on a developer computer.');

            return self::FAILURE;
        }
        $user = User::create(['name' => 'মালিক']);
        $account = Account::create(['owner_id' => $user->id, 'name' => 'পরীক্ষার খামার', 'access' => ['status' => 'active',
            'ends_at' => now()->addYear()->timestamp, 'entitlements' => ['platforms' => ['web', 'android', 'ios']] + ($this->option('desk') ? ['dealer_panel' => true] : [])]]);
        $farm = Farm::create(['account_id' => $account->id, 'name' => $account->name, 'kinds' => $this->option('desk') ? [Dealers::KIND] : ['broiler', 'dairy']]);
        // Nobody approves lists on a developer computer, so the drafts of the lessons count here.
        $this->callSilently('farm:lessons');
        ReferenceList::where('kind', 'lesson')->whereNull('approved_at')->update(['approved_by' => 'dev', 'approved_at' => now()]);
        $member = $current->run($farm->id, fn () => Membership::create(['user_id' => $user->id, 'role' => 'owner']));
        $this->line(AccessToken::issue($member, $this->option('client'), 'dev-phone')[1]);

        return self::SUCCESS;
    }
}
