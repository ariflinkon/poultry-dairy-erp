import { useState } from 'react';
import { CollectForm } from './birdforms';
import { AboutAnimal, SellMilkForm } from './cattleforms';
import { Core, Say, Units, tr } from './core';
import { animalIcon, animalName, dayOf, feedsOf, laying, unitOf, useFarm, type Animal, type Batch, type BatchPlan, type Entry, type Unit } from './farm';
import { EntryForm } from './entryform';
import { Button, DayField, Drawer, Field, Form, NumberField, Pick, TextField, useOpen, type Question } from './parts';
import { partyEntry, partyId, payData, PayFields, payOk, usePaying, WithField } from './trade';

const purses = ['cash', 'bkash', 'nagad', 'bank'];
const purseChoices = (but?: string) => purses.filter((p) => p !== but).map((p) => ({ value: p, words: Core.purse(p) }));
const taka = () => tr('টাকা', 'taka');
const optional = () => tr('না দিলেও চলে', 'Optional');

/** The daily entry of one shed (F010, F013, F014, F016). */
export function DayForm({ batch: id, day: first }: { batch: string; day?: string }) {
    const { s, setting, write, choices, choose } = useFarm();
    const close = useOpen();
    const batch = s.batches!.find((b) => b.id === id)!;
    const [day, setDay] = useState(first ?? s.today);
    const feeds = feedsOf(s);
    const item = feeds.find((f) => f.id === choices.feeds[id]) ?? feeds[0];
    const [unit, setUnit] = useState(Units.feedUnit());
    const [v, setV] = useState<Record<string, number | null>>({});
    const put = (k: string) => (n: number | null) => setV((old) => ({ ...old, [k]: n }));
    const before = dayOf(batch, Core.addDays(day, -1));
    const now = dayOf(batch, day);
    const was = before?.written ? before : null;
    const each = Units.feedG(unit, item?.pack);
    const yesterday = {
        dead: was ? (was.dead ?? 0) : null,
        culled: was ? (was.culled ?? 0) : null,
        // In thousandths of the unit, and only when that says exactly what was written.
        feed: was?.feed_g && (was.feed_g * 1000) % each === 0 ? (was.feed_g * 1000) / each : null,
        water: was?.water_ml ?? null,
        temp: was?.temp_c10 ?? null,
    };
    const feedG = v.feed ? Core.ratio([v.feed, each], [1000]) : 0;
    const odd = (value: number | null | undefined, last: number | null | undefined, least: number) =>
        value != null && Core.calc<boolean>('unusual', { value, yesterday: last ?? null, times: setting('unusual_times', 3), least });
    const save = async (sure: boolean): Promise<Question | void> => {
        const strange = [
            odd(v.dead, yesterday.dead, 5) && `${tr('মরেছে', 'Died')} ${Say.number(v.dead!)}`,
            odd(v.culled, yesterday.culled, 5) && `${tr('বাতিল', 'Culled')} ${Say.number(v.culled!)}`,
            odd(feedG || null, was?.feed_g, 2 * each) && `${tr('খাদ্য', 'Feed')} ${Units.feed(feedG, item?.pack)}`,
            odd(v.water, was?.water_ml, 20000) && `${tr('পানি', 'Water')} ${Units.litre(v.water!)}`,
        ].filter(Boolean);
        if (strange.length && !sure) {
            return {
                title: tr(`${strange.join(', ')}: ঠিক আছে?`, `${strange.join(', ')}: is this right?`),
                words: tr('আগের দিনের চেয়ে অনেক বেশি। দেখে নিন, তারপর আবার চাপুন।', 'Much more than the day before. Have a look, then press again.'),
                yes: tr('হ্যাঁ, ঠিক আছে', 'Yes, it is right'),
            };
        }
        await write({
            type: 'batch.daily', day,
            data: {
                batch_id: id, dead: v.dead ?? 0, culled: v.culled ?? 0,
                ...(feedG > 0 && item ? { feed: [{ item_id: item.id, g: feedG }] } : {}),
                ...(v.water != null ? { water_ml: v.water } : {}),
                ...(v.temp != null ? { temp_c10: v.temp } : {}),
            },
        });
    };
    return (
        <Drawer about="batch.daily" title={unitOf(s, batch.unit_id)?.name ?? batch.name} icon={Core.kind(batch.kind).icon} onClose={() => close(null)}
            under={`${Say.when(day)}, ${tr(`${Say.number(Core.calc('ageDays', { placedOn: batch.placed_on, on: day }))} দিন বয়স`, `${Say.days(Core.calc('ageDays', { placedOn: batch.placed_on, on: day }))} old`)}`}>
            <Form onDone={() => close(null)} save={save} ready={Object.values(v).some((n) => n !== null) || Object.keys(v).length > 0}>
                {now?.written && (
                    <p className="lead watch">
                        {tr(`এই দিনের হিসাব আগেই আছে: মরেছে ${Say.number(now.dead ?? 0)}। এখন যা লিখবেন তা এর সঙ্গে যোগ হবে।`, `This day is written already: ${now.dead ?? 0} died. What you write now is added to it.`)}
                    </p>
                )}
                {was && !now?.written && (
                    <Button icon="ui/clock-counter-clockwise" onClick={() => setV(yesterday)}>{tr('আগের দিনের মতোই', 'Like the day before')}</Button>
                )}
                <div className="pair">
                    <NumberField title={tr('মরেছে', 'Died')} unit={tr('টি', 'birds')} value={v.dead ?? null} before={yesterday.dead} onChange={put('dead')} />
                    <NumberField title={tr('বাতিল', 'Culled')} unit={tr('টি', 'birds')} value={v.culled ?? null} before={yesterday.culled} onChange={put('culled')} />
                </div>
                {item && (
                    <>
                        <NumberField title={tr('খাদ্য', 'Feed')} unit={Units.feedName(unit)} places={3} value={v.feed ?? null} before={yesterday.feed} onChange={put('feed')}
                            hint={feedG ? Units.kg(feedG) : undefined} />
                        <Pick choices={['bag', 'kg', 'mon'].map((u) => ({ value: u, words: Units.feedName(u) }))} chosen={[unit]} onPick={setUnit} />
                        {feeds.length > 1 && (
                            <Pick title={tr('কোন খাদ্য?', 'Which feed?')} choices={feeds.map((f) => ({ value: f.id, words: f.name }))} chosen={[item.id]}
                                onPick={(f) => choose({ feeds: { ...choices.feeds, [id]: f } })} />
                        )}
                    </>
                )}
                <div className="pair">
                    <NumberField title={tr('পানি', 'Water')} unit={tr('লিটার', 'litres')} places={3} value={v.water ?? null} before={yesterday.water} onChange={put('water')} />
                    <NumberField title={tr('তাপমাত্রা', 'Temperature')} unit={tr('°সে', '°C')} places={1} value={v.temp ?? null} before={yesterday.temp} onChange={put('temp')} />
                </div>
                <DayField title={tr('কোন দিনের হিসাব', 'Day of the entry')} day={day} first={batch.placed_on} onChange={setDay} />
            </Form>
        </Drawer>
    );
}

