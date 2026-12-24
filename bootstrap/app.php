<?php

use App\Http\Middleware\CheckOriginUnlessBearer;
use Illuminate\Cookie\Middleware\AddQueuedCookiesToResponse;
use Illuminate\Cookie\Middleware\EncryptCookies;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Foundation\Http\Middleware\PreventRequestForgery;
use Illuminate\Http\Request;
use Illuminate\Routing\Middleware\SubstituteBindings;
use Illuminate\Session\Middleware\StartSession;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        // The web app uses the same API with its session cookie, so the API needs the session and the check of the origin.
        $middleware->web(replace: [PreventRequestForgery::class => CheckOriginUnlessBearer::class]);
        // Has no cookie to protect: the app proves itself with its own secret.
        $middleware->preventRequestForgery(except: ['api/v1/app-key', 'api/v1/phone/*']);
        $middleware->group('api', [EncryptCookies::class, AddQueuedCookiesToResponse::class, StartSession::class, CheckOriginUnlessBearer::class, SubstituteBindings::class]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api/*') || $request->expectsJson(),
        );
    })->create();
