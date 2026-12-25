import { CompanyPick } from './pages/Dealers';
import { useState } from 'react';
import { Core, Say, Units, tr } from './core';
import { dayOf, eggStore, planOf, unitOf, useFarm, type Batch, type BatchPlan, type Hatch, type Unit } from './farm';
import { cx, DayField, Drawer, Form, NumberField, Pic, Pick, TextField, Button, useOpen, type Question } from './parts';
import { heldUntil, HoldField, partyEntry, payData, PayFields, payOk, useHoldOk, usePaying } from './trade';

const taka = () => tr('টাকা', 'taka');
const birds = () => tr('টি', 'birds');
const optional = () => tr('না দিলেও চলে', 'Optional');

/** Birds go out, all at once or in steps (F026). What it earns stands there before it is saved. */
export function SellForm({ batch }: { batch: Batch }) {
    const { s, write, choices, choose } = useFarm();
    const close = useOpen();
    const holdOk = useHoldOk();
    const [n, setN] = useState<number | null>(null);
    const [weight, setWeight] = useState<number | null>(null);
    const [price, setPrice] = useState<number | null>(choices.prices?.[batch.id] ?? null);
    const [pay, setPay] = usePaying();
    const [reason, setReason] = useState('');
    const [day, setDay] = useState(s.today);
    const company = batch.company_id ? (s.parties?.find((p) => p.id === batch.company_id)?.name ?? tr('কোম্পানি', 'The company')) : null;
    const [theirs, setTheirs] = useState(company !== null);
    const { left, no_loss_price_p: floor } = batch.figures;
    const amount = weight && price !== null ? Core.calc('amount', { qty: weight, priceP: price }) : 0;
    const until = heldUntil('meat', day, { batch: batch.id });
    const each = n && weight ? Core.ratio([weight], [n]) : null;
    const verdict = price === null || floor == null ? undefined
        : price < floor ? tr(`কেজিতে ${Say.taka(floor - price, false)} লোকসান`, `${Say.taka(floor - price, false)} lost on each kg`)
        : price === floor ? tr('লাভও নেই, লোকসানও নেই', 'No profit and no loss')
        : tr(`কেজিতে ${Say.taka(price - floor, false)} লাভ`, `${Say.taka(price - floor, false)} earned on each kg`);
    return (
        <Drawer about="batch.sell" title={tr('মুরগি বিক্রি', 'Sell birds')} icon={Core.kind(batch.kind).icon} under={batch.name} onClose={() => close(null)}>
            <Form ready={!!n && n <= left && !!weight && (theirs || (price !== null && payOk(pay, amount))) && holdOk(until, reason)} onDone={() => close(null)} go={tr('বিক্রি সেভ করুন', 'Save the sale')}
                save={async () => {
                    await write([...(theirs ? [] : partyEntry(pay.who, 'buyer')), {
                        type: 'batch.sell', day,
                        data: { batch_id: batch.id, birds: n, weight_g: weight, ...(theirs ? { price_p: 0, party_id: batch.company_id } : { price_p: price, ...payData(pay, amount) }), ...(until ? { override_reason: reason.trim() } : {}) },
                    }]);
                    if (!theirs) choose({ prices: { ...choices.prices, [batch.id]: price! } });
                }}>
                <HoldField until={until} reason={reason} onChange={setReason} />
                {company && <CompanyPick name={company} value={theirs} onChange={setTheirs} />}
                <div className="pair">
                    <NumberField title={tr('কয়টি', 'How many')} unit={birds()} value={n} onChange={setN}
                        hint={<span className={cx((n ?? 0) > left && 'watch')}>{tr(`শেডে আছে ${Say.number(left)}টি`, `${Say.number(left)} in the shed`)}</span>} />
                    <NumberField title={tr('মোট ওজন', 'Weight of all')} unit={tr('কেজি', 'kg')} places={3} value={weight} onChange={setWeight} hint={each ? tr(`একটি গড়ে ${Say.number(each)} গ্রাম`, `${Say.number(each)} g each`) : undefined} />
                </div>
                {!theirs && <><NumberField title={tr('১ কেজির দাম', 'Price of 1 kg')} unit={taka()} places={2} value={price} onChange={setPrice} hint={floor == null ? undefined : tr(`${Say.taka(floor, false)}-এর নিচে লোকসান`, `Below ${Say.taka(floor, false)} is a loss`)} />
                {amount > 0 && <p className="sum"><b>{Say.taka(amount)}</b>{verdict && <span>{verdict}</span>}</p>}
                <PayFields pay={pay} onChange={setPay} amount={amount} kind="buyer" /></>}
                <DayField title={tr('কোন দিন', 'Which day')} day={day} first={batch.placed_on} onChange={setDay} />
            </Form>
        </Drawer>
    );
}

