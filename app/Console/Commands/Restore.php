<?php

namespace App\Console\Commands;

use App\Farm\Backup;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Symfony\Component\Process\InputStream;
use Symfony\Component\Process\Process;

class Restore extends Command
{
    protected $signature = 'farm:restore {file : a file of storage/app/backups} {database : an empty database}';

    protected $description = 'Puts a backup into an empty database. Never into one that has tables';

    public function handle(): int
    {
        $name = $this->argument('database');
        if (DB::table('information_schema.tables')->where('table_schema', $name)->exists()) {
            $this->error("$name is not empty. Nothing was done.");

            return self::FAILURE;
        }
        $from = is_file($this->argument('file')) ? $this->argument('file') : Backup::folder().'/'.basename($this->argument('file'));
        // The whole file is looked at first: half a database is worse than none.
        foreach (Backup::unlock($from, Backup::key()) as $part) {
            unset($part);
        }

        $login = MySqlLogin::file();
        try {
            $input = new InputStream;
            $load = new Process([MySqlLogin::program('load'), "--defaults-extra-file=$login", '--default-character-set=utf8mb4', $name], input: $input, timeout: 3000);
            $load->start();
            $open = inflate_init(ZLIB_ENCODING_GZIP);
            foreach (Backup::unlock($from, Backup::key()) as $part) {
                $input->write(inflate_add($open, $part));
                $load->isRunning() || throw new \RuntimeException($load->getErrorOutput());
            }
            $input->close();
            if ($load->wait() !== 0) {
                $this->error($load->getErrorOutput());

                return self::FAILURE;
            }
        } finally {
            File::delete($login);
        }
        $this->info("Restored into $name. Photos: copy storage/app/backups/farms to storage/app/private/farms.");

        return self::SUCCESS;
    }
}
