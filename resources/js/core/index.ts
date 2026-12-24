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
    compare: (what: 'hatchery' | 'feed', kind: string) => ask<{ rows: CompareRow[]; enough: boolean; least: number }>('compare', what, kind),
    plan: (kind: string, sellOn: string, birds: number, days: number | null) =>
        ask<{ days: number | null; batches: number; place_on: string | null; late: boolean; each_p: number | null; cost_p: number | null }>('plan', kind, sellOn, birds, days),
    feasts: () => ask<{ what: string; on: string; name: string }[]>('feasts'),
    grades: () => ask<{ id: string; words: string }[]>('grades'),
    eggUnits: () => ask<Record<string, number>>('eggUnits'),
    eggs: (batch: unknown, price: number | null) => ask<EggBook>('eggs', batch, price),
    hours: (min: number) => ask<string>('hours', min),
    hatchings: () => ask<{ id: string; words: string; days: number }[]>('hatchings'),
    hatch: (h: unknown) => ask<{ check_on: string; out_on: string; fertile_x10: number | null; of_all_x10: number | null; of_fertile_x10: number | null; left: number }>('hatch', h),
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
    qr: (text: string) => ask<string[]>('qr', text),
};

export type Task = { task: string; kind: string; due_on: string; time?: string | null; about?: string | null };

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
export type CompareRow = { name: string; batches: number; enough: boolean; fcr_x100: number | null; death_x10: number | null; profit_each_p: number | null };
export type EggBook = {
    rate: { on: string; eggs: number; alive_x10: number; start_x10: number | null } | null;
    weeks: { week: number; x10: number | null; standard_x10: number | null }[];
    cost: { days: number; eggs: number; feed_p: number; other_p: number; rear_p: number | null; rear_all_p: number; each_p: number | null; feed_each_p: number | null } | null;
    lots: { grade: string; on: string | null; n: number }[];
    cull: { income_p: number; feed_p: number; days: number | null; words: string } | null;
    light: { now_min: number | null; next_min: number | null; next_on: string | null } | null;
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
