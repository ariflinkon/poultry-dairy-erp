import { useState } from 'react';
import { Core, Say, Units, tr, type Task, type Words } from '../core';
import { dayOf, milkOn, unitOf, useFarm, Trouble, type Animal } from '../farm';
import { BroodForm, HatchCountForm } from '../birdforms';
import { CalfForm, CalveForm, CheckForm, DryForm, HeatForm, PlacentaAsk } from '../cattleforms';
import { AnimalForm, BuyFeedForm, DayForm, MilkForm, PlaceForm, WeighForm } from '../forms';
import { Band, Button, Empty, Line, Panel, useOpen } from '../parts';
import { EntryForm } from '../entryform';
import { go, Link } from '../route';
import { AroundToday } from './Around';
import { RecordDrawer, SignalDrawer } from './Books';
import { ClientsToday } from './Dealers';
import { MedicineDrawer } from './Health';
import { KindsForm } from './Settings';

export function TodayPage() {
    const { s, birds, cattle, can, desk } = useFarm();
    const tasks = Core.tasks();
    const day = s.day;
    const facts = day
        ? [
              birds && { words: tr('মরেছে', 'Died'), value: Say.number(day.dead) },
              birds && { words: tr('খাদ্য', 'Feed'), value: Units.feed(day.feed_g) },
              cattle && { words: tr('দুধ', 'Milk'), value: Units.litre(day.milk_ml) },
              day.cost_p !== undefined && { words: tr('খরচ', 'Costs'), value: Say.taka(day.cost_p) },
              day.income_p !== undefined && { words: tr('বিক্রি', 'Sales'), value: Say.taka(day.income_p) },
          ].filter((x) => !!x)
        : [];
    const nothing = !desk && !s.batches?.length && !s.animals?.length;
    const waiting = (s.waiting ?? []).filter((w) => w.status === 'review').length;
    return (
        <div className="page">
            <Band dairy={cattle && !birds} title={tasks.length ? tr(`${Say.number(tasks.length)}টি কাজ বাকি`, `${tasks.length} ${tasks.length === 1 ? 'task' : 'tasks'} open`) : tr('আজকের সব কাজ শেষ', 'All done for today')}
                under={`${Say.weekday(s.today)}, ${Say.date(s.today)}`}>
                {!nothing && !desk && facts.length > 0 && (
                    <dl className="facts">
                        {facts.map((f) => <div key={f.words}><dt>{tr(`আজ ${f.words}`, `${f.words} today`)}</dt><dd>{f.value}</dd></div>)}
                    </dl>
                )}
            </Band>
            <div className="columns wide-left">
                <Panel title={tr('এখনকার কাজ', 'To do now')}>
                    <ul className="list">
                        {waiting > 0 && <Line icon="ui/question" title={tr(`${Say.number(waiting)}টি লেখা আপনার সিদ্ধান্তের অপেক্ষায়`, `${waiting} waiting for your decision`)} to="/waiting" />}
                        {tasks.map((t) => <TaskLine key={t.task + t.due_on} task={t} />)}
                    </ul>
                    {nothing && <FirstSteps />}
                    {!nothing && !tasks.length && <Empty icon="ui/check-circle" title={tr('এখন আর কিছু বাকি নেই', 'Nothing left for now')} words={tr('নতুন কাজের সময় হলে এখানে আসবে।', 'The next task comes here at its time.')} />}
                </Panel>
                <div className="stack">
                    {birds && !!s.batches?.length && <ShedsToday />}
                    {cattle && !!s.animals?.length && <MilkToday />}
                    {desk ? <ClientsToday /> : <AroundToday />}
                    {can('see.production') && !nothing && !desk && <Evening />}
                </div>
            </div>
        </div>
    );
}