/** Chicks in, or a batch that is already running with what happened before (F002, F019). */
export function PlaceForm({ unit: first, plan, chicks }: { unit?: string; plan?: BatchPlan; chicks?: number }) {
    const { s, can, write } = useFarm();
    const close = useOpen();
    const [id] = useState(() => crypto.randomUUID());
    const [newUnit] = useState(() => crypto.randomUUID());
    const sheds = s.units!.filter((u) => u.type === 'shed');
    const kinds = Core.kinds().birds.filter((k) => s.farm.kinds.includes(k));
    const [kind, setKind] = useState(plan?.kind ?? kinds[0] ?? 'broiler');
    const [unit, setUnit] = useState<string | null>(first ?? plan?.unit_id ?? null);
    const [shed, setShed] = useState('');
    const [name, setName] = useState('');
    const [breed, setBreed] = useState<string | null>(null);
    const [day, setDay] = useState(s.today);
    const [running, setRunning] = useState(false);
    const [n, setN] = useState<Record<string, number | null>>({ bought: chicks ?? plan?.birds ?? null });
    const [pay, setPay] = usePaying();
    const get = (k: string) => n[k] ?? 0;
    const price = get('bought') * get('price_p');
    const placed = get('bought') + get('free') - get('way');
    const left = placed - (running ? get('dead') + get('culled') + get('sold') : 0);
    const breeds = s.breeds.filter((b) => b.kind === kind);
    const number = (k: string, title: string, unitWords: string, places = 0) => (
        <NumberField title={title} unit={unitWords} places={places} value={n[k] ?? null} onChange={(v) => setN((o) => ({ ...o, [k]: v }))} />
    );
    const birds = tr('টি', 'birds');
    const save = async (sure: boolean): Promise<Question | void> => {
        const to = s.units!.find((u) => u.id === unit);
        if (to && !['empty', 'ready', 'running'].includes(to.state) && !sure) {
            return {
                title: tr('শেডের বিরতি শেষ হয়নি', 'The shed has not rested yet'), alarm: true, yes: tr('তবু তুলব', 'Go on anyway'),
                words: tr('পরিষ্কার ও খালি রাখার দিন শেষ না করে বাচ্চা তুললে আগের ব্যাচের রোগ থেকে যেতে পারে।', 'Chicks that come before the shed was cleaned and empty can catch what the last batch had.'),
            };
        }
        const entries: Entry[] = partyEntry(pay.who, 'hatchery');
        if (!to) entries.push({ type: 'unit.save', data: { id: newUnit, name: shed.trim(), type: 'shed' } });
        entries.push({
            type: 'batch.place', day,
            data: {
                id, unit_id: to?.id ?? newUnit, name: name.trim() || `${Core.kind(kind).name}, ${Say.date(day)}`, kind, bought: get('bought'),
                ...(breed ? { breed } : {}), ...(get('free') ? { free: get('free') } : {}), ...(get('way') ? { dead_on_way: get('way') } : {}),
                ...(get('chick_g') ? { chick_g: get('chick_g') } : {}), ...(price ? { price_p: get('price_p'), ...payData(pay, price) } : partyId(pay.who) ? { party_id: partyId(pay.who) } : {}),
                ...(running
                    ? {
                          so_far: {
                              dead: get('dead'), culled: get('culled'), sold: get('sold'), sold_g: get('sold_g'), feed_g: get('feed_g'),
                              ...(can('see.money') ? { cost_p: get('cost_p'), income_p: get('income_p') } : {}),
                          },
                      }
                    : {}),
                before_ready: true,
            },
        });
        if (plan) entries.push({ type: 'plan.end', data: { id: plan.id, state: 'done' } });
        await write(entries);
    };
    return (
        <Drawer about="batch.place" title={tr('বাচ্চা তোলা', 'New chicks')} icon="farm/chick" onClose={() => close(null)} under={placed > 0 ? tr(`শেডে থাকবে ${Say.number(left)}টি`, `${Say.number(left)} birds in the shed`) : undefined}>
            <Form onDone={() => close(null)} save={save} stop={Core.room('batches', 1) ?? (left > 0 ? Core.room('birds', left) : null)} ready={get('bought') > 0 && left >= 0 && (unit !== null || shed.trim() !== '') && (!price || payOk(pay, price))}>
                {kinds.length > 1 && (
                    <Pick title={tr('কোন পাখি?', 'Which birds?')} choices={kinds.map((k) => ({ value: k, words: Core.kind(k).name, icon: Core.kind(k).icon }))} chosen={[kind]}
                        onPick={(k) => { setKind(k); setBreed(null); }} />
                )}
                {sheds.length > 0 && (
                    <Pick<string | null> title={tr('কোন শেডে?', 'Into which shed?')} chosen={[unit]} onPick={setUnit}
                        choices={[...sheds.map((u) => ({ value: u.id as string | null, words: u.name, icon: 'farm/shed' })), { value: null, words: tr('নতুন শেড', 'New shed'), icon: 'ui/plus' }]} />
                )}
                {unit === null && <TextField title={tr('শেডের নাম', 'Name of the shed')} placeholder={tr('যেমন: উত্তরের শেড', 'Such as: North shed')} value={shed} onChange={setShed} maxLength={80} />}
                <Pick chosen={[running]} onPick={setRunning}
                    choices={[{ value: false, words: tr('নতুন বাচ্চা', 'New chicks'), icon: 'farm/chick' }, { value: true, words: tr('আগে থেকে চলছে', 'Already running'), icon: Core.kind(kind).icon }]} />
                <DayField title={tr('কোন দিন তোলা', 'Day they came')} day={day} onChange={setDay} />
                <div className="pair">
                    {number('bought', tr('কেনা বাচ্চা', 'Chicks bought'), birds)}
                    {number('free', tr('ফ্রি বাচ্চা', 'Free chicks'), birds)}
                    {number('way', tr('পথে মরেছে', 'Died on the way'), birds)}
                    {number('chick_g', tr('একটির গড় ওজন', 'Average weight of one'), tr('গ্রাম', 'g'))}
                    {can('buy') && number('price_p', tr('একটির দাম', 'Price of one'), taka(), 2)}
                </div>
                {can('buy') && (price > 0 ? <PayFields pay={pay} onChange={setPay} amount={price} kind="hatchery" /> : <WithField kind="hatchery" chosen={pay.who} onChange={(who) => setPay({ ...pay, who })} />)}
                {breeds.length > 0 && <Pick title={tr('জাত', 'Breed')} choices={breeds.map((b) => ({ value: b.code, words: b.name }))} chosen={breed ? [breed] : []} onPick={setBreed} />}
                {running && (
                    <>
                        <h3>{tr('আজ পর্যন্ত মোট', 'All of it until today')}</h3>
                        <div className="pair">
                            {number('dead', tr('মরেছে', 'Died'), birds)}
                            {number('culled', tr('বাতিল', 'Culled'), birds)}
                            {number('sold', tr('বিক্রি হয়েছে', 'Sold'), birds)}
                            {get('sold') > 0 && number('sold_g', tr('বিক্রির ওজন', 'Weight sold'), tr('কেজি', 'kg'), 3)}
                            {number('feed_g', tr('খাদ্য লেগেছে', 'Feed used'), tr('কেজি', 'kg'), 3)}
                            {can('see.money') && number('cost_p', tr('মোট খরচ, বাচ্চার দাম বাদে', 'All costs, without the chicks'), taka(), 2)}
                            {can('see.money') && get('sold') > 0 && number('income_p', tr('বিক্রির টাকা', 'Money from sales'), taka(), 2)}
                        </div>
                    </>
                )}
                <TextField title={tr('ব্যাচের নাম', 'Name of the batch')} placeholder={optional()} value={name} onChange={setName} maxLength={80} />
            </Form>
        </Drawer>
    );
}

