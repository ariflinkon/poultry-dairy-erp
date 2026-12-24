// Fills an empty farm of a developer computer with a year of invented work, for looking at pages and for tests in a browser.
// Run with: node tools/demo_farm.mjs http://127.0.0.1:8123 "$(php artisan dev:farm --client=web)"
import { randomUUID } from 'node:crypto';

const [base, key] = process.argv.slice(2);
const today = new Date(Date.now() + 6 * 3600e3).toISOString().slice(0, 10);
const day = (n) => new Date(Date.parse(today) - n * 864e5).toISOString().slice(0, 10);
let seed = 7;
const luck = (n) => (seed = (seed * 48271) % 2147483647) % n;

const waiting = [];
const write = (ago, type, data) => waiting.push({ uuid: randomUUID(), type, work_date: day(ago), data });
const [starter, grower, bran] = [randomUUID(), randomUUID(), randomUUID()];
const sheds = [
  { id: randomUUID(), batch: randomUUID(), name: 'শেড ১', kind: 'broiler', birds: 2000, age: 27, daily: 62, place: { x: 40, y: 40, w: 440, h: 240 } },
  { id: randomUUID(), batch: randomUUID(), name: 'শেড ২', kind: 'broiler', birds: 1500, age: 15, daily: 47, place: { x: 520, y: 40, w: 440, h: 240 } },
  { id: randomUUID(), batch: randomUUID(), name: 'সোনালী শেড', kind: 'sonali', birds: 1200, age: 38, daily: 17, place: { x: 40, y: 340, w: 440, h: 200 } },
];
const [empty, barn, dealer] = [randomUUID(), randomUUID(), randomUUID()];

write(40, 'farm.save', { name: 'সবুজ বাংলা খামার', kinds: ['broiler', 'sonali', 'layer', 'dairy'], mode: 'full' });
write(40, 'purse.move', { from: 'owner', to: 'cash', amount_p: 60000000 });
write(40, 'purse.move', { from: 'owner', to: 'bank', amount_p: 25000000 });
for (const [id, name] of [[starter, 'ব্রয়লার স্টার্টার'], [grower, 'ব্রয়লার গ্রোয়ার'], [bran, 'গরুর দানাদার']]) write(40, 'item.save', { id, kind: 'feed', name, pack: 50000 });
write(40, 'party.save', { id: dealer, kind: 'dealer', name: 'মেসার্স নমুনা ফিড' });
write(39, 'stock.buy', { item_id: starter, qty: 3000000, cost_p: 20400000, paid_p: 12000000, party_id: dealer });
write(20, 'stock.buy', { item_id: grower, qty: 6500000, cost_p: 42900000, paid_p: 9000000, party_id: dealer });
for (const s of sheds) {
  write(40, 'unit.save', { id: s.id, name: s.name, type: 'shed', floor: 'floor', capacity: s.birds + 200, place: s.place });
  write(s.age, 'batch.place', { id: s.batch, unit_id: s.id, name: `ব্যাচ ${['৭', '৮', '৩'][sheds.indexOf(s)]}`, kind: s.kind, bought: s.birds, free: 20, chick_g: 42, price_p: 5200, paid_p: s.birds * 5200 });
  for (let ago = s.age; ago >= 0; ago--) {
    const age = s.age - ago;
    // Two forgotten days, and today only one shed is written.
    if ((s === sheds[1] && (ago === 6 || ago === 5)) || (ago === 0 && s !== sheds[0])) continue;
    const eats = Math.round((s.birds * (14 + age * s.daily / 10)) / 500) * 500;
    write(ago, 'batch.daily', { batch_id: s.batch, dead: luck(5), culled: luck(9) ? 0 : 1, feed: [{ item_id: age < 12 ? starter : grower, g: eats }], water_ml: eats * 2, temp_c10: 340 - Math.min(age, 14) * 5 + luck(12) });
    if (age && age % 7 === 0) {
      const grams = Math.round(42 + (s.kind === 'broiler' ? 10 * age + 2.05 * age * age : 6 * age + 0.28 * age * age));
      write(ago, 'batch.weigh', { batch_id: s.batch, weights: Array.from({ length: 20 }, () => grams - 40 + luck(80)).map((g) => Math.max(20, g)) });
    }
  }
  write(3, 'expense.add', { kind: 'litter', amount_p: 320000 + luck(9) * 10000, batch_id: s.batch, note: 'তুষ' });
  write(8, 'expense.add', { kind: 'power', amount_p: 210000, batch_id: s.batch });
  write(12, 'expense.add', { kind: 'labour', amount_p: 1200000, batch_id: s.batch, note: 'রহিম' });
}
write(40, 'unit.save', { id: empty, name: 'শেড ৪', type: 'shed', capacity: 1000, place: { x: 520, y: 340, w: 440, h: 200 } });
write(2, 'unit.state', { id: empty, state: 'cleaning' });
write(40, 'unit.save', { id: barn, name: 'গোয়াল', type: 'barn', place: { x: 40, y: 600, w: 920, h: 260 } });
const names = ['লালী', 'ধলী', 'কাজলী', 'শ্যামলী', 'রাঙা', 'মায়া', 'টুনি', 'চাঁদনী'];
const cows = names.map((name, i) => ({ id: randomUUID(), name, tag: `G${101 + i}`, much: 4200 + luck(6000) }));
for (const c of cows) write(30, 'animal.save', { id: c.id, species: 'cow', sex: 'f', name: c.name, tag: c.tag, breed: luck(3) ? 'ফ্রিজিয়ান সংকর' : 'শাহীওয়াল সংকর', born_on: `202${luck(3)}-0${1 + luck(9)}-1${luck(9)}`, state: 'milking', unit_id: barn });
write(30, 'animal.save', { id: randomUUID(), species: 'cow', sex: 'f', name: 'বুড়ি', tag: 'G109', state: 'dry', unit_id: barn });
write(30, 'animal.save', { id: randomUUID(), species: 'cow', sex: 'f', tag: 'G110', state: 'calf', unit_id: barn });
write(1, 'treatment.save', { id: randomUUID(), animal_id: cows[2].id, medicine: 'পরীক্ষার ওষুধ', starts_on: day(1), last_dose_on: day(1), milk_days: 4, meat_days: 10, period_source: 'উদাহরণ, আসল মেয়াদ নয়' });
for (let ago = 13; ago >= 0; ago--)
  for (const session of ago ? ['am', 'pm'] : ['am'])
    write(ago, 'milk.record', { session, cows: cows.map((c) => ({ animal_id: c.id, ml: Math.round((c.much * (session === 'am' ? 0.58 : 0.42) + luck(600)) / 100) * 100 })) });
