import { useState } from 'react';
import { Core, Say, Units, tr, type Growth, type Result, type Turn } from '../core';
import { animalIcon, animalName, heldNow, milkOn, unitOf, url, useFarm, type Animal } from '../farm';
import { AnimalForm, MilkForm } from '../forms';
import { AboutAnimal, fits, GroupFeedForm, GroupForm, LotForm, PlacentaAsk, SaleCardForm, thingsAbout } from '../cattleforms';
import { Band, Button, cx, Empty, Line, Panel, Pic, Pick, useOpen } from '../parts';
import { Photos, Portraits } from '../Photos';
import { Link, usePath } from '../route';
import { CowRing, HerdWheel, ringOf, Rump, TwoLines, Udder } from '../signs/Cattle';
import { Gone } from './FarmPages';
import { MedicinesPart } from './Health';

/** The pages about cattle stand beside each other, so that the list at the side stays short. */
export function HerdTabs() {
    const { s, can } = useFarm();
    const path = usePath();
    const fattening = s.farm.kinds.includes('fattening') || (s.animals ?? []).some((a) => a.lot);
    const tabs = [
        ['/animals', tr('সব পশু', 'All animals')],
        ...((s.animals ?? []).some((a) => a.sex === 'f' && a.state !== 'calf') ? [['/herd', tr('গোয়ালের চক্র', 'Turn of the barn')]] : []),
        ...(s.milk_days ? [['/milk', tr('দুধের হিসাব', 'Milk')]] : []),
        ...(fattening || can('batch.open') ? [['/fattening', tr('মোটাতাজা', 'Fattening')]] : []),
        ...(s.gone?.length ? [['/left', tr('যারা আর নেই', 'Those that left')]] : []),
    ];
    return <nav className="tabs" aria-label={tr('পশুর পাতা', 'Pages about animals')}>{tabs.map(([to, words]) => <Link key={to} to={to} aria-current={path === to ? 'page' : undefined}>{words}</Link>)}</nav>;
}

const ageOf = (born: string | null, today: string) => {
    if (!born) return '–';
    const months = (Number(today.slice(0, 4)) - Number(born.slice(0, 4))) * 12 + Number(today.slice(5, 7)) - Number(born.slice(5, 7)) - (today.slice(8) < born.slice(8) ? 1 : 0);
    if (months < 2) return Say.days(Core.calc('ageDays', { placedOn: born, on: today }));
    const [y, m] = [Math.floor(months / 12), months % 12];
    return [y > 0 && tr(`${Say.number(y)} বছর`, `${y} y`), (m > 0 || y === 0) && tr(`${Say.number(m)} মাস`, `${m} m`)].filter(Boolean).join(' ');
};

/** What comes next in the turn of a cow, the nearest first. */
function nextOf(a: Animal, t: Turn): { icon: string; words: string; on: string }[] {
    const all: [string, string, string | null][] = t.pregnant
        ? [['farm/milk-can', tr('দুধ শুকানো', 'Drying off'), a.state === 'milking' ? t.dry_on : null], ['farm/calf', tr('সম্ভাব্য প্রসব', 'Calving expected'), t.calving_on]]
        : t.served_on
          ? [['farm/semen-straw', tr('ফিরে গরম হয় কি না দেখুন', 'See if she comes back'), t.return_on], ['ui/stethoscope', tr('গর্ভ পরীক্ষা', 'Pregnancy test'), t.check_on]]
          : [['farm/cow', tr('পরের গরম', 'Next heat'), t.heat_on]];
    return all.flatMap(([icon, words, on]) => (on ? [{ icon, words, on }] : []));
}

type Key = 'name' | 'milk' | 'age' | 'weight' | 'next' | 'profit';

