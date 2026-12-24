# geckox.net-এ চালু করা

ক্রম: License Panel, তারপর এই অ্যাপ, তারপর Hub। Hub-এর প্রোডাক্ট চালু না করা পর্যন্ত কাস্টমার কিছু দেখে না।

## এই অ্যাপ (geckox.net/farm)

`~/domains/geckox.net/farm-app`-এ কোড, `public_html/farm`-এ শুধু `index.php`, `.htaccess` ও build।

1. Database `u612047205_farm` ও একই নামের user বানান।
2. `git clone -b geckox/project-thread-7brr5b https://github.com/ariflinkon/poultry-dairy-erp.git farm-app` (`~/domains/geckox.net`-এ)।
3. `php deploy/configure.php https://geckox.net/farm <database> <user> <password-এর ফাইল>`: `.env` বানায়, সব চাবি নিজে তৈরি করে, কিছু দেখায় না।
4. `sh deploy/install.sh`।
5. প্রতি মিনিটের cron: `/opt/alt/php84/usr/bin/php /home/<user>/domains/geckox.net/farm-app/artisan schedule:run`।
6. `.env`-এর `HUB_TOOL_SECRET` আর Hub-এর `.env`-এর `FARM_TOOL_SECRET` একই হতে হবে।
7. দেখুন: `/farm/up` 200 দেয়, `/farm/.env` 403 দেয়, `/farm/dev/enter`-এ অ্যাপের সাধারণ পাতা আসে।

নতুন সংস্করণ: `git pull --ff-only && sh deploy/install.sh`। আগে নিজে backup নেয়।

## License Panel

Database-এর copy রেখে code বসান, তারপর Admin → System → Database Updates (migration `024_farm_product_and_plans`)। পুরোনো কোনো টেবিল বা কলাম বদলায় না।

## Hub

`DEPLOY.md`-এর "Farm" অংশ। দাম বসানোর পর প্রোডাক্ট চালু করলেই Product মেনুতে আসে।

## Backup

প্রতি রাত ২:৪০-এ `storage/app/backups`-এ, encrypted, ১৪ দিন। ফেরত আনা: খালি database বানিয়ে `php artisan farm:restore <ফাইল> <database>`, তারপর `php artisan farm:check-ledgers`।

**`APP_KEY` ও `BACKUP_KEY` সার্ভারের বাইরে এক কপি রাখুন।** এগুলো হারালে ফোন নম্বর, ছবি ও backup আর পড়া যাবে না।

## ফেরত যাওয়া

Hub-এ প্রোডাক্ট বন্ধ করলেই মেনু ও পাতা সরে যায়; যাঁরা কিনেছেন তাঁদের অ্যাপ চলে। কোডে ফেরত: `git checkout <আগের commit> && sh deploy/install.sh`।
