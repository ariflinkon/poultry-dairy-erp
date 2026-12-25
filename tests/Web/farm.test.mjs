// The web app in a real browser against a real server and database.
// FARM_URL=http://127.0.0.1:8123 FARM_KEY=$(php artisan dev:farm --client=web) node --test tests/Web/*.mjs
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright-core';

const base = process.env.FARM_URL, key = process.env.FARM_KEY;
const own = '/opt/pw-browsers/chromium';
let browser, context, page;
const slips = [];

before(async () => {
  execFileSync('node', [new URL('../../tools/demo_farm.mjs', import.meta.url).pathname, base, key], { stdio: 'inherit' });
  browser = await chromium.launch(existsSync(own) ? { executablePath: own } : { channel: 'chrome' });
  context = await browser.newContext({ viewport: { width: 1366, height: 768 } });
  await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: new URL(base).origin });
  page = await context.newPage();
  page.on('pageerror', (e) => slips.push(e.message));
  // Also what the Content Security Policy stops is said here.
  page.on('console', (m) => m.type() === 'error' && !m.text().includes('ERR_') && slips.push(m.text()));
  await page.goto(`${base}/dev/enter?key=${key}`);
  await page.waitForSelector('.band h1');
});
after(async () => {
  await browser?.close();
  assert.deepEqual(slips, [], 'errors in the browser');
});

const go = async (path) => {
  await page.goto(base + path);
  await page.waitForSelector('.band h1, .empty h3');
};
const cell = (row, col) => page.locator('.grid tbody tr').nth(row).locator('td').nth(col);
const text = async (row, col) => {
  const c = cell(row, col);
  return (await c.locator('input').count()) ? c.locator('input').inputValue() : (await c.innerText()).trim();
};
const state = () => page.evaluate(async () => (await fetch('/api/v1/state')).json());
const batchId = async (name) => (await state()).batches.find((b) => b.name === name)?.id;
const press = (name) => page.getByRole('button', { name }).first().click();
const saved = () => page.waitForFunction(() => document.querySelector('.note')?.textContent?.includes('সেভ'));

test('every page opens at two widths, by day and night and with large letters, and nothing sticks out', async () => {
  const { batches, past: [{ id: past }], animals, parties } = await state();
  const batch = batches.find((b) => b.name === 'ব্যাচ ৭').id;
  const paths = ['/', '/owner', '/calendar', '/money/whatif', '/book', '/learn', '/farm', `/batch/${batch}`, '/animals', `/animal/${animals.find((a) => a.name === 'লালী').id}`, '/herd', '/milk', '/fattening', '/left', `/keep/${batch}`, '/deaths', '/eggs', '/results', `/card/${past}`, '/plans', '/money', '/health', '/health/medicines', '/health/illness', '/health/antibiotics', '/health/vet', '/safety', '/store', '/store/mix', '/store/order', '/debts', '/debts/loan', `/party/${parties[0].id}`, '/money/profit', '/money/ahead', '/money/balance', '/money/buyers', '/money/feeds', '/staff', '/staff/attend', '/staff/ill', '/papers', '/reports', '/others', '/bring', '/around', '/history', '/people', '/farms', '/settings', '/no-such-page'];
  // Each look has its own window, side by side.
  await Promise.all([[1366, 'day', 'normal'], [1920, 'night', 'normal'], [1366, 'night', 'large'], [768, 'day', 'normal']].map(async ([width, look, size]) => {
    const own = await browser.newContext({ viewport: { width, height: 900 } });
    const here = await own.newPage();
    here.on('pageerror', (e) => slips.push(e.message));
    here.on('console', (m) => m.type() === 'error' && !m.text().includes('ERR_') && slips.push(m.text()));
    await here.goto(`${base}/dev/enter?key=${key}`);
    await here.evaluate(([l, s]) => localStorage.setItem('farm-choices', JSON.stringify({ lang: 'bn', look: l, size: s, narrow: false, feeds: {} })), [look, size]);
    for (const path of paths) {
      await here.goto(base + path);
      await here.waitForSelector('.band h1, .empty h3');
      assert.equal(await here.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0, true, `${path} at ${width}, ${look}, ${size}`);
    }
    await own.close();
  }));
});

test('the side list is made small, also after opening the page again', async () => {
  await go('/');
  await page.click('.side-handle');
  assert.equal(await page.locator('.shell.narrow').count(), 1);
  const side = await page.locator('.side').boundingBox(), handle = await page.locator('.side-handle').boundingBox();
  assert.ok(Math.abs(handle.y + handle.height / 2 - (side.y + side.height / 2)) < 2, 'the handle is in the middle of the edge');
  await go('/money');
  assert.equal(await page.locator('.shell.narrow').count(), 1);
  await page.click('.side-handle');
});

