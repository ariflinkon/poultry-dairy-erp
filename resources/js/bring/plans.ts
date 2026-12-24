import { tr } from '../core';
import type { Entry, State } from '../farm';
import { parseFixed } from '../numbers';

/** What the lines of a file become: ordinary entries, or a line that says what is wrong with it. Nothing is guessed about a farm. */

export type What = 'animals' | 'parties' | 'items' | 'expenses' | 'days' | 'milk' | 'sales';
export type FieldKey =
    | 'name' | 'tag' | 'species' | 'sex' | 'breed' | 'born_on' | 'state' | 'calved_on' | 'lactation' | 'phone' | 'kind' | 'owes_us' | 'we_owe' | 'maker' | 'pack' | 'qty' | 'unit' | 'rate' | 'cost'
    | 'day' | 'amount' | 'note' | 'batch' | 'dead' | 'culled' | 'feed' | 'eggs' | 'cow' | 'am' | 'pm' | 'what';
export type Field = { key: FieldKey; title: string; must?: boolean; hint?: string };
export type Cols = Partial<Record<FieldKey, number>>;
export type Options = { account: string; batch: string | null; feed: string | null; feedIn: 'kg' | 'bag' };
export type Good = { lines: number[]; entries: Entry[] };
export type Bad = { line: number; why: string };
export type Made = { good: Good[]; bad: Bad[]; days: [string, string] | null };

/** Words that stand above such a column in the books of farms, in both languages. */
const heads: Record<FieldKey, string[]> = {
    name: ['নাম', 'গাভীর নাম', 'পশুর নাম', 'পণ্য', 'পণ্যের নাম', 'জিনিস', 'name', 'item', 'party'], tag: ['ট্যাগ', 'ট্যাগ নম্বর', 'কানের নম্বর', 'আইডি', 'নম্বর', 'tag', 'tag no', 'id', 'ear tag'],
    species: ['প্রাণী', 'পশু', 'species', 'animal'], sex: ['লিঙ্গ', 'sex', 'gender'], breed: ['জাত', 'breed'], born_on: ['জন্ম', 'জন্ম তারিখ', 'জন্মের তারিখ', 'born', 'birth date', 'date of birth', 'dob'],
    state: ['অবস্থা', 'state', 'status'], calved_on: ['শেষ বাচ্চা', 'শেষ বাচ্চার তারিখ', 'বাচ্চা দেওয়ার তারিখ', 'last calving', 'calving date', 'calved'], lactation: ['বিয়ান', 'কত বিয়ান', 'lactation', 'parity'],
    phone: ['ফোন', 'মোবাইল', 'ফোন নম্বর', 'মোবাইল নম্বর', 'phone', 'mobile'], kind: ['ধরন', 'খাত', 'খরচের খাত', 'type', 'kind', 'category', 'head'],
    owes_us: ['পাওনা', 'আমরা পাব', 'পাব', 'receivable', 'owes us'], we_owe: ['দেনা', 'আমরা দেব', 'দেব', 'বাকি', 'payable', 'we owe', 'due'], maker: ['কোম্পানি', 'প্রতিষ্ঠান', 'company', 'maker', 'brand'],
    pack: ['বস্তার ওজন', 'বস্তা কেজি', 'kg per bag', 'bag kg', 'pack'], qty: ['পরিমাণ', 'মজুদ', 'আছে', 'সংখ্যা', 'কত', 'quantity', 'qty', 'stock'], unit: ['একক', 'unit'], rate: ['দর', 'দাম', 'প্রতি কেজি', 'প্রতি লিটার', 'rate', 'price', 'unit price'],
    cost: ['মোট দাম', 'মূল্য', 'মোট মূল্য', 'value', 'total cost'], day: ['তারিখ', 'দিন', 'date', 'day'], amount: ['টাকা', 'মোট টাকা', 'মোট', 'পরিমাণ টাকা', 'খরচ', 'amount', 'total', 'taka', 'tk'],
    note: ['বিবরণ', 'মন্তব্য', 'নোট', 'বর্ণনা', 'details', 'description', 'note', 'remarks', 'particulars'], batch: ['ব্যাচ', 'batch', 'flock'], dead: ['মৃত', 'মৃত্যু', 'মারা গেছে', 'মরা', 'dead', 'death', 'mortality'],
    culled: ['বাতিল', 'ছাঁটাই', 'cull', 'culled'], feed: ['খাদ্য', 'খাবার', 'ফিড', 'খাদ্য কেজি', 'feed', 'feed kg'], eggs: ['ডিম', 'মোট ডিম', 'eggs', 'egg'], cow: ['গাভী', 'গরু', 'গাভীর নাম', 'ট্যাগ', 'cow', 'tag', 'animal'],
    am: ['সকাল', 'সকালের দুধ', 'সকালে', 'morning', 'am'], pm: ['বিকাল', 'বিকেল', 'বিকালের দুধ', 'সন্ধ্যা', 'evening', 'pm'], what: ['কী বিক্রি', 'পণ্য', 'জিনিস', 'what', 'item'],
};

