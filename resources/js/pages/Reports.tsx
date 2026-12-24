import { useState } from 'react';
import { Core, Say, Units, tr } from '../core';
import { call, url, useFarm } from '../farm';
import { Band, cx, Empty, Failed, Line, Loading, NumberField, Panel, Pic, Pick, Button, useServer } from '../parts';
import { Link, usePath } from '../route';
import { monthName } from './Health';

/** The pages about money, side by side. */
export function MoneyTabs() {
    const { can, has, birds } = useFarm();
    const path = usePath();
    if (!can('see.money')) return null;
    const tabs = [
        ['/money', tr('হাতের টাকা', 'In hand')], ['/money/profit', tr('লাভ-ক্ষতি', 'Profit')], ['/money/ahead', tr('সামনের টাকা', 'Money ahead')], ['/money/whatif', tr('যদি এমন হয়', 'What if')],
        ...(has('money') ? [['/money/balance', tr('কী আছে, কী দিতে হবে', 'What there is and what is owed')], ...(can('see.debts') ? [['/money/buyers', tr('ক্রেতার তুলনা', 'Buyers compared')]] : []), ...(birds ? [['/money/feeds', tr('খাদ্যের তুলনা', 'Feeds compared')]] : [])] : []),
    ];
    return <nav className={cx('tabs', birds && 'yolk')} aria-label={tr('টাকার পাতা', 'Pages about money')}>{tabs.map(([to, words]) => <Link key={to} to={to} aria-current={path === to ? 'page' : undefined}>{words}</Link>)}</nav>;
}

type ProfitRow = { key: string | null; name: string | null; profit_p: number; with_own_p: number; income: Record<string, number>; cost: Record<string, number>; own_p: number; wear_p: number };
const sum = (r: Record<string, number>) => Object.values(r).reduce((a, b) => a + b, 0);
const largest = (r: Record<string, number>) => Object.entries(r).sort((a, b) => b[1] - a[1]);

