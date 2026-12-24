import { useState } from 'react';
import { Core, Say, Units, tr, type WatchLine, type WhatIf } from '../core';
import { call, unitOf, useFarm, type Past } from '../farm';
import { Band, Button, cx, Empty, Failed, Line, Loading, NumberField, Panel, Pic, Pick, useServer } from '../parts';
import { Link } from '../route';
import { MoneyTabs } from './Reports';

const towards = (l: WatchLine) => (l.to === 'store' || l.id === null ? `/${l.to}` : `/${l.to}/${l.id}`);

/** The farm from far away (F126): where money goes, the largest first, and what stands open today. */
export function OwnerPage() {
    const { s, birds, cattle, can } = useFarm();
    const w = Core.watch();
    const tasks = Core.tasks(), duty = Core.duty();
    const late = tasks.filter((t) => t.due_on < s.today);
    const day = s.day;
    const most = Math.max(1, ...w.lines.map((l) => l.loss_p));
    const cash = Object.values(s.purses ?? {}).reduce((a, b) => a + b, 0);
    return (
        <div className="page">
            <Band dairy={cattle && !birds} icon="ui/eye" title={w.loss_p > 0 ? tr(`৭ দিনে প্রায় ${Say.about(w.loss_p)} চলে গেছে`, `About ${Say.about(w.loss_p)} went away in 7 days`) : tr('৭ দিনে চোখে পড়ার মতো ক্ষতি নেই', 'No loss worth a look in 7 days')}
                under={tr('আপনার খামারের নিজের লেখা থেকে হিসাব', 'Worked out from what is written on your farm')}>
                <dl className="facts">
                    <div><dt>{tr('হাতে আছে', 'In hand')}</dt><dd className={cx(cash < 0 && 'alarm')}>{Say.about(cash)}</dd></div>
                    {day?.cost_p !== undefined && <div><dt>{tr('আজ খরচ', 'Costs today')}</dt><dd>{Say.about(day.cost_p)}</dd></div>}
                    {day?.income_p !== undefined && <div><dt>{tr('আজ বিক্রি', 'Sales today')}</dt><dd>{Say.about(day.income_p)}</dd></div>}
                    {birds && day && <div><dt>{tr('আজ মরেছে', 'Died today')}</dt><dd>{Say.number(day.dead)}</dd></div>}
                    {cattle && day && <div><dt>{tr('আজ দুধ', 'Milk today')}</dt><dd>{Units.litre(day.milk_ml)}</dd></div>}
                </dl>
            </Band>
            <div className="columns wide-left">
                <Panel title={tr('কোথায় নজর দেবেন', 'What to look at')} under={tr('যেখানে বেশি টাকা যাচ্ছে সেটি আগে', 'Where most money goes stands first')}>
                    {!w.lines.length && <Empty icon="ui/check-circle" title={tr('দেখার মতো কিছু নেই', 'Nothing to look at')} words={tr('মৃত্যু, দুধ, মেয়াদ বা বাকিতে টাকা গেলে এখানে আসবে।', 'Money lost to deaths, milk, expiry or old debts shows here.')} />}
                    <ol className="watching">
                        {w.lines.map((l) => (
                            <li key={l.key}>
                                <Link to={towards(l)}>
                                    <Pic name={l.icon} size={34} />
                                    <span><b>{l.title}</b><small>{l.under}</small>{l.stuck_p === undefined && <i><i style={{ width: `${(l.loss_p / most) * 100}%` }} /></i>}</span>
                                    <strong>{l.stuck_p === undefined ? Say.about(l.loss_p) : <>{Say.about(l.stuck_p)}<small>{tr('আটকে আছে', 'waits')}</small></>}</strong>
                                </Link>
                            </li>
                        ))}
                    </ol>
                </Panel>
                <div className="stack">
                    <Panel title={tr('কাজ হয়েছে কি', 'Is the work done')} action={<Link className="more" to="/">{tr('সব কাজ', 'All tasks')}</Link>}>
                        <ul className="list">
                            <Line icon="ui/list-checks" title={tr('আজকের বাকি', 'Open today')} value={Say.number(tasks.length - late.length)} to="/" />
                            <Line icon="ui/warning" title={tr('আগের দিনের পড়ে থাকা', 'Left from earlier days')} value={Say.number(late.length)} tone={late.length ? 'alarm' : undefined} to="/" />
                            {(s.batches ?? []).map((b) => <Line key={b.id} icon={Core.kind(b.kind).icon} title={unitOf(s, b.unit_id)?.name ?? b.name} under={tr(`${Say.number(b.figures.left)}টি, ${Say.number(b.figures.age_days)} দিন`, `${Say.number(b.figures.left)} birds, ${Say.days(b.figures.age_days)}`)} value={b.days.some((d) => d.on === s.today && d.written) ? tr('লেখা হয়েছে', 'written') : tr('লেখা বাকি', 'not written')} tone={b.days.some((d) => d.on === s.today && d.written) ? 'soft' : 'watch'} to={`/batch/${b.id}`} />)}
                        </ul>
                    </Panel>
                    {duty.length > 0 && (
                        <Panel title={tr('কার কাজ কতটা বাকি', 'Who has what left to do')} action={<Link className="more" to="/people">{tr('কে কোন শেড দেখে', 'Who has which shed')}</Link>}>
                            <ul className="list">{duty.map((d, i) => <Line key={i} icon="ui/user-check" title={d.name} under={d.under} value={d.value} tone={d.late ? 'alarm' : d.open ? 'watch' : 'soft'} />)}</ul>
                        </Panel>
                    )}
                    <Panel title={tr('সামনে', 'Ahead')} action={<Link className="more" to="/calendar">{tr('ক্যালেন্ডার', 'Calendar')}</Link>}>
                        <ul className="list">{Core.calendar(60).slice(0, 4).map((c, i) => <Line key={i} icon={c.icon} title={c.title} value={Say.date(c.on)} />)}
                            {can('see.money') && <Line icon="ui/scales" title={tr('খাদ্যের দাম বা দর বদলালে কত থাকবে', 'What is left if feed or the price changes')} to="/money/whatif" />}
                            <Line icon="ui/users-three" title={tr('একই ধরনের অন্য খামারের তুলনায়', 'Beside other farms of the same kind')} to="/others" /></ul>
                    </Panel>
                </div>
            </div>
        </div>
    );
}

