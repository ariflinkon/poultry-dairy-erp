import { useState } from 'react';
import { MilkTestForm, SellMilkForm, UseMilkForm } from '../cattleforms';
import { Core, Say, Units, tr, type MilkTest } from '../core';
import { useFarm } from '../farm';
import { MilkForm } from '../forms';
import { Band, Button, cx, Panel, Pick, useOpen } from '../parts';
import { Link } from '../route';
import { HerdTabs } from './Cattle';

const names = () => [
    ['sold', tr('বিক্রি', 'Sold')], ['calf', tr('বাছুর খেল', 'For the calves')], ['home', tr('বাড়ি', 'At home')], ['wasted', tr('নষ্ট', 'Wasted')], ['held', tr('ওষুধের জন্য ফেলা', 'Thrown away, medicine')],
] as ['sold' | 'calf' | 'home' | 'wasted' | 'held', string][];

/** Where the milk went (F042), what it was worth (F043), and which cow pays for herself (F044). */
export function MilkPage() {
    const { s, can } = useFarm();
    const open = useOpen();
    const [back, setBack] = useState(7);
    const w = Core.where(back), tank = s.tank_ml ?? 0;
    const gap = w.unexplained;
    const parts = names().filter(([k]) => w[k] > 0);
    return (
        <div className="page">
            <HerdTabs />
            <Band dairy title={tr('দুধের হিসাব', 'Milk')} icon="farm/milk-can" under={back === 1 ? tr(`আজ দোহানো ${Units.litre(w.milked)}`, `Milked today: ${Units.litre(w.milked)}`) : tr(`${Say.number(back)} দিনে দোহানো ${Units.litre(w.milked)}`, `Milked in ${back} days: ${Units.litre(w.milked)}`)}
                actions={
                    <>
                        {can('daily') && <Button icon="farm/milk-can" onClick={() => open(<MilkForm />)}>{tr('দুধ লিখুন', 'Write milk')}</Button>}
                        {can('sell') && <Button kind="main" icon="ui/hand-coins" onClick={() => open(<SellMilkForm />)}>{tr('দুধ বিক্রি', 'Milk sold')}</Button>}
                    </>
                }>
                <Pick chosen={[back]} onPick={setBack} choices={[{ value: 1, words: tr('আজ', 'Today') }, { value: 7, words: tr('৭ দিন', '7 days') }, { value: 30, words: tr('৩০ দিন', '30 days') }]} />
                {w.milked > 0 && (
                    <>
                        <div className="milk-way" role="img" aria-label={[...parts.map(([k, words]) => `${words}: ${Units.litre(w[k])}`), ...(gap > 0 ? [tr(`লেখা নেই: ${Units.litre(gap)}`, `Not written: ${Units.litre(gap)}`)] : [])].join(', ')}>
                            {parts.map(([k]) => <i key={k} className={`w-${k}`} style={{ flexGrow: w[k] }} />)}
                            {gap > 0 && <i className="w-gap" style={{ flexGrow: gap }} />}
                        </div>
                        <ul className="milk-way-key">
                            {parts.map(([k, words]) => <li key={k}><i className={`w-${k}`} />{words} <b>{Units.litre(w[k])}</b></li>)}
                            {gap > 0 && <li><i className="w-gap" />{tr('কোথায় গেল লেখা নেই', 'Not written where it went')} <b>{Units.litre(gap)}</b></li>}
                        </ul>
                    </>
                )}
                <div className="band-row">
                    <p className="band-words">{gap === 0 ? tr('সব দুধের হিসাব মিলেছে।', 'All the milk is explained.') : gap < 0 ? tr(`দোহানোর চেয়ে ${Units.litre(-gap)} বেশি লেখা। বাদ পড়া বা ভুল লেখা খুঁজে দেখুন।`, `${Units.litre(-gap)} more went out than was milked. Look for an entry that is missing or wrong.`)
                        : tank > 0 ? tr(`ক্যানে থাকলে পরে বিক্রি লিখলে মিলবে। এখন ক্যানে থাকার কথা ${Units.litre(tank)}।`, `If it is in the can, the sale explains it later. The can should hold ${Units.litre(tank)} now.`) : tr('বাদ পড়া লেখা খুঁজে দেখুন।', 'Look for an entry that was forgotten.')}</p>
                    {can('daily') && <Button icon="ui/note-pencil" onClick={() => open(<UseMilkForm />)}>{tr('বাছুর, বাড়ি বা নষ্ট লিখুন', 'For calves, home, or wasted')}</Button>}
                </div>
            </Band>
            <div className={cx(can('see.money') && 'columns')}>
                {can('see.money') && <Earners />}
                <Tests />
            </div>
        </div>
    );
}

