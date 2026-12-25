#!/bin/sh
# Puts the app on the server, or a new version of it. Run it in the folder of the app: sh deploy/install.sh
# It touches this folder and the web folder only. Other places: WEB=/var/www/html/farm PHP=php COMPOSER_BIN=/usr/bin/composer
set -eu
APP=$(cd "$(dirname "$0")/.." && pwd)
WEB=${WEB:-$(dirname "$APP")/public_html/farm}
PHP=${PHP:-$(ls /opt/alt/php84/usr/bin/php /opt/alt/php83/usr/bin/php 2>/dev/null | head -1)}
PHP=${PHP:-php}
COMPOSER_BIN=${COMPOSER_BIN:-$(command -v composer)}
cd "$APP"

[ -f .env ] || { echo 'There is no .env yet. Run deploy/configure.php first.'; exit 1; }
if [ -e "$WEB" ] && [ ! -f "$WEB/.farm" ]; then
    echo "$WEB belongs to something else. Nothing was done."
    exit 1
fi

"$PHP" "$COMPOSER_BIN" install --no-dev --no-interaction --prefer-dist --optimize-autoloader --no-progress
mkdir -p storage/app/private storage/app/mpdf storage/app/backups
"$PHP" artisan config:clear -q
# A new version changes tables, so a backup comes first. The very first time there is nothing to keep.
[ ! -f "$WEB/.farm" ] || "$PHP" artisan farm:backup
"$PHP" artisan down --retry=15 || true
trap '"$PHP" artisan up' EXIT
"$PHP" artisan migrate --force
# Drafts only: they wait in the lists of the super admin until somebody approves them.
"$PHP" artisan farm:lessons
# Not optimize:clear: it would empty the cache too, where running limits are.
for part in clear-compiled event:clear config:clear route:clear view:clear; do "$PHP" artisan "$part" -q; done
"$PHP" artisan config:cache
"$PHP" artisan route:cache
"$PHP" artisan view:cache

mkdir -p "$WEB"
touch "$WEB/.farm"
# Build files of the version before stay for a month, for pages that are still open.
cp -R public/build public/brand-fonts "$WEB/"
cp public/icon.svg public/favicon.ico public/robots.txt deploy/public/index.php deploy/public/.htaccess "$WEB/"
find "$WEB/build" -type f -mtime +30 -exec sh -c 'w=$0; for f; do [ -f "public/build/${f#"$w"/build/}" ] || rm -f "$f"; done' "$WEB" {} +
# The web server reads the web folder as another user, whatever the umask of the copy was.
find "$WEB" -type d -exec chmod 755 {} +
find "$WEB" -type f -exec chmod 644 {} +
chmod 600 .env
echo "Installed $(git rev-parse --short HEAD 2>/dev/null || true)"