/** The herd, group by group: the same line of figures for each, sorted by any of them, and several chosen at once. */
export function AnimalsPage() {
    const { s, can } = useFarm();
    const open = useOpen();
    const all = s.animals ?? [];
    const [text, setText] = useState('');
    const [group, setGroup] = useState<string | null>(null);
    const [by, setBy] = useState<[Key, boolean]>(['name', false]);
    const [chosen, setChosen] = useState<string[]>([]);
    const groups = Core.groups();
    const money = can('see.money');
    const profits = new Map(money ? Core.profits().map((p) => [p.id, p.profit_p]) : []);
    const rows = new Map(all.map((a) => {
        const turn = Core.turn(a), grown = Core.growth(a);
        return [a.id, { a, turn, grown, milk: milkOn(s, a.id, s.today), week: Core.mlPerDay(a.id), next: a.sex === 'f' ? nextOf(a, turn)[0] : undefined, profit: profits.get(a.id) ?? null }];
    }));
    type Row = NonNullable<ReturnType<typeof rows.get>>;
    const value = (r: Row): string | number | null => ({ name: animalName(r.a), milk: r.week, age: r.a.born_on, weight: r.grown.last_g, next: r.next?.on ?? null, profit: r.profit })[by[0]];
    const sorted = (ids: string[]) => ids.map((id) => rows.get(id)!).filter((r) => fits(r.a, text)).sort((x, y) => {
        const [p, q] = [value(x), value(y)];
        // What is not known stands last, whichever way it is sorted.
        if (p === null || q === null) return Number(p === null) - Number(q === null);
        return (typeof p === 'number' && typeof q === 'number' ? p - q : String(p).localeCompare(String(q), 'bn', { numeric: true })) * (by[1] ? -1 : 1);
    });
    const shown = groups.filter((g) => !group || g.group === group).map((g) => ({ ...g, rows: sorted(g.animals) })).filter((g) => g.rows.length);
    const head = (key: Key, words: string, left?: boolean) => (
        <th className={cx(left && 'left')} aria-sort={by[0] === key ? (by[1] ? 'descending' : 'ascending') : undefined}>
            <button type="button" className="sort" onClick={() => setBy([key, by[0] === key ? !by[1] : ['milk', 'weight'].includes(key)])}>{words}<Pic name={by[0] === key && by[1] ? 'ui/arrow-down' : 'ui/arrow-up'} size={14} /></button>
        </th>
    );
    const some = can('batch.open') || can('see.production');
    const toggle = (ids: string[]) => setChosen((o) => (ids.every((id) => o.includes(id)) ? o.filter((id) => !ids.includes(id)) : [...new Set([...o, ...ids])]));
    const here = chosen.filter((id) => rows.has(id));
    const feed = can('daily') && (s.items ?? []).some((i) => i.kind === 'feed');
    const columns = 8 + Number(some) + Number(money);
    return (
        <div className="page">
            <HerdTabs />
            <Band dairy title={tr('সব পশু', 'All animals')} icon="farm/cow" under={groups.map((g) => `${g.name} ${Say.number(g.animals.length)}`).join(', ')}
                actions={
                    <>
                        {all.length > 0 && (can('daily') || can('look')) && <Button icon="farm/ear-tag" onClick={() => open(<AboutAnimal />)}>{tr('ট্যাগ দিয়ে খুঁজুন', 'Find by tag')}</Button>}
                        {can('batch.open') && <Button kind="main" icon="ui/plus" onClick={() => open(<AnimalForm />)}>{tr('পশু যোগ করুন', 'Add an animal')}</Button>}
                    </>
                } />
            <Panel>
                {!all.length && <Empty icon="farm/cow" title={tr('এখনও কোনো পশু যোগ করা হয়নি', 'No animal yet')} words={tr('প্রথম গরু যোগ করলে তার দুধ, বাচ্চা ও চিকিৎসার হিসাব শুরু হবে।', 'Add the first one to begin its milk, calves and treatments.')} />}
                {all.length > 0 && (
                    <div className="tools">
                        <label className="search"><Pic name="ui/magnifying-glass" size={20} /><input type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder={tr('নাম, ট্যাগ বা জাত', 'Name, tag or breed')} aria-label={tr('খুঁজুন', 'Search')} /></label>
                        {groups.length > 1 && <Pick<string | null> chosen={[group]} onPick={setGroup} choices={[{ value: null, words: tr('সব', 'All') }, ...groups.map((g) => ({ value: g.group as string | null, words: `${g.name} ${Say.number(g.animals.length)}` }))]} />}
                    </div>
                )}
                {here.length > 0 && (
                    <div className="chosen-bar" role="status">
                        <b>{tr(`${Say.number(here.length)}টি বাছা`, `${here.length} chosen`)}</b>
                        {can('batch.open') && <Button icon="ui/users-three" onClick={() => open(<GroupForm animals={here} onDone={() => setChosen([])} />)}>{tr('দল বদলান', 'Change group')}</Button>}
                        {feed && <Button icon="farm/feed-sack" onClick={() => open(<GroupFeedForm group="chosen" name={tr('বাছা পশু', 'Chosen animals')} animals={here} />)}>{tr('খাদ্য লিখুন', 'Write feed')}</Button>}
                        <a className="button quiet" target="_blank" rel="noreferrer" href={url(`api/v1/papers/tags?ids=${here.join(',')}&lang=${tr('bn', 'en')}`)}><Pic name="ui/printer" size={20} />{tr('QR ট্যাগ ছাপুন', 'Print QR tags')}</a>
                        <Button kind="bare" icon="ui/x" aria-label={tr('বাছাই তুলে নিন', 'Choose none')} onClick={() => setChosen([])} />
                    </div>
                )}
                {all.length > 0 && !shown.length && <Empty icon="ui/magnifying-glass" title={tr('কিছু পাওয়া যায়নি', 'Nothing found')} words={tr('নাম বা ট্যাগের একটি অংশ লিখে দেখুন।', 'Try a part of the name or the tag.')} />}
                {shown.length > 0 && (
                    <div className="scroll">
                        <table className={cx('table animals herd', some && 'with-check')}>
                            <thead><tr>
                                {some && <th><input type="checkbox" aria-label={tr('সব বাছুন', 'Choose all')} checked={shown.every((g) => g.rows.every((r) => chosen.includes(r.a.id)))} onChange={() => toggle(shown.flatMap((g) => g.rows.map((r) => r.a.id)))} /></th>}
                                {head('name', tr('নাম', 'Name'), true)}<th className="left">{tr('ট্যাগ', 'Tag')}</th><th className="left">{tr('অবস্থা', 'State')}</th>{head('next', tr('সামনে', 'Next'), true)}
                                <th>{tr('আজ দুধ', 'Milk today')}</th>{head('milk', tr('দিনে গড়', 'A day'))}{head('weight', tr('ওজন', 'Weight'))}{head('age', tr('বয়স', 'Age'))}{money && head('profit', tr('৩০ দিনে দিল', 'In 30 days'))}
                            </tr></thead>
                            {shown.map((g) => (
                                <tbody key={g.group}>
                                    <tr className="group-row"><th colSpan={columns} scope="rowgroup"><div>
                                        <Pic name={g.icon} size={26} tone="milk" /><b>{g.name}</b><span>{[tr(`${Say.number(g.rows.length)}টি`, `${g.rows.length}`), g.ml > 0 && tr(`দিনে ${Units.litre(g.ml)}`, `${Units.litre(g.ml)} a day`)].filter(Boolean).join(', ')}</span>
                                        {feed && <button type="button" className="text-button" onClick={() => open(<GroupFeedForm group={g.group} name={g.name} animals={g.animals} />)}>{tr('দলের খাদ্য লিখুন', 'Write the feed of the group')}</button>}
                                    </div></th></tr>
                                    {g.rows.map((r) => <AnimalRow key={r.a.id} row={r} money={money} check={some ? { on: chosen.includes(r.a.id), change: () => toggle([r.a.id]) } : null} />)}
                                </tbody>
                            ))}
                        </table>
                    </div>
                )}
            </Panel>
        </div>
    );
}

