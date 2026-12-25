// Fills an empty farm of a developer computer with a year of invented work, for looking at pages and for tests in a browser.
// Run with: node tools/demo_farm.mjs http://127.0.0.1:8123 "$(php artisan dev:farm --client=web)"
// The same farm is the sample that visitors look at (F142): node tools/demo_farm.mjs --keep database/sample.json
// There a day is written as "@day:12", twelve days ago, and an id as "@id:7", and App\Farm\Sample puts real ones in their place.
import { randomUUID as anyId } from 'node:crypto';
import { writeFileSync } from 'node:fs';

const [base, key] = process.argv.slice(2);
const keep = base === '--keep';
const today = new Date(Date.now() + 6 * 3600e3).toISOString().slice(0, 10);
const day = (n) => (keep ? `@day:${n}` : new Date(Date.parse(today) - n * 864e5).toISOString().slice(0, 10));
let ids = 0;
const randomUUID = () => (keep ? `@id:${++ids}` : anyId());
let seed = 7;
const luck = (n) => (seed = (seed * 48271) % 2147483647) % n;

const waiting = [];
const write = (ago, type, data) => waiting.push({ uuid: anyId(), type, work_date: day(ago), data, ago });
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
for (const [id, name] of [[starter, 'ব্রয়লার স্টার্টার'], [grower, 'ব্রয়লার গ্রোয়ার'], [bran, 'গরুর দানাদার']]) write(90, 'item.save', { id, kind: 'feed', name, pack: 50000 });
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
write(420, 'unit.save', { id: barn, name: 'গোয়াল', type: 'barn', place: { x: 40, y: 600, w: 920, h: 260 } });
const names = ['লালী', 'ধলী', 'কাজলী', 'শ্যামলী', 'রাঙা', 'মায়া', 'টুনি', 'চাঁদনী'];
const cows = names.map((name, i) => ({ id: randomUUID(), name, tag: `G${101 + i}`, much: 4200 + luck(6000) }));
// Days since the last calving. The sixth is old in milk and still open, the eighth calves in this month.
const since = [62, 34, 118, 205, 172, 236, 96, null];
for (const [i, c] of cows.entries()) write(394, 'animal.save', { ...(since[i] ? { calved_on: day(since[i]), lactation: 1 + (i % 3) } : { calved_on: day(395), lactation: 1 }), id: c.id, species: 'cow', sex: 'f', name: c.name, tag: c.tag, breed: luck(3) ? 'ফ্রিজিয়ান সংকর' : 'শাহীওয়াল সংকর', born_on: `202${luck(3)}-0${1 + luck(9)}-1${luck(9)}`, state: 'milking', unit_id: barn });
const [old, calf] = [randomUUID(), randomUUID()];
write(329, 'animal.save', { id: old, species: 'cow', sex: 'f', name: 'বুড়ি', tag: 'G109', state: 'dry', unit_id: barn, calved_on: day(330), lactation: 4 });
write(30, 'animal.save', { id: calf, species: 'cow', sex: 'f', tag: 'G110', state: 'calf', born_on: day(34), mother_id: cows[1].id, unit_id: barn });
write(1, 'treatment.save', { id: randomUUID(), animal_id: cows[2].id, medicine: 'পরীক্ষার ওষুধ', starts_on: day(1), last_dose_on: day(1), milk_days: 4, meat_days: 10, period_source: 'উদাহরণ, আসল মেয়াদ নয়' });
// What each cow gives follows her days since calving; the sixth gives less than she eats, the last one is dry until she calves.
const gives = (c, ago) => c.much * Math.max(0.2, 1 - Math.max(0, (since[cows.indexOf(c)] ?? 0) - ago - 60) * 0.0032) * (c === cows[5] ? 0.3 : 1);
const whole = new Map();
for (let ago = 29; ago >= 0; ago--)
  for (const session of ago ? ['am', 'pm'] : ['am']) {
    const given = cows.filter((c, i) => i !== 7 || ago < 9).map((c) => ({ animal_id: c.id, ml: Math.round((gives(c, ago) * (session === 'am' ? 0.58 : 0.42) + luck(500)) / 100) * 100 }));
    write(ago, 'milk.record', { session, cows: given });
    whole.set(ago, (whole.get(ago) ?? 0) + given.reduce((sum, c) => sum + c.ml, 0));
  }