const feedSteps = [0, 5000, 10000, 20000];
const priceSteps: Record<WhatIf['what'], number[]> = { meat: [0, 500, 1000, 2000], milk: [0, 200, 500, 1000], eggs: [0, 50, 100, 200] };

/** What dearer feed or a lower price would leave (F127). The table answers all of it at once, and a cell can be chosen. */
export function WhatIfPage() {
    const { birds, cattle, choices } = useFarm();
    // The price that was last tried on "sell today or keep" is tried here too.
    const all = Core.whatIfs().map((x) => ({ ...x, price_p: x.price_p ?? choices.prices?.[x.id] ?? null }));
    const [id, setId] = useState<string | null>(null);
    const [own, setOwn] = useState<Record<string, Partial<WhatIf>>>({});
    const [up, setUp] = useState<number | null>(10000);
    const [down, setDown] = useState<number | null>(0);
    const first = all.find((x) => x.id === id) ?? all[0];
    if (!first) return <div className="page"><MoneyTabs /><Band dairy={cattle && !birds} icon="ui/scales" title={tr('যদি এমন হয়', 'What if')} /><Panel><Empty icon="ui/scales" title={tr('হিসাবের মতো কিছু চলছে না', 'Nothing is running to count with')} words={tr('ব্যাচ চললে বা গাভী দুধ দিলে এখানে হিসাব করা যাবে।', 'With a running batch or cows in milk, it can be counted here.')} /></Panel></div>;
    const d: WhatIf = { ...first, ...own[first.id] };
    const r = Core.whatIf(d, up ?? 0, down ?? 0);
    const now = Core.whatIf(d, 0, 0);
    const set = (k: keyof WhatIf) => (v: number | null) => setOwn((o) => ({ ...o, [first.id]: { ...o[first.id], [k]: v } }));
    const [unit, one] = { meat: [tr('কেজি', 'kg'), tr('১ কেজির দর', 'Price of 1 kg')], milk: [tr('লিটার', 'litres'), tr('১ লিটারের দর', 'Price of 1 litre')], eggs: [tr('টি', 'eggs'), tr('১টি ডিমের দর', 'Price of an egg')] }[d.what];
    const taka = tr('টাকা', 'taka');
    const steps = priceSteps[d.what];
    const lacks = [d.price_p == null && one, d.feed_g == null && tr('কত খাদ্য লাগবে', 'the feed that is needed'), d.feed_price_p == null && tr('খাদ্যের দাম', 'the price of feed'), d.qty == null && tr('কত বেচা হবে', 'how much is sold')].filter(Boolean);
    return (
        <div className="page">
            <MoneyTabs />
            <Band dairy={d.what === 'milk'} icon="ui/scales" title={!r ? tr('যদি এমন হয়', 'What if') : r.profit_p < 0 ? tr(`লোকসান হবে ${Say.about(-r.profit_p)}`, `A loss of ${Say.about(-r.profit_p)}`) : tr(`লাভ থাকবে ${Say.about(r.profit_p)}`, `${Say.about(r.profit_p)} is left`)}
                under={!r ? tr(`হিসাবের জন্য লিখুন: ${lacks.join(', ')}`, `To count, write: ${lacks.join(', ')}`) : r.change_p === 0 ? tr('এখনকার দামেই চললে', 'If prices stay as they are') : tr(`এখনকার দামে থাকত ${Say.about(r.base_p)}, তার চেয়ে ${Say.about(Math.abs(r.change_p))} ${r.change_p < 0 ? 'কম' : 'বেশি'}`, `${Say.about(Math.abs(r.change_p))} ${r.change_p < 0 ? 'less' : 'more'} than the ${Say.about(r.base_p)} at the prices of now`)}>
                {all.length > 1 && <Pick chosen={[first.id]} onPick={setId} choices={all.map((x) => ({ value: x.id, words: x.name }))} />}
            </Band>
            <div className="columns wide-left">
                <Panel title={tr('খাদ্যের দাম আর দর একসঙ্গে', 'Feed and price together')} under={tr('একটি ঘরে চাপ দিলে উপরের হিসাব সেটি ধরে হবে', 'Press a cell, and the sum above follows it')}>
                    {!now ? <Empty icon="ui/scales" title={tr('পাশের ফাঁকা ঘর লিখুন', 'Fill in what is open beside this')} words={tr('সংখ্যা না জেনে লাভ বলা যায় না।', 'No profit can be told without the numbers.')} /> : (
                        <div className="scroll">
                            <table className="table whatif">
                                <thead>
                                    <tr><td /><th colSpan={feedSteps.length} scope="colgroup">{tr('খাদ্যের বস্তায় বেশি', 'A bag of feed costs more by')}</th></tr>
                                    <tr><th scope="row">{tr('দর কম', 'Price lower by')}</th>{feedSteps.map((f) => <th key={f} scope="col">{f ? Say.taka(f, true) : tr('একই', 'same')}</th>)}</tr>
                                </thead>
                                <tbody>
                                    {steps.map((p) => (
                                        <tr key={p}><th scope="row">{p ? Say.taka(p, p % 100 === 0) : tr('একই', 'same')}</th>
                                            {feedSteps.map((f) => {
                                                const x = Core.whatIf(d, f, p)!;
                                                return <td key={f}><button type="button" className={cx('cell', x.profit_p < 0 && 'loss')} aria-pressed={up === f && down === p} onClick={() => { setUp(f); setDown(p); }}>{Say.about(x.profit_p)}</button></td>;
                                            })}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                    <div className="pair">
                        <NumberField title={tr('খাদ্যের দাম বস্তায় বাড়লে', 'A bag of feed dearer by')} unit={taka} places={2} value={up} onChange={setUp} />
                        <NumberField title={tr(`${one} কমলে`, `${one} lower by`)} unit={taka} places={2} value={down} onChange={setDown} />
                    </div>
                    {r?.floor_p != null && <p className="hint">{tr(`খাদ্যের এই দামে ${one} ${Say.taka(r.floor_p, false)}-এর নিচে গেলে লোকসান।`, `With feed at this price, below ${Say.taka(r.floor_p, false)} is a loss.`)}</p>}
                </Panel>
                <Panel title={tr('যা ধরে হিসাব', 'What it rests on')} under={d.what === 'meat' ? (d.days ? tr(`আর ${Say.number(d.days)} দিন পর বেচা ধরে, আপনার আগের ব্যাচের মতো`, `Sold in ${Say.days(d.days)}, as your earlier batches`) : tr('আজই বেচা ধরে', 'As if sold today')) : tr('শেষ ৩০ দিনের মতো আরও ৩০ দিন', 'Thirty days like the last thirty')}>
                    <div className="pair">
                        <NumberField key={`${first.id}p`} title={one} unit={taka} places={2} value={d.price_p} onChange={set('price_p')} />
                        <NumberField key={`${first.id}q`} title={tr('কত বেচা হবে', 'How much is sold')} unit={unit} places={d.what === 'eggs' ? 0 : 3} value={d.qty === null ? null : d.what === 'eggs' ? d.qty / 1000 : d.qty} onChange={(v) => set('qty')(v === null ? null : d.what === 'eggs' ? v * 1000 : v)} />
                        <NumberField key={`${first.id}f`} title={d.what === 'meat' ? tr('আর কত খাদ্য লাগবে', 'Feed still needed') : tr('৩০ দিনের খাদ্য', 'Feed of 30 days')} unit={tr('কেজি', 'kg')} places={3} value={d.feed_g} onChange={set('feed_g')} />
                        {d.what === 'milk' ? <NumberField key="mc" title={tr('৩০ দিনের খরচ, খাদ্যসহ', 'Costs of 30 days, with feed')} unit={taka} places={2} value={d.spent_p} onChange={set('spent_p')} />
                            : <NumberField key={`${first.id}c`} title={tr('১ কেজি খাদ্যের দাম', 'Price of 1 kg of feed')} unit={taka} places={2} value={d.feed_price_p} onChange={set('feed_price_p')} />}
                        {d.what !== 'milk' && <NumberField key={`${first.id}s`} title={d.what === 'meat' ? tr('এ পর্যন্ত খরচ', 'Costs until now') : tr('৩০ দিনের অন্য খরচ', 'Other costs of 30 days')} unit={taka} places={2} value={d.spent_p} onChange={set('spent_p')} />}
                        {d.what === 'meat' && <NumberField key={`${first.id}g`} title={tr('এ পর্যন্ত বিক্রি', 'Sales until now')} unit={taka} places={2} value={d.got_p} onChange={set('got_p')} />}
                    </div>
                    {own[first.id] && <div className="buttons"><Button icon="ui/arrows-clockwise" onClick={() => { const { [first.id]: _gone, ...rest } = own; setOwn(rest); }}>{tr('নিজের হিসাবে ফিরুন', 'Back to the farm’s numbers')}</Button></div>}
                    <p className="hint">{tr('এটি হিসাব, নিশ্চয়তা নয়।', 'This is a sum, not a certainty.')}</p>
                </Panel>
            </div>
        </div>
    );
}

type Ago = { from: string; to: string; was: null | { dead: number; culled: number; feed_g: number; eggs: number; milk_ml: number; cost_p?: number; income_p?: number } };

/** The year of the farm: feasts, seasons, own plans, and what happened at this time a year ago (F132). */
export function CalendarPage() {
    const { s, birds, cattle, can } = useFarm();
    const [days, setDays] = useState(90);
    const { got, wrong, again } = useServer(() => call<Ago>('GET', 'books/ago'), [s.today]);
    const list = Core.calendar(days);
    const months = [...new Set(list.map((x) => x.on.slice(0, 7)))];
    const past = Core.yearAgo<Past>();
    const was = got?.was;
    return (
        <div className="page">
            <Band dairy={cattle && !birds} icon="ui/calendar-blank" title={tr('খামারের ক্যালেন্ডার', 'Calendar of the farm')} under={tr('ঈদ, রমজান, মৌসুম, আর আপনার নিজের পরিকল্পনা', 'Feasts, seasons and your own plans')}
                actions={<Pick chosen={[days]} onPick={setDays} choices={[30, 90, 365].map((n) => ({ value: n, words: n === 365 ? tr('এক বছর', 'A year') : Say.days(n) }))} />} />
            <div className="columns wide-left">
                <Panel title={tr('সামনে কী আছে', 'What comes')} under={tr('চাঁদ দেখার ওপর ঈদ ও রমজান এক দিন আগে-পরে হতে পারে', 'Feasts follow the moon and may fall a day earlier or later')}>
                    {!list.length && <Empty icon="ui/calendar-blank" title={tr('এই কদিনে কিছু নেই', 'Nothing in these days')} words={tr('আরও দূরের দিন দেখতে উপরে সময় বাড়ান।', 'Choose a longer time above to look further.')} />}
                    <div className="months">
                        {months.map((m) => (
                            <section key={m}><h3>{Say.date(`${m}-01`).split(' ').slice(1).join(' ')} {Say.digits(m.slice(0, 4))}</h3>
                                <ol>{list.filter((x) => x.on.startsWith(m)).map((x, i) => <li key={i} className={x.what}><b>{Say.number(+x.on.slice(8))}</b><Pic name={x.icon} size={26} /><span>{x.title}<small>{Say.weekday(x.on)}</small></span></li>)}</ol>
                            </section>
                        ))}
                    </div>
                </Panel>
                <Panel title={tr('গত বছর এই সময়', 'A year ago')} under={got ? `${Say.date(got.from)} – ${Say.date(got.to)}` : undefined}>
                    {wrong ? <Failed trouble={wrong} again={again} /> : !got ? <Loading rows={3} /> : (
                        <>
                            {!was && !past.length && <Empty icon="ui/clock-counter-clockwise" title={tr('গত বছরের লেখা নেই', 'Nothing was written a year ago')} words={tr('এক বছর লেখার পর এখানে আগের বছরের একই সময় দেখা যাবে।', 'After a year of writing, the same time of last year shows here.')} />}
                            {was && <ul className="list">
                                {was.dead + was.culled > 0 && <Line icon="farm/heap" title={tr('মরেছে বা বাদ গেছে', 'Died or culled')} value={Say.number(was.dead + was.culled)} />}
                                {was.eggs > 0 && <Line icon="farm/egg" title={tr('ডিম', 'Eggs')} value={Units.egg(was.eggs)} />}
                                {was.milk_ml > 0 && <Line icon="farm/milk-can" title={tr('দুধ', 'Milk')} value={Units.litre(was.milk_ml)} />}
                                {was.feed_g > 0 && <Line icon="farm/feed-sack" title={tr('খাদ্য', 'Feed')} value={Units.kg(was.feed_g)} />}
                                {!!was.cost_p && <Line icon="ui/arrow-up" title={tr('খরচ', 'Costs')} value={Say.about(was.cost_p)} />}
                                {!!was.income_p && <Line icon="ui/arrow-down" title={tr('বিক্রি', 'Sales')} value={Say.about(was.income_p)} />}
                            </ul>}
                            {past.length > 0 && <ul className="list">{past.map((p) => <Line key={p.id} icon={Core.kind(p.kind).icon} title={p.name} under={[tr(`মৃত্যু ${Say.fixed(p.figures.death_x10 ?? 0, 1)}%`, `${Say.fixed(p.figures.death_x10 ?? 0, 1)}% died`), p.figures.fcr_x100 ? `FCR ${Say.fixed(p.figures.fcr_x100, 2)}` : null].filter(Boolean).join(', ')} value={can('see.money') && p.figures.profit_p != null ? Say.about(p.figures.profit_p) : undefined} to={`/card/${p.id}`} />)}</ul>}
                        </>
                    )}
                </Panel>
            </div>
        </div>
    );
}
