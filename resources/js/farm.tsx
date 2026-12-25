import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Core, speak, tr, type Lang } from './core';

const base = document.querySelector<HTMLMetaElement>('meta[name=base]')?.content ?? '';
export const url = (path: string) => `${base}/${path.replace(/^\//, '')}`;

// ---- what the server answers

export type Unit = {
    id: string; name: string; type: 'shed' | 'barn' | 'pen'; floor: string | null; length_cm: number | null; width_cm: number | null;
    capacity: number | null; state: string; state_since: string | null; rest_until?: string | null; place: { x: number; y: number; w: number; h: number } | null;
};
export type BatchDay = { on: string; written: boolean; dead?: number; culled?: number; feed_g?: number; water_ml?: number; temp_c10?: number; weight_g?: number; eggs?: number; signs?: Record<string, number>; brood?: string };
export type Figures = {
    age_days: number; placed: number; left: number; dead: number; culled: number; sold?: number; feed_g?: number; avg_g?: number | null; avg_on?: string | null;
    death_x10?: number; fcr_x100?: number | null; epef?: number | null; missing_days?: number;
    costs_p?: Record<string, number>; cost_p?: number; income_p?: number; profit_p?: number; cost_per_kg_p?: number | null; no_loss_price_p?: number | null;
    lay_from?: string | null; rear_p?: number; egg_store?: Record<string, number> | unknown[]; note?: string | null;
};
export type Batch = {
    id: string; unit_id: string; name: string; kind: string; breed: string | null; state: string; placed_on: string; counted_from: string;
    standard_id: number | null; days: BatchDay[]; crowded: boolean; company_id?: string; figures: Figures; plan: Plan | unknown[] | null;
};
export type Plan = { widen?: number[]; light?: { day: number; min: number }[]; light_source?: string | null; lay_months?: number | null; end_p?: number | null; rear_p?: number | null; sell_on?: string | null };
export type Past = { id: string; unit_id: string; name: string; kind: string; breed: string | null; placed_on: string; closed_on: string; hatchery_id: string | null; figures: Figures };
export type BatchPlan = { id: string; unit_id: string | null; kind: string; title: string | null; birds: number; place_on: string; sell_on: string; cost_p?: number | null };
export type Hatch = {
    id: string; species: string; name: string | null; batch_id: string | null; eggs: number; set_on: string; days: number; check_day: number;
    clear: number | null; dead: number | null; hatched: number | null; weak: number | null; checked_on: string | null; hatched_on: string | null;
};
export type Party = { id: string; kind: string; name: string; phone?: string | null; credit_limit_p?: number | null; we_owe_p?: number; owes_us_p?: number; age?: Record<'to30' | 'to60' | 'to90' | 'over90', number> | null };
export type Vaccination = {
    id: string; batch_id: string | null; animal_id: string | null; species: string | null; name: string; way: string | null; due_on: string; until_on: string | null;
    source: string | null; state: 'due' | 'done' | 'skipped'; done_on: string | null;
};
/** Without the right to see health there are only the days of the lock. */
export type Hold = {
    id: string; batch_id: string | null; animal_id: string | null; starts_on: string; last_dose_on: string; meat_days: number | null; milk_days: number | null; egg_days: number | null;
    medicine?: string; reason?: string | null; dose?: string | null; antibiotic?: boolean; advised_by?: string | null; period_source?: string | null; state?: string; vet?: boolean;
};
export type Price = { what: string; low_p: number; high_p: number; on?: string; source?: string; farms?: number };
export type Around = {
    weather: { source: string; days: { on: string; low_c10: number; high_c10: number }[] } | null; market?: Price[]; farmers?: Price[];
    alerts: { id: number; title: string; words?: string | null; on: string; source: string }[]; services: { id: number; name: string; what: string; phone: string | null; upazila: string | null }[];
};
export type Animal = {
    id: string; unit_id: string | null; species: string; sex: string; name: string | null; tag: string | null; breed: string | null;
    born_on: string | null; state: string; state_since: string | null; milk_order: number | null;
    chip: string | null; mother_id: string | null; father: string | null; calved_on: string | null; lactation: number | null;
    group: string | null; lot: string | null; target_g: number | null; target_on: string | null; care?: Care | unknown[] | null; events?: AnimalEvent[]; laps?: Lap[];
    month?: { ml: number; days: number; feed_p?: number; other_p?: number } | null;
};
export type Care = { colostrum_min?: number; navel_on?: string };
export type AnimalEvent = { on: string; kind: string; [k: string]: unknown };
/** The milk after one calving: weeks since then, and the average of a day in each. */
export type Lap = { from: string; weeks: [number, number][] };
export type Service = { id: string; animal_id: string; served_on: string; state: string; ended_on: string | null; sire: string | null; sire_id: string | null; breed: string | null; way: string; technician_id: string | null; cost_p?: number | null };
export type Left = Animal & { income_p?: number };
export type Share = { id: string; about_id: string; until: string };
export type Item = { id: string; kind: string; name: string; pack: number | null; price_p?: number | null; in_store: number; use_per_day: number; maker?: string | null; cold?: boolean; low_qty?: number | null; value_p?: number; expires_on?: string | null };
export type Milking = { on: string; session: 'am' | 'pm'; cows: Record<string, number>; total_ml: number };
export type Person = { id: number; name: string; role: string; phone: string | null; unit_ids: string[] | null; extra: string[] | null; pin: boolean };
export type Waiting = { id: number; type: string; work_date: string; data: Record<string, unknown>; status: string; who: string | null; code: string | null; message: string };
export type FileRow = { id: string; kind: string; unit_id: string | null; batch_id: string | null; animal_id: string | null; about_id?: string | null; work_date: string; note: string | null; part?: 'face' | 'left' | 'right' | null };
export type Sensor = { id: string; name: string; unit_id: string; at: number | null; wrong: 'hot' | 'cold' | 'ammonia' | 'silent' | null; until: string };
export type Grant = { id: string; party_id: string; name: string; sees: string[]; until: string | null; taken: string | null; notes: Record<string, unknown>[] };
export type State = {
    today: string;
    me: { id: number; name: string; role: string; can: string[] };
    farm: { name: string; district?: string | null; upazila?: string | null; sample?: 'shown' | 'own' | null; kinds: string[]; mode: string; settings: Record<string, unknown> | unknown[] | null };
    face?: { name: string; name_en: string; title?: string; title_en?: string; mark?: string; icon: string | null; light: string | null; dark: string | null };
    known?: Record<string, { id: string; name: string; maker: string | null; source: string }[]>;
    channels?: Partial<Record<'sms' | 'whatsapp' | 'email' | 'share', { mode: string; left: number | null }>>;
    help?: string | null; support_until?: number | null; erase_at?: number | null;
    breeds: { kind: string; code: string; name: string }[];
    units?: Unit[]; batches?: Batch[]; animals?: Animal[]; items?: Item[]; milk?: Milking[]; people?: Person[]; past?: Past[]; plans?: BatchPlan[]; hatches?: Hatch[]; vaccinations?: Vaccination[]; vaccine_plans?: { id: number; name: string; source: string; kinds: string[] }[]; holds?: Hold[]; books?: Record<string, Record<string, unknown>[]>; around?: Around; links?: { id: string; name: string; until: string }[]; sensors?: Sensor[]; grants?: Grant[]; may_desk?: boolean; parties?: Party[]; services?: Service[]; calvings?: { id: string; animal_id: string; placenta: string }[]; gone?: Left[]; shares?: Share[]; milk_days?: { on: string }[]; tank_ml?: number; milk_price_p?: number | null; waiting?: Waiting[]; files?: FileRow[];
    standards?: Record<string, { days?: { day: number; weight_g?: number | null; temp_c10?: number | null; light_min?: number | null }[]; source?: string }>;
    purses?: Record<string, number>;
    day?: { on: string; dead: number; culled: number; feed_g: number; eggs: number; milk_ml: number; cost_p?: number; income_p?: number };
};
export type HistoryRow = { id: number; type: string; work_date: string; status: string; who: string | null; user_id: number; at: number; written_at: number | null; data: Record<string, unknown>; may_undo: boolean };