export function CloseForm({ batch }: { batch: Batch }) {
    const { can, write } = useFarm();
    const close = useOpen();
    const [note, setNote] = useState('');
    const asks = !can('batch.close');
    return (
        <Drawer title={tr('ব্যাচ বন্ধ', 'Close the batch')} icon="ui/lock-key" under={batch.name} onClose={() => close(null)}>
            <Form onDone={() => close(null)} go={asks ? tr('বন্ধের অনুরোধ পাঠান', 'Ask to close it') : tr('ব্যাচ বন্ধ করুন', 'Close the batch')}
                save={async (sure): Promise<Question | void> => {
                    if (!sure) {
                        return {
                            title: tr('ব্যাচটি বন্ধ করবেন?', 'Close this batch?'), yes: tr('হ্যাঁ, বন্ধ করুন', 'Yes, close it'),
                            words: tr('বন্ধের পর এর হিসাব আর বদলানো যায় না। কোনো খরচ বা বিক্রি লেখা বাকি থাকলে আগে লিখুন।', 'After that its books cannot be changed. Write any cost or sale that is still missing first.'),
                        };
                    }
                    await write({ type: 'batch.close', data: { batch_id: batch.id, ...(note.trim() ? { note: note.trim() } : {}) } });
                }}>
                <p className="lead">{tr('বন্ধ করলে রিপোর্ট কার্ড তৈরি হবে, আর "ফলাফল" পাতায় আগের ব্যাচের পাশে দেখা যাবে।', 'Closing makes the report card. It stands beside the earlier batches under "Results".')}</p>
                <TextField title={tr('পরের ব্যাচে কী বদলাবেন?', 'What will you change next time?')} placeholder={optional()} value={note} onChange={setNote} maxLength={500} />
            </Form>
        </Drawer>
    );
}

/** What was seen on the dead of one day (F024). The numbers may stay below the deaths; the rest is not known. */
export function SignsForm({ batch, day: first }: { batch: Batch; day?: string }) {
    const { s, write } = useFarm();
    const close = useOpen();
    const days = batch.days.filter((d) => (d.dead ?? 0) > 0).map((d) => d.on).reverse().slice(0, 14);
    const [day, setDay] = useState(first ?? days[0] ?? s.today);
    const [n, setN] = useState<Record<string, number | null>>(() => ({ ...dayOf(batch, first ?? days[0] ?? s.today)?.signs }));
    const dead = dayOf(batch, day)?.dead ?? 0;
    const sum = Object.values(n).reduce<number>((a, b) => a + (b ?? 0), 0);
    const signs = Core.signs();
    return (
        <Drawer about="batch.signs" title={tr('কী দেখে মরেছে', 'What was seen on the dead')} icon="farm/heap" under={unitOf(s, batch.unit_id)?.name ?? batch.name} onClose={() => close(null)}>
            <Form ready={dead > 0 && sum <= dead} onDone={() => close(null)}
                save={async () => void (await write({ type: 'batch.signs', day, data: { batch_id: batch.id, signs: sum ? Object.fromEntries(Object.entries(n).filter(([, v]) => v)) : { unknown: 0 } } }))}>
                <Pick title={tr('কোন দিন?', 'Which day?')} chosen={[day]} choices={days.slice(0, 7).concat(days.slice(0, 7).includes(day) ? [] : [day]).map((d) => ({ value: d, words: `${Say.when(d)}, ${Say.number(dayOf(batch, d)?.dead ?? 0)}` }))}
                    onPick={(d) => { setDay(d); setN({ ...dayOf(batch, d)?.signs }); }} />
                <p className={cx('lead', sum > dead && 'watch')}>
                    {sum > dead ? tr(`${Say.number(dead)}টি মরেছে, লেখা হয়েছে ${Say.number(sum)}টি। কমিয়ে নিন।`, `${dead} died, but ${sum} are written. Take some away.`)
                        : tr(`${Say.number(dead)}টির মধ্যে ${Say.number(dead - sum)}টি বাকি। না জানলে রেখে দিন।`, `${dead - sum} of ${dead} are open. Leave them if you do not know.`)}
                </p>
                <div className="signs" key={day}>
                    {[...signs.slice(1), signs[0]].map((x) => (
                        <div key={x.id}><Pic name={x.icon} size={30} /><NumberField title={x.words} value={n[x.id] ?? null} onChange={(v) => setN((o) => ({ ...o, [x.id]: v }))} /></div>
                    ))}
                </div>
                <p className="hint">{tr('এগুলো লক্ষণ, রোগের নাম নয়। একসঙ্গে অনেক মরলে বা একই লক্ষণ বাড়লে পশু ডাক্তার ডাকুন।', 'These are signs, not the name of an illness. When many die at once, or one sign grows, call a vet.')}</p>
            </Form>
        </Drawer>
    );
}

