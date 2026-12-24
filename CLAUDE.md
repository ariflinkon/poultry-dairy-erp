# Farm (poultry and dairy management)

Laravel 13 + MariaDB server, React web, Flutter phone app in `clients/`. Tool code `geckox-farm`, served at geckox.net/farm.

Read first: `docs/SPEC.md` (the owner's full brief), `docs/PROGRESS.md` (state of every feature and what is next), `docs/DECISIONS.md`. What waits for somebody else is in `docs/OPEN-ITEMS.md`.

## Rules that never change

- A farm sees only its own data. Every table has `farm_id` and its model uses `BelongsToFarm`, or it is in the short list of `IsolationTest` with a reason. The farm comes from the signed-in key, never from the request.
- Money in paisa, weight in grams, milk in millilitres: integers only, rounded once at the end.
- Arithmetic lives in `app/Calc/Calc.php` and `clients/core/lib/src/calc.dart`, without database or clock. Add the example to `shared/calc-vectors.json` first; both must pass it.
- Everything anybody writes is an entry (`App\Ops`, `POST /api/v1/entries`) with a UUID made by the client. Quantities change only through `Ledger`, whose lines add up to zero and are never changed or deleted.
- What a role may not see is not in the answer of the API.
- No dose, withdrawal period or vaccine day is ever written from memory. They come from a list with a source that the super admin approved, or from the farmer with a source. Unknown means held, not zero.
- No test is changed to make it pass. No placeholder, no dead button, no invented number.
- No name, colour, logo or phone number of GeckoX inside the app. No price or link to buy inside the phone app.
- The repository is public: no secrets, no customer data.
- Never without the owner's yes: spending money, publishing to a store, live site or database, messages to real customers.

## Folders

- `app/Calc` arithmetic, `app/Farm` isolation, ledger, store, holds, figures, `app/Ops` one method per type of entry, `app/Hub` geckox.net
- `app/Http/Controllers/AdminController.php` everything geckox.net's super admin sees (`POST site/admin/*`, signed): lists with source and approval (`app/Farm/Lists.php`), look (`app/Hub/Face.php`), channels (`app/Farm/Channels.php`), phones (`app/Hub/Phones.php`)
- The forms of the small books: only in `clients/core/lib/src/forms.dart`, drawn by `entry_page.dart` (phone) and `entryform.tsx` (web); words of an entry in `said.dart`
- `lang/{bn,en}/refused.php` why an entry was not taken and what to do; both languages always
- `clients/core` calculations, encrypted store and sync of the phone, no screens
- `resources/js` web app (React, own CSS with colour tokens in `resources/css/app.css`); `pages/` one file per area (`Birds`, `Eggs`, `Cattle`, `Milk`, `Health`, `Store`, `Debts`, `Reports`, `Around`, `Books`), `forms.tsx`/`birdforms.tsx`/`cattleforms.tsx` drawers, `signs/` drawings, `trade.tsx` party, payment and medicine lock of a sale, `parts.tsx` building blocks, `farm.tsx` state and writing, `core/` the phone's core as JavaScript (never edited by hand)
- `public/build` is built and committed, because the server has no Node
- `shared/calc-vectors.json` examples for PHP and Dart

## Commands

- `sh tools/check.sh` runs everything. Needs MariaDB with databases `farm` and `farm_test`, user `farm`, password `farm-local`, who may also make `farm_restore`.
- `vendor/bin/phpunit --filter Name`, `cd clients/core && dart test test`
- `php artisan dev:farm` makes an empty farm and prints a key for the API (not in production)
- `npm run dev`, `npm run types`, `npm test`, `npm run build` (commit the result); after a change in `clients/core`: `sh tools/web_core.sh`
- Web with invented data: `key=$(php artisan dev:farm --client=web)`, `node tools/demo_farm.mjs http://127.0.0.1:8000 $key`, open `/dev/enter?key=$key`
- `php artisan farm:check-ledgers` compares stored totals with the lines (also every night)
- `sh deploy/install.sh` puts a version on the server (`docs/GO-LIVE.md`); `farm:backup` every night, `farm:restore` into an empty database