export function WeighForm({ batch }: { batch: Batch }) {
    const { s, write } = useFarm();
    const close = useOpen();
    const [text, setText] = useState('');
    const [day, setDay] = useState(s.today);
    // One per line, or beside each other as they come from a scale or a spreadsheet.
    const parts = text.split(/[\s,;]+/).filter(Boolean);
    const grams = parts.map((p) => (/^[\d০-৯]{1,5}$/.test(p) ? Number(p.replace(/[০-৯]/g, (d) => String('০১২৩৪৫৬৭৮৯'.indexOf(d)))) : NaN));
    const bad = parts.filter((_, i) => !(grams[i] >= 1 && grams[i] <= 40000));
    const avg = grams.length && !bad.length ? Core.ratio([grams.reduce((a, b) => a + b, 0)], [grams.length]) : null;
    const even = avg && grams.length >= 10 ? Core.ratio([grams.filter((w) => Math.abs(w - avg) * 10 <= avg).length, 100], [grams.length]) : null;
    return (
        <Drawer about="batch.weigh" title={tr('ওজন নেওয়া', 'Weighing')} icon="farm/weigh" onClose={() => close(null)} under={batch.name}>
            <Form ready={avg !== null && grams.length <= 2000} onDone={() => close(null)} save={async () => void (await write({ type: 'batch.weigh', day, data: { batch_id: batch.id, weights: grams } }))}>
                <Field title={tr('প্রতিটি মুরগির ওজন, গ্রামে', 'Weight of each bird, in grams')} hint={tr('একটির পর একটি লিখুন, অথবা Excel থেকে paste করুন', 'One after the other, or paste them from a spreadsheet')}>
                    <textarea rows={8} value={text} onChange={(e) => setText(e.target.value)} inputMode="numeric" />
                </Field>
                {bad.length > 0 && <p className="wrong">{tr(`এগুলো ওজন নয়: ${bad.slice(0, 5).join(', ')}`, `These are no weights: ${bad.slice(0, 5).join(', ')}`)}</p>}
                {avg !== null && (
                    <p className="lead">
                        <strong>{tr(`${Say.number(grams.length)}টির গড় ${Say.number(avg)} গ্রাম`, `Average of ${grams.length}: ${Say.number(avg)} g`)}</strong>
                        <br />
                        {even === null ? tr('১০টি বা বেশি মুরগি মাপলে সমতাও দেখা যাবে।', 'With 10 birds or more the uniformity shows too.') : tr(`সমতা ${Say.number(even)}%`, `Uniformity ${even}%`)}
                    </p>
                )}
                <DayField title={tr('কোন দিন', 'Which day')} day={day} first={batch.placed_on} onChange={setDay} />
            </Form>
        </Drawer>
    );
}

const states = ['milking', 'dry', 'open', 'heifer', 'calf', 'bull'];

