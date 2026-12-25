// The calculations and the words of the phone app, compiled from Dart by tools/web_core.sh. Nothing of it is written again here.
import './core.js';

declare global {
    function farmCore(name: string, args: string): string;
}

function ask<T>(name: string, ...args: unknown[]): T {
    return JSON.parse(farmCore(name, JSON.stringify(args))) as T;
}

export type Lang = 'bn' | 'en';
let lang: Lang = 'bn';

export function speak(to: Lang): void {
    lang = to;
    ask('bangla', to === 'bn');
}

/** The same words in both languages, side by side where they are used, so that neither is forgotten. */
export const tr = (bangla: string, english: string): string => (lang === 'bn' ? bangla : english);

export type Words = { icon: string; title: string; under: string | null };
export type FlockDay = { day: number; grams: number; weighed: boolean; fcr_x100: number | null };

/** What is taught about one piece of work: its steps in their order. */
export type Lesson = { id: number; title: string; steps: string[] };

export const Core = {
    use: (state: unknown) => ask<null>('use', state),
    calc: <T = number>(fn: string, input: Record<string, unknown>) => ask<T>('calc', fn, input),
    ratio: (top: number[], bottom: number[]) => ask<number>('ratio', top, bottom),
    addDays: (day: string, n: number) => ask<string>('addDays', day, n),
    missing: (batch: unknown) => ask<string[]>('missing', batch),
    holds: (product: string, date: string, about: { batch?: string; animal?: string }) =>
        ask<Record<string, unknown>[]>('holds', product, date, about.batch ?? null, about.animal ?? null),
    flock: (batch: unknown) => ask<FlockDay[]>('flock', batch),
    earlier: (batch: unknown) => ask<{ name: string; figures: { weights?: [number, number][] } } | null>('earlier', batch),
    keepGuess: (batch: unknown) => ask<KeepInput>('keepGuess', batch),
    keep: (batch: unknown, input: KeepInput) => ask<Keep | null>('keep', batch, input),
    signs: () => ask<{ id: string; words: string; icon: string }[]>('signs'),
    deaths: (batch: string | null, back = 30) => ask<Deaths>('deaths', batch, back),
    broods: () => ask<{ id: string; words: string; means: string; dots: [number, number][] }[]>('broods'),
    how: (batch: unknown) => ask<{ key: string; name: string; say: string; lines: { what: string; value: string }[]; rule: string }[]>('how', batch),
    card: (batch: unknown) => ask<Card>('card', batch),
    compare: (what: CompareBy, kind: string) => ask<{ rows: CompareRow[]; enough: boolean; least: number }>('compare', what, kind),
    plan: (kind: string, sellOn: string, birds: number, days: number | null) =>
        ask<{ days: number | null; batches: number; place_on: string | null; late: boolean; each_p: number | null; cost_p: number | null }>('plan', kind, sellOn, birds, days),
    feasts: () => ask<{ what: string; on: string; name: string }[]>('feasts'),
    grades: () => ask<{ id: string; words: string }[]>('grades'),
    eggUnits: () => ask<Record<string, number>>('eggUnits'),
    eggs: (batch: unknown, price: number | null) => ask<EggBook>('eggs', batch, price),
    hours: (min: number) => ask<string>('hours', min),
    hatchings: () => ask<{ id: string; words: string; days: number }[]>('hatchings'),
    hatch: (h: unknown) => ask<{ check_on: string; out_on: string; fertile_x10: number | null; of_all_x10: number | null; of_fertile_x10: number | null; left: number }>('hatch', h),
    rules: (species: string) => ask<{ cycle: number | null; gestation: number | null; dry: number | null; check: number | null; wait: number }>('rules', species),
    turn: (animal: unknown) => ask<Turn>('turn', animal),
    groups: () => ask<Group[]>('groups'),
    groupNames: () => ask<{ id: string; words: string; icon: string }[]>('groupNames'),
    mlPerDay: (animal: string) => ask<number | null>('mlPerDay', animal),
    barn: () => ask<Barn>('barn'),
    /** How this male is related to her, in words, or null when nothing is known. */
    kin: (cow: unknown, sire: string | null, sireId: string | null) => ask<string | null>('kin', cow, sire, sireId),
    growth: (animal: unknown) => ask<Growth>('growth', animal),
    lots: () => ask<Lot[]>('lots'),
    where: (back: number) => ask<MilkWay>('where', back),
    profits: () => ask<Profit[]>('profits'),
    milkTests: () => ask<{ on: string; own: MilkTest | null; centre: MilkTest | null; sold_ml: number | null; fat_gap_x100: number | null }[]>('milkTests'),
    life: (animal: unknown) => ask<{ on: string; icon: string; title: string; under: string | null }[]>('life', animal),
    service: (state: string) => ask<string>('service', state),
    byTag: (text: string) => ask<string | null>('byTag', text),
    tagMark: () => ask<string>('tagMark'),
    rump: (x100: number) => ask<[number, number][]>('rump', x100),
    cow: () => ask<CowWords>('cow'),
    tasks: () => ask<(Task & Words)[]>('tasks'),
    evening: () => ask<string>('evening'),
    entry: (type: string, data: unknown) => ask<Words>('entry', type, data),
    expense: (kind: string) => ask<string>('expense', kind),
    expenses: () => ask<string[]>('expenses'),
    purse: (name: string) => ask<string>('purse', name),
    shed: (state: string) => ask<string>('shed', state),
    animal: (state: string) => ask<string>('animal', state),
    role: (role: string) => ask<string>('role', role),
    kind: (kind: string) => ask<{ name: string; icon: string }>('kind', kind),
    kinds: () => ask<{ birds: string[]; cattle: string[] }>('kinds'),
    formMay: (type: string) => ask<boolean>('formMay', type),
    formTitle: (type: string) => ask<{ title: string; icon: string; words: string | null }>('formTitle', type),
    formFill: (type: string, id: string) => ask<Json>('formFill', type, id),
    formStart: (type: string, given: Json) => ask<Json>('formStart', type, given),
    form: (type: string, answers: Json) => ask<FormNow>('form', type, answers),
    formData: (type: string, answers: Json, id: string) => ask<Json>('formData', type, answers, id),
    word: (key: string, value: string) => ask<string>('word', key, value),
    nutrients: () => ask<{ id: string; words: string }[]>('nutrients'),
    /** So much of a thing in the store, in the unit in which it is counted. */
    amount: (item: string | null, qty: number) => ask<string>('amount', item, qty),
    shelves: () => ask<{ shelf: string; title: string; books: ShelfBook[] }[]>('shelves'),
    records: (kind: string) => ask<(Row & { record: BookRecord })[]>('records', kind),
    recordNext: (r: BookRecord) => ask<{
        next: { icon: string; words: string; type: string; given: Json }[]; again: Json | null; ends: boolean; paid: { title: string; under: string; value: string }[]; text: string | null;
        contract: CompareLine[] | null;
        portions: { animal_id: string; g: number | null; morning_g?: number | null; lines: { name: string; g: number }[] }[] | null;
    }>('recordNext', r),
    grantParts: () => ask<{ id: string; title: string; about: string }[]>('grantParts'),
    grantNote: (n: unknown) => ask<Row>('grantNote', n),
    clients: () => ask<Client[]>('clients'),
    reminder: (party: unknown) => ask<string>('reminder', party),
    vaccine: (v: unknown) => ask<Row & { vials: { item_id: string; n: number }[] }>('vaccine', v),
    /** The first day on which each may be sold again; null is not known. */
    medicine: (h: unknown) => ask<Row & { free: Record<'meat' | 'milk' | 'egg', string | null> }>('medicine', h),
    looks: (what: string[]) => ask<string[]>('looks', what),
    ahead: (days: number) => ask<AheadOf>('ahead', days),
    /** Who is answerable for what is still to be done (F135). */
    others: (rows: OtherRow[]) => ask<{ icon: string; kind: string; title: string; own: string; others: string; better: boolean | null }[]>('others', rows),
    examples: () => ask<string[]>('examples'),
    answer: (text: string) => ask<{ title: string; words: string; vet: boolean; lines: { icon: string; title: string; under: string | null; value: string }[] }>('answer', text),
    learn: (type: string) => ask<Lesson[]>('learn', type),
    lessons: () => ask<{ topic: string; icon: string; title: string; lessons: Lesson[] }[]>('lessons'),
    reports: () => ask<{ kinds: { id: string; icon: string; title: string; about: string }[]; spans: { words: string; from: string; to: string }[]; weekdays: string[] }>('reports'),
    duty: () => ask<{ name: string; under: string; value: string; open: number; late: number }[]>('duty'),
    watch: () => ask<{ loss_p: number; lines: WatchLine[] }>('watch'),
    whatIfs: () => ask<WhatIf[]>('whatIfs'),
    whatIf: (d: WhatIf, feedUpP: number, priceDownP: number) => ask<{ base_p: number; profit_p: number; change_p: number; floor_p: number | null } | null>('whatIf', d, feedUpP, priceDownP),
    calendar: (days: number) => ask<{ on: string; what: string; icon: string; title: string }[]>('calendar', days),
    yearAgo: <T>() => ask<T[]>('yearAgo'),
    books: (statement: unknown, lines: unknown) => ask<{ same: number; ours: { on: string; p: number }[]; theirs: { on: string; p: number }[]; difference_p: number }>('books', statement, lines),
    /** Null when no ingredient has values and a price. A null among `fails` means that no ingredient has all the values. */
    mix: (limits: unknown) => ask<{ grams: Record<string, number>; kg_p: number; holds: Record<string, number>; fails: (string | null)[]; unknown: string[] } | null>('mix', limits),
    moneyLine: (grade: string) => ask<string>('moneyLine', grade),
    around: (price: unknown) => ask<{ what: string; each: string; price: string; old: boolean }>('around', price),
    /** Why so many more do not fit into the size of the package, or null. */
    room: (what: 'birds' | 'cattle' | 'batches', more: number) => ask<string | null>('room', what, more),
    sensor: (s: unknown) => ask<Row>('sensor', s),
    /** What the device has to send, to pass on to the one who sets it up. */
    sensorSetup: (url: string, key: string) => ask<string>('sensorSetup', url, key),
    qr: (text: string) => ask<string[]>('qr', text),
};

