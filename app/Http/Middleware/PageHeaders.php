<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Vite;
use Symfony\Component\HttpFoundation\Response;

/** The pages run nothing but their own files, stand in no other site, and tell no other site where somebody came from. */
class PageHeaders
{
    public function handle(Request $request, Closure $next): Response
    {
        $nonce = Vite::useCspNonce();
        $response = $next($request);
        $response->headers->add([
            'X-Content-Type-Options' => 'nosniff',
            'X-Frame-Options' => 'DENY',
            'Referrer-Policy' => 'same-origin',
            'Permissions-Policy' => 'camera=(), microphone=(), geolocation=()',
        ]);
        if (! Vite::isRunningHot()) {
            $hub = rtrim((string) config('hub.url'), '/');
            // Signing out is a form that ends at the hub.
            $response->headers->set('Content-Security-Policy', implode('; ', [
                "default-src 'self'", "script-src 'self' 'nonce-$nonce'", "style-src 'self' 'nonce-$nonce'", "img-src 'self' blob: data:",
                "object-src 'none'", "base-uri 'none'", "frame-ancestors 'none'", trim("form-action 'self' $hub"),
            ]));
        }

        return $response;
    }
}