export function AnimalForm({ animal: old, unit: first }: { animal?: Animal; unit?: string }) {
    const { s, can, write } = useFarm();
    const close = useOpen();
    const [id] = useState(() => old?.id ?? crypto.randomUUID());
    const species = [...new Set(s.farm.kinds.flatMap((k) => (k === 'dairy' || k === 'fattening' ? ['cow'] : ['buffalo', 'goat', 'sheep'].includes(k) ? [k] : [])))];
    const [mine, setMine] = useState(old?.species ?? species[0] ?? 'cow');
    const [state, setState] = useState(old?.state ?? 'milking');
    const [name, setName] = useState(old?.name ?? '');
    const [tag, setTag] = useState(old?.tag ?? '');
    const [breed, setBreed] = useState(old?.breed ?? '');
    const [born, setBorn] = useState(old?.born_on ?? '');
    const [unit, setUnit] = useState<string | null>(old?.unit_id ?? first ?? null);
    const [price, setPrice] = useState<number | null>(null);
    const [sex, setSex] = useState(old?.sex ?? 'f');
    const [chip, setChip] = useState(old?.chip ?? '');
    const [mother, setMother] = useState(old?.mother_id ?? '');
    const [father, setFather] = useState(old?.father ?? '');
    const [calved, setCalved] = useState(old?.calved_on ?? '');
    const [times, setTimes] = useState<number | null>(old?.lactation ?? null);
    const [pay, setPay] = usePaying();
    const male = state === 'bull' || (state === 'calf' && sex === 'm');
    // Once a calving was written here, the days come from that and not from this form.
    const asksCalving = !male && !['calf', 'heifer'].includes(state) && !(s.calvings ?? []).some((c) => c.animal_id === id);
    const mothers = (s.animals ?? []).filter((x) => x.sex === 'f' && x.species === mine && x.id !== id && x.state !== 'calf');
    const barns = s.units!.filter((u) => u.type !== 'shed');
    const said = (t: string) => t.trim() || null;
    const save = async () => {
        await write([...(price ? partyEntry(pay.who, 'dealer') : []), {
            type: 'animal.save',
            data: {
                id, species: mine, sex: male ? 'm' : 'f', name: said(name), tag: said(tag), chip: said(chip), breed: said(breed), born_on: born || null, mother_id: mother || null, father: said(father), unit_id: unit, state,
                ...(asksCalving ? { calved_on: calved || null, lactation: times } : {}), ...(price ? { price_p: price, ...payData(pay, price) } : {}),
            },
        }]);
    };
    return (
        <Drawer dairy title={old ? animalName(old) : tr('নতুন পশু', 'New animal')} icon={animalIcon({ species: mine, state, sex: male ? 'm' : 'f' })} onClose={() => close(null)}>
            <Form stop={old ? null : Core.room('cattle', 1)} ready={!!(name.trim() || tag.trim()) && (!price || payOk(pay, price))} onDone={() => close(null)} save={save}>
                {species.length > 1 && !old && (
                    <Pick choices={species.map((x) => ({ value: x, words: x === 'cow' ? tr('গরু', 'Cattle') : Core.kind(x).name, icon: `farm/${x}` }))} chosen={[mine]} onPick={setMine} />
                )}
                <div className="pair">
                    <TextField title={tr('নাম', 'Name')} placeholder={tr('যেমন: লক্ষ্মী', 'Such as: Lakshmi')} value={name} onChange={setName} maxLength={60} />
                    <TextField title={tr('কানের ট্যাগ', 'Ear tag')} hint={tr('নাম বা ট্যাগ, একটি দিলেই চলে', 'A name or a tag is enough')} value={tag} onChange={setTag} maxLength={40} />
                </div>
                {!old && (
                    <Pick title={tr('এখন কী অবস্থায়?', 'What is it now?')} chosen={[state]} onPick={setState}
                        choices={states.map((x) => ({ value: x, words: Core.animal(x), icon: animalIcon({ species: mine, state: x, sex: 'f' }) }))} />
                )}
                {state === 'calf' && <Pick chosen={[sex]} onPick={setSex} choices={[{ value: 'f', words: tr('মাদি', 'Female') }, { value: 'm', words: tr('মর্দা', 'Male') }]} />}
                {asksCalving && (
                    <div className="pair">
                        <Field title={tr('শেষ প্রসব কবে', 'Last calving')} hint={calved ? Say.when(calved) : tr('লিখলে তার চক্র দেখা যাবে', 'With it her turn appears')}>
                            <input type="date" value={calved} max={s.today} onChange={(e) => setCalved(e.target.value)} />
                        </Field>
                        <NumberField title={tr('এ পর্যন্ত কতবার প্রসব', 'Calvings until now')} value={times} onChange={setTimes} hint={optional()} />
                    </div>
                )}
                {barns.length > 0 && (
                    <Pick title={tr('কোন গোয়ালে?', 'In which barn?')} choices={barns.map((b) => ({ value: b.id, words: b.name, icon: 'farm/barn' }))} chosen={unit ? [unit] : []} onPick={setUnit} />
                )}
                <div className="pair">
                    <TextField title={tr('জাত', 'Breed')} placeholder={optional()} value={breed} onChange={setBreed} maxLength={60} />
                    <Field title={tr('জন্মের দিন', 'Day of birth')} hint={born ? Say.date(born) : optional()}>
                        <input type="date" value={born} max={s.today} onChange={(e) => setBorn(e.target.value)} />
                    </Field>
                </div>
                <div className="pair">
                    <Field title={tr('মা', 'Mother')} hint={optional()}>
                        <select value={mother} onChange={(e) => setMother(e.target.value)}>
                            <option value="">{tr('জানা নেই বা খামারের নয়', 'Not known, or not of this farm')}</option>
                            {old?.mother_id && !mothers.some((m) => m.id === old.mother_id) && <option value={old.mother_id}>{animalName((s.gone ?? []).find((g) => g.id === old.mother_id) ?? { name: tr('আগের মা', 'As written before'), tag: null })}</option>}
                            {mothers.map((m) => <option key={m.id} value={m.id}>{animalName(m)}</option>)}
                        </select>
                    </Field>
                    <TextField title={tr('বাবা বা স্ট্র নম্বর', 'Father, or number of the straw')} hint={tr('লিখলে কাছের আত্মীয়ের বীজে সতর্ক করবে', 'With it you are warned about close kin')} value={father} onChange={setFather} maxLength={80} />
                </div>
                <TextField title={tr('চিপ বা RFID নম্বর', 'Number of the chip or RFID')} hint={optional()} value={chip} onChange={setChip} maxLength={40} />
                {!old && can('buy') && <NumberField title={tr('কেনা দাম', 'Price paid')} unit={taka()} places={2} value={price} onChange={setPrice} hint={optional()} />}
                {!!price && <PayFields pay={pay} onChange={setPay} amount={price} kind="dealer" />}
            </Form>
        </Drawer>
    );
}

