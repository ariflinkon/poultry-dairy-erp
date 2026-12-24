<?php

namespace App\Console\Commands;

use App\Hub\Hub;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Cache;
use Throwable;

class FetchReleases extends Command
{
    protected $signature = 'farm:releases';

    protected $description = 'Asks geckox.net which versions of the phone app are out, and from which one on it still works';

    public function handle(): int
    {
        if (! Hub::ready()) {
            return self::SUCCESS;
        }
        try {
            $all = Hub::call('releases', [])['releases'] ?? [];
        } catch (Throwable $e) {
            // The last answer stays, so a silent server never locks a phone out or lets an old one back in.
            $this->error(class_basename($e));

            return self::FAILURE;
        }
        Cache::forever('app-releases', array_map(fn ($r) => ['version' => (string) ($r['version'] ?? ''), 'build' => (int) ($r['build'] ?? 0), 'min_build' => (int) ($r['min_build'] ?? 0)], array_intersect_key($all, ['android' => 1, 'ios' => 1])));

        return self::SUCCESS;
    }
}
