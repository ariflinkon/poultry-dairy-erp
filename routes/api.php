<?php

use App\Http\Controllers\BooksController;
use App\Http\Controllers\BringController;
use App\Http\Controllers\EntriesController;
use App\Http\Controllers\FaceController;
use App\Http\Controllers\FarmsController;
use App\Http\Controllers\FilesController;
use App\Http\Controllers\GrantsController;
use App\Http\Controllers\HistoryController;
use App\Http\Controllers\LeavingController;
use App\Http\Controllers\MessagesController;
use App\Http\Controllers\PapersController;
use App\Http\Controllers\PeopleController;
use App\Http\Controllers\SampleController;
use App\Http\Controllers\SensorsController;
use App\Http\Controllers\SharesController;
use App\Http\Controllers\SignInController;
use App\Http\Controllers\VetLinkController;
use App\Http\Middleware\EnterFarm;
use Illuminate\Support\Facades\Route;

Route::middleware('throttle:20,1,door')->prefix('v1')->group(function () {
    Route::post('app-key', [SignInController::class, 'appKey']);
    Route::post('phone/link', [PeopleController::class, 'link']);
    Route::get('phone/people', [PeopleController::class, 'onPhone']);
    Route::post('phone/pin', [PeopleController::class, 'pinSignIn']);
    Route::post('sample', [SampleController::class, 'key']);
    Route::get('face', [FaceController::class, 'shown']);
});

// A device in a house, with a key that can only write the air of that house.
Route::post('v1/sensor', [SensorsController::class, 'take'])->middleware('throttle:60,1,sensor');

Route::prefix('v1')->middleware(['throttle:farm', EnterFarm::class])->group(function () {
    Route::get('state', [EntriesController::class, 'state']);
    Route::post('entries', [EntriesController::class, 'store']);
    Route::get('history', HistoryController::class);
    Route::post('files', [FilesController::class, 'store']);
    Route::get('files/{id}', [FilesController::class, 'show'])->whereUuid('id');
    Route::post('shares', [SharesController::class, 'store']);
    Route::post('shares/end', [SharesController::class, 'end']);
    Route::post('sensors', [SensorsController::class, 'store']);
    Route::post('vet-links', [VetLinkController::class, 'store']);
    Route::post('grants', [GrantsController::class, 'store']);
    Route::post('grants/end', [GrantsController::class, 'end']);
    Route::post('grants/take', [GrantsController::class, 'take'])->middleware('throttle:10,1,grants');
    Route::get('books/{what}', BooksController::class)->whereIn('what', ['profit', 'balance', 'buyers', 'feeds', 'party', 'antibiotics', 'excel', 'ago', 'others']);
    Route::middleware('throttle:20,1,papers')->group(function () {
        Route::get('papers/animal/{id}', [PapersController::class, 'animal'])->whereUuid('id');
        Route::get('papers/sale/{id}', [PapersController::class, 'sale'])->whereNumber('id');
        Route::get('papers/bill/{party}', [PapersController::class, 'bill'])->whereUuid('party');
        Route::get('papers/farm', [PapersController::class, 'farm']);
        Route::get('papers/report', [PapersController::class, 'report']);
        Route::get('papers/all', [PapersController::class, 'all']);
        Route::get('papers/tags', [PapersController::class, 'tags']);
    });
    Route::get('brings', BringController::class);
    Route::get('farms', [FarmsController::class, 'list']);
    Route::post('farms', [FarmsController::class, 'add']);
    Route::post('farms/sample', [SampleController::class, 'make'])->middleware('throttle:5,10,sample');
    Route::post('farms/sample/end', [SampleController::class, 'end']);
    Route::post('farms/switch', [FarmsController::class, 'switch']);
    Route::post('people/{id}/pin', [PeopleController::class, 'pin'])->whereNumber('id');
    Route::post('people/link-code', [PeopleController::class, 'linkCode']);
    Route::get('phones', [PeopleController::class, 'phones']);
    Route::post('messages', MessagesController::class)->middleware('throttle:30,1,messages');
    Route::post('support', [FarmsController::class, 'support']);
    Route::post('account/leave', [LeavingController::class, 'ask']);
    Route::post('phones/remove', [PeopleController::class, 'removePhone']);
});