/** Profit by month, batch, shed or animal, each number opened to what it is made of (F115, F112). */
export function ProfitPage() {
    const { s, birds, cattle } = useFarm();
    const [by, setBy] = useState('month');
    const [year, setYear] = useState<string | null>(null);
    const [shut, setShut] = useState<string | null>(null);
    const span = year ? `&from=${year}-01-01&to=${year === s.today.slice(0, 4) ? s.today : `${year}-12-31`}` : '';
    const { got, wrong, again } = useServer(() => call<{ rows: ProfitRow[] }>('GET', `books/profit?by=${by}${span}`), [by, year, s]);
    const rows = got?.rows ?? [], shown = by === 'month' ? [...rows].reverse() : [...rows].sort((a, b) => b.profit_p - a.profit_p);
    const most = Math.max(1, ...rows.map((r) => Math.abs(r.profit_p)));
    const name = (r: ProfitRow) => (by === 'month' ? monthName(r.key!) : by === 'farm' ? s.farm.name : (r.name ?? tr('ভাগ করা হয়নি', 'Not shared out')));
    const own = rows.some((r) => r.own_p !== 0), wear = rows.some((r) => r.wear_p !== 0);
    const open = shown.find((r) => `${r.key}` === shut) ?? null;
    const all = rows.reduce((a, r) => a + r.profit_p, 0), years = [0, 1, 2].map((n) => String(+s.today.slice(0, 4) - n));
    return (
        <div className="page">
            <MoneyTabs />
            <Band dairy={cattle && !birds} icon="ui/chart-line-up" title={!got ? tr('লাভ-ক্ষতি', 'Profit') : all < 0 ? tr(`লোকসান ${Say.about(-all)}`, `Loss ${Say.about(-all)}`) : tr(`লাভ ${Say.about(all)}`, `Profit ${Say.about(all)}`)} under={year ? tr(`${Say.digits(year)} সাল`, year) : tr('শেষ ১২ মাস', 'The last 12 months')}
                actions={<a className="button quiet" href={url(`api/v1/books/excel?lang=${document.documentElement.lang}${span}`)} download>{tr('হিসাবরক্ষকের জন্য Excel', 'Excel for the accountant')}</a>}>
                <div className="band-row">
                    <Pick chosen={[by]} onPick={(b) => { setBy(b); setShut(null); }} choices={[
                        { value: 'month', words: tr('মাস', 'Month') }, ...(birds ? [{ value: 'batch', words: tr('ব্যাচ', 'Batch') }] : []), { value: 'unit', words: birds ? tr('শেড', 'Shed') : tr('গোয়াল', 'Barn') },
                        ...(cattle ? [{ value: 'animal', words: tr('পশু', 'Animal') }] : []), { value: 'farm', words: tr('পুরো খামার', 'The farm') },
                    ]} />
                    <Pick<string | null> chosen={[year]} onPick={setYear} choices={[{ value: null, words: tr('শেষ ১২ মাস', 'Last 12 months') }, ...years.map((y) => ({ value: y as string | null, words: Say.digits(y) }))]} />
                </div>
            </Band>
            <Panel>
                {wrong ? <Failed trouble={wrong} again={again} /> : !got ? <Loading /> : !rows.length ? <Empty icon="ui/chart-line-up" title={tr('এখনও হিসাব নেই', 'No figures yet')} words={tr('খরচ ও বিক্রি লিখলে এখানে লাভ-ক্ষতি আসবে।', 'Write costs and sales, and the profit comes here.')} /> : (
                    <div className="scroll">
                        <table className="table profit">
                            <thead><tr><th /><th>{tr('আয়', 'Income')}</th><th>{tr('খরচ', 'Costs')}</th>{wear && <th>{tr('যন্ত্র ও ঘরের ক্ষয়', 'Wear')}</th>}<th>{tr('লাভ', 'Profit')}</th>{own && <th>{tr('নিজের শ্রম ও খাওয়া ধরে', 'With family work and own use')}</th>}<th /></tr></thead>
                            {shown.map((r) => {
                                const at = `${r.key}`, on = open === r;
                                return (
                                    <tbody key={at}>
                                        <tr className={cx(on && 'chosen')}>
                                            <th scope="row">{name(r)}</th><td>{Say.about(sum(r.income))}</td><td>{Say.about(sum(r.cost))}</td>{wear && <td>{r.wear_p ? Say.about(r.wear_p) : '–'}</td>}
                                            <td className={cx(r.profit_p < 0 && 'alarm')}><b>{Say.about(r.profit_p)}</b><span className={cx('earn', r.profit_p < 0 && 'under')}><i style={{ width: `${(Math.abs(r.profit_p) / most) * 100}%` }} /></span></td>
                                            {own && <td>{Say.about(r.with_own_p)}</td>}
                                            <td><button type="button" className="text-button" aria-expanded={on} onClick={() => setShut(on ? null : at)}>{on ? tr('বন্ধ করুন', 'Close') : tr('ভেতরে দেখুন', 'What is in it')}</button></td>
                                        </tr>
                                        {on && <tr className="inside"><td colSpan={7}><div className="columns">{([['income', tr('আয়', 'Income')], ['cost', tr('খরচ', 'Costs')]] as const).map(([side, title]) => <div key={side}><h3>{title}</h3><Shares rows={largest(r[side])} /></div>)}</div></td></tr>}
                                    </tbody>
                                );
                            })}
                        </table>
                    </div>
                )}
            </Panel>
        </div>
    );
}

function Shares({ rows }: { rows: [string, number][] }) {
    const most = Math.max(1, ...rows.map(([, p]) => p));
    if (!rows.length) return <p className="hint">{tr('কিছু লেখা নেই।', 'Nothing is written.')}</p>;
    return <ul className="shares">{rows.map(([k, p]) => <li key={k}><span>{Core.moneyLine(k)}</span><b>{Say.taka(p)}</b><i><i style={{ width: `${Math.max(0, p / most) * 100}%` }} /></i></li>)}</ul>;
}

