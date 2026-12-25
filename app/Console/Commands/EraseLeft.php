<?php

namespace App\Console\Commands;

use App\Farm\Erase;
use App\Models\Account;
use Illuminate\Console\Command;

class EraseLeft extends Command
{
    protected $signature = 'farm:erase-left';

    protected $description = 'Takes away everything of the customers who asked for it and did not change their mind';

    public function handle(): int
    {
        $left = Account::where('erase_at', '<=', now())->get();
        $left->each(Erase::account(...));
        $this->info($left->count().' taken away');

        return self::SUCCESS;
    }
}