export function fields(what: What): Field[] {
    const f = (key: FieldKey, title: string, must?: boolean, hint?: string): Field => ({ key, title, must, hint });
    const day = f('day', tr('তারিখ', 'Date'), true);
    switch (what) {
        case 'animals': return [
            f('tag', tr('ট্যাগ নম্বর', 'Tag'), false, tr('ট্যাগ বা নাম, একটি লাগবে', 'A tag or a name is needed')), f('name', tr('নাম', 'Name')), f('state', tr('অবস্থা', 'State'), false, tr('দুধে আছে, শুকনা, খালি, বকনা, বাছুর বা ষাঁড়', 'Milking, dry, open, heifer, calf or bull')),
            f('species', tr('কোন পশু', 'Species'), false, tr('লেখা না থাকলে গরু', 'Cattle when nothing is written')), f('sex', tr('লিঙ্গ', 'Sex')), f('breed', tr('জাত', 'Breed')), f('born_on', tr('জন্ম তারিখ', 'Born on')),
            f('calved_on', tr('শেষ বাচ্চার তারিখ', 'Last calving')), f('lactation', tr('কত বিয়ান', 'Lactation')),
        ];
        case 'parties': return [f('name', tr('নাম', 'Name'), true), f('kind', tr('ধরন', 'Kind'), false, tr('ডিলার, ক্রেতা, হ্যাচারি, ডাক্তার', 'Dealer, buyer, hatchery, vet')), f('phone', tr('ফোন', 'Phone')), f('owes_us', tr('আমরা পাব (টাকা)', 'Owes us (taka)')), f('we_owe', tr('আমরা দেব (টাকা)', 'We owe (taka)'))];
        case 'items': return [
            f('name', tr('নাম', 'Name'), true), f('kind', tr('ধরন', 'Kind'), false, tr('খাদ্য, ওষুধ, টিকা; লেখা না থাকলে খাদ্য', 'Feed, medicine, vaccine; feed when nothing is written')), f('maker', tr('কোম্পানি', 'Company')), f('qty', tr('কত আছে', 'In store')),
            f('unit', tr('একক', 'Unit'), false, tr('কেজি বা বস্তা; লেখা না থাকলে কেজি', 'Kg or bag; kg when nothing is written')), f('pack', tr('এক বস্তা কত কেজি', 'Kg in a bag')), f('cost', tr('মজুদের মোট দাম (টাকা)', 'Value in all (taka)')),
        ];
        case 'expenses': return [day, f('amount', tr('টাকা', 'Taka'), true), f('kind', tr('খরচের খাত', 'Kind of cost'), false, tr('মজুরি, বিদ্যুৎ, ওষুধ, পরিবহন; না চিনলে অন্যান্য', 'Wages, electricity, medicine; other when not known')), f('note', tr('বিবরণ', 'Details')), f('batch', tr('ব্যাচের নাম', 'Name of the batch'))];
        case 'days': return [day, f('dead', tr('মৃত', 'Dead')), f('culled', tr('বাতিল', 'Culled')), f('feed', tr('খাদ্য', 'Feed')), f('eggs', tr('ভালো ডিম', 'Good eggs'))];
        case 'milk': return [day, f('am', tr('সকালে (লিটার)', 'Morning (litres)')), f('pm', tr('বিকালে (লিটার)', 'Evening (litres)')), f('cow', tr('গাভীর ট্যাগ বা নাম', 'Tag or name of the cow'), false, tr('না থাকলে খামারের মোট দুধ', 'Without it: the milk of the whole farm'))];
        case 'sales': return [day, f('what', tr('কী বিক্রি', 'What was sold'), false, tr('দুধ, গোবর, বস্তা, ঘাস; লেখা না থাকলে দুধ', 'Milk, dung, bags, grass; milk when nothing is written')), f('qty', tr('পরিমাণ (দুধ লিটারে)', 'Quantity (milk in litres)')), f('rate', tr('দর (টাকা)', 'Rate (taka)')), f('amount', tr('মোট টাকা', 'Taka in all')), f('note', tr('বিবরণ', 'Details'))];
    }
}

