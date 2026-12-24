import { useEffect, useMemo, useState } from 'react';
import { flockFields, grams, milkEntries, newDay, places, readCell, rightDay, type Changed, type FlockField, type MilkData } from '../book';
import { Core, Say, Units, tr } from '../core';
import { animalName, call, dayOf, feedsOf, Trouble, unitOf, useFarm, type Batch, type Entry, type Farm, type HistoryRow } from '../farm';
import { AnimalForm, MilkForm, PlaceForm } from '../forms';
import { Grid, type Cell } from '../Grid';
import { plainFixed } from '../numbers';
import { Band, Button, cx, Empty, Pick, TextField, useOpen } from '../parts';
import { guard, Link } from '../route';

// What is typed stays while other pages are looked at, until it is saved or thrown away.
type Edits = Record<string, string>;
const drafts: { flock: Edits; milk: Edits } = { flock: {}, milk: {} };
const unsaved = () => Object.keys(drafts.flock).length + Object.keys(drafts.milk).length > 0;

function useDraft(which: 'flock' | 'milk') {
    const [edits, set] = useState(drafts[which]);
    const change = (next: Edits) => {
        drafts[which] = next;
        guard(unsaved());
        set(next);
    };
    return [edits, change] as const;
}

export function BookPage() {
    const { s, birds, cattle } = useFarm();
    const open = useOpen();
    const both = birds && cattle;
    const [which, setWhich] = useState<'flock' | 'milk'>(birds ? 'flock' : 'milk');
    const [days, setDays] = useState(30);
    const batches = s.batches ?? [];
    const cows = (s.animals ?? []).filter((a) => a.state === 'milking');
    const milk = which === 'milk';
    return (
        <div className="page book">
            <Band title={tr('খাতা', 'The book')} icon={milk ? 'farm/milk-can' : 'ui/note-pencil'} dairy={milk}
                under={tr('ঘরে লিখুন, অথবা Excel থেকে কপি করে বসান। সেভ না করা পর্যন্ত কিছু বদলাবে না।', 'Write into the cells, or paste from a spreadsheet. Nothing changes until you save.')}
                actions={
                    <>
                        {both && <Pick chosen={[which]} onPick={setWhich} choices={[{ value: 'flock', words: tr('শেড', 'Sheds'), icon: 'farm/shed' }, { value: 'milk', words: tr('দুধ', 'Milk'), icon: 'farm/milk-can' }]} />}
                        {!milk && <Pick chosen={[days]} onPick={setDays} choices={[7, 30, 60].map((n) => ({ value: n, words: Say.days(n) }))} />}
                    </>
                } />
            {milk ? (
                cows.length ? <MilkBook key="milk" /> : (
                    <div className="panel">
                        <Empty icon="farm/milk-can" title={tr('দুধের গাভী যোগ করা নেই', 'No cow in milk yet')} words={tr('গাভী যোগ করলে ১৪ দিনের দুধ এখানে একসঙ্গে লেখা যাবে।', 'Add your cows to write 14 days of milk here at once.')}>
                            <Button kind="main" icon="ui/plus" onClick={() => open(<AnimalForm />)}>{tr('গাভী যোগ করুন', 'Add a cow')}</Button>
                        </Empty>
                    </div>
                )
            ) : batches.length ? (
                <FlockBook key={days} length={days} />
            ) : (
                <div className="panel">
                    <Empty icon="farm/chick" title={tr('এখন কোনো ব্যাচ চলছে না', 'No batch is running')} words={tr('বাচ্চা তুললে প্রতিদিনের হিসাবের ছক এখানে আসবে।', 'Put chicks in, and the table of their days comes here.')}>
                        <Button kind="main" icon="farm/chick" onClick={() => open(<PlaceForm />)}>{tr('বাচ্চা তুলুন', 'Put chicks in')}</Button>
                    </Empty>
                </div>
            )}
        </div>
    );
}

const titles = (): Record<FlockField, string> => ({
    dead: tr('মরেছে', 'Died'), culled: tr('বাতিল', 'Culled'), feed: `${tr('খাদ্য', 'Feed')}, ${Units.feedName(Units.feedUnit())}`, water: tr('পানি, লি', 'Water, l'), temp: tr('°সে', '°C'),
});

