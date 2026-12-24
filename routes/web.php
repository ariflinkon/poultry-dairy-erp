<?php

use App\Http\Controllers\HubController;
use App\Http\Controllers\SignInController;
use App\Http\Controllers\WebAppController;
use App\Http\Middleware\CheckOriginUnlessBearer;
use App\Http\Middleware\FromHub;
use App\Http\Middleware\PageHeaders;
use App\Models\AccessToken;
use Illuminate\Http\Request;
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

// On a developer's computer there is no geckox.net to sign in at: `php artisan dev:farm --client=web` prints a key for here.
if (app()->environment('local')) {
    Route::get('dev/enter', function (Request $request) {
        abort_unless((bool) AccessToken::find((string) $request->query('key')), 404);
        $request->session()->put('farm_token', $request->query('key'));

        return redirect('/');
    });
}

// Every other address is a page of the web app, which looks at the address itself.
Route::get('/{page?}', WebAppController::class)->where('page', '^(?!api/|site/|build/|up$).*$')->middleware(PageHeaders::class);
