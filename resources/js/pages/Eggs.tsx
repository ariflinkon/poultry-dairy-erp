import { useState } from 'react';
import { Core, Say, Units, tr } from '../core';
import { eggStore, laying, planOf, Trouble, unitOf, useFarm, type BatchPlan, type Hatch } from '../farm';
import { CollectForm, EggOutForm, HatchCountForm, HatchForm, LightForm, PlanForm, RearForm } from '../birdforms';
import { PlaceForm } from '../forms';
import { Band, Button, cx, Empty, Line, NumberField, Panel, Pic, Pick, useOpen } from '../parts';
import { go, Link } from '../route';
import { LayLine } from '../signs/Bars';

/** One laying flock: rate, cost of an egg, the store and the light (F031 to F037). */
export function EggsPage({ id }: { id?: string }) {
    const { s, can } = useFarm();
    const open = useOpen();
    const flocks = laying(s.batches);
    const [price, setPrice] = useState<number | null>(null);
    const b = flocks.find((x) => x.id === id) ?? flocks[0];
    if (!b) {
        return (
            <div className="page"><Band title={tr('ডিম', 'Eggs')} icon="farm/egg" /><Panel><Empty icon="farm/layer" title={tr('ডিম দেওয়া কোনো ব্যাচ নেই', 'No laying batch')} words={tr('লেয়ার ব্যাচ তুললে বা কোনো ব্যাচে ডিম তোলা লিখলে এখানে তার হিসাব থাকবে।', 'Put layers in, or write eggs for a batch, and it stands here.')} /></Panel></div>
        );
    }
    const e = Core.eggs(b, price);
    const store = Object.values(eggStore(b)).reduce((a, n) => a + n, 0);
    const plan = planOf(b);
    const standard = s.standards?.[String(b.standard_id)];
    const holds = Core.holds('egg', s.today, { batch: b.id }).length > 0;
    return (
        <div className="page">
            <Band title={tr('ডিম', 'Eggs')} icon="farm/egg" under={<><Link to={`/batch/${b.id}`}>{unitOf(s, b.unit_id)?.name ?? b.name}</Link>, {b.name}</>}
                actions={
                    <>
                        {can('sell') && store > 0 && <Button icon="ui/hand-coins" onClick={() => open(<EggOutForm batch={b} />)}>{tr('বিক্রি বা ব্যবহার', 'Sell or use')}</Button>}
                        {can('daily') && b.figures.left > 0 && <Button kind="main" icon="farm/egg" onClick={() => open(<CollectForm batch={b} />)}>{tr('ডিম তোলা লিখুন', 'Collect eggs')}</Button>}
                    </>
                }>
                {flocks.length > 1 && <Pick chosen={[b.id]} onPick={(x) => go(`/eggs/${x}`)} choices={flocks.map((x) => ({ value: x.id, words: unitOf(s, x.unit_id)?.name ?? x.name, icon: Core.kind(x.kind).icon }))} />}
                {holds && <p className="held-note"><Pic name="farm/vial" size={26} /><b>{tr('ওষুধের মেয়াদ চলছে, ডিম বেচা যাবে না', 'A medicine is still working. The eggs are not to be sold')}</b></p>}
                {e.weeks.length > 0 && <LayLine weeks={e.weeks} />}
                <dl className="facts">
                    <div><dt>{e.rate ? tr(`ডিমের হার, ${Say.when(e.rate.on)}`, `Laying, ${Say.when(e.rate.on)}`) : tr('ডিমের হার', 'Laying')}</dt><dd>{e.rate ? `${Say.fixed(e.rate.alive_x10, 1)}%` : tr('লেখা নেই', 'not written')}</dd></div>
                    {e.rate?.start_x10 != null && <div><dt>{tr('শুরুর মুরগি ধরে', 'By the hens at the start')}</dt><dd>{Say.fixed(e.rate.start_x10, 1)}%</dd></div>}
                    <div><dt>{tr('মজুদে', 'In store')}</dt><dd>{Units.egg(store)}</dd></div>
                    {e.cost?.each_p != null && <div><dt>{tr('একটি ডিমের খরচ', 'Cost of one egg')}</dt><dd>{Say.taka(e.cost.each_p, false)}</dd></div>}
                </dl>
            </Band>
            <div className="columns">
                <div className="stack">
                    {can('see.money') && (
                        <Panel title={tr('একটি ডিমে খরচ', 'What one egg costs')} under={e.cost ? tr(`শেষ ${Say.days(e.cost.days)}, ${Units.egg(e.cost.eggs)}`, `Last ${Say.days(e.cost.days)}, ${Units.egg(e.cost.eggs)}`) : undefined}
                            action={can('batch.open') && <Button icon="ui/pencil-simple-line" onClick={() => open(<RearForm batch={b} />)}>{tr('ডিমের আগের খরচ', 'Cost before laying')}</Button>}>
                            {!e.cost?.each_p && <p className="hint">{tr('ডিম তোলা লেখা হলে হিসাব আসবে।', 'It comes when eggs are written.')}</p>}
                            {e.cost?.each_p != null && (
                                <ul className="list">
                                    <Line icon="farm/feed-sack" title={tr('খাদ্য', 'Feed')} under={e.cost.feed_each_p === null ? undefined : tr(`একটি ডিমে ${Say.taka(e.cost.feed_each_p, false)}`, `${Say.taka(e.cost.feed_each_p, false)} in one egg`)} value={Say.about(e.cost.feed_p)} />
                                    <Line icon="ui/lightning" title={tr('অন্য খরচ', 'Other costs')} value={Say.about(e.cost.other_p)} />
                                    <Line icon="farm/layer" title={tr('ডিমের আগের খরচের ভাগ', 'Share of rearing the hens')} under={e.cost.rear_p === null ? tr('এখনও ধরা হয়নি, তাই আসল খরচ আরও বেশি', 'Not counted yet, so the true cost is higher') : undefined} value={e.cost.rear_p === null ? null : Say.about(e.cost.rear_p)} />
                                </ul>
                            )}
                        </Panel>
                    )}
                    {can('see.money') && (
                        <Panel title={tr('কত দিন রাখা লাভের', 'For how long it pays')} under={tr('একটি ডিমের দাম লিখলে হিসাব আসবে', 'Write what one egg brings')}>
                            <NumberField title={tr('একটি ডিমের দাম', 'Price of one egg')} unit={tr('টাকা', 'taka')} places={2} value={price} onChange={setPrice} />
                            {e.cull && <p className="lead gap"><strong>{e.cull.words}</strong><br />{tr(`দিনে ডিম থেকে ${Say.about(e.cull.income_p)}, খাদ্যে ${Say.about(e.cull.feed_p)}`, `${Say.about(e.cull.income_p)} a day from eggs, ${Say.about(e.cull.feed_p)} for feed`)}</p>}
                            {price !== null && !e.cull && <p className="hint gap">{tr('শেষ ৭ দিনে অন্তত ৩ দিনের ডিম ও খাদ্যের হিসাব লাগবে।', 'It needs eggs and feed of at least 3 of the last 7 days.')}</p>}
                        </Panel>
                    )}
                </div>
                <div className="stack">
                    <Panel title={tr('মজুদ ডিম', 'Eggs in store')} under={tr('পুরোনোটা আগে বেচুন', 'Sell the oldest first')}>
                        {!e.lots.length && <p className="hint">{tr('মজুদে ডিম নেই', 'No eggs in store')}</p>}
                        <div className="hows">
                            {Core.grades().filter((g) => e.lots.some((l) => l.grade === g.id)).map((g) => {
                                const lots = e.lots.filter((l) => l.grade === g.id);
                                const day = (on: string | null) => (on ? Say.when(on) : tr('আরও আগের', 'earlier'));
                                return (
                                    <details key={g.id}>
                                        <summary><span>{g.words}<small>{tr(`সবচেয়ে পুরোনো: ${day(lots[0].on)}`, `Oldest: ${day(lots[0].on)}`)}</small></span><b>{Units.egg(lots.reduce((n, l) => n + l.n, 0))}</b><Pic name="ui/caret-down" size={16} /></summary>
                                        <dl>{lots.map((l) => <div key={l.on}><dt>{day(l.on)}</dt><dd>{Units.egg(l.n)}</dd></div>)}</dl>
                                    </details>
                                );
                            })}
                        </div>
                    </Panel>
                    <Panel title={tr('আলো', 'Light')} under={plan.light?.length ? plan.light_source ?? tr('উৎস লেখা নেই', 'No source written') : undefined} action={can('batch.open') && <Button icon="ui/pencil-simple-line" onClick={() => open(<LightForm batch={b} />)}>{tr('সূচি লিখুন', 'Write the plan')}</Button>}>
                        {!e.light && <p className="hint">{standard?.days?.some((d) => d.light_min != null) ? tr('জাতের তালিকা থেকে সূচি এনে নিতে পারেন', 'You can take the plan from the list of the breed') : tr('কোন সপ্তাহে কত ঘণ্টা আলো, তা লিখলে বদলানোর দিন মনে করাবে', 'Write the hours by weeks, and the day of each change comes up')}</p>}
                        {e.light && (
                            <ul className="list">
                                <Line icon="farm/light" title={tr('এখন দিনে মোট আলো', 'Light a day now')} value={e.light.now_min === null ? tr('শুরু হয়নি', 'not begun') : Core.hours(e.light.now_min)} />
                                {e.light.next_on && <Line icon="ui/calendar-check" title={tr(`${Say.date(e.light.next_on)} থেকে`, `From ${Say.date(e.light.next_on)}`)} value={Core.hours(e.light.next_min!)} />}
                            </ul>
                        )}
                    </Panel>
                </div>
            </div>
        </div>
    );
}