/** Chicks under a brooder, seen from above. */
export function BroodPicture({ dots }: { dots: [number, number][] }) {
    return (
        <svg className="brood" viewBox="0 0 100 100" aria-hidden="true">
            <circle className="brood-floor" cx="50" cy="50" r="49" />
            <circle className="brood-heat" cx="50" cy="50" r="31" />
            {dots.map(([x, y], i) => {
                const [cx0, cy0] = [50 + (x - 50) * 0.88, 50 + (y - 50) * 0.88];
                return <g key={i} className="chick"><circle cx={cx0} cy={cy0} r="5.2" /><circle cx={cx0 + Math.cos(i * 2.4) * 5.5} cy={cy0 + Math.sin(i * 2.4) * 5.5} r="3.2" /></g>;
            })}
        </svg>
    );
}

/** How the chicks lie, how warm it is, and when they get more room (F020). */
export function BroodForm({ batch }: { batch: Batch }) {
    const { s, can, write } = useFarm();
    const close = useOpen();
    const [sign, setSign] = useState<string | null>(null);
    const [temp, setTemp] = useState<number | null>(null);
    const plan = planOf(batch);
    const [widen, setWiden] = useState(plan.widen ?? []);
    const [add, setAdd] = useState<number | null>(null);
    const age = batch.figures.age_days;
    const wanted = s.standards?.[String(batch.standard_id)]?.days?.find((d) => d.day === age)?.temp_c10;
    const all = Core.broods();
    const changed = JSON.stringify(widen) !== JSON.stringify(plan.widen ?? []);
    return (
        <Drawer about="batch.brood" title={tr('ব্রুডিং', 'Brooding')} icon="farm/brooder" under={`${batch.name}, ${tr(`${Say.number(age)} দিন বয়স`, `${Say.days(age)} old`)}`} onClose={() => close(null)}>
            <Form ready={sign !== null || changed} onDone={() => close(null)}
                save={async () => void (await write([
                    ...(sign ? [{ type: 'batch.brood', data: { batch_id: batch.id, sign, ...(temp !== null ? { temp_c10: temp } : {}) } }] : []),
                    ...(changed ? [{ type: 'batch.set', data: { batch_id: batch.id, plan: { widen } } }] : []),
                ]))}>
                <fieldset className="pick">
                    <legend className="field-title">{tr('বাচ্চারা এখন কেমন আছে?', 'How do the chicks lie now?')}</legend>
                    <div className="broods">
                        {all.map((b) => (
                            <label key={b.id} className={cx('chip', sign === b.id && 'on')}><input type="radio" name="brood" checked={sign === b.id} onChange={() => setSign(b.id)} /><BroodPicture dots={b.dots} />{b.words}</label>
                        ))}
                    </div>
                </fieldset>
                {sign && <p className="lead" role="status"><strong>{all.find((b) => b.id === sign)!.means}</strong></p>}
                <NumberField title={tr('তাপমাত্রা', 'Temperature')} unit={tr('°সে', '°C')} places={1} value={temp} onChange={setTemp}
                    hint={wanted == null ? tr('ব্রুডারের নিচে, বাচ্চার উচ্চতায় মাপুন', 'Under the brooder, at the height of the chicks') : tr(`জাতের তালিকায় আজ ${Say.fixed(wanted, 1)}°`, `${Say.fixed(wanted, 1)}° in the list of the breed today`)} />
                {can('batch.open') && (
                    <>
                        {widen.length > 0 && (
                            <Pick many title={tr('ব্রুডারের জায়গা বাড়ানোর দিন। বাদ দিতে চাপুন।', 'Days to widen the brooder. Press one to take it away.')} chosen={widen} onPick={(d) => setWiden(widen.filter((x) => x !== d))}
                                choices={widen.map((d) => ({ value: d, words: tr(`${Say.number(d)} দিন বয়সে, ${Say.date(Core.addDays(batch.placed_on, d))}`, `At ${d} days, ${Say.date(Core.addDays(batch.placed_on, d))}`) }))} />
                        )}
                        <div className="with-button">
                            <NumberField title={tr('কত দিন বয়সে জায়গা বাড়াবেন?', 'Widen the brooder at how many days?')} unit={tr('দিন', 'days')} value={add} onChange={setAdd} />
                            <Button icon="ui/plus" disabled={!add || add > 60 || widen.includes(add)} onClick={() => { setWiden([...widen, add!].sort((a, b) => a - b)); setAdd(null); }}>{tr('যোগ করুন', 'Add')}</Button>
                        </div>
                    </>
                )}
            </Form>
        </Drawer>
    );
}

