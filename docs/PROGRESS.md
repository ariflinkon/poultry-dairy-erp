# অগ্রগতি

**এর পরের কাজ:** লেখার আর কিছু বাকি নেই; যা বাকি তা অন্যের হাতে, `docs/OPEN-ITEMS.md`-এ। নতুন সংস্করণ live-এ: `git pull --ff-only && sh deploy/install.sh`।

**২৫ ডিসেম্বর ২০২৬ থেকে চালু:** geckox.net/farm, আর বিক্রির পাতা geckox.net/poultry-dairy-farm-software (Product মেনুতে)। বিক্রিতে শুধু ওয়েব ও ডিলার প্যাকেজ আর ১৪ দিনের ট্রায়াল। মোবাইলের প্যাকেজ বন্ধ, যতদিন ফোনের অ্যাপ নামানো যায় না। আসল অ্যাকাউন্টে ট্রায়াল ও আসল পেমেন্ট এখনও কেউ করে দেখেনি।

"শেষ" মানে স্ক্রিন থেকে database পর্যন্ত চলে, ভূমিকা মানে, আর টেস্ট পাস করে। আসল ফোনে এখনও চালানো হয়নি; মোবাইলের টেস্ট সাজানো ফোন ও সার্ভারে (`clients/mobile/test`), আর sync ও ওয়েব আসল সার্ভারে (`clients/core/test_live`, `tests/Web`)।

## ধাপ

| ধাপ | অবস্থা |
| --- | --- |
| ০ ভিত্তি | শেষ: হিসাব, schema, লেজার, খামার আলাদা, অনুমতি, sync, প্রবেশ, CI। Design token ধাপ ১-এর সঙ্গে |
| ১ ডিজাইনের পরীক্ষা | শেষ: `docs/design/`, ছয়টি পেজ আলো, রাত ও দ্বিগুণ অক্ষরে; তথ্য শুধু টেস্টের |
| ২ খামার ও দৈনিক লেখা | শেষ: মোবাইল ও ওয়েব |
| ৩ পোল্ট্রি | শেষ: মোবাইল ও ওয়েব, F019 থেকে F038। Bluetooth দাঁড়িপাল্লা আসল যন্ত্রে পরীক্ষা বাকি |
| ৪ গরু ও দুধ | শেষ: মোবাইল ও ওয়েব, F039 থেকে F063 |
| ৫ খাদ্য, স্বাস্থ্য, কেনা, বিক্রি ও টাকা | শেষ: মোবাইল ও ওয়েব, F064 থেকে F119; প্যাকেজের সীমা ও অ্যাডমিনের দিক সার্ভারে। geckox.net-এ বিক্রি চালু |
| ৬ মালিক, কর্মী ও তথ্য | শেষ: F126 থেকে F143, চুক্তির খামারি ও ডিলারসহ |
| ৭ প্রকাশের প্রস্তুতি | শেষ: `store/` (ছবি, লেখা, তোলার ধাপ), `/privacy`, `/delete-account`, বিক্রির পাতা, `docs/guide/` (খামারি, কর্মী, ডাক্তার ও সুপার অ্যাডমিন), গতির পরীক্ষা, `dev:farms` (চারটি নমুনা খামার)। প্রকাশ নিজে করা হয়নি |

## ১৪ নম্বর অংশের টেস্ট