// ---- talking to the server

export const csrf = document.querySelector<HTMLMetaElement>('meta[name=csrf]')?.content ?? '';

export class Trouble extends Error {
    constructor(readonly code: string, message: string) {
        super(message);
    }
}

const noNetwork = () => new Trouble('network', tr('নেট নেই বা সার্ভার সাড়া দিচ্ছে না। যা লিখেছেন তা এখানেই আছে, একটু পরে আবার চাপুন।', 'No network, or the server does not answer. What you wrote is still here. Press again in a moment.'));

export async function call<T>(method: 'GET' | 'POST', path: string, body?: unknown): Promise<T> {
    let answer: Response;
    const form = body instanceof FormData;
    try {
        answer = await fetch(url(`api/v1/${path}`), {
            method,
            credentials: 'same-origin',
            headers: { Accept: 'application/json', 'X-CSRF-TOKEN': csrf, ...(body && !form ? { 'Content-Type': 'application/json' } : {}) },
            body: body ? (form ? body : JSON.stringify(body)) : undefined,
            signal: AbortSignal.timeout(form ? 120000 : 40000),
        });
    } catch {
        throw noNetwork();
    }
    const json = await answer.json().catch(() => null);
    if (answer.ok && json) return json as T;
    const error = json?.error;
    if (error) throw new Trouble(error.code, error.message);
    if (answer.status === 429) throw new Trouble('slow', tr('অনেক অনুরোধ একসঙ্গে গেছে। এক মিনিট পরে আবার চেষ্টা করুন।', 'Too many requests at once. Try again in a minute.'));
    throw answer.status >= 500 || !json ? noNetwork() : new Trouble('http', json.message ?? tr('সার্ভার এটি নিতে পারেনি। পেজটি আবার খুলে চেষ্টা করুন।', 'The server could not take this. Open the page again and try.'));
}