test('F014 a day is written in the form, and without a network nothing that was typed is lost', async () => {
  await go('/');
  const line = page.locator('tr', { has: page.getByRole('link', { name: 'শেড ২' }) });
  await line.getByRole('button').click();
  await page.keyboard.type('৩');
  assert.equal(await page.getByLabel('মরেছে').inputValue(), '৩', 'the first field has the focus');
  await page.getByLabel(/^খাদ্য/).fill('2.5');
  await context.setOffline(true);
  await page.getByRole('button', { name: 'সেভ করুন' }).click();
  await page.waitForSelector('.form-foot .wrong');
  assert.equal(await page.getByLabel(/^খাদ্য/).inputValue(), '2.5');
  await context.setOffline(false);
  await page.locator('.form-foot button').click();
  await saved();
  assert.match(await line.innerText(), /২\.৫ বস্তা/);
});

test('F134 a block from a spreadsheet goes into the book, and only what changed is saved', async () => {
  await go('/book');
  // The two forgotten days of `শেড ২`, which stands after the laying shed, the sonali shed and `শেড ১`: five columns each.
  const rows = await page.locator('.grid tbody tr').count();
  const first = rows - 7, col = 15;
  assert.equal(await text(first, col), '');
  await cell(first, col).click();
  await page.evaluate(() => navigator.clipboard.writeText('২\t0\t1.6\r\n1\t০\t১.৭\r\n'));
  await page.keyboard.press('Control+v');
  assert.deepEqual([await text(first, col), await text(first + 1, col), await text(first + 1, col + 2)], ['২', '১', '১.৭']);
  assert.match(await page.locator('.save-bar').innerText(), /২ দিনের লেখা বদলেছে/);
  await page.locator('.save-bar .main').click();
  await saved();
  assert.equal(await page.locator('.save-bar').count(), 0);
  await go('/book');
  assert.equal(await text(first + 1, col + 2), '১.৭');
});

test('F137 a day that is written already changes only with a reason, and the history keeps both', async () => {
  const rows = await page.locator('.grid tbody tr').count(), day = rows - 3;
  await cell(day, 0).click();
  await page.keyboard.type('6');
  await page.keyboard.press('Enter');
  const save = page.locator('.save-bar .main');
  assert.equal(await save.isDisabled(), true);
  await page.locator('.save-bar input').fill('গোনায় ভুল');
  await save.click();
  await saved();
  await go('/book');
  assert.equal(await text(day, 0), '৬');
  await go('/history');
  await page.getByText('গোনায় ভুল').first().waitFor();
  await page.locator('input[type=date]').fill(new Date(Date.now() + 6 * 36e5 - 2 * 864e5).toISOString().slice(0, 10));
  await page.getByText('বাতিল করা হয়েছে').first().waitFor();
});

test('a number that cannot be read is never saved as something else', async () => {
  await go('/book');
  const rows = await page.locator('.grid tbody tr').count();
  await cell(rows - 2, 0).click();
  await page.keyboard.type('৩ক');
  await page.keyboard.press('Enter');
  assert.equal(await page.locator('.save-bar .main').isDisabled(), true);
  await page.keyboard.press('ArrowUp');
  await page.keyboard.press('Escape');
});

test('F025 the answer to sell or keep follows the price and the numbers under it', async () => {
  await go(`/keep/${await batchId('ব্যাচ ৭')}`);
  const words = page.locator('.keep-words');
  assert.match(await words.innerText(), /৭ দিন রাখলে/);
  await page.getByLabel('আজকের দর, ১ কেজি').fill('150');
  await page.getByLabel('দর প্রতিদিন কমবে').fill('10');
  assert.match(await words.innerText(), /আজ বেচা ভালো/);
  assert.equal(await page.locator('.keep-bars .down b').count(), 7, 'every day leaves less');
  await page.getByLabel('একটি দিনে খায়').fill('');
  assert.match(await words.innerText(), /ফাঁকা ঘর/, 'nothing is said when a number is missing');
});

test('F024 the signs of the dead are no more than the dead, and stand in the pattern', async () => {
  const id = await batchId('ব্যাচ ৭');
  await go(`/batch/${id}`);
  await press(/কী দেখে মরেছে/);
  await page.getByLabel('চাপা পড়েছে').fill('900');
  assert.equal(await page.locator('.form-foot button').isDisabled(), true);
  await page.getByLabel('চাপা পড়েছে').fill('2');
  await page.locator('.form-foot button').click();
  await saved();
  await go('/deaths');
  assert.match(await page.locator('.signs-table').innerText(), /চাপা পড়েছে/);
});