function AnimalRow({ row: r, money, check }: { row: { a: Animal; turn: Turn; grown: Growth; milk: number | null; week: number | null; next?: { words: string; on: string }; profit: number | null }; money: boolean; check: { on: boolean; change: () => void } | null }) {
    const { s } = useFarm();
    const { a } = r;
    return (
        <tr className={cx(heldNow(s, { animal: a.id }) && 'held', check?.on && 'chosen')}>
            {check && <td><input type="checkbox" checked={check.on} onChange={check.change} aria-label={tr(`${animalName(a)} বাছুন`, `Choose ${animalName(a)}`)} /></td>}
            <th scope="row"><Link to={`/animal/${a.id}`}><Pic name={animalIcon(a)} size={28} tone="milk" />{animalName(a)}</Link></th>
            <td className="left">{a.tag ?? '–'}</td>
            <td className="left">{r.turn.words}{(r.turn.lost ?? 0) > 0 && !r.turn.pregnant && <small className="watch">{tr(`${Say.days(r.turn.lost!)} বৃথা`, `${Say.days(r.turn.lost!)} lost`)}</small>}</td>
            <td className="left">{r.next ? <>{r.next.words}<small className={cx(r.next.on < s.today && 'watch')}>{Say.when(r.next.on)}</small></> : '–'}</td>
            <td>{r.milk === null ? '–' : Units.litre(r.milk)}</td>
            <td>{r.week === null ? '–' : Units.litre(r.week)}</td>
            <td className={cx(r.grown.stalled && 'watch')}>{r.grown.last_g === null ? '–' : `${r.grown.guess ? '≈ ' : ''}${Units.kg(r.grown.last_g)}`}</td>
            <td>{ageOf(a.born_on, s.today)}</td>
            {money && <td className={cx((r.profit ?? 0) < 0 && 'alarm')}>{r.profit === null ? '–' : Say.about(r.profit)}</td>}
        </tr>
    );
}

// ---- one animal

export function AnimalPage({ id }: { id: string }) {
    const { s, can } = useFarm();
    const open = useOpen();
    const a = s.animals?.find((x) => x.id === id);
    if (!a) return <Gone />;
    const turn = Core.turn(a), ring = a.sex === 'f' && a.state !== 'calf' ? ringOf(turn) : null, next = a.sex === 'f' && a.state !== 'calf' ? nextOf(a, turn) : [];
    const milk = milkOn(s, id, s.today), week = Core.mlPerDay(id), grown = Core.growth(a);
    const held = heldNow(s, { animal: id });
    const waiting = (s.calvings ?? []).filter((c) => c.animal_id === id && c.placenta === 'waiting').at(-1);
    const profit = can('see.money') ? Core.profits().find((p) => p.id === id) : undefined;
    const facts = [
        a.state === 'milking' && { words: tr('আজকের দুধ', 'Milk today'), value: milk === null ? '–' : Units.litre(milk) },
        week !== null && a.state === 'milking' && { words: tr('দিনে গড়', 'A day'), value: Units.litre(week) },
        grown.last_g !== null && { words: grown.guess ? tr('ওজন, আনুমানিক', 'Weight, a guess') : tr('ওজন', 'Weight'), value: Units.kg(grown.last_g) },
        !!a.born_on && a.state !== 'milking' && { words: tr('বয়স', 'Age'), value: ageOf(a.born_on, s.today) },
        profit?.profit_p != null && { words: tr('৩০ দিনে দিল', 'Brought in 30 days'), value: Say.about(profit.profit_p), alarm: profit.profit_p < 0 },
    ].filter((x) => typeof x === 'object');
    const things = thingsAbout(s, a, can);
    const under = [a.name && a.tag && tr(`ট্যাগ ${a.tag}`, `Tag ${a.tag}`), turn.words, !!a.lactation && tr(`${Say.number(a.lactation)} বার প্রসব`, `calved ${a.lactation} times`), a.breed].filter(Boolean).join(', ');
    return (
        <div className="page">
            <Band dairy title={animalName(a)} icon={animalIcon(a)} under={under}
                actions={
                    <>
                        {can('see.production') && <a className="button quiet" target="_blank" rel="noreferrer" href={url(`api/v1/papers/animal/${id}?lang=${tr('bn', 'en')}`)}><Pic name="ui/file-pdf" size={20} />{tr('পশুর ফাইল', 'Its file')}</a>}
                        {can('sell') && <Button icon="ui/share-network" onClick={() => open(<SaleCardForm animal={a} />)}>{tr('বিক্রির কার্ড', 'Card for sale')}</Button>}
                        {things.length > 0 && <Button kind="main" icon="ui/note-pencil" onClick={() => open(<AboutAnimal animal={a} />)}>{tr('এর কথা লিখুন', 'Write about it')}</Button>}
                    </>
                }>
                {held && <p className="held-note"><Pic name="farm/vial" size={26} /><b>{tr('ওষুধের মেয়াদ চলছে, দুধ বা মাংস বেচার আগে দেখে নিন', 'A medicine is still working. Look before you sell milk or meat')}</b></p>}
                <div className={cx('cow-top', !ring && 'plain')}>
                    {ring && <CowRing ring={ring} />}
                    <div className="stack">
                        {next.length > 0 && <ul className="nexts">{next.map((n) => <li key={n.words}><Pic name={n.icon} size={30} tone="milk" /><span>{n.words}</span><b className={cx(n.on < s.today && 'watch')}>{Say.when(n.on)}</b></li>)}</ul>}
                        {ring && <p className="band-hint">{ring.late ? tr(`প্রসবের পর ${Say.days(ring.goal)} পর্যন্ত খালি থাকা ধরা হয় ঠিক। এর বেশি দিন বৃথা যায়।`, `Open for ${Say.days(ring.goal)} after a calving is as planned. Days beyond that bring nothing.`) : turn.pregnant ? tr(`${Say.date(turn.served_on!)}-এর বীজে গাভিন`, `Pregnant from the service of ${Say.date(turn.served_on!)}`) : turn.served_on ? tr(`${Say.date(turn.served_on)} তারিখে বীজ দেওয়া, ধরেছে কি না এখনও জানা নেই`, `Served on ${Say.date(turn.served_on)}, not known yet whether it took`) : tr('নীল বিশ্রাম, হলুদ বীজের সময়', 'Blue is rest, yellow is the time to serve')}</p>}
                        {!ring && a.sex === 'f' && !['calf', 'heifer'].includes(a.state) && can('batch.open') && <p className="band-hint">{tr('শেষ প্রসবের দিন লিখলে এখানে তার চক্র আসবে। ', 'With the day of her last calving her turn comes here. ')}<button type="button" className="text-button" onClick={() => open(<AnimalForm animal={a} />)}>{tr('লিখুন', 'Write it')}</button></p>}
                        <dl className="facts even">{facts.map((f) => <div key={f.words}><dt>{f.words}</dt><dd className={cx('alarm' in f && f.alarm && 'alarm')}>{f.value}</dd></div>)}</dl>
                        {a.state === 'milking' && can('daily') && milk === null && <div className="buttons"><Button icon="farm/milk-can" onClick={() => open(<MilkForm />)}>{tr('আজকের দুধ লিখুন', 'Write the milk of today')}</Button></div>}
                    </div>
                </div>
            </Band>
            <div className="columns wide-left">
                <div className="stack">
                    {waiting && <Panel><ul className="list"><Line icon="ui/warning" title={tr('ফুল পড়েনি', 'The afterbirth is not out')} under={tr('২৪ ঘণ্টায় না পড়লে ডাক্তার ডাকুন', 'Call the vet if it is not out after 24 hours')} onClick={can('daily') ? () => open(<PlacentaAsk calving={waiting.id} />) : undefined} /></ul></Panel>}
                    <MilkOf animal={a} />
                    <GrowthOf animal={a} grown={grown} />
                    <LifeOf animal={a} />
                    <MedicinesPart about={id} />
                    <Photos field="animal_id" id={id} />
                </div>
                <div className="stack">
                    <Portraits id={id} />
                    <BodyOf animal={a} />
                    {profit && (
                        <Panel title={tr('৩০ দিনের হিসাব', 'The last 30 days')} under={tr('কেনা দাম ও মজুরি বাদে, আনুমানিক', 'Without its price and wages, an estimate')}>
                            <dl className="account">
                                <div><dt>{tr(`দুধ, ${Units.litre(profit.ml)}`, `Milk, ${Units.litre(profit.ml)}`)}</dt><dd>{profit.milk_p === null ? tr('দাম জানা নেই', 'no price yet') : Say.about(profit.milk_p)}</dd></div>
                                <div><dt>{tr('খাদ্য', 'Feed')}</dt><dd>{profit.feed_p > 0 && '−'}{Say.about(profit.feed_p)}</dd></div>
                                <div><dt>{tr('চিকিৎসা ও অন্য', 'Treatment and other')}</dt><dd>{profit.other_p > 0 && '−'}{Say.about(profit.other_p)}</dd></div>
                                {profit.profit_p !== null && <div className="sum-row"><dt>{profit.profit_p < 0 ? tr('নিজের খরচ তোলে না', 'Does not pay for herself') : tr('দিল', 'Brought')}</dt><dd className={cx(profit.profit_p < 0 && 'alarm')}>{Say.about(profit.profit_p)}</dd></div>}
                            </dl>
                        </Panel>
                    )}
                    <WhoIs animal={a} turn={turn} />
                </div>
            </div>
        </div>
    );
}