export type Json = Record<string, unknown>;
export type Question = {
    key: string; title: string; kind: string; must: boolean; unit: string; places: number; icon: string | null; hint: string | null; of: string | null;
    choices: { value: string; words: string; icon: string | null }[]; lines: Question[]; rows?: Question[][];
};
export type FormNow = { type: string; icon: string; title: string; words: string | null; dated: boolean; asks: Question[]; lacks: string | null; notes: { stop: boolean; words: string }[] };
export type CompareLine = { name: string; ours: string | null; theirs: string | null; difference: string | null };
/** A farm that lets this desk look. What the farmer did not allow is not there at all. */
export type Client = {
    id: string; name: string; district?: string | null; upazila?: string | null; until: string | null; soon: boolean; feed_words: string | null; debt: string | null; owes_us_p?: number; feed?: { g: number; days: number | null };
    batches?: { id: string; name: string; kind: string; age_days: number; left: number; fcr_x100?: number | null; sell_on?: string | null; words: string[] }[];
};
export type Row = { icon: string; title: string; under: string | null; value: string | null };
export type ShelfBook = { book: string; icon: string; title: string; about: string; type: string };
export type BookRecord = { id: string; kind: string; on: string; open: boolean; note?: string | null } & Json;
export type AheadOf = {
    days: number; cash_p: number; end_p: number; low_p: number; low_on: string | null; short_on: string | null; we_owe_p: number; owes_us_p: number;
    moves: { on: string; p: number; what: string }[]; needs: { item_id: string; name: string; buy: number; packs: number | null; cost_p: number | null; on: string }[];
};