/** One spelling for looking up: plain digits, small letters, single spaces, no signs at the ends. */
export const plainWord = (s: string) => s.normalize('NFC').replace(/[০-৯]/g, (d) => String('০১২৩৪৫৬৭৮৯'.indexOf(d))).toLowerCase().replace(/[()।:*.,/\\_-]+/g, ' ').replace(/\s+/g, ' ').trim();

/** The line that holds the names of the columns, and which column is what. */
export function guess(what: What, rows: string[][]): { head: number; cols: Cols } {
    const wanted = fields(what);
    let best = { head: 0, cols: {} as Cols };
    rows.slice(0, 15).forEach((row, head) => {
        const cols: Cols = {}, used = new Set<number>(), cells = row.map(plainWord);
        // A whole name first, then a name inside a longer one: "মোট খরচ (টাকা)".
        for (const whole of [true, false])
            for (const f of wanted) {
                if (cols[f.key] !== undefined) continue;
                const names = [f.title, ...heads[f.key]].map(plainWord);
                const at = cells.findIndex((c, i) => c !== '' && !used.has(i) && (whole ? names.includes(c) : names.some((n) => ` ${c} `.includes(` ${n} `))));
                if (at >= 0) {
                    cols[f.key] = at;
                    used.add(at);
                }
            }
        if (used.size > Object.keys(best.cols).length) best = { head, cols };
    });
    return best;
}

const months = [['জানুয়ারি', 'জানুয়ারী', 'january', 'jan'], ['ফেব্রুয়ারি', 'ফেব্রুয়ারী', 'february', 'feb'], ['মার্চ', 'march', 'mar'], ['এপ্রিল', 'april', 'apr'], ['মে', 'may'], ['জুন', 'june', 'jun'], ['জুলাই', 'july', 'jul'], ['আগস্ট', 'অগাস্ট', 'august', 'aug'], ['সেপ্টেম্বর', 'september', 'sep', 'sept'], ['অক্টোবর', 'october', 'oct'], ['নভেম্বর', 'november', 'nov'], ['ডিসেম্বর', 'december', 'dec']].map((m) => m.map(plainWord));

