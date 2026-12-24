<?php

namespace App\Console\Commands;

use App\Farm\Averages;
use Illuminate\Console\Command;

class RenewAverages extends Command
{
    protected $signature = 'farm:averages';

    protected $description = 'Works out the averages of the farms that agreed to give their figures without a name';

    public function handle(): int
    {
        Averages::renew();

        return self::SUCCESS;
    }
}