export type Entry = { type: string; data: Record<string, unknown>; day?: string };
export type Answer = { uuid: string; status: 'done' | 'review' | 'refused'; code?: string; message?: string; result?: unknown };

// An entry whose answer never came is sent again under the same id, so that the server counts it once.
const unanswered = new Map<string, string>();

async function send(entries: Entry[], today: string): Promise<Answer[]> {
    const rows = entries.map((e) => {
        const row = { type: e.type, work_date: e.day ?? today, data: e.data };
        const key = JSON.stringify(row);
        const uuid = unanswered.get(key) ?? crypto.randomUUID();
        unanswered.set(key, uuid);
        return { key, row: { uuid, ...row } };
    });
    const answers: Answer[] = [];
    for (let i = 0; i < rows.length; i += 100) {
        const part = rows.slice(i, i + 100);
        answers.push(...(await call<{ answers: Answer[] }>('POST', 'entries', { entries: part.map((r) => r.row) })).answers);
        part.forEach((r) => unanswered.delete(r.key));
    }
    return answers;
}

/** Many entries whose ids are known beforehand, a part at a time. Sent again after a failure they count once. */
export async function sendAll(rows: { uuid: string; type: string; work_date: string; data: Record<string, unknown> }[], from: number, took: (answers: Answer[]) => void): Promise<void> {
    for (let i = from; i < rows.length; i += 50) took((await call<{ answers: Answer[] }>('POST', 'entries', { entries: rows.slice(i, i + 50) })).answers);
}

// ---- choices of this computer