/** Cleaned and disinfected, a shed rests. For how many days says the farmer or the vet. */
export function RestForm({ unit }: { unit: Unit }) {
    const { s, write } = useFarm();
    const close = useOpen();
    const [days, setDays] = useState<number | null>(null);
    return (
        <Drawer title={tr('শেড খালি রাখা', 'Rest the shed')} icon="farm/shed" under={unit.name} onClose={() => close(null)}>
            <Form ready={days === null || (days > 0 && days <= 120)} onDone={() => close(null)} save={async () => void (await write({ type: 'unit.state', data: { id: unit.id, state: 'resting', ...(days ? { rest_days: days } : {}) } }))}>
                <NumberField title={tr('কত দিন খালি রাখবেন?', 'How many days does it rest?')} unit={tr('দিন', 'days')} value={days} onChange={setDays}
                    hint={days ? tr(`${Say.date(Core.addDays(s.today, days))} পর্যন্ত`, `until ${Say.date(Core.addDays(s.today, days))}`) : tr('না দিলেও চলে', 'Optional')} />
                <p className="lead">{tr('শেষ হলে আজকের কাজে জানাবে। ডাক্তার যত দিন বলেন তত দিন লিখুন।', 'It tells you when they are over. Write as many days as your vet says.')}</p>
            </Form>
        </Drawer>
    );
}

// ---- eggs

export function CollectForm({ batch }: { batch: Batch }) {
    const { s, write } = useFarm();
    const close = useOpen();
    const [trays, setTrays] = useState<number | null>(null);
    const [n, setN] = useState<Record<string, number | null>>({});
    const [day, setDay] = useState(s.today);
    const tray = Core.eggUnits().tray;
    const good = (trays ?? 0) * tray + (n.good ?? 0);
    const others = ['cracked', 'small', 'dirty'];
    const sum = others.reduce((a, g) => a + (n[g] ?? 0), good);
    const before = dayOf(batch, day)?.eggs ?? 0;
    const far = sum + before > batch.figures.left * 2;
    const words = Object.fromEntries(Core.grades().map((g) => [g.id, g.words]));
    return (
        <Drawer about="eggs.collect" title={tr('ডিম তোলা', 'Collect eggs')} icon="farm/egg" under={unitOf(s, batch.unit_id)?.name ?? batch.name} onClose={() => close(null)}>
            <Form ready={sum > 0 && !far} onDone={() => close(null)}
                save={async () => void (await write({ type: 'eggs.collect', day, data: { batch_id: batch.id, good, ...Object.fromEntries(others.filter((g) => n[g]).map((g) => [g, n[g]])) } }))}>
                <div className="pair">
                    <NumberField title={tr('ভালো ডিম, ট্রে', 'Good eggs, trays')} hint={tr(`এক ট্রেতে ${Say.number(tray)}টি`, `${tray} in a tray`)} unit={tr('ট্রে', 'trays')} value={trays} onChange={setTrays} />
                    <NumberField title={tr('ভালো ডিম, খোলা', 'Good eggs, single')} unit={tr('টি', 'eggs')} value={n.good ?? null} onChange={(v) => setN((o) => ({ ...o, good: v }))} />
                    {others.map((g) => <NumberField key={g} title={words[g]} unit={tr('টি', 'eggs')} value={n[g] ?? null} onChange={(v) => setN((o) => ({ ...o, [g]: v }))} />)}
                </div>
                {sum > 0 && <p className="sum"><b>{tr(`${Say.number(sum)}টি`, Say.number(sum))}</b>{before > 0 && <span>{tr(`সেদিন আগে ${Units.egg(before)}`, `after ${Units.egg(before)} that day`)}</span>}</p>}
                {far && <p className="wrong">{tr('মুরগির চেয়ে ডিম অনেক বেশি। ট্রে আর খোলা ডিম আলাদা করে লিখেছেন কি না দেখুন।', 'Far more eggs than hens. Look whether trays and single eggs stand in the right field.')}</p>}
                <DayField title={tr('কোন দিন', 'Which day')} day={day} first={batch.placed_on} onChange={setDay} />
            </Form>
        </Drawer>
    );
}