/** "৫/৩/২৬", "5-Mar-2026", "2026-03-05" or "৫ মার্চ ২০২৬". */
export function readDay(text: string, monthFirst = false): string | null {
    const p = plainWord(text.replace(/[T ]\d\d:\d\d.*$/, '')).split(' ');
    if (p.length !== 3) return null;
    const named = p.findIndex((x) => months.some((m) => m.includes(x)));
    let [y, m, d] = p[0].length === 4 ? p : [p[2], p[1], p[0]];
    if (named === 0 || (named < 0 && monthFirst && p[0].length !== 4)) [m, d] = [p[0], p[1]];
    const month = named >= 0 ? months.findIndex((x) => x.includes(p[named])) + 1 : Number(m);
    const year = /^\d{2}$/.test(y) ? 2000 + Number(y) : Number(y);
    if (!/^\d{1,2}$/.test(d) || !(month >= 1 && month <= 12) || !(year >= 1990 && year < 2100)) return null;
    const on = new Date(Date.UTC(year, month - 1, Number(d)));
    return on.getUTCMonth() === month - 1 && Number(d) > 0 ? on.toISOString().slice(0, 10) : null;
}

/** A file from an American Excel writes the month first. It shows when a second number is over 12 and no first one is. */
export function monthFirst(cells: string[]): boolean {
    const pairs = cells.map((c) => /^(\d{1,2}) (\d{1,2}) \d{2,4}$/.exec(plainWord(c))).filter((m) => m !== null);
    return pairs.some((m) => Number(m[2]) > 12) && !pairs.some((m) => Number(m[1]) > 12);
}

/** A number with the words around it that farmers write: "৳১,২০০/-", "১২.৫ কেজি". A formula may leave more places than count; they are rounded once. */
export function readNumber(text: string, places: number): number | null {
    const bare = text.normalize('NFC').replace(/[৳$]|টাকা|টি|কেজি|লিটার|\b(?:tk|taka|bdt|kg|l|ltr|pcs)\b\.?/gi, '').replace(/\/[-=]\s*$/, '').trim();
    const whole = parseFixed(bare, 10);
    return whole === null ? null : Math.floor(whole / 10 ** (10 - places) + 0.5);
}

const oneOf = <T extends string>(text: string, words: Record<T, string[]>): T | null => {
    const w = plainWord(text);
    return (Object.keys(words) as T[]).find((k) => k === w || words[k].some((x) => plainWord(x) === w)) ?? null;
};
const inside = <T extends string>(text: string, words: Record<T, string[]>): T | null => {
    const w = ` ${plainWord(text)} `;
    return oneOf(text, words) ?? (Object.keys(words) as T[]).find((k) => words[k].some((x) => w.includes(plainWord(x).length > 3 ? plainWord(x) : ` ${plainWord(x)} `))) ?? null;
};

