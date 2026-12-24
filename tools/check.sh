#!/bin/sh
# Everything that has to be right before a push. Needs PHP, Node, Chrome, Flutter and a running MariaDB (see CLAUDE.md).
set -e
cd "$(dirname "$0")/.."
vendor/bin/pint --test
vendor/bin/phpunit
(cd clients && dart pub get)
(cd clients/core && dart analyze && dart test test)
(cd clients/mobile && flutter analyze && flutter test)

# The web. What is built is kept in the repository, because the server has no Node.
[ -d node_modules ] || npm ci
npm run types
npm test
sh tools/web_core.sh --check
npm run build
if [ -n "$(git status --porcelain public/build)" ] && [ -n "$CI" ]; then
    echo "public/build is not what the sources make: run npm run build and commit it" >&2
    git status --short public/build >&2
    exit 1
fi

# The phone's core and the web in a browser against the real server.
php artisan migrate --force
FARM_PER_MINUTE=2000 PHP_CLI_SERVER_WORKERS=4 php artisan serve --port=8123 >/dev/null 2>&1 &
server=$!
trap 'pkill -P $server 2>/dev/null; kill $server 2>/dev/null || true' EXIT
for _ in 1 2 3 4 5 6 7 8 9 10; do curl -sf http://127.0.0.1:8123/up >/dev/null && break; sleep 1; done
(cd clients/core && FARM_URL=http://127.0.0.1:8123/ FARM_KEY=$(php ../../artisan dev:farm) FARM_KEY_2=$(php ../../artisan dev:farm) FARM_KEY_3=$(php ../../artisan dev:farm) dart test test_live)
FARM_URL=http://127.0.0.1:8123 FARM_KEY=$(php artisan dev:farm --client=web) node --test tests/Web/farm.test.mjs
FARM_URL=http://127.0.0.1:8123 FARM_KEY=$(php artisan dev:farm --client=web) DESK_KEY=$(php artisan dev:farm --client=web --desk) node --test tests/Web/dealers.test.mjs
php artisan farm:check-ledgers

# Test 35: last night's copy goes into an empty database, and every total is the same.
export BACKUP_KEY="${BACKUP_KEY:-$(openssl rand -base64 32)}"
mark=$(php artisan farm:check-ledgers --mark)
copy=$(php artisan farm:backup | cut -d' ' -f1)
php -r '$db = new PDO("mysql:host=127.0.0.1", "farm", "farm-local"); $db->exec("DROP DATABASE IF EXISTS farm_restore"); $db->exec("CREATE DATABASE farm_restore");'
php artisan farm:restore "$copy" farm_restore
[ "$mark" = "$(DB_DATABASE=farm_restore php artisan farm:check-ledgers --mark)" ] || { echo "The restored database is not the same" >&2; exit 1; }
