import { useState, type ReactNode } from 'react';
import { Core, Say, tr, type Json, type Question } from './core';
import { animalIcon, animalName, useFarm, type Entry } from './farm';
import { Button, cx, DayField, Drawer, Field, Form, NumberField, Pic, Pick, TextField, useOpen } from './parts';
import { partyEntry, partyId, PayFields, WithField, type Paying, type With } from './trade';

const named = (kind: string): With => ({ id: null, fresh: crypto.randomUUID(), name: kind });
const isEmpty = (line: Json) => Object.values(line).every((v) => v === null || v === undefined || v === '');

export type Opened = { type: string; given?: Json; under?: ReactNode; day?: string };

/** One of the forms that the phone and the web share (Forms in the core), beside the page it belongs to. */
export function EntryForm({ type, given = {}, under, day: first, onClose, onSaved }: Opened & { onClose?: () => void; onSaved?: (id: string) => void }) {
    const { s, write, birds } = useFarm();
    const open = useOpen();
    const close = onClose ?? (() => open(null));
    const [fresh] = useState(() => crypto.randomUUID());
    const [day, setDay] = useState(first ?? s.today);
    const [answers, setAnswers] = useState<Json>(() => {
        const start = Core.formStart(type, given);
        // The first line of a list stands there at once.
        for (const q of Core.form(type, start).asks) if (q.kind === 'lines' && q.must && !(start[q.key] as Json[] | undefined)?.length) start[q.key] = [{}];
        return start;
    });
    const [withs, setWiths] = useState<Record<string, With & { kind: string }>>({});
    // Something that is not in the store yet is named in a form of its own, on top of this one.
    const [more, setMore] = useState<{ kind: string | null; then: (id: string) => void } | null>(null);
    const form = Core.form(type, answers);
    // A line that nobody filled in is no line.
    const filled = { ...answers };
    for (const q of form.asks) if (q.kind === 'lines') filled[q.key] = ((answers[q.key] as Json[] | undefined) ?? []).filter((l) => !isEmpty(l));
    const { lacks, notes } = Core.form(type, filled);
    const put = (key: string, value: unknown) =>
        setAnswers((old) => {
            const now = { ...old };
            if (value === null || value === undefined || value === '') delete now[key];
            else now[key] = value;
            return now;
        });
    const dated = form.dated && !given.id;
    const save = async () => {
        const people = Object.entries(withs).flatMap(([, w]) => partyEntry(w, w.kind));
        const data = Core.formData(type, filled, fresh);
        await write([...people, { type, day: dated ? day : undefined, data } satisfies Entry]);
        onSaved?.((data.id as string | undefined) ?? fresh);
    };
    return (
        <>
            <Drawer about={type} title={form.title} under={under} icon={form.icon} dairy={!birds} wide={form.asks.some((q) => q.kind === 'lines')} onClose={close}>
                <Form ready={lacks === null} onDone={close} save={save} lacks={lacks}>
                    {form.words && <p className="lead">{form.words}</p>}
                    <div className="asks">
                        {form.asks.map((q) => <Answer key={q.key} q={q} answers={answers} put={put} withs={withs} setWith={(k, w) => setWiths((o) => ({ ...o, [k]: w }))} askNew={setMore} />)}
                    </div>
                    {notes.map((n) => <p key={n.words} className={cx('question', n.stop && 'alarm')}>{n.words}</p>)}
                    {dated && <DayField title={tr('কোন দিনের', 'Which day')} day={day} onChange={setDay} />}
                </Form>
            </Drawer>
            {more && <EntryForm type="item.save" given={more.kind ? { kind: more.kind } : {}} onClose={() => setMore(null)} onSaved={more.then} />}
        </>
    );
}

type Asked = {
    q: Question; answers: Json; put: (key: string, value: unknown) => void; withs: Record<string, With & { kind: string }>;
    setWith: (key: string, w: With & { kind: string }) => void; askNew: (n: { kind: string | null; then: (id: string) => void }) => void;
};

