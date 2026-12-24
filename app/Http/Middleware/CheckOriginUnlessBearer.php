<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Foundation\Http\Middleware\PreventRequestForgery;

/** Another website can make a browser send its cookies, but never a key in a header. So a request with a key needs no form token. */
class CheckOriginUnlessBearer extends PreventRequestForgery
{
    public function handle($request, Closure $next)
    {
        return $request->bearerToken() !== null ? $next($request) : parent::handle($request, $next);
    }
}