function MilkOf({ animal: a }: { animal: Animal }) {
    const { s } = useFarm();
    const days = Array.from({ length: 14 }, (_, i) => Core.addDays(s.today, i - 13)).map((d) => ({ d, am: milkOn(s, a.id, d, 'am'), pm: milkOn(s, a.id, d, 'pm') }));
    const most = Math.max(1, ...days.map((m) => (m.am ?? 0) + (m.pm ?? 0)));
    const points = (lap?: { weeks: [number, number][] }) => (lap?.weeks ?? []).map(([at, value]) => ({ at, value }));
    const [now, before] = [points(a.laps?.[0]), points(a.laps?.[1])];
    const some = days.some((m) => m.am !== null || m.pm !== null);
    if (!some && now.length < 2) return null;
    return (
        <Panel title={tr('দুধ', 'Milk')} under={now.length > 1 ? (before.length > 1 ? tr('দিনে গড় লিটার, প্রসবের পর থেকে। কাটা রেখা আগের বার।', 'Average litres a day since the calving. The dashes are the time before.') : tr('দিনে গড় লিটার, প্রসবের পর থেকে', 'Average litres a day since the calving')) : tr('লিটার, শেষ ১৪ দিন', 'Litres, the last 14 days')}>
            {now.length > 1 && (
                <TwoLines now={now} before={before} say={(v) => Say.fixed(Core.ratio([v], [100]), 1)} unit={tr('লিটার', 'litres')} from={tr('প্রসব', 'Calving')} to={tr(`${Say.number(Math.max(now.at(-1)!.at, before.at(-1)?.at ?? 0) + 1)} সপ্তাহ`, `week ${Math.max(now.at(-1)!.at, before.at(-1)?.at ?? 0) + 1}`)}
                    words={tr(`দিনে গড় দুধ, সপ্তাহ ধরে। শেষ সপ্তাহে ${Units.litre(now.at(-1)!.value)}`, `Average milk a day, by week. In the last week ${Units.litre(now.at(-1)!.value)}`)} />
            )}
            {some && (
                <>
                    {now.length > 1 && <h3>{tr('শেষ ১৪ দিন', 'The last 14 days')}</h3>}
                    <div className="milk-bars" role="img" aria-label={days.map((m) => `${Say.when(m.d)}: ${Units.litre((m.am ?? 0) + (m.pm ?? 0))}`).join(', ')}>
                        {days.map((m) => (
                            <div key={m.d}>
                                <b>{m.am === null && m.pm === null ? '–' : Say.fixed(Core.ratio([(m.am ?? 0) + (m.pm ?? 0)], [100]), 1)}</b>
                                <span className="bar"><i className="pm" style={{ height: `${((m.pm ?? 0) / most) * 100}%` }} /><i className="am" style={{ height: `${((m.am ?? 0) / most) * 100}%` }} /></span>
                                <small>{Say.date(m.d).split(' ')[0]}</small>
                            </div>
                        ))}
                    </div>
                    <p className="key"><i className="am" />{tr('সকাল', 'Morning')} <i className="pm" />{tr('বিকাল', 'Evening')}</p>
                </>
            )}
        </Panel>
    );
}