const [centre, technician] = [randomUUID(), randomUUID()];
write(420, 'party.save', { id: centre, kind: 'centre', name: 'নমুনা সংগ্রহ কেন্দ্র' });
write(420, 'party.save', { id: technician, kind: 'technician', name: 'নমুনা টেকনিশিয়ান' });
for (let ago = 29; ago >= 1; ago--) {
  const [young, home] = [3000, 1500];
  write(ago, 'milk.use', { way: 'calf', ml: young });
  write(ago, 'milk.use', { way: 'home', ml: home });
  // One sale was never written.
  if (ago !== 4) write(ago, 'milk.sell', { ml: Math.floor((whole.get(ago) - young - home - (ago === 1 ? 3000 : 0) - (ago < 7 ? gives(cows[0], ago) + 500 : 0)) / 500) * 500, price_p: 5800 + luck(4) * 50, party_id: centre });
}
for (const [ago, own, theirs] of [[9, 412, 405], [6, 408, 380], [2, 415, 415]]) {
  write(ago, 'milk.test', { source: 'own', fat_x100: own, snf_x100: 840 });
  write(ago, 'milk.test', { source: 'centre', fat_x100: theirs, snf_x100: 835 });
}
write(31, 'stock.buy', { item_id: bran, qty: 1500000, cost_p: 6300000 });
for (let ago = 29; ago >= 0; ago--) write(ago, 'herd.feed', { animals: cows.map((c) => c.id), feed: [{ item_id: bran, g: 34000 }] });
// Services: one that took, one that is waited for, one that was asked too early, and one that came back three times.
const serve = (cow, ago, sire, result) => {
  const id = randomUUID();
  write(ago, 'cow.serve', { id, animal_id: cow, way: 'straw', sire, technician_id: technician, cost_p: 60000 });
  if (result) write(Math.max(0, ago - 36), 'cow.check', { service_id: id, result });
};
write(30, 'animal.save', { id: randomUUID(), species: 'cow', sex: 'm', name: 'রাজা', tag: 'G111', state: 'bull', born_on: day(1100), unit_id: barn });
serve(cows[3].id, 118, 'নমুনা ষাঁড় ক', 'pregnant');
serve(cows[4].id, 80, 'নমুনা ষাঁড় খ', 'pregnant');
serve(cows[2].id, 38, 'নমুনা ষাঁড় ক');
for (const [ago, result] of [[130], [108, 'empty'], [66, 'empty']]) serve(cows[5].id, ago, 'নমুনা ষাঁড় খ', result);
serve(old, 262, 'নমুনা ষাঁড় ক', 'pregnant');
serve(cows[7].id, 292, 'নমুনা ষাঁড় ক', 'pregnant');
write(70, 'cow.dry', { animal_id: cows[7].id });
write(9, 'cow.calve', { id: randomUUID(), animal_id: cows[7].id, time: '05:40', ease: 'easy', placenta: 'out', young: [{ id: randomUUID(), sex: 'm', alive: true, tag: 'G112', weight_g: 27000 }] });
write(20, 'cow.heat', { animal_id: cows[0].id, time: '06:30', signs: ['stands', 'mucus'] });
write(3, 'cow.udder', { animal_id: cows[0].id, quarters: { lf: 0, rf: 0, lr: 2, rr: 0 } });
write(5, 'animal.score', { animal_id: cows[0].id, score_x100: 275 });
for (const [ago, grams] of [[25, 398000], [4, 404000]]) write(ago, 'animal.weigh', { animal_id: cows[0].id, weight_g: grams });
// Three bullocks for a feast; the third has stopped growing.
const bullocks = [[142000, 710], [168000, 640], [155000, 60]].map(([g, gain], i) => ({ id: randomUUID(), tag: `M${i + 1}`, g, gain }));
for (const b of bullocks) {
  write(90, 'animal.save', { id: b.id, species: 'cow', sex: 'm', tag: b.tag, breed: 'দেশি সংকর', state: 'bull', born_on: day(700), unit_id: barn, price_p: 7200000 });
  for (const ago of [89, 60, 30, 2]) write(ago, 'animal.weigh', ago === 2 && b === bullocks[1] ? { animal_id: b.id, girth_cm: 145, length_cm: 116 } : { animal_id: b.id, weight_g: b.g + (89 - ago) * b.gain });
}
write(89, 'animal.target', { animals: bullocks.map((b) => b.id), lot: 'কোরবানি ২০২৭', target_g: 280000, target_on: day(-120) });
write(90, 'stock.buy', { item_id: bran, qty: 1000000, cost_p: 4200000 });
for (let ago = 88; ago >= 1; ago--) write(ago, 'herd.feed', { group: 'fattening', animals: bullocks.map((b) => b.id), feed: [{ item_id: bran, g: 9000 }] });
const sold = randomUUID();
write(60, 'animal.save', { id: sold, species: 'cow', sex: 'm', tag: 'G099', state: 'bull', unit_id: barn });
write(16, 'animal.sell', { animal_id: sold, price_p: 9400000, reason: 'বয়স বেশি' });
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
  write(from - 33, 'batch.sell', { batch_id: id, birds: left, weight_g: left * (weak ? 1980 : 2150), price_p: (keep ? 18000 : 15500) + luck(20) * 100 });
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

