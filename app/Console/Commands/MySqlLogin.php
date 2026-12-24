<?php

namespace App\Console\Commands;

use RuntimeException;
use Symfony\Component\Process\ExecutableFinder;

/** The programs of the database read the password from a file that only this user can read; on the command line everybody could. */
final class MySqlLogin
{
    public static function file(): string
    {
        $c = config('database.connections.'.config('database.default'));
        $say = fn (?string $v) => '"'.addcslashes((string) $v, '\\"').'"';
        $file = tempnam(sys_get_temp_dir(), 'farm');
        chmod($file, 0600);
        file_put_contents($file, "[client]\nhost={$say($c['host'])}\nport={$c['port']}\nuser={$say($c['username'])}\npassword={$say($c['password'])}\n");

        return $file;
    }

    public static function program(string $what): string
    {
        $names = $what === 'dump' ? ['mariadb-dump', 'mysqldump'] : ['mariadb', 'mysql'];
        foreach ($names as $name) {
            if ($found = (new ExecutableFinder)->find($name, null, ['/usr/bin', '/usr/local/bin'])) {
                return $found;
            }
        }
        throw new RuntimeException("$names[1] is not on this server");
    }
}
