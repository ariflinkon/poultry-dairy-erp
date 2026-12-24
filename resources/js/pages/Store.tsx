import { useState } from 'react';
import { Core, Say, Units, tr } from '../core';
import { EntryForm, WriteButton } from '../entryform';
import { useFarm, type Item } from '../farm';
import { Button, cx, Drawer, Empty, Form, Line, NumberField, Panel, Pic, Pick, TextField, useOpen } from '../parts';
import { Link } from '../route';

const itemIcon = (kind: string) => ({ medicine: 'farm/syringe', vaccine: 'farm/vial', semen: 'farm/semen-straw', feed: 'farm/feed-sack' })[kind] ?? 'ui/recycle';
const kinds = ['feed', 'medicine', 'vaccine', 'semen', 'other'];

/** Everything in the store, with what runs out and what spoils first (F065, F084), and what the coming days need (F097). */
export function StockPart() {
    const { s, can } = useFarm();
    const open = useOpen();
    const [days, setDays] = useState(15);
    const items = s.items ?? [], buys = can('buy'), prices = items.some((i) => i.price_p != null);
    const need = (i: Item) => Core.calc<{ total: number; buy: number; packs: number | null }>('needed', { perDay: i.use_per_day, days, inStore: i.in_store, pack: i.pack });
    const short = items.filter((i) => i.kind === 'feed' && i.use_per_day > 0 && need(i).buy > 0);
    const qty = (i: Item) => { const n = need(i); return n.packs !== null && i.pack ? n.packs * i.pack : n.buy; };
    const cost = short.reduce((a, i) => a + (i.price_p != null ? Core.calc<number>('amount', { qty: qty(i), priceP: i.price_p }) : 0), 0);
    const shown = (i: Item, n: number) => (i.kind === 'feed' ? Units.feed(n, i.pack) : Core.amount(i.id, n));
    if (!items.length) {
        return <Panel><Empty icon="farm/feed-sack" title={tr('মজুদে কিছু লেখা নেই', 'Nothing is in the store yet')} words={tr('প্রথমে জিনিসটির নাম দিন, তারপর কেনা লিখুন।', 'Give the thing a name first, then write what you bought.')}><WriteButton type="item.save" kind="main" icon="ui/plus">{tr('প্রথম জিনিস', 'The first thing')}</WriteButton></Empty></Panel>;
    }
    return (
        <>
            {items.some((i) => i.kind === 'feed' && i.use_per_day > 0) && (
                <Panel title={short.length ? tr(`আগামী ${Say.days(days)} চলতে কিনতে হবে`, `To buy for the next ${Say.days(days)}`) : tr(`আগামী ${Say.days(days)} কিছু কিনতে হবে না`, `Nothing to buy for ${Say.days(days)}`)} under={tr('গত ৭ দিনের খরচ ধরে', 'At the use of the last 7 days')}
                    action={<Pick chosen={[days]} onPick={setDays} choices={[7, 15, 30].map((d) => ({ value: d, words: Say.days(d) }))} />}>
                    {short.length > 0 && (
                        <div className="to-buy">
                            <ul>{short.map((i) => <li key={i.id}><Pic name="farm/feed-sack" size={34} /><span><b>{i.pack ? `${Say.number(need(i).packs!)} ${Units.feedName('bag')}` : Units.kg(need(i).buy)}</b><small>{i.name}</small></span></li>)}</ul>
                            <div>
                                {cost > 0 && <p>{tr('আনুমানিক', 'About')} <b>{Say.about(cost)}</b></p>}
                                {Core.formMay('order.save') && <Button kind="main" icon="ui/truck" onClick={() => open(<EntryForm type="order.save" given={{ lines: short.map((i) => ({ item_id: i.id, qty: qty(i) })) }} />)}>{tr('এগুলোর অর্ডার লিখুন', 'Write an order for these')}</Button>}
                            </div>
                        </div>
                    )}
                </Panel>
            )}
            <Panel title={tr('যা আছে', 'What there is')} action={buys ? <div className="row-buttons"><WriteButton type="item.save" icon="ui/plus">{tr('নতুন নাম', 'New name')}</WriteButton><WriteButton type="stock.buy" kind="main" icon="ui/truck">{tr('কেনা লিখুন', 'Write a purchase')}</WriteButton></div> : undefined}>
                <div className="scroll">
                    <table className="table books">
                        <thead><tr><th>{tr('জিনিস', 'Thing')}</th><th>{tr('মজুদ', 'In store')}</th><th>{tr('চলবে', 'Lasts')}</th><th>{tr('মেয়াদ', 'Good until')}</th>{prices && <th>{tr('শেষ দর', 'Last price')}</th>}<th /></tr></thead>
                        {kinds.map((kind) => ({ kind, list: items.filter((i) => i.kind === kind) })).filter((g) => g.list.length).map(({ kind, list }) => (
                            <tbody key={kind}>
                                <tr className="day"><th colSpan={prices ? 6 : 5} scope="rowgroup">{Core.word('item', kind)}</th></tr>
                                {list.map((i) => {
                                    const left = i.in_store < 0 || kind !== 'feed' ? null : Core.calc<number | null>('daysLeft', { stock: i.in_store, perDay: i.use_per_day });
                                    const low = i.low_qty != null && i.in_store < i.low_qty;
                                    return (
                                        <tr key={i.id}>
                                            <td className="what"><Pic name={itemIcon(kind)} size={28} /><span><button type="button" className="text-button plain" onClick={() => open(<ThingDrawer id={i.id} />)}>{i.name}</button><small>{[i.maker, i.cold && tr('ঠান্ডায় রাখুন', 'keep it cold')].filter(Boolean).join(', ')}</small></span></td>
                                            <td className={cx(i.in_store < 0 ? 'alarm' : low && 'watch')}><b>{shown(i, i.in_store)}</b>{low && <small className="watch">{tr(`সীমা ${shown(i, i.low_qty!)}`, `mark ${shown(i, i.low_qty!)}`)}</small>}</td>
                                            <td className={cx(left !== null && left <= 3 && 'watch')}>{left === null ? '–' : Say.days(left)}</td>
                                            <td className={cx(i.expires_on && i.in_store > 0 && i.expires_on <= Core.addDays(s.today, 30) && 'watch')}>{i.expires_on && i.in_store > 0 ? Say.date(i.expires_on) : '–'}</td>
                                            {prices && <td>{i.price_p != null && kind === 'feed' ? tr(`কেজি ${Say.taka(i.price_p)}`, `${Say.taka(i.price_p)} a kg`) : '–'}</td>}
                                            <td>{buys && <span className="row-buttons"><Button onClick={() => open(<EntryForm type="stock.buy" given={{ item_id: i.id }} />)}>{tr('কেনা', 'Bought')}</Button><Button onClick={() => open(<EntryForm type="stock.count" given={{ item_id: i.id }} under={i.name} />)}>{tr('গুনে মেলান', 'Count')}</Button></span>}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        ))}
                    </table>
                </div>
            </Panel>
        </>
    );
}

export function ThingDrawer({ id }: { id: string }) {
    const { s, can } = useFarm();
    const open = useOpen();
    const i = s.items?.find((x) => x.id === id);
    if (!i) return null;
    const again = Object.fromEntries((['id', 'kind', 'name', 'maker', 'pack', 'low_qty', 'cold'] as const).filter((k) => i[k] != null).map((k) => [k, i[k]]));
    const facts = [
        [tr('মজুদে আছে', 'In store'), i.kind === 'feed' ? Units.feed(i.in_store, i.pack) : Core.amount(id, i.in_store)],
        i.use_per_day > 0 && [tr('দিনে লাগে', 'Used a day'), i.kind === 'feed' ? Units.kg(i.use_per_day) : Core.amount(id, i.use_per_day)],
        i.price_p != null && i.kind === 'feed' && [tr('শেষ কেনা দর, কেজি', 'Last price of a kilogram'), Say.taka(i.price_p)],
        !!i.value_p && [tr('মজুদের দাম', 'Worth of the store'), Say.taka(i.value_p)],
        i.expires_on && [tr('মেয়াদ', 'Good until'), Say.date(i.expires_on)],
    ].filter((x): x is string[] => !!x);
    return (
        <Drawer title={i.name} under={[Core.word('item', i.kind), i.maker].filter(Boolean).join(', ')} icon={itemIcon(i.kind)} onClose={() => open(null)}>
            <div className="form-fields">
                <dl className="about">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
                {can('buy') && (
                    <div className="buttons">
                        <WriteButton type="stock.buy" given={{ item_id: id }} kind="main" icon="ui/truck">{tr('কেনা লিখুন', 'Write a purchase')}</WriteButton>
                        <WriteButton type="stock.count" given={{ item_id: id }} icon="ui/scales">{tr('গুনে মিলিয়ে নিন', 'Count it')}</WriteButton>
                        <WriteButton type="item.save" given={again} icon="ui/pencil-simple-line">{tr('নাম ও সীমা বদলান', 'Change the name or the mark')}</WriteButton>
                    </div>
                )}
            </div>
        </Drawer>
    );
}

type Limits = { name: string; source: string; least?: Record<string, number>; most?: Record<string, number> };

/** Ingredients of the farm at their last price, within limits that somebody gave (F068). The app knows no values by itself. */
export function MixPart() {
    const { s, can, setting } = useFarm();
    const open = useOpen();
    const limits = setting<Limits[]>('mix_limits', []);
    const [which, setWhich] = useState(0);
    const chosen = limits[which];
    const mix = chosen ? Core.mix(chosen) : null;
    const name = (id: string) => s.items?.find((i) => i.id === id)?.name ?? '';
    const value = (n: string, v: number) => (n === 'energy' ? Say.number(v) : `${Say.fixed(v, 2)}%`);
    const rows = mix ? Object.entries(mix.grams).sort((a, b) => b[1] - a[1]) : [];
    const add = can('farm.manage') && <Button kind={limits.length ? 'quiet' : 'main'} icon="ui/plus" onClick={() => open(<LimitsForm />)}>{tr('পুষ্টির সীমা যোগ করুন', 'Add limits')}</Button>;
    if (!limits.length) {
        return <Panel><Empty icon="ui/scales" title={tr('কোন খাদ্যে কতটুকু পুষ্টি লাগবে, আগে লিখুন', 'First write what the feed must hold')} words={tr('অ্যাপ পুষ্টির মান বা সীমা নিজে জানে না। উপকরণের মান ও কোন খাদ্যে কত লাগবে, বিশেষজ্ঞের কাছ থেকে নিয়ে একবার লিখুন।', 'The app knows no values and no limits by itself. Take both from an expert and write them once.')}>{add}</Empty></Panel>;
    }
    return (
        <Panel title={chosen.name} under={tr(`সীমা দিয়েছেন: ${chosen.source}`, `Limits by: ${chosen.source}`)} action={add}>
            {limits.length > 1 && <Pick chosen={[which]} onPick={setWhich} choices={limits.map((l, i) => ({ value: i, words: l.name }))} />}
            {!mix && <Empty icon="farm/vial" title={tr('উপকরণের পুষ্টিমান ও দাম লাগবে', 'Values and prices of the ingredients are needed')} words={tr('অন্তত একটি উপকরণের পুষ্টিমান ও একটি কেনা লেখা থাকলে মিশ্রণ হিসাব হবে।', 'Write the values of at least one ingredient and one purchase of it.')}><Link className="button main" to="/store/nutrient">{tr('উপকরণের পুষ্টিমান', 'What the ingredients hold')}</Link></Empty>}
            {mix && mix.fails.length > 0 && <ul className="list"><Line icon="ui/warning" title={tr('এই উপকরণে সীমা পূরণ হয় না', 'These ingredients cannot meet the limits')} under={mix.fails[0] === null ? tr('যে মানগুলো লাগে, কোনো উপকরণেই সব লেখা নেই', 'No ingredient has all the values that are asked for') : tr(`আটকেছে: ${mix.fails.join(', ')}`, `In the way: ${mix.fails.join(', ')}`)} /></ul>}
            {mix && !mix.fails.length && (
                <div className="columns">
                    <div>
                        <h3>{tr('১০০ কেজিতে', 'In 100 kg')}</h3>
                        <ul className="shares">{rows.map(([id, g]) => <li key={id}><span>{name(id)}</span><b>{Units.kg(g)}</b><i><i style={{ width: `${g / 1000}%` }} /></i></li>)}</ul>
                        <p>{tr('প্রতি কেজি খরচ', 'Cost of a kilogram')} <b>{Say.taka(mix.kg_p)}</b></p>
                        <div className="buttons"><WriteButton type="recipe.save" given={{ name: chosen.name, lines: rows.map(([item_id, g]) => ({ item_id, g })) }} kind="main">{tr('রেসিপি হিসেবে রাখুন', 'Keep it as a recipe')}</WriteButton></div>
                    </div>
                    <table className="table">
                        <thead><tr><th>{tr('পুষ্টি', 'Holds')}</th><th>{tr('কমপক্ষে', 'At least')}</th><th>{tr('এই মিশ্রণে', 'This mix')}</th><th>{tr('সর্বোচ্চ', 'At most')}</th></tr></thead>
                        <tbody>{Core.nutrients().filter((n) => chosen.least?.[n.id] != null || chosen.most?.[n.id] != null).map((n) => <tr key={n.id}><th scope="row">{n.words}</th><td>{chosen.least?.[n.id] != null ? value(n.id, chosen.least[n.id]) : '–'}</td><td><b>{value(n.id, mix.holds[n.id])}</b></td><td>{chosen.most?.[n.id] != null ? value(n.id, chosen.most[n.id]) : '–'}</td></tr>)}</tbody>
                    </table>
                </div>
            )}
            {mix && mix.unknown.length > 0 && <p className="hint">{tr(`মান অজানা, তাই ধরা হয়নি: ${mix.unknown.map(name).join(', ')}`, `Left out, a value is not known: ${mix.unknown.map(name).join(', ')}`)}</p>}
        </Panel>
    );
}

/** What a feed must hold at least and at most, and who said so. */
function LimitsForm() {
    const { write, setting } = useFarm();
    const open = useOpen();
    const [name, setName] = useState('');
    const [source, setSource] = useState('');
    const [least, setLeast] = useState<Record<string, number | null>>({});
    const [most, setMost] = useState<Record<string, number | null>>({});
    const only = (r: Record<string, number | null>) => Object.fromEntries(Object.entries(r).filter(([, v]) => v !== null)) as Record<string, number>;
    const [l, m] = [only(least), only(most)];
    const save = async () => {
        const one: Limits = { name: name.trim(), source: source.trim(), ...(Object.keys(l).length ? { least: l } : {}), ...(Object.keys(m).length ? { most: m } : {}) };
        await write({ type: 'farm.save', data: { settings: { mix_limits: [...setting<Limits[]>('mix_limits', []).filter((x) => x.name !== one.name), one] } } });
    };
    return (
        <Drawer title={tr('পুষ্টির সীমা', 'Limits of a mix')} icon="ui/list-checks" onClose={() => open(null)}>
            <Form ready={!!name.trim() && source.trim().length > 1 && Object.keys(l).length + Object.keys(m).length > 0} onDone={() => open(null)} save={save}>
                <TextField title={tr('কোন খাদ্যের জন্য', 'For which feed')} hint={tr('যেমন: লেয়ার, গাভীর দানাদার', 'Such as: layers, dairy concentrate')} value={name} onChange={setName} maxLength={60} />
                <TextField title={tr('কে এই সীমা দিয়েছেন', 'Who gave these limits')} value={source} onChange={setSource} maxLength={200} />
                {Core.nutrients().map((n) => {
                    const [unit, places] = n.id === 'energy' ? ['', 0] as const : ['%', 2] as const;
                    return (
                        <fieldset key={n.id} className="limits">
                            <legend className="field-title">{n.words}</legend>
                            <div className="pair">
                                <NumberField title={tr('কমপক্ষে', 'At least')} unit={unit} places={places} value={least[n.id] ?? null} onChange={(v) => setLeast({ ...least, [n.id]: v })} />
                                <NumberField title={tr('সর্বোচ্চ', 'At most')} unit={unit} places={places} value={most[n.id] ?? null} onChange={(v) => setMost({ ...most, [n.id]: v })} />
                            </div>
                        </fieldset>
                    );
                })}
            </Form>
        </Drawer>
    );
}