const gainWords = (g: number) => tr(`দিনে ${Say.number(g)} গ্রাম`, `${Say.number(g)} g a day`);

function GrowthOf({ animal: a, grown }: { animal: Animal; grown: Growth }) {
    const weights = grown.weights ?? [];
    if (grown.last_g === null) return null;
    const first = weights[0][0];
    return (
        <Panel title={tr('ওজন', 'Weight')} under={a.lot ? tr(`${a.lot} ব্যাচে`, `In the batch ${a.lot}`) : undefined} action={a.lot ? <Link className="more" to="/fattening">{tr('ব্যাচ দেখুন', 'See the batch')}</Link> : undefined}>
            {weights.length > 1 && (
                <TwoLines zero={false} now={weights.map(([on, value]) => ({ at: Core.calc('ageDays', { placedOn: first, on }), value }))} say={(v) => Say.number(Core.ratio([v], [1000]))} unit={tr('কেজি', 'kg')} from={Say.date(first)} to={Say.date(weights.at(-1)![0])} words={tr(`ওজনের রেখা, এখন ${Units.kg(grown.last_g)}`, `Line of the weight, now ${Units.kg(grown.last_g)}`)} />
            )}
            <dl className="facts even">
                <div><dt>{Say.when(grown.last_on!)}{grown.guess ? tr(', ফিতায়', ', by tape') : ''}</dt><dd>{Units.kg(grown.last_g)}</dd></div>
                {grown.gain_g != null && <div><dt>{grown.stalled ? tr('আর বাড়ছে না', 'Not growing any more') : tr('বাড়ছে', 'Growing')}</dt><dd className={cx(grown.stalled && 'watch')}>{gainWords(grown.gain_g)}</dd></div>}
                {grown.target_g != null && <div><dt>{tr('লক্ষ্য', 'Target')}</dt><dd>{Units.kg(grown.target_g)}</dd></div>}
                {grown.kg_cost_p != null && (a.state !== 'milking' || a.lot) && <div><dt>{tr('১ কেজি বাড়াতে খরচ, কেনা দাম ছাড়া', 'Cost of one kg gained, without its price')}</dt><dd>{Say.taka(grown.kg_cost_p)}</dd></div>}
            </dl>
        </Panel>
    );
}

function BodyOf({ animal: a }: { animal: Animal }) {
    const last = (kind: string) => (a.events ?? []).filter((e) => e.kind === kind).at(-1);
    const udder = last('udder'), score = last('score');
    if (!udder && !score) return null;
    const x100 = score?.x100 as number;
    return (
        <Panel title={tr('শরীর ও ওলান', 'Body and udder')}>
            {score && <div className="score-now small"><Rump x100={x100} /><p><b>{Say.fixed(x100, 2)}</b>{Core.cow().scores[Core.ratio([x100], [100]) - 1]}<small>{Say.when(score.on)}</small></p></div>}
            {udder && <><h3>{tr(`ওলান, ${Say.when(udder.on)}`, `Udder, ${Say.when(udder.on)}`)}</h3><Udder marks={udder as unknown as Record<string, number | null>} /></>}
        </Panel>
    );
}

/** The whole life in one line, the newest on top (F039). */
function LifeOf({ animal: a }: { animal: Animal }) {
    const life = Core.life(a);
    const [all, setAll] = useState(false);
    if (!life.length) return null;
    const shown = all ? life : life.slice(0, 8);
    return (
        <Panel title={tr('জীবনের রেখা', 'Its life')}>
            <ol className="life">
                {shown.map((e, i) => <li key={i}><Pic name={e.icon} size={26} tone="milk" /><div><b>{e.title}</b>{e.under && <span>{e.under}</span>}</div><time dateTime={e.on}>{Say.date(e.on)} {Say.digits(e.on.slice(0, 4))}</time></li>)}
            </ol>
            {life.length > shown.length && <Button onClick={() => setAll(true)}>{tr(`আরও ${Say.number(life.length - shown.length)}টি দেখুন`, `See ${life.length - shown.length} more`)}</Button>}
        </Panel>
    );
}