function Answer({ q, answers, put, withs, setWith, askNew }: Asked) {
    const { s, can } = useFarm();
    const v = answers[q.key];
    const text = (v as string | undefined) ?? '';
    const set = (value: unknown) => put(q.key, value);
    const optional = () => tr('না দিলেও চলে', 'Optional');
    const select = (groups: { title?: string; list: { id: string; words: string }[] }[], title = q.title) => (
        <Field title={title} hint={q.hint}>
            <select value={text} onChange={(e) => set(e.target.value)}>
                <option value="">{q.must ? tr('বেছে নিন', 'Choose') : optional()}</option>
                {groups.length === 1
                    ? groups[0].list.map((x) => <option key={x.id} value={x.id}>{x.words}</option>)
                    : groups.map((g) => g.list.length > 0 && <optgroup key={g.title} label={g.title}>{g.list.map((x) => <option key={x.id} value={x.id}>{x.words}</option>)}</optgroup>)}
            </select>
        </Field>
    );
    const batches = (s.batches ?? []).map((b) => ({ id: b.id, words: b.name }));
    const animals = (s.animals ?? []).map((a) => ({ id: a.id, words: animalName(a) }));
    switch (q.kind) {
        case 'known': {
            // Often hundreds of names: the browser helps to find one while typing.
            const list = s.known?.[q.of!] ?? [], now = list.find((k) => k.id === v);
            return (
                <div className="wide">
                    <Field title={q.title} hint={now ? tr(`সূত্র: ${now.source}`, `Source: ${now.source}`) : q.hint}>
                        <select value={text} onChange={(e) => Object.entries(Core.formFill(q.of === 'medicine' ? 'treatment.save' : 'nutrient.save', e.target.value)).forEach(([k, x]) => put(k, x))}>
                            <option value="">{tr('না দিলেও চলে', 'Optional')}</option>
                            {list.map((k) => <option key={k.id} value={k.id}>{[k.name, k.maker].filter(Boolean).join(', ')}</option>)}
                        </select>
                    </Field>
                </div>
            );
        }
        case 'text': return <div className="wide"><TextField title={q.title} hint={q.hint} value={text} onChange={set} maxLength={300} /></div>;
        case 'long': return <div className="wide"><Field title={q.title} hint={q.hint}><textarea rows={4} maxLength={2000} value={text} onChange={(e) => set(e.target.value)} /></Field></div>;
        case 'number': case 'qty':
            return <NumberField title={q.title} hint={q.hint} unit={q.unit} places={q.places} value={(v as number | undefined) ?? null} onChange={set} />;
        case 'pick':
            return <div className="wide"><Pick<string> title={q.title} chosen={v === undefined ? [] : [text]} onPick={set} onClear={q.must ? undefined : () => set(null)} choices={q.choices.map((c) => ({ ...c, icon: c.icon ?? undefined }))} /></div>;
        case 'many': {
            const now = (v as string[] | undefined) ?? [];
            return <div className="wide"><Pick<string> many title={q.title} chosen={now} onPick={(x) => set(now.includes(x) ? now.filter((y) => y !== x) : [...now, x])} choices={q.choices.map((c) => ({ ...c, icon: c.icon ?? undefined }))} /></div>;
        }
        case 'yes':
            return <div className="wide"><Pick<boolean> title={[q.title, q.hint].filter(Boolean).join(' ')} chosen={v === undefined ? [] : [v as boolean]} onPick={set} onClear={() => set(null)} choices={[{ value: true, words: tr('হ্যাঁ', 'Yes') }, { value: false, words: tr('না', 'No') }]} /></div>;
        case 'checks': {
            const now = (v as Record<string, boolean> | undefined) ?? {};
            const without = (k: string) => Object.fromEntries(Object.entries(now).filter(([x]) => x !== k));
            return (
                <div className="wide checks">
                    {q.choices.map((c) => <Pick<boolean> key={c.value} title={c.words} chosen={c.value in now ? [now[c.value]] : []} onPick={(x) => set({ ...now, [c.value]: x })} onClear={() => set(without(c.value))} choices={[{ value: true, words: tr('ঠিক আছে', 'In order') }, { value: false, words: tr('ঠিক নেই', 'Not in order') }]} />)}
                </div>
            );
        }
        case 'day': case 'ahead': case 'any':
            return (
                <Field title={q.title} hint={q.hint ?? (text ? Say.when(text) : q.must ? undefined : optional())}>
                    <input type="date" value={text} min={q.kind === 'ahead' ? s.today : undefined} max={q.kind === 'day' ? s.today : undefined} onChange={(e) => set(e.target.value)} />
                </Field>
            );
        case 'party': {
            const kind = q.of ?? 'other', now = withs[q.key] ?? { ...named(''), id: text || null, kind };
            return <div className="wide pair"><WithField title={q.title} kind={kind} must={q.must} chosen={now} onChange={(w) => { setWith(q.key, { ...w, kind }); set(partyId(w)); }} /></div>;
        }
        case 'pay': {
            const kind = q.of === 'amount_p' ? 'buyer' : 'dealer', got = (v as { way?: Paying['way']; account?: string; paid?: number | null; party?: string | null } | undefined) ?? {};
            const pay: Paying = { way: got.way ?? 'all', account: got.account ?? 'cash', paid: got.paid ?? null, who: withs[q.key] ?? { ...named(''), id: got.party ?? null } };
            return (
                <div className="wide asks-of">
                    <PayFields pay={pay} amount={(answers[q.of!] as number | undefined) ?? 0} kind={kind} onChange={(p) => { setWith(q.key, { ...p.who, kind }); set({ way: p.way, account: p.account, paid: p.paid, party: partyId(p.who) }); }} />
                </div>
            );
        }
        case 'choose': return <div className="wide">{select([{ list: q.choices.map((c) => ({ id: c.value, words: c.words })) }])}</div>;
        case 'unit': return s.units?.length ? select([{ list: s.units.map((u) => ({ id: u.id, words: u.name })) }]) : null;
        case 'batch': return batches.length ? select([{ list: batches }]) : null;
        case 'about': return select([{ title: tr('ব্যাচ', 'Batches'), list: batches }, { title: tr('পশু', 'Animals'), list: animals }].filter((g) => g.list.length));
        case 'animals': return <div className="wide"><AnimalsField title={q.title} chosen={(v as string[] | undefined) ?? []} onChange={set} /></div>;
        case 'item': {
            const items = (s.items ?? []).filter((i) => q.of === null || i.kind === q.of);
            return (
                <div className="with-new">
                    {select([{ list: items.map((i) => ({ id: i.id, words: i.name })) }])}
                    {can('buy') && <Button icon="ui/plus" onClick={() => askNew({ kind: q.of, then: set })} aria-label={tr('মজুদে নতুন নাম যোগ করুন', 'Add a new name to the store')} title={tr('নতুন নাম', 'New name')} />}
                </div>
            );
        }
        case 'lines': {
            const lines = (v as Json[] | undefined) ?? [];
            const change = (at: number, line: Json) => set(lines.map((l, i) => (i === at ? line : l)));
            return (
                <fieldset className="wide form-lines">
                    <legend className="field-title">{q.title}</legend>
                    {lines.map((l, i) => (
                        <div key={i} className="form-line">
                            <div className="asks">
                                {q.rows![i].map((x) => (
                                    <Answer key={x.key} q={x} answers={l} withs={{}} setWith={() => {}} askNew={askNew}
                                        put={(k, value) => { const now = { ...l }; if (value === null || value === undefined || value === '') delete now[k]; else now[k] = value; change(i, now); }} />
                                ))}
                            </div>
                            <Button kind="bare" icon="ui/trash" aria-label={tr('এই লাইন বাদ দিন', 'Take this line out')} onClick={() => set(lines.filter((_, x) => x !== i))} />
                        </div>
                    ))}
                    <Button icon="ui/plus" onClick={() => set([...lines, {}])}>{tr('একটি লাইন যোগ করুন', 'Add a line')}</Button>
                </fieldset>
            );
        }
        default: throw new Error(q.kind);
    }
}