test('F026 and F027 birds are sold on credit to a new buyer, the batch is closed and its card stays', async () => {
  const id = await batchId('ব্যাচ ৭');
  const { left } = (await state()).batches.find((b) => b.id === id).figures;
  await go(`/batch/${id}`);
  await press('বিক্রি');
  await page.getByLabel('কয়টি').fill(String(left + 1));
  await page.getByLabel('মোট ওজন').fill('3400');
  await page.getByLabel('১ কেজির দাম').fill('200');
  const go_ = page.locator('.form-foot button');
  assert.equal(await go_.isDisabled(), true, 'not more birds than there are');
  await page.getByLabel('কয়টি').fill(String(left));
  await page.getByText('পুরো বাকি', { exact: true }).click();
  assert.equal(await go_.isDisabled(), true, 'a debt needs a name');
  await page.getByLabel('অথবা নতুন নাম').fill('নমুনা পাইকার');
  await go_.click();
  await saved();
  const after = await state();
  assert.equal(after.batches.find((b) => b.id === id).figures.left, 0);
  assert.equal(after.parties.find((p) => p.name === 'নমুনা পাইকার').owes_us_p, 3400 * 20000);
  await press('রিপোর্ট কার্ড দেখে শেষ করুন');
  await press('ব্যাচ বন্ধ করুন');
  await page.getByLabel('পরের ব্যাচে কী বদলাবেন?').fill('খাদ্যের পাত্র উঁচু করব');
  await page.locator('.form-foot button').click();
  await press('হ্যাঁ, বন্ধ করুন');
  await saved();
  await page.waitForFunction(() => document.querySelector('.next')?.textContent.includes('খাদ্যের পাত্র উঁচু করব'));
  await go('/results');
  assert.equal(await page.locator('.results tbody tr').count(), 8);
  await press('লাভ');
  assert.equal(await page.locator('.results th[aria-sort=descending]').innerText(), 'লাভ');
});

test('F031 and F037 eggs come into the store by trays and leave it by the oldest', async () => {
  await go('/eggs');
  const store = async () => (await state()).batches.find((b) => b.kind === 'layer').figures.egg_store;
  const before = await store();
  await press('ডিম তোলা লিখুন');
  await page.getByLabel('ভালো ডিম, ট্রে').fill('100');
  assert.equal(await page.locator('.form-foot button').isDisabled(), true, 'three eggs of each hen is a slip');
  await page.getByLabel('ভালো ডিম, ট্রে').fill('20');
  await page.getByLabel('ভালো ডিম, খোলা').fill('7');
  await page.locator('.form-foot button').click();
  await saved();
  assert.equal((await store()).good, before.good + 607);
  await press('বিক্রি বা ব্যবহার');
  await page.getByText('ট্রে', { exact: true }).first().click();
  await page.getByLabel(/^কত\s*ট্রে$/).fill('10');
  await page.getByLabel(/^এক ট্রের দাম/).fill('310');
  assert.match(await page.locator('.sum').innerText(), /৩,১০০/);
  await page.locator('.form-foot button').click();
  await page.waitForFunction(() => !document.querySelector('.form-foot'));
  assert.equal((await store()).good, before.good + 307);
});

test('F029 and F038 a plan counts back to the day of the chicks, and a hatch is counted', async () => {
  await go('/plans');
  await press('ব্যাচ পরিকল্পনা');
  await page.getByLabel('কয়টি').fill('800');
  const days = await page.getByLabel('কত দিনে বেচার মতো হয়').inputValue();
  assert.equal(days !== '', true, 'the days come from the own finished batches');
  await page.locator('.form-foot button').click();
  await saved();
  assert.equal((await state()).plans.length, 2);
  await press('পরীক্ষা');
  await page.getByLabel('অনুর্বর, ভেতর পরিষ্কার').fill('30');
  await page.locator('.form-foot button').click();
  await page.waitForFunction(() => document.body.textContent.includes('উর্বর ৯০.০%'));
});

const cow = async (name) => (await state()).animals.find((a) => a.name === name || a.tag === name);
const about = async (name, thing) => {
  await go(`/animal/${(await cow(name)).id}`);
  await press('এর কথা লিখুন');
  await page.locator('.drawer').getByRole('button', { name: thing, exact: true }).click();
};
const send = async () => {
  await page.locator('.form-foot button').click();
  await page.waitForFunction(() => !document.querySelector('.form-foot'));
};

test('27 on the web alone: from a cow that is added to the bill of her milk', async () => {
  await go('/animals');
  await press('পশু যোগ করুন');
  await page.getByLabel('নাম', { exact: true }).fill('নতুনী');
  await page.locator('.drawer').getByText('দুধে', { exact: true }).click();
  await page.getByLabel('শেষ প্রসব কবে').fill(new Date(Date.now() + 6 * 36e5 - 70 * 864e5).toISOString().slice(0, 10));
  await page.getByLabel('এ পর্যন্ত কতবার প্রসব').fill('২');
  await send();
  const before = await state();
  await go('/milk');
  await press('দুধ লিখুন');
  await page.locator('.drawer').getByText('বিকাল', { exact: true }).click();
  await page.getByLabel('নতুনী').fill('৬.৫');
  await send();
  assert.equal((await state()).tank_ml, before.tank_ml + 6500);
  await press('দুধ বিক্রি');
  await page.getByLabel('কত লিটার').fill('99999');
  await page.getByLabel('এক লিটারের দাম').fill('60');
  await page.getByText('পুরো বাকি', { exact: true }).click();
  await page.getByLabel('অথবা নতুন নাম').fill('নমুনা মিষ্টির দোকান');
  assert.equal(await page.locator('.form-foot button').isDisabled(), true, 'not more milk than there is in the can');
  await page.getByLabel('কত লিটার').fill('6.5');
  assert.match(await page.locator('.sum').innerText(), /৩৯০/);
  await send();
  const after = await state();
  assert.equal(after.tank_ml, before.tank_ml);
  assert.equal(after.parties.find((p) => p.name === 'নমুনা মিষ্টির দোকান').owes_us_p, 39000);
});