/** Eggs leave the store: sold, eaten at home, or broken (F037). The oldest go first. */
export function EggOutForm({ batch }: { batch: Batch }) {
    const { s, write } = useFarm();
    const close = useOpen();
    const holdOk = useHoldOk();
    const [way, setWay] = useState('sold');
    const [grade, setGrade] = useState('good');
    const [unit, setUnit] = useState(Units.eggUnit());
    const [count, setCount] = useState<number | null>(null);
    const [price, setPrice] = useState<number | null>(null);
    const [pay, setPay] = usePaying();
    const [reason, setReason] = useState('');
    const [day, setDay] = useState(s.today);
    const units = Core.eggUnits();
    const store = eggStore(batch);
    const have = store[grade] ?? 0;
    const pieces = (count ?? 0) * units[unit];
    const sold = way === 'sold';
    // Kept for 1,000 eggs, so that the price of a hali or a tray keeps its paisa.
    const per = price === null ? null : Core.ratio([price, 1000], [units[unit]]);
    const amount = sold && per !== null ? Core.calc('amount', { qty: pieces, priceP: per }) : 0;
    const until = way === 'broken' ? null : heldUntil('egg', day, { batch: batch.id });
    const name = (u: string) => (u === 'piece' ? tr('একটি', 'One') : Units.eggName(u));
    return (
        <Drawer about="eggs.out" title={tr('ডিম বিক্রি বা ব্যবহার', 'Sell or use eggs')} icon="farm/egg-tray" under={batch.name} onClose={() => close(null)}>
            <Form ready={pieces > 0 && pieces <= have && holdOk(until, reason) && (!sold || (price !== null && payOk(pay, amount)))} onDone={() => close(null)}
                save={async () => void (await write([...(sold ? partyEntry(pay.who, 'buyer') : []), {
                    type: 'eggs.out', day,
                    data: { batch_id: batch.id, grade, pieces, way, ...(sold ? { price_p: per, ...payData(pay, amount) } : {}), ...(until ? { override_reason: reason.trim() } : {}) },
                }]))}>
                <Pick chosen={[way]} onPick={setWay} choices={[{ value: 'sold', words: tr('বিক্রি', 'Sold'), icon: 'ui/hand-coins' }, { value: 'home', words: tr('নিজে খাওয়া', 'Used at home'), icon: 'ui/house-line' }, { value: 'broken', words: tr('ভেঙে গেছে', 'Broken') }]} />
                <HoldField until={until} reason={reason} onChange={setReason} />
                <Pick title={tr('কোন ডিম?', 'Which eggs?')} chosen={[grade]} onPick={setGrade} choices={Core.grades().filter((g) => (store[g.id] ?? 0) > 0 || g.id === grade).map((g) => ({ value: g.id, words: `${g.words}, ${Units.egg(store[g.id] ?? 0)}` }))} />
                <Pick title={tr('কোন এককে?', 'In which unit?')} chosen={[unit]} onPick={setUnit} choices={Object.keys(units).map((u) => ({ value: u, words: name(u) }))} />
                <div className="pair">
                    <NumberField title={tr('কত', 'How many')} unit={Units.eggName(unit)} value={count} onChange={setCount} hint={pieces > have ? <span className="watch">{tr(`মজুদে আছে ${Units.egg(have)}`, `The store has ${Units.egg(have)}`)}</span> : undefined} />
                    {sold && <NumberField title={unit === 'piece' ? tr('একটির দাম', 'Price of one') : tr(`এক ${name(unit)}র দাম`, `Price of one ${name(unit)}`)} unit={taka()} places={2} value={price} onChange={setPrice} />}
                </div>
                {amount > 0 && <p className="sum"><b>{Say.taka(amount)}</b><span>{Units.egg(pieces)}</span></p>}
                {sold && <PayFields pay={pay} onChange={setPay} amount={amount} kind="buyer" />}
                <DayField title={tr('কোন দিন', 'Which day')} day={day} first={batch.placed_on} onChange={setDay} />
            </Form>
        </Drawer>
    );
}

/** What the hens cost before they laid, and over which time it is spread (F034). */
export function RearForm({ batch }: { batch: Batch }) {
    const { write } = useFarm();
    const close = useOpen();
    const plan = planOf(batch);
    const [months, setMonths] = useState(plan.lay_months ?? null);
    const [end, setEnd] = useState(plan.end_p ?? null);
    const [rear, setRear] = useState(plan.rear_p ?? null);
    const counted = batch.figures.rear_p ?? 0;
    const share = months && months <= 36 ? Core.calc('rearShare', { costP: rear ?? counted, endP: end ?? 0, months, days: 30 }) : null;
    return (
        <Drawer title={tr('ডিমের আগের খরচ', 'Cost before the first egg')} icon="farm/layer" under={batch.name} onClose={() => close(null)}>
            <Form ready={share !== null} onDone={() => close(null)} save={async () => void (await write({ type: 'batch.set', data: { batch_id: batch.id, plan: { lay_months: months, end_p: end, ...(rear !== null ? { rear_p: rear } : {}) } } }))}>
                <NumberField title={tr('কত মাস ডিম দেবে', 'Months of laying')} hint={tr('৩৬ মাস পর্যন্ত', 'Up to 36')} unit={tr('মাস', 'months')} value={months} onChange={setMonths} />
                <NumberField title={tr('শেষে সব মুরগি কত টাকায় বেচবেন', 'What all the hens bring at the end')} hint={tr('এই টাকা খরচ থেকে বাদ যাবে', 'Taken off the cost')} unit={taka()} places={2} value={end} onChange={setEnd} />
                <NumberField title={tr('ডিমের আগের মোট খরচ', 'All costs before the first egg')} hint={tr(`অ্যাপের হিসাবে ${Say.taka(counted)}। ভিন্ন হলে লিখুন।`, `The app counted ${Say.taka(counted)}. Write it if it was another amount.`)} unit={taka()} places={2} value={rear} onChange={setRear} />
                {share !== null && <p className="sum"><b>{Say.taka(share)}</b><span>{tr('প্রতি ৩০ দিনে ডিমের খরচে যোগ হবে', 'added to the eggs every 30 days')}</span></p>}
            </Form>
        </Drawer>
    );
}