// A foot is 30.48 cm. Kept as centimetres, shown as whole feet.
const feetOf = (cm: number | null | undefined) => (cm == null ? null : Core.ratio([cm, 100], [3048]));
const cmOf = (feet: number | null) => (feet ? Core.ratio([feet, 3048], [100]) : null);

export function UnitForm({ unit: old, type: first }: { unit?: Unit; type?: string }) {
    const { birds, cattle, write } = useFarm();
    const close = useOpen();
    const [id] = useState(() => old?.id ?? crypto.randomUUID());
    const [type, setType] = useState<string>(old?.type ?? first ?? (birds ? 'shed' : 'barn'));
    const [name, setName] = useState(old?.name ?? '');
    const [floor, setFloor] = useState(old?.floor ?? null);
    const [capacity, setCapacity] = useState(old?.capacity ?? null);
    const [long, setLong] = useState(() => feetOf(old?.length_cm));
    const [wide, setWide] = useState(() => feetOf(old?.width_cm));
    const save = async () => {
        await write({
            type: 'unit.save',
            data: { id, name: name.trim(), type, floor: type === 'shed' ? floor : null, capacity: capacity || null, length_cm: cmOf(long), width_cm: cmOf(wide) },
        });
    };
    return (
        <Drawer dairy={type !== 'shed'} title={old?.name ?? (type === 'shed' ? tr('নতুন শেড', 'New shed') : tr('নতুন গোয়াল', 'New barn'))} icon={type === 'shed' ? 'farm/shed' : 'farm/barn'} onClose={() => close(null)}
            under={long && wide ? tr(`${Say.number(long * wide)} বর্গফুট`, `${Say.number(long * wide)} square feet`) : undefined}>
            <Form ready={name.trim() !== ''} onDone={() => close(null)} save={save}>
                {!old && birds && cattle && (
                    <Pick chosen={[type]} onPick={setType} choices={[{ value: 'shed', words: tr('মুরগির শেড', 'Shed for birds'), icon: 'farm/shed' }, { value: 'barn', words: tr('গোয়াল', 'Barn'), icon: 'farm/barn' }]} />
                )}
                <TextField title={tr('নাম', 'Name')} placeholder={tr('যেমন: উত্তরের শেড', 'Such as: North shed')} value={name} onChange={setName} maxLength={80} />
                {type === 'shed' && <Pick chosen={floor ? [floor] : []} onPick={setFloor} choices={[{ value: 'floor', words: tr('মেঝে', 'Floor') }, { value: 'cage', words: tr('খাঁচা', 'Cages') }]} />}
                <NumberField title={tr('কতটি ধরে', 'How many it holds')} hint={tr('এর বেশি হলে সতর্ক করবে', 'You are warned when there are more')} unit={tr('টি', 'animals')} value={capacity} onChange={setCapacity} />
                <div className="pair">
                    <NumberField title={tr('লম্বা', 'Length')} unit={tr('ফুট', 'feet')} value={long} onChange={setLong} />
                    <NumberField title={tr('চওড়া', 'Width')} unit={tr('ফুট', 'feet')} value={wide} onChange={setWide} />
                </div>
            </Form>
        </Drawer>
    );
}

export function TaskForm() {
    const { s, write } = useFarm();
    const close = useOpen();
    const [id] = useState(() => crypto.randomUUID());
    const [title, setTitle] = useState('');
    const [day, setDay] = useState(s.today);
    const [time, setTime] = useState('');
    const [repeat, setRepeat] = useState<number | null>(null);
    const [unit, setUnit] = useState<string | null>(null);
    const [person, setPerson] = useState<number | null>(null);
    const people = s.people ?? [];
    const save = async () => {
        await write({
            type: 'task.save',
            data: { id, title: title.trim(), due_on: day, ...(time ? { time } : {}), ...(repeat ? { repeat_days: repeat } : {}), ...(unit ? { unit_id: unit } : {}), ...(person ? { for_id: person } : {}) },
        });
    };
    return (
        <Drawer title={tr('নিজের কাজ', 'Own task')} icon="ui/calendar-check" onClose={() => close(null)}>
            <Form ready={title.trim() !== ''} onDone={() => close(null)} save={save}>
                <TextField title={tr('কী করতে হবে', 'What is to be done')} placeholder={tr('যেমন: চুন দেওয়া', 'Such as: spread lime')} value={title} onChange={setTitle} maxLength={120} />
                <div className="pair">
                    <DayField title={tr('কোন দিন', 'Which day')} day={day} ahead first={s.today} onChange={setDay} />
                    <Field title={tr('কয়টায় মনে করাবে', 'Remind me at')} hint={time ? Say.clock(time) : tr('না দিলে সকাল ৯টায়', 'At 9 am if left out')}>
                        <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
                    </Field>
                </div>
                <Pick title={tr('আবার হবে?', 'Again?')} chosen={[repeat]} onPick={setRepeat}
                    choices={[{ value: null, words: tr('একবারই', 'Once') }, { value: 1, words: tr('প্রতিদিন', 'Every day') }, { value: 7, words: tr('প্রতি সপ্তাহে', 'Every week') }, { value: 30, words: tr('৩০ দিন পর পর', 'Every 30 days') }]} />
                {s.units!.length > 0 && (
                    <Pick title={tr('কোথায়?', 'Where?')} chosen={unit ? [unit] : []} onPick={setUnit} choices={s.units!.map((u) => ({ value: u.id, words: u.name, icon: u.type === 'shed' ? 'farm/shed' : 'farm/barn' }))} />
                )}
                {people.length > 1 && (
                    <Pick title={tr('কার দায়িত্ব?', 'Whose task?')} chosen={person ? [person] : []} onPick={setPerson} choices={people.map((p) => ({ value: p.id, words: p.name, icon: 'ui/user-circle' }))} />
                )}
            </Form>
        </Drawer>
    );
}

