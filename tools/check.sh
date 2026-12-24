#!/bin/sh
# Everything that has to be right before a push. Needs PHP, Flutter and a running MariaDB (see CLAUDE.md).
set -e
cd "$(dirname "$0")/.."
vendor/bin/pint --test
vendor/bin/phpunit
(cd clients && dart pub get)
(cd clients/core && dart analyze && dart test test)
(cd clients/mobile && flutter analyze && flutter test)

# The phone's core against the real server.
php artisan migrate --force
PHP_CLI_SERVER_WORKERS=4 php artisan serve --port=8123 >/dev/null 2>&1 &
server=$!
trap 'pkill -P $server 2>/dev/null; kill $server 2>/dev/null || true' EXIT
for _ in 1 2 3 4 5 6 7 8 9 10; do curl -sf http://127.0.0.1:8123/up >/dev/null && break; sleep 1; done
(cd clients/core && FARM_URL=http://127.0.0.1:8123/ FARM_KEY=$(php ../../artisan dev:farm) FARM_KEY_2=$(php ../../artisan dev:farm) dart test test_live)
php artisan farm:check-ledgers
