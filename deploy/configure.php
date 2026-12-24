<?php

/*
 * Makes the .env of a new server once: php deploy/configure.php <address> <database> <user> <file with the password>
 * It draws the keys itself and shows none of them. An .env that is there already is not touched.
 */

[, $url, $database, $user, $secret] = $argv + array_fill(0, 5, null);
$file = dirname(__DIR__).'/.env';
if ($secret === null || ! is_file($secret)) {
    fwrite(STDERR, "php deploy/configure.php <address> <database> <user> <file with the password>\n");
    exit(1);
}
if (file_exists($file)) {
    fwrite(STDERR, "There is an .env already. Nothing was done.\n");
    exit(1);
}
$random = fn () => base64_encode(random_bytes(32));
$lines = [
    'APP_NAME' => 'Farm', 'APP_ENV' => 'production', 'APP_KEY' => 'base64:'.$random(), 'APP_DEBUG' => 'false', 'APP_URL' => rtrim($url, '/'),
    'APP_LOCALE' => 'bn', 'APP_FALLBACK_LOCALE' => 'en', 'BACKUP_KEY' => $random(),
    'LOG_CHANNEL' => 'daily', 'LOG_LEVEL' => 'warning', 'LOG_DAILY_DAYS' => '14',
    'DB_CONNECTION' => 'mariadb', 'DB_HOST' => '127.0.0.1', 'DB_PORT' => '3306', 'DB_DATABASE' => $database, 'DB_USERNAME' => $user,
    'DB_PASSWORD' => '"'.addcslashes(trim(file_get_contents($secret)), '"\\$').'"',
    'SESSION_DRIVER' => 'file', 'SESSION_LIFETIME' => '720', 'SESSION_SECURE_COOKIE' => 'true', 'SESSION_COOKIE' => 'farm_session',
    'SESSION_PATH' => parse_url($url, PHP_URL_PATH) ?: '/',
    'CACHE_STORE' => 'database', 'QUEUE_CONNECTION' => 'sync', 'FILESYSTEM_DISK' => 'local',
    'HUB_URL' => 'https://geckox.net', 'HUB_TOOL_SECRET' => bin2hex(random_bytes(32)), 'WEATHER_AGENT' => '',
];
umask(0077);
file_put_contents($file, implode('', array_map(fn ($k, $v) => "$k=$v\n", array_keys($lines), $lines)));
unlink($secret);
echo "Made .env\n";
