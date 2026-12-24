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

export const Say = {
    number: (n: number) => ask<string>('number', n),
    digits: (text: string) => ask<string>('digits', text),
    fixed: (value: number, places: number) => ask<string>('fixed', value, places),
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
    kg: (g: number) => ask<string>('kg', g),
    litre: (ml: number) => ask<string>('litre', ml),
};