export type OtherRow = { kind: string; figure: string; own: number; others: number };
export type Task = { task: string; kind: string; due_on: string; time?: string | null; about?: string | null; from?: string; to?: string };

export type KeepInput = Partial<Record<'birds' | 'avg_g' | 'gain_g' | 'feed_g' | 'feed_price_p' | 'other_p' | 'death_100k' | 'price_p' | 'step_p', number | null>> & { weighed_on?: string | null };
export type Keep = {
    rows: { day: number; on: string; gain_p: number; sum_p: number; avg_g: number; price_p: number; held: boolean }[];
    best_free: number | null; held: boolean; unknown: boolean; value_p: number; verdict: 'loss' | 'even' | 'profit' | null; words: string;
};
export type Deaths = {
    dead: number;
    signs: { sign: string; n: number; x10: number }[];
    sheds: { batch_id: string; dead: number; signs: Record<string, number>; days: { on: string; dead: number; signs: Record<string, number> }[] }[];
};
export type Card = {
    lines: { key: string; name: string; value: number; before: number | null; better: boolean | null; say: string; say_before: string | null }[];
    earlier: number; costs: { kind: string; p: number; x10: number }[]; next: string[];
};
export type CompareBy = 'hatchery' | 'feed' | 'shed' | 'season';
export type WatchLine = { key: string; to: 'batch' | 'animal' | 'herd' | 'milk' | 'store' | 'party'; id: string | null; icon: string; title: string; under: string; loss_p: number; stuck_p?: number };
export type WhatIf = { id: string; what: 'meat' | 'eggs' | 'milk'; name: string; days: number; got_p: number | null; spent_p: number | null; qty: number | null; feed_g: number | null; feed_price_p: number | null; price_p: number | null };
export type CompareRow = { key: string; name: string; batches: number; enough: boolean; fcr_x100: number | null; death_x10: number | null; profit_each_p: number | null };
export type EggBook = {
    rate: { on: string; eggs: number; alive_x10: number; start_x10: number | null } | null;
    weeks: { week: number; x10: number | null; standard_x10: number | null }[];
    cost: { days: number; eggs: number; feed_p: number; other_p: number; rear_p: number | null; rear_all_p: number; each_p: number | null; feed_each_p: number | null } | null;
    lots: { grade: string; on: string | null; n: number }[];
    cull: { income_p: number; feed_p: number; days: number | null; words: string } | null;
    light: { now_min: number | null; next_min: number | null; next_on: string | null } | null;
};