/** All sheds of today beside each other, with the day before next to each number. */
function ShedsToday() {
    const { s, can } = useFarm();
    const open = useOpen();
    const yesterday = Core.addDays(s.today, -1);
    return (
        <Panel title={tr('আজ শেডে শেডে', 'Shed by shed')} under={tr('ছোট সংখ্যা গতকালের', 'The small number is yesterday')} action={<Link className="more" to="/book">{tr('খাতা খুলুন', 'Open the book')}</Link>}>
            <div className="scroll">
                <table className="table">
                    <thead><tr><th>{tr('শেড', 'Shed')}</th><th>{tr('বয়স', 'Age')}</th><th>{tr('আছে', 'Birds')}</th><th>{tr('মরেছে', 'Died')}</th><th>{tr('খাদ্য', 'Feed')}</th><th>{tr('পানি', 'Water')}</th></tr></thead>
                    <tbody>
                        {s.batches!.map((b) => {
                            const now = dayOf(b, s.today);
                            const was = dayOf(b, yesterday);
                            const lost = (d: typeof now) => (d?.written ? Say.number((d.dead ?? 0) + (d.culled ?? 0)) : '–');
                            return (
                                <tr key={b.id}>
                                    <th scope="row"><Link to={`/batch/${b.id}`}>{unitOf(s, b.unit_id)?.name ?? b.name}</Link></th>
                                    <td>{Say.days(b.figures.age_days)}</td>
                                    <td>{Say.number(b.figures.left)}</td>
                                    {now?.written ? (
                                        <>
                                            <td>{lost(now)}<small>{lost(was)}</small></td>
                                            <td>{Units.feed(now.feed_g ?? 0)}<small>{was?.written ? Units.feed(was.feed_g ?? 0) : '–'}</small></td>
                                            <td>{now.water_ml == null ? '–' : Units.litre(now.water_ml)}<small>{was?.water_ml == null ? '–' : Units.litre(was.water_ml)}</small></td>
                                        </>
                                    ) : (
                                        <td colSpan={3} className="open-cell">
                                            {can('daily') ? <Button icon="ui/note-pencil" onClick={() => open(<DayForm batch={b.id} />)} aria-label={tr(`${unitOf(s, b.unit_id)?.name ?? b.name}: আজকের হিসাব লিখুন`, `${unitOf(s, b.unit_id)?.name ?? b.name}: write today`)}>{tr('আজকের লিখুন', 'Write today')}</Button> : tr('লেখা হয়নি', 'not written')}
                                        </td>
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

function MilkToday() {
    const { s } = useFarm();
    const days = [6, 5, 4, 3, 2, 1, 0].map((n) => Core.addDays(s.today, -n));
    const sum = (on: string, session: 'am' | 'pm') => {
        const m = s.milk?.find((x) => x.on === on && x.session === session);
        return m ? Object.values(m.cows).reduce((a, b) => a + b, 0) + m.total_ml : null;
    };
    const most = Math.max(1, ...days.map((d) => (sum(d, 'am') ?? 0) + (sum(d, 'pm') ?? 0)));
    if (days.every((d) => sum(d, 'am') === null && sum(d, 'pm') === null)) return null;
    const cows = s.animals!.filter((a) => a.state === 'milking' && milkOn(s, a.id, s.today) === null).length;
    return (
        <Panel title={tr('দুধ, শেষ ৭ দিন', 'Milk, last 7 days')} under={cows ? tr(`আজ ${Say.number(cows)}টি গাভীর দুধ লেখা বাকি`, `${cows} cows not written today`) : undefined} action={<Link className="more" to={s.milk_days ? '/milk' : '/book'}>{s.milk_days ? tr('দুধের হিসাব', 'See the milk') : tr('খাতা খুলুন', 'Open the book')}</Link>}>
            <div className="milk-bars" role="img" aria-label={days.map((d) => `${Say.when(d)}: ${Units.litre((sum(d, 'am') ?? 0) + (sum(d, 'pm') ?? 0))}`).join(', ')}>
                {days.map((d) => {
                    const [am, pm] = [sum(d, 'am'), sum(d, 'pm')];
                    return (
                        <div key={d}>
                            <b>{am === null && pm === null ? '–' : Say.number(Core.ratio([(am ?? 0) + (pm ?? 0)], [1000]))}</b>
                            <span className="bar"><i className="pm" style={{ height: `${((pm ?? 0) / most) * 100}%` }} /><i className="am" style={{ height: `${((am ?? 0) / most) * 100}%` }} /></span>
                            <small>{Say.date(d).split(' ')[0]}</small>
                        </div>
                    );
                })}
            </div>
            <p className="key"><i className="am" />{tr('সকাল', 'Morning')} <i className="pm" />{tr('বিকাল', 'Evening')} · {tr('লিটার', 'litres')}</p>
        </Panel>
    );
}

/** The day in one message, for the owner's own WhatsApp (F017). It opens there and is sent by the person. */
function Evening() {
    const { tell } = useFarm();
    const words = Core.evening();
    return (
        <Panel title={tr('আজকের সারাংশ', 'The day in short')}>
            <p className="evening">{words}</p>
            <div className="buttons">
                <Button icon="ui/share-network" onClick={() => void navigator.clipboard.writeText(words).then(() => tell(tr('কপি হয়েছে', 'Copied')), () => tell(tr('ব্রাউজার কপি করতে দেয়নি। লেখাটি বেছে নিয়ে কপি করুন।', 'The browser did not allow it. Mark the text and copy it.')))}>{tr('কপি করুন', 'Copy')}</Button>
                <a className="button quiet" href={`https://wa.me/?text=${encodeURIComponent(words)}`} target="_blank" rel="noreferrer">{tr('নিজের WhatsApp-এ খুলুন', 'Open in your WhatsApp')}</a>
            </div>
        </Panel>
    );
}

// These are done by writing, so that nobody can say "done" for a number that nobody wrote.
const byWriting = ['daily', 'missing', 'weigh', 'milk', 'place', 'candle', 'hatch', 'pregnancy', 'dry', 'placenta', 'calf', 'wean', 'vaccine', 'loan', 'safety'];

/** What a task about health, the store or money opens. */
function aboutBooks(t: Task & Words, can: (ability: string) => boolean) {
    const id = t.task.split(':').at(-1)!;
    switch (t.kind) {
        case 'signal': return <SignalDrawer task={t} />;
        case 'vaccine': return can('daily') ? <EntryForm type="vaccine.give" given={{ id }} under={t.title} /> : null;
        case 'loan': return can('see.money') ? <RecordDrawer kind="loan" id={id} /> : null;
        case 'safety': return Core.formMay('safety.save') ? <EntryForm type="safety.save" /> : null;
        case 'stock_low': return can('buy') ? <EntryForm type="stock.buy" given={{ item_id: id }} /> : null;
        case 'isolated': return <RecordDrawer kind="isolate" id={id} />;
        case 'arrives': return can('buy') ? <RecordDrawer kind="order" id={id} /> : null;
        case 'silage': return <RecordDrawer kind="silage" id={id} />;
        case 'visit': case 'lift': case 'paper': case 'ill': return <RecordDrawer kind={t.kind} id={id} />;
        case 'cut': return <RecordDrawer kind="plot" id={id} />;
        case 'hold_ends': return can('see.health') ? <MedicineDrawer id={id} /> : null;
        default: return null;
    }
}

/** The form in which the work on an animal is written, when this person may write it. */
function aboutAnimal(t: Task, a: Animal, can: (ability: string) => boolean) {
    if (t.kind === 'pregnancy') return can('look') ? <CheckForm animal={a} /> : null;
    if (!can('daily')) return null;
    switch (t.kind) {
        case 'heat': case 'return': return <HeatForm animal={a} />;
        case 'dry': return <DryForm animal={a} />;
        case 'calve': return <CalveForm animal={a} />;
        case 'placenta': return <PlacentaAsk calving={t.task.split(':').at(-1)!} />;
        case 'calf': case 'wean': return <CalfForm animal={a} />;
        default: return null;
    }
}

function TaskLine({ task: t }: { task: Task & Words }) {
    const { s, can, write, tell } = useFarm();
    const open = useOpen();
    const [busy, setBusy] = useState(false);
    const batch = s.batches?.find((b) => b.id === t.about);
    const hatch = s.hatches?.find((h) => h.id === t.about);
    const plan = s.plans?.find((p) => p.id === t.about);
    const animal = s.animals?.find((a) => a.id === t.about);
    const act = async (type: string, data: Record<string, unknown>, said: string) => {
        setBusy(true);
        try {
            await write({ type, data }, said);
        } catch (e) {
            if (!(e instanceof Trouble)) throw e;
            tell(e.message);
        } finally {
            setBusy(false);
        }
    };
    const form = batch && t.kind === 'daily' ? <DayForm batch={batch.id} />
        : batch && t.kind === 'missing' ? <DayForm batch={batch.id} day={t.due_on} />
        : batch && t.kind === 'weigh' ? <WeighForm batch={batch} />
        : t.kind === 'milk' ? <MilkForm session={t.task.split(':').at(-1) as 'am' | 'pm'} />
        : t.kind === 'feed_low' && can('buy') ? <BuyFeedForm item={t.about ?? undefined} />
        : batch && t.kind === 'widen' ? <BroodForm batch={batch} />
        : plan && t.kind === 'place' && can('batch.open') ? <PlaceForm plan={plan} />
        : hatch && (t.kind === 'candle' || t.kind === 'hatch') ? <HatchCountForm hatch={hatch} out={t.kind === 'hatch'} />
        : aboutBooks(t, can) ?? (animal ? aboutAnimal(t, animal, can) : null);
    const to = t.kind === 'report' ? `/reports/${t.from}_${t.to}` : t.kind === 'sensor' ? '/safety/air' : t.kind === 'hot' || t.kind === 'cold' ? '/around' : t.kind === 'expires' && can('buy') ? '/store' : t.kind === 'feed_step' && batch ? `/batch/${batch.id}` : animal ? `/animal/${animal.id}` : t.kind === 'light' && batch ? `/eggs/${batch.id}` : t.kind === 'rest' ? `/unit/${t.about}` : t.kind === 'book' && can('see.production') ? '/plans' : undefined;
    const late = t.due_on < s.today;
    return (
        <Line icon={t.icon} title={t.title} under={t.under} tone={late ? 'watch' : 'soft'} value={t.kind === 'missing' ? null : late ? Say.when(t.due_on) : t.time ? Say.clock(t.time) : null}
            to={form ? undefined : to}
            onClick={form ? () => open(form) : undefined}
            after={
                !byWriting.includes(t.kind) && can('daily') ? (
                    <span className="row-buttons">
                        <Button icon="ui/check" disabled={busy} onClick={() => void act('task.mark', { task: t.task, due_on: t.due_on, state: 'done' }, tr('হয়েছে', 'Done'))}>{tr('হয়েছে', 'Done')}</Button>
                        <Button icon="ui/clock-counter-clockwise" disabled={busy} onClick={() => void act('task.mark', { task: t.task, due_on: t.due_on, state: 'later', until: Core.addDays(s.today, 1) }, tr('কাল আবার মনে করানো হবে', 'It comes back tomorrow'))}>{tr('কাল', 'Tomorrow')}</Button>
                        {t.kind === 'own' && <Button kind="bare" icon="ui/x" disabled={busy} aria-label={tr('এই কাজ আর লাগবে না', 'This task is not needed any more')} title={tr('এই কাজ আর লাগবে না', 'This task is not needed any more')} onClick={() => void act('task.end', { id: t.task.split(':').at(-1) }, tr('তালিকা থেকে সরানো হয়েছে', 'Taken off the list'))} />}
                    </span>
                ) : undefined
            } />
    );
}

/** A farm without animals: one step after the other, each a real page (F002). */
export function FirstSteps() {
    const { s, can, birds, cattle } = useFarm();
    const open = useOpen();
    if (!can('batch.open')) {
        return <Empty icon={birds ? 'farm/chick' : 'farm/cow'} title={tr('খামারে এখনও কিছু তোলা হয়নি', 'The farm is still empty')} words={tr('মালিক শেড ও পাখি বা গরু যোগ করলে আপনার কাজ এখানে আসবে।', 'When the owner adds a shed and animals, your work comes here.')} />;
    }
    return (
        <div className="first">
            <h3>{tr('চলুন শুরু করি', 'Let us begin')}</h3>
            <p>{tr('একটি শেড বা একটি গরু দিয়ে শুরু করুন। মাঝপথের ব্যাচও তোলা যায়, আগের হিসাব একবারে লিখে।', 'Begin with one shed or one cow. A batch that is already running works too, with its totals written once.')}</p>
            <ol className="list">
                {can('farm.manage') && <Line icon="ui/squares-four" title={tr('কী কী পালন করেন', 'What you keep')} under={s.farm.kinds.map((k) => Core.kind(k).name).join(', ')} onClick={() => open(<KindsForm />)} />}
                {birds && <Line icon="farm/chick" title={tr('শেডে বাচ্চা তুলুন', 'Put chicks into a shed')} onClick={() => open(<PlaceForm />)} />}
                {cattle && <Line icon="farm/cow" title={tr('প্রথম গরু যোগ করুন', 'Add the first animal')} dairy onClick={() => open(<AnimalForm />)} />}
                <Line icon="ui/map-trifold" title={tr('খামারের নকশা দেখুন', 'See the map of the farm')} onClick={() => go('/farm')} />
            </ol>
        </div>
    );
}