function WhoIs({ animal: a, turn }: { animal: Animal; turn: Turn }) {
    const { s, can } = useFarm();
    const open = useOpen();
    const mother = [...(s.animals ?? []), ...(s.gone ?? [])].find((x) => x.id === a.mother_id);
    const sale = s.shares?.find((x) => x.about_id === a.id);
    const young = (s.animals ?? []).filter((x) => x.mother_id === a.id);
    const none = tr('লেখা নেই', 'Not written');
    return (
        <Panel title={tr('পরিচয়', 'Who it is')} action={can('batch.open') && <Button icon="ui/pencil-simple-line" onClick={() => open(<AnimalForm animal={a} />)}>{tr('বদলান', 'Change')}</Button>}>
            <dl className="about">
                <div><dt>{tr('কানের ট্যাগ', 'Ear tag')}</dt><dd>{a.tag ?? none}</dd></div>
                <div><dt>{tr('চিপ বা RFID', 'Chip or RFID')}</dt><dd>{a.chip ?? none}</dd></div>
                <div><dt>{tr('জাত', 'Breed')}</dt><dd>{a.breed ?? none}</dd></div>
                <div><dt>{tr('জন্ম', 'Born')}</dt><dd>{a.born_on ? `${Say.date(a.born_on)} ${Say.digits(a.born_on.slice(0, 4))}` : none}</dd></div>
                <div><dt>{tr('মা', 'Mother')}</dt><dd>{mother ? (s.animals?.includes(mother as Animal) ? <Link to={`/animal/${mother.id}`}>{animalName(mother)}</Link> : animalName(mother)) : none}</dd></div>
                <div><dt>{tr('বাবা', 'Father')}</dt><dd>{a.father ?? none}</dd></div>
                <div><dt>{tr('গোয়াল', 'Barn')}</dt><dd>{unitOf(s, a.unit_id)?.name ?? none}</dd></div>
                <div><dt>{tr('দল', 'Group')}</dt><dd>{can('batch.open') ? <button type="button" className="text-button" onClick={() => open(<GroupForm animals={[a.id]} />)}>{turn.group_name}</button> : turn.group_name}</dd></div>
                {young.length > 0 && <div className="whole"><dt>{tr('বাচ্চা', 'Young')}</dt><dd>{young.map((y, i) => <span key={y.id}>{i > 0 && ', '}<Link to={`/animal/${y.id}`}>{animalName(y)}</Link></span>)}</dd></div>}
            </dl>
            <ul className="list">
                {sale && can('sell') && <Line icon="ui/share-network" title={tr('বিক্রির কার্ড চালু আছে', 'Its card for sale is open')} under={tr(`${Say.date(sale.until)} পর্যন্ত`, `until ${Say.date(sale.until)}`)} onClick={() => open(<SaleCardForm animal={a} />)} />}
            </ul>
            <div className="qr-row"><TagPicture id={a.id} /><p>{tr('এই QR শুধু আপনার খামারের অ্যাপে পশুটির পাতা খোলে। বাইরের কেউ স্ক্যান করলে কিছুই জানবে না।', 'This QR opens the animal only in the app of your farm. It tells nobody else anything.')} <a target="_blank" rel="noreferrer" href={url(`api/v1/papers/tags?ids=${a.id}&lang=${tr('bn', 'en')}`)}>{tr('ট্যাগ ছাপুন', 'Print the tag')}</a></p></div>
        </Panel>
    );
}

function TagPicture({ id }: { id: string }) {
    const rows = Core.qr(Core.tagMark() + id), n = rows.length;
    return (
        <svg className="tag-qr" viewBox={`-3 -3 ${n + 6} ${n + 6}`} shapeRendering="crispEdges" role="img" aria-label={tr('QR ট্যাগ', 'QR tag')}>
            <rect x="-3" y="-3" width={n + 6} height={n + 6} fill="#fff" />
            <path fill="#000" d={rows.flatMap((r, y) => [...r].map((c, x) => (c === '1' ? `M${x} ${y}h1v1h-1z` : ''))).join('')} />
        </svg>
    );
}

// ---- the turn of the whole barn (F050, F056, F057)

const cow = (id: string, name: string) => <Link to={`/animal/${id}`}>{name}</Link>;

