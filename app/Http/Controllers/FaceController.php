<?php

namespace App\Http\Controllers;

use App\Hub\Face;
use App\Hub\Palette;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Storage;

/** The name and the pictures of the app. They are for everybody, also before signing in. */
class FaceController extends Controller
{
    public function told(): JsonResponse
    {
        return response()->json(Face::page());
    }

    public function shown(): JsonResponse
    {
        return response()->json(Face::shown());
    }

    /** The built-in sign in any two colours. */
    public function mark(string $main, string $accent): Response
    {
        return response(Palette::mark("#$main", "#$accent"), 200, ['Content-Type' => 'image/svg+xml', 'Cache-Control' => 'public, max-age=31536000, immutable', 'X-Content-Type-Options' => 'nosniff', 'Content-Security-Policy' => "default-src 'none'; sandbox"]);
    }

    /** Puts the web app on the screen of a phone with the name and icon that count now. */
    public function manifest(): JsonResponse
    {
        $face = Face::told();
        $icon = $face['pictures']['icon'] ?? $face['pictures']['mark'];
        $png = $face['pictures']['app'] === null ? [] : [['src' => $face['pictures']['app'], 'sizes' => '512x512', 'type' => 'image/png']];

        return response()->json(['name' => $face['title'], 'short_name' => $face['name'], 'start_url' => url('/').'/', 'scope' => url('/').'/', 'display' => 'standalone', 'background_color' => '#F2F4F1', 'theme_color' => $face['colours']['accent'],
            'icons' => [...$png, ['src' => $icon, 'sizes' => 'any', 'type' => str_ends_with($icon, '.png') ? 'image/png' : 'image/svg+xml']]], 200, ['Content-Type' => 'application/manifest+json', 'Cache-Control' => 'no-cache']);
    }

    public function picture(string $file): Response
    {
        $bytes = Storage::disk('local')->get("face/$file");
        abort_if($bytes === null, 404);

        return response($bytes, 200, ['Content-Type' => str_ends_with($file, '.png') ? 'image/png' : 'image/svg+xml', 'Cache-Control' => 'public, max-age=31536000, immutable',
            'X-Content-Type-Options' => 'nosniff', 'Content-Security-Policy' => "default-src 'none'; style-src 'unsafe-inline'; sandbox"]);
    }
}
