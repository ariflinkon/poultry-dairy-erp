<?php

namespace App\Farm;

use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\Storage;

/** Photos on the disk are encrypted, and what leaves the farm is drawn anew: a photo from a phone may carry the place where it was taken. */
final class Photo
{
    public static function jpeg(int $farm, string $id, int $widest): ?string
    {
        $path = "farms/$farm/$id";
        if (! Storage::disk('local')->exists($path)) {
            return null;
        }
        $body = Crypt::decryptString(Storage::disk('local')->get($path));
        $image = @imagecreatefromstring($body);
        if (! $image) {
            return null;
        }
        // The new picture has no note about which side is up, so it is turned here.
        $turn = [3 => 180, 6 => -90, 8 => 90][@exif_read_data('data://image/jpeg;base64,'.base64_encode($body))['Orientation'] ?? 1] ?? 0;
        $image = $turn === 0 ? $image : imagerotate($image, $turn, 0);
        if (imagesx($image) > $widest) {
            $image = imagescale($image, $widest);
        }
        ob_start();
        imagejpeg($image, null, 82);

        return ob_get_clean();
    }
}