export function HerdPage() {
    const { s, can } = useFarm();
    const females = (s.animals ?? []).filter((a) => a.sex === 'f' && a.state !== 'calf');
    const cows = females.flatMap((a) => { const ring = ringOf(Core.turn(a)); return ring ? [{ id: a.id, name: a.tag ?? a.name ?? '–', ring }] : []; });
    const unknown = females.filter((a) => a.state !== 'heifer' && !a.calved_on);
    const barn = Core.barn(), money = can('see.money');
    const loss = barn.late.reduce((sum, x) => sum + (x.loss_p ?? 0), 0);
    const tasks = Core.tasks().filter((t) => ['heat', 'return', 'pregnancy', 'dry', 'calve', 'placenta'].includes(t.kind));
    return (
        <div className="page">
            <HerdTabs />
            <Band dairy title={tr('গোয়ালের চক্র', 'Turn of the barn')} icon="ui/arrows-clockwise" under={tr('প্রতিটি গাভী এক প্রসব থেকে আরেক প্রসবের কোথায় আছে', 'Where each cow stands between one calving and the next')}>
                <div className="barn-top">
                    {cows.length ? <HerdWheel cows={cows} /> : <Empty icon="farm/cow" title={tr('এখনও চক্র দেখানোর মতো তথ্য নেই', 'Nothing to show yet')} words={tr('গাভীর শেষ প্রসবের দিন লিখলে সে এই চাকায় এসে দাঁড়াবে।', 'Write the last calving of a cow, and she stands on this wheel.')} />}
                    <div className="stack">
                        <h2>{tr('এখন যা করতে হবে', 'What to do now')}</h2>
                        {tasks.length ? <ul className="nexts">{tasks.map((t) => <li key={t.task + t.due_on}><Pic name={t.icon} size={30} tone="milk" /><Link to={`/animal/${t.about}`}>{t.title}</Link><b className={cx(t.due_on < s.today && 'watch')}>{Say.when(t.due_on)}</b></li>)}</ul>
                            : <p>{tr('আজ প্রজননের কোনো কাজ নেই।', 'Nothing about breeding today.')}</p>}
                        {unknown.length > 0 && <p className="band-hint">{tr('শেষ প্রসবের দিন লেখা নেই: ', 'Last calving not written: ')}{unknown.map((a, i) => <span key={a.id}>{i > 0 && ', '}{cow(a.id, animalName(a))}</span>)}</p>}
                    </div>
                </div>
            </Band>
            <div className="columns">
                <div className="stack">
                    <Panel title={tr('যাদের দিন বৃথা যাচ্ছে', 'Losing days')} under={barn.late.length && money ? (barn.day ? tr(`মোট আনুমানিক ক্ষতি ${Say.about(loss)}। দিনে ${Say.taka(barn.day.p)} ধরে, ${barn.day.own ? 'আপনার লেখা হিসাব' : 'দুধের গাভীর গড় খাদ্য খরচ'}।`, `About ${Say.about(loss)} lost in all, with ${Say.taka(barn.day.p)} a day: ${barn.day.own ? 'your own figure' : 'the average feed of a cow in milk'}.`) : tr('খাদ্যের খরচ লিখলে, বা সেটিংসে এক দিনের ক্ষতি লিখলে টাকায় দেখা যাবে', 'Write the feed, or the loss of a day in the settings, to see it in taka')) : undefined}>
                        {barn.late.length ? (
                            <div className="scroll"><table className="table">
                                <thead><tr><th>{tr('গাভী', 'Cow')}</th><th>{tr('খালি', 'Open')}</th><th>{tr('লক্ষ্যের বেশি', 'Over the goal')}</th>{money && barn.day && <th>{tr('ক্ষতি', 'Loss')}</th>}</tr></thead>
                                <tbody>{barn.late.map((x) => <tr key={x.id}><th scope="row">{cow(x.id, x.name)}</th><td>{Say.days(x.open)}</td><td className="watch">{Say.days(x.lost)}</td>{money && barn.day && <td>{Say.about(x.loss_p ?? 0)}</td>}</tr>)}</tbody>
                            </table></div>
                        ) : <p className="hint">{tr('কোনো গাভী লক্ষ্যের চেয়ে বেশি দিন খালি নেই।', 'No cow is open longer than the goal.')}</p>}
                    </Panel>
                    {barn.repeats.length > 0 && (
                        <Panel title={tr('বারবার ফিরছে', 'Coming back again and again')} under={tr('আবার বীজ দেওয়ার আগে ডাক্তার দেখান', 'See the vet before the next service')}>
                            <ul className="list">{barn.repeats.map((r) => <Line key={r.id} dairy icon="ui/arrows-clockwise" title={r.name} value={tr(`${Say.number(r.times)} বার`, `${r.times} times`)} to={`/animal/${r.id}`} />)}</ul>
                        </Panel>
                    )}
                </div>
                <div className="stack">
                    {barn.sires.length > 0 && <Results title={tr('কোন বীজে গর্ভ ধরে', 'Which bull or straw takes')} rows={barn.sires} />}
                    {barn.hands.length > 0 && <Results title={tr('কোন টেকনিশিয়ানের হাতে', 'By technician')} rows={barn.hands} />}
                    {barn.males.length > 0 && (
                        <Panel title={barn.males.every((m) => m.species === 'goat') ? tr('পাঁঠার তালিকা', 'Bucks') : barn.males.some((m) => m.species === 'goat') ? tr('ষাঁড় ও পাঁঠা', 'Bulls and bucks') : tr('ষাঁড়ের তালিকা', 'Bulls')}>
                            <ul className="list">{barn.males.map((m) => <Line key={m.id} dairy icon={m.species === 'cow' ? 'farm/bull' : `farm/${m.species}`} title={m.name} under={m.served ? tr(`${Say.number(m.served)} বার, ধরেছে ${Say.number(m.took)}টি`, `${m.served} services, ${m.took} took`) : tr('এখনও কাউকে দেওয়া হয়নি', 'Not used yet')} to={`/animal/${m.id}`} />)}</ul>
                        </Panel>
                    )}
                    {!barn.sires.length && !barn.males.length && <Panel title={tr('কোন বীজে গর্ভ ধরে', 'Which bull or straw takes')}><p className="hint">{tr('বীজ দেওয়া ও গর্ভ পরীক্ষার ফল লিখলে এখানে ষাঁড়, স্ট্র ও টেকনিশিয়ান ধরে সাফল্য দেখা যাবে।', 'With services and pregnancy tests written, the success of each bull, straw and technician stands here.')}</p></Panel>}
                </div>
            </div>
        </div>
    );
}

/** Below ten decided services a rate is no rate, and the table says so. */
function Results({ title, rows }: { title: string; rows: Result[] }) {
    return (
        <Panel title={title}>
            <div className="scroll"><table className="table">
                <thead><tr><th>{tr('নাম', 'Name')}</th><th>{tr('দেওয়া', 'Served')}</th><th>{tr('ধরেছে', 'Took')}</th><th>{tr('ফিরেছে', 'Came back')}</th><th>{tr('হার', 'Rate')}</th></tr></thead>
                <tbody>{rows.map((r) => <tr key={r.name}><th scope="row">{r.name}</th><td>{Say.number(r.served)}</td><td>{Say.number(r.took)}</td><td>{Say.number(r.not)}</td><td>{r.x10 === null ? tr('ফল আসেনি', 'no result') : r.few ? <span className="hint">{tr('এখনও কম', 'too few')}</span> : `${Say.fixed(r.x10, 1)}%`}</td></tr>)}</tbody>
            </table></div>
            {rows.some((r) => r.few) && <p className="hint">{tr('ফল জানা ১০ বারের কম হলে হার দেখানো হয় না, কারণ তা দিয়ে বিচার করা যায় না।', 'No rate below 10 services with a known result, because it would not say anything.')}</p>}
        </Panel>
    );
}

// ---- fattening (F060, F062)

