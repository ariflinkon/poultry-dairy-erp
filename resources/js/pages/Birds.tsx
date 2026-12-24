import { useState } from 'react';
import { Core, Say, tr, type CompareBy, type KeepInput } from '../core';
import { unitOf, useFarm, type Batch, type Past } from '../farm';
import { CloseForm, SellForm, SignsForm } from '../birdforms';
import { Band, Button, cx, Empty, Line, NumberField, Panel, Pic, Pick, useOpen } from '../parts';
import { Link } from '../route';
import { KeepBars } from '../signs/Bars';
import { PriceStep } from '../trade';
import { Gone } from './FarmPages';

const taka = () => tr('টাকা', 'taka');

/** Sell today, or keep (F025). Every number under the answer can be changed, and the answer follows at once. */
export function KeepPage({ id }: { id: string }) {
    const { s, can, choices, choose } = useFarm();
    const open = useOpen();
    const batch = s.batches?.find((b) => b.id === id);
    const [own, setOwn] = useState<KeepInput>({});
    if (!batch) return <Gone />;
    const floor = batch.figures.no_loss_price_p;
    const guess = Core.keepGuess(batch);
    const d: KeepInput = { ...guess, price_p: choices.prices?.[id] ?? (floor == null ? null : Core.ratio([floor], [100]) * 100), ...own };
    const r = Core.keep(batch, d);
    const set = (k: keyof KeepInput) => (v: number | null) => setOwn((o) => ({ ...o, [k]: v }));
    const price = (p: number | null) => {
        set('price_p')(p);
        if (p !== null) choose({ prices: { ...choices.prices, [id]: p } });
    };
    const field = (k: 'avg_g' | 'gain_g' | 'feed_g' | 'feed_price_p' | 'other_p' | 'death_100k', title: string, unit: string, places = 0, hint?: string) => <NumberField title={title} unit={unit} places={places} value={d[k] ?? null} onChange={set(k)} hint={hint} />;
    const gram = tr('গ্রাম', 'g');
    return (
        <div className="page">
            <Band title={tr('আজ বেচব, না রাখব', 'Sell today, or keep')} icon="ui/scales" under={<><Link to={`/batch/${id}`}>{unitOf(s, batch.unit_id)?.name ?? batch.name}</Link>, {tr(`${Say.number(batch.figures.left)}টি, ${Say.number(batch.figures.age_days)} দিন বয়স`, `${Say.number(batch.figures.left)} birds, ${Say.days(batch.figures.age_days)} old`)}</>}
                actions={can('sell') && <Button kind="main" icon="ui/hand-coins" onClick={() => open(<SellForm batch={batch} />)}>{tr('বিক্রি লিখুন', 'Write a sale')}</Button>}>
                <div className="keep">
                    <PriceStep value={d.price_p ?? null} onChange={price} />
                    <p className="keep-words" role="status">{r ? r.words : tr('নিচের ফাঁকা ঘরগুলো লিখলে হিসাব আসবে।', 'Fill in what is open below, and the sum comes.')}</p>
                </div>
                {r && <KeepBars rows={r.rows} best={r.best_free} />}
                {r?.held && <p className="held-note"><Pic name="farm/vial" size={26} />{tr('দাগটানা দিনে ওষুধের মেয়াদ চলে, বেচা যাবে না', 'On the striped days a medicine is still working and nothing may be sold')}</p>}
            </Band>
            <div className="columns wide-left">
                <Panel title={tr('দিন ধরে', 'Day by day')} under={tr('আজকের চেয়ে কত বেশি বা কম থাকবে', 'How much more or less is left than today')}>
                    {!r && <Empty icon="ui/scales" title={tr('হিসাবের জন্য তথ্য কম', 'Not enough to count with')} words={tr('গড় ওজন, দিনে কত বাড়ে, কত খায় আর খাদ্যের দাম লাগবে।', 'It needs the average weight, the growth and the feed of a day, and the price of feed.')} />}
                    {r && (
                        <div className="scroll">
                            <table className="table days">
                                <thead><tr><th>{tr('কবে বেচলে', 'Sold on')}</th><th>{tr('একটির ওজন', 'Weight of one')}</th>{!!d.step_p && <th>{tr('১ কেজির দর', 'Price of 1 kg')}</th>}<th>{tr('সেদিনের লাভ-ক্ষতি', 'That day alone')}</th><th>{tr('আজকের তুলনায়', 'Against today')}</th></tr></thead>
                                <tbody>
                                    <tr className={cx(r.held && 'held')}><th scope="row">{tr('আজ', 'Today')}</th><td>{Say.number(d.avg_g!)} {gram}</td>{!!d.step_p && <td>{Say.taka(d.price_p!, false)}</td>}<td>–</td><td>{tr(`হাতে ${Say.about(r.value_p)}`, `${Say.about(r.value_p)} in hand`)}</td></tr>
                                    {r.rows.map((x) => (
                                        <tr key={x.day} className={cx(x.held && 'held', x.day === r.best_free && 'chosen')}>
                                            <th scope="row">{Say.date(x.on)}<small>{Say.weekday(x.on)}</small></th><td>{Say.number(x.avg_g)} {gram}</td>{!!d.step_p && <td>{Say.taka(x.price_p, false)}</td>}<td className={cx(x.gain_p < 0 && 'watch')}>{Say.about(x.gain_p)}</td><td className={cx(x.sum_p < 0 && 'watch')}><b>{Say.about(x.sum_p)}</b></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                    {floor != null && <p className="hint">{tr(`এখন পর্যন্ত খরচ ধরে ${Say.taka(floor, false)}-এর নিচে বেচলে লোকসান।`, `With the costs until now, below ${Say.taka(floor, false)} is a loss.`)}</p>}
                </Panel>
                <Panel title={tr('যা ধরে হিসাব', 'What it rests on')} under={tr('আপনার নিজের শেষ কয়েক দিনের হিসাব থেকে। যেকোনোটি বদলে দেখুন।', 'From your own last days. Change any of them and see.')}>
                    <div className="pair">
                        <NumberField title={tr('দর প্রতিদিন কমবে', 'The price falls each day by')} unit={taka()} places={2} value={d.step_p == null ? null : -d.step_p} onChange={(v) => set('step_p')(v === null ? null : -v)} hint={tr('কেজিতে, আপনার ধারণা', 'per kg, as you expect it')} />
                        {field('avg_g', tr('আজকের গড় ওজন', 'Average weight today'), gram, 0, d.weighed_on && d.weighed_on !== s.today ? tr(`${Say.date(d.weighed_on)}-এর ওজন থেকে আনুমানিক`, `Estimated from ${Say.date(d.weighed_on)}`) : undefined)}
                        {field('gain_g', tr('দিনে বাড়ে', 'Grows in a day'), gram, 0, tr('শেষ দুই ওজনের মাঝে', 'Between the last two weighings'))}
                        {field('feed_g', tr('একটি দিনে খায়', 'One eats in a day'), gram, 0, tr('শেষ তিন দিনের গড়', 'Average of three days'))}
                        {field('feed_price_p', tr('১ কেজি খাদ্যের দাম', 'Price of 1 kg of feed'), taka(), 2)}
                        {field('other_p', tr('দিনে অন্য খরচ', 'Other costs in a day'), taka(), 2, tr('মজুরি, বিদ্যুৎ, ওষুধ', 'Wages, electricity, medicine'))}
                        {field('death_100k', tr('দিনে মারা যায়, ১০০-তে', 'Die in a day, of 100'), '%', 3, tr('শেষ ৭ দিনের মতো', 'As in the last 7 days'))}
                    </div>
                    <p className="hint">{tr('এটি হিসাব, নিশ্চয়তা নয়। বাজারদর, গরম বা অসুখে বদলে যেতে পারে।', 'This is a sum, not a certainty. The market, heat or illness can change it.')}</p>
                </Panel>
            </div>
        </div>
    );
}

/** Deaths by what was seen, beside each other for all sheds, so that a pattern shows (F024). */
export function DeathsPage() {
    const { s, can } = useFarm();
    const open = useOpen();
    const [back, setBack] = useState(30);
    const r = Core.deaths(null, back);
    const names = Object.fromEntries(Core.signs().map((x) => [x.id, x]));
    const batchOf = (id: string) => s.batches!.find((b) => b.id === id)!;
    const shed = (id: string) => unitOf(s, batchOf(id).unit_id)?.name ?? batchOf(id).name;
    const days = r.sheds.flatMap((x) => x.days.map((d) => ({ ...d, batch: x.batch_id }))).sort((a, b) => b.on.localeCompare(a.on) || b.dead - a.dead);
    const lead = r.signs.find((x) => x.sign !== 'unknown');
    return (
        <div className="page">
            <Band title={tr('কেন মরছে', 'Why they die')} icon="farm/heap" under={r.dead ? tr(`শেষ ${Say.number(back)} দিনে চলতি ব্যাচগুলোতে ${Say.number(r.dead)}টি মরেছে`, `${Say.number(r.dead)} died in ${back} days in the running batches`) : undefined}
                actions={<Pick chosen={[back]} onPick={setBack} choices={[7, 14, 30].map((n) => ({ value: n, words: Say.days(n) }))} />}>
                {lead && <p className="band-hint">{tr(`সবচেয়ে বেশি লেখা হয়েছে: ${names[lead.sign].words}, ${Say.number(lead.n)}টি (${Say.fixed(lead.x10, 1)}%)`, `Written most: ${names[lead.sign].words.toLowerCase()}, ${lead.n} (${Say.fixed(lead.x10, 1)}%)`)}</p>}
            </Band>
            {!r.dead && <Panel><Empty icon="ui/check-circle" title={tr('এই কদিনে মৃত্যু লেখা নেই', 'No deaths written in these days')} words={tr('মৃত্যু লেখার পর কী দেখেছেন তা বেছে দিলে এখানে ধরন দেখা যাবে।', 'Write what was seen on the dead, and the pattern shows here.')} /></Panel>}
            {r.dead > 0 && (
                <div className="columns">
                    <Panel title={tr('কোন শেডে কী দেখা গেছে', 'What was seen in which shed')} under={tr('এগুলো লক্ষণ, রোগের নাম নয়', 'These are signs, not the name of an illness')}>
                        <div className="scroll">
                            <table className="table compare signs-table">
                                <thead><tr><td />{r.sheds.map((x) => <th key={x.batch_id} scope="col"><Link to={`/batch/${x.batch_id}`}>{shed(x.batch_id)}</Link></th>)}<th scope="col">{tr('মোট', 'All')}</th></tr></thead>
                                <tbody>
                                    {r.signs.map((x) => (
                                        <tr key={x.sign}><th scope="row"><span><Pic name={names[x.sign].icon} size={24} />{names[x.sign].words}</span></th>
                                            {r.sheds.map((b) => <td key={b.batch_id} style={{ '--much': Math.min(1, (b.signs[x.sign] ?? 0) / Math.max(1, ...r.sheds.map((y) => Math.max(...Object.values(y.signs))))) } as React.CSSProperties} className="heat">{b.signs[x.sign] ? Say.number(b.signs[x.sign]) : '–'}</td>)}
                                            <td>{Say.number(x.n)}</td></tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Panel>
                    <Panel title={tr('দিন ধরে', 'Day by day')}>
                        <ul className="list tall">
                            {days.map((d) => (
                                <Line key={d.on + d.batch} title={`${Say.when(d.on)}, ${shed(d.batch)}`} under={Object.entries(d.signs).map(([k, n]) => `${names[k].words} ${Say.number(n)}`).join(', ')} value={tr(`${Say.number(d.dead)}টি`, Say.number(d.dead))}
                                    onClick={can('daily') ? () => open(<SignsForm batch={batchOf(d.batch)} day={d.on} />) : undefined} />
                            ))}
                        </ul>
                    </Panel>
                </div>
            )}
        </div>
    );
}

// ---- results

type Key = 'closed_on' | 'age_days' | 'placed' | 'death_x10' | 'fcr_x100' | 'epef' | 'cost_per_kg_p' | 'profit_p';

/** Finished batches beside each other, and which hatchery or feed did better (F023, F027, F030). */
export function ResultsPage() {
    const { s, can } = useFarm();
    const past = s.past ?? [];
    const [kind, setKind] = useState<string | null>(null);
    const [by, setBy] = useState<{ key: Key; down: boolean }>({ key: 'closed_on', down: true });
    const kinds = [...new Set(past.map((p) => p.kind))];
    const value = (p: Past, k: Key): number | string | null => (k === 'closed_on' ? p.closed_on : k === 'epef' || k === 'fcr_x100' || k === 'cost_per_kg_p' ? (p.figures[k] || null) : (p.figures[k] ?? null));
    const shown = past.filter((p) => !kind || p.kind === kind).sort((a, b) => {
        const [x, y] = [value(a, by.key), value(b, by.key)];
        // What is not known always stands last.
        if (x === null || y === null) return Number(x === null) - Number(y === null);
        return (x < y ? -1 : x > y ? 1 : 0) * (by.down ? -1 : 1);
    });
    const money = can('see.money');
    const heads: [Key, string][] = [
        ['closed_on', tr('বন্ধ', 'Closed')], ['age_days', tr('দিন', 'Days')], ['placed', tr('তোলা', 'Placed')], ['death_x10', tr('মৃত্যু', 'Died')], ['fcr_x100', 'FCR'], ['epef', 'EPEF'],
        ...(money ? [['cost_per_kg_p', tr('১ কেজির খরচ', 'Cost of 1 kg')], ['profit_p', tr('লাভ', 'Profit')]] as [Key, string][] : []),
    ];
    const say = (p: Past, k: Key) => {
        const v = value(p, k);
        if (v === null) return '–';
        if (k === 'closed_on') return Say.date(v as string);
        const n = v as number;
        return k === 'death_x10' ? `${Say.fixed(n, 1)}%` : k === 'fcr_x100' ? Say.fixed(n, 2) : k === 'profit_p' ? Say.about(n) : k === 'cost_per_kg_p' ? Say.taka(n, false) : Say.number(n);
    };
    return (
        <div className="page">
            <Band title={tr('ফলাফল', 'Results')} icon="ui/chart-line-up" under={past.length ? tr(`শেষ হওয়া ${Say.number(past.length)}টি ব্যাচ`, `${past.length} finished batches`) : tr('শেষ হওয়া ব্যাচ পাশাপাশি', 'Finished batches side by side')}
                actions={kinds.length > 1 && <Pick<string | null> chosen={[kind]} onPick={setKind} choices={[{ value: null, words: tr('সব', 'All') }, ...kinds.map((k) => ({ value: k as string | null, words: Core.kind(k).name, icon: Core.kind(k).icon }))]} />} />
            {!past.length && <Panel><Empty icon="ui/chart-line-up" title={tr('এখনও কোনো ব্যাচ বন্ধ হয়নি', 'No batch has been closed yet')} words={tr('সব মুরগি বিক্রির পর ব্যাচ বন্ধ করলে তার রিপোর্ট কার্ড এখানে থাকবে।', 'Close a batch after its last sale, and its report card stays here.')} /></Panel>}
            {past.length > 0 && (
                <>
                    <Panel title={tr('ব্যাচ পাশাপাশি', 'Batches side by side')} under={tr('কলামের নামে চাপ দিলে সেই হিসাবে সাজবে', 'Press the name of a column to sort by it')}>
                        <div className="scroll">
                            <table className="table results">
                                <thead><tr><th>{tr('ব্যাচ', 'Batch')}</th>{heads.map(([k, words]) => (
                                    <th key={k} aria-sort={by.key === k ? (by.down ? 'descending' : 'ascending') : undefined}><button type="button" className="sort" onClick={() => setBy({ key: k, down: by.key === k ? !by.down : true })}>{words}<span className={cx(by.key !== k && 'off')}><Pic name={by.key === k && !by.down ? 'ui/arrow-up' : 'ui/arrow-down'} size={14} /></span></button></th>
                                ))}</tr></thead>
                                <tbody>
                                    {shown.map((p) => <tr key={p.id}><th scope="row"><Link to={`/card/${p.id}`}><Pic name={Core.kind(p.kind).icon} size={26} />{p.name}</Link></th>{heads.map(([k]) => <td key={k} className={cx(k === 'profit_p' && (p.figures.profit_p ?? 0) < 0 && 'watch')}>{say(p, k)}</td>)}</tr>)}
                                </tbody>
                            </table>
                        </div>
                    </Panel>
                    <div className="columns">
                        <Better what="hatchery" kinds={kinds} kind={kind} />
                        <Better what="feed" kinds={kinds} kind={kind} />
                        <Better what="shed" kinds={kinds} kind={kind} />
                        <Better what="season" kinds={kinds} kind={kind} />
                    </div>
                </>
            )}
        </div>
    );
}

const better: Record<CompareBy, () => string> = {
    hatchery: () => tr('কোন হ্যাচারির বাচ্চায় ফল ভালো', 'Which hatchery does better'), feed: () => tr('কোন খাদ্যে ফল ভালো', 'Which feed does better'),
    shed: () => tr('কোন শেডে ফল ভালো', 'Which shed does better'), season: () => tr('কোন মৌসুমে ফল ভালো', 'Which season does better'),
};

function Better({ what, kinds, kind: chosen }: { what: CompareBy; kinds: string[]; kind: string | null }) {
    const [own, setOwn] = useState<string | null>(null);
    const kind = chosen ?? own ?? kinds[0];
    const r = Core.compare(what, kind);
    const money = r.rows.some((x) => x.profit_each_p !== null);
    return (
        <Panel title={better[what]()} under={tr(`${Core.kind(kind).name}, আপনার নিজের ব্যাচের গড়`, `${Core.kind(kind).name}, average of your own batches`)}>
            {!chosen && kinds.length > 1 && <Pick chosen={[kind]} onPick={setOwn} choices={kinds.map((k) => ({ value: k, words: Core.kind(k).name }))} />}
            {r.rows.length > 0 && (
                <table className="table">
                    <thead><tr><th>{tr('নাম', 'Name')}</th><th>{tr('ব্যাচ', 'Batches')}</th><th>FCR</th><th>{tr('মৃত্যু', 'Died')}</th>{money && <th>{tr('প্রতি মুরগিতে লাভ', 'Profit of a bird')}</th>}</tr></thead>
                    <tbody>
                        {r.rows.map((x) => <tr key={x.key} className={cx(!x.enough && 'few')}><th scope="row">{x.name}</th><td>{Say.number(x.batches)}</td><td>{x.fcr_x100 === null ? '–' : Say.fixed(x.fcr_x100, 2)}</td><td>{x.death_x10 === null ? '–' : `${Say.fixed(x.death_x10, 1)}%`}</td>{money && <td><b>{x.profit_each_p === null ? '–' : Say.taka(x.profit_each_p, false)}</b></td>}</tr>)}
                    </tbody>
                </table>
            )}
            {!r.enough && <p className="hint">{tr(`তথ্য যথেষ্ট নয়। তুলনার জন্য অন্তত দুই নামের ${Say.number(r.least)}টি করে শেষ হওয়া ব্যাচ লাগে; কম ব্যাচে ফল ভাগ্যের ওপরও চলে।`, `Not enough to tell. It takes two names with ${r.least} finished batches each; with fewer it may be luck.`)}</p>}
        </Panel>
    );
}

/** How a batch did, beside the earlier ones (F027). A running batch whose birds are all gone has one too. */
export function CardPage({ id }: { id: string }) {
    const { s, can } = useFarm();
    const open = useOpen();
    const running = s.batches?.find((b) => b.id === id && b.figures.left === 0);
    const b = running ?? s.past?.find((p) => p.id === id);
    if (!b) return <Gone />;
    const f = b.figures;
    const card = Core.card(b);
    const closed = 'closed_on' in b ? b.closed_on : null;
    return (
        <div className="page">
            <Band title={tr('রিপোর্ট কার্ড', 'Report card')} icon={Core.kind(b.kind).icon} under={[b.name, tr(`${Say.date(b.placed_on)} থেকে ${Say.date(closed ?? s.today)}`, `${Say.date(b.placed_on)} to ${Say.date(closed ?? s.today)}`)].join(', ')}
                actions={
                    <>
                        <Button icon="ui/printer" onClick={() => print()}>{tr('ছাপান বা PDF', 'Print or PDF')}</Button>
                        {running && (can('batch.close') || can('ask.batch.close')) && <Button kind="main" icon="ui/lock-key" onClick={() => open(<CloseForm batch={running} />)}>{tr('ব্যাচ বন্ধ করুন', 'Close the batch')}</Button>}
                    </>
                }>
                <dl className="facts">
                    {f.profit_p != null && <div><dt>{f.profit_p < 0 ? tr('মোট লোকসান', 'Loss') : tr('মোট লাভ', 'Profit')}</dt><dd className={cx('big', f.profit_p < 0 && 'alarm')}>{Say.about(Math.abs(f.profit_p))}</dd></div>}
                    {f.income_p != null && <div><dt>{tr('বিক্রি', 'Sales')}</dt><dd>{Say.about(f.income_p)}</dd></div>}
                    {f.cost_p != null && <div><dt>{tr('খরচ', 'Costs')}</dt><dd>{Say.about(f.cost_p)}</dd></div>}
                    <div><dt>{tr('তোলা হয়েছিল', 'Placed')}</dt><dd>{Say.number(f.placed)}</dd></div>
                </dl>
            </Band>
            <div className="columns">
                <Panel title={tr('ফল', 'How it did')} under={card.earlier ? tr(`আগের ${Say.number(card.earlier)}টি ব্যাচের গড়ের পাশে`, `Beside the average of ${card.earlier} earlier batches`) : tr('এটিই এই পাখির প্রথম শেষ হওয়া ব্যাচ', 'The first finished batch of these birds')}>
                    <table className="table">
                        <thead><tr><td />{<th>{tr('এবার', 'This one')}</th>}{card.earlier > 0 && <><th>{tr('আগের গড়', 'Before')}</th><th /></>}</tr></thead>
                        <tbody>
                            {card.lines.map((l) => (
                                <tr key={l.key}><th scope="row">{l.name}</th><td><b>{l.say}</b></td>
                                    {card.earlier > 0 && <><td>{l.say_before ?? '–'}</td><td className={cx(l.better === false && 'watch')}>{l.better === null || l.before === null ? '' : <span className="moved"><Pic name={l.value > l.before ? 'ui/trend-up' : 'ui/trend-down'} size={18} />{l.better ? tr('ভালো', 'better') : tr('খারাপ', 'worse')}</span>}</td></>}</tr>
                            ))}
                        </tbody>
                    </table>
                </Panel>
                <div className="stack">
                    {card.costs.length > 0 && (
                        <Panel title={tr('কোথায় কত খরচ', 'Where the money went')}>
                            <ul className="shares">{card.costs.map((c) => <li key={c.kind}><span>{Core.expense(c.kind)}</span><b>{Say.about(c.p)}, {Say.fixed(c.x10, 1)}%</b><i><i style={{ width: `${Math.max(1, c.x10 / 10)}%` }} /></i></li>)}</ul>
                        </Panel>
                    )}
                    {(card.next.length > 0 || f.note) && (
                        <Panel title={tr('পরের ব্যাচে', 'For the next batch')}>
                            <ul className="next">{card.next.map((x) => <li key={x}>{x}</li>)}{f.note && <li><b>{tr('আপনার লেখা:', 'Your note:')}</b> {f.note}</li>}</ul>
                        </Panel>
                    )}
                </div>
            </div>
        </div>
    );
}

/** The numbers of a batch, each with what it was made of (F022). */
export function HowPanel({ batch }: { batch: Batch }) {
    const rows = Core.how(batch);
    if (!rows.length) return null;
    return (
        <Panel title={tr('হিসাব কীভাবে এল', 'How the numbers came about')} under={tr('একটিতে চাপ দিলে ভেতরের হিসাব দেখা যাবে', 'Press one to see what is in it')}>
            <div className="hows">
                {rows.map((h) => (
                    <details key={h.key} name="how">
                        <summary><span>{h.name}</span><b>{h.say}</b><Pic name="ui/caret-down" size={16} /></summary>
                        <dl>{h.lines.map((l) => <div key={l.what}><dt>{l.what}</dt><dd>{l.value}</dd></div>)}</dl>
                        <p>{h.rule}</p>
                    </details>
                ))}
            </div>
        </Panel>
    );
}