/** Hours of light by age (F035). They come from the farmer or from the approved list of the breed, never from the app. */
export function LightForm({ batch }: { batch: Batch }) {
    const { s, write } = useFarm();
    const close = useOpen();
    const plan = planOf(batch);
    const [steps, setSteps] = useState(plan.light ?? []);
    const [source, setSource] = useState(plan.light_source ?? '');
    const [week, setWeek] = useState<number | null>(null);
    const [hours, setHours] = useState<number | null>(null);
    const standard = s.standards?.[String(batch.standard_id)];
    const list = (standard?.days ?? []).flatMap((d) => (d.light_min != null ? [{ day: d.day, min: d.light_min }] : []));
    return (
        <Drawer title={tr('আলোর সূচি', 'Light plan')} icon="farm/light" under={batch.name} onClose={() => close(null)}>
            <Form ready={steps.length > 0 || !!plan.light?.length} onDone={() => close(null)} save={async () => void (await write({ type: 'batch.set', data: { batch_id: batch.id, plan: { light: steps, light_source: source.trim() || null } } }))}>
                <p className="lead">{tr('কোন সপ্তাহ থেকে দিনে মোট কত ঘণ্টা আলো, তা জাতের বই বা আপনার ডাক্তারের কথা ধরে লিখুন। দিন এলে আজকের কাজে মনে করাবে।', 'Write from which week how many hours of light, as the guide of the breed or your vet says. It comes up on the day.')}</p>
                {steps.length > 0 && (
                    <table className="table">
                        <thead><tr><th>{tr('বয়স', 'Age')}</th><th>{tr('তারিখ', 'Date')}</th><th>{tr('দিনে আলো', 'Light a day')}</th><td /></tr></thead>
                        <tbody>{steps.map((x) => <tr key={x.day}><th scope="row">{tr(`${Say.number(Math.floor(x.day / 7))} সপ্তাহ`, `Week ${Math.floor(x.day / 7)}`)}</th><td>{Say.date(Core.addDays(batch.placed_on, x.day))}</td><td>{Core.hours(x.min)}</td><td><Button kind="bare" icon="ui/x" aria-label={tr('বাদ দিন', 'Remove')} onClick={() => setSteps(steps.filter((y) => y !== x))} /></td></tr>)}</tbody>
                    </table>
                )}
                <div className="pair">
                    <NumberField title={tr('কত সপ্তাহ বয়স থেকে', 'From which week')} unit={tr('সপ্তাহ', 'weeks')} value={week} onChange={setWeek} />
                    <NumberField title={tr('দিনে মোট আলো', 'Light a day')} unit={tr('ঘণ্টা', 'hours')} places={1} value={hours} onChange={setHours} />
                </div>
                <div className="buttons">
                    <Button icon="ui/plus" disabled={week === null || week > 128 || !hours || hours > 240}
                        onClick={() => { setSteps([...steps.filter((x) => x.day !== week! * 7), { day: week! * 7, min: hours! * 6 }].sort((a, b) => a.day - b.day)); setWeek(null); setHours(null); }}>{tr('ধাপ যোগ করুন', 'Add the step')}</Button>
                    {list.length > 0 && <Button icon="ui/download-simple" onClick={() => { setSteps(list); setSource(standard?.source ?? ''); }}>{tr('জাতের তালিকা থেকে আনুন', 'Take the list of the breed')}</Button>}
                </div>
                <TextField title={tr('কোথা থেকে নিলেন', 'Where it comes from')} placeholder={tr('জাতের বই, ডাক্তার', 'Guide of the breed, vet')} value={source} onChange={setSource} maxLength={200} />
            </Form>
        </Drawer>
    );
}

// ---- plans and the hatchery