export function FatteningPage() {
    const { can } = useFarm();
    const open = useOpen();
    const lots = Core.lots(), may = can('batch.open');
    const inTime = (a: Growth) => a.expect_g != null && a.target_g != null ? (a.expect_g >= a.target_g ? tr('সময়মতো পৌঁছাবে', 'gets there in time') : tr(`${Units.kg(a.expect_g)} হবে`, `reaches ${Units.kg(a.expect_g)}`)) : '–';
    return (
        <div className="page">
            <HerdTabs />
            <Band dairy title={tr('মোটাতাজার ব্যাচ', 'Fattening')} icon="farm/bull" under={lots.length ? tr(`${Say.number(lots.length)}টি চলছে`, `${lots.length} running`) : undefined}
                actions={may && <Button kind="main" icon="ui/plus" onClick={() => open(<LotForm />)}>{tr('নতুন ব্যাচ', 'New batch')}</Button>} />
            {!lots.length && <Panel><Empty icon="farm/bull" title={tr('এখনও কোনো ব্যাচ নেই', 'No batch yet')} words={tr('কোরবানি বা অন্য দিন ধরে গরু বেছে লক্ষ্য ওজন ঠিক করুন। তারপর ওজন লিখলেই দেখা যাবে, সময়মতো পৌঁছাবে কি না।', 'Choose the animals, a day such as Eid, and the weight. Each weighing then says whether they get there in time.')} /></Panel>}
            {lots.map((lot) => (
                <Panel key={lot.lot} title={lot.lot} action={may && <Button icon="ui/pencil-simple-line" onClick={() => open(<LotForm lot={lot} />)}>{tr('বদলান', 'Change')}</Button>}
                    under={[tr(`${Say.number(lot.animals.length)}টি`, `${lot.animals.length}`), lot.target_on && Say.date(lot.target_on), lot.days_left !== null && (lot.days_left >= 0 ? tr(`বাকি ${Say.days(lot.days_left)}`, `${Say.days(lot.days_left)} left`) : tr('দিন পার হয়েছে', 'the day has passed')), lot.target_g !== null && tr(`লক্ষ্য ${Units.kg(lot.target_g)}`, `target ${Units.kg(lot.target_g)}`)].filter(Boolean).join(', ')}>
                    <div className="scroll"><table className="table">
                        <thead><tr><th>{tr('পশু', 'Animal')}</th><th>{tr('শেষ ওজন', 'Last weight')}</th><th>{tr('দিনে বাড়ছে', 'Gain a day')}</th><th>{tr('দিনে দরকার', 'Needed a day')}</th><th>{tr('এভাবে চললে', 'Like this it')}</th>{can('see.money') && <th>{tr('১ কেজি বাড়াতে', 'One kg gained')}</th>}<th>{tr('লক্ষ্যের পথে', 'On the way')}</th></tr></thead>
                        <tbody>
                            {lot.animals.map((a) => (
                                <tr key={a.id}>
                                    <th scope="row">{cow(a.id, a.name)}</th>
                                    <td>{a.last_g === null ? tr('ওজন লেখা নেই', 'not weighed') : `${a.guess ? '≈ ' : ''}${Units.kg(a.last_g)}`}{a.last_on && <small>{Say.when(a.last_on)}</small>}</td>
                                    <td className={cx(a.stalled && 'watch')}>{a.gain_g == null ? '–' : tr(`${Say.number(a.gain_g)} গ্রাম`, `${Say.number(a.gain_g)} g`)}{a.stalled && <small className="watch">{tr('আর বাড়ছে না', 'not growing')}</small>}</td>
                                    <td>{a.need_g == null ? '–' : tr(`${Say.number(a.need_g)} গ্রাম`, `${Say.number(a.need_g)} g`)}</td>
                                    <td>{inTime(a)}</td>
                                    {can('see.money') && <td>{a.kg_cost_p == null ? '–' : Say.taka(a.kg_cost_p)}</td>}
                                    <td className="way-cell">{a.last_g !== null && a.target_g ? <span className="way" role="img" aria-label={`${Say.number(Core.ratio([a.last_g, 100], [a.target_g]))}%`}><i style={{ width: `${Math.min(100, (a.last_g / a.target_g) * 100)}%` }} /></span> : '–'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table></div>
                </Panel>
            ))}
            {lots.length > 0 && <p className="hint">{tr('এভাবে চললে কত হবে, তা শেষ দুই ওজনের গড় বৃদ্ধি ধরে হিসাব। নিশ্চয়তা নয়।', 'What they reach is worked out from the gain between the last two weighings. It is no certainty.')}</p>}
        </div>
    );
}

/** Animals that were sold, died or were stolen (F048). */
export function LeftPage() {
    const { s, can } = useFarm();
    const gone = s.gone ?? [], money = can('see.money');
    return (
        <div className="page">
            <HerdTabs />
            <Band dairy title={tr('যারা আর নেই', 'Those that left')} icon="ui/clock-counter-clockwise" under={tr('বিক্রি, মৃত্যু ও চুরি', 'Sold, dead and stolen')} />
            <Panel>
                {!gone.length ? <Empty icon="farm/cow" title={tr('কেউ যায়নি', 'Nobody left')} words={tr('বিক্রি, মৃত্যু বা চুরি লিখলে পশুটি এখানে থাকবে।', 'An animal that is sold, dies or is stolen stays here.')} /> : (
                    <div className="scroll"><table className="table">
                        <thead><tr><th>{tr('নাম', 'Name')}</th><th className="left">{tr('ট্যাগ', 'Tag')}</th><th className="left">{tr('কী হয়েছে', 'What happened')}</th><th>{tr('কবে', 'When')}</th>{money && <th>{tr('দাম', 'Price')}</th>}</tr></thead>
                        <tbody>{gone.map((a) => <tr key={a.id}><th scope="row">{animalName(a)}</th><td className="left">{a.tag ?? '–'}</td><td className="left">{Core.animal(a.state)}</td><td>{a.state_since ? `${Say.date(a.state_since)} ${Say.digits(a.state_since.slice(0, 4))}` : '–'}</td>{money && <td>{a.state === 'sold' && a.income_p != null ? Say.taka(a.income_p) : '–'}</td>}</tr>)}</tbody>
                    </table></div>
                )}
            </Panel>
        </div>
    );
}