| টেস্ট | অবস্থা |
| --- | --- |
| ১ থেকে ১৩ | পাস, PHP ও Dart (`shared/calc-vectors.json`); ১, ২, ৩, ১১, ১২ ও ১৩ database দিয়েও |
| ১৪ | পাস, সার্ভারে random তথ্যে; Dart-এ লেজার নেই, ভাগের অংশটুকু দুটোতেই |
| ১৫, ১৭ | পাস, সার্ভার ও ফোনের core |
| ১৬ | পাস, সার্ভার |
| ১৮, ১৯, ২০ | পাস: হিসাব, সংকেতের পাতা ও টিকার কাজ |
| ২১, ২৩ | পাস, আসল সার্ভারে `clients/core/test_live`; আসল ফোনে বাকি |
| ২২, ২৪, ২৬ | পাস, API ও স্ক্রিনে |
| ২৫ | পাস, ContractTest ও আসল browser-এ (`tests/Web/dealers.test.mjs`) |
| ২৭ | পাস: মোবাইলে `clients/mobile/test/whole_test.dart`, ওয়েবে `tests/Web/farm.test.mjs`; দুটোতেই বাচ্চা তোলা থেকে ব্যাচ বন্ধ, আর গাভী যোগ থেকে দুধের বিল |
| ২৮ | পাস: AccessTest (দেখা, লেখা বন্ধ), ReportTest (export), whole_test (স্মারক চলে, অপাঠানো লেখা থাকে) |
| ২৯, ৩০ | পাস, API, মোবাইল ও ওয়েবে: বন্ধ চ্যানেলের চিহ্ন নেই, ফোনের সীমা, পুরোনো অ্যাপ; ফোনের লেখা অক্ষত থাকে |
| ৩১ | পাস: সব পাতা ৩৬০px-এ দ্বিগুণ অক্ষরে দুই ভাষায় (`large_test.dart`), contrast দুই থিমে (`contrast_test.dart`) |
| ৩২, ৩৩ | পাস: কঠিন শব্দ ও ২৪px-এ সব আইকন এক ছবিতে (`marks_test.dart`, `docs/design/app/marks.png`), PDF-এর শব্দ চোখে দেখা |
| ৩৪ | `tools/speed.sh`, GitHub-এর `speed`; ফল নিচে |
| ৩৫ | পাস, `tools/check.sh`-এর শেষ অংশ; live-এও খালি database-এ মিলিয়ে দেখা হয়েছে |

## ফিচার