/** Money of the coming weeks and what has to be bought (F097, F117). */
export function AheadPage() {
    const { s, birds, cattle, can } = useFarm();
    const [days, setDays] = useState(30);
    const a = Core.ahead(days);
    return (
        <div className="page">
            <MoneyTabs />
            <Band dairy={cattle && !birds} icon="ui/calendar-check" title={a.short_on ? tr(`${Say.date(a.short_on)} টাকায় টান পড়বে`, `Short of money on ${Say.date(a.short_on)}`) : tr(`আগামী ${Say.days(days)} টান পড়বে না`, `It lasts for ${Say.days(days)}`)}
                under={tr('যা লেখা আছে শুধু তা ধরে। নতুন কোনো বিক্রি ধরা হয়নি।', 'Only from what is written. No new sale is counted.')}>
                <Pick chosen={[days]} onPick={setDays} choices={[15, 30, 60].map((d) => ({ value: d, words: Say.days(d) }))} />
                <Purse days={days} a={a} today={s.today} />
            </Band>
            <div className="columns wide-left">
                <Panel title={tr('কোন দিন কী লাগবে', 'What is due, and when')}>
                    {!a.moves.length ? <p className="hint">{tr('এই সময়ে লেখা কোনো কিস্তি, কেনা বা নতুন ব্যাচ নেই।', 'No instalment, purchase or new batch is written for these days.')}</p>
                        : <ul className="list">{a.moves.map((m, i) => <Line key={i} icon="ui/calendar-blank" title={m.what} under={Say.when(m.on)} value={Say.taka(m.p)} />)}</ul>}
                </Panel>
                <div className="stack">
                    {a.needs.length > 0 && <Panel title={tr('কত কিনতে হবে', 'What to buy')} action={can('buy') && <Link className="more" to="/store">{tr('মজুদ দেখুন', 'See the store')}</Link>}><ul className="list">{a.needs.map((n) => <Line key={n.item_id} icon="farm/feed-sack" title={n.name} under={tr(`${Say.date(n.on)}-এর মধ্যে`, `by ${Say.date(n.on)}`)} value={n.packs === null ? Units.kg(n.buy) : `${Say.number(n.packs)} ${Units.feedName('bag')}`} />)}</ul></Panel>}
                    <Panel title={tr('তারিখ নেই এমন বাকি', 'Debts without a day')} under={tr('উপরের হিসাবে ধরা নেই', 'Not counted above')}>
                        <ul className="list"><Line icon="ui/arrow-down" title={tr('আমরা পাব', 'We get')} value={Say.taka(a.owes_us_p)} to="/debts" /><Line icon="ui/arrow-up" title={tr('আমরা দেব', 'We owe')} value={Say.taka(a.we_owe_p)} to="/debts" /></ul>
                    </Panel>
                </div>
            </div>
        </div>
    );
}

