// F120 to F125 in a real browser: a contract with a company, and a farmer and a dealer beside each other.
// FARM_URL=http://127.0.0.1:8123 FARM_KEY=$(php artisan dev:farm --client=web) DESK_KEY=$(php artisan dev:farm --client=web --desk) node --test tests/Web/dealers.test.mjs
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { existsSync } from 'node:fs';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright-core';

const base = process.env.FARM_URL, own = '/opt/pw-browsers/chromium', slips = [];
const today = new Date(Date.now() + 6 * 3600e3).toISOString().slice(0, 10), day = (n) => new Date(Date.parse(today) + n * 864e5).toISOString().slice(0, 10);
const [batch, company, feed, shed] = [randomUUID(), randomUUID(), randomUUID(), randomUUID()];
let browser, farmer, dealer;

const enter = async (key) => {
  const context = await browser.newContext({ viewport: { width: 1366, height: 900 } });
  const page = await context.newPage();
  page.on('pageerror', (e) => slips.push(e.message));
  page.on('console', (m) => m.type() === 'error' && !m.text().includes('ERR_') && slips.push(m.text()));
  await page.goto(`${base}/dev/enter?key=${key}`);
  await page.waitForSelector('.band h1');
  return page;
};
const go = async (page, path) => {
  await page.goto(base + path);
  await page.waitForSelector('.band h1, .empty h3');
};
const state = (page) => page.evaluate(async () => (await fetch('/api/v1/state')).json());
const save = async (page) => {
  await page.locator('.form-foot button').click();
  await page.waitForSelector('dialog', { state: 'detached' });
};

before(async () => {
  const rows = [
    ['farm.save', { name: 'রহিম পোল্ট্রি', mode: 'full' }, -30],
    ['party.save', { id: company, kind: 'company', name: 'সবুজ কোম্পানি' }, -30],
    ['item.save', { id: feed, kind: 'feed', name: 'নিজের খাদ্য', pack: 50000 }, -30],
    ['stock.buy', { item_id: feed, qty: 100000, cost_p: 700000 }, -30],
    ['unit.save', { id: shed, name: 'শেড ১', type: 'shed' }, -30],
    ['batch.place', { id: batch, unit_id: shed, name: 'ব্যাচ ১', kind: 'broiler', bought: 1000 }, -30],
    ['batch.daily', { batch_id: batch, dead: 20, culled: 0, feed: [{ item_id: feed, g: 60000 }] }, -1],
    ['batch.weigh', { batch_id: batch, avg_g: 1500 }, -1],
  ];
  browser = await chromium.launch(existsSync(own) ? { executablePath: own } : { channel: 'chrome' });
  [farmer, dealer] = [await enter(process.env.FARM_KEY), await enter(process.env.DESK_KEY)];
  const got = await farmer.evaluate(async (entries) => (await fetch('/api/v1/entries', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ entries }) })).json(), rows.map(([type, data, n]) => ({ uuid: randomUUID(), type, data, work_date: day(n) })));
  assert.deepEqual(got.answers?.map((a) => a.status + (a.message ?? '')), rows.map(() => 'done'), JSON.stringify(got));
});
after(async () => {
  await browser?.close();
  assert.deepEqual(slips, [], 'errors in the browser');
});

test('F120 F121 a contract is written, its birds go to the company without a price, and its account stands beside ours', async () => {
  await go(farmer, '/debts/contract');
  await farmer.getByRole('button', { name: 'প্রথমটি লিখুন' }).click();
  await farmer.locator('dialog select').first().selectOption({ label: 'ব্যাচ ১' });
  await farmer.locator('dialog .wide select').first().selectOption({ label: 'সবুজ কোম্পানি' });
  await farmer.getByLabel(/^প্রতি কেজিতে পালন ফি/).fill('16.5');
  await save(farmer);
  await go(farmer, `/batch/${batch}`);
  await farmer.getByRole('button', { name: 'বিক্রি', exact: true }).click();
  assert.equal(await farmer.getByLabel(/^১ কেজির দাম/).count(), 0);
  await farmer.getByLabel(/^কয়টি/).fill('980');
  await farmer.getByLabel(/^মোট ওজন/).fill('1500');
  await save(farmer);
  await go(farmer, '/debts/contract');
  await farmer.getByRole('button', { name: 'কোম্পানির হিসাব মেলান' }).click();
  await farmer.getByLabel(/^মোট ওজন/).fill('1480');
  await save(farmer);
  const [kept] = (await state(farmer)).books.contract;
  assert.deepEqual([kept.open, kept.ours.weight_g, kept.settled.weight_g], [false, 1500000, 1480000]);
  await farmer.locator('.books .text-button').first().click();
  assert.match(await farmer.locator('dialog').innerText(), /আপনার হিসাব ও কোম্পানির হিসাব[\s\S]*২০ কেজি কম/);
  await farmer.keyboard.press('Escape');
});

test('T25 F122 F123 the dealer opens the link, sees only what is allowed, writes a visit, and sees nothing after the end', async () => {
  await go(farmer, '/debts/look');
  await farmer.getByRole('button', { name: 'একজনকে দেখতে দিন' }).first().click();
  await farmer.locator('dialog select').first().selectOption({ label: 'সবুজ কোম্পানি' });
  await farmer.getByRole('button', { name: 'লিঙ্ক বানান' }).click();
  const link = (await farmer.locator('.made').innerText()).match(/https?:\S+\/join\/\w{40}/)[0];
  await farmer.keyboard.press('Escape');

  await go(dealer, `/join/${link.split('/').at(-1)}`);
  await dealer.getByRole('button', { name: 'খামার যোগ করুন' }).click();
  await dealer.locator('.form-foot button').click();
  await dealer.waitForURL(/\/client\//);
  assert.match(await dealer.locator('.page').innerText(), /রহিম পোল্ট্রি[\s\S]*খাদ্য/);
  const [seen] = (await state(dealer)).clients;
  assert.deepEqual(Object.keys(seen).filter((k) => /_p$/.test(k)), []);

  await go(dealer, '/clients');
  await dealer.getByRole('button', { name: 'পরিদর্শন', exact: true }).click();
  await dealer.locator('dialog select').first().selectOption({ index: 1 });
  await dealer.getByLabel(/^খামারিকে কী বললেন/).fill('লিটার উল্টে দিন');
  await save(dealer);
  await go(farmer, '/debts/look');
  assert.match(await farmer.locator('.page').innerText(), /লিটার উল্টে দিন/);

  for (const [width, size] of [[1366, 'normal'], [1920, 'normal'], [1366, 'large']]) {
    await dealer.setViewportSize({ width, height: 900 });
    await dealer.evaluate((s) => localStorage.setItem('farm-choices', JSON.stringify({ lang: 'bn', look: 'day', size: s, narrow: false, feeds: {} })), size);
    for (const path of ['/', '/clients', `/client/${seen.id}`, '/visits', '/visits/lift', '/debts', '/money', '/people', '/farms', '/settings', '/history']) {
      await go(dealer, path);
      assert.ok(await dealer.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${path} at ${width}, ${size}`);
    }
  }

  await farmer.getByRole('button', { name: 'বন্ধ করুন' }).first().click();
  await farmer.locator('dialog').getByRole('button', { name: 'বন্ধ করুন' }).last().click();
  await farmer.getByText('এখন কেউ দেখতে পারেন না').waitFor();
  await go(dealer, '/clients');
  assert.match(await dealer.locator('.page').innerText(), /এখনও কোনো খামার যোগ হয়নি/);
  assert.deepEqual((await state(dealer)).clients, []);
});
