import { useState } from 'react';
import { Core, Say, Units, tr } from '../core';
import { animalIcon, animalName, dayOf, heldNow, laying, milkOn, Trouble, unitOf, useFarm, type Animal, type Batch } from '../farm';
import { BroodForm, RestForm, SellForm, SignsForm } from '../birdforms';
import { AnimalForm, DayForm, ExpenseForm, MilkForm, PlaceForm, UnitForm, WeighForm } from '../forms';
import { Band, Button, cx, Empty, Line, Panel, Pic, Pick, useOpen } from '../parts';
import { Photos } from '../Photos';
import { go, Link } from '../route';
import { Arrange, FarmMap, housesOf, type Place } from '../signs/FarmMap';
import { FlockLine } from '../signs/FlockLine';
import { HowPanel } from './Birds';
import { FirstSteps } from './Today';

export function Gone() {
    return (
        <div className="page">
            <Panel>
                <Empty icon="ui/info" title={tr('এটি আর নেই', 'This is no longer here')} words={tr('বন্ধ বা বাদ দেওয়া হয়েছে, অথবা আপনার দেখার অনুমতি নেই।', 'It was closed or removed, or it is not for you to see.')}>
                    <Button kind="main" onClick={() => go('/farm')}>{tr('খামার দেখুন', 'See the farm')}</Button>
                </Empty>
            </Panel>
        </div>
    );
}