export function PlanForm({ plan: old }: { plan?: BatchPlan }) {
    const { s, can, write } = useFarm();
    const close = useOpen();
    const [id] = useState(() => old?.id ?? crypto.randomUUID());
    const kinds = Core.kinds().birds.filter((k) => s.farm.kinds.includes(k));
    const [kind, setKind] = useState(old?.kind ?? kinds[0] ?? 'broiler');
    const feasts = Core.feasts().slice(0, 3);
    const [sell, setSell] = useState(old?.sell_on ?? feasts.find((f) => f.what !== 'ramadan')?.on ?? Core.addDays(s.today, 60));
    const [n, setN] = useState<number | null>(old?.birds ?? null);
    const [days, setDays] = useState<number | null>(old ? Core.calc('ageDays', { placedOn: old.place_on, on: old.sell_on }) : null);
    const [each, setEach] = useState<number | null>(null);
    const [unit, setUnit] = useState<string | null>(old?.unit_id ?? null);
    const p = Core.plan(kind, sell, n ?? 0, days);
    const own = Core.plan(kind, sell, 1, null);
    const cost = (each ?? p.each_p) !== null && n ? (each ?? p.each_p)! * n : null;
    const sheds = s.units!.filter((u) => u.type === 'shed');
    const busy = s.batches!.find((b) => b.unit_id === unit);
    return (
        <Drawer title={tr('ব্যাচ পরিকল্পনা', 'Plan a batch')} icon="ui/calendar-check" onClose={() => close(null)}>
            <Form ready={!!n && !!p.place_on && !p.late} onDone={() => close(null)}
                save={async () => void (await write({ type: 'plan.save', data: { id, kind, birds: n, place_on: p.place_on, sell_on: sell, title: feasts.find((f) => f.on === sell)?.name ?? old?.title ?? null, unit_id: unit, ...(cost !== null ? { cost_p: cost } : {}) } }))}>
                {kinds.length > 1 && <Pick chosen={[kind]} onPick={setKind} choices={kinds.map((k) => ({ value: k, words: Core.kind(k).name, icon: Core.kind(k).icon }))} />}
                <Pick title={tr('কোন সময়ের জন্য?', 'For which time?')} chosen={[sell]} onPick={setSell} choices={feasts.map((f) => ({ value: f.on, words: `${f.name}, ${Say.date(f.on)}`, icon: 'ui/moon-stars' }))} />
                <p className="hint">{tr('চাঁদ দেখার ওপর তারিখ এক-দুই দিন এদিক-ওদিক হতে পারে।', 'The moon can move these days by one or two.')}</p>
                <DayField title={tr('বিক্রির দিন', 'Day of the sale')} day={sell} ahead first={s.today} onChange={setSell} />
                <div className="pair">
                    <NumberField title={tr('কয়টি', 'How many')} unit={birds()} value={n} onChange={setN} />
                    <NumberField title={tr('কত দিনে বেচার মতো হয়', 'Days until the sale')} unit={tr('দিন', 'days')} value={days ?? own.days} onChange={setDays}
                        hint={own.days === null ? tr('আপনার শেষ হওয়া ব্যাচ নেই, তাই নিজে লিখুন', 'No finished batch of yours yet, so write it') : tr(`আপনার শেষ ${Say.number(own.batches)}টি ব্যাচে গড়ে ${Say.days(own.days)}`, `${Say.days(own.days)} on average in your last ${own.batches}`)} />
                </div>
                {can('see.money') && <NumberField title={tr('একটি মুরগিতে মোট খরচ', 'All costs of one bird')} hint={own.each_p === null ? tr('বাচ্চা, খাদ্য ও বাকি সব', 'Chick, feed and everything else') : tr('আপনার আগের ব্যাচের গড়', 'Average of your earlier batches')} unit={taka()} places={2} value={each ?? own.each_p} onChange={setEach} />}
                {sheds.length > 0 && <Pick title={tr('কোন শেডে?', 'In which shed?')} chosen={unit ? [unit] : []} onPick={(u) => setUnit(u === unit ? null : u)} choices={sheds.map((u) => ({ value: u.id, words: u.name, icon: 'farm/shed' }))} />}
                {busy && <p className="hint watch">{tr(`এই শেডে এখন ${busy.name} আছে। তার আগে বিক্রি, পরিষ্কার ও খালি রাখার দিন হিসাবে ধরুন।`, `${busy.name} is in this shed now. Leave days to sell it, to clean and to rest.`)}</p>}
                {p.place_on && (
                    <p className="sum">
                        <b>{Say.date(p.place_on)}</b>
                        <span className={cx(p.late && 'watch')}>{p.late ? tr('বাচ্চা তোলার এই তারিখ পার হয়ে গেছে', 'This day to put the chicks in has passed') : tr(`${Say.weekday(p.place_on)}, বাচ্চা তুলতে হবে`, `${Say.weekday(p.place_on)}, the chicks have to come`)}{cost !== null && `, ${tr(`লাগবে প্রায় ${Say.taka(cost)}`, `about ${Say.taka(cost)} needed`)}`}</span>
                    </p>
                )}
            </Form>
        </Drawer>
    );
}

