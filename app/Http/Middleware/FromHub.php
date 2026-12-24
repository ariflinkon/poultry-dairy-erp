<?php

namespace App\Http\Middleware;

use App\Hub\Hub;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class FromHub
{
    public function handle(Request $request, Closure $next): Response
    {
        abort_unless(Hub::verify($request), 401);

        return $next($request);
    }
}