/** Batches to come, and the small hatchery (F029, F038). */
export function PlansPage() {
    const { s, can, write, tell } = useFarm();
    const open = useOpen();
    const may = can('batch.open');
    const drop = async (p: BatchPlan) => {
        try {
            await write({ type: 'plan.end', data: { id: p.id, state: 'dropped' } }, tr('পরিকল্পনা বাদ দেওয়া হয়েছে', 'The plan is dropped'));
        } catch (e) {
            if (!(e instanceof Trouble)) throw e;
            tell(e.message);
        }
    };
    const plans = s.plans ?? [];
    const feasts = Core.feasts();
    const cost = plans.reduce((a, p) => a + (p.cost_p ?? 0), 0);
    return (
        <div className="page">
            <Band title={tr('পরিকল্পনা', 'Plans')} icon="ui/calendar-check" under={feasts.slice(0, 3).map((f) => `${f.name} ${Say.date(f.on)}`).join(', ')}
                actions={may && <><Button icon="farm/hatch" onClick={() => open(<HatchForm />)}>{tr('ডিম বসান', 'Set eggs')}</Button><Button kind="main" icon="ui/plus" onClick={() => open(<PlanForm />)}>{tr('ব্যাচ পরিকল্পনা', 'Plan a batch')}</Button></>} />
            <Panel title={tr('সামনের ব্যাচ', 'Batches to come')} under={cost > 0 ? tr(`সব মিলিয়ে লাগবে প্রায় ${Say.taka(cost, true)}`, `About ${Say.taka(cost, true)} needed in all`) : undefined}>
                {!plans.length && <Empty icon="ui/calendar-check" title={tr('এখনও কোনো পরিকল্পনা নেই', 'No plan yet')} words={tr('ঈদ, রমজান বা যেকোনো দিনের বিক্রি ধরে কবে বাচ্চা তুলতে হবে তা বের করুন।', 'Pick the day of the sale, such as Eid, and see when the chicks have to come.')} />}
                {plans.length > 0 && (
                    <div className="scroll">
                        <table className="table">
                            <thead><tr><th>{tr('কিসের জন্য', 'For')}</th><th className="left">{tr('পাখি', 'Birds')}</th><th className="left">{tr('শেড', 'Shed')}</th><th>{tr('বাচ্চা তোলা', 'Chicks in')}</th><th>{tr('বিক্রি', 'Sale')}</th>{can('see.money') && <th>{tr('খরচ', 'Cost')}</th>}{may && <td />}</tr></thead>
                            <tbody>
                                {plans.map((p) => (
                                    <tr key={p.id}><th scope="row">{p.title ?? Core.kind(p.kind).name}</th><td className="left">{Core.kind(p.kind).name}, {tr(`${Say.number(p.birds)}টি`, Say.number(p.birds))}</td><td className="left">{unitOf(s, p.unit_id)?.name ?? '–'}</td>
                                        <td className={cx(p.place_on < s.today && 'watch')}>{Say.date(p.place_on)}</td><td>{Say.date(p.sell_on)}</td>{can('see.money') && <td>{p.cost_p == null ? '–' : Say.taka(p.cost_p, true)}</td>}
                                        {may && <td><span className="row-buttons"><Button icon="farm/chick" onClick={() => open(<PlaceForm plan={p} />)}>{tr('বাচ্চা তুলুন', 'Put chicks in')}</Button><Button kind="bare" icon="ui/pencil-simple-line" aria-label={tr('বদলান', 'Change')} onClick={() => open(<PlanForm plan={p} />)} /><Button kind="bare" icon="ui/x" aria-label={tr('বাদ দিন', 'Drop')} onClick={() => void drop(p)} /></span></td>}</tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </Panel>
            <Panel title={tr('হ্যাচারি', 'Hatchery')} under={tr('বসানো ডিম, পরীক্ষা ও ফোটার হার', 'Eggs set, looked through and hatched')}>
                {!s.hatches?.length && <Empty icon="farm/hatch" title={tr('কোনো ডিম বসানো নেই', 'No eggs are set')} words={tr('ডিম বসালে আলোয় ধরে পরীক্ষা ও ফোটার দিন মনে করাবে।', 'Set eggs, and the day to look through them and the day of hatching come up.')} />}
                {!!s.hatches?.length && (
                    <div className="scroll">
                        <table className="table">
                            <thead><tr><th>{tr('বসানো', 'Set')}</th><th className="left">{tr('পাখি', 'Birds')}</th><th>{tr('ডিম', 'Eggs')}</th><th>{tr('অনুর্বর', 'Not fertile')}</th><th>{tr('নষ্ট', 'Dead')}</th><th>{tr('ফোটার দিন', 'Hatching')}</th><th>{tr('ফুটেছে', 'Hatched')}</th><th>{tr('সব ডিমে', 'Of all')}</th><th>{tr('উর্বর ডিমে', 'Of fertile')}</th><td /></tr></thead>
                            <tbody>{s.hatches.map((h) => <HatchRow key={h.id} hatch={h} />)}</tbody>
                        </table>
                    </div>
                )}
            </Panel>
        </div>
    );
}

function HatchRow({ hatch: h }: { hatch: Hatch }) {
    const { can } = useFarm();
    const open = useOpen();
    const r = Core.hatch(h);
    const out = h.hatched_on !== null;
    const n = (v: number | null) => (v === null ? '–' : Say.number(v));
    const part = (v: number | null) => (v === null ? '–' : `${Say.fixed(v, 1)}%`);
    return (
        <tr>
            <th scope="row">{Say.date(h.set_on)}</th><td className="left">{h.name ?? Core.hatchings().find((x) => x.id === h.species)?.words}</td><td>{Say.number(h.eggs)}</td>
            <td>{n(h.clear)}{r.fertile_x10 !== null && <small>{tr(`উর্বর ${part(r.fertile_x10)}`, `${part(r.fertile_x10)} fertile`)}</small>}</td><td>{n(h.dead)}</td><td>{Say.date(h.hatched_on ?? r.out_on)}</td>
            <td><b>{n(h.hatched)}</b>{!!h.weak && <small>{tr(`${Say.number(h.weak)}টি দুর্বল`, `${h.weak} weak`)}</small>}</td><td>{part(r.of_all_x10)}</td><td>{part(r.of_fertile_x10)}</td>
            <td><span className="row-buttons">
                {!out && can('daily') && <><Button icon="farm/candle-egg" onClick={() => open(<HatchCountForm hatch={h} out={false} />)}>{h.checked_on ? tr('আবার পরীক্ষা', 'Check again') : tr('পরীক্ষা', 'Check')}</Button><Button icon="farm/hatch" onClick={() => open(<HatchCountForm hatch={h} out />)}>{tr('ফুটেছে', 'Hatched')}</Button></>}
                {out && !!h.hatched && can('batch.open') && <Button icon="farm/chick" onClick={() => open(<PlaceForm chicks={h.hatched!} />)}>{tr('শেডে তুলুন', 'Put in a shed')}</Button>}
            </span></td>
        </tr>
    );
}
