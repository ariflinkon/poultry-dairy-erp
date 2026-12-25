// One page with pictures for the farmer, the worker and the vet, out of the real screens: node tools/guides.mjs
// Phone screens stand in docs/design/app, those of the web in docs/guide/pictures. Needs Playwright's Chromium.
import { existsSync, readFileSync } from 'node:fs';
import { chromium } from 'playwright-core';

const at = (p) => new URL(`../${p}`, import.meta.url);
const inline = (p, mime) => `data:${mime};base64,${readFileSync(at(p)).toString('base64')}`;
const font = inline('clients/mobile/fonts/AnekBangla.ttf', 'font/ttf');
const app = (n) => `docs/design/app/${n}-tall.png`, web = (n) => `docs/guide/pictures/${n}.png`;

const guides = {
  farmer: {
    title: 'খামারির এক পাতা', under: 'প্রতিদিন কয়েক মিনিট। ফোনের অ্যাপে নেট না থাকলেও লিখুন, নেট এলে নিজে চলে যাবে।', field: ['#ffd96a', '#f6a700', '#231a08'],
    steps: [
      [app('today'), 'আজ কী বাকি', '“আজ” পাতায় দিনের সব কাজ সময় ধরে থাকে। যেটি করবেন তাতে চাপুন, লিখুন, নিজে সরে যাবে।'],
      [app('day'), 'দিনের হিসাব', 'মরেছে, খাদ্য, পানি: সংখ্যা চেপে “পরেরটি”। গতকালের মতো হলে এক চাপেই হয়।'],
      [app('batch'), 'ব্যাচ কেমন চলছে', 'ওজন, খাদ্যের হার, আর কেজিতে কত টাকার নিচে বেচলে লোকসান, সব এক পাতায়।'],
      [app('sell'), 'বিক্রি', 'কয়টি, কত কেজি, কত দর। ওষুধের মেয়াদ শেষ না হলে অ্যাপ আগে সাবধান করবে।'],
      [app('debts'), 'দেনা-পাওনা', 'কে কত পাবে, কে কত দেবে। টাকা দিলে বা পেলে নিচের বোতামে লিখুন।'],
      [app('people'), 'কর্মী যোগ', '“আরও”, তারপর “কর্মী ও ফোন”। কর্মী টাকার হিসাব দেখেন না। ফোন হারালে এখান থেকেই বাদ দিন।'],
    ],
    foot: 'অ্যাপ রোগ ধরে না, ওষুধও বলে না। পশুপাখি অসুস্থ হলে ডাক্তার ডাকুন।',
  },
  worker: {
    title: 'কর্মীর এক পাতা', under: 'প্রথম দিন: অ্যাপে “কর্মীর ফোন যুক্ত করুন” চেপে মালিকের ফোনের QR স্ক্যান করুন। এরপর শুধু PIN।', field: ['#3a3020', '#171208', '#fff6df'],
    steps: [
      [app('today'), 'কাজের তালিকা', 'সকালে “আজ” খুলুন। যে কাজ বাকি তাতে চাপুন।'],
      [app('day'), 'শেডের হিসাব', 'মরা গুনে সংখ্যা চাপুন, তারপর “পরেরটি”। খাদ্য ও পানিও এভাবেই।'],
      [app('collect'), 'ডিম তোলা', 'ভালো ডিম ট্রে ধরে, ফাটা আর ছোট আলাদা। যা নেই তা ফাঁকা থাকুক।'],
      [app('milk'), 'দুধ দোহানো', 'সকাল না বিকাল দেখে নিন। এক গাভী লিখে “পরের গাভী”।'],
      [app('weigh'), 'ওজন', 'কয়েকটি মুরগি এদিক-ওদিক থেকে ধরে ওজন দিন, শুধু বড়গুলো নয়।'],
      [app('sick'), 'অসুস্থ মনে হলে', 'কী দেখেছেন চেপে জানান, ছবি দিন। নেট থাকলে মালিক সঙ্গে সঙ্গে দেখবেন।'],
    ],
    foot: 'ভুল লিখলে ভয় নেই: আবার খুলে ঠিক করুন। PIN কাউকে দেবেন না। ৫ বার ভুল PIN দিলে ১৫ মিনিট বন্ধ থাকে।',
  },
  vet: {
    title: 'ডাক্তারের এক পাতা', under: 'অ্যাপ নামাতে হয় না, account লাগে না। খামারির পাঠানো লিঙ্ক খুললেই হয়, ফোন বা কম্পিউটারে।', field: ['#eaf3fb', '#93bfe0', '#142634'],
    steps: [
      [web('vet-door'), 'লিঙ্ক খুলুন', '“প্রবেশ করুন” চাপুন। কত দিন চলবে তা নিচে লেখা থাকে।'],
      [web('vet-today'), 'খামারের অবস্থা', 'আজ কত মরেছে, কত খাদ্য ও দুধ, শেড ধরে। টাকার কোনো হিসাব দেখা যায় না।'],
      [web('vet-animals'), 'পশু খুঁজুন', 'নাম বা কানের ট্যাগ লিখে, অথবা অবস্থা ধরে বাছুন।'],
      [web('vet-animal'), 'পশুর ইতিহাস', 'দুধ, প্রসব, বীজ, চিকিৎসা ও টিকা এক পাতায়। “পশুর ফাইল” PDF হয়।'],
      [web('vet-health'), 'টিকা ও ওষুধ', 'কোনটি কবে দেওয়া হয়েছে, কোনটি বাকি, আর কোন অ্যান্টিবায়োটিক কতবার।'],
      [web('vet-advice'), 'পরামর্শ লিখুন', 'কী করতে হবে লিখে সেভ করুন। ওষুধ দিলে মাংস, দুধ ও ডিম কত দিন বন্ধ তা সূত্রসহ লিখুন।'],
    ],
    foot: 'মেয়াদ না লিখলে অ্যাপ বিক্রি বন্ধ রাখে, শূন্য ধরে না। খামারি যেকোনো সময় লিঙ্ক বন্ধ করতে পারেন।',
  },
};