| নম্বর | ফিচার | মোবাইল | ওয়েব | টেস্ট | এখন যা আছে |
| --- | --- | --- | --- | --- | --- |
| F001 | খামারের ধরন | হয়েছে | হয়েছে | app_test | সার্ভার: ধরন রাখা |
| F002 | প্রথম সেটআপ | হয়েছে | হয়েছে | app_test |  |
| F003 | শেড, গোয়াল ও খোপ | হয়েছে | হয়েছে | app_test | সার্ভার: শেড ও ধারণক্ষমতা |
| F004 | খামারের নকশা | হয়েছে | হয়েছে | app_test |  |
| F005 | একাধিক খামার ও শাখা | হয়েছে | হয়েছে | app_test |  |
| F006 | সহজ ও পূর্ণ মোড | হয়েছে | হয়েছে | app_test, Web/farm.test |  |
| F007 | স্থানীয় একক | হয়েছে | হয়েছে | app_test |  |
| F008 | জাতের মান | হয়েছে | হয়েছে | AdminTest | তালিকা সূত্র ও অনুমোদনসহ আসে; এখনও কোনো তালিকা দেওয়া হয়নি |
| F009 | আজকের কাজ | হয়েছে | হয়েছে | app_test |  |
| F010 | শেডের দৈনিক লেখা | হয়েছে | হয়েছে | EntriesTest, app_test, Web/farm.test | সার্ভার ও sync |
| F011 | দুধ লেখা | হয়েছে | হয়েছে | EntriesTest, app_test | সার্ভার ও sync |
| F012 | মুখে বলে লেখা (ঐচ্ছিক, ডিফল্ট বন্ধ) | হয়েছে | শুধু ফোনে | app_test |  |
| F013 | গতকালের মতোই | হয়েছে | হয়েছে | app_test, Web/farm.test |  |
| F014 | বাদ পড়া দিন | হয়েছে | হয়েছে | app_test, Web/farm.test |  |
| F015 | ছবি ও ভয়েস নোট | হয়েছে | হয়েছে | app_test |  |
| F016 | অস্বাভাবিক সংখ্যা | হয়েছে | হয়েছে | app_test, Web/farm.test |  |
| F017 | সন্ধ্যার সারাংশ | হয়েছে | হয়েছে | app_test |  |
| F018 | হোম স্ক্রিনের widget | হয়েছে | শুধু ফোনে | app_test |  |
| F019 | বাচ্চা তোলা | হয়েছে | হয়েছে | birds_app_test, EntriesTest T01 | হ্যাচারি, বাকি ও চালানের ছবি |
| F020 | ব্রুডিং | হয়েছে | হয়েছে | birds_app_test, BirdsTest | চার ছবি থেকে আচরণ, জায়গা বাড়ানোর দিন আজকের কাজে |
| F021 | ওজন নেওয়া | হয়েছে | হয়েছে | birds_app_test, scale_test | হাতে, paste ও Bluetooth Weight Scale |
| F022 | FCR, EPEF, মৃত্যুহার, দৈনিক বৃদ্ধি | হয়েছে | হয়েছে | calc T01-T02, birds_app_test | চাপ দিলে সূত্র ও ভেতরের সংখ্যা |
| F023 | ঝাঁকের রেখা | হয়েছে | হয়েছে | screens_test | জাতের মান তালিকা এলে; আগের ব্যাচ কাটা রেখা |
| F024 | মৃত্যুর কারণ | হয়েছে | হয়েছে | birds_app_test, Web/farm.test |  |
| F025 | আজ বেচব, না রাখব | হয়েছে | হয়েছে | calc T04, birds_app_test, Web/farm.test |  |
| F026 | ধাপে ধাপে বিক্রি | হয়েছে | হয়েছে | EntriesTest T12, birds_app_test, Web/farm.test |  |
| F027 | ব্যাচ বন্ধ ও রিপোর্ট কার্ড | হয়েছে | হয়েছে | BirdsTest, birds_app_test, Web/farm.test |  |
| F028 | লিটার ও শেড বিরতি | হয়েছে | হয়েছে | BirdsTest, birds_app_test |  |
| F029 | ব্যাচ পরিকল্পনা | হয়েছে | হয়েছে | BirdsTest, Web/farm.test |  |
| F030 | বাচ্চা ও খাদ্যের তুলনা | হয়েছে | হয়েছে | birds_app_test | ৩টির কম ব্যাচে "তথ্য যথেষ্ট নয়" |
| F031 | ডিম তোলা | হয়েছে | হয়েছে | BirdsTest, birds_app_test, Web/farm.test |  |
| F032 | উৎপাদনের হার | হয়েছে | হয়েছে | calc T05, BirdsTest |  |
| F033 | একটি ডিমের খরচ | হয়েছে | হয়েছে | calc T05, BirdsTest |  |
| F034 | বাড়ন্ত মুরগির খরচ | হয়েছে | হয়েছে | calc, BirdsTest |  |
| F035 | আলোর সূচি | হয়েছে | হয়েছে | BirdsTest, birds_app_test | ঘণ্টা কেবল খামারি বা অনুমোদিত তালিকার |
| F036 | কবে বাতিল | হয়েছে | হয়েছে | calc, birds_app_test |  |
| F037 | ডিমের মজুদ | হয়েছে | হয়েছে | HoldTest, Web/farm.test |  |
| F038 | ছোট হ্যাচারি | হয়েছে | হয়েছে | BirdsTest, Web/farm.test |  |
| F039 | পশুর প্রোফাইল | হয়েছে | হয়েছে | CattleTest, screens_test, Web/farm.test | পরিচয়, জীবনের রেখা, ছবি |
| F040 | ট্যাগ স্ক্যান | হয়েছে | হয়েছে | herd_test, app_test | QR, ফোনের NFC, আর keyboard-এর মতো লেখে এমন RFID reader। আসল যন্ত্রে পরীক্ষা বাকি (OPEN-ITEMS) |
| F041 | দুধের রেখা | হয়েছে | হয়েছে | herd_test, screens_test |  |
| F042 | দুধ কোথায় গেল | হয়েছে | হয়েছে | EntriesTest T13, herd_test, Web/farm.test |  |
| F043 | দুধের মান | হয়েছে | হয়েছে | CattleTest, view_test (live) |  |
| F044 | গাভীভিত্তিক লাভ | হয়েছে | হয়েছে | herd_test |  |
| F045 | শরীরের অবস্থা (BCS) | হয়েছে | হয়েছে | CattleTest, screens_test | দৃশ্যমান ছবি দেখে বাছা |
| F046 | ওলান প্রদাহের পরীক্ষা | হয়েছে | হয়েছে | CattleTest |  |
| F047 | দল | হয়েছে | হয়েছে | CattleTest, Web/farm.test |  |
| F048 | বিক্রি, মৃত্যু ও চুরি | হয়েছে | হয়েছে | CattleTest |  |
| F049 | পশু ও খামারের ফাইল | হয়েছে | হয়েছে | CattleTest | mPDF, সার্ভারে |
| F050 | গাভীর চক্র | হয়েছে | হয়েছে | herd_test, screens_test |  |
| F051 | গরম দেখা | হয়েছে | হয়েছে | herd_test, Web/farm.test |  |
| F052 | বীজ দেওয়া | হয়েছে | হয়েছে | CattleTest, Web/farm.test | কাছের আত্মীয়ের সতর্কতাসহ |
| F053 | ফেরা ও গর্ভ পরীক্ষা | হয়েছে | হয়েছে | CattleTest, calc T06, Web/farm.test |  |
| F054 | প্রসব | হয়েছে | হয়েছে | CattleTest, Web/farm.test |  |
| F055 | দুধ শুকানো | হয়েছে | হয়েছে | CattleTest, herd_test |  |
| F056 | বৃথা দিন | হয়েছে | হয়েছে | herd_test |  |
| F057 | বীজ ও টেকনিশিয়ানের ফল | হয়েছে | হয়েছে | herd_test | ১০টির কম ফলে হার দেখায় না |
| F058 | বাছুর পালন | হয়েছে | হয়েছে | CattleTest |  |
| F059 | ছাগল ও ভেড়া | হয়েছে | হয়েছে | CattleTest, herd_test | দিনগুলো খামারি বা ডাক্তার লেখেন |
| F060 | মোটাতাজার ব্যাচ | হয়েছে | হয়েছে | herd_test, screens_test |  |
| F061 | ফিতায় ওজন | হয়েছে | হয়েছে | herd_test, Web/farm.test |  |
| F062 | দৈনিক ওজন বৃদ্ধি ও খরচ | হয়েছে | হয়েছে | herd_test |  |
| F063 | বিক্রির কার্ড | হয়েছে | হয়েছে | CattleTest, Web/farm.test |  |
| F064 | নিষিদ্ধ ওষুধ | হয়েছে | হয়েছে | books_app_test, ahead_test |  |
| F065 | খাদ্যের মজুদ | হয়েছে | হয়েছে | BooksTest | মিশ্রণ ও মাপা মজুদসহ |
| F066 | খাদ্য বদলের দিন | হয়েছে | হয়েছে | today_test, Web/farm.test |  |
| F067 | গরুর খাদ্যতালিকা | হয়েছে | হয়েছে | ahead_test |  |
| F068 | কম খরচে খাদ্য মেশানো | হয়েছে | হয়েছে | mix_test, BooksTest, books_app_test |  |
| F069 | মিশ্রণ তৈরি | হয়েছে | হয়েছে | BooksTest |  |
| F070 | ঘাস, খড় ও সাইলেজ | হয়েছে | হয়েছে | BooksTest, today_test |  |
| F071 | অপচয় ও চুরি | হয়েছে | হয়েছে | BooksTest |  |
| F072 | পানি | হয়েছে | হয়েছে | HealthTest |  |
| F073 | খাদ্যের তুলনা | হয়েছে | হয়েছে | books_app_test |  |
| F074 | টিকার সূচি | হয়েছে | হয়েছে | HealthTest, books_app_test, Web/farm.test | অনুমোদিত তালিকা ছাড়া কোনো দিন বসে না |
| F075 | টিকা দেওয়া | হয়েছে | হয়েছে | HealthTest, forms_test |  |
| F076 | চিকিৎসা | হয়েছে | হয়েছে | HoldTest, HealthTest |  |
| F077 | প্রত্যাহার কালের তালা | হয়েছে | হয়েছে | HoldTest T15-T17, forms_test, books_app_test | তালিকায় না থাকলে "জানা নেই", বিক্রি আটকা |
| F078 | অ্যান্টিবায়োটিকের খাতা | হয়েছে | হয়েছে | books_app_test, Web/farm.test |  |
| F079 | আগাম সংকেত | হয়েছে | হয়েছে | HealthTest, books_app_test |  |
| F080 | লক্ষণ দেখে প্রস্তুতি | হয়েছে | হয়েছে | forms_test |  |
| F081 | ডাক্তারের প্রবেশ | হয়েছে | হয়েছে | VetLinkTest, books_app_test, Web/farm.test |  |
| F082 | কাছের সেবা | হয়েছে | হয়েছে | BooksTest, books_app_test | তালিকা সুপার অ্যাডমিন দেবেন |
| F083 | কৃমিনাশক ও খুর কাটা | হয়েছে | হয়েছে | HealthTest |  |
| F084 | ওষুধের মজুদ | হয়েছে | হয়েছে | HealthTest, today_test |  |
| F085 | মৃত্যুর তদন্ত | হয়েছে | হয়েছে | HealthTest, Web/farm.test |  |
| F086 | প্রবেশের খাতা | হয়েছে | হয়েছে | BooksTest |  |
| F087 | নিরাপত্তার তালিকা | হয়েছে | হয়েছে | today_test, BooksTest |  |
| F088 | রোগের সতর্কতা | হয়েছে | হয়েছে | books_app_test | তালিকা সুপার অ্যাডমিন দেবেন |
| F089 | আলাদা রাখা | হয়েছে | হয়েছে | today_test |  |
| F090 | গরম ও ঠান্ডার সংকেত | হয়েছে | হয়েছে | WeatherTest, today_test, books_app_test | আবহাওয়ার যোগাযোগের ঠিকানা দিলে চালু হয় |
| F091 | বিদ্যুৎ ও জেনারেটর | হয়েছে | হয়েছে | test_live/view_test |  |
| F092 | সেন্সর | হয়েছে | হয়েছে | SensorTest, books_app_test, Web/farm.test | আসল যন্ত্রে বাকি |
| F093 | গোবর, লিটার ও মৃত পাখি | হয়েছে | হয়েছে | test_live/forms_test |  |
| F094 | কেনা | হয়েছে | হয়েছে | EntriesTest, Web/farm.test |  |
| F095 | ডিলারের খাতা | হয়েছে | হয়েছে | BooksTest, ahead_test, books_app_test |  |
| F096 | বাকির আসল দাম | হয়েছে | হয়েছে | calc T08, books_app_test |  |
| F097 | কত লাগবে | হয়েছে | হয়েছে | ahead_test |  |
| F098 | অর্ডার | হয়েছে | হয়েছে | today_test |  |
| F099 | ঋণ ও কিস্তি | হয়েছে | হয়েছে | BooksTest, today_test |  |
| F100 | যন্ত্র ও শেড | হয়েছে | হয়েছে | BooksTest |  |
| F101 | মুরগি বিক্রি | হয়েছে | হয়েছে | LastBirdsTest, BooksTest |  |
| F102 | ডিম বিক্রি | হয়েছে | হয়েছে | HoldTest |  |
| F103 | দুধ বিক্রি | হয়েছে | হয়েছে | EntriesTest T13, BooksTest, books_app_test |  |
| F104 | ফ্যাট ধরে দর | হয়েছে | হয়েছে | calc T09, BooksTest, books_app_test |  |
| F105 | পশু ও অন্য বিক্রি | হয়েছে | হয়েছে | cattle_app_test |  |
| F106 | ক্রেতার বাকি | হয়েছে | হয়েছে | BooksTest, books_app_test, Web/farm.test |  |
| F107 | বাজারদর | হয়েছে | হয়েছে | BooksTest, books_app_test | দর সুপার অ্যাডমিন দেবেন |
| F108 | খামারিদের দেওয়া দর (ঐচ্ছিক) | হয়েছে | হয়েছে | BooksTest | ৫টি খামারের কমে কিছু দেখায় না |
| F109 | ক্রেতার তুলনা | হয়েছে | হয়েছে | books_app_test |  |
| F110 | চলমান আসল খরচ | হয়েছে | হয়েছে | EntriesTest T03, Web/farm.test |  |
| F111 | যৌথ খরচ ভাগ | হয়েছে | হয়েছে | EntriesTest T11 |  |
| F112 | পরিবারের শ্রম ও নিজের খাওয়া | হয়েছে | হয়েছে | BooksTest |  |
| F113 | নগদ, বিকাশ, নগদ (MFS), ব্যাংক | হয়েছে | হয়েছে | BooksTest |  |
| F114 | দ্রুত খরচ লেখা | হয়েছে | হয়েছে | AccessTest, Web/farm.test |  |
| F115 | লাভ-ক্ষতি | হয়েছে | হয়েছে | BooksTest, books_app_test |  |
| F116 | পূর্ণ হিসাব | হয়েছে | হয়েছে | BooksTest |  |
| F117 | সামনের টাকা | হয়েছে | হয়েছে | ahead_test, books_app_test |  |
| F118 | অংশীদার | হয়েছে | হয়েছে | BooksTest |  |
| F119 | জীবন্ত সম্পদ | হয়েছে | হয়েছে | BooksTest |  |
| F120 | চুক্তির খামারি | হয়েছে | হয়েছে | ContractTest, dealers_test, dealers_app_test, calc T10 |  |
| F121 | নিষ্পত্তি মেলানো | হয়েছে | হয়েছে | ContractTest, dealers_test |  |
| F122 | ডিলার ও কোম্পানির প্যানেল | হয়েছে | হয়েছে | ContractTest, dealers_app_test, Web/dealers.test |  |
| F123 | খামারির অনুমতি | হয়েছে | হয়েছে | ContractTest, dealers_app_test, Web/dealers.test |  |
| F124 | মাঠকর্মীর পরিদর্শন | হয়েছে | হয়েছে | ContractTest, today_test, dealers_app_test |  |
| F125 | তোলার পরিকল্পনা | হয়েছে | হয়েছে | ContractTest, today_test, dealers_app_test |  |
| F126 | মালিকের পাতা | হয়েছে | হয়েছে | owner_test, books_app_test, Web/farm.test | টাকা কোথায় যাচ্ছে, বেশি আগে; পাঁচটি |
| F127 | যদি এমন হয় | হয়েছে | হয়েছে | calc-vectors, owner_test, books_app_test, Web/farm.test | ব্যাচ, ডিম ও দুধ; খাদ্য আর দর একসঙ্গে |
| F128 | তুলনা | হয়েছে | হয়েছে | owner_test, BooksTest, books_app_test | হ্যাচারি, খাদ্য, শেড, মৌসুম ও খামার |
| F129 | অন্যদের তুলনায় | শেষ | শেষ | `AveragesTest`, `answers_test`, `books_app_test`, `farm.test.mjs` | ডিফল্ট বন্ধ। অন্তত ২০টি খামার যোগ দিলে গড় দেখায়, হিসাব সপ্তাহে একবার |
| F130 | রিপোর্ট | হয়েছে | হয়েছে | ReportTest, today-vectors, books_app_test, Web/farm.test | নির্দিষ্ট দিনে আজকের কাজে আসে; নিজে থেকে ইমেইল যায় না |
| F131 | সরকারি কাগজ | [ও] | হয়েছে | ReportTest, StaffTest, Web/farm.test | কাগজের খাতা ফোনেও, PDF ওয়েবে |
| F132 | খামারের ক্যালেন্ডার | হয়েছে | হয়েছে | owner_test, BooksTest, books_app_test, Web/farm.test | গত বছরের একই ৩০ দিনসহ |
| F133 | নিজের তথ্যকে প্রশ্ন (ঐচ্ছিক, ডিফল্ট বন্ধ) | শেষ | শেষ | `answers_test`, `books_app_test`, `farm.test.mjs` | উত্তর নিয়ম ধরে, ফোন বা ব্রাউজারেই; কোনো তথ্য বাইরে যায় না। রোগ ও ওষুধের প্রশ্ন ডাক্তারের কাছে যায় |
| F134 | কর্মীর প্রবেশ | হয়েছে | হয়েছে | app_test |  |
| F135 | দায়িত্ব | হয়েছে | হয়েছে | owner_test, Web/farm.test | মালিকের পাতায় কার কাজ কতটা বাকি |
| F136 | হাজিরা, বেতন, অগ্রিম ও ব্যাচ বোনাস | হয়েছে | হয়েছে | StaffTest, forms_test, books_app_test, Web/farm.test | হাজিরা দিনে এক লাইন |
| F137 | কাজের ইতিহাস | হয়েছে | হয়েছে | EntriesTest, app_test, Web/farm.test | সার্ভার: প্রতিটি লেখা থাকে |
| F138 | কর্মীর সুরক্ষা | হয়েছে | হয়েছে | StaffTest, AdminTest, books_app_test, Web/farm.test | নিয়মের লেখা "কর্মীর সুরক্ষা" পাঠে, বিশেষজ্ঞ দেখে দিলে দেখা যায় |
| F139 | Excel ও পুরোনো খাতা | [ও] | হয়েছে | BringTest, sheet.test, plans.test, Web/farm.test | পশু, দুধ, ব্যাচের প্রতিদিন, খরচ, বিক্রি, মজুদ, নাম ও আগের বাকি। ডিম বিক্রি ও পুরোনো শেষ হওয়া ব্যাচ আনা যায় না |
| F140 | নিজের তথ্য নামানো | হয়েছে | হয়েছে | ReportTest, books_app_test, Web/farm.test | রিপোর্ট পাতায়: সব লেখা ও সব খাতা এক Excel-এ, আর সব রিপোর্ট এক PDF বা Excel-এ; মেয়াদ শেষেও। ছবি ফাইলে থাকে না, তালিকা থাকে |
| F141 | শেখার অংশ | হয়েছে | হয়েছে | AdminTest, lessons_test, books_app_test, Web/farm.test | ২১টি খসড়া `database/lessons/bn.php`-এ; geckox.net-এর Lists থেকে অনুমোদন করলে তবেই খামারি দেখেন |
| F142 | ডেমো খামার | হয়েছে | হয়েছে | SampleTest, books_app_test, Web/farm.test | লগইন ছাড়া `/demo` (শুধু দেখা), আর মালিকের নিজের নমুনা খামার "আমার সব খামার" থেকে; এক চাপে মোছা। `farm:sample` নিজে বানায় |
| F143 | সাহায্য | হয়েছে | হয়েছে | AdminTest, books_app_test, Web/farm.test | সাপোর্ট: WhatsApp, ২৪ ঘণ্টার অনুমতি, সংস্করণ; সাধারণ প্রশ্ন F141-এর তালিকা থেকে |