// Health, the store and the small books. The periods and the vaccines are examples and say so.
const example = 'উদাহরণ, আসল নয়';
const [feedDealer, shop, house1, house2, lender] = Array.from({ length: 5 }, randomUUID);
for (const [id, kind, name, more] of [[feedDealer, 'dealer', 'নমুনা ফিড ডিলার', { phone: '01700000001' }], [shop, 'buyer', 'নমুনা ডিমের আড়ত', { phone: '01700000002', credit_limit_p: 3000000 }], [house1, 'buyer', 'নমুনা বাড়ি ১', {}], [house2, 'buyer', 'নমুনা বাড়ি ২', {}], [lender, 'lender', 'নমুনা সমিতি', {}]]) write(420, 'party.save', { id, kind, name, ...more });
const [drug, dose, maize, soya, mixed] = Array.from({ length: 5 }, randomUUID);
write(60, 'item.save', { id: drug, kind: 'medicine', name: 'নমুনা ওষুধ ক', pack: 100, low_qty: 60, cold: true });
write(60, 'stock.buy', { item_id: drug, qty: 100, cost_p: 90000, expires_on: day(-18) });
write(60, 'item.save', { id: dose, kind: 'vaccine', name: 'নমুনা টিকা খ', pack: 1000, cold: true });
write(60, 'stock.buy', { item_id: dose, qty: 3000, cost_p: 150000, expires_on: day(-90) });
for (const [id, name, kg, price] of [[maize, 'ভুট্টা', 900, 3400], [soya, 'সয়াবিন খৈল', 350, 6200]]) {
  write(45, 'item.save', { id, kind: 'feed', name, pack: 50000 });
  write(45, 'stock.buy', { item_id: id, qty: kg * 1000, cost_p: kg * price, paid_p: 0, party_id: feedDealer });
}
write(45, 'item.save', { id: mixed, kind: 'feed', name: 'নিজের মিশ্রণ' });
write(44, 'recipe.save', { id: randomUUID(), name: 'নিজের মিশ্রণ', item_id: mixed, lines: [{ item_id: maize, g: 60000 }, { item_id: soya, g: 25000 }] });
for (const [item_id, values] of [[maize, { protein: 850, energy: 3300 }], [soya, { protein: 4400, energy: 2300 }]]) write(44, 'nutrient.save', { id: randomUUID(), item_id, values, source: example });
write(44, 'farm.save', { district: 'Gazipur', settings: { mix_limits: [{ name: 'নমুনা খাদ্য', source: example, least: { protein: 1800, energy: 2800 } }] } });
write(20, 'debt.pay', { party_id: feedDealer, way: 'give', amount_p: 2000000, account: 'cash' });
write(8, 'statement.save', { id: randomUUID(), party_id: feedDealer, lines: [{ on: day(45), p: 3060000 }, { on: day(44), p: 2170000 }, { on: day(30), p: 450000 }, { on: day(20), p: -2000000 }] });
write(9, 'eggs.out', { batch_id: layers, grade: 'good', pieces: 500, way: 'sold', price_p: 1040000, paid_p: 200000, party_id: shop });
for (const id of [house1, house2]) write(30, 'customer.save', { id: randomUUID(), party_id: id, am_ml: id === house1 ? 2000 : 1000, pm_ml: 1000, price_p: 8000 });
write(1, 'milk.round', { session: 'am', lines: [{ party_id: house1, ml: 2000, price_p: 8000 }, { party_id: house2, ml: 1000, price_p: 8000 }] });
const loan = randomUUID();
write(150, 'loan.save', { id: loan, party_id: lender, amount_p: 20000000, account: 'cash', dues: [60, 0, -28, -88].map((n) => ({ on: day(n - 5), p: 5250000 })) });
write(400, 'machine.save', { id: randomUUID(), what: 'machine', name: 'জেনারেটর', price_p: 8500000, months: 60, end_p: 1000000, account: 'cash' });
const healed = randomUUID();
write(6, 'treatment.save', { id: healed, animal_id: cows[0].id, medicine: 'নমুনা ওষুধ ক', reason: 'ওলান শক্ত', dose: 'ডাক্তারের কথামতো', advised_by: 'নমুনা ডাক্তার', antibiotic: true, starts_on: day(6), last_dose_on: day(2), meat_days: 20, milk_days: 5, period_source: example, item_id: drug, used: 50 });
write(3, 'treatment.save', { id: randomUUID(), batch_id: sheds[1].batch, medicine: 'নমুনা ওষুধ গ', reason: 'ডাক্তারের পরামর্শ', antibiotic: true, starts_on: day(3), last_dose_on: day(1), meat_days: 10, period_source: example });
for (const [n, name] of [[210, 'নমুনা ওষুধ ক'], [150, 'নমুনা ওষুধ গ'], [142, 'নমুনা ওষুধ গ']]) write(n, 'treatment.save', { id: randomUUID(), batch_id: layers, medicine: name, antibiotic: true, advised_by: 'নমুনা ডাক্তার', starts_on: day(n), last_dose_on: day(n - 3), meat_days: 10, egg_days: 0, period_source: example });
const vaccine = randomUUID();
write(12, 'vaccine.save', { id: vaccine, batch_id: sheds[1].batch, name: 'নমুনা টিকা খ', due_on: day(8), way: 'পানিতে', source: example });
write(8, 'vaccine.give', { id: vaccine, count: 1480, item_id: dose, vials: 2, lot_no: 'N-১২', cold: true, given_by: 'রহিম' });
write(1, 'vaccine.save', { id: randomUUID(), batch_id: sheds[1].batch, name: 'নমুনা টিকা খ, দ্বিতীয়বার', due_on: day(-2), way: 'পানিতে', source: example });
write(1, 'vaccine.save', { id: randomUUID(), batch_id: layers, name: 'নমুনা টিকা ঘ', due_on: day(-11), way: 'ইনজেকশন', source: example, repeat_days: 180 });
write(1, 'sick.save', { id: randomUUID(), animal_id: cows[6].id, signs: ['eats_less', 'milk_less'], since: day(1), note: 'গতকাল বিকাল থেকে' });
write(7, 'safety.save', { id: randomUUID(), checks: { footbath: true, shoes: true, rats: false, wild_birds: true, fence: true, dead_out: true, water_clean: true, visitors: false } });
write(2, 'visitor.save', { id: randomUUID(), what: 'vehicle', who: 'ফিডের ট্রাক', other_farm: true, cleaned: true });
write(5, 'power.save', { id: randomUUID(), minutes: 95, generator_min: 80, diesel_ml: 3500 });
write(3, 'ration.save', { id: randomUUID(), name: 'দুধের গাভী', for: 'milking', source: example, morning: 60, lines: [{ name: 'কাঁচা ঘাস', per_100kg_g: 6000 }, { name: 'দানাদার', item_id: bran, per_litre_g: 400, fixed_g: 1000 }] });
write(30, 'plot.save', { id: randomUUID(), name: 'পুকুরপাড়', crop: 'নেপিয়ার', area_x100: 1500, cut_days: 45, until: day(-3) });
write(2, 'order.save', { id: randomUUID(), party_id: feedDealer, lines: [{ item_id: grower, name: 'ব্রয়লার গ্রোয়ার', qty: 1000000 }], until: day(0) });
write(10, 'other.sell', { id: randomUUID(), what: 'dung', amount_p: 250000, paid_p: 250000, account: 'cash' });
write(10, 'own.save', { id: randomUUID(), what: 'labour', amount_p: 1200000 });

