<?php

use App\Http\Controllers\HubController;
use App\Http\Controllers\SignInController;
use App\Http\Middleware\CheckOriginUnlessBearer;
use App\Http\Middleware\FromHub;
use Illuminate\Session\Middleware\StartSession;
use Illuminate\Support\Facades\Route;
use Illuminate\View\Middleware\ShareErrorsFromSession;

Route::get('login', [SignInController::class, 'login'])->middleware('throttle:30,1');
Route::get('sso', [SignInController::class, 'back'])->middleware('throttle:30,1');
Route::post('logout', [SignInController::class, 'logout']);

// Signed calls from geckox.net's server: no cookies and no form token.
Route::prefix('site')->middleware(FromHub::class)->withoutMiddleware([StartSession::class, ShareErrorsFromSession::class, CheckOriginUnlessBearer::class])->group(function () {
    Route::post('setup', [HubController::class, 'setup']);
    Route::post('setup/save', [HubController::class, 'saveSetup']);
    Route::post('access-changed', [HubController::class, 'accessChanged']);
    Route::post('sign-out', [HubController::class, 'signOut']);
});
