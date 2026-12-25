<?php

namespace App\Console\Commands;

use App\Farm\Sample;
use App\Models\Farm;
use Illuminate\Console\Command;

class RenewSample extends Command
{
    protected $signature = 'farm:sample {--missing : Only those that are not there}';

    protected $description = 'Makes the sample farm for visitors, and the spare one for a customer, anew, so that their days are near today';

    public function handle(): int
    {
        foreach ([Sample::SHOWN, Sample::SPARE] as $kind) {
            if (! $this->option('missing') || Farm::where('sample', $kind)->doesntExist()) {
                Sample::renew($kind);
            }
        }

        return self::SUCCESS;
    }
}
