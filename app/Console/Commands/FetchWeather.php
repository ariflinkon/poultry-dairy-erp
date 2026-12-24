<?php

namespace App\Console\Commands;

use App\Farm\Weather;
use App\Models\Farm;
use Illuminate\Console\Command;
use Throwable;

class FetchWeather extends Command
{
    protected $signature = 'farm:weather';

    protected $description = 'Fetches the forecast of each district in which there is a farm';

    public function handle(): int
    {
        if (! Weather::on()) {
            $this->info('Off: WEATHER_AGENT is empty.');

            return self::SUCCESS;
        }
        $failed = 0;
        foreach (Farm::whereNotNull('district')->distinct()->orderBy('district')->pluck('district') as $district) {
            try {
                Weather::fetch($district);
            } catch (Throwable $e) {
                $failed++;
                $this->error("$district: ".class_basename($e));
            }
        }

        return $failed === 0 ? self::SUCCESS : self::FAILURE;
    }
}
