<?php

use Illuminate\Support\Facades\Schedule;

Schedule::command('farm:weather')->everyThreeHours(20)->withoutOverlapping();
Schedule::command('farm:check-ledgers')->timezone('Asia/Dhaka')->dailyAt('02:10')->withoutOverlapping();