/** What each cow brought in thirty days, those that do not pay for themselves on top. */
function Earners() {
    const { s } = useFarm();
    const rows = Core.profits(), price = s.milk_price_p ?? null;
    const most = Math.max(1, ...rows.map((r) => Math.abs(r.profit_p ?? 0)));
    return (
        <Panel title={tr('কোন গাভী কত দেয়', 'What each cow earns')} under={tr('গত ৩০ দিন', 'The last 30 days')}>
            {!rows.length && <p className="hint">{tr('গাভী ধরে দুধ আর দলের খাদ্য লিখলে এখানে আসবে।', 'Write the milk of each cow and the feed of the groups.')}</p>}
            {rows.length > 0 && price === null && <p className="lead">{tr('দুধের দাম জানা নেই। একটি বিক্রি লিখলে গড় দাম ধরে হিসাব হবে।', 'The price of milk is not known. Write one sale, and the average price is used.')}</p>}
            {rows.length > 0 && (
                <div className="scroll"><table className="table earners">
                    <thead><tr><th>{tr('গাভী', 'Cow')}</th><th>{tr('দুধ', 'Milk')}</th><th>{tr('আয়', 'Income')}</th><th>{tr('খাদ্য', 'Feed')}</th><th>{tr('অন্য', 'Other')}</th><th>{tr('দিল', 'Brought')}</th></tr></thead>
                    <tbody>
                        {rows.map((r) => (
                            <tr key={r.id}>
                                <th scope="row"><Link to={`/animal/${r.id}`}>{r.name}</Link></th>
                                <td>{Units.litre(r.ml)}</td><td>{r.milk_p === null ? '–' : Say.about(r.milk_p)}</td><td>{Say.about(r.feed_p)}</td><td>{Say.about(r.other_p)}</td>
                                <td className={cx((r.profit_p ?? 0) < 0 && 'alarm')}>{r.profit_p === null ? '–' : <><b>{Say.about(r.profit_p)}</b><span className={cx('earn', r.profit_p < 0 && 'under')}><i style={{ width: `${(Math.abs(r.profit_p) / most) * 100}%` }} /></span></>}</td>
                            </tr>
                        ))}
                    </tbody>
                </table></div>
            )}
            {price !== null && rows.length > 0 && <p className="hint">{tr(`দুধ ধরা হয়েছে ৩০ দিনের গড় দাম ${Say.taka(price)} লিটার দরে। দলের খাদ্য সমান ভাগে। কেনা দাম ও মজুরি এতে নেই, তাই এটি আনুমানিক।`, `Milk at the average price of 30 days, ${Say.taka(price)} a litre; the feed of a group in equal parts. Her price and wages are not in it, so it is an estimate.`)}</p>}
        </Panel>
    );
}

/** Own tests beside the receipts of the centre (F043). */
function Tests() {
    const { can } = useFarm();
    const open = useOpen();
    const days = Core.milkTests();
    const cells = (t: MilkTest | null) => (t ? [t.fat_x100 == null ? '–' : Say.fixed(t.fat_x100, 2), t.snf_x100 == null ? '–' : Say.fixed(t.snf_x100, 2)] : ['–', '–']);
    return (
        <Panel title={tr('দুধের মান', 'Quality of the milk')} under={tr('নিজের পরীক্ষা আর কেন্দ্রের রসিদ পাশাপাশি', 'The own test beside the receipt of the centre')} action={can('daily') && <Button icon="ui/plus" onClick={() => open(<MilkTestForm />)}>{tr('লিখুন', 'Write')}</Button>}>
            {!days.length ? <p className="hint">{tr('নিজের যন্ত্রের ফল আর সংগ্রহ কেন্দ্রের রসিদ দুটোই লিখুন। মাপে গরমিল থাকলে এখানে ধরা পড়বে।', 'Write both your own result and the receipt of the centre. A difference shows up here.')}</p> : (
                <div className="scroll"><table className="table tests">
                    <thead>
                        <tr><td /><th colSpan={2} scope="colgroup">{tr('নিজের', 'Own')}</th><th colSpan={2} scope="colgroup">{tr('কেন্দ্র', 'Centre')}</th><td /></tr>
                        <tr><th>{tr('দিন', 'Day')}</th><th>{tr('ফ্যাট', 'Fat')}</th><th>SNF</th><th>{tr('ফ্যাট', 'Fat')}</th><th>SNF</th><th>{tr('গরমিল', 'Difference')}</th></tr>
                    </thead>
                    <tbody>
                        {days.map((d) => (
                            <tr key={d.on}>
                                <th scope="row">{Say.when(d.on)}</th>
                                {[...cells(d.own), ...cells(d.centre)].map((c, i) => <td key={i}>{c}</td>)}
                                <td className={cx((d.fat_gap_x100 ?? 0) < 0 && 'watch')}>
                                    {d.fat_gap_x100 === null ? '–' : d.fat_gap_x100 === 0 ? tr('মিলেছে', 'agrees') : d.fat_gap_x100 < 0 ? tr(`ফ্যাট ${Say.fixed(-d.fat_gap_x100, 2)} কম ধরেছে`, `fat ${Say.fixed(-d.fat_gap_x100, 2)} less`) : tr(`ফ্যাট ${Say.fixed(d.fat_gap_x100, 2)} বেশি`, `fat ${Say.fixed(d.fat_gap_x100, 2)} more`)}
                                    {d.centre?.ml != null && d.sold_ml != null && d.centre.ml !== d.sold_ml && <small className="watch">{tr(`বিক্রির সঙ্গে ${Units.litre(Math.abs(d.centre.ml - d.sold_ml))} ফারাক`, `${Units.litre(Math.abs(d.centre.ml - d.sold_ml))} apart from the sale`)}</small>}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table></div>
            )}
        </Panel>
    );
}