test('27 on the web alone: from chicks that come to the card of the closed batch', async () => {
  await go('/farm');
  await press('লিখুন');
  await page.locator('#write-menu').getByText('বাচ্চা তোলা', { exact: true }).click();
  await page.locator('.drawer').getByText('ব্রয়লার', { exact: true }).click();
  await page.locator('.drawer').getByText('নতুন শেড', { exact: true }).click();
  await page.getByLabel('শেডের নাম').fill('পরীক্ষার শেড');
  await page.getByLabel('কোন দিন তোলা').fill(new Date(Date.now() + 6 * 36e5 - 33 * 864e5).toISOString().slice(0, 10));
  await page.getByLabel('কেনা বাচ্চা').fill('১০০');
  await page.getByLabel('একটির দাম').fill('50');
  await page.getByLabel('ব্যাচের নাম').fill('পরীক্ষার ব্যাচ');
  await send();
  const id = await batchId('পরীক্ষার ব্যাচ');
  await go(`/batch/${id}`);
  await press('আজকের হিসাব');
  await page.getByLabel('মরেছে').fill('4');
  await send();
  await press('ওজন লিখুন');
  await page.locator('.drawer textarea').fill('1900 1950 1850');
  await send();
  await press('বিক্রি');
  await page.getByLabel('কয়টি').fill('96');
  await page.getByLabel('মোট ওজন').fill('182.4');
  await page.getByLabel('১ কেজির দাম').fill('165');
  await send();
  await press('রিপোর্ট কার্ড দেখে শেষ করুন');
  await press('ব্যাচ বন্ধ করুন');
  await page.locator('.form-foot button').click();
  await press('হ্যাঁ, বন্ধ করুন');
  await saved();
  const { figures } = (await state()).past.find((b) => b.id === id);
  assert.deepEqual([figures.sold, figures.dead, figures.income_p], [96, 4, 182400 * 165 / 10]);
});

test('F051 to F053 a heat, a service and a test turn the wheel of a cow', async () => {
  await about('ধলী', 'গরম হয়েছে');
  await page.getByText('অন্যে উঠলে দাঁড়িয়ে থাকে').click();
  await send();
  await about('ধলী', 'বীজ দেওয়া');
  await page.getByLabel('ষাঁড়ের নাম বা স্ট্র নম্বর').fill('নমুনা স্ট্র ৯');
  await page.getByLabel('খরচ').fill('700');
  await page.locator('.form-foot button').click();
  // She calved 34 days ago, so it asks before it writes; an answer is an answer.
  const sure = page.locator('dialog').getByRole('button', { name: /^হ্যাঁ/ });
  await Promise.race([sure.waitFor(), page.waitForFunction(() => !document.querySelector('.form-foot'))]);
  if (await sure.count()) await sure.click();
  await page.waitForFunction(() => !document.querySelector('.form-foot'));
  assert.equal((await state()).services.filter((x) => x.sire === 'নমুনা স্ট্র ৯').length, 1);
  assert.match(await page.locator('.nexts').innerText(), /ফিরে গরম হয় কি না দেখুন[\s\S]*গর্ভ পরীক্ষা/);
  await about('কাজলী', 'গর্ভ পরীক্ষা');
  await page.locator('.drawer').getByText('গাভিন', { exact: true }).click();
  await send();
  assert.match(await page.locator('.nexts').innerText(), /দুধ শুকানো[\s\S]*সম্ভাব্য প্রসব/);
});

test('F054 a calving gives a calf with her mother, and the turn begins again', async () => {
  await about('বুড়ি', 'প্রসব');
  await press('বাচ্চা হয়েছে, লিখুন');
  await page.locator('.young').getByLabel('কানের ট্যাগ').fill('G200');
  await page.locator('.drawer').getByText('নিজে নিজে', { exact: true }).click();
  await page.locator('.form-foot button').click();
  await page.waitForFunction(() => document.querySelector('.ring b')?.textContent === '০' || !document.querySelector('.form-foot'));
  const mother = await cow('বুড়ি'), calf = await cow('G200');
  assert.equal(calf.mother_id, mother.id);
  assert.equal(mother.state, 'milking');
});

test('F061 the tape gives the weight in both ways of measuring', async () => {
  await about('M1', 'ওজন');
  await page.getByLabel(/^ক: বুকের বেড়/).fill('60');
  await page.getByLabel(/^খ: শরীরের দৈর্ঘ্য/).fill('50');
  // Kept in whole centimetres, 152 by 127: 59.84 × 59.84 × 50 ÷ 300 pounds are 270.7 kg.
  assert.match(await page.locator('.drawer').innerText(), /২৭০\.৭৩ কেজি/);
  await page.keyboard.press('Escape');
});