/** Animals from the whole herd, by name, tag or group. */
function AnimalsField({ title, chosen, onChange }: { title: string; chosen: string[]; onChange: (ids: string[]) => void }) {
    const { s } = useFarm();
    const [text, setText] = useState('');
    const all = s.animals ?? [], wanted = text.trim().toLowerCase();
    const shown = all.filter((a) => !wanted || `${a.name ?? ''} ${a.tag ?? ''}`.toLowerCase().includes(wanted));
    return (
        <fieldset className="pick animals-pick">
            <legend className="field-title">{title}: {chosen.length ? tr(`${Say.number(chosen.length)}টি বাছা`, `${chosen.length} chosen`) : tr('বেছে নিন', 'choose')}</legend>
            <div className="animals-tools">
                {all.length > 8 && <input type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder={tr('নাম বা ট্যাগ', 'Name or tag')} aria-label={tr('পশু খুঁজুন', 'Find an animal')} />}
                <Button onClick={() => onChange([...new Set([...chosen, ...shown.map((a) => a.id)])])}>{tr('সবগুলো', 'All of these')}</Button>
                {chosen.length > 0 && <Button kind="bare" onClick={() => onChange([])}>{tr('কোনোটি নয়', 'None')}</Button>}
            </div>
            <div className="animals-list">
                {shown.map((a) => (
                    <label key={a.id} className={cx('chip', chosen.includes(a.id) && 'on')}>
                        <input type="checkbox" checked={chosen.includes(a.id)} onChange={() => onChange(chosen.includes(a.id) ? chosen.filter((x) => x !== a.id) : [...chosen, a.id])} />
                        <Pic name={animalIcon(a)} size={20} />{animalName(a)}
                    </label>
                ))}
            </div>
        </fieldset>
    );
}

/** A button that opens a shared form, or nothing when this person may not write it. */
export function WriteButton({ type, given, under, day, icon, children, kind }: Opened & { icon?: string; children: ReactNode; kind?: 'main' | 'quiet' | 'bare' | 'alarm' }) {
    const open = useOpen();
    if (!Core.formMay(type)) return null;
    return <Button kind={kind} icon={icon} onClick={() => open(<EntryForm type={type} given={given} under={under} day={day} />)}>{children}</Button>;
}