/** The purse from today on, going down on each day on which something is due. */
function Purse({ days, a, today }: { days: number; a: ReturnType<typeof Core.ahead>; today: string }) {
    const [w, h] = [1000, 150];
    const at = (day: string) => (Core.calc<number>('ageDays', { placedOn: today, on: day }) / days) * w;
    const steps: [number, number][] = [[0, a.cash_p]];
    let now = a.cash_p;
    for (const m of a.moves) {
        steps.push([at(m.on), now]);
        steps.push([at(m.on), (now += m.p)]);
    }
    steps.push([w, now]);
    const top = Math.max(1, ...steps.map(([, p]) => p)), low = Math.min(0, ...steps.map(([, p]) => p));
    const y = (p: number) => ((top - p) / (top - low)) * (h - 8) + 4;
    const line = steps.map(([x, p], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y(p).toFixed(1)}`).join('');
    return (
        <figure className="purse">
            <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" role="img" aria-label={tr(`এখন হাতে ${Say.taka(a.cash_p)}, ${Say.days(days)} পরে ${Say.taka(a.end_p)}`, `${Say.taka(a.cash_p)} in hand now, ${Say.taka(a.end_p)} after ${Say.days(days)}`)}>
                <path className="purse-fill" d={`${line}L${w} ${y(0)}L0 ${y(0)}Z`} />
                <line className="purse-zero" x1="0" x2={w} y1={y(0)} y2={y(0)} />
                <path className="purse-line" d={line} />
            </svg>
            <figcaption><span>{tr('আজ', 'Today')} <b>{Say.taka(a.cash_p)}</b></span><span>{Say.date(Core.addDays(today, days))} <b className={cx(a.end_p < 0 && 'alarm')}>{Say.taka(a.end_p)}</b></span></figcaption>
        </figure>
    );
}

type BuyerRow = { party_id: string; name: string; what: string; qty: number; amount_p: number; times: number; price_p: number; days_to_pay: number | null };

/** Who pays best and who pays soon (F109). */
export function BuyersPage() {
    const { cattle, birds } = useFarm();
    const { got, wrong, again } = useServer(() => call<{ rows: BuyerRow[] }>('GET', 'books/buyers'), []);
    const kinds = [...new Set((got?.rows ?? []).map((r) => r.what))];
    const each = (what: string) => ({ eggs: tr('প্রতি হাজার', 'a thousand'), milk: tr('প্রতি লিটার', 'a litre') })[what] ?? tr('প্রতি কেজি', 'a kilogram');
    return (
        <div className="page">
            <MoneyTabs />
            <Band dairy={cattle && !birds} icon="ui/storefront" title={tr('ক্রেতার তুলনা', 'Buyers compared')} under={tr('শেষ ১২ মাসের গড়। কে ভালো দাম দেন, আর কে তাড়াতাড়ি টাকা দেন।', 'Averages of the last 12 months: who pays well, and who pays soon.')} />
            {wrong ? <Panel><Failed trouble={wrong} again={again} /></Panel> : !got ? <Panel><Loading /></Panel> : !kinds.length ? <Panel><Empty icon="ui/storefront" title={tr('তুলনা করার মতো বিক্রি নেই', 'No sales to compare')} words={tr('বিক্রি লেখার সময় ক্রেতার নাম দিন।', 'Give the name of the buyer when you write a sale.')} /></Panel> : kinds.map((k) => (
                <Panel key={k} title={Core.moneyLine(k)}>
                    <table className="table">
                        <thead><tr><th>{tr('ক্রেতা', 'Buyer')}</th><th>{tr('দর', 'Price')}, {each(k)}</th><th>{tr('কতবার', 'Times')}</th><th>{tr('মোট', 'All')}</th><th>{tr('টাকা দেন', 'Pays after')}</th></tr></thead>
                        <tbody>{got.rows.filter((r) => r.what === k).sort((a, b) => b.price_p - a.price_p).map((r) => <tr key={r.party_id}><th scope="row"><Link to={`/party/${r.party_id}`}>{r.name}</Link></th><td><b>{Say.taka(r.price_p)}</b></td><td>{Say.number(r.times)}</td><td>{Say.about(r.amount_p)}</td><td>{r.days_to_pay === null ? '–' : r.days_to_pay === 0 ? tr('সঙ্গে সঙ্গে', 'at once') : tr(`${Say.days(r.days_to_pay)} পরে`, Say.days(r.days_to_pay))}</td></tr>)}</tbody>
                    </table>
                </Panel>
            ))}
        </div>
    );
}

/** Which feed gives the cheapest meat, not the cheapest bag (F073). */
export function FeedsPage() {
    const { got, wrong, again } = useServer(() => call<{ rows: { maker: string; batches: number; fcr_x100: number | null; feed_kg_p: number; meat_kg_p: number }[] }>('GET', 'books/feeds'), []);
    return (
        <div className="page">
            <MoneyTabs />
            <Band icon="farm/feed-sack" title={tr('খাদ্যের তুলনা', 'Feeds compared')} under={tr('বস্তার দাম নয়, এক কেজি মাংসে খাদ্যের খরচ', 'Not the price of a bag but the feed in a kilogram of meat')} />
            <Panel>
                {wrong ? <Failed trouble={wrong} again={again} /> : !got ? <Loading /> : !got.rows.length ? <Empty icon="farm/feed-sack" title={tr('এখনও তুলনা করা যায় না', 'Nothing to compare yet')} words={tr('একটি ব্যাচ শেষ হলে তার খাদ্য এখানে আসবে।', 'The feed of a batch comes here when the batch is closed.')} /> : (
                    <table className="table">
                        <thead><tr><th>{tr('কোম্পানি', 'Maker')}</th><th>{tr('এক কেজি মাংসে খাদ্যের খরচ', 'Feed in a kilogram of meat')}</th><th>FCR</th><th>{tr('খাদ্যের কেজি', 'A kilogram of feed')}</th><th>{tr('ব্যাচ', 'Batches')}</th></tr></thead>
                        <tbody>{[...got.rows].sort((a, b) => a.meat_kg_p - b.meat_kg_p).map((r) => <tr key={r.maker}><th scope="row">{r.maker}</th><td><b>{Say.taka(r.meat_kg_p)}</b></td><td>{r.fcr_x100 === null ? '–' : Say.fixed(r.fcr_x100, 2)}</td><td>{Say.taka(r.feed_kg_p)}</td><td>{Say.number(r.batches)}</td></tr>)}</tbody>
                    </table>
                )}
            </Panel>
        </div>
    );
}

type Balance = { trial: { account: string; grade: string | null; p: number }[]; has: Record<string, number>; owes: Record<string, number>; owner: Record<string, number>; even: boolean; living: { p: number; animals: { id: string; name: string; worth_p: number }[] } | null };

/** What the farm has, what it owes, and what is left for the owner (F118), with the worth of the cows beside it (F119). */
export function BalancePage() {
    const { s, birds, cattle, can } = useFarm();
    const { got, wrong, again } = useServer(() => call<Balance>('GET', 'books/balance'), [s]);
    const side = (title: string, r: Record<string, number>, icon: string) => (
        <Panel title={title}>
            <table className="table">
                <tbody>{Object.entries(r).filter(([, p]) => p !== 0).map(([k, p]) => <tr key={k}><th scope="row">{Core.moneyLine(k)}</th><td className={cx(p < 0 && 'alarm')}>{Say.taka(p)}</td></tr>)}{!Object.values(r).some(Boolean) && <tr><td className="what"><Pic name={icon} size={24} /><span>{tr('কিছু নেই', 'Nothing')}</span></td></tr>}</tbody>
                <tfoot><tr><th scope="row">{tr('মোট', 'All')}</th><td>{Say.taka(sum(r))}</td></tr></tfoot>
            </table>
        </Panel>
    );
    return (
        <div className="page">
            <MoneyTabs />
            <Band dairy={cattle && !birds} icon="ui/scales" title={tr('কী আছে, কী দিতে হবে', 'What there is and what is owed')} under={got ? tr(`আজ খামারে মালিকের ${Say.taka(sum(got.owner))}`, `The owner’s part today is ${Say.taka(sum(got.owner))}`) : undefined}
                actions={<a className="button quiet" href={url(`api/v1/books/excel?lang=${document.documentElement.lang}`)} download>{tr('হিসাবরক্ষকের জন্য Excel', 'Excel for the accountant')}</a>} />
            {wrong ? <Panel><Failed trouble={wrong} again={again} /></Panel> : !got ? <Panel><Loading /></Panel> : (
                <>
                    <div className="columns">
                        {side(tr('যা আছে', 'What there is'), got.has, 'ui/wallet')}
                        <div className="stack">{side(tr('যা দিতে হবে', 'What is owed'), got.owes, 'ui/check-circle')}{side(tr('মালিকের', 'The owner’s'), got.owner, 'ui/user-circle')}</div>
                    </div>
                    {cattle && (got.living || can('farm.manage')) && <Living living={got.living} />}
                </>
            )}
        </div>
    );
}

function Living({ living }: { living: Balance['living'] }) {
    const { can, setting, write, tell } = useFarm();
    const rule = setting<{ months?: number; end_p?: number }>('cow_worth', {});
    const [months, setMonths] = useState(rule.months ?? null);
    const [end, setEnd] = useState(rule.end_p ?? null);
    const [busy, setBusy] = useState(false);
    const keep = async () => {
        setBusy(true);
        await write({ type: 'farm.save', data: { settings: { cow_worth: months ? { months, ...(end !== null ? { end_p: end } : {}) } : null } } }).catch((e: Error) => tell(e.message));
        setBusy(false);
    };
    return (
        <Panel title={tr('গরুর বর্তমান মূল্য, আপনার নিয়মে', 'Worth of the cows, by your rule')} under={tr('উপরের হিসাবে এটি ধরা নেই, কারণ গরু কেনার টাকা খরচ হিসেবে লেখা হয়েছে।', 'It is not in the lists above, because the price of the cows was written as a cost.')}>
            <div className="columns">
                {can('farm.manage') && (
                    <form className="stack" onSubmit={(e) => { e.preventDefault(); void keep(); }}>
                        <div className="pair">
                            <NumberField title={tr('কত মাসে দাম কমবে', 'Loses worth over')} unit={tr('মাস', 'months')} value={months} onChange={setMonths} hint={tr('হিসাবরক্ষক বা নিজের অভিজ্ঞতা থেকে', 'From your accountant or what you know')} />
                            <NumberField title={tr('শেষে দাম থাকবে', 'Worth at the end')} unit={tr('টাকা', 'taka')} places={2} value={end} onChange={setEnd} />
                        </div>
                        <div className="buttons"><Button kind="main" type="submit" disabled={busy || (months === (rule.months ?? null) && end === (rule.end_p ?? null))}>{tr('নিয়মটি রাখুন', 'Keep the rule')}</Button></div>
                    </form>
                )}
                {living && <table className="table"><tbody>{living.animals.map((a) => <tr key={a.id}><th scope="row"><Link to={`/animal/${a.id}`}>{a.name}</Link></th><td>{Say.taka(a.worth_p)}</td></tr>)}</tbody><tfoot><tr><th scope="row">{tr('মোট', 'All')}</th><td>{Say.taka(living.p)}</td></tr></tfoot></table>}
            </div>
        </Panel>
    );
}