const speciesWords = { cow: ['গরু', 'গাভী', 'cattle', 'গাই'], buffalo: ['মহিষ'], goat: ['ছাগল'], sheep: ['ভেড়া'] };
const sexWords = { f: ['স্ত্রী', 'মাদি', 'মাদী', 'গাভী', 'মেয়ে', 'female', 'cow'], m: ['পুরুষ', 'ষাঁড়', 'এঁড়ে', 'মর্দা', 'male', 'bull'] };
const stateWords = {
    milking: ['দুধে আছে', 'দুধ দেয়', 'দুধেল', 'দুধ', 'দুধাল', 'lactating', 'in milk'], dry: ['শুকনা', 'শুকনো', 'শুষ্ক', 'দুধ বন্ধ', 'dry cow'], open: ['খালি', 'empty'], heifer: ['বকনা', 'বকন'],
    calf: ['বাছুর', 'বাচ্চা'], bull: ['ষাঁড়', 'এঁড়ে', 'মোটাতাজা', 'ox'],
};
const partyWords = { dealer: ['ডিলার', 'দোকান', 'দোকানদার', 'ফিড ডিলার', 'supplier', 'shop'], hatchery: ['হ্যাচারি', 'হ্যাচারী'], buyer: ['ক্রেতা', 'পাইকার', 'কাস্টমার', 'customer', 'গ্রাহক'], lender: ['ঋণদাতা', 'এনজিও', 'ব্যাংক', 'bank', 'ngo'], company: ['কোম্পানি'], technician: ['প্রজননকর্মী', 'এআই কর্মী'], vet: ['ডাক্তার', 'চিকিৎসক', 'doctor'], centre: ['দুধ কেন্দ্র', 'কালেকশন সেন্টার', 'সংগ্রহ কেন্দ্র'], other: ['অন্যান্য', 'অন্য'] };
const itemWords = { feed: ['খাদ্য', 'ফিড', 'খাবার', 'দানাদার', 'ভুসি'], medicine: ['ওষুধ', 'ঔষধ', 'ভিটামিন', 'drug'], vaccine: ['টিকা', 'ভ্যাকসিন'], semen: ['বীজ', 'সিমেন'], other: ['অন্যান্য', 'অন্য'] };
const unitWords = { kg: ['কেজি', 'kgs'], bag: ['বস্তা', 'ব্যাগ', 'bags'] };
const expenseWords = {
    medicine: ['ওষুধ', 'ঔষধ', 'ভিটামিন', 'টিকা', 'ভ্যাকসিন', 'vaccine'], litter: ['লিটার', 'তুষ', 'কাঠের গুঁড়া'], labour: ['মজুরি', 'মজুরী', 'বেতন', 'শ্রমিক', 'লেবার', 'wage', 'wages', 'salary', 'labor'], transport: ['পরিবহন', 'গাড়ি ভাড়া', 'ভ্যান', 'যাতায়াত'],
    power: ['বিদ্যুৎ', 'কারেন্ট', 'কারেন্ট বিল', 'electricity', 'electric'], rent: ['ভাড়া', 'জমি ভাড়া', 'শেড ভাড়া'], repair: ['মেরামত', 'সারানো', 'maintenance'], fuel: ['জ্বালানি', 'ডিজেল', 'তেল', 'গ্যাস', 'diesel', 'gas'], vet: ['ডাক্তার', 'ভিজিট', 'চিকিৎসা', 'doctor'], other: ['অন্যান্য', 'অন্য', 'বিবিধ', 'misc'],
};
const soldWords = { milk: ['দুধ'], dung: ['গোবর', 'বায়োগ্যাস সার', 'manure'], litter: ['লিটার', 'মুরগির বিষ্ঠা'], bags: ['বস্তা', 'খালি বস্তা'], grass: ['ঘাস'], other: ['অন্যান্য', 'অন্য'] };

class Wrong extends Error {}
const wrong = (bn: string, en: string): never => {
    throw new Wrong(tr(bn, en));
};

