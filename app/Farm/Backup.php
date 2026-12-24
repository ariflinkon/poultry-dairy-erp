<?php

namespace App\Farm;

use RuntimeException;

/**
 * An encrypted copy of the database, one file for one night. AES-256-GCM in pieces, so a large file needs no memory;
 * every piece knows its number and whether it is the last, so a file that was cut or put together anew does not open.
 */
final class Backup
{
    private const MARK = "FARMBK1\n";

    private const PIECE = 1 << 20;

    public static function key(): string
    {
        $key = base64_decode((string) config('app.backup_key'), true);
        if ($key === false || strlen($key) !== 32) {
            throw new RuntimeException('BACKUP_KEY is missing: 32 random bytes as base64');
        }

        return $key;
    }

    public static function folder(): string
    {
        return storage_path('app/backups');
    }

    /** @param iterable<string> $parts */
    public static function lock(iterable $parts, string $to, string $key): void
    {
        $file = self::open($to, 'xb');
        chmod($to, 0600);
        $id = random_bytes(16);
        fwrite($file, self::MARK.$id);
        $rest = '';
        $at = 0;
        foreach ($parts as $part) {
            $rest .= $part;
            while (strlen($rest) > self::PIECE) {
                self::piece($file, substr($rest, 0, self::PIECE), $key, $id, $at++, false);
                $rest = substr($rest, self::PIECE);
            }
        }
        self::piece($file, $rest, $key, $id, $at, true);
        if (! fflush($file) || ! fclose($file)) {
            throw new RuntimeException('The backup could not be written');
        }
    }

    /** @return iterable<string> */
    public static function unlock(string $from, string $key): iterable
    {
        $file = self::open($from, 'rb');
        if (fread($file, strlen(self::MARK)) !== self::MARK) {
            throw new RuntimeException('This is not a backup of the farm app');
        }
        $id = self::take($file, 16);
        for ($at = 0, $last = false; ! $last; $at++) {
            ['size' => $size, 'last' => $end] = unpack('Nsize/Clast', self::take($file, 5));
            $last = $end === 1;
            $nonce = self::take($file, 12);
            $tag = self::take($file, 16);
            $plain = openssl_decrypt($size === 0 ? '' : self::take($file, $size), 'aes-256-gcm', $key, OPENSSL_RAW_DATA, $nonce, $tag, self::about($id, $at, $last));
            if ($plain === false) {
                throw new RuntimeException('The backup is damaged, or the key is another one');
            }
            yield $plain;
        }
        fclose($file);
    }

    /** @param resource $file */
    private static function piece($file, string $plain, string $key, string $id, int $at, bool $last): void
    {
        $nonce = random_bytes(12);
        $locked = openssl_encrypt($plain, 'aes-256-gcm', $key, OPENSSL_RAW_DATA, $nonce, $tag, self::about($id, $at, $last));
        $all = pack('NC', strlen($locked), $last ? 1 : 0).$nonce.$tag.$locked;
        if (fwrite($file, $all) !== strlen($all)) {
            throw new RuntimeException('The disk is full');
        }
    }

    private static function about(string $id, int $at, bool $last): string
    {
        return $id.pack('JC', $at, $last ? 1 : 0);
    }

    /** @param resource $file */
    private static function take($file, int $size): string
    {
        $got = stream_get_contents($file, $size);
        if ($got === false || strlen($got) !== $size) {
            throw new RuntimeException('The backup ends too early');
        }

        return $got;
    }

    /** @return resource */
    private static function open(string $path, string $how)
    {
        return @fopen($path, $how) ?: throw new RuntimeException("Cannot open $path");
    }
}