test('F047 animals that are chosen together change their group together', async () => {
  await go('/animals');
  await page.getByLabel('টুনি বাছুন').check();
  await page.getByLabel('রাঙা বাছুন').check();
  assert.match(await page.locator('.chosen-bar').innerText(), /২টি বাছা/);
  assert.match(await page.locator('.chosen-bar a').getAttribute('href'), /papers\/tags\?ids=[0-9a-f-]{36},[0-9a-f-]{36}/);
  await press('দল বদলান');
  await page.locator('.drawer').getByText('বেশি দুধ', { exact: true }).click();
  if (await page.locator('.form-foot').count()) await send();
  assert.equal((await cow('টুনি')).group, 'high');
  assert.equal((await cow('রাঙা')).group, 'high');
});

test('F063 a card for a buyer opens without signing in, and is gone when it is taken back', async () => {
  await go(`/animal/${(await cow('M1')).id}`);
  await press('বিক্রির কার্ড');
  await page.getByLabel(/দাম/).first().fill('95000');
  await page.locator('.form-foot button').click();
  const where = (await page.getByLabel('এই লিংক ক্রেতাকে পাঠান').inputValue()).match(/\/s\/[\w-]+/)[0];
  const stranger = await browser.newContext();
  const seen = await stranger.newPage();
  await seen.goto(base + where);
  assert.match(await seen.locator('body').innerText(), /৯৫,০০০/);
  const shown = await seen.content();
  for (const secret of ['কোরবানি ২০২৭', '৭২,০০০', 'মালিক']) assert.equal(shown.includes(secret), false, `${secret} stays in the farm`);
  const { shares } = await state();
  assert.equal(shares.length, 1);
  await page.keyboard.press('Escape');
  await press('বিক্রির কার্ড');
  await press('এখনকার কার্ড বন্ধ করুন');
  await page.locator('dialog').getByRole('button', { name: /^হ্যাঁ|বন্ধ করুন/ }).last().click();
  await page.waitForFunction(() => document.querySelector('.note')?.textContent.includes('বন্ধ হয়েছে'));
  assert.equal((await seen.goto(base + where)).status(), 404);
  await stranger.close();
});

test('F077 and F078 a medicine without a known number of days holds the sale until somebody writes it', async () => {
  const id = await batchId('ব্যাচ ৩');
  await go('/health/medicines');
  await press('ওষুধ দেওয়া');
  await page.getByLabel('কাকে').selectOption(id);
  await page.getByLabel('ওষুধের নাম').fill('পরীক্ষার ওষুধ');
  await page.locator('.form-foot button').click();
  await saved();
  const held = page.locator('.holds, .panel').filter({ hasText: 'এখন বিক্রি বন্ধ' }).first();
  assert.match(await held.innerText(), /ব্যাচ ৩[\s\S]*পরীক্ষার ওষুধ/);
  // The server is the lock, not only the page.
  const answer = await page.evaluate(async (batch) => {
    const token = document.querySelector('meta[name=csrf]')?.content ?? '';
    const today = (await (await fetch('/api/v1/state')).json()).today;
    const r = await fetch('/api/v1/entries', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-CSRF-TOKEN': token },
      body: JSON.stringify({ entries: [{ uuid: crypto.randomUUID(), type: 'batch.sell', work_date: today, data: { batch_id: batch, birds: 1, weight_g: 900, price_p: 30000 } }] }) });
    return { status: r.status, body: await r.text() };
  }, id);
  assert.equal(answer.status, 200, answer.body);
  assert.equal(JSON.parse(answer.body).answers[0].status, 'refused', answer.body);
  assert.match(JSON.parse(answer.body).answers[0].message, /পরীক্ষার ওষুধ/);
});

test('F074 a vaccine that is due is written as given and leaves the list', async () => {
  const before = (await state()).vaccinations.filter((v) => v.state === 'due').length;
  await go('/health');
  await press('দেওয়া হয়েছে');
  await page.getByLabel('কে দিলেন').fill('নমুনা কর্মী');
  await page.locator('.form-foot button').click();
  await saved();
  const now = await state();
  assert.equal(now.vaccinations.filter((v) => v.state === 'due').length, before - 1);
  assert.ok(now.vaccinations.some((v) => v.state === 'done' && v.done_on === now.today));
});

test('F066 and F094 what the coming days need becomes an order with its lines filled in', async () => {
  await go('/store');
  await page.getByText('৩০ দিন', { exact: true }).first().click();
  await press('এগুলোর অর্ডার লিখুন');
  const lines = await page.locator('.form-line').count();
  assert.ok(lines >= 1);
  await page.locator('.form-foot button').click();
  await saved();
  await go('/store/order');
  assert.match(await page.locator('.books tbody').first().innerText(), /আজ/);
});

test('F106 money of a debt takes the debt down, and the book of the buyer shows it', async () => {
  const buyer = (await state()).parties.filter((p) => p.kind === 'buyer' && p.owes_us_p > 100000).sort((a, b) => b.owes_us_p - a.owes_us_p)[0];
  await go(`/party/${buyer.id}`);
  await press('টাকা পেলাম');
  await page.getByLabel(/কত টাকা/).fill('১,০০০');
  await page.locator('.form-foot button').click();
  await saved();
  assert.equal((await state()).parties.find((p) => p.id === buyer.id).owes_us_p, buyer.owes_us_p - 100000);
  assert.match(await page.locator('table').first().innerText(), /১,০০০/);
});

