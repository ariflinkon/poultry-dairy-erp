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
  const { batches, past: [{ id: past }] } = await state();
  const batch = batches.find((b) => b.name === 'ব্যাচ ৭').id;
  for (const [width, look, size] of [[1366, 'day', 'normal'], [1920, 'night', 'normal'], [1366, 'night', 'large'], [768, 'day', 'normal']]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(([l, s]) => localStorage.setItem('farm-choices', JSON.stringify({ lang: 'bn', look: l, size: s, narrow: false, feeds: {} })), [look, size]);
    for (const path of ['/', '/book', '/farm', `/batch/${batch}`, '/animals', `/keep/${batch}`, '/deaths', '/eggs', '/results', `/card/${past}`, '/plans', '/money', '/history', '/people', '/farms', '/settings', '/no-such-page']) {
      await go(path);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0, true, `${path} at ${width}, ${look}, ${size}`);
    }
  }
  await page.evaluate(() => localStorage.clear());
  await page.setViewportSize({ width: 1366, height: 768 });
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

test('F006 the key of the web is nowhere in the page', async () => {
  await go('/');
  const seen = await page.evaluate(() => document.documentElement.outerHTML + document.cookie + JSON.stringify(localStorage));
  assert.equal(seen.includes(key), false);
});