export function HatchForm() {
    const { s, write } = useFarm();
    const close = useOpen();
    const [id] = useState(() => crypto.randomUUID());
    const kinds = Core.hatchings();
    const [species, setSpecies] = useState('hen');
    const [eggs, setEggs] = useState<number | null>(null);
    const [days, setDays] = useState<number | null>(21);
    const [check, setCheck] = useState<number | null>(7);
    const [batch, setBatch] = useState<string | null>(null);
    const [name, setName] = useState('');
    const [day, setDay] = useState(s.today);
    const own = s.batches!.filter((b) => (eggStore(b).good ?? 0) > 0);
    const have = own.find((b) => b.id === batch);
    const short = have !== undefined && (eggs ?? 0) > (eggStore(have).good ?? 0);
    const icons: Record<string, string> = { hen: 'farm/layer', duck: 'farm/duck', quail: 'farm/quail', other: 'farm/egg' };
    return (
        <Drawer title={tr('ডিম বসানো', 'Set eggs')} icon="farm/hatch" onClose={() => close(null)} under={days ? tr(`ফোটার দিন ${Say.date(Core.addDays(day, days))}`, `Hatching on ${Say.date(Core.addDays(day, days))}`) : undefined}>
            <Form ready={!!eggs && !short && !!days && days >= 10 && days <= 60 && !!check && check < days} onDone={() => close(null)}
                save={async () => void (await write({ type: 'hatch.save', day, data: { id, species, eggs, days, check_day: check, ...(batch ? { batch_id: batch } : {}), ...(name.trim() ? { name: name.trim() } : {}) } }))}>
                <Pick chosen={[species]} onPick={(x) => { setSpecies(x); setDays(kinds.find((k) => k.id === x)!.days); }} choices={kinds.map((k) => ({ value: k.id, words: k.words, icon: icons[k.id] }))} />
                <NumberField title={tr('কয়টি ডিম', 'How many eggs')} unit={tr('টি', 'eggs')} value={eggs} onChange={setEggs} hint={have && <span className={cx(short && 'watch')}>{tr(`মজুদে ভালো ডিম ${Units.egg(eggStore(have).good)}`, `${Units.egg(eggStore(have).good)} good eggs in store`)}</span>} />
                {own.length > 0 && <Pick<string | null> title={tr('ডিম কোথাকার?', 'Whose eggs?')} chosen={[batch]} onPick={setBatch} choices={[{ value: null, words: tr('কেনা', 'Bought') }, ...own.map((b) => ({ value: b.id as string | null, words: b.name, icon: Core.kind(b.kind).icon }))]} />}
                <div className="pair">
                    <NumberField title={tr('কত দিনে ফোটে', 'Days until hatching')} hint={tr('জাত ধরে বদলাতে পারেন', 'Change it for your breed')} unit={tr('দিন', 'days')} value={days} onChange={setDays} />
                    <NumberField title={tr('কত দিনে আলোয় ধরে দেখবেন', 'Day to look through them')} unit={tr('দিন', 'days')} value={check} onChange={setCheck} />
                    <DayField title={tr('বসানোর দিন', 'Day they were set')} day={day} onChange={setDay} />
                    <TextField title={tr('নাম', 'Name')} placeholder={optional()} value={name} onChange={setName} maxLength={80} />
                </div>
            </Form>
        </Drawer>
    );
}

/** The numbers of looking through the eggs, or of the hatch. */
export function HatchCountForm({ hatch: h, out }: { hatch: Hatch; out: boolean }) {
    const { write } = useFarm();
    const close = useOpen();
    const [a, setA] = useState<number | null>(null);
    const [b, setB] = useState<number | null>(null);
    const most = out ? Core.hatch(h).left : h.eggs;
    const bad = out ? (a ?? 0) > most || (b ?? 0) > (a ?? 0) : (a ?? 0) + (b ?? 0) > most;
    return (
        <Drawer title={out ? tr('বাচ্চা ফুটেছে', 'The hatch') : tr('ডিম পরীক্ষা', 'Look through the eggs')} icon={out ? 'farm/hatch' : 'farm/candle-egg'} under={tr(`${Say.number(most)}টি ডিমের মধ্যে`, `Of ${Say.number(most)} eggs`)} onClose={() => close(null)}>
            <Form ready={a !== null && !bad} onDone={() => close(null)} save={async () => void (await write(out ? { type: 'hatch.out', data: { id: h.id, hatched: a, ...(b !== null ? { weak: b } : {}) } } : { type: 'hatch.check', data: { id: h.id, clear: a, dead: b ?? 0 } }))}>
                <NumberField title={out ? tr('কয়টি ফুটেছে', 'How many hatched') : tr('অনুর্বর, ভেতর পরিষ্কার', 'Not fertile, clear inside')} value={a} onChange={setA} />
                <NumberField title={out ? tr('এর মধ্যে দুর্বল', 'Weak ones among them') : tr('নষ্ট, রক্তের দাগ বা কালো', 'Dead, a ring of blood or dark')} value={b} onChange={setB} />
                {bad && <p className="wrong">{tr('যোগফল ডিমের চেয়ে বেশি। মিলিয়ে নিন।', 'More than there were eggs. Check the numbers.')}</p>}
            </Form>
        </Drawer>
    );
}