/** Which feed the numbers of a shed mean, and how many grams one unit of it is. */
function feedOf(farm: Farm, batch: string) {
    const feeds = feedsOf(farm.s);
    const item = feeds.find((f) => f.id === farm.choices.feeds[batch]) ?? feeds[0];
    return item ? { item: item.id, name: item.name, each: Units.feedG(Units.feedUnit(), item.pack) } : null;
}

function FlockBook({ length }: { length: number }) {
    const farm = useFarm();
    const { s, can, setting, choices, choose } = farm;
    const [edits, setEdits] = useDraft('flock');
    const [chosen, setChosen] = useState<string[] | null>(null);
    const all = s.batches!;
    const shown = all.filter((b) => !chosen || chosen.includes(b.id));
    const days = useMemo(() => Array.from({ length }, (_, i) => Core.addDays(s.today, i - length + 1)), [s.today, length]);
    const feeds = Object.fromEntries(all.map((b) => [b.id, feedOf(farm, b.id)]));
    const cols = shown.flatMap((b) => flockFields.map((f) => ({ b, f })));
    const words = titles();
    const key = (b: Batch, day: string, f: FlockField) => `${b.id}|${day}|${f}`;

    const stood = (b: Batch, day: string, f: FlockField): string => {
        const d = dayOf(b, day);
        if (!d) return '';
        if (f === 'water') return d.water_ml == null ? '' : plainFixed(d.water_ml, 3);
        if (f === 'temp') return d.temp_c10 == null ? '' : plainFixed(d.temp_c10, 1);
        if (!d.written) return '';
        if (f === 'feed') return d.feed_g && feeds[b.id] ? plainFixed(Core.ratio([d.feed_g, 1000], [feeds[b.id]!.each]), 3) : d.feed_g ? '' : '0';
        return String(d[f] ?? 0);
    };
    const textOf = (b: Batch, day: string, f: FlockField) => edits[key(b, day, f)] ?? stood(b, day, f);
    const closed = (b: Batch, day: string, f: FlockField) =>
        day < (b.counted_from > b.placed_on ? b.counted_from : b.placed_on) || !can('daily') || (f === 'feed' && !feeds[b.id]) || (!!dayOf(b, day)?.written && day !== s.today && !can('accept'));
    const least: Record<FlockField, number> = { dead: 5, culled: 5, feed: 2000, water: 20000, temp: 9999 };
    const mark = (b: Batch, day: string, f: FlockField, text: string): 'bad' | 'watch' | undefined => {
        const now = readCell(text, places[f]);
        if (!now.ok) return 'bad';
        if (now.value === null || f === 'temp') return undefined;
        const last = readCell(textOf(b, Core.addDays(day, -1), f), places[f]).value;
        return Core.calc<boolean>('unusual', { value: now.value, yesterday: last, times: setting('unusual_times', 3), least: least[f] }) ? 'watch' : undefined;
    };
    const cell = (row: number, col: number): Cell => {
        const { b, f } = cols[col];
        const day = days[row];
        const edited = key(b, day, f) in edits;
        const text = textOf(b, day, f);
        const shut = closed(b, day, f);
        const written = dayOf(b, day)?.written;
        return { text, closed: shut, edited, missing: !shut && !written && !edited && f !== 'water' && f !== 'temp' && day < s.today, mark: edited ? mark(b, day, f, text) : undefined };
    };
    const edit = (changes: { row: number; col: number; text: string }[]) => {
        const next = { ...edits };
        for (const c of changes) {
            const { b, f } = cols[c.col];
            const k = key(b, days[c.row], f);
            // Back to what stood there is no change, in whichever digits it is written.
            const now = readCell(c.text, places[f]);
            const was = readCell(stood(b, days[c.row], f), places[f]);
            if (now.ok && now.value === was.value) delete next[k];
            else next[k] = c.text;
        }
        setEdits(next);
    };

    const rows = new Map<string, { b: Batch; day: string; c: Changed }>();
    let bad = 0;
    let watch = 0;
    for (const [k, text] of Object.entries(edits)) {
        const [id, day, f] = k.split('|') as [string, string, FlockField];
        const b = all.find((x) => x.id === id);
        if (!b) continue;
        const m = mark(b, day, f, text);
        if (m === 'bad') bad++;
        if (m === 'watch') watch++;
        const row = rows.get(`${id}|${day}`) ?? { b, day, c: {} };
        row.c[f] = readCell(text, places[f]).value;
        rows.set(`${id}|${day}`, row);
    }
    const list = [...rows.values()];
    const fixes = list.filter((r) => dayOf(r.b, r.day)?.written);

    const save = async (why: string): Promise<string[]> => {
        const problems: string[] = [];
        const entries: (Entry & { keys: string[] })[] = [];
        const known = new Map<string, HistoryRow[]>();
        for (const day of new Set(fixes.map((r) => r.day))) known.set(day, await written(day, 'batch.daily'));
        const label = (r: (typeof list)[number]) => `${unitOf(s, r.b.unit_id)?.name ?? r.b.name}, ${Say.when(r.day)}`;
        for (const r of list) {
            const keys = flockFields.map((f) => key(r.b, r.day, f));
            if (!dayOf(r.b, r.day)?.written) {
                entries.push({ type: 'batch.daily', day: r.day, data: newDay(r.b.id, r.c, feeds[r.b.id]), keys });
                continue;
            }
            const there = known.get(r.day)!.filter((h) => h.data.batch_id === r.b.id);
            const data = there.length === 1 ? rightDay(there[0].data as Parameters<typeof rightDay>[0], r.c, feeds[r.b.id]) : null;
            if (!data) {
                problems.push(
                    there.length > 1
                        ? tr(`${label(r)}: এই দিনের একাধিক লেখা আছে। ইতিহাস থেকে ভুলটি বেছে ঠিক করুন।`, `${label(r)}: several entries stand on this day. Pick the wrong one in the history.`)
                        : there.length
                          ? tr(`${label(r)}: দুই রকম খাদ্য লেখা আছে, তাই এখান থেকে খাদ্য বদলানো যায় না। ইতিহাস থেকে ঠিক করুন।`, `${label(r)}: two kinds of feed are written, so the feed cannot be changed here. Use the history.`)
                          : tr(`${label(r)}: আগের লেখাটি পাওয়া যায়নি। পেজটি আবার খুলে দেখুন।`, `${label(r)}: the entry was not found. Open the page again.`),
                );
                continue;
            }
            entries.push({ type: 'entry.correct', day: r.day, data: { operation_id: there[0].id, reason: why, data }, keys });
        }
        const next = { ...edits };
        const answers = entries.length ? await farm.submit(entries.map(({ keys: _, ...e }) => e)) : [];
        answers.forEach((a, i) => {
            if (a.status === 'refused') problems.push(`${Say.when(entries[i].day!)}: ${a.message}`);
            else entries[i].keys.forEach((k) => delete next[k]);
        });
        setEdits(next);
        const taken = answers.filter((a) => a.status !== 'refused').length;
        if (taken) farm.tell(tr(`${Say.number(taken)} দিনের হিসাব সেভ হয়েছে`, `${taken} ${taken === 1 ? 'day' : 'days'} saved`));
        return problems;
    };

    const total = (b: Batch, f: FlockField): string => {
        if (f === 'temp') return '';
        let sum = 0;
        for (const day of days) {
            const d = dayOf(b, day);
            const typed = edits[key(b, day, f)];
            if (typed !== undefined) {
                const v = readCell(typed, places[f]).value ?? 0;
                sum += f === 'feed' && feeds[b.id] ? grams(v, feeds[b.id]!.each) : v;
            } else sum += (f === 'feed' ? d?.feed_g : f === 'water' ? d?.water_ml : d?.[f]) ?? 0;
        }
        if (f === 'feed') return feeds[b.id] ? Say.digits(plainFixed(Core.ratio([sum, 100], [feeds[b.id]!.each]), 2)) : '';
        return f === 'water' ? Say.digits(plainFixed(Core.ratio([sum, 10], [1000]), 1)) : Say.number(sum);
    };
    const manyFeeds = feedsOf(s).length > 1;
    return (
        <>
            {(all.length > 1 || manyFeeds) && (
                <div className="book-tools">
                    {all.length > 1 && (
                        <Pick many chosen={shown.map((b) => b.id)} choices={all.map((b) => ({ value: b.id, words: unitOf(s, b.unit_id)?.name ?? b.name, icon: Core.kind(b.kind).icon }))}
                            onPick={(id) => {
                                const now = shown.map((b) => b.id);
                                const next = now.includes(id) ? now.filter((x) => x !== id) : [...now, id];
                                if (next.length) setChosen(next);
                            }} />
                    )}
                    {manyFeeds && shown.map((b) => (
                        <label key={b.id} className="mini">
                            {tr(`${unitOf(s, b.unit_id)?.name ?? b.name}-এর খাদ্য`, `Feed of ${unitOf(s, b.unit_id)?.name ?? b.name}`)}
                            <select value={feeds[b.id]?.item} onChange={(e) => choose({ feeds: { ...choices.feeds, [b.id]: e.target.value } })}>
                                {feedsOf(s).map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
                            </select>
                        </label>
                    ))}
                </div>
            )}
            <Grid name={tr('শেডের দৈনিক হিসাব', 'Days of the sheds')} corner={tr('তারিখ', 'Date')}
                groups={shown.map((b) => ({ key: b.id, title: unitOf(s, b.unit_id)?.name ?? b.name, under: `${b.name}, ${tr(`${Say.number(b.figures.left)}টি`, `${Say.number(b.figures.left)} birds`)}`, icon: Core.kind(b.kind).icon, cols: flockFields.length }))}
                cols={cols.map(({ b, f }) => ({ key: `${b.id}${f}`, title: words[f], first: f === 'dead' }))}
                rows={days.map((d) => ({ key: d, title: Say.date(d), under: Say.weekday(d), strong: d === s.today }))}
                cell={cell} onEdit={edit} onOutside={farmOutside(farm)}
                foot={{ title: tr('মোট', 'Total'), cells: cols.map(({ b, f }) => total(b, f)) }} />
            <SaveBar count={list.length} unit="days" bad={bad} watch={watch} reason={fixes.length > 0} save={save} drop={() => setEdits({})} />
        </>
    );
}

const farmOutside = (farm: Farm) => (n: number) =>
    farm.tell(tr(`${Say.number(n)}টি ঘর বসেনি: ছকের বাইরে, বা সেই দিন লেখা যায় না`, `${n} ${n === 1 ? 'cell' : 'cells'} did not fit: outside the table, or not open for writing`));

/** All entries of one type and day that count. */
async function written(day: string, type: string): Promise<HistoryRow[]> {
    const rows: HistoryRow[] = [];
    for (let more = true; more; ) {
        const got = await call<{ rows: HistoryRow[]; more: boolean }>('GET', `history?on=${day}&type=${type}${rows.length ? `&before=${rows.at(-1)!.id}` : ''}`);
        rows.push(...got.rows);
        more = got.more;
    }
    return rows.filter((r) => r.status === 'done');
}

function MilkBook() {
    const farm = useFarm();
    const { s, can, setting } = farm;
    const open = useOpen();
    const [edits, setEdits] = useDraft('milk');
    const milk = s.milk ?? [];
    const seen = new Set(milk.flatMap((m) => Object.keys(m.cows)));
    const cows = s.animals!.filter((a) => a.state === 'milking' || seen.has(a.id));
    const days = useMemo(() => Array.from({ length: 14 }, (_, i) => Core.addDays(s.today, i - 13)), [s.today]);
    const cols = days.flatMap((day) => (['am', 'pm'] as const).map((session) => ({ day, session })));
    const key = (cow: string, day: string, session: string) => `${cow}|${day}|${session}`;
    const at = (day: string, session: string) => milk.find((m) => m.on === day && m.session === session);
    const stood = (cow: string, day: string, session: string) => {
        const ml = at(day, session)?.cows[cow];
        return ml === undefined ? '' : plainFixed(ml, 3);
    };
    const textOf = (cow: string, day: string, session: string) => edits[key(cow, day, session)] ?? stood(cow, day, session);
    const heldOn = (cow: string, day: string) => Core.holds('milk', day, { animal: cow }).length > 0;
    const mark = (cow: string, day: string, session: string, text: string): 'bad' | 'watch' | undefined => {
        const now = readCell(text, 3);
        if (!now.ok || (now.value ?? 0) > 60000) return 'bad';
        if (now.value === null) return undefined;
        const last = readCell(textOf(cow, Core.addDays(day, -1), session), 3).value;
        return Core.calc<boolean>('unusual', { value: now.value, yesterday: last, times: setting('unusual_times', 3), least: 3000 }) ? 'watch' : undefined;
    };
    const held = useMemo(() => new Set(cows.flatMap((c) => days.filter((d) => heldOn(c.id, d)).map((d) => `${c.id}|${d}`))), [s]);
    const cell = (row: number, col: number): Cell => {
        const cow = cows[row];
        const { day, session } = cols[col];
        const text = textOf(cow.id, day, session);
        const edited = key(cow.id, day, session) in edits;
        const there = at(day, session)?.cows[cow.id] !== undefined;
        const shut = !can('daily') || (there && day !== s.today && !can('accept')) || (cow.state !== 'milking' && !there);
        return { text, edited, closed: shut, held: held.has(`${cow.id}|${day}`), mark: edited ? mark(cow.id, day, session, text) : undefined, missing: !shut && !there && !edited && day < s.today && !at(day, session)?.total_ml };
    };
    const edit = (changes: { row: number; col: number; text: string }[]) => {
        const next = { ...edits };
        for (const c of changes) {
            const { day, session } = cols[c.col];
            const k = key(cows[c.row].id, day, session);
            const now = readCell(c.text, 3);
            if (now.ok && now.value === readCell(stood(cows[c.row].id, day, session), 3).value) delete next[k];
            else next[k] = c.text;
        }
        setEdits(next);
    };
    const milkings = new Map<string, { day: string; session: 'am' | 'pm'; ml: Record<string, number | null> }>();
    let bad = 0;
    let watch = 0;
    let apart = 0;
    let fixing = false;
    for (const [k, text] of Object.entries(edits)) {
        const [cow, day, session] = k.split('|') as [string, string, 'am' | 'pm'];
        const m = mark(cow, day, session, text);
        if (m === 'bad') bad++;
        if (m === 'watch') watch++;
        if (held.has(`${cow}|${day}`)) apart++;
        if (stood(cow, day, session) !== '') fixing = true;
        const row = milkings.get(`${day}|${session}`) ?? { day, session, ml: {} };
        row.ml[cow] = readCell(text, 3).value;
        milkings.set(`${day}|${session}`, row);
    }
    const save = async (why: string): Promise<string[]> => {
        const entries: (Entry & { keys: string[] })[] = [];
        const known = new Map<string, HistoryRow[]>();
        for (const m of milkings.values()) {
            const keys = Object.keys(m.ml).map((cow) => key(cow, m.day, m.session));
            const touches = Object.keys(m.ml).some((cow) => stood(cow, m.day, m.session) !== '');
            if (touches && !known.has(m.day)) known.set(m.day, await written(m.day, 'milk.record'));
            const { fix, fresh } = milkEntries(m.session, m.ml, touches ? known.get(m.day)!.map((h) => ({ id: h.id, data: h.data as MilkData })) : []);
            fix.forEach((f) => entries.push({ type: 'entry.correct', day: m.day, keys, data: { operation_id: f.id, reason: why, ...(f.data ? { data: f.data } : {}) } }));
            if (fresh) entries.push({ type: 'milk.record', day: m.day, keys, data: fresh });
        }
        const answers = entries.length ? await farm.submit(entries.map(({ keys: _, ...e }) => e)) : [];
        const problems = answers.flatMap((a, i) => (a.status === 'refused' ? [`${Say.when(entries[i].day!)}: ${a.message}`] : []));
        const stay = new Set(answers.flatMap((a, i) => (a.status === 'refused' ? entries[i].keys : [])));
        setEdits(Object.fromEntries(Object.entries(edits).filter(([k]) => stay.has(k))));
        if (answers.length > problems.length) farm.tell(tr('দুধের হিসাব সেভ হয়েছে', 'The milk is saved'));
        return problems;
    };
    const total = (day: string, session: string) => {
        const typed = cows.reduce((sum, c) => sum + (readCell(textOf(c.id, day, session), 3).value ?? 0), 0) + (at(day, session)?.total_ml ?? 0);
        return typed ? Say.digits(plainFixed(Core.ratio([typed, 10], [1000]), 1)) : '';
    };
    return (
        <>
            <div className="book-tools">
                <p>{tr('সব সংখ্যা লিটারে। তেরছা দাগ মানে ওষুধের মেয়াদ চলছে, সেই দুধ বিক্রির নয়।', 'All numbers in litres. Stripes mean that a medicine is still working and this milk is not for sale.')}</p>
                {can('daily') && <Button icon="farm/milk-can" onClick={() => open(<MilkForm />)}>{tr('একটি বেলা লিখুন', 'Write one milking')}</Button>}
            </div>
            <Grid name={tr('গাভী ধরে দুধ', 'Milk by cow')} corner={tr('গাভী', 'Cow')}
                groups={days.map((d) => ({ key: d, title: d === s.today ? tr('আজ', 'Today') : Say.date(d), dairy: true, cols: 2 }))}
                cols={cols.map((c) => ({ key: c.day + c.session, title: c.session === 'am' ? tr('সকাল', 'am') : tr('বিকাল', 'pm'), first: c.session === 'am' }))}
                rows={cows.map((c) => ({ key: c.id, title: animalName(c), under: c.name && c.tag ? c.tag : undefined }))}
                cell={cell} onEdit={edit} onOutside={farmOutside(farm)} foot={{ title: tr('মোট', 'Total'), cells: cols.map((c) => total(c.day, c.session)) }} />
            <SaveBar count={milkings.size} unit="milkings" bad={bad} watch={watch} reason={fixing} save={save} drop={() => setEdits({})}
                extra={apart ? tr('মেয়াদ চলা গাভীর দুধ ফেলা হিসেবে লেখা হবে। ক্যানে মিশে গিয়ে থাকলে "একটি বেলা লিখুন" দিয়ে লিখুন।', 'Milk of a cow under medicine is written as thrown away. If it went into the can, use "Write one milking".') : undefined} />
        </>
    );
}

function SaveBar({ count, unit, bad, watch, reason, save, drop, extra }: { count: number; unit: 'days' | 'milkings'; bad: number; watch: number; reason: boolean; save: (why: string) => Promise<string[]>; drop: () => void; extra?: string }) {
    const [why, setWhy] = useState('');
    const [busy, setBusy] = useState(false);
    const [wrong, setWrong] = useState<string[]>([]);
    const [leaving, setLeaving] = useState(false);
    useEffect(() => setLeaving(false), [count]);
    if (!count && !wrong.length) return null;
    const run = async () => {
        setBusy(true);
        try {
            setWrong(await save(why.trim()));
            setWhy('');
        } catch (e) {
            if (!(e instanceof Trouble)) throw e;
            setWrong([e.message]);
        } finally {
            setBusy(false);
        }
    };
    const what = unit === 'days' ? tr(`${Say.number(count)} দিনের লেখা বদলেছে`, `${count} ${count === 1 ? 'day' : 'days'} changed`) : tr(`${Say.number(count)}টি বেলা বদলেছে`, `${count} ${count === 1 ? 'milking' : 'milkings'} changed`);
    return (
        <section className="save-bar" aria-label={tr('সেভ', 'Save')}>
            <div className="save-words">
                {count > 0 && <strong>{what}</strong>}
                {bad > 0 && <p className="wrong">{tr(`লাল ${Say.number(bad)}টি ঘর ঠিক করুন, এগুলো পড়া যাচ্ছে না`, `Put the ${bad} red ${bad === 1 ? 'cell' : 'cells'} right, they cannot be read`)}</p>}
                {watch > 0 && !bad && <p className="watch">{tr(`কমলা ${Say.number(watch)}টি ঘর আগের দিনের চেয়ে অনেক বেশি, দেখে নিন`, `${watch} orange ${watch === 1 ? 'cell is' : 'cells are'} much more than the day before, have a look`)}</p>}
                {extra && <p>{extra}</p>}
                {wrong.map((w) => <p key={w} className="wrong" role="alert">{w}</p>)}
                {wrong.length > 0 && <Link to="/history">{tr('কাজের ইতিহাস খুলুন', 'Open the history')}</Link>}
            </div>
            {reason && count > 0 && <TextField title={tr('আগের লেখা বদলানোর কারণ', 'Why the old entry changes')} placeholder={tr('যেমন: ভুল শেডে লেখা', 'Such as: wrong shed')} value={why} onChange={setWhy} maxLength={200} />}
            {count > 0 ? (
                <div className="save-buttons">
                    <Button className={cx(leaving && 'alarm')} onClick={() => (leaving ? drop() : setLeaving(true))}>{leaving ? tr('হ্যাঁ, সব ফেলে দিন', 'Yes, throw all away') : tr('ফেলে দিন', 'Throw away')}</Button>
                    <Button kind="main" icon="ui/check" disabled={busy || bad > 0 || (reason && why.trim().length < 3)} onClick={() => void run()}>
                        {busy ? tr('সেভ হচ্ছে', 'Saving') : watch ? tr('দেখেছি, সেভ করুন', 'Looked at it, save') : tr('সেভ করুন', 'Save')}
                    </Button>
                </div>
            ) : (
                <Button onClick={() => setWrong([])}>{tr('বুঝেছি', 'I see')}</Button>
            )}
        </section>
    );
}
