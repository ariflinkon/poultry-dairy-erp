<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\FaceController;
use App\Http\Controllers\HubController;
use App\Http\Controllers\LeavingController;
use App\Http\Controllers\SampleController;
use App\Http\Controllers\SharesController;
use App\Http\Controllers\SignInController;
use App\Http\Controllers\VetLinkController;
use App\Http\Controllers\WebAppController;
use App\Http\Middleware\CheckOriginUnlessBearer;
use App\Http\Middleware\FromHub;
use App\Http\Middleware\PageHeaders;
use App\Models\AccessToken;
use Illuminate\Http\Request;
use Illuminate\Session\Middleware\StartSession;
use Illuminate\Support\Facades\Route;
use Illuminate\View\Middleware\ShareErrorsFromSession;

Route::get('login', [SignInController::class, 'login'])->middleware('throttle:30,1,door');
Route::get('sso', [SignInController::class, 'back'])->middleware('throttle:30,1,door');
Route::post('logout', [SignInController::class, 'logout']);

// Signed calls from geckox.net's server: no cookies and no form token.
Route::prefix('site')->middleware(FromHub::class)->withoutMiddleware([StartSession::class, ShareErrorsFromSession::class, CheckOriginUnlessBearer::class])->group(function () {
    Route::post('setup', [HubController::class, 'setup']);
    Route::post('setup/save', [HubController::class, 'saveSetup']);
    Route::post('access-changed', [HubController::class, 'accessChanged']);
    Route::post('sign-out', [HubController::class, 'signOut']);
    Route::post('face', [FaceController::class, 'told']);
    Route::post('admin/{what}', AdminController::class)->where('what', '[a-z/-]+');
});

Route::get('mark/{main}-{accent}.svg', [FaceController::class, 'mark'])->where(['main' => '[a-fA-F0-9]{6}', 'accent' => '[a-fA-F0-9]{6}'])->withoutMiddleware([StartSession::class, ShareErrorsFromSession::class, CheckOriginUnlessBearer::class]);
Route::get('app.webmanifest', [FaceController::class, 'manifest'])->withoutMiddleware([StartSession::class, ShareErrorsFromSession::class, CheckOriginUnlessBearer::class]);
Route::get('face/{file}', [FaceController::class, 'picture'])->where('file', '[a-f0-9]{40}\.(png|svg)')->withoutMiddleware([StartSession::class, ShareErrorsFromSession::class, CheckOriginUnlessBearer::class]);

// Cards for people without an account. The address itself is the key.
Route::middleware(['throttle:60,1,shown', PageHeaders::class])->withoutMiddleware([StartSession::class, ShareErrorsFromSession::class, CheckOriginUnlessBearer::class])->group(function () {
    Route::get('s/{secret}', [SharesController::class, 'page'])->where('secret', '[A-Za-z0-9]{40}');
    Route::get('s/{secret}/{at}', [SharesController::class, 'photo'])->where(['secret' => '[A-Za-z0-9]{40}', 'at' => '[0-3]']);
});

// The vet of a farm comes in with the farmer's link and one press.
Route::middleware(['throttle:30,1,shown', PageHeaders::class])->group(function () {
    Route::get('d/{secret}', [VetLinkController::class, 'page'])->where('secret', '[A-Za-z0-9]{40}');
    Route::post('d/{secret}', [VetLinkController::class, 'enter'])->where('secret', '[A-Za-z0-9]{40}');
});

// The stores ask for both, and they open without an account.
Route::middleware(['throttle:60,1,shown', PageHeaders::class])->withoutMiddleware([StartSession::class, ShareErrorsFromSession::class, CheckOriginUnlessBearer::class])->group(function () {
    Route::get('privacy', [LeavingController::class, 'page']);
    Route::get('delete-account', [LeavingController::class, 'page']);
});

// The sample farm, for looking around without an account (F142).
Route::get('demo', [SampleController::class, 'enter'])->middleware('throttle:30,1,door');

// On a developer's computer there is no geckox.net to sign in at: `php artisan dev:farm --client=web` prints a key for here.
if (app()->environment('local')) {
    Route::get('dev/enter', function (Request $request) {
        abort_unless((bool) AccessToken::find((string) $request->query('key')), 404);
        $request->session()->put('farm_token', $request->query('key'));

        return redirect('/');
    });
}

// Every other address is a page of the web app, which looks at the address itself.
Route::get('/{page?}', WebAppController::class)->where('page', '^(?!api/|site/|face/|mark/|app\.webmanifest$|build/|up$).*$')->middleware(PageHeaders::class);
