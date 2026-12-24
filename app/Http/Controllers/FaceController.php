<?php

namespace App\Http\Controllers;

use App\Hub\Face;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Storage;

/** The name and the pictures of the app. They are for everybody, also before signing in. */
class FaceController extends Controller
{
    public function told(): JsonResponse
    {
        return response()->json(Face::told());
    }

    public function shown(): JsonResponse
    {
        return response()->json(Face::shown());
    }

    public function picture(string $file): Response
    {
        $bytes = Storage::disk('local')->get("face/$file");
        abort_if($bytes === null, 404);

        return response($bytes, 200, ['Content-Type' => str_ends_with($file, '.png') ? 'image/png' : 'image/svg+xml', 'Cache-Control' => 'public, max-age=31536000, immutable',
            'X-Content-Type-Options' => 'nosniff', 'Content-Security-Policy' => "default-src 'none'; style-src 'unsafe-inline'; sandbox"]);
    }
}
