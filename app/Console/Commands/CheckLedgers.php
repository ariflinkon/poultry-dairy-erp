<?php

namespace App\Console\Commands;

use App\Farm\CurrentFarm;
use App\Farm\Ledger;
use App\Models\Farm;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;

class CheckLedgers extends Command
{
    protected $signature = 'farm:check-ledgers';

    protected $description = 'Compares every stored total with the sum of its ledger lines';

    public function handle(CurrentFarm $current): int
    {
        $bad = 0;
        foreach (Farm::orderBy('id')->pluck('id') as $id) {
            $wrong = $current->run($id, fn () => Ledger::mismatches());
            if ($wrong !== []) {
                $bad++;
                // Only the farm number and the count: amounts stay out of the log.
                Log::critical('Ledger totals differ', ['farm' => $id, 'accounts' => count($wrong)]);
                $this->error("Farm $id: ".count($wrong).' accounts differ');
            }
        }

        Cache::put('ledgers-differ', $bad, 3 * 86400);

        return $bad === 0 ? self::SUCCESS : self::FAILURE;
    }
}