test('F085 the vet comes in by the link, sees no money, and is out when the link ends', async () => {
  await go('/health/vet');
  await page.getByLabel('ডাক্তারের নাম').fill('নমুনা ডাক্তার');
  await press('লিঙ্ক বানান');
  await page.waitForSelector('.made');
  const said = await page.locator('.made').evaluate((e) => [...e.querySelectorAll('textarea')].map((x) => x.value).join(' ') + e.textContent);
  const where = said.match(/\/d\/[\w-]{40}/)[0];
  const vet = await browser.newContext({ viewport: { width: 1366, height: 768 } });
  const seen = await vet.newPage();
  await seen.goto(base + where);
  await seen.locator('button').first().click();
  await seen.waitForSelector('.band h1');
  const got = await seen.evaluate(async () => (await fetch('/api/v1/state')).text());
  for (const secret of ['owes_us_p', 'we_owe_p', '"purses"', 'price_p']) assert.equal(got.includes(secret), false, `${secret} is not for the vet`);
  await press('বন্ধ করুন');
  await page.locator('dialog').getByRole('button', { name: 'বন্ধ করুন' }).last().click();
  await page.waitForFunction(() => document.body.innerText.includes('কোনো লিঙ্ক চালু নেই'));
  assert.equal(await seen.evaluate(async () => (await fetch('/api/v1/state', { headers: { Accept: 'application/json' } })).status), 401);
  await vet.close();
});

test('F110 and F114 profit opens to the lines under it', async () => {
  await go('/money/profit');
  await page.getByRole('button', { name: 'ভেতরে দেখুন' }).or(page.getByRole('link', { name: 'ভেতরে দেখুন' })).first().click();
  await page.waitForSelector('.inside');
  assert.match(await page.locator('.inside').innerText(), /আয়[\s\S]*খরচ[\s\S]*খাদ্য/);
});

test('F126 the owner sees the largest loss first', async () => {
  await go('/owner');
  const digits = (t) => +t.replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d)).replace(/[^\d]/g, '');
  const sums = (await page.locator('.watching li:not(:has(strong small)) strong').allInnerTexts()).map(digits);
  assert.ok(sums.length > 1);
  assert.deepEqual(sums, [...sums].sort((a, b) => b - a));
  await page.locator('.watching a').first().click();
  await page.waitForFunction(() => location.pathname !== '/owner');
});

test('F127 a dearer bag of feed and a lower price move the profit that is left', async () => {
  await go('/money/whatif');
  await page.getByText('ব্যাচ ৩', { exact: true }).click();
  assert.equal(await page.locator('table.whatif').count(), 0, 'no profit without a price');
  await page.getByLabel(/^১ কেজির দর(?! কমলে)/).fill('২০০');
  await page.waitForSelector('table.whatif');
  const head = () => page.locator('.band h1').innerText();
  await page.locator('table.whatif .cell').first().click();
  const now = await head();
  await page.locator('table.whatif .cell').last().click();
  assert.notEqual(await head(), now);
  assert.match(await page.locator('.band').innerText(), /কম/);
});

test('F136 a day is marked for everybody at once, and a wage takes the advance off', async () => {
  await go('/staff/attend');
  await press('হাজিরা');
  await page.getByText('না', { exact: true }).first().click();
  await page.getByText('এসেছেন', { exact: true }).last().click();
  await page.getByText('আধা দিন', { exact: true }).first().click();
  await page.locator('.form-foot button').click();
  await page.waitForSelector('.form-foot', { state: 'detached' });
  const s = await state(), hand = s.books.hand.find((h) => h.name === 'রহিম');
  const today = s.books.attend.find((r) => r.on === s.today);
  assert.deepEqual(Object.values(today.marks).sort(), [1, 2]);
  await go('/staff');
  await page.locator('tr', { hasText: 'রহিম' }).getByRole('button', { name: 'বেতন দিন' }).click();
  assert.match(await page.locator('form.form').innerText(), /হিসাবে হয়[\s\S]*অগ্রিম নেওয়া আছে ৳২,০০০[\s\S]*হাতে দেবেন/);
  await page.locator('.form-foot button').click();
  await page.waitForSelector('.form-foot', { state: 'detached' });
  const after = (await state()).books.hand.find((h) => h.id === hand.id);
  assert.deepEqual([hand.advance_p, after.advance_p, after.paid.at(-1).what], [200000, 0, 'wage']);
});

test('F138 whom to tell stands on the form of somebody who is ill', async () => {
  await go('/staff/ill');
  await press('অসুস্থ হলে কাকে জানাবে');
  await page.getByLabel('নাম').fill('ডা. করিম');
  await page.getByLabel('ফোন নম্বর').fill('01700000000');
  await page.locator('.form-foot button').click();
  await page.waitForSelector('.form-foot', { state: 'detached' });
  await press('কর্মী অসুস্থ');
  assert.match(await page.locator('form.form').innerText(), /আগে জানান: ডা\. করিম, 01700000000/);
});