export function ExpenseForm({ batch }: { batch?: string }) {
    const { s, write } = useFarm();
    const close = useOpen();
    const [kind, setKind] = useState<string | null>(null);
    const [amount, setAmount] = useState<number | null>(null);
    const [account, setAccount] = useState('cash');
    const [chosen, setChosen] = useState<string[]>(batch ? [batch] : []);
    const [day, setDay] = useState(s.today);
    const [note, setNote] = useState('');
    const save = async () => {
        const shares = s.batches!.filter((b) => chosen.includes(b.id)).map((b) => ({ batch_id: b.id, weight: b.figures.left }));
        await write({
            type: 'expense.add', day,
            data: {
                kind, amount_p: amount, account, ...(chosen.length === 1 ? { batch_id: chosen[0] } : {}),
                // Shared by the birds that are there now.
                ...(chosen.length > 1 ? { shares } : {}), ...(note.trim() ? { note: note.trim() } : {}),
            },
        });
    };
    return (
        <Drawer about="expense.add" title={tr('খরচ', 'Expense')} icon="ui/hand-coins" onClose={() => close(null)}>
            <Form ready={kind !== null && !!amount} onDone={() => close(null)} save={save}>
                <NumberField title={tr('কত টাকা', 'How much')} unit={taka()} places={2} value={amount} onChange={setAmount} />
                <Pick title={tr('কিসের খরচ?', 'What for?')} choices={Core.expenses().map((k) => ({ value: k, words: Core.expense(k) }))} chosen={kind ? [kind] : []} onPick={setKind} />
                {(s.batches ?? []).length > 0 && (
                    <Pick many title={tr('কোন ব্যাচের? একাধিক বাছলে পাখির সংখ্যায় ভাগ হবে', 'For which batch? With several it is shared by the number of birds')} chosen={chosen}
                        choices={s.batches!.map((b) => ({ value: b.id, words: b.name, icon: Core.kind(b.kind).icon }))} onPick={(b) => setChosen((c) => (c.includes(b) ? c.filter((x) => x !== b) : [...c, b]))} />
                )}
                <Pick title={tr('কোথা থেকে দিলেন?', 'Paid from')} choices={purseChoices()} chosen={[account]} onPick={setAccount} />
                <div className="pair">
                    <DayField title={tr('কোন দিন', 'Which day')} day={day} onChange={setDay} />
                    <TextField title={tr('মনে রাখার কথা', 'Note')} placeholder={optional()} value={note} onChange={setNote} maxLength={200} />
                </div>
            </Form>
        </Drawer>
    );
}

/** What was there at the start, what the owner puts in or takes out, or from one purse to another. Neither cost nor income. */
export function PurseForm() {
    const { s, write } = useFarm();
    const close = useOpen();
    const [way, setWay] = useState('in');
    const [purse, setPurse] = useState('cash');
    const [to, setTo] = useState('bank');
    const [amount, setAmount] = useState<number | null>(null);
    const [day, setDay] = useState(s.today);
    const save = async () => {
        await write({ type: 'purse.move', day, data: { from: way === 'in' ? 'owner' : purse, to: way === 'in' ? purse : way === 'out' ? 'owner' : to, amount_p: amount } });
    };
    return (
        <Drawer about="purse.move" title={tr('জমা, তোলা ও সরানো', 'Put in, take out, move')} icon="ui/wallet" onClose={() => close(null)}>
            <Form ready={!!amount} onDone={() => close(null)} save={save}>
                <Pick chosen={[way]} onPick={setWay}
                    choices={[
                        { value: 'in', words: tr('শুরুর টাকা বা জমা', 'At the start, or put in'), icon: 'ui/arrow-down' },
                        { value: 'out', words: tr('মালিক তুললেন', 'Owner takes out'), icon: 'ui/arrow-up' },
                        { value: 'move', words: tr('এক জায়গা থেকে আরেক জায়গায়', 'From one to another'), icon: 'ui/arrows-clockwise' },
                    ]} />
                <NumberField title={tr('কত টাকা', 'How much')} unit={taka()} places={2} value={amount} onChange={setAmount} />
                <Pick title={way === 'in' ? tr('কোথায় রাখলেন?', 'Where does it go?') : tr('কোথা থেকে?', 'From where?')} choices={purseChoices()} chosen={[purse]}
                    onPick={(p) => { setPurse(p); if (to === p) setTo(purses.find((x) => x !== p)!); }} />
                {way === 'move' && <Pick title={tr('কোথায় গেল?', 'Where to?')} choices={purseChoices(purse)} chosen={[to]} onPick={setTo} />}
                <DayField title={tr('কোন দিন', 'Which day')} day={day} onChange={setDay} />
            </Form>
        </Drawer>
    );
}