const own = '/opt/pw-browsers/chromium';
const browser = await chromium.launch(existsSync(own) ? { executablePath: own } : { channel: 'chrome' });
const tab = await browser.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });
for (const [name, g] of Object.entries(guides)) {
  const [light, deep, ink] = g.field;
  await tab.setContent(`<!doctype html><html lang="bn"><meta charset="utf-8"><title>${g.title}</title><style>
@font-face{font-family:Anek;src:url(${font});font-weight:100 800}
@page{size:A4;margin:0}*{margin:0;box-sizing:border-box}
body{width:794px;height:1122px;overflow:hidden;font:500 16px/1.4 Anek;color:#221b10;background:#fff;display:flex;flex-direction:column;-webkit-print-color-adjust:exact}
header{padding:26px 40px 22px;background:linear-gradient(150deg,${light},${deep});color:${ink}}
h1{font-size:34px;font-weight:780;line-height:1.2}header p{font-size:16.5px;font-weight:560}
ol{flex:1;list-style:none;padding:20px 40px 0;display:grid;grid-template-columns:repeat(3,1fr);gap:16px 22px;grid-template-rows:1fr 1fr}
li{display:flex;flex-direction:column;min-height:0}
.pic{height:318px;border:5px solid #1b160d;border-bottom:0;border-radius:20px 20px 0 0;overflow:hidden;background:#f1f3f0}
.pic img{width:100%;display:block}
h2{border-top:3px solid #1b160d;padding-top:7px;font-size:19px;font-weight:740;display:flex;gap:8px;align-items:center}
h2 b{width:25px;height:25px;border-radius:50%;background:#fdb515;color:#231a08;display:grid;place-items:center;font-size:15px}
footer{margin:0 40px 24px;padding:11px 16px;border-radius:12px;background:#fdf1cf;font-size:15.5px;font-weight:620}
</style><header><h1>${g.title}</h1><p>${g.under}</p></header>
<ol>${g.steps.map(([p, h, t], i) => `<li><div class="pic"><img src="${inline(p, 'image/png')}" alt=""></div><h2><b>${'১২৩৪৫৬'[i]}</b>${h}</h2><p>${t}</p></li>`).join('')}</ol><footer>${g.foot}</footer>`);
  await tab.evaluate(() => document.fonts.ready);
  // Nothing may fall off the page or under the last line.
  const cut = await tab.evaluate(() => { const foot = document.querySelector('footer').getBoundingClientRect(); return foot.bottom > innerHeight || [...document.querySelectorAll('li')].some((x) => x.lastElementChild.getBoundingClientRect().bottom > foot.top - 4); });
  if (cut) throw new Error(`${name} does not fit on one page`);
  await tab.pdf({ path: at(`docs/guide/${name}.pdf`).pathname, preferCSSPageSize: true, printBackground: true });
  await tab.screenshot({ path: at(`docs/guide/${name}.jpg`).pathname, type: 'jpeg', quality: 86 });
}
await browser.close();