export type Choices = { lang: Lang; look: 'system' | 'day' | 'night'; size: 'normal' | 'large'; narrow: boolean; feeds: Record<string, string>; prices?: Record<string, number>; groupFeed?: Record<string, number>; weighBy?: 'tape' | 'scale'; inch?: boolean; salePlace?: string; salePhone?: string };
const usual: Choices = { lang: 'bn', look: 'system', size: 'normal', narrow: innerWidth < 900, feeds: {} };

function readChoices(): Choices {
    try {
        return { ...usual, ...JSON.parse(localStorage.getItem('farm-choices') ?? '{}') };
    } catch {
        return usual;
    }
}

// ---- the farm

export type Farm = {
    s: State;
    choices: Choices;
    choose: (c: Partial<Choices>) => void;
    can: (ability: string) => boolean;
    /** Birds, cattle: what this farm keeps decides which words and pages there are. */
    desk: boolean;
    birds: boolean;
    cattle: boolean;
    has: (extra: string) => boolean;
    setting: <T>(name: string, otherwise: T) => T;
    /** Sends entries and brings the new state. A refusal is thrown with its reason, so a form can show it and stay open. */
    write: (entries: Entry | Entry[], said?: string) => Promise<Answer[]>;
    /** The same for many entries at once: each has its own answer, and none is thrown. */
    submit: (entries: Entry[]) => Promise<Answer[]>;
    reload: () => Promise<void>;
    tell: (words: string) => void;
    trouble: Trouble | null;
};

const Context = createContext<Farm | null>(null);
export const useFarm = () => useContext(Context)!;

export function FarmProvider({ children, loading, closed }: { children: ReactNode; loading: ReactNode; closed: (t: Trouble, again: () => void) => ReactNode }) {
    const [state, setState] = useState<State | null>(null);
    const [trouble, setTrouble] = useState<Trouble | null>(null);
    const [choices, setChoices] = useState(readChoices);
    const [note, setNote] = useState<{ words: string; at: number } | null>(null);
    const asked = useRef(0);

    speak(choices.lang);

    const reload = useCallback(async () => {
        const mine = ++asked.current;
        try {
            const got = await call<State>('GET', 'state');
            // An older answer that comes late does not replace a newer one.
            if (mine !== asked.current) return;
            Core.use(got);
            setState(got);
            setTrouble(null);
        } catch (e) {
            if (mine === asked.current && e instanceof Trouble) setTrouble(e);
        }
    }, []);

    useEffect(() => {
        void reload();
        const seen = () => document.visibilityState === 'visible' && void reload();
        const every = setInterval(seen, 60000);
        document.addEventListener('visibilitychange', seen);
        window.addEventListener('online', seen);
        return () => {
            clearInterval(every);
            document.removeEventListener('visibilitychange', seen);
            window.removeEventListener('online', seen);
        };
    }, [reload]);

    useEffect(() => {
        const root = document.documentElement;
        const dark = matchMedia('(prefers-color-scheme: dark)');
        const paint = () => {
            root.dataset.look = choices.look === 'system' ? (dark.matches ? 'night' : 'day') : choices.look;
        };
        paint();
        root.lang = choices.lang;
        root.dataset.size = choices.size;
        dark.addEventListener('change', paint);
        return () => dark.removeEventListener('change', paint);
    }, [choices]);

    useEffect(() => {
        if (!note) return;
        const gone = setTimeout(() => setNote(null), 5000);
        return () => clearTimeout(gone);
    }, [note]);

    const farm = useMemo<Farm | null>(() => {
        if (!state) return null;
        const { birds, cattle } = Core.kinds();
        const settings = (Array.isArray(state.farm.settings) ? {} : (state.farm.settings ?? {})) as Record<string, unknown>;
        const submit = async (entries: Entry[]) => {
            const answers = await send(entries, state.today);
            await reload();
            return answers;
        };
        const tell = (words: string) => setNote({ words, at: Date.now() });
        return {
            s: state,
            choices,
            choose: (c) =>
                setChoices((old) => {
                    const now = { ...old, ...c };
                    localStorage.setItem('farm-choices', JSON.stringify(now));
                    return now;
                }),
            can: (a) => state.me.can.includes(a),
            desk: state.farm.kinds.includes('desk'),
            birds: state.farm.kinds.some((k) => birds.includes(k)),
            cattle: state.farm.kinds.some((k) => cattle.includes(k)),
            has: (extra) => state.farm.mode !== 'easy' || ((settings.extras as string[] | undefined) ?? []).includes(extra),
            setting: <T,>(name: string, otherwise: T) => (settings[name] as T | null | undefined) ?? otherwise,
            submit,
            write: async (entries, said) => {
                const answers = await submit(Array.isArray(entries) ? entries : [entries]);
                const refused = answers.find((a) => a.status === 'refused');
                if (refused) throw new Trouble(refused.code ?? 'refused', refused.message ?? tr('লেখা নেওয়া হয়নি', 'Not taken'));
                const review = answers.find((a) => a.status === 'review');
                tell(review ? (review.message ?? tr('মালিকের সিদ্ধান্তের অপেক্ষায় রাখা হয়েছে', 'Kept until the owner decides')) : (said ?? tr('সেভ হয়েছে', 'Saved')));
                return answers;
            },
            reload,
            tell,
            trouble,
        };
    }, [state, choices, trouble, reload]);

    if (!farm) return trouble ? closed(trouble, () => void reload()) : loading;
    return (
        <Context value={farm}>
            {children}
            <div className="note" role="status" aria-live="polite">
                {note && <span key={note.at}>{note.words}</span>}
            </div>
        </Context>
    );
}

