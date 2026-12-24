<?php

namespace Tests\Feature;

use App\Farm\CurrentFarm;
use App\Farm\Ledger;
use App\Models\Membership;
use App\Ops\Desk;
use Illuminate\Foundation\Testing\DatabaseTruncation;
use Illuminate\Support\Facades\DB;
use Tests\FarmTestCase;

/** Real processes against the real MariaDB: the last birds are sold at the same moment. */
class LastBirdsTest extends FarmTestCase
{
    use DatabaseTruncation;

    public function test_the_last_birds_are_sold_once(): void
    {
        $farm = $this->farm();
        $key = $this->signIn($farm);
        $batch = $this->batch($key, 100);
        $entries = array_map(fn () => $this->entry('batch.sell', ['batch_id' => $batch, 'birds' => 30, 'weight_g' => 57_000, 'price_p' => 14000]), range(1, 8));
        $entries[7] = $entries[0]; // and one of them is sent twice at once

        DB::disconnect();
        $start = microtime(true) + 0.5;
        $children = [];
        foreach ($entries as $entry) {
            if (($pid = pcntl_fork()) === 0) {
                $code = 9;
                try {
                    DB::reconnect();
                    $current = app(CurrentFarm::class);
                    $current->enter($current->run($farm->id, fn () => Membership::with('user')->firstOrFail()));
                    time_sleep_until($start);
                    $code = Desk::take($entry, 'app', $key['device'])['status'] === 'done' ? 1 : 0;
                } catch (\Throwable $e) {
                    fwrite(STDERR, $e->getMessage()."\n");
                } finally {
                    posix_kill(getmypid(), $code === 9 ? SIGKILL : ($code === 1 ? SIGUSR1 : SIGUSR2)); // ends without PHPUnit's own shutdown
                }
            }
            $children[] = $pid;
        }
        $signals = array_map(function ($pid) {
            pcntl_waitpid($pid, $status);

            return pcntl_wtermsig($status);
        }, $children);
        DB::reconnect();

        $this->assertNotContains(SIGKILL, $signals, 'a process failed');
        app(CurrentFarm::class)->run($farm->id, function () use ($batch) {
            $this->assertSame([10, 90], [Ledger::balance('birds', 'shed', ['batch_id' => $batch]), Ledger::balance('birds', 'sold', ['batch_id' => $batch])]);
            $this->assertSame([], Ledger::mismatches());
        });
    }
}
