import { useState } from 'react';
import { Core, Say, tr } from '../core';
import { EntryForm, WriteButton } from '../entryform';
import { animalName, call, Trouble, useFarm, type Hold, type State, type Vaccination } from '../farm';
import { Ask, Button, cx, Drawer, Empty, Failed, Line, Loading, Panel, Pic, Pick, SourceWords, TextField, useOpen, useServer } from '../parts';
import { Photos } from '../Photos';
import { Link } from '../route';
import { SendText } from './Books';

/** Whom a vaccine or a medicine is about, as a link to its page. */
function About({ s, x }: { s: State; x: { batch_id: string | null; animal_id: string | null; species?: string | null } }) {
    const batch = s.batches?.find((b) => b.id === x.batch_id), animal = s.animals?.find((a) => a.id === x.animal_id);
    if (batch) return <Link to={`/batch/${batch.id}`}>{batch.name}</Link>;
    if (animal) return <Link to={`/animal/${animal.id}`}>{animalName(animal)}</Link>;
    return <>{x.species ? tr('পুরো পাল', 'The whole herd') : '–'}</>;
}

/** Vaccines: what is due, for which batch, and what was given (F074, F075). */
export function VaccinesPart({ about }: { about?: string }) {
    const { s, can, write } = useFarm();
    const open = useOpen();
    const plans = can('vaccine.plan');
    const all = (s.vaccinations ?? []).filter((v) => !about || v.batch_id === about || v.animal_id === about);
    const due = all.filter((v) => v.state === 'due').sort((a, b) => a.due_on.localeCompare(b.due_on));
    const past = all.filter((v) => v.state !== 'due').sort((a, b) => b.done_on!.localeCompare(a.done_on!));
    // A batch that runs already gets the approved plan only when somebody wants it.
    const without = plans ? (s.batches ?? []).filter((b) => (!about || b.id === about) && !(s.vaccinations ?? []).some((v) => v.batch_id === b.id) && s.vaccine_plans?.some((p) => p.kinds.includes(b.kind))) : [];
    const start = (id: string, name: string, source: string) =>
        open(<Ask title={tr(`${name}: সূচি বসাবেন?`, `${name}: put the plan on?`)} words={tr(`সূত্র: ${source}। দিনগুলো ডাক্তারকে দেখিয়ে নিন।`, `Source: ${source}. Show the days to your vet.`)} yes={tr('বসান', 'Put it on')} onClose={() => open(null)}
            onYes={async () => void (await write({ type: 'vaccine.start', data: { batch_id: id } }, tr('টিকার দিন বসানো হয়েছে। ডাক্তারকে দেখিয়ে নিন।', 'The days are set. Show them to your vet.')))} />);
    const vials = (v: Vaccination) => Core.vaccine(v).vials.map((x) => {
        const item = s.items!.find((i) => i.id === x.item_id)!;
        return <small key={x.item_id} className={cx(item.in_store < x.n * item.pack! && 'watch')}>{tr(`${item.name}: ${Say.number(x.n)}টি ভায়াল লাগবে, আছে ${Core.amount(item.id, item.in_store)}`, `${item.name}: ${x.n} vials needed, in store ${Core.amount(item.id, item.in_store)}`)}</small>;
    });
    return (
        <Panel title={about ? tr('টিকা', 'Vaccines') : undefined} action={about && plans ? <WriteButton type="vaccine.save" given={{ about }} icon="ui/plus">{tr('টিকার দিন বসান', 'Plan a vaccine')}</WriteButton> : undefined}>
            {without.length > 0 && (
                <ul className="list">{without.map((b) => <Line key={b.id} icon="ui/calendar-check" title={tr(`${b.name}: সূচি বসান`, `${b.name}: put the plan on`)} under={s.vaccine_plans!.find((p) => p.kinds.includes(b.kind))!.source} onClick={() => start(b.id, b.name, s.vaccine_plans!.find((p) => p.kinds.includes(b.kind))!.source)} />)}</ul>
            )}
            {!all.length && !without.length && <Empty icon="farm/vial" title={tr('টিকার দিন বসানো নেই', 'No vaccine is planned')} words={tr('ডাক্তার যে দিন ও টিকা বলেছেন, তা একবার লিখে রাখুন। আগের দিন থেকে মনে করানো হবে।', 'Write the day and the vaccine your vet named. You are reminded from the days before.')} />}
            {all.length > 0 && (
                <div className="scroll">
                    <table className="table books">
                        <thead><tr><th>{tr('টিকা', 'Vaccine')}</th>{!about && <th className="left">{tr('কাকে', 'For')}</th>}<th>{tr('দিন', 'Day')}</th><th /></tr></thead>
                        {due.length > 0 && (
                            <tbody>
                                <tr className="day"><th colSpan={4} scope="rowgroup">{tr('সামনে', 'To come')}</th></tr>
                                {due.map((v) => {
                                    const left = s.batches?.find((b) => b.id === v.batch_id)?.figures.left;
                                    return (
                                        <tr key={v.id}>
                                            <td className="what"><Pic name="farm/vial" size={28} /><span><b>{v.name}</b><small>{v.way}{v.way && v.source && ', '}{v.source && <SourceWords of={v.source} />}</small>{vials(v)}</span></td>
                                            {!about && <td className="left"><About s={s} x={v} /></td>}
                                            <td className={cx(v.due_on < s.today && 'watch')}><b>{Core.vaccine(v).value}</b></td>
                                            <td><span className="row-buttons">
                                                {can('daily') && <Button icon="ui/check" onClick={() => open(<EntryForm type="vaccine.give" given={{ id: v.id, ...(left ? { count: left } : {}) }} under={v.name} />)}>{tr('দেওয়া হয়েছে', 'Given')}</Button>}
                                                {plans && <Button kind="bare" icon="ui/x" aria-label={tr(`${v.name} দেওয়া হবে না`, `${v.name} is left out`)} title={tr('দেওয়া হবে না', 'Left out')} onClick={() => open(<EntryForm type="vaccine.skip" given={{ id: v.id }} under={v.name} />)} />}
                                            </span></td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        )}
                        {past.length > 0 && (
                            <tbody>
                                <tr className="day"><th colSpan={4} scope="rowgroup">{tr('আগের', 'Before')}</th></tr>
                                {past.map((v) => { const r = Core.vaccine(v); return <tr key={v.id}><td className="what"><Pic name="farm/vial" size={28} /><span><b>{v.name}</b><small>{r.under}</small></span></td>{!about && <td className="left"><About s={s} x={v} /></td>}<td>{r.value}</td><td /></tr>; })}
                            </tbody>
                        )}
                    </table>
                </div>
            )}
        </Panel>
    );
}

const products = () => [['meat', tr('মাংস', 'Meat')], ['milk', tr('দুধ', 'Milk')], ['egg', tr('ডিম', 'Eggs')]] as ['meat' | 'milk' | 'egg', string][];

/** Treatments and the days on which nothing may be sold (F076, F077). */
export function MedicinesPart({ about }: { about?: string }) {
    const { s, can } = useFarm();
    const open = useOpen();
    const all = (s.holds ?? []).filter((h) => !about || h.batch_id === about || h.animal_id === about).sort((a, b) => b.last_dose_on.localeCompare(a.last_dose_on));
    const locked = all.map((h) => ({ h, r: Core.medicine(h) })).filter(({ h, r }) => products().some(([p]) => heldBy(s, h, p) && (r.free[p] === null || r.free[p] > s.today)));
    const table = can('see.health') || Core.formMay('treatment.save');
    return (
        <>
            {locked.length > 0 && <Locks rows={locked} />}
            {table && (
                <Panel title={locked.length || about ? tr('দেওয়া ওষুধ', 'Medicines given') : undefined} action={about ? <WriteButton type="treatment.save" given={{ about }} icon="ui/plus">{tr('ওষুধ দেওয়া লিখুন', 'Write a medicine')}</WriteButton> : undefined}>
                    {!all.length && <Empty icon="farm/syringe" title={tr('কোনো ওষুধ লেখা নেই', 'No medicine is written')} words={tr('ওষুধ লিখলে নিরাপদ দিন পর্যন্ত দুধ, ডিম ও মাংস বিক্রি নিজে থেকেই আটকাবে।', 'When you write it, the sale of milk, eggs and meat is held until it is safe.')}>{!about && <WriteButton type="treatment.save" kind="main" icon="ui/plus">{tr('ওষুধ দেওয়া লিখুন', 'Write a medicine')}</WriteButton>}</Empty>}
                    {all.length > 0 && (
                        <div className="scroll">
                            <table className="table books">
                                <thead><tr><th>{tr('ওষুধ', 'Medicine')}</th>{!about && <th className="left">{tr('কাকে', 'For')}</th>}<th>{tr('শেষ ডোজ', 'Last dose')}</th><th className="left">{tr('পরামর্শ', 'Advised by')}</th><th /></tr></thead>
                                <tbody>
                                    {all.map((h) => {
                                        const r = Core.medicine(h);
                                        return (
                                            <tr key={h.id}>
                                                <td className="what"><Pic name={r.icon} size={28} /><span><button type="button" className="text-button plain" onClick={() => open(<MedicineDrawer id={h.id} />)}>{r.title}</button><small>{[h.reason, h.dose, h.antibiotic && tr('অ্যান্টিবায়োটিক', 'antibiotic')].filter(Boolean).join(', ')}</small></span></td>
                                                {!about && <td className="left"><About s={s} x={h} /></td>}
                                                <td>{r.value}</td>
                                                <td className={cx('left', !h.advised_by && 'watch')}>{h.advised_by ?? tr('লেখা নেই', 'not written')}</td>
                                                <td>{Core.formMay('treatment.use') && <span className="row-buttons"><Button onClick={() => open(<EntryForm type="treatment.use" given={{ treatment_id: h.id }} under={r.title} />)}>{tr('আরেক ডোজ', 'One more dose')}</Button></span>}</td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                </Panel>
            )}
            {!table && !locked.length && <Panel><Empty icon="ui/lock-key-open" title={tr('এখন কোনো বিক্রি আটকানো নেই', 'No sale is held now')} /></Panel>}
        </>
    );
}

/** A broiler gives no milk: only what this batch or animal can give is shown. */
function heldBy(s: State, h: Hold, product: 'meat' | 'milk' | 'egg'): boolean {
    if (h.batch_id) return product === 'meat' || (product === 'egg' && s.batches?.find((b) => b.id === h.batch_id)?.kind !== 'broiler');
    return product === 'meat' || (product === 'milk' && s.animals?.find((a) => a.id === h.animal_id)?.sex !== 'm');
}

/** The coming days as a strip, striped for as long as a sale is held. */
function Locks({ rows }: { rows: { h: Hold; r: ReturnType<typeof Core.medicine> }[] }) {
    const { s } = useFarm();
    const open = useOpen();
    const ahead = (day: string) => Core.calc<number>('ageDays', { placedOn: s.today, on: day });
    const span = Math.max(14, ...rows.flatMap(({ r }) => Object.values(r.free).map((d) => (d ? ahead(d) : 0))));
    const ticks = Array.from({ length: Math.floor(span / 7) + 1 }, (_, i) => i * 7);
    return (
        <Panel title={tr('এখন বিক্রি বন্ধ', 'Not for sale now')} under={tr('ডোরাকাটা অংশ যত দিন, তত দিন বেচা যাবে না', 'As long as the stripes go, nothing may be sold')}>
            <div className="locks">
                <div className="locks-days" aria-hidden="true">{ticks.map((d) => <span key={d} style={{ left: `${(d / span) * 100}%` }}>{d === 0 ? tr('আজ', 'Today') : Say.date(Core.addDays(s.today, d))}</span>)}</div>
                {rows.map(({ h, r }) => (
                    <div key={h.id} className="lock">
                        <div><About s={s} x={h} />{h.medicine && <button type="button" className="text-button" onClick={() => open(<MedicineDrawer id={h.id} />)}>{h.medicine}</button>}</div>
                        <ul>
                            {products().filter(([p]) => heldBy(s, h, p) && (r.free[p] === null || r.free[p]! > s.today)).map(([p, words]) => {
                                const free = r.free[p];
                                return <li key={p} className={cx(!free && 'unknown')}><i style={{ width: free ? `${(ahead(free) / span) * 100}%` : '100%' }} /><span>{free ? tr(`${words}: ${Say.date(free)} থেকে বেচা যাবে`, `${words}: from ${Say.date(free)}`) : tr(`${words}: কত দিন জানা নেই, ডাক্তারকে জিজ্ঞেস করুন`, `${words}: not known, ask the vet`)}</span></li>;
                            })}
                        </ul>
                    </div>
                ))}
            </div>
        </Panel>
    );
}

export function MedicineDrawer({ id }: { id: string }) {
    const { s, can } = useFarm();
    const open = useOpen();
    const h = s.holds?.find((x) => x.id === id);
    if (!h) return null;
    const r = Core.medicine(h), may = Core.formMay('treatment.save');
    const given = Object.fromEntries(Object.entries(h).filter(([k, v]) => v !== null && !['batch_id', 'animal_id', 'state', 'vet'].includes(k)));
    return (
        <Drawer title={r.title} under={<About s={s} x={h} />} icon={r.icon} onClose={() => open(null)}>
            <div className="form-fields">
                <dl className="about">
                    <div><dt>{tr('দেওয়া হয়েছে', 'Given')}</dt><dd>{h.starts_on === h.last_dose_on ? Say.date(h.starts_on) : `${Say.date(h.starts_on)} – ${Say.date(h.last_dose_on)}`}</dd></div>
                    {h.reason && <div><dt>{tr('কেন', 'Why')}</dt><dd>{h.reason}</dd></div>}
                    {h.dose && <div><dt>{tr('মাত্রা', 'Dose')}</dt><dd>{h.dose}</dd></div>}
                    {h.advised_by && <div><dt>{tr('পরামর্শ', 'Advised by')}</dt><dd>{h.advised_by}</dd></div>}
                    {h.period_source && <div><dt>{tr('সূত্র', 'Source')}</dt><dd><SourceWords of={h.period_source} bare /></dd></div>}
                </dl>
                <ul className="list">
                    {products().filter(([p]) => heldBy(s, h, p)).map(([p, words]) => {
                        const free = r.free[p], held = free === null || free > s.today;
                        return <Line key={p} icon={held ? 'ui/lock-key' : 'ui/lock-key-open'} held={held} title={words} value={free === null ? tr('ডাক্তারকে জিজ্ঞেস করুন', 'Ask the vet') : held ? tr(`${Say.date(free)} থেকে বেচা যাবে`, `from ${Say.date(free)}`) : tr('বেচা যাবে', 'May be sold')} />;
                    })}
                </ul>
                {may && (
                    <div className="buttons">
                        <Button icon="farm/syringe" onClick={() => open(<EntryForm type="treatment.use" given={{ treatment_id: id }} under={r.title} />)}>{tr('আরেক ডোজ মজুদ থেকে', 'One more dose from the store')}</Button>
                        <Button icon="ui/pencil-simple-line" onClick={() => open(<EntryForm type="treatment.save" given={{ ...given, about: h.batch_id ?? h.animal_id }} />)}>{tr('শেষ দিন বা বিক্রি বন্ধের দিন বদলান', 'Change the last day or the days without sale')}</Button>
                    </div>
                )}
                {(can('see.health') || may) && <Photos field="about_id" id={id} />}
            </div>
        </Drawer>
    );
}

/** Antibiotics month by month (F078). */
export function AntibioticsPart() {
    const { got, wrong, again } = useServer(() => call<{ months: { month: string; times: number; days: number; without_vet: number }[] }>('GET', 'books/antibiotics'), []);
    if (wrong) return <Panel><Failed trouble={wrong} again={again} /></Panel>;
    const months = got?.months ?? [], most = Math.max(1, ...months.map((m) => m.times));
    return (
        <Panel title={tr('মাসে কতবার দেওয়া হয়েছে', 'How often in each month')} under={tr('শেষ ১২ মাস', 'The last 12 months')}>
            {!got ? <Loading /> : !months.length ? <Empty icon="farm/syringe" title={tr('এক বছরে কোনো অ্যান্টিবায়োটিক লেখা নেই', 'None is written in the last year')} /> : (
                <table className="table">
                    <thead><tr><th>{tr('মাস', 'Month')}</th><th className="left wide-cell" /><th>{tr('কতবার', 'Times')}</th><th>{tr('কত দিন', 'Days')}</th><th>{tr('কার পরামর্শে তা লেখা নেই', 'Without the name of a vet')}</th></tr></thead>
                    <tbody>{[...months].reverse().map((m) => <tr key={m.month}><th scope="row">{monthName(m.month)}</th><td><span className="way full"><i style={{ width: `${(m.times / most) * 100}%` }} /></span></td><td><b>{Say.number(m.times)}</b></td><td>{Say.number(m.days)}</td><td className={cx(m.without_vet > 0 && 'watch')}>{m.without_vet ? Say.number(m.without_vet) : '–'}</td></tr>)}</tbody>
                </table>
            )}
        </Panel>
    );
}

/** ডিসেম্বর ২০২৬ from 2026-12. */
export const monthName = (m: string) => `${Say.date(`${m}-01`).split(' ').slice(1).join(' ')} ${Say.digits(m.slice(0, 4))}`;

/** A link for the vet that ends by itself or at once (F081). */
export function VetLinksPart() {
    const { s, reload, tell } = useFarm();
    const open = useOpen();
    const [name, setName] = useState('');
    const [days, setDays] = useState(7);
    const [busy, setBusy] = useState(false);
    const [made, setMade] = useState<string | null>(null);
    const make = async () => {
        setBusy(true);
        try {
            const got = await call<{ url: string }>('POST', 'vet-links', { id: crypto.randomUUID(), name: name.trim(), days });
            setMade(tr(`${name.trim()}, খামারের পশু, টিকা ও ওষুধের তথ্য দেখতে এই লিঙ্ক খুলুন। ${Say.days(days)} চলবে।\n${got.url}`, `${name.trim()}, open this link to see the animals, vaccines and medicines of the farm. It works for ${Say.days(days)}.\n${got.url}`));
            setName('');
            await reload();
        } catch (e) {
            if (!(e instanceof Trouble)) throw e;
            tell(e.message);
        } finally {
            setBusy(false);
        }
    };
    const end = (l: { id: string; name: string }) =>
        open(<Ask alarm title={tr(`${l.name}: লিঙ্ক বন্ধ করবেন?`, `End the link of ${l.name}?`)} words={tr('এখনই বন্ধ হবে। পরে নতুন লিঙ্ক দেওয়া যাবে।', 'It ends at once. You can give a new one later.')} yes={tr('বন্ধ করুন', 'End it')} onClose={() => open(null)}
            onYes={async () => { await call('POST', 'shares/end', { id: l.id }); await reload(); }} />);
    return (
        <div className="columns">
            <Panel title={tr('নতুন লিঙ্ক', 'A new link')} under={tr('ডাক্তার পশু, টিকা ও ওষুধ দেখবেন এবং পরামর্শ লিখতে পারবেন। টাকার কোনো হিসাব দেখবেন না।', 'The vet sees animals, vaccines and medicines and can write advice. No figure of money is shown.')}>
                <form className="stack" onSubmit={(e) => { e.preventDefault(); if (name.trim() && !busy) void make(); }}>
                    <TextField title={tr('ডাক্তারের নাম', 'Name of the vet')} value={name} onChange={setName} maxLength={120} />
                    <Pick title={tr('কত দিন', 'For how long')} chosen={[days]} onPick={setDays} choices={[1, 7, 30, 90].map((d) => ({ value: d, words: Say.days(d) }))} />
                    <button type="submit" className="button main" disabled={busy || !name.trim()}>{busy ? tr('বানানো হচ্ছে', 'Making it') : tr('লিঙ্ক বানান', 'Make the link')}</button>
                </form>
                {made && <div className="made"><p className="hint">{tr('এই লিঙ্ক আর দেখানো হবে না, এখনই পাঠিয়ে দিন।', 'This link is not shown again. Send it now.')}</p><SendText text={made} tell={tell} /></div>}
            </Panel>
            <Panel title={tr('এখন চলছে', 'Open now')}>
                {!s.links?.length && <p className="hint">{tr('কোনো লিঙ্ক চালু নেই।', 'No link is open.')}</p>}
                <ul className="list">{s.links?.map((l) => <Line key={l.id} icon="ui/lock-key-open" title={l.name} under={tr(`${Say.date(l.until)} পর্যন্ত`, `until ${Say.date(l.until)}`)} after={<span className="row-buttons"><Button onClick={() => end(l)}>{tr('বন্ধ করুন', 'End it')}</Button></span>} />)}</ul>
            </Panel>
        </div>
    );
}