test('F135 the owner sees who left what undone', async () => {
  await go('/owner');
  assert.match(await page.locator('.page').innerText(), /কার কাজ কতটা বাকি[\s\S]*রহিম/);
});

test('F130 F131 F140 a report comes as PDF and as Excel for the chosen days, and stands in the list of its day', async () => {
  await go('/reports');
  await page.getByText('শেষ ৭ দিন', { exact: true }).click();
  const link = (name) => page.getByRole('link', { name }).getAttribute('href').then((to) => page.request.get(new URL(to, base).href));
  for (const [name, type] of [['উৎপাদন, PDF', 'application/pdf'], ['অফিসের জন্য কাগজ, PDF', 'application/pdf'], ['টাকা, Excel', 'spreadsheetml']]) {
    const got = await link(name);
    assert.equal(got.status(), 200, name);
    assert.match(got.headers()['content-type'], new RegExp(type));
    assert.ok((await got.body()).length > 2000, name);
  }
  // F140: everything of the farm, in one file.
  const all = await link('সব তথ্য নামান');
  assert.equal(all.status(), 200);
  assert.match(all.headers()['content-disposition'], /farm-\d{4}-\d\d-\d\d\.xlsx/);
  assert.ok((await all.body()).length > 10000);
  await page.getByText('প্রতি মাসে', { exact: true }).click();
  await page.waitForFunction(() => [...document.querySelectorAll('.pick button, .pick label')].some((x) => x.textContent === '১৫'));
  await go('/');
  await page.getByRole('link', { name: 'মাসের রিপোর্ট নিন' }).click();
  await page.waitForURL(/\/reports\/\d{4}-\d\d-01_/);
  assert.match(await page.locator('.band').innerText(), /১ [^–]+ – [২৩]/);
});

test('F142 anybody looks around in the sample farm, and an owner tries things out in one of their own', { timeout: 300_000 }, async () => {
  execFileSync('php', ['artisan', 'farm:sample', '--missing'], { stdio: 'ignore' });
  const visitor = await browser.newContext();
  const seen = await visitor.newPage();
  await seen.goto(`${base}/demo`);
  await seen.getByText('ঘুরে দেখুন, এখানে কিছু সেভ হয় না।').waitFor();
  const answer = await seen.evaluate(async () => (await fetch('/api/v1/entries', { method: 'POST', headers: { Accept: 'application/json' } })).status);
  assert.ok(answer >= 400);
  await visitor.close();

  await go('/farms');
  await press('নমুনা খামার খুলুন');
  await page.getByText('নিজের খামারে কিছু বদলাবে না।').waitFor();
  await press('নমুনা মুছুন');
  await page.locator('dialog').getByRole('button', { name: 'মুছে ফেলুন' }).click();
  await page.locator('.sample').waitFor({ state: 'detached' });
  await go('/farms');
  await page.getByRole('button', { name: 'নমুনা খামার খুলুন' }).waitFor();
});

test('F138 F141 F143 a lesson stands beside its form, on its own page and with the help', async () => {
  await go('/learn');
  const rules = page.locator('.taught', { hasText: 'কর্মীর সুরক্ষা' });
  await rules.locator('summary').click();
  await rules.getByText('জ্বর, কাশি, শ্বাসকষ্ট').waitFor();
  await go('/store');
  await page.getByRole('button', { name: 'কেনা', exact: true }).first().click();
  await page.locator('dialog .taught', { hasText: 'খাদ্য কেনা ও রাখা' }).waitFor();
  await page.keyboard.press('Escape');
  await go('/settings');
  await page.locator('.taught', { hasText: 'ভুল লিখে ফেললে কী করব?' }).locator('summary').click();
  await page.getByText('তারপর ঠিকটা নতুন করে লিখুন।').waitFor();
});

test('F129 F133 others are seen only after joining, and a question is answered from the own numbers', async () => {
  await go('/others');
  await page.getByText('যোগ দিলে দেখা যাবে').waitFor();
  await page.getByText('হ্যাঁ, যোগ দিন').click();
  await page.getByText('এখনও যথেষ্ট খামার নেই').waitFor();
  // The page of questions is not there until it is turned on.
  await go('/ask');
  assert.equal(await page.getByLabel('প্রশ্ন').count(), 0);
  await go('/settings');
  await page.locator('fieldset.pick', { hasText: 'নিজের তথ্যকে প্রশ্ন করার পাতা' }).last().getByText('চালু', { exact: true }).click();
  await page.locator('.side').getByText('নিজের তথ্যকে প্রশ্ন').click();
  await page.getByLabel('প্রশ্ন').fill('গত ব্যাচে লাভ কম কেন?');
  await press('উত্তর দেখুন');
  assert.match(await page.locator('.page').innerText(), /ব্যাচ[^\n]*: (লাভ|লোকসান) ৳[\s\S]*যে সংখ্যা থেকে[\s\S]*মৃত্যুহার/);
  await page.getByLabel('প্রশ্ন').fill('কোন ওষুধ দেব?');
  await press('উত্তর দেখুন');
  assert.match(await page.locator('.page').innerText(), /এটি ডাক্তারকে জিজ্ঞেস করুন/);
});

