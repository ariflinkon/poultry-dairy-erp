import { Core, Say, Units, tr } from '../core';
import { feedsOf, unitOf, useFarm } from '../farm';
import { BuyFeedForm, ExpenseForm, PurseForm } from '../forms';
import { Band, Button, cx, Empty, Panel, Pic, useOpen } from '../parts';
import { Link } from '../route';
import { WriteButton } from '../entryform';
import { HistoryList } from './History';
import { MoneyTabs } from './Reports';

export function MoneyPage() {
    const { s, can, birds, cattle } = useFarm();
    const open = useOpen();
    const sees = can('see.money') && !!s.purses;
    const purses = ['cash', 'bkash', 'nagad', 'bank'].map((p) => ({ p, sum: s.purses?.[p] ?? 0 }));
    const sum = purses.reduce((a, x) => a + x.sum, 0);
    const batches = sees ? (s.batches ?? []) : [];
    const kinds = [...new Set(batches.flatMap((b) => Object.entries(b.figures.costs_p ?? {}).filter(([, p]) => p !== 0).map(([k]) => k)))].sort((a, b) => total(b) - total(a));
    function total(kind: string) {
        return batches.reduce((a, b) => a + (b.figures.costs_p?.[kind] ?? 0), 0);
    }
    const feeds = feedsOf(s);
    return (
        <div className="page">
            <MoneyTabs />
            <Band dairy={cattle && !birds} icon="ui/wallet" title={sees ? Say.taka(sum) : tr('টাকা', 'Money')} under={sees ? (sum < 0 ? tr('লেখা হিসাবে ঘাটতি', 'Short, as it is written') : tr('সব মিলিয়ে হাতে আছে', 'In hand, all together')) : undefined}
                actions={
                    <>
                        {sees && can('expense') && <Button icon="ui/wallet" onClick={() => open(<PurseForm />)}>{tr('জমা, তোলা ও সরানো', 'Put in, take out, move')}</Button>}
                        <WriteButton type="other.sell" icon="ui/hand-coins">{tr('অন্য বিক্রি', 'Another sale')}</WriteButton>
                        {can('buy') && <Button icon="farm/feed-sack" onClick={() => open(<BuyFeedForm />)}>{tr('খাদ্য কেনা', 'Feed bought')}</Button>}
                        {can('expense') && <Button kind="main" icon="ui/hand-coins" onClick={() => open(<ExpenseForm />)}>{tr('খরচ লিখুন', 'Write an expense')}</Button>}
                    </>
                }>
                {sees && (
                    <dl className="facts">
                        {purses.map(({ p, sum: x }) => (x !== 0 || p === 'cash') && <div key={p}><dt>{Core.purse(p)}</dt><dd className={cx(x < 0 && 'alarm')}>{Say.taka(x)}</dd></div>)}
                    </dl>
                )}
                {sees && sum < 0 && <p className="band-hint">{tr('শুরুতে হাতে যা ছিল, তা "জমা" দিয়ে লিখলে হিসাব মিলবে।', 'Write what was there at the start with "Put in", and this comes right.')}</p>}
            </Band>
            <div className="columns wide-left">
                <div className="stack">
                    {batches.length > 0 && kinds.length > 0 && (
                        <Panel title={tr('ব্যাচ ধরে খরচ', 'Costs by batch')} under={tr('শুধু চলতি ব্যাচ, শুরু থেকে আজ পর্যন্ত', 'Running batches, from their first day until today')}>
                            <div className="scroll">
                                <table className="table compare">
                                    <thead><tr><td />{batches.map((b) => <th key={b.id} scope="col"><Link to={`/batch/${b.id}`}><Pic name={Core.kind(b.kind).icon} size={24} />{unitOf(s, b.unit_id)?.name ?? b.name}</Link></th>)}{batches.length > 1 && <th scope="col">{tr('সব মিলিয়ে', 'Together')}</th>}</tr></thead>
                                    <tbody>
                                        {kinds.map((k) => <tr key={k}><th scope="row">{Core.expense(k)}</th>{batches.map((b) => <td key={b.id}>{b.figures.costs_p?.[k] ? Say.taka(b.figures.costs_p[k]) : '–'}</td>)}{batches.length > 1 && <td><b>{Say.taka(total(k))}</b></td>}</tr>)}
                                    </tbody>
                                    <tfoot>
                                        <tr><th scope="row">{tr('মোট খরচ', 'All costs')}</th>{batches.map((b) => <td key={b.id}>{Say.taka(b.figures.cost_p ?? 0)}</td>)}{batches.length > 1 && <td>{Say.taka(batches.reduce((a, b) => a + (b.figures.cost_p ?? 0), 0))}</td>}</tr>
                                        {batches.some((b) => b.figures.income_p) && <tr><th scope="row">{tr('বিক্রি', 'Sales')}</th>{batches.map((b) => <td key={b.id}>{Say.taka(b.figures.income_p ?? 0)}</td>)}{batches.length > 1 && <td>{Say.taka(batches.reduce((a, b) => a + (b.figures.income_p ?? 0), 0))}</td>}</tr>}
                                    </tfoot>
                                </table>
                            </div>
                        </Panel>
                    )}
                    <Panel title={tr('খরচের খাতা', 'Book of expenses')}><HistoryList type="expense.add" /></Panel>
                </div>
                <Panel title={tr('খাদ্যের মজুদ', 'Feed in store')}>
                    {!feeds.length && <Empty icon="farm/feed-sack" title={tr('এখনও খাদ্য কেনা লেখা হয়নি', 'No feed bought yet')} words={tr('কেনা লিখলে মজুদ আর কত দিন চলবে তা এখানে আসবে।', 'Write what you buy, and what is left and how long it lasts stands here.')}>{can('buy') && <Button kind="main" icon="ui/plus" onClick={() => open(<BuyFeedForm />)}>{tr('খাদ্য কেনা লিখুন', 'Write feed bought')}</Button>}</Empty>}
                    <ul className="stock">
                        {feeds.map((f) => {
                            const left = f.in_store < 0 ? null : Core.calc<number | null>('daysLeft', { stock: f.in_store, perDay: f.use_per_day });
                            return (
                                <li key={f.id}>
                                    <Pic name="farm/feed-sack" size={34} />
                                    <span><b>{f.name}</b><small className={cx(f.in_store < 0 && 'alarm', left !== null && left <= 3 && 'watch')}>
                                        {f.in_store < 0 ? tr('কেনার চেয়ে বেশি খরচ লেখা। কেনা লেখা বাদ পড়েছে কি না দেখুন', 'More was used than bought. See whether a purchase was forgotten') : left === null ? tr('এই সপ্তাহে খরচ লেখা নেই', 'Nothing used this week') : left === 0 ? tr('এক দিনও চলবে না', 'Not enough for a day') : tr(`আর ${Say.number(left)} দিন চলবে`, `Lasts ${Say.days(left)}`)}
                                    </small></span>
                                    <b className={cx(f.in_store < 0 && 'alarm')}>{Units.feed(f.in_store, f.pack)}</b>
                                    {can('buy') && <Button icon="ui/plus" aria-label={tr(`${f.name} কেনা লিখুন`, `Write ${f.name} bought`)} onClick={() => open(<BuyFeedForm item={f.id} />)} />}
                                </li>
                            );
                        })}
                    </ul>
                </Panel>
            </div>
        </div>
    );
}
