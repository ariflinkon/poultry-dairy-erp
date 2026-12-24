<?php

namespace App\Console\Commands;

use App\Farm\Backup as Copy;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\Process\Process;

class BackUp extends Command
{
    private const DAYS = 14;

    protected $signature = 'farm:backup';

    protected $description = 'Writes an encrypted copy of the database and keeps 14 days of them, with the photos';

    public function handle(): int
    {
        $key = Copy::key();
        $folder = Copy::folder();
        File::ensureDirectoryExists($folder, 0700);
        $file = $folder.'/farm-'.now()->utc()->format('Ymd-His').'.bak';
        $half = "$file.half";

        $login = MySqlLogin::file();
        $dump = new Process([MySqlLogin::program('dump'), "--defaults-extra-file=$login", '--single-transaction', '--quick', '--skip-lock-tables', '--no-tablespaces', '--hex-blob', '--default-character-set=utf8mb4', config('database.connections.'.config('database.default').'.database')], timeout: 3000);
        try {
            $dump->start();
            $press = deflate_init(ZLIB_ENCODING_GZIP, ['level' => 6]);
            Copy::lock((function () use ($dump, $press) {
                foreach ($dump->getIterator(Process::ITER_SKIP_ERR) as $part) {
                    yield deflate_add($press, $part, ZLIB_NO_FLUSH);
                }
                yield deflate_add($press, '', ZLIB_FINISH);
            })(), $half, $key);
            if ($dump->wait() !== 0) {
                // The words of the program may hold the name of the database; they stay on this screen, not in the log.
                $this->error($dump->getErrorOutput());

                return self::FAILURE;
            }
            rename($half, $file);
        } finally {
            File::delete([$login, $half]);
        }

        $this->photos($folder);
        $old = now()->subDays(self::DAYS)->timestamp;
        foreach (File::glob("$folder/farm-*.bak") as $one) {
            if (filemtime($one) < $old) {
                File::delete($one);
            }
        }
        Cache::put('backed-up', now()->timestamp, 30 * 86400);
        $this->info(basename($file).' '.number_format(filesize($file) / 1024).' kB');

        return self::SUCCESS;
    }

    /** Photos never change and are encrypted already, so each is copied once. A deleted one goes from the copy after the same 14 days. */
    private function photos(string $folder): void
    {
        $disk = Storage::disk('local');
        $there = [];
        foreach ($disk->allFiles('farms') as $path) {
            $to = "$folder/$path";
            $there[$to] = true;
            if (! is_file($to)) {
                File::ensureDirectoryExists(dirname($to), 0700);
                copy($disk->path($path), $to);
            }
            touch($to);
        }
        $old = now()->subDays(self::DAYS)->timestamp;
        foreach (is_dir("$folder/farms") ? File::allFiles("$folder/farms") : [] as $one) {
            if (! isset($there[$one->getPathname()]) && $one->getMTime() < $old) {
                File::delete($one->getPathname());
            }
        }
    }
}
