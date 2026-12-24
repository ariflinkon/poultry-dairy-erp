// Fills an empty farm of a developer computer with six weeks of invented work, for looking at pages and for tests in a browser.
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

write(40, 'farm.save', { name: 'সবুজ বাংলা খামার', kinds: ['broiler', 'sonali', 'dairy'], mode: 'full' });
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
write(2, 'task.save', { id: randomUUID(), title: 'পানির পাইপ পরিষ্কার', due_on: day(0), time: '16:00' });
write(4, 'person.save', { name: 'রহিম', role: 'worker', unit_ids: [sheds[0].id, sheds[1].id] });
write(4, 'person.save', { name: 'কামাল হোসেন', role: 'manager', extra: ['see.money'] });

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