// A laying flock with thirteen weeks of eggs, and seven finished batches of two hatcheries.
const [layers, layShed, layFeed] = [randomUUID(), randomUUID(), randomUUID()];
write(230, 'item.save', { id: layFeed, kind: 'feed', name: 'লেয়ার খাদ্য', pack: 50000 });
write(230, 'stock.buy', { item_id: layFeed, qty: 30000000, cost_p: 165000000 });
write(230, 'unit.save', { id: layShed, name: 'লেয়ার শেড', type: 'shed', floor: 'cage', capacity: 1100, place: { x: 40, y: 890, w: 920, h: 170 } });
write(226, 'batch.place', { id: layers, unit_id: layShed, name: 'লেয়ার ১', kind: 'layer', bought: 1000, chick_g: 38, price_p: 6500 });
for (let ago = 226; ago >= 1; ago--) {
  const age = 226 - ago;
  write(ago, 'batch.daily', { batch_id: layers, dead: luck(30) ? 0 : 1, culled: 0, feed: [{ item_id: layFeed, g: Math.round((Math.min(112, 12 + age * 0.8) * 1000) / 500) * 500 }] });
  if (ago > 91) continue;
  const since = 91 - ago, eggs = Math.round(970 * Math.min(0.93, 0.12 + since * 0.021) * (1 - Math.max(0, since - 60) * 0.0012)) - luck(20);
  const cracked = 1 + luck(11), small = 1 + luck(15);
  write(ago, 'eggs.collect', { batch_id: layers, good: Math.round(eggs * 0.96), cracked, small });
  if (ago > 3) for (const [grade, pieces] of [['cracked', cracked], ['small', small]]) write(ago, 'eggs.out', { batch_id: layers, grade, pieces, way: 'sold', price_p: 700000 });
  if (![9, 4, 2, 1].includes(ago)) write(ago, 'eggs.out', { batch_id: layers, grade: 'good', pieces: Math.round(eggs * 0.96), way: 'sold', price_p: 1040000, account: 'bank' });
}
write(1, 'batch.set', { batch_id: layers, plan: { light: [{ day: 126, min: 780 }, { day: 154, min: 870 }, { day: 231, min: 960 }], light_source: 'উদাহরণ, আসল সূচি নয়', lay_months: 14, end_p: 22000000 } });
const makers = [randomUUID(), randomUUID()];
write(420, 'purse.move', { from: 'owner', to: 'cash', amount_p: 300000000 });
write(420, 'item.save', { id: grower, kind: 'feed', name: 'ব্রয়লার গ্রোয়ার', pack: 50000 });
write(420, 'stock.buy', { item_id: grower, qty: 36000000, cost_p: 234000000 });
makers.forEach((id, i) => write(420, 'party.save', { id, kind: 'hatchery', name: ['নমুনা হ্যাচারি ক', 'নমুনা হ্যাচারি খ'][i] }));
write(420, 'unit.save', { id: empty, name: 'শেড ৪', type: 'shed', capacity: 1000, place: { x: 520, y: 340, w: 440, h: 200 } });
for (let k = 0; k < 7; k++) {
  const id = randomUUID(), from = 400 - k * 50, weak = k % 2;
  write(from, 'batch.place', { id, unit_id: empty, name: `ব্যাচ ${'০১২৩৪৫৬'[k]}`, kind: 'broiler', bought: 900, free: 18, chick_g: 41, price_p: 4800 + luck(9) * 100, party_id: makers[weak], before_ready: true });
  let left = 918;
  for (let age = 0; age < 33; age++) {
    const dead = luck(weak ? 4 : 3);
    left -= dead;
    write(from - age, 'batch.daily', { batch_id: id, dead, culled: 0, feed: [{ item_id: grower, g: Math.round((left * (15 + age * (weak ? 6.4 : 6.1))) / 500) * 500 }] });
    if (dead && age % 5 === 0) write(from - age, 'batch.signs', { batch_id: id, signs: { [weak ? 'weak' : 'heat']: 1 } });
    if (age && age % 7 === 0) write(from - age, 'batch.weigh', { batch_id: id, weights: Array.from({ length: 10 }, () => Math.round(41 + 9 * age + (weak ? 1.75 : 1.95) * age * age + luck(60))) });
  }
  write(from - 20, 'expense.add', { kind: 'labour', amount_p: 900000, batch_id: id });
  write(from - 33, 'batch.sell', { batch_id: id, birds: left, weight_g: left * (weak ? 1980 : 2150), price_p: 15500 + luck(20) * 100 });
  write(from - 33, 'batch.close', { batch_id: id });
}
write(1, 'batch.signs', { batch_id: sheds[0].batch, signs: { heat: 1 } });
write(14, 'batch.brood', { batch_id: sheds[1].batch, sign: 'even', temp_c10: 332 });
write(1, 'batch.set', { batch_id: sheds[1].batch, plan: { widen: [7, 15] } });
write(9, 'hatch.save', { id: randomUUID(), species: 'hen', eggs: 300, days: 21, check_day: 7, batch_id: layers });
const done = randomUUID();
write(40, 'hatch.save', { id: done, species: 'duck', eggs: 200, days: 28, check_day: 8, name: 'হাঁসের ডিম' });
write(32, 'hatch.check', { id: done, clear: 21, dead: 9 });
write(12, 'hatch.out', { id: done, hatched: 148, weak: 5 });
write(1, 'plan.save', { id: randomUUID(), kind: 'broiler', birds: 1200, place_on: day(-24), sell_on: day(-57), title: 'ঈদুল ফিতর', unit_id: empty, cost_p: 21600000 });
write(2, 'task.save', { id: randomUUID(), title: 'পানির পাইপ পরিষ্কার', due_on: day(0), time: '16:00' });
write(4, 'person.save', { name: 'রহিম', role: 'worker', unit_ids: [sheds[0].id, sheds[1].id] });
write(4, 'person.save', { name: 'কামাল হোসেন', role: 'manager', extra: ['see.money'] });

// In the order in which they happened.
waiting.sort((a, b) => a.work_date.localeCompare(b.work_date));

// The key of the web stands in the session, so this signs in like a browser.
const entered = await fetch(`${base}/dev/enter?key=${key}`, { redirect: 'manual' });
const Cookie = entered.headers.getSetCookie().map((c) => c.split(';')[0]).join('; ');
for (let i = 0; i < waiting.length; i += 50) {
  const entries = waiting.slice(i, i + 50);
  const answer = await fetch(`${base}/api/v1/entries`, { method: 'POST', headers: { Cookie, 'Sec-Fetch-Site': 'same-origin', 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ entries }) });
  const got = await answer.json();
  if (!answer.ok) throw new Error(JSON.stringify(got).slice(0, 600));
  (got.answers ?? got.entries ?? got).forEach((a, n) => a.status === 'done' || console.error(entries[n].type, entries[n].work_date, a.status, a.message));
}
console.log(`${waiting.length} entries`);
