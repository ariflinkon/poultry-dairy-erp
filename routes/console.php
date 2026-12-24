<?php

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Schedule;

Schedule::command('farm:weather')->everyThreeHours(20)->withoutOverlapping();
Schedule::call(fn () => Cache::put('scheduler-ran', now()->timestamp))->everyMinute();
Schedule::command('farm:releases')->hourly()->withoutOverlapping();
Schedule::command('farm:check-ledgers')->timezone('Asia/Dhaka')->dailyAt('02:10')->withoutOverlapping();