export type Turn = {
    since: number | null; served_on: string | null; served_day: number | null; service_id: string | null; service_state: string | null; pregnant: boolean;
    calving_on: string | null; days_left: number | null; dry_on: string | null; return_on: string | null; check_on: string | null; heat_on: string | null; last_heat: string | null;
    open: number | null; lost: number | null; goal: number | null; wait: number; gestation: number | null; dry: number | null; cycle: number | null;
    standing: string; words: string; group: string; group_name: string;
};
export type Group = { group: string; name: string; icon: string; animals: string[]; ml: number };
export type Result = { name: string; served: number; took: number; not: number; x10: number | null; few: boolean };
export type Barn = {
    late: { id: string; name: string; open: number; lost: number; loss_p: number | null }[]; day: { p: number; own: boolean } | null; repeats: { id: string; name: string; times: number }[];
    sires: Result[]; hands: Result[]; males: { id: string; name: string; species: string; lot: string | null; served: number; took: number; not: number }[];
};
export type Growth = {
    last_g: number | null; last_on?: string; guess?: boolean; weights?: [string, number, boolean][]; gain_g?: number | null; gain_all_g?: number | null; stalled?: boolean;
    kg_cost_p?: number | null; target_g?: number | null; target_on?: string | null; days_left?: number | null; more_g?: number | null; need_g?: number | null; expect_g?: number | null;
};
export type Lot = { lot: string; target_on: string | null; target_g: number | null; days_left: number | null; animals: ({ id: string; name: string } & Growth)[] };
export type MilkWay = Record<'sold' | 'calf' | 'home' | 'wasted' | 'held' | 'milked' | 'unexplained', number> & { tank: number | null };
export type Profit = { id: string; name: string; ml: number; feed_p: number; other_p: number; milk_p: number | null; profit_p: number | null };
export type MilkTest = { fat_x100?: number | null; snf_x100?: number | null; density_x10?: number | null; temp_c10?: number | null; ml?: number | null };
export type CowWords = {
    signs: { id: string; words: string }[]; eases: { id: string; words: string }[]; quarters: { id: string; words: string }[];
    marks: { mark: number | null; words: string; means: string }[]; scores: string[]; prepare: string[]; drying: string[];
};

export const Say = {
    number: (n: number) => ask<string>('number', n),
    digits: (text: string) => ask<string>('digits', text),
    fixed: (value: number, places: number) => ask<string>('fixed', value, places),
    /** Whole taka, for what is an estimate or stands beside many others. */
    about: (paisa: number) => ask<string>('taka', Core.ratio([paisa], [100]) * 100, true),
    taka: (paisa: number, short = true) => ask<string>('taka', paisa, short),
    days: (n: number) => ask<string>('days', n),
    date: (day: string) => ask<string>('date', day),
    weekday: (day: string) => ask<string>('weekday', day),
    when: (day: string) => ask<string>('when', day),
    clock: (time: string) => ask<string>('clock', time),
    /** Dhaka, whatever the computer is set to. */
    time: (seconds: number) => ask<string>('clock', new Date((seconds + 6 * 3600) * 1000).toISOString().slice(11, 16)),
};

export const Units = {
    feed: (g: number, pack?: number | null) => ask<string>('feed', g, pack ?? null),
    feedG: (unit: string, pack?: number | null) => ask<number>('feedG', unit, pack ?? null),
    feedUnit: () => ask<string>('feedUnit'),
    feedName: (unit: string) => ask<string>('feedName', unit),
    eggUnit: () => ask<string>('eggUnit'),
    eggName: (unit: string) => ask<string>('eggName', unit),
    egg: (n: number) => ask<string>('egg', n),
    kg: (g: number) => ask<string>('kg', g),
    litre: (ml: number) => ask<string>('litre', ml),
};