// ---- small questions about the farm that several pages ask

export const dayOf = (b: Batch, on: string) => b.days.find((d) => d.on === on);
export const unitOf = (s: State, id: string | null) => s.units?.find((u) => u.id === id);
/** An empty map comes from PHP as a list. */
export const planOf = (b: Batch): Plan => (b.plan && !Array.isArray(b.plan) ? b.plan : {}) as Plan;
export const eggStore = (b: Batch) => (Array.isArray(b.figures.egg_store) ? {} : (b.figures.egg_store ?? {})) as Record<string, number>;
/** Flocks that lay, or are kept for it. */
export const laying = (batches: Batch[] | undefined) => (batches ?? []).filter((b) => b.kind === 'layer' || !!b.figures.lay_from);
export const feedsOf = (s: State) => (s.items ?? []).filter((i) => i.kind === 'feed').sort((a, b) => b.use_per_day - a.use_per_day);
export const animalName = (a: Pick<Animal, 'name' | 'tag'>) => a.name || (a.tag ? tr(`ট্যাগ ${a.tag}`, `Tag ${a.tag}`) : '–');
/** An empty map comes from PHP as a list. */
export const careOf = (a: Animal): Care => (a.care && !Array.isArray(a.care) ? a.care : {}) as Care;
/** Males of the farm that may serve her. */
export const malesFor = (s: State, a: Animal) => (s.animals ?? []).filter((b) => b.sex === 'm' && b.state !== 'calf' && b.species === a.species);

export function heldNow(s: State, about: { batch?: string; animal?: string }): boolean {
    return ['meat', 'milk', 'egg'].some((p) => Core.holds(p, s.today, about).length > 0);
}

export function animalIcon(a: { species: string; state: string; sex: string }): string {
    if (a.species !== 'cow') return `farm/${a.species}`;
    if (a.state === 'calf' || a.state === 'heifer') return `farm/${a.state}`;
    return a.state === 'bull' || a.sex === 'm' ? 'farm/bull' : 'farm/cow';
}

export function milkOn(s: State, animal: string, on: string, session?: 'am' | 'pm'): number | null {
    const all = (s.milk ?? []).filter((m) => m.on === on && (!session || m.session === session) && m.cows[animal] !== undefined).map((m) => m.cows[animal]);
    return all.length ? all.reduce((a, b) => a + b, 0) : null;
}