/** Feed that came in. The first one also makes the thing itself, so that a new farm needs no list first. */
export function BuyFeedForm({ item: first }: { item?: string }) {
    const { s, setting, write } = useFarm();
    const close = useOpen();
    const feeds = feedsOf(s);
    const [id] = useState(() => crypto.randomUUID());
    const [item, setItem] = useState<string | null>(first ?? feeds[0]?.id ?? null);
    const [name, setName] = useState('');
    const [bags, setBags] = useState<number | null>(null);
    const [bagG, setBagG] = useState<number | null>(null);
    const [cost, setCost] = useState<number | null>(null);
    const [account, setAccount] = useState('cash');
    const [day, setDay] = useState(s.today);
    const found = feeds.find((f) => f.id === item);
    const bag = bagG ?? found?.pack ?? setting('bag_kg', 50) * 1000;
    const save = async () => {
        const entries: Entry[] = [];
        if (!found) entries.push({ type: 'item.save', data: { id, kind: 'feed', name: name.trim(), pack: bag } });
        entries.push({ type: 'stock.buy', day, data: { item_id: found?.id ?? id, qty: bags! * bag, cost_p: cost, account } });
        await write(entries);
    };
    return (
        <Drawer about="stock.buy" title={tr('খাদ্য কেনা', 'Feed bought')} icon="farm/feed-sack" onClose={() => close(null)}
            under={bags && cost && bag ? tr(`প্রতি কেজি ${Say.taka(Core.ratio([cost, 1000], [bags * bag]), false)}`, `${Say.taka(Core.ratio([cost, 1000], [bags * bag]), false)} per kg`) : undefined}>
            <Form ready={!!bags && !!cost && bag > 0 && (!!found || name.trim() !== '')} onDone={() => close(null)} save={save}>
                {feeds.length > 0 && (
                    <Pick<string | null> title={tr('কোন খাদ্য?', 'Which feed?')} chosen={[item]} onPick={setItem}
                        choices={[...feeds.map((f) => ({ value: f.id as string | null, words: f.name })), { value: null, words: tr('নতুন খাদ্য', 'New feed'), icon: 'ui/plus' }]} />
                )}
                {!found && <TextField title={tr('খাদ্যের নাম', 'Name of the feed')} placeholder={tr('যেমন: ব্রয়লার স্টার্টার', 'Such as: Broiler starter')} value={name} onChange={setName} maxLength={120} />}
                <div className="pair">
                    <NumberField title={tr('কত বস্তা', 'How many bags')} unit={tr('বস্তা', 'bags')} value={bags} onChange={setBags} />
                    <NumberField title={tr('এক বস্তায়', 'One bag holds')} unit={tr('কেজি', 'kg')} places={3} value={bag} onChange={setBagG} />
                </div>
                <NumberField title={tr('মোট দাম', 'Price of all')} unit={taka()} places={2} value={cost} onChange={setCost} />
                <Pick title={tr('কোথা থেকে দিলেন?', 'Paid from')} choices={purseChoices()} chosen={[account]} onPick={setAccount} />
                <DayField title={tr('কোন দিন', 'Which day')} day={day} onChange={setDay} />
            </Form>
        </Drawer>
    );
}

/** One milking: cow by cow in the order in which they are milked, or only the total (F011). */
export function MilkForm({ session: first, day: firstDay }: { session?: 'am' | 'pm'; day?: string }) {
    const { s, setting, write } = useFarm();
    const close = useOpen();
    const [day, setDay] = useState(firstDay ?? s.today);
    const [session, setSession] = useState<'am' | 'pm'>(first ?? (s.milk?.some((m) => m.on === s.today && m.session === 'am') ? 'pm' : 'am'));
    const [ml, setMl] = useState<Record<string, number | null>>({});
    const [total, setTotal] = useState<number | null>(null);
    const [all, setAll] = useState(false);
    const [mixed, setMixed] = useState<boolean | null>(null);
    const done = s.milk?.find((m) => m.on === day && m.session === session)?.cows ?? {};
    const cows = s.animals!.filter((a) => a.state === 'milking' && done[a.id] === undefined);
    const last = (id: string) => [...(s.milk ?? [])].reverse().find((m) => m.session === session && m.on < day && m.cows[id] !== undefined)?.cows[id] ?? null;
    const isHeld = (id: string) => Core.holds('milk', day, { animal: id }).length > 0;
    const written = cows.filter((c) => ml[c.id] != null);
    const held = written.filter((c) => isHeld(c.id));
    const save = async (sure: boolean): Promise<Question | void> => {
        if (all) return void (await write({ type: 'milk.record', day, data: { session, total_ml: total } }));
        const odd = written.filter((c) => Core.calc<boolean>('unusual', { value: ml[c.id], yesterday: last(c.id), times: setting('unusual_times', 3), least: 3000 }));
        if (odd.length && !sure) {
            return {
                title: tr('এগুলো ঠিক আছে?', 'Are these right?'), yes: tr('হ্যাঁ, ঠিক আছে', 'Yes, they are right'),
                words: odd.map((c) => tr(`${animalName(c)}: ${Units.litre(ml[c.id]!)}, আগের বার ছিল ${Units.litre(last(c.id) ?? 0)}`, `${animalName(c)}: ${Units.litre(ml[c.id]!)}, last time ${Units.litre(last(c.id) ?? 0)}`)).join('; '),
            };
        }
        await write({ type: 'milk.record', day, data: { session, cows: written.map((c) => ({ animal_id: c.id, ml: ml[c.id] })), ...(held.length && mixed ? { mixed_held: true } : {}) } });
    };
    const tooMuch = written.some((c) => ml[c.id]! > 60000);
    return (
        <Drawer dairy about="milk.record" title={tr('দুধ', 'Milk')} icon="farm/milk-can" onClose={() => close(null)}
            under={written.length ? tr(`মোট ${Units.litre(written.reduce((a, c) => a + ml[c.id]!, 0))}`, `${Units.litre(written.reduce((a, c) => a + ml[c.id]!, 0))} in all`) : Say.when(day)}>
            <Form onDone={() => close(null)} save={save} ready={all ? !!total : written.length > 0 && !tooMuch && (held.length === 0 || mixed !== null)}>
                <Pick chosen={[session]} onPick={(v) => { setSession(v); setMl({}); }} choices={[{ value: 'am', words: tr('সকাল', 'Morning'), icon: 'ui/sun' }, { value: 'pm', words: tr('বিকাল', 'Evening'), icon: 'ui/moon-stars' }]} />
                <DayField title={tr('কোন দিনের দুধ', 'Day of the milk')} day={day} onChange={(d) => { setDay(d); setMl({}); }} />
                <Pick chosen={[all]} onPick={setAll} choices={[{ value: false, words: tr('গাভী ধরে', 'Cow by cow') }, { value: true, words: tr('শুধু মোট দুধ', 'Only the total') }]} />
                {all && <NumberField title={tr('মোট দুধ', 'All the milk')} unit={tr('লিটার', 'litres')} places={3} value={total} onChange={setTotal} />}
                {!all && cows.length === 0 && (
                    <p className="lead">{Object.keys(done).length ? tr('এই বেলার সব গাভীর দুধ লেখা হয়েছে', 'All cows are written for this milking') : tr('দুধের গাভী যোগ করা নেই', 'No cow in milk yet')}</p>
                )}
                {!all && cows.map((c) => (
                    <NumberField key={`${day}${session}${c.id}`} title={animalName(c)} unit={tr('লিটার', 'litres')} places={3} value={ml[c.id] ?? null} before={last(c.id)} onChange={(v) => setMl((o) => ({ ...o, [c.id]: v }))}
                        hint={isHeld(c.id) ? <span className="held-tag">{tr('ওষুধের মেয়াদ চলছে: এই দুধ আলাদা রাখুন', 'A medicine is still working: keep this milk apart')}</span> : undefined} />
                ))}
                {tooMuch && <p className="wrong">{tr('এক বেলায় ৬০ লিটারের বেশি লেখা যায় না', 'More than 60 litres at one milking cannot be written')}</p>}
                {held.length > 0 && !all && (
                    <>
                        <Pick<boolean> title={tr(`${held.map(animalName).join(', ')}-এর দুধ কোথায় গেছে?`, `Where did the milk of ${held.map(animalName).join(', ')} go?`)} chosen={mixed === null ? [] : [mixed]} onPick={setMixed}
                            choices={[{ value: false, words: tr('আলাদা রেখেছি', 'I kept it apart') }, { value: true, words: tr('ক্যানে মিশে গেছে', 'It is already in the can') }]} />
                        {mixed && <p className="wrong">{tr('পুরো ক্যানের দুধ সন্দেহের মধ্যে। মালিক ও ডাক্তারের সঙ্গে কথা না বলে এই ক্যান বেচবেন না।', 'All the milk in this can is in doubt. Do not sell it before the owner and the vet have decided.')}</p>}
                    </>
                )}
            </Form>
        </Drawer>
    );
}