test('F139 an old book of expenses comes in, its bad lines stay out, and one press takes it all back', async () => {
  const cost = async () => (await page.evaluate(async () => (await fetch('/api/v1/books/profit?by=farm')).json())).rows[0]?.cost.power ?? 0;
  const purse = async () => (await state()).purses.cash;
  const [was, cash] = [await cost(), await purse()];
  await go('/bring');
  await page.getByText('খরচ', { exact: true }).last().click();
  const day = (await state()).today.split('-').reverse().join('/');
  await page.locator('input[type=file]').setInputFiles({ name: 'khata.csv', mimeType: 'text/csv', buffer: Buffer.from(`তারিখ,খাত,মোট টাকা,বিবরণ\n${day},কারেন্ট বিল,"১,২৫০",পুরোনো\n${day},বিদ্যুৎ,৭৫০,\n৩২/১/২৬,বিদ্যুৎ,১০০,\n`) });
  await page.getByText('২টি লাইন আনা যাবে').waitFor();
  await page.getByText('তারিখ বোঝা যায়নি').waitFor();
  await press('২টি লাইন আনুন');
  await page.getByText('২টি লাইন আনা হয়েছে').waitFor();
  await press('ঠিক আছে');
  assert.deepEqual([await cost() - was, await purse()], [200000, cash]);
  await press('সব ফেরান');
  await page.getByRole('dialog').getByRole('button', { name: 'ফেরান' }).click();
  await page.getByText('ফেরানো হয়েছে').first().waitFor();
  assert.equal(await cost(), was);
});

test('F132 the calendar has the feasts, the seasons and the same time a year ago', async () => {
  await go('/calendar');
  await page.getByText('এক বছর', { exact: true }).click();
  assert.match(await page.locator('.page').innerText(), /ঈদুল ফিতর[\s\S]*গরম শুরু[\s\S]*গত বছর এই সময়/);
});

test('F092 a device gets its key once, and what it sends stands in the book of the air', async () => {
  await go('/safety/air');
  await press('যন্ত্র যোগ করুন');
  await page.getByLabel('যন্ত্রের নাম').fill('শেডের থার্মোমিটার');
  await page.getByText('শেড ২', { exact: true }).last().click();
  await page.getByLabel(/^এর বেশি হলে/).fill('33');
  await page.locator('.form-foot button').click();
  await page.waitForSelector('.made');
  const secret = (await page.locator('.made').innerText()).match(/Bearer (\w{40})/)[1];
  await page.keyboard.press('Escape');
  const sent = await fetch(`${base}/api/v1/sensor`, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json', Authorization: `Bearer ${secret}` }, body: '{"temp_c": 34.5}' });
  assert.equal(sent.status, 200);
  await go('/safety/air');
  assert.match(await page.locator('.page').innerText(), /শেডের থার্মোমিটার[\s\S]*৩৪\.৫°C/);
  assert.equal((await page.content()).includes(secret), false, 'the key is told once');
  await go('/');
  assert.match(await page.locator('.page').innerText(), /এখন গরম ৩৪\.৫°C/);
});

test('T29 no trace of an automatic message while no such channel is on, and the server refuses the call too', async () => {
  const p = (await state()).parties.find((x) => x.owes_us_p > 0);
  await go(`/party/${p.id}`);
  assert.doesNotMatch(await page.locator('.page').innerText(), /SMS|নিজে পাঠাক/);
  assert.deepEqual(Object.keys((await state()).channels), ['share']);
  // Beside the page and with its cookie, because a browser writes every refused call into its console.
  const answer = await page.request.post(`${base}/api/v1/messages`, { headers: { Accept: 'application/json', 'X-CSRF-TOKEN': await page.locator('meta[name=csrf]').getAttribute('content') }, data: { id: crypto.randomUUID(), channel: 'sms', party_id: p.id } });
  assert.equal(answer.status(), 404);
  assert.equal((await answer.json()).error.code, 'not_found');
});

test('F143 the owner lets the support look for a day, and ends it', async () => {
  await go('/settings');
  await press('সাপোর্টকে ২৪ ঘণ্টা দেখতে দিন');
  await page.getByRole('button', { name: 'সাপোর্টের দেখা এখনই বন্ধ করুন' }).waitFor();
  assert.ok((await state()).support_until > Date.now() / 1000 + 80000);
  await press('সাপোর্টের দেখা এখনই বন্ধ করুন');
  await page.getByRole('button', { name: 'সাপোর্টকে ২৪ ঘণ্টা দেখতে দিন' }).waitFor();
  assert.equal((await state()).support_until, null);
});

test('F006 the key of the web is nowhere in the page', async () => {
  await go('/');
  const seen = await page.evaluate(() => document.documentElement.outerHTML + document.cookie + JSON.stringify(localStorage));
  assert.equal(seen.includes(key), false);
});
