<?php

use App\Http\Controllers\EntriesController;
use App\Http\Controllers\SignInController;
use App\Http\Middleware\EnterFarm;
use Illuminate\Support\Facades\Route;

Route::post('v1/app-key', [SignInController::class, 'appKey'])->middleware('throttle:20,1');

Route::prefix('v1')->middleware(['throttle:240,1', EnterFarm::class])->group(function () {
    Route::get('state', [EntriesController::class, 'state']);
    Route::post('entries', [EntriesController::class, 'store']);
});