/** What can be written, for this person on this farm. */
export function useWriting(): { key: string; words: string; icon: string; form: React.ReactNode }[] {
    const { s, can, birds, cattle, has, desk } = useFarm();
    const list = [
        ...['visit.save', 'lift.save'].map((t) => (desk && Core.formMay(t) ? { key: t, words: Core.formTitle(t).title, icon: Core.formTitle(t).icon, form: <EntryForm type={t} /> } : false)),
        birds && can('batch.open') ? { key: 'place', words: tr('বাচ্চা তোলা', 'New chicks'), icon: 'farm/chick', form: <PlaceForm /> } : false,
        cattle && can('daily') && s.animals?.length ? { key: 'milk', words: tr('দুধ', 'Milk'), icon: 'farm/milk-can', form: <MilkForm /> } : false,
        cattle && s.animals?.length && ['daily', 'look', 'weigh', 'sell'].some(can) ? { key: 'about', words: tr('একটি পশুর কথা', 'About one animal'), icon: 'farm/ear-tag', form: <AboutAnimal /> } : false,
        cattle && can('sell') && s.milk_days?.length ? { key: 'milk-sale', words: tr('দুধ বিক্রি', 'Milk sold'), icon: 'ui/hand-coins', form: <SellMilkForm /> } : false,
        cattle && can('batch.open') ? { key: 'animal', words: tr('নতুন পশু', 'New animal'), icon: 'farm/cow', form: <AnimalForm /> } : false,
        can('expense') ? { key: 'expense', words: tr('খরচ', 'Expense'), icon: 'ui/hand-coins', form: <ExpenseForm /> } : false,
        can('buy') && !desk ? { key: 'feed', words: tr('খাদ্য কেনা', 'Feed bought'), icon: 'farm/feed-sack', form: <BuyFeedForm /> } : false,
        ...['treatment.save', 'sick.save'].map((t) => (Core.formMay(t) && (s.batches?.length || s.animals?.length) ? { key: t, words: t === 'sick.save' ? tr('অসুস্থ মনে হচ্ছে', 'Something looks ill') : tr('ওষুধ দেওয়া', 'Medicine given'), icon: t === 'sick.save' ? 'ui/stethoscope' : 'farm/syringe', form: <EntryForm type={t} /> } : false)),
        Core.formMay('debt.pay') && s.parties?.length ? { key: 'debt', words: tr('বাকির টাকা', 'Money of a debt'), icon: 'ui/coins', form: <EntryForm type="debt.pay" /> } : false,
        can('see.money') && can('expense') ? { key: 'purse', words: tr('জমা, তোলা ও সরানো', 'Put in, take out, move'), icon: 'ui/wallet', form: <PurseForm /> } : false,
        can('daily') && has('tasks') ? { key: 'task', words: tr('নিজের কাজ', 'Own task'), icon: 'ui/calendar-check', form: <TaskForm /> } : false,
    ];
    const eggs = can('daily') ? laying(s.batches).filter((b) => b.figures.left > 0).map((b) => ({ key: `eggs${b.id}`, words: tr(`${unitOf(s, b.unit_id)?.name ?? b.name}: ডিম তোলা`, `${unitOf(s, b.unit_id)?.name ?? b.name}: eggs`), icon: 'farm/egg', form: <CollectForm batch={b} /> })) : [];
    const sheds = can('daily')
        ? (s.batches ?? []).map((b) => ({ key: b.id, words: tr(`${unitOf(s, b.unit_id)?.name ?? b.name}: আজকের হিসাব`, `${unitOf(s, b.unit_id)?.name ?? b.name}: today`), icon: Core.kind(b.kind).icon, form: <DayForm batch={b.id} /> }))
        : [];
    return [...sheds, ...eggs, ...list.filter((x) => typeof x === 'object')];
}