export function FarmPage() {
    const { s, can, birds, cattle, has, write, tell } = useFarm();
    const open = useOpen();
    const [places, setPlaces] = useState<Record<string, Place> | null>(null);
    const units = s.units ?? [];
    const batches = s.batches ?? [];
    const animals = s.animals ?? [];
    const sheds = units.filter((u) => u.type === 'shed').length;
    const barns = units.length - sheds;
    const homeless = animals.filter((a) => !unitOf(s, a.unit_id));
    const keep = async () => {
        const moved = units.filter((u) => {
            const p = places![u.id];
            return p && (!u.place || (['x', 'y', 'w', 'h'] as const).some((k) => u.place![k] !== p[k]));
        });
        try {
            if (moved.length) await write(moved.map((u) => ({ type: 'unit.save', data: { id: u.id, name: u.name, type: u.type, place: places![u.id] } })));
            setPlaces(null);
        } catch (e) {
            if (!(e instanceof Trouble)) throw e;
            tell(e.message);
        }
    };
    const count = [
        sheds > 0 && tr(`${Say.number(sheds)}টি শেড`, `${sheds} ${sheds === 1 ? 'shed' : 'sheds'}`), barns > 0 && tr(`${Say.number(barns)}টি গোয়াল`, `${barns} ${barns === 1 ? 'barn' : 'barns'}`),
        batches.length > 0 && tr(`${Say.number(batches.reduce((a, b) => a + b.figures.left, 0))}টি পাখি`, `${Say.number(batches.reduce((a, b) => a + b.figures.left, 0))} birds`),
        animals.length > 0 && tr(`${Say.number(animals.length)}টি পশু`, `${animals.length} animals`),
    ].filter(Boolean).join(', ');
    return (
        <div className="page">
            <Band title={places ? tr('নকশা সাজান', 'Arrange the farm') : s.farm.name} dairy={cattle && !birds} icon={birds ? 'farm/shed' : 'farm/barn'} under={places ? tr('টেনে জায়গামতো বসান, কোনা টেনে বড় বা ছোট করুন', 'Pull each to where it stands, or its corner to change the size') : count}
                actions={
                    places ? (
                        <>
                            <Button onClick={() => setPlaces(null)}>{tr('থাক', 'Leave it')}</Button>
                            <Button kind="main" icon="ui/check" onClick={() => void keep()}>{tr('এভাবে রাখুন', 'Keep it like this')}</Button>
                        </>
                    ) : can('farm.manage') ? (
                        <>
                            {batches.some((b) => b.figures.dead > 0) && <Button icon="farm/heap" onClick={() => go('/deaths')}>{tr('কেন মরছে', 'Why they die')}</Button>}
                            {units.length > 1 && has('map') && <Button icon="ui/map-trifold" onClick={() => setPlaces(Object.fromEntries(housesOf(s).map((h) => [h.unit.id, h.place])))}>{tr('নকশা সাজান', 'Arrange')}</Button>}
                            <Button icon="ui/plus" onClick={() => open(<UnitForm />)}>{birds && cattle ? tr('শেড বা গোয়াল যোগ করুন', 'Add a shed or barn') : birds ? tr('শেড যোগ করুন', 'Add a shed') : tr('গোয়াল যোগ করুন', 'Add a barn')}</Button>
                        </>
                    ) : undefined
                } />
            {places ? (
                <Arrange s={s} places={places} onChange={setPlaces} />
            ) : (
                <>
                    {!units.length && !animals.length && <Panel><FirstSteps /></Panel>}
                    <div className={cx(units.length > 0 && 'columns wide-left')}>
                        {units.length > 0 && <FarmMap s={s} />}
                        <div className="stack">
                            {batches.length > 0 && <Compare batches={batches} />}
                            {animals.length > 0 && (
                                <Panel title={tr('গরু ও অন্য পশু', 'Animals')} action={<Link className="more" to="/animals">{tr('সব দেখুন', 'See all')}</Link>}>
                                    <ul className="tally">
                                        {[...new Set(animals.map((a) => a.state))].map((state) => {
                                            const some = animals.filter((a) => a.state === state);
                                            return <li key={state}><Pic name={animalIcon(some[0])} size={34} tone="milk" /><b>{Say.number(some.length)}</b><span>{Core.animal(state)}</span></li>;
                                        })}
                                    </ul>
                                    {homeless.length > 0 && <p className="hint">{tr(`${Say.number(homeless.length)}টির গোয়াল ঠিক করা নেই`, `${homeless.length} without a barn`)}</p>}
                                </Panel>
                            )}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}

/** Batches beside each other: the same figure of each in one line, so that the eye finds the odd one. */
function Compare({ batches }: { batches: Batch[] }) {
    const { s } = useFarm();
    const rows: [string, (b: Batch) => string | null][] = [
        [tr('বয়স', 'Age'), (b) => Say.days(b.figures.age_days)],
        [tr('আছে', 'Birds'), (b) => Say.number(b.figures.left)],
        [tr('মৃত্যুহার', 'Death rate'), (b) => (b.figures.death_x10 == null ? null : `${Say.fixed(b.figures.death_x10, 1)}%`)],
        [tr('গড় ওজন', 'Average weight'), (b) => (b.figures.avg_g ? `${Say.number(b.figures.avg_g)} ${tr('গ্রাম', 'g')}` : null)],
        [tr('১ কেজিতে খাদ্য (FCR)', 'Feed for 1 kg (FCR)'), (b) => (b.figures.fcr_x100 && b.figures.avg_g ? Say.fixed(b.figures.fcr_x100, 2) : null)],
        ['EPEF', (b) => (b.figures.epef && b.figures.avg_g ? Say.number(b.figures.epef) : null)],
        [tr('মোট খরচ', 'All costs'), (b) => (b.figures.cost_p == null ? null : Say.taka(b.figures.cost_p))],
        [tr('কেজিতে লোকসান ছাড়া দাম', 'Price per kg without a loss'), (b) => (b.figures.no_loss_price_p == null ? null : Say.taka(b.figures.no_loss_price_p))],
        [tr('লেখা বাকি', 'Not written'), (b) => (b.figures.missing_days ? Say.days(b.figures.missing_days) : null)],
    ];
    return (
        <Panel title={batches.length > 1 ? tr('ব্যাচ পাশাপাশি', 'Batches side by side') : tr('চলতি ব্যাচ', 'Running batch')} under={batches.some((b) => b.figures.missing_days) ? tr('দিন বাদ থাকলে সেই ব্যাচের হিসাব আনুমানিক', 'Where days are missing, the figures are estimates') : undefined}>
            <div className="scroll">
                <table className="table compare">
                    <thead><tr><td />{batches.map((b) => <th key={b.id} scope="col"><Link to={`/batch/${b.id}`}><Pic name={Core.kind(b.kind).icon} size={26} />{unitOf(s, b.unit_id)?.name ?? b.name}</Link></th>)}</tr></thead>
                    <tbody>
                        {rows.map(([words, of]) => batches.some((b) => of(b) !== null) && <tr key={words}><th scope="row">{words}</th>{batches.map((b) => <td key={b.id}>{of(b) ?? '–'}</td>)}</tr>)}
                    </tbody>
                </table>
            </div>
        </Panel>
    );
}

export function BatchPage({ id }: { id: string }) {
    const { s, can } = useFarm();
    const open = useOpen();
    const b = s.batches?.find((x) => x.id === id);
    if (!b) return <Gone />;
    const f = b.figures;
    const unit = unitOf(s, b.unit_id);
    const days = Core.flock(b);
    const missing = Core.missing(b);
    const standard = (s.standards?.[String(b.standard_id)]?.days ?? []).flatMap((d) => (d.weight_g != null && d.day <= f.age_days + 3 ? [{ day: d.day, grams: d.weight_g }] : []));
    const before = Core.earlier(b);
    const holds = Core.holds('meat', s.today, { batch: id });
    const until = holds.map((h) => Core.calc<{ heldThrough: string | null }>('withdrawal', { lastDose: h.last_dose_on, days: h.meat_days ?? null }).heldThrough);
    const last = until.length && !until.includes(null) ? (until as string[]).sort().at(-1)! : null;
    const facts = [
        { words: tr('আছে', 'Birds'), value: Say.number(f.left) },
        { words: tr('মরেছে ও বাতিল', 'Died and culled'), value: `${Say.number(f.dead + f.culled)}${f.death_x10 == null ? '' : ` (${Say.fixed(f.death_x10, 1)}%)`}` },
        f.no_loss_price_p != null ? { words: f.avg_on && f.avg_on < s.today ? tr(`কেজিতে এর নিচে বেচলে লোকসান (${Say.date(f.avg_on)}-এর ওজনে)`, `Below this per kg is a loss (weight of ${Say.date(f.avg_on)})`) : tr('কেজিতে এর নিচে বেচলে লোকসান', 'Below this per kg is a loss'), value: Say.taka(f.no_loss_price_p) } : false,
        f.epef && f.avg_g ? { words: 'EPEF', value: Say.number(f.epef) } : false,
    ].filter((x) => typeof x === 'object');
    return (
        <div className="page">
            <Band title={unit?.name ?? b.name} icon={Core.kind(b.kind).icon} under={`${b.name}, ${tr(`${Say.number(f.age_days)} দিন বয়স`, `${Say.days(f.age_days)} old`)}`}
                actions={
                    <>
                        {can('sell') && f.left > 0 && <Button icon="ui/hand-coins" onClick={() => open(<SellForm batch={b} />)}>{tr('বিক্রি', 'Sell')}</Button>}
                        {can('weigh') && f.left > 0 && <Button icon="farm/weigh" onClick={() => open(<WeighForm batch={b} />)}>{tr('ওজন লিখুন', 'Weigh')}</Button>}
                        {f.left === 0 && <Button kind="main" icon="ui/check-circle" onClick={() => go(`/card/${id}`)}>{tr('রিপোর্ট কার্ড দেখে শেষ করুন', 'See the card and finish')}</Button>}
                        {can('daily') && f.left > 0 && <Button kind="main" icon="ui/note-pencil" onClick={() => open(<DayForm batch={id} />)}>{tr('আজকের হিসাব', 'Write today')}</Button>}
                    </>
                }>
                {holds.length > 0 && (
                    <p className="held-note"><Pic name="farm/vial" size={26} /><span><b>{tr('মাংস বেচা যাবে না', 'Not to be sold for meat')}</b> {last ? tr(`${Say.date(last)} পর্যন্ত ওষুধের মেয়াদ`, `a medicine works until ${Say.date(last)}`) : tr('ওষুধের মেয়াদ জানা নেই, ডাক্তারকে জিজ্ঞেস করুন', 'the withdrawal period is not known, ask the vet')}</span></p>
                )}
                {days.length > 0 ? <FlockLine days={days} standard={standard} name={before?.name} earlier={(before?.figures.weights ?? []).map(([day, grams]) => ({ day, grams }))} /> : (
                    <p className="band-hint">{tr('প্রথম ওজন লিখলে এখানে ঝাঁকের ওজনের রেখা আসবে।', 'With the first weighing the line of the flock comes here.')}</p>
                )}
                <dl className="facts">{facts.map((x) => <div key={x.words}><dt>{x.words}</dt><dd>{x.value}</dd></div>)}</dl>
            </Band>
            <div className="columns">
                <div className="stack">
                    {(b.crowded || missing.length > 0) && (
                        <Panel>
                            <ul className="list">
                                {b.crowded && <Line icon="ui/warning" title={tr('শেডে জায়গার চেয়ে বেশি পাখি', 'More birds than the shed holds')} under={tr('ধারণক্ষমতা ঠিক আছে কি না দেখুন', 'See whether its size is written right')} onClick={can('farm.manage') && unit ? () => open(<UnitForm unit={unit} />) : undefined} />}
                                {missing.length > 0 && <Line icon="ui/calendar-blank" title={tr(`${Say.number(missing.length)} দিনের হিসাব লেখা নেই`, `${Say.days(missing.length)} not written`)} under={tr('তাই এই পাতার হিসাব আনুমানিক। খাতায় একসঙ্গে লিখুন।', 'So the figures here are estimates. Write them together in the book.')} to={can('daily') ? '/book' : undefined} />}
                            </ul>
                        </Panel>
                    )}
                    <DayTable batch={b} />
                </div>
                <div className="stack">
                    <Panel>
                        <ul className="list">
                            {f.left > 0 && can('see.money') && <Line icon="ui/scales" title={tr('আজ বেচব, না রাখব', 'Sell today, or keep')} under={tr('সামনের ৭ দিনের হিসাব', 'The sum of the next 7 days')} to={`/keep/${id}`} />}
                            {laying([b]).length > 0 && <Line icon="farm/egg" title={tr('ডিম', 'Eggs')} under={tr('হার, খরচ, মজুদ ও আলো', 'Rate, cost, store and light')} to={`/eggs/${id}`} />}
                            {f.dead > 0 && can('daily') && b.days.some((d) => (d.dead ?? 0) > 0) && <Line icon="farm/heap" title={tr('কী দেখে মরেছে', 'What was seen on the dead')} under={tr('লক্ষণ লিখলে ধরন ধরা যায়', 'Written signs show a pattern')} onClick={() => open(<SignsForm batch={b} />)} />}
                            {f.age_days <= 35 && f.left > 0 && can('daily') && <Line icon="farm/brooder" title={tr('ব্রুডিং', 'Brooding')} under={tr('বাচ্চার ছড়ানো, তাপ ও জায়গা', 'How they lie, warmth and room')} onClick={() => open(<BroodForm batch={b} />)} />}
                        </ul>
                    </Panel>
                    <HowPanel batch={b} />
                    {f.costs_p && <Costs batch={b} />}
                    <Photos field="batch_id" id={id} />
                </div>
            </div>
        </div>
    );
}

/** The last two weeks of a shed, a line a day. A day that nobody wrote says so, and is not zero. */
function DayTable({ batch }: { batch: Batch }) {
    const { s, can } = useFarm();
    const open = useOpen();
    const from = batch.counted_from ?? batch.placed_on;
    const days = Array.from({ length: 14 }, (_, i) => Core.addDays(s.today, -i)).filter((d) => d >= from);
    return (
        <Panel title={tr('দিন ধরে', 'Day by day')} under={tr('শেষ দুই সপ্তাহ', 'The last two weeks')} action={<Link className="more" to="/book">{tr('খাতা খুলুন', 'Open the book')}</Link>}>
            <div className="scroll">
                <table className="table">
                    <thead><tr><th>{tr('তারিখ', 'Date')}</th><th>{tr('মরেছে', 'Died')}</th><th>{tr('বাতিল', 'Culled')}</th><th>{tr('খাদ্য', 'Feed')}</th><th>{tr('পানি', 'Water')}</th><th>{tr('তাপ', 'Temp.')}</th></tr></thead>
                    <tbody>
                        {days.map((on) => {
                            const d = dayOf(batch, on);
                            return (
                                <tr key={on}>
                                    <th scope="row">{Say.when(on)}</th>
                                    {d?.written ? (
                                        <>
                                            <td>{Say.number(d.dead ?? 0)}</td>
                                            <td>{Say.number(d.culled ?? 0)}</td>
                                            <td>{Units.feed(d.feed_g ?? 0)}</td>
                                            <td>{d.water_ml == null ? '–' : Units.litre(d.water_ml)}</td>
                                            <td>{d.temp_c10 == null ? '–' : `${Say.fixed(d.temp_c10, 1)}°`}</td>
                                        </>
                                    ) : (
                                        <td colSpan={5} className="open-cell">{can('daily') ? <button type="button" className="text-button watch" onClick={() => open(<DayForm batch={batch.id} day={on} />)}>{tr('লেখা হয়নি, লিখুন', 'not written, write it')}</button> : <span className="watch">{tr('লেখা হয়নি', 'not written')}</span>}</td>
                                    )}
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </Panel>
    );
}

export function Costs({ batch }: { batch: Batch }) {
    const { can } = useFarm();
    const open = useOpen();
    const f = batch.figures;
    const parts = Object.entries(f.costs_p ?? {}).filter(([, p]) => p !== 0).sort((a, b) => b[1] - a[1]);
    const sum = f.cost_p ?? 0;
    return (
        <Panel title={tr('কোথায় কত খরচ', 'Where the money went')} under={tr(`এ পর্যন্ত মোট ${Say.about(sum)}`, `${Say.about(sum)} until now`)} action={can('expense') && <Button icon="ui/plus" onClick={() => open(<ExpenseForm batch={batch.id} />)}>{tr('খরচ লিখুন', 'Add')}</Button>}>
            {!parts.length && <p className="hint">{tr('খাদ্যের দাম দৈনিক হিসাব থেকে নিজে আসে, বাকিটা লিখতে হয়।', 'Feed comes by itself from the daily entry. Write the rest.')}</p>}
            <ul className="shares">
                {parts.map(([kind, p]) => <li key={kind}><span>{Core.expense(kind)}</span><b>{Say.about(p)}</b><i><i style={{ width: `${Math.max(1, Math.min(100, (p / Math.max(1, sum)) * 100))}%` }} /></i></li>)}
            </ul>
            <ul className="list">
                {!!f.income_p && <Line icon="ui/wallet" title={tr('বিক্রি থেকে এসেছে', 'Came in from sales')} value={Say.taka(f.income_p)} />}
                {f.cost_per_kg_p != null && !!f.avg_g && <Line icon="farm/weigh" title={tr('প্রতি কেজি ওজনে খরচ', 'Cost of one kg')} value={Say.taka(f.cost_per_kg_p, false)} />}
            </ul>
        </Panel>
    );
}

/** One house without a batch: the animals in it, or what an empty shed needs next. */
export function UnitPage({ id }: { id: string }) {
    const { s, can, write, tell } = useFarm();
    const open = useOpen();
    const unit = unitOf(s, id);
    if (!unit) return <Gone />;
    const barn = unit.type !== 'shed';
    const animals = (s.animals ?? []).filter((a) => a.unit_id === id);
    const batches = (s.batches ?? []).filter((b) => b.unit_id === id);
    const next = { empty: 'cleaning', ready: 'cleaning', cleaning: 'disinfecting', disinfecting: 'resting', resting: 'ready' }[unit.state];
    const words = { cleaning: tr('পরিষ্কার শুরু হয়েছে', 'Cleaning has begun'), disinfecting: tr('ধোয়া শেষ, জীবাণুনাশ শুরু', 'Washed, and now it is disinfected'), resting: tr('জীবাণুনাশ শেষ, খালি রাখা শুরু', 'Disinfected, and now it rests empty'), ready: tr('বিরতি শেষ, শেড তৈরি', 'Rested, the shed is ready') };
    const step = async () => {
        if (next === 'resting') return open(<RestForm unit={unit} />);
        try {
            await write({ type: 'unit.state', data: { id, state: next } });
        } catch (e) {
            if (!(e instanceof Trouble)) throw e;
            tell(e.message);
        }
    };
    return (
        <div className="page">
            <Band title={unit.name} icon={barn ? 'farm/barn' : 'farm/shed'} dairy={barn}
                under={barn ? tr(`${Say.number(animals.length)}টি পশু`, `${animals.length} animals`) : [Core.shed(unit.state), unit.state_since && unit.state !== 'empty' && tr(`${Say.date(unit.state_since)} থেকে`, `since ${Say.date(unit.state_since)}`), unit.rest_until && tr(`${Say.date(unit.rest_until)} পর্যন্ত`, `until ${Say.date(unit.rest_until)}`)].filter(Boolean).join(', ')}
                actions={
                    <>
                        {can('farm.manage') && <Button icon="ui/pencil-simple-line" onClick={() => open(<UnitForm unit={unit} />)}>{tr('নাম, মাপ ও ধারণক্ষমতা', 'Name, size and how many')}</Button>}
                        {can('batch.open') && (barn ? <Button kind="main" icon="ui/plus" onClick={() => open(<AnimalForm unit={id} />)}>{tr('পশু যোগ করুন', 'Add an animal')}</Button>
                            : !batches.length && <Button kind="main" icon="farm/chick" onClick={() => open(<PlaceForm unit={id} />)}>{tr('বাচ্চা তুলুন', 'Put chicks in')}</Button>)}
                    </>
                } />
            <div className="columns">
                <Panel>
                    {barn && !animals.length && <Empty icon="farm/cow" title={tr('এই গোয়াল খালি', 'This barn is empty')} words={tr('পশু যোগ করুন, অথবা পশুর পাতা থেকে গোয়াল বদলান।', 'Add an animal, or change the barn on the page of an animal.')} />}
                    <ul className="list">
                        {batches.map((b) => <Line key={b.id} icon={Core.kind(b.kind).icon} title={b.name} value={tr(`${Say.number(b.figures.left)}টি`, Say.number(b.figures.left))} to={`/batch/${b.id}`} />)}
                        {!barn && !batches.length && next && can('daily') && <Line icon="ui/check-circle" title={words[next as keyof typeof words]} under={tr('চাপ দিলে শেডের অবস্থা বদলাবে', 'Press to change the state of the shed')} onClick={() => void step()} />}
                        {animals.map((a) => <AnimalLine key={a.id} animal={a} />)}
                        <Line icon="ui/squares-four" title={tr('কতটি ধরে', 'How many it holds')} value={unit.capacity == null ? tr('লেখা নেই', 'Not written') : Say.number(unit.capacity)} />
                    </ul>
                </Panel>
                <Photos field="unit_id" id={id} />
            </div>
        </div>
    );
}

function AnimalLine({ animal: a }: { animal: Animal }) {
    const { s } = useFarm();
    const milk = milkOn(s, a.id, s.today);
    return <Line dairy icon={animalIcon(a)} title={animalName(a)} under={Core.animal(a.state)} value={milk === null ? null : Units.litre(milk)} held={heldNow(s, { animal: a.id })} to={`/animal/${a.id}`} />;
}

export function AnimalsPage() {
    const { s, can } = useFarm();
    const open = useOpen();
    const all = s.animals ?? [];
    const [text, setText] = useState('');
    const [state, setState] = useState<string | null>(null);
    const plain = (t: string) => t.toLowerCase().replace(/[০-৯]/g, (d) => String('০১২৩৪৫৬৭৮৯'.indexOf(d)));
    const shown = all.filter((a) => (!state || a.state === state) && plain(`${a.name ?? ''} ${a.tag ?? ''} ${a.breed ?? ''}`).includes(plain(text.trim())));
    const age = (a: Animal) => {
        if (!a.born_on) return '–';
        const months = (Number(s.today.slice(0, 4)) - Number(a.born_on.slice(0, 4))) * 12 + Number(s.today.slice(5, 7)) - Number(a.born_on.slice(5, 7)) - (s.today.slice(8) < a.born_on.slice(8) ? 1 : 0);
        const [y, m] = [Math.floor(months / 12), months % 12];
        return [y > 0 && tr(`${Say.number(y)} বছর`, `${y} y`), (m > 0 || y === 0) && tr(`${Say.number(m)} মাস`, `${m} m`)].filter(Boolean).join(' ');
    };
    const week = (a: Animal) => {
        const got = Array.from({ length: 7 }, (_, i) => milkOn(s, a.id, Core.addDays(s.today, -i - 1))).filter((x) => x !== null);
        return got.length ? Units.litre(Core.ratio([got.reduce((x, y) => x + y, 0)], [got.length])) : '–';
    };
    return (
        <div className="page">
            <Band dairy title={tr('সব পশু', 'All animals')} icon="farm/cow" under={tr(`${Say.number(all.length)}টি`, `${all.length}`)}
                actions={can('batch.open') && <Button kind="main" icon="ui/plus" onClick={() => open(<AnimalForm />)}>{tr('পশু যোগ করুন', 'Add an animal')}</Button>} />
            <Panel>
                {all.length > 0 && (
                    <div className="tools">
                        <label className="search"><Pic name="ui/magnifying-glass" size={20} /><input type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder={tr('নাম, ট্যাগ বা জাত', 'Name, tag or breed')} aria-label={tr('খুঁজুন', 'Search')} /></label>
                        <Pick<string | null> chosen={[state]} onPick={setState} choices={[{ value: null, words: tr('সব', 'All') }, ...[...new Set(all.map((a) => a.state))].map((x) => ({ value: x as string | null, words: `${Core.animal(x)} ${Say.number(all.filter((a) => a.state === x).length)}` }))]} />
                    </div>
                )}
                {!all.length && <Empty icon="farm/cow" title={tr('এখনও কোনো পশু যোগ করা হয়নি', 'No animal yet')} words={tr('প্রথম গরু যোগ করলে তার দুধ, বাচ্চা ও চিকিৎসার হিসাব শুরু হবে।', 'Add the first one to begin its milk, calves and treatments.')} />}
                {all.length > 0 && !shown.length && <Empty icon="ui/magnifying-glass" title={tr('কিছু পাওয়া যায়নি', 'Nothing found')} words={tr('নাম বা ট্যাগের একটি অংশ লিখে দেখুন।', 'Try a part of the name or the tag.')} />}
                {shown.length > 0 && (
                    <div className="scroll">
                        <table className="table animals">
                            <thead><tr><th>{tr('নাম', 'Name')}</th><th className="left">{tr('ট্যাগ', 'Tag')}</th><th className="left">{tr('অবস্থা', 'State')}</th><th className="left">{tr('গোয়াল', 'Barn')}</th><th className="left">{tr('জাত', 'Breed')}</th><th>{tr('বয়স', 'Age')}</th><th>{tr('আজ দুধ', 'Milk today')}</th><th>{tr('৭ দিনের গড়', '7 day average')}</th></tr></thead>
                            <tbody>
                                {shown.map((a) => {
                                    const milk = milkOn(s, a.id, s.today);
                                    return (
                                        <tr key={a.id} className={cx(heldNow(s, { animal: a.id }) && 'held')}>
                                            <th scope="row"><Link to={`/animal/${a.id}`}><Pic name={animalIcon(a)} size={28} tone="milk" />{animalName(a)}</Link></th>
                                            <td className="left">{a.tag ?? '–'}</td><td className="left">{Core.animal(a.state)}</td><td className="left">{unitOf(s, a.unit_id)?.name ?? '–'}</td><td className="left">{a.breed ?? '–'}</td>
                                            <td>{age(a)}</td><td>{milk === null ? '–' : Units.litre(milk)}</td><td>{week(a)}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </Panel>
        </div>
    );
}

export function AnimalPage({ id }: { id: string }) {
    const { s, can } = useFarm();
    const open = useOpen();
    const a = s.animals?.find((x) => x.id === id);
    if (!a) return <Gone />;
    const days = Array.from({ length: 14 }, (_, i) => Core.addDays(s.today, i - 13));
    const milk = days.map((d) => ({ d, am: milkOn(s, id, d, 'am'), pm: milkOn(s, id, d, 'pm') }));
    const most = Math.max(1, ...milk.map((m) => (m.am ?? 0) + (m.pm ?? 0)));
    const some = milk.some((m) => m.am !== null || m.pm !== null);
    return (
        <div className="page">
            <Band dairy title={animalName(a)} icon={animalIcon(a)} under={[Core.animal(a.state), a.state_since && tr(`${Say.date(a.state_since)} থেকে`, `since ${Say.date(a.state_since)}`)].filter(Boolean).join(', ')}
                actions={
                    <>
                        {can('batch.open') && <Button icon="ui/pencil-simple-line" onClick={() => open(<AnimalForm animal={a} />)}>{tr('তথ্য বদলান', 'Change')}</Button>}
                        {can('daily') && a.state === 'milking' && <Button kind="main" icon="farm/milk-can" onClick={() => open(<MilkForm />)}>{tr('দুধ লিখুন', 'Write milk')}</Button>}
                    </>
                }>
                {heldNow(s, { animal: id }) && <p className="held-note"><Pic name="farm/vial" size={26} /><b>{tr('ওষুধের মেয়াদ চলছে, দুধ বা মাংস বেচার আগে দেখে নিন', 'A medicine is still working. Look before you sell milk or meat')}</b></p>}
                {some && (
                    <div className="milk-bars on-band" role="img" aria-label={milk.map((m) => `${Say.when(m.d)}: ${Units.litre((m.am ?? 0) + (m.pm ?? 0))}`).join(', ')}>
                        {milk.map((m) => (
                            <div key={m.d}>
                                <b>{m.am === null && m.pm === null ? '–' : Say.fixed(Core.ratio([(m.am ?? 0) + (m.pm ?? 0)], [100]), 1)}</b>
                                <span className="bar"><i className="pm" style={{ height: `${((m.pm ?? 0) / most) * 100}%` }} /><i className="am" style={{ height: `${((m.am ?? 0) / most) * 100}%` }} /></span>
                                <small>{Say.date(m.d).split(' ')[0]}</small>
                            </div>
                        ))}
                    </div>
                )}
                {some && <p className="key"><i className="am" />{tr('সকাল', 'Morning')} <i className="pm" />{tr('বিকাল', 'Evening')} · {tr('লিটার, শেষ ১৪ দিন', 'litres, last 14 days')}</p>}
            </Band>
            <div className="columns">
                <Panel title={tr('পরিচয়', 'Who it is')}>
                    <dl className="about">
                        {[
                            [tr('কানের ট্যাগ', 'Ear tag'), a.tag], [tr('জাত', 'Breed'), a.breed], [tr('জন্ম', 'Born'), a.born_on && `${Say.date(a.born_on)} ${Say.digits(a.born_on.slice(0, 4))}`], [tr('গোয়াল', 'Barn'), unitOf(s, a.unit_id)?.name],
                        ].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v || tr('লেখা নেই', 'Not written')}</dd></div>)}
                    </dl>
                </Panel>
                <Photos field="animal_id" id={id} />
            </div>
        </div>
    );
}