/** `bagKg` is the weight of a bag of the farm, for a feed that has none of its own. */
export function make(what: What, rows: string[][], head: number, cols: Cols, o: Options, s: State, bagKg = 50): Made {
    const good: Good[] = [], bad: Bad[] = [], seen = new Set<string>();
    const cell = (row: string[], key: FieldKey) => (cols[key] === undefined ? '' : (row[cols[key]!] ?? ''));
    const us = cols.day !== undefined && monthFirst(rows.slice(head + 1).map((r) => cell(r, 'day')));
    const usual = (key: FieldKey) => cols[key] !== undefined && monthFirst(rows.slice(head + 1).map((r) => cell(r, key)));
    const [bornUs, calvedUs] = [usual('born_on'), usual('calved_on')];
    let first: string | null = null, last: string | null = null;

    const date = (text: string, american: boolean): string => {
        const on = readDay(text, american) ?? wrong(`তারিখ বোঝা যায়নি: ${text || 'খালি'}`, `Not a date: ${text || 'empty'}`);
        return on > s.today ? wrong(`তারিখটি এখনও আসেনি: ${text}`, `This day has not come yet: ${text}`) : on;
    };
    const maybeDate = (text: string, american: boolean) => (text === '' ? undefined : date(text, american));
    const num = (row: string[], key: FieldKey, places: number): number | null => {
        const text = cell(row, key);
        if (text === '' || text === '-' || text === '–') return null;
        const n = readNumber(text, places);
        return n ?? wrong(`সংখ্যা বোঝা যায়নি: ${text}`, `Not a number: ${text}`);
    };
    const known = <T extends string>(text: string, words: Record<T, string[]>, otherwise: T | null): T | null => (text === '' ? otherwise : (oneOf(text, words) ?? wrong(`শব্দটি চেনা যায়নি: ${text}`, `This word is not known: ${text}`)));
    const once = (key: string, words: string) => {
        if (seen.has(key)) wrong(`ফাইলে আগেও আছে: ${words}`, `Twice in the file: ${words}`);
        seen.add(key);
    };
    const span = (on: string) => {
        if (first === null || on < first) first = on;
        if (last === null || on > last) last = on;
        return on;
    };

    const animals = new Map((s.animals ?? []).flatMap((a) => [a.tag, a.name].filter(Boolean).map((n) => [plainWord(n!), a] as const)));
    const parties = new Set((s.parties ?? []).map((p) => plainWord(p.name)));
    const items = new Set((s.items ?? []).map((i) => plainWord(i.name)));
    const batch = (s.batches ?? []).find((b) => b.id === o.batch), feed = (s.items ?? []).find((i) => i.id === o.feed);
    const milk = new Map<string, { lines: number[]; day: string; session: 'am' | 'pm'; cows: { animal_id: string; ml: number }[]; total: number }>();

    const read = (row: string[], line: number): Entry[] => {
        switch (what) {
            case 'animals': {
                const tag = cell(row, 'tag').slice(0, 40), name = cell(row, 'name').slice(0, 60);
                if (!tag && !name) wrong('ট্যাগ বা নাম নেই', 'No tag and no name');
                for (const n of [tag, name && !tag ? name : ''].filter(Boolean)) {
                    if (animals.has(plainWord(n))) wrong(`খামারে আগে থেকেই আছে: ${n}`, `Already on the farm: ${n}`);
                    once(plainWord(n), n);
                }
                const born_on = maybeDate(cell(row, 'born_on'), bornUs), calved_on = maybeDate(cell(row, 'calved_on'), calvedUs), lactation = num(row, 'lactation', 0);
                let state = known(cell(row, 'state'), stateWords, null), sex = known(cell(row, 'sex'), sexWords, null);
                state ??= calved_on ? 'milking' : sex === 'm' ? 'bull' : wrong('অবস্থা লেখা নেই (দুধে আছে, শুকনা, খালি, বকনা, বাছুর, ষাঁড়)', 'Its state is not written (milking, dry, open, heifer, calf, bull)');
                sex ??= state === 'bull' ? 'm' : state === 'calf' ? wrong('বাছুরের লিঙ্গ লেখা নেই', 'The sex of the calf is not written') : 'f';
                if ((sex === 'm') !== (state === 'bull') && state !== 'calf') wrong('লিঙ্গ ও অবস্থা মেলে না', 'Sex and state do not fit');
                if (lactation !== null && lactation > 20) wrong(`বিয়ান বেশি: ${lactation}`, `Too many lactations: ${lactation}`);
                return [{ type: 'animal.save', data: { id: crypto.randomUUID(), species: known(cell(row, 'species'), speciesWords, 'cow'), sex, state, ...(tag && { tag }), ...(name && { name }), ...(cell(row, 'breed') && { breed: cell(row, 'breed').slice(0, 60) }), ...(born_on && { born_on }), ...(sex === 'f' && calved_on && { calved_on }), ...(sex === 'f' && lactation !== null && { lactation }) } }];
            }
            case 'parties': {
                const name = cell(row, 'name').slice(0, 120) || wrong('নাম নেই', 'No name');
                if (parties.has(plainWord(name))) wrong(`আগে থেকেই আছে: ${name}`, `Already there: ${name}`);
                const [us, them] = [num(row, 'owes_us', 2) ?? 0, num(row, 'we_owe', 2) ?? 0];
                const kind = known(cell(row, 'kind'), partyWords, us > 0 ? 'buyer' : them > 0 ? 'dealer' : 'other');
                once(plainWord(name), name);
                const id = crypto.randomUUID(), phone = cell(row, 'phone').slice(0, 20);
                // Excel takes the first zero of a phone number away.
                const right = /^1\d{9}$/.test(plainWord(phone)) ? `0${plainWord(phone)}` : phone;
                return [{ type: 'party.save', data: { id, kind, name, ...(right && { phone: right }) } }, ...(us ? [{ type: 'debt.open', data: { party_id: id, way: 'owes_us', amount_p: us } }] : []), ...(them ? [{ type: 'debt.open', data: { party_id: id, way: 'we_owe', amount_p: them } }] : [])];
            }
            case 'items': {
                const name = cell(row, 'name').slice(0, 120) || wrong('নাম নেই', 'No name');
                if (items.has(plainWord(name))) wrong(`আগে থেকেই আছে: ${name}`, `Already there: ${name}`);
                const kind = known(cell(row, 'kind'), itemWords, 'feed'), feedy = kind === 'feed', packG = num(row, 'pack', 3), cost = num(row, 'cost', 2);
                const bags = feedy && known<'kg' | 'bag'>(cell(row, 'unit'), unitWords, 'kg') === 'bag';
                if (bags && !packG) wrong('এক বস্তা কত কেজি তা লেখা নেই', 'The kilograms of a bag are not written');
                const count = num(row, 'qty', feedy ? 3 : 0) ?? 0, qty = bags ? Math.floor((count * packG!) / 1000 + 0.5) : count;
                if (qty > 0 && cost === null) wrong('মজুদের মোট দাম লেখা নেই', 'The value of what is in store is not written');
                once(plainWord(name), name);
                const id = crypto.randomUUID(), maker = cell(row, 'maker').slice(0, 80);
                return [{ type: 'item.save', data: { id, kind, name, ...(maker && { maker }), ...(feedy && packG && { pack: packG }) } }, ...(qty > 0 ? [{ type: 'stock.buy', data: { item_id: id, qty, cost_p: cost, account: 'opening' } }] : [])];
            }
            case 'expenses': {
                const day = date(cell(row, 'day'), us), amount_p = num(row, 'amount', 2) || wrong('টাকা লেখা নেই', 'No amount');
                const words = cell(row, 'kind'), note = cell(row, 'note'), kind = inside(words || note, expenseWords) ?? 'other';
                const named = cell(row, 'batch'), of = named ? ((s.batches ?? []).find((b) => plainWord(b.name) === plainWord(named)) ?? wrong(`চালু ব্যাচ পাওয়া যায়নি: ${named}`, `No running batch: ${named}`)) : null;
                const said = [kind === 'other' || !oneOf(words, expenseWords) ? words : '', note].filter(Boolean).join(', ').slice(0, 200);
                return [{ type: 'expense.add', day: span(day), data: { kind, amount_p, account: o.account, ...(of && { batch_id: of.id }), ...(said && { note: said }) } }];
            }
            case 'days': {
                if (!batch) return wrong('ব্যাচ বাছা হয়নি', 'No batch was chosen');
                const day = date(cell(row, 'day'), us);
                if (day < batch.placed_on) wrong('ব্যাচ শুরুর আগের দিন', 'Before the batch began');
                once(day, cell(row, 'day'));
                if (batch.days.some((d) => d.on === day && d.written)) wrong('এই দিনের লেখা আগে থেকেই আছে', 'This day is already written');
                const [dead, culled, eggs, ate] = [num(row, 'dead', 0) ?? 0, num(row, 'culled', 0) ?? 0, num(row, 'eggs', 0) ?? 0, num(row, 'feed', 3) ?? 0];
                if (ate && !feed) wrong('কোন খাদ্য তা বাছা হয়নি', 'The feed was not chosen');
                const g = o.feedIn === 'bag' ? Math.floor((ate * (feed?.pack ?? bagKg * 1000)) / 1000 + 0.5) : ate;
                span(day);
                return [{ type: 'batch.daily', day, data: { batch_id: batch.id, dead, culled, ...(g && { feed: [{ item_id: feed!.id, g }] }) } }, ...(eggs ? [{ type: 'eggs.collect', day, data: { batch_id: batch.id, good: eggs } }] : [])];
            }
            case 'milk': {
                const day = date(cell(row, 'day'), us), named = cell(row, 'cow');
                const cow = named ? (animals.get(plainWord(named)) ?? wrong(`গাভী পাওয়া যায়নি: ${named}`, `No such cow: ${named}`)) : null;
                const got = (['am', 'pm'] as const).map((session) => [session, num(row, session, 3) ?? 0] as const).filter(([, ml]) => ml > 0);
                if (!got.length) wrong('দুধ লেখা নেই', 'No milk is written');
                if (cow && got.some(([, ml]) => ml > 60000)) wrong('এক বেলায় ৬০ লিটারের বেশি', 'More than 60 litres at once');
                once(`${day} ${cow?.id ?? ''}`, `${cell(row, 'day')} ${named}`);
                if ((s.milk ?? []).some((m) => m.on === day && got.some(([x]) => x === m.session) && (!cow || m.cows[cow.id] !== undefined))) wrong('এই দিনের দুধ আগে থেকেই লেখা আছে', 'The milk of this day is already written');
                span(day);
                for (const [session, ml] of got) {
                    const key = `${day} ${session} ${cow ? 'c' : 't'}`, all = milk.get(key) ?? { lines: [], day, session, cows: [], total: 0 };
                    all.lines.push(line);
                    if (cow) all.cows.push({ animal_id: cow.id, ml });
                    else all.total += ml;
                    milk.set(key, all);
                }
                return [];
            }
            case 'sales': {
                const day = date(cell(row, 'day'), us), sold = known(cell(row, 'what'), soldWords, 'milk')!, note = cell(row, 'note').slice(0, 200);
                const amount = num(row, 'amount', 2), rate = num(row, 'rate', 2);
                if (sold !== 'milk') {
                    if (!amount) wrong('মোট টাকা লেখা নেই', 'The taka in all are not written');
                    return [{ type: 'other.sell', day: span(day), data: { what: sold, amount_p: amount, account: o.account, ...(note && { note }) } }];
                }
                const ml = num(row, 'qty', 3) || wrong('কত লিটার তা লেখা নেই', 'The litres are not written');
                const price = rate ?? (amount ? Math.floor((amount * 1000) / ml + 0.5) : wrong('দর বা মোট টাকা লেখা নেই', 'Neither a rate nor an amount'));
                if (amount !== null && Math.floor((ml * price) / 1000 + 0.5) !== amount) wrong('পরিমাণ × দর মোট টাকার সমান নয়', 'Quantity × rate is not the amount');
                return [{ type: 'milk.sell', day: span(day), data: { ml, price_p: price, account: o.account } }];
            }
        }
    };

    rows.forEach((row, i) => {
        if (i <= head || row.every((c) => c === '')) return;
        try {
            const entries = read(row, i + 1);
            if (entries.length) good.push({ lines: [i + 1], entries });
        } catch (e) {
            if (!(e instanceof Wrong)) throw e;
            bad.push({ line: i + 1, why: e.message });
        }
    });
    for (const m of milk.values()) {
        for (let i = 0; i < Math.max(1, m.cows.length); i += 500)
            good.push({ lines: m.lines, entries: [{ type: 'milk.record', day: m.day, data: { session: m.session, ...(m.cows.length ? { cows: m.cows.slice(i, i + 500) } : { total_ml: m.total }) } }] });
    }
    // The oldest day first, as it would have been written.
    good.sort((a, b) => (a.entries[0].day ?? '').localeCompare(b.entries[0].day ?? ''));
    return { good, bad, days: first === null ? null : [first, last!] };
}
