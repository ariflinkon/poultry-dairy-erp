<?php

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Schedule;

Schedule::command('farm:weather')->everyThreeHours(20)->withoutOverlapping();
Schedule::call(fn () => Cache::put('scheduler-ran', now()->timestamp))->everyMinute();
Schedule::command('farm:releases')->hourly()->withoutOverlapping();
Schedule::command('farm:check-ledgers')->timezone('Asia/Dhaka')->dailyAt('02:10')->withoutOverlapping();
Schedule::command('farm:backup')->timezone('Asia/Dhaka')->dailyAt('02:40')->withoutOverlapping();
Schedule::command('farm:sample --missing')->everyMinute()->withoutOverlapping(30);
Schedule::command('farm:sample')->timezone('Asia/Dhaka')->dailyAt('03:40')->withoutOverlapping();
Schedule::command('farm:erase-left')->timezone('Asia/Dhaka')->dailyAt('03:10')->withoutOverlapping();
Schedule::command('farm:averages')->timezone('Asia/Dhaka')->weeklyOn(5, '03:20')->withoutOverlapping();
