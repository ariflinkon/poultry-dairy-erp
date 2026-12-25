// The pictures for the two stores, out of the real screens in docs/design/app: node tools/store.mjs
// Needs Playwright's Chromium. Run it after those screens are made again.
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { chromium } from 'playwright-core';

const at = (p) => new URL(`../${p}`, import.meta.url);
const inline = (p, mime) => `data:${mime};base64,${readFileSync(at(p)).toString('base64')}`;
const font = inline('clients/mobile/fonts/AnekBangla.ttf', 'font/ttf');
const icon = `data:image/svg+xml;base64,${readFileSync(at('public/icon.svg')).toString('base64')}`;

/** Screen, colour of the field, and what it says. No promise of profit, no price, no name of anybody else. */
const shots = [
  ['today', 'yolk', 'আজ কী করতে হবে, এক তালিকায়', 'Everything to do today, in one list'],
  ['batch', 'earth', 'ঝাঁক কেমন চলছে, এক রেখায়', 'How the flock is doing, in one line'],
  ['keep', 'yolk', 'আজ বেচব, না আরও রাখব?', 'Sell today, or keep them longer?'],
  ['eggs', 'earth', 'কত ডিম, কত খরচ, প্রতিদিন', 'Eggs and what they cost, every day'],
  ['animal', 'milk', 'গরম, বীজ ও প্রসব, ঠিক দিনে', 'Heat, breeding and calving, on the day'],
  ['health', 'milk', 'টিকা ও ওষুধ, মেয়াদের তালাসহ', 'Vaccines and medicines, with a lock on sales'],
  ['debts', 'earth', 'কে কত পাবে, কে কত দেবে', 'Who owes whom, and since when'],
  ['card', 'yolk', 'ব্যাচ শেষে সব ফল এক পাতায়', 'The whole batch on one page'],
];
const fields = {
  yolk: ['linear-gradient(165deg, #ffd96a 0%, #fdb515 58%, #ef9c00 100%)', '#231a08'],
  earth: ['linear-gradient(165deg, #3a3020 0%, #221b10 60%, #171208 100%)', '#fff6df'],
  milk: ['linear-gradient(165deg, #eaf3fb 0%, #bcd8ee 60%, #93bfe0 100%)', '#142634'],
};
const page = (w, h, body) => `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Anek;src:url(${font});font-weight:100 800}
*{margin:0;box-sizing:border-box}body{width:${w}px;height:${h}px;overflow:hidden;font-family:Anek;font-weight:750}
</style>${body}`;

const own = '/opt/pw-browsers/chromium';
const browser = await chromium.launch(existsSync(own) ? { executablePath: own } : { channel: 'chrome' });
const tab = await browser.newPage();
const save = async (w, h, body, path) => {
  await tab.setViewportSize({ width: w, height: h });
  await tab.setContent(page(w, h, body));
  await tab.evaluate(() => document.fonts.ready);
  mkdirSync(new URL('.', at(path)), { recursive: true });
  await tab.screenshot({ path: at(path).pathname, ...(path.endsWith('.jpg') ? { type: 'jpeg', quality: 88 } : {}) });
};

for (const [store, w, h] of [['play', 1080, 1920], ['apple', 1320, 2868]]) {
  for (const [i, [name, field, bn, en]] of shots.entries()) {
    for (const [lang, words] of [['bn', bn], ['en', en]]) {
      const [ground, ink] = fields[field], wide = Math.round(w * (store === 'play' ? 0.76 : 0.82));
      const screen = inline(`docs/design/app/${name}-tall${lang === 'en' ? '-en' : ''}.png`, 'image/png');
      await save(w, h, `<div style="width:100%;height:100%;background:${ground};color:${ink};display:flex;flex-direction:column;align-items:center">
        <h1 style="height:${Math.round(h * 0.19)}px;padding:0 ${w * 0.07}px;display:grid;place-items:center;text-align:center;font-size:${w * 0.074}px;line-height:1.25;text-wrap:balance">${words}</h1>
        <div style="width:${wide + w * 0.03}px;padding:${w * 0.015}px;border-radius:${w * 0.062}px;background:#14110b;box-shadow:0 ${w * 0.03}px ${w * 0.08}px #0006"><img src="${screen}" style="display:block;width:${wide}px;border-radius:${w * 0.048}px"></div>
      </div>`, `store/${store}/${lang}/${i + 1}-${name}.jpg`);
    }
  }
}
await save(512, 512, `<img src="${icon}" style="width:512px;height:512px">`, 'store/play/icon-512.png');
for (const [lang, name, words] of [['bn', 'খামার', 'পোল্ট্রি ও ডেইরির পুরো খাতা,<br>নেট না থাকলেও'], ['en', 'Farm', 'The whole book of poultry and dairy, also offline']]) {
  const screen = inline(`docs/design/app/today-tall${lang === 'en' ? '-en' : ''}.png`, 'image/png');
  await save(1024, 500, `<div style="width:100%;height:100%;background:${fields.yolk[0]};color:${fields.yolk[1]};position:relative;overflow:hidden">
    <div style="position:absolute;left:64px;top:92px;width:520px"><img src="${icon}" style="width:104px;border-radius:24px;display:block"><h1 style="font-size:84px;line-height:1.3">${name}</h1><p style="font-size:35px;line-height:1.35;font-weight:600">${words}</p></div>
    <div style="position:absolute;right:76px;top:52px;padding:8px;border-radius:36px;background:#14110b;box-shadow:0 20px 50px #0006;transform:rotate(4deg)"><img src="${screen}" style="display:block;width:290px;border-radius:29px"></div>
  </div>`, `store/play/${lang}/feature.jpg`);
}
await browser.close();