const [hand, milker] = [randomUUID(), randomUUID()];
write(200, 'hand.save', { id: hand, name: 'রহিম', work: 'শেড ১ ও ২', pay: 'month', rate_p: 1200000, from: day(200), bonus_p: 100 });
write(200, 'hand.save', { id: milker, name: 'করিমন', work: 'দুধ দোহানো', pay: 'day', rate_p: 45000, from: day(200) });
for (let ago = 75; ago >= 1; ago--) write(ago, 'attend.save', { id: randomUUID(), marks: { [hand]: ago % 26 === 0 ? 0 : 2, [milker]: ago % 17 === 0 ? 1 : 2 } });
write(12, 'wage.pay', { id: hand, what: 'advance', amount_p: 200000, account: 'cash' });
write(300, 'paper.save', { id: randomUUID(), what: 'registration', name: 'খামার নিবন্ধন', number: 'নমুনা-৪৫', office: 'উপজেলা প্রাণিসম্পদ দপ্তর', until: day(-21) });
write(100, 'paper.save', { id: randomUUID(), what: 'licence', name: 'ট্রেড লাইসেন্স', number: 'নমুনা-১২', office: 'ইউনিয়ন পরিষদ', until: day(-190) });

// In the order in which they happened.
if (keep) {
  // Visitors see a farm that is kept up.
  write(54, 'loan.pay', { id: loan, amount_p: 5250000, interest_p: 250000, account: 'cash' });
  // The milk of the year before the cows were written one by one, so that the year is not a dairy without income.
  for (let ago = 360; ago > 62; ago -= 2) {
    const ml = 100000 + luck(17) * 1000;
    write(ago, 'milk.record', { session: 'am', total_ml: ml });
    write(ago, 'milk.sell', { ml, price_p: 7000 + luck(4) * 100, account: 'bank' });
  }
  for (let age = 28; age < 226; age += 28) write(226 - age, 'batch.weigh', { batch_id: layers, weights: Array.from({ length: 20 }, () => Math.round(1750 * (1 - Math.exp(-age / 60))) - 40 + luck(80)) });
}
waiting.sort((a, b) => b.ago - a.ago);
waiting.forEach((w) => delete w.ago);
if (keep) {
  writeFileSync(key, `[\n${waiting.map((w) => JSON.stringify([w.type, Number(w.work_date.slice(5)), w.data])).join(',\n')}\n]\n`);
  process.exit();
}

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
