import { useState, type ReactNode } from 'react';
import { Core, Say, Units, tr } from './core';
import { animalIcon, animalName, call, careOf, feedsOf, malesFor, useFarm, type Animal, type State } from './farm';
import { AnimalForm, MilkForm } from './forms';
import { Ask, Button, cx, DayField, Drawer, Empty, Field, Form, Line, NumberField, Pick, TextField, useOpen, type Question } from './parts';
import { PhotoOf, portraits } from './Photos';
import { go } from './route';
import { Rump, Tape, Udder } from './signs/Cattle';
import { heldUntil, HoldField, partyEntry, partyId, payData, PayFields, payOk, useHoldOk, usePaying, useWith, WithField } from './trade';

const taka = () => tr('টাকা', 'taka');
const optional = () => tr('না দিলেও চলে', 'Optional');
/** 14:05 in Dhaka, whatever the computer is set to. */
const clockNow = () => new Date(Date.now() + 6 * 3600e3).toISOString().slice(11, 16);
const minutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
const clock = (minute: number) => `${String(Math.floor(minute / 60)).padStart(2, '0')}:${String(minute % 60).padStart(2, '0')}`;
const daysFrom = (from: string, to: string) => Core.calc('ageDays', { placedOn: from, on: to });
export const callable = (phone: string) => `tel:${phone.replace(/[০-৯]/g, (d) => String('০১২৩৪৫৬৭৮৯'.indexOf(d))).replace(/[^0-9+]/g, '')}`;

function TimeField({ title, time, onChange }: { title: string; time: string; onChange: (t: string) => void }) {
    return (
        <Field title={title} hint={Say.clock(time)}>
            <input type="time" value={time} required onChange={(e) => e.target.value && onChange(e.target.value)} />
        </Field>
    );
}

/** The number of the vet where it matters. */
export function Vet() {
    const { setting } = useFarm();
    const phone = setting<string | null>('vet_phone', null);
    return phone ? <p className="hint">{tr('ডাক্তারের ফোন: ', 'Phone of the vet: ')}<a href={callable(phone)}>{Say.digits(phone)}</a></p> : null;
}

function Steps({ list, numbered }: { list: string[]; numbered?: boolean }) {
    const Tag = numbered ? 'ol' : 'ul';
    return <Tag className={cx('steps', numbered && 'numbered')}>{list.map((x) => <li key={x}>{x}</li>)}</Tag>;
}

/** She is in heat (F051): the signs, the next time, and when to serve her. */
export function HeatForm({ animal: a }: { animal: Animal }) {
    const { s, write } = useFarm();
    const close = useOpen();
    const [day, setDay] = useState(s.today);
    const [time, setTime] = useState(clockNow);
    const [signs, setSigns] = useState<string[]>([]);
    const rules = Core.rules(a.species), turn = Core.turn(a);
    const best = Core.calc<{ on: string; minute: number }>('serveAt', { seen: day, minute: minutes(time) });
    const waited = a.calved_on ? daysFrom(a.calved_on, day) : null;
    const rests = waited !== null && waited < rules.wait;
    return (
        <Drawer dairy about="cow.heat" title={tr('গরম হয়েছে', 'In heat')} icon={animalIcon(a)} under={animalName(a)} onClose={() => close(null)}>
            <Form onDone={() => close(null)} save={async () => void (await write({ type: 'cow.heat', day, data: { animal_id: a.id, time, signs } }))}>
                <p className="sum">
                    {rests ? <><b>{tr('পরের গরমে বীজ দিন', 'Serve her at the next heat')}</b>{tr(`প্রসবের পর ${Say.days(waited!)}, এখনও বিশ্রামের সময়`, `${Say.days(waited!)} after calving, she still rests`)}</>
                        : <><b>{`${Say.when(best.on)}, ${Say.clock(clock(best.minute))}`}</b>{tr('বীজ দেওয়ার ভালো সময়', 'Good time to serve her')}</>}
                </p>
                {turn.pregnant ? <p className="lead watch">{tr('লেখা আছে সে গাভিন। ডাক্তার দিয়ে আবার পরীক্ষা করান, তার আগে বীজ দেবেন না।', 'She is written as pregnant. Have the vet test her again before any service.')}</p>
                    : turn.served_on && <p className="lead">{tr(`${Say.date(turn.served_on)}-এর বীজ ধরেনি। সেভ করলে "ফিরেছে" লেখা হবে।`, `The service of ${Say.date(turn.served_on)} did not take. Saving writes that she came back.`)}</p>}
                <Pick many title={tr('কী দেখলেন?', 'What did you see?')} choices={Core.cow().signs.map((x) => ({ value: x.id, words: x.words }))} chosen={signs} onPick={(x) => setSigns((o) => (o.includes(x) ? o.filter((y) => y !== x) : [...o, x]))} />
                <div className="pair">
                    <DayField title={tr('কোন দিন', 'Which day')} day={day} onChange={setDay} />
                    <TimeField title={tr('প্রথম কখন দেখলেন', 'First seen at')} time={time} onChange={setTime} />
                </div>
                {rules.cycle !== null && <p className="lead">{tr(`পরের গরমের সম্ভাব্য দিন: ${Say.when(Core.addDays(day, rules.cycle))}`, `Next heat expected: ${Say.when(Core.addDays(day, rules.cycle))}`)}</p>}
                <p className="hint">{tr('সময়টি প্রথম লক্ষণ দেখার ১২ ঘণ্টা পর ধরে। দাঁড়িয়ে থাকাই সবচেয়ে নিশ্চিত লক্ষণ। টেকনিশিয়ান অন্য কথা বললে তাঁর কথা শুনুন। সূত্র: ', 'The time is 12 hours after the first sign. Standing to be mounted is the surest one. Follow your technician when they say otherwise. Source: ')}
                    <Source to="https://wcds.ualberta.ca/wp-content/uploads/sites/57/wcds_archive/Archive/1997/ch12-97.htm">Western Canadian Dairy Seminar, 1997</Source></p>
            </Form>
        </Drawer>
    );
}

export function Source({ to, children }: { to: string; children: ReactNode }) {
    return <a href={to} target="_blank" rel="noreferrer">{children}</a>;
}

/** A service (F052): by straw or by a bull, by whom, what it cost, and a warning when the bull is near kin. */
export function ServeForm({ animal: a }: { animal: Animal }) {
    const { s, can, write } = useFarm();
    const close = useOpen();
    const [id] = useState(() => crypto.randomUUID());
    const [day, setDay] = useState(s.today);
    const [time, setTime] = useState(clockNow);
    const [way, setWay] = useState<'straw' | 'bull'>('straw');
    const [bullId, setBull] = useState<string | null>(null);
    const [sire, setSire] = useState('');
    const [breed, setBreed] = useState('');
    const [straw, setStraw] = useState<string | null>(null);
    const [cost, setCost] = useState<number | null>(null);
    const [pay, setPay] = usePaying();
    const bulls = malesFor(s, a), straws = (s.items ?? []).filter((i) => i.kind === 'semen');
    const bull = way === 'bull' ? bulls.find((b) => b.id === bullId) : undefined;
    const name = bull ? animalName(bull) : sire.trim() || null;
    const kin = Core.kin(a, bull ? null : name, bull?.id ?? null);
    const turn = Core.turn(a), rules = Core.rules(a.species);
    const pays = can('expense');
    const save = async (sure: boolean): Promise<Question | void> => {
        if (kin && !sure) {
            return { title: kin, alarm: true, yes: tr('দেওয়া হয়ে গেছে, লিখে রাখি', 'It is done already, write it'), words: tr('কাছের আত্মীয়ের বাচ্চা দুর্বল ও রোগা হতে পারে। অন্য ষাঁড় বা অন্য বীজ নিন।', 'Calves of close kin may be weak and sick. Take another bull or straw.') };
        }
        const { party_id: technician, ...paid } = payData(pay, cost ?? 0) as Record<string, unknown>;
        await write([...partyEntry(pay.who, 'technician'), {
            type: 'cow.serve', day,
            data: {
                id, animal_id: a.id, time, way, sire: name, breed: bull ? bull.breed : breed.trim() || null, ...(bull ? { sire_id: bull.id } : {}),
                ...(technician ? { technician_id: technician } : {}), ...(way === 'straw' && straw ? { item_id: straw } : {}), ...(cost ? { cost_p: cost, ...(pays ? paid : {}) } : {}),
            },
        }]);
    };
    const male = { goat: tr('পাঁঠা', 'By a buck'), sheep: tr('ভেড়া', 'By a ram') }[a.species] ?? tr('ষাঁড়', 'By a bull');
    return (
        <Drawer dairy about="cow.serve" title={tr('বীজ দেওয়া', 'Service')} icon="farm/semen-straw" under={animalName(a)} onClose={() => close(null)}>
            <Form ready={!turn.pregnant && (way === 'straw' || !!name) && (!cost || !pays || payOk(pay, cost))} onDone={() => close(null)} save={save}>
                {turn.pregnant && <p className="lead watch">{tr('সে গাভিন, বীজ দেওয়া যাবে না। ভুল হলে আগে গর্ভ পরীক্ষার ফল লিখুন।', 'She is pregnant and cannot be served. If that is wrong, write a new pregnancy test first.')}</p>}
                {rules.gestation !== null && !turn.pregnant && <p className="sum"><b>{Say.date(Core.addDays(day, rules.gestation))}</b>{tr('গর্ভ ধরলে সম্ভাব্য প্রসব', 'If she takes, she calves about then')}</p>}
                <Pick chosen={[way]} onPick={setWay} choices={[{ value: 'straw', words: tr('কৃত্রিম বীজ', 'By straw'), icon: 'farm/semen-straw' }, { value: 'bull', words: male, icon: a.species === 'cow' ? 'farm/bull' : `farm/${a.species}` }]} />
                {way === 'bull' && bulls.length > 0 && (
                    <Pick<string | null> title={tr('খামারের কোনটি?', 'Which one of the farm?')} chosen={[bullId]} onPick={setBull} choices={[...bulls.map((b) => ({ value: b.id as string | null, words: animalName(b), icon: animalIcon(b) })), { value: null, words: tr('বাইরের', 'From outside') }]} />
                )}
                {!bull && (
                    <div className="pair">
                        <TextField title={way === 'straw' ? tr('ষাঁড়ের নাম বা স্ট্র নম্বর', 'Bull or number of the straw') : tr('বাইরের ষাঁড়ের নাম', 'Name of the bull')} hint={way === 'straw' ? tr('স্ট্রর গায়ে লেখা থাকে', 'It is written on the straw') : undefined} value={sire} onChange={setSire} maxLength={80} />
                        <TextField title={tr('জাত', 'Breed')} placeholder={optional()} value={breed} onChange={setBreed} maxLength={60} />
                    </div>
                )}
                {kin && <p className="wrong">{kin}. {tr('কাছের আত্মীয়। অন্যটি নিন।', 'Close kin. Take another one.')}</p>}
                {way === 'straw' && straws.length > 0 && (
                    <Pick<string | null> title={tr('মজুদ থেকে নিলেন?', 'Taken from your store?')} chosen={[straw]} onPick={setStraw} choices={[{ value: null, words: tr('না', 'No') }, ...straws.map((i) => ({ value: i.id as string | null, words: `${i.name} (${Say.number(i.in_store)})` }))]} />
                )}
                <div className="pair">
                    <DayField title={tr('কোন দিন', 'Which day')} day={day} onChange={setDay} />
                    <TimeField title={tr('কয়টায়', 'At')} time={time} onChange={setTime} />
                </div>
                <NumberField title={tr('খরচ', 'Cost')} unit={taka()} places={2} value={cost} onChange={setCost} hint={pays ? optional() : tr('মালিক মেনে নিলে হিসাবে যাবে', 'Goes into the books when the owner accepts it')} />
                {cost && pays ? <PayFields pay={pay} onChange={setPay} amount={cost} kind="technician" /> : <WithField kind="technician" chosen={pay.who} onChange={(who) => setPay({ ...pay, who })} />}
            </Form>
        </Drawer>
    );
}

/** The test after a service (F053). */
export function CheckForm({ animal: a }: { animal: Animal }) {
    const { s, write } = useFarm();
    const close = useOpen();
    const [day, setDay] = useState(s.today);
    const [result, setResult] = useState<string | null>(null);
    const [by, setBy] = useState('');
    const turn = Core.turn(a);
    if (!turn.service_id || !turn.served_on) return <Drawer dairy about="cow.check" title={tr('গর্ভ পরীক্ষা', 'Pregnancy test')} icon="ui/stethoscope" under={animalName(a)} onClose={() => close(null)}><Empty icon="farm/semen-straw" title={tr('আগে বীজ দেওয়ার কথা লিখুন', 'Write the service first')} /></Drawer>;
    return (
        <Drawer dairy about="cow.check" title={tr('গর্ভ পরীক্ষা', 'Pregnancy test')} icon="ui/stethoscope" onClose={() => close(null)}
            under={tr(`${animalName(a)}, বীজের পর ${Say.days(daysFrom(turn.served_on, day))}`, `${animalName(a)}, ${Say.days(daysFrom(turn.served_on, day))} after the service`)}>
            <Form ready={result !== null} onDone={() => close(null)} save={async () => void (await write({ type: 'cow.check', day, data: { service_id: turn.service_id, result, ...(by.trim() ? { by: by.trim() } : {}) } }))}>
                <Pick title={tr('ফল কী?', 'The result')} chosen={result ? [result] : []} onPick={setResult}
                    choices={[{ value: 'pregnant', words: tr('গাভিন', 'Pregnant'), icon: 'farm/calf' }, { value: 'empty', words: tr('গাভিন নয়', 'Not pregnant'), icon: 'farm/cow' }, { value: 'unknown', words: tr('বোঝা যায়নি', 'Not clear'), icon: 'ui/question' }]} />
                {result === 'pregnant' && turn.calving_on && <p className="sum"><b>{Say.date(turn.calving_on)}</b>{tr('সম্ভাব্য প্রসব', 'Calving expected')}</p>}
                <div className="pair">
                    <TextField title={tr('কে পরীক্ষা করলেন', 'Tested by')} placeholder={optional()} value={by} onChange={setBy} maxLength={80} />
                    <DayField title={tr('কোন দিন', 'Which day')} day={day} first={turn.served_on} onChange={setDay} />
                </div>
                <p className="hint">{tr('হাত দিয়ে পরীক্ষা সাধারণত ৩৫ দিনের পর, আলট্রাসাউন্ডে ৩০ দিনের পর। পরীক্ষা অভিজ্ঞ কাউকে দিয়ে করান। সূত্র: ', 'By hand usually from 35 days on, by ultrasound from 30. Let a skilled person do it. Source: ')}
                    <Source to="https://livestock.extension.wisc.edu/articles/determining-cattle-pregnancy-status/">University of Wisconsin Extension</Source></p>
            </Form>
        </Drawer>
    );
}

export function LostCalf({ animal: a }: { animal: Animal }) {
    const { write } = useFarm();
    const close = useOpen();
    return (
        <Ask alarm title={tr('গর্ভপাত লিখবেন?', 'Write that she lost the calf?')} yes={tr('হ্যাঁ, লিখুন', 'Yes, write it')} onClose={() => close(null)} onYes={async () => void (await write({ type: 'cow.lost', data: { service_id: Core.turn(a).service_id } }))}
            words={tr('গর্ভপাত ছোঁয়াচে রোগেও হয়। বাচ্চা ও ফুল খালি হাতে ধরবেন না, গাভীকে আলাদা রাখুন, আর ডাক্তারকে জানান। মানুষেরও এই রোগ হতে পারে।', 'It may come from a disease that spreads, also to people. Do not touch the calf or afterbirth with bare hands, keep her apart, and tell the vet.')} />
    );
}

export function PlacentaAsk({ calving }: { calving: string }) {
    const { write } = useFarm();
    const close = useOpen();
    return (
        <Ask title={tr('ফুল পড়েছে?', 'Is the afterbirth out?')} yes={tr('হ্যাঁ, পুরোটা পড়েছে', 'Yes, all of it')} onClose={() => close(null)} onYes={async () => void (await write({ type: 'cow.placenta', data: { calving_id: calving } }))}
            words={tr('পুরোটা বেরিয়েছে কি না দেখে নিন। ২৪ ঘণ্টায় না পড়লে ডাক্তার ডাকুন, টানবেন না।', 'See that all of it is out. If it is not after 24 hours, call the vet and do not pull.')} />
    );
}

type Young = { id: string; sex: string; alive: boolean; name: string; tag: string; weight_g: number | null };
const young = (): Young => ({ id: crypto.randomUUID(), sex: 'f', alive: true, name: '', tag: '', weight_g: null });

/** Before and at the calving (F054, F059): what to have ready, how it went, and the young ones. */
export function CalveForm({ animal: a }: { animal: Animal }) {
    const { s, write } = useFarm();
    const close = useOpen();
    const [id] = useState(() => crypto.randomUUID());
    const [born, setBorn] = useState(false);
    const [day, setDay] = useState(s.today);
    const [time, setTime] = useState(clockNow);
    const [ease, setEase] = useState('easy');
    const [placenta, setPlacenta] = useState('waiting');
    const [list, setList] = useState<Young[]>(() => [young()]);
    const turn = Core.turn(a), left = turn.days_left;
    const put = (i: number, v: Partial<Young>) => setList((o) => o.map((y, n) => (n === i ? { ...y, ...v } : y)));
    const when = left === null ? null : left > 0 ? tr(`আর ${Say.days(left)}`, `${Say.days(left)} left`) : left === 0 ? tr('আজ', 'Today') : tr(`${Say.days(-left)} পার হয়েছে`, `${Say.days(-left)} over`);
    if (!born) {
        return (
            <Drawer dairy about="cow.calve" title={tr('প্রসবের প্রস্তুতি', 'Ready for calving')} icon="farm/calf" under={animalName(a)} onClose={() => close(null)}>
                <div className="form">
                    <div className="form-fields">
                        {when && <p className="sum"><b>{when}</b>{tr(`সম্ভাব্য দিন ${Say.date(turn.calving_on!)}`, `Expected on ${Say.date(turn.calving_on!)}`)}</p>}
                        <Vet />
                        <h3>{tr('হাতের কাছে রাখুন', 'Have at hand')}</h3>
                        <Steps list={Core.cow().prepare} />
                        <p className="hint">{tr('অনেকক্ষণ চেষ্টার পরও বাচ্চা না এলে, বা পা ও মাথা উল্টো দেখলে টানবেন না, ডাক্তার ডাকুন।', 'If the calf does not come after long straining, or legs and head look wrong, do not pull. Call the vet.')}</p>
                    </div>
                    <div className="form-foot"><Button kind="main" className="big" icon="farm/calf" onClick={() => setBorn(true)}>{tr('বাচ্চা হয়েছে, লিখুন', 'It is born, write it')}</Button></div>
                </div>
            </Drawer>
        );
    }
    return (
        <Drawer dairy about="cow.calve" title={tr('প্রসব', 'Calving')} icon="farm/calf" under={animalName(a)} onClose={() => close(null)}>
            <Form onDone={() => close(null)} save={async () => void (await write({
                type: 'cow.calve', day,
                data: { id, animal_id: a.id, time, ease, placenta, young: list.map((y) => ({ id: y.id, sex: y.sex, alive: y.alive, ...(y.alive && y.name.trim() ? { name: y.name.trim() } : {}), ...(y.alive && y.tag.trim() ? { tag: y.tag.trim() } : {}), ...(y.alive && y.weight_g ? { weight_g: y.weight_g } : {}) })) },
            }))}>
                {list.map((y, i) => (
                    <div key={y.id} className="young">
                        {list.length > 1 && <div className="young-head"><h3>{tr(`${Say.number(i + 1)} নম্বর বাচ্চা`, `Young number ${i + 1}`)}</h3>{i > 0 && <Button kind="bare" icon="ui/x" aria-label={tr('বাদ দিন', 'Take away')} onClick={() => setList((o) => o.filter((_, n) => n !== i))} />}</div>}
                        <div className="pair">
                            <Pick chosen={[y.sex]} onPick={(sex) => put(i, { sex })} choices={[{ value: 'f', words: tr('মাদি', 'Female') }, { value: 'm', words: tr('মর্দা', 'Male') }]} />
                            <Pick chosen={[y.alive]} onPick={(alive) => put(i, { alive })} choices={[{ value: true, words: tr('জীবিত', 'Alive') }, { value: false, words: tr('মৃত', 'Dead') }]} />
                        </div>
                        {y.alive && (
                            <div className="pair">
                                <TextField title={tr('নাম', 'Name')} placeholder={tr('পরেও দেওয়া যাবে', 'Can come later')} value={y.name} onChange={(name) => put(i, { name })} maxLength={60} />
                                <TextField title={tr('কানের ট্যাগ', 'Ear tag')} placeholder={tr('পরেও দেওয়া যাবে', 'Can come later')} value={y.tag} onChange={(tag) => put(i, { tag })} maxLength={40} />
                                <NumberField title={tr('ওজন', 'Weight')} unit={tr('কেজি', 'kg')} places={3} value={y.weight_g} onChange={(weight_g) => put(i, { weight_g })} hint={optional()} />
                            </div>
                        )}
                    </div>
                ))}
                {list.length < 6 && <Button icon="ui/plus" onClick={() => setList((o) => [...o, young()])}>{tr('আরও একটি বাচ্চা', 'One more')}</Button>}
                <Pick title={tr('প্রসব কেমন হলো?', 'How did it go?')} choices={Core.cow().eases.map((e) => ({ value: e.id, words: e.words }))} chosen={[ease]} onPick={setEase} />
                <Pick title={tr('ফুল পড়েছে?', 'Is the afterbirth out?')} chosen={[placenta]} onPick={setPlacenta} choices={[{ value: 'out', words: tr('পড়েছে', 'Yes') }, { value: 'waiting', words: tr('এখনও না', 'Not yet') }]} />
                {placenta === 'waiting' && <p className="hint">{tr('পড়লে এসে লিখবেন, আজকের কাজে মনে করানো হবে। ২৪ ঘণ্টায় না পড়লে ডাক্তার ডাকুন, টানবেন না। সূত্র: ', "Write it when it is out; today's work reminds you. Call the vet when it is not out after 24 hours, and never pull it. Source: ")}<Source to="https://beef-cattle.extension.org/?p=210">extension.org</Source></p>}
                <div className="pair">
                    <DayField title={tr('কোন দিন', 'Which day')} day={day} onChange={setDay} />
                    <TimeField title={tr('কয়টায়', 'At')} time={time} onChange={setTime} />
                </div>
                <Vet />
            </Form>
        </Drawer>
    );
}

/** Drying off (F055), step by step. */
export function DryForm({ animal: a }: { animal: Animal }) {
    const { s, write } = useFarm();
    const close = useOpen();
    const [day, setDay] = useState(s.today);
    const ml = Core.mlPerDay(a.id), left = Core.turn(a).days_left;
    return (
        <Drawer dairy about="cow.dry" title={tr('দুধ শুকানো', 'Drying off')} icon="farm/milk-can" onClose={() => close(null)} under={[animalName(a), left !== null && tr(`প্রসবের বাকি ${Say.days(Math.max(0, left))}`, `${Say.days(Math.max(0, left))} to calving`)].filter(Boolean).join(', ')}>
            <Form go={tr('শেষ দোহানো হয়ে গেছে', 'The last milking is done')} onDone={() => close(null)} save={async () => void (await write({ type: 'cow.dry', day, data: { animal_id: a.id } }))}>
                {ml !== null && <p className="lead">{tr(`এখন দিনে দুধ ${Units.litre(ml)}`, `She gives ${Units.litre(ml)} a day now`)}</p>}
                <h3>{tr('যেভাবে করবেন', 'How to do it')}</h3>
                <Steps numbered list={Core.cow().drying} />
                <DayField title={tr('শেষ কোন দিন দোহালেন', 'Day of the last milking')} day={day} onChange={setDay} />
                <Vet />
            </Form>
        </Drawer>
    );
}

/** A calf (F058): first milk, navel, and the end of the milk. */
export function CalfForm({ animal: a }: { animal: Animal }) {
    const { s, setting, write } = useFarm();
    const close = useOpen();
    const care = careOf(a), wean = setting<number | null>('wean_days', null);
    const [first, setFirst] = useState<number | null>(care.colostrum_min ?? null);
    const [navel, setNavel] = useState(false);
    const [weaned, setWeaned] = useState(false);
    const calf = a.state === 'calf', changed = first !== null && first !== care.colostrum_min;
    const save = async (sure: boolean): Promise<Question | void> => {
        if (weaned && !sure) return { title: tr('দুধ ছাড়ানো হয়েছে?', 'Is it weaned?'), yes: tr('হ্যাঁ, সেভ করুন', 'Yes, save'), words: a.sex === 'f' ? tr('এরপর সে বকনার দলে যাবে।', 'It joins the heifers from now on.') : tr('এরপর সে ষাঁড়ের দলে যাবে।', 'It joins the bulls from now on.') };
        await write([
            ...(changed ? [{ type: 'calf.care', data: { animal_id: a.id, colostrum_min: first } }] : []),
            ...(navel ? [{ type: 'calf.care', data: { animal_id: a.id, navel: true } }] : []),
            ...(weaned ? [{ type: 'calf.wean', data: { animal_id: a.id } }] : []),
        ]);
    };
    return (
        <Drawer dairy about="calf.care" title={tr('বাছুরের যত্ন', 'Care of the calf')} icon="farm/calf" onClose={() => close(null)} under={[animalName(a), a.born_on && tr(`বয়স ${Say.days(daysFrom(a.born_on, s.today))}`, `${Say.days(daysFrom(a.born_on, s.today))} old`)].filter(Boolean).join(', ')}>
            <Form ready={calf && (changed || navel || weaned) && (first ?? 0) <= 2880} onDone={() => close(null)} save={save}>
                <NumberField title={tr('জন্মের কত মিনিট পর শালদুধ খেল?', 'Minutes from the birth to the first milk')} unit={tr('মিনিট', 'minutes')} value={first} onChange={setFirst} hint={first ? Core.hours(first) : tr('এক ঘণ্টা মানে ৬০', 'One hour is 60')} />
                {care.navel_on ? <p className="lead">{tr(`নাভির যত্ন হয়েছে: ${Say.when(care.navel_on)}`, `Navel cared for: ${Say.when(care.navel_on)}`)}</p>
                    : <Pick many title={tr('নাভি, ডাক্তারের বলা জীবাণুনাশক দিয়ে', 'Navel, with the disinfectant your vet advised')} chosen={[navel]} onPick={() => setNavel(!navel)} choices={[{ value: true, words: tr('যত্ন দেওয়া হয়েছে', 'It is done'), icon: 'ui/first-aid-kit' }]} />}
                <Pick many title={tr('দুধ ছাড়ানো', 'Weaning')} chosen={[weaned]} onPick={() => setWeaned(!weaned)} choices={[{ value: true, words: tr('দুধ ছাড়ানো হয়েছে', 'It is weaned'), icon: 'farm/hay' }]} />
                <p className="hint">{wean === null ? tr('দুধ ছাড়ানোর বয়স সেটিংসে গোয়ালের নিয়মে লিখলে মনে করানো হবে।', 'Write the age for weaning in the rules of the herd to be reminded.') : tr(`খামারের নিয়মে ${Say.days(wean)} বয়সে দুধ ছাড়ানো হয়।`, `Your farm weans at ${Say.days(wean)}.`)} {tr('শালদুধ যত তাড়াতাড়ি পারেন খাওয়ান, আর নিয়মটি ডাক্তারের সঙ্গে মিলিয়ে নিন।', 'Give the first milk as soon as you can, and settle the rule with your vet.')}</p>
                <Vet />
            </Form>
        </Drawer>
    );
}

/** On a scale, or by tape and formula, which is said to be a guess (F061). */
export function WeighAnimalForm({ animal: a }: { animal: Animal }) {
    const { s, write, choices, choose } = useFarm();
    const close = useOpen();
    const [day, setDay] = useState(s.today);
    const [way, setWay] = useState<'tape' | 'scale'>(choices.weighBy ?? 'tape');
    const [inch, setInch] = useState(choices.inch ?? true);
    const [scale, setScale] = useState<number | null>(null);
    const [girth, setGirth] = useState<number | null>(null);
    const [length, setLength] = useState<number | null>(null);
    const cm = (v: number | null) => (v === null ? null : inch ? Core.ratio([v, 254], [1000]) : Core.ratio([v], [10]));
    const [g1, l1] = [cm(girth), cm(length)];
    const fits = (v: number | null) => v !== null && v >= 20 && v <= 350;
    const g = way === 'scale' ? scale : fits(g1) && fits(l1) ? Core.calc('tapeWeight', { girthCm: g1, lengthCm: l1 }) : null;
    const before = Core.growth(a);
    const gain = g !== null && before.last_g !== null && before.last_on! < day ? Core.calc<number | null>('dailyGain', { fromG: before.last_g, toG: g, days: daysFrom(before.last_on!, day) }) : null;
    const unit = inch ? tr('ইঞ্চি', 'inches') : tr('সেমি', 'cm');
    return (
        <Drawer dairy about="animal.weigh" title={tr('ওজন', 'Weight')} icon="farm/weigh" under={animalName(a)} onClose={() => close(null)}>
            <Form ready={g !== null && g >= 200 && g <= 2000000} onDone={() => close(null)} save={async () => {
                await write({ type: 'animal.weigh', day, data: { animal_id: a.id, ...(way === 'tape' ? { girth_cm: g1, length_cm: l1 } : { weight_g: g }) } });
                choose({ weighBy: way, inch });
            }}>
                <Pick chosen={[way]} onPick={setWay} choices={[{ value: 'tape', words: tr('ফিতা দিয়ে', 'By tape'), icon: 'farm/cow' }, { value: 'scale', words: tr('দাঁড়িপাল্লায়', 'On a scale'), icon: 'farm/weigh' }]} />
                {way === 'tape' ? (
                    <>
                        <Tape goat={['goat', 'sheep'].includes(a.species)} />
                        <Pick chosen={[inch]} onPick={(i) => { setInch(i); setGirth(null); setLength(null); }} choices={[{ value: true, words: tr('ইঞ্চি', 'Inches') }, { value: false, words: tr('সেন্টিমিটার', 'Centimetres') }]} />
                        <div className="pair">
                            <NumberField title={tr('ক: বুকের বেড়', 'A: around the chest')} hint={tr('সামনের পায়ের ঠিক পেছনে', 'Just behind the front legs')} unit={unit} places={1} value={girth} onChange={setGirth} />
                            <NumberField title={tr('খ: শরীরের দৈর্ঘ্য', 'B: length of the body')} hint={tr('কাঁধের মাথা থেকে পাছার হাড়', 'Point of the shoulder to the pin bone')} unit={unit} places={1} value={length} onChange={setLength} />
                        </div>
                    </>
                ) : <NumberField title={tr('ওজন', 'Weight')} unit={tr('কেজি', 'kg')} places={3} value={scale} onChange={setScale} />}
                {g !== null && <p className="sum"><b>{way === 'tape' ? '≈ ' : ''}{Units.kg(g)}</b>{way === 'tape' && tr('ফিতায় মাপা, আনুমানিক। ', 'By tape, a guess. ')}{gain !== null && tr(`দিনে বেড়েছে ${Say.number(gain)} গ্রাম`, `Gained ${Say.number(gain)} g a day`)}</p>}
                {before.last_g !== null && <p className="lead">{tr(`আগের ওজন ${Units.kg(before.last_g)}, ${Say.when(before.last_on!)}`, `Last weight ${Units.kg(before.last_g)}, ${Say.when(before.last_on!)}`)}</p>}
                <DayField title={tr('কোন দিন', 'Which day')} day={day} onChange={setDay} />
                {way === 'tape' && <p className="hint">{tr('সূত্র: বেড় × বেড় × দৈর্ঘ্য ÷ ৩০০ (ইঞ্চিতে, ফল পাউন্ডে), তারপর কেজিতে। এটি আনুমানিক, দাঁড়িপাল্লা নয়। উৎস: ', 'Formula: chest × chest × length ÷ 300 (inches give pounds), then into kg. A guess, not a scale. Source: ')}<Source to="https://extension.wsu.edu/ferry/heart-girth-and-weight/">Washington State University Extension</Source></p>}
            </Form>
        </Drawer>
    );
}

/** Body condition from 1 to 5, beside the picture that looks like her (F045). */
export function ScoreForm({ animal: a }: { animal: Animal }) {
    const { write } = useFarm();
    const close = useOpen();
    const last = (a.events ?? []).filter((e) => e.kind === 'score').at(-1)?.x100 as number | undefined;
    const [x100, setX] = useState(last ?? 300);
    const scores = Core.cow().scores;
    return (
        <Drawer dairy title={tr('শরীরের অবস্থা', 'Body condition')} icon={animalIcon(a)} under={animalName(a)} onClose={() => close(null)}>
            <Form onDone={() => close(null)} save={async () => void (await write({ type: 'animal.score', data: { animal_id: a.id, score_x100: x100 } }))}>
                <p className="lead">{tr('পেছন থেকে গাভীকে দেখুন, যে ছবিটি মেলে সেটি চাপুন।', 'Look at her from behind and press the picture that fits.')}</p>
                <div className="score-now"><Rump x100={x100} /><p><b>{Say.fixed(x100, 2)}</b>{scores[Core.ratio([x100], [100]) - 1]}</p></div>
                <div className="scores" role="group" aria-label={tr('১ থেকে ৫', 'From 1 to 5')}>
                    {scores.map((words, i) => <button key={words} type="button" className={cx(x100 === (i + 1) * 100 && 'on')} aria-pressed={x100 === (i + 1) * 100} aria-label={`${i + 1}. ${words}`} onClick={() => setX((i + 1) * 100)}><Rump x100={(i + 1) * 100} />{Say.number(i + 1)}</button>)}
                </div>
                <div className="buttons">
                    <Button disabled={x100 <= 100} onClick={() => setX(x100 - 25)}>{tr('একটু রোগা', 'A little leaner')}</Button>
                    <Button disabled={x100 >= 500} onClick={() => setX(x100 + 25)}>{tr('একটু মোটা', 'A little fatter')}</Button>
                </div>
                <p className="hint">{tr('ছবিগুলো বোঝার জন্য আঁকা। প্রসবের সময় ৩ থেকে ৩.৫ আর ভরা দুধে ২.৫ থেকে ৩ সাধারণত ভালো ধরা হয়। এটি বিদেশি দুধের জাতের হিসাব, দেশি গরুর জন্য ডাক্তারের সঙ্গে মিলিয়ে নিন। সূত্র: ', 'The pictures are drawn as a help. 3 to 3.5 at calving and 2.5 to 3 in full milk are usually seen as good. That is for foreign dairy breeds; settle it with your vet for local cattle. Source: ')}
                    <Source to="https://dairy.extension.wisc.edu/articles/body-condition-score-in-dairy-cattle">University of Wisconsin Extension</Source>, <Source to="https://extension.psu.edu/learn-to-score-body-condition">Penn State Extension</Source></p>
            </Form>
        </Drawer>
    );
}

/** Each quarter by itself (F046), with the paddle test that is done beside the cow. */
export function UdderForm({ animal: a }: { animal: Animal }) {
    const { s, write } = useFarm();
    const close = useOpen();
    const [day, setDay] = useState(s.today);
    const [marks, setMarks] = useState<Record<string, number | null>>({});
    const { quarters, marks: all } = Core.cow();
    const bad = Object.values(marks).some((m) => (m ?? 0) >= 2);
    return (
        <Drawer dairy about="cow.udder" title={tr('ওলান পরীক্ষা', 'Udder test')} icon="farm/drinker" under={animalName(a)} onClose={() => close(null)}>
            <Form ready={quarters.every((q) => q.id in marks)} onDone={() => close(null)} save={async () => void (await write({ type: 'cow.udder', day, data: { animal_id: a.id, quarters: marks } }))}>
                <Button icon="ui/check-circle" onClick={() => setMarks(Object.fromEntries(quarters.map((q) => [q.id, marks[q.id] ?? (q.id in marks ? null : 0)])))}>{tr('বাকি সব ভালো', 'All the others are clean')}</Button>
                <Udder marks={marks} one={(q, name) => (
                    <select aria-label={name} value={q in marks ? String(marks[q]) : ''} onChange={(e) => setMarks((o) => ({ ...o, [q]: e.target.value === 'null' ? null : Number(e.target.value) }))}>
                        <option value="" disabled>{tr('বেছে নিন', 'Choose')}</option>
                        {all.map((m) => <option key={String(m.mark)} value={String(m.mark)}>{m.words}</option>)}
                    </select>
                )} />
                {bad && <p className="wrong">{tr('প্রদাহের লক্ষণ। এই গাভীকে শেষে দোহান, হাত ধুয়ে নিন, ডাক্তার দেখান।', 'Signs of inflammation. Milk her last, wash your hands, and see the vet.')}</p>}
                {bad && <Vet />}
                <dl className="marks">{all.map((m) => <div key={String(m.mark)}><dt>{m.words}</dt><dd>{m.means}</dd></div>)}</dl>
                <DayField title={tr('কোন দিন', 'Which day')} day={day} onChange={setDay} />
                <p className="hint">{tr('দোহানোর আগে, প্রথম কয়েক ফোঁটা ফেলে, প্রতি বাঁটের একটু দুধে সমান CMT তরল মিশিয়ে ঘোরান। প্রসবের প্রথম ৩ দিন ও দুধ শুকানোর সময় ফল ভুল হতে পারে। সূত্র: ', 'Before milking, throw the first drops away, mix a little milk of each quarter with the same amount of CMT liquid and swirl. It misleads in the first 3 days after calving and at drying off. Source: ')}<Source to="https://extension.missouri.edu/publications/g3653">University of Missouri Extension</Source></p>
            </Form>
        </Drawer>
    );
}

/** The animal leaves (F048): sold, with its hold in the way when there is one; dead or stolen, with the reason. */
export function LeaveForm({ animal: a, way: first }: { animal: Animal; way?: string }) {
    const { s, can, write } = useFarm();
    const close = useOpen();
    const holdOk = useHoldOk();
    const [way, setWay] = useState(first ?? (can('sell') ? 'sold' : 'dead'));
    const [day, setDay] = useState(s.today);
    const [price, setPrice] = useState<number | null>(null);
    const [weight, setWeight] = useState<number | null>(null);
    const [why, setWhy] = useState('');
    const [pass, setPass] = useState('');
    const [pay, setPay] = usePaying();
    const sold = way === 'sold', until = sold ? heldUntil('meat', day, { animal: a.id }) : null;
    const save = async (sure: boolean): Promise<Question | void> => {
        if (!sure) return { title: tr(`${animalName(a)}-এর হিসাব এখানেই শেষ হবে`, `The book of ${animalName(a)} ends here`), yes: tr('হ্যাঁ, সেভ করুন', 'Yes, save'), words: tr('আগের সব লেখা থাকবে, নতুন কিছু আর লেখা যাবে না।', 'All that was written stays; nothing new can be added.') };
        await write(sold
            ? [...partyEntry(pay.who, 'buyer'), { type: 'animal.sell', day, data: { animal_id: a.id, price_p: price, ...payData(pay, price ?? 0), ...(weight ? { weight_g: weight } : {}), ...(why.trim() ? { reason: why.trim() } : {}), ...(until ? { override_reason: pass.trim() } : {}) } }]
            : { type: 'animal.gone', day, data: { animal_id: a.id, way, reason: why.trim() } });
    };
    return (
        <Drawer dairy about="animal.sell" title={tr('বিক্রি, মৃত্যু বা চুরি', 'Sold, dead or stolen')} icon={animalIcon(a)} under={animalName(a)} onClose={() => close(null)}>
            <Form ready={sold ? price !== null && payOk(pay, price) && holdOk(until, pass) : why.trim() !== ''} onDone={() => { close(null); if (location.pathname.includes(a.id)) go('/animals'); }} save={save}>
                <Pick chosen={[way]} onPick={setWay} choices={[...(can('sell') ? [{ value: 'sold', words: tr('বিক্রি', 'Sold'), icon: 'ui/handshake' }] : []), { value: 'dead', words: tr('মারা গেছে', 'Dead'), icon: 'ui/skull' }, { value: 'stolen', words: tr('চুরি', 'Stolen'), icon: 'ui/warning' }]} />
                {sold && (
                    <>
                        <HoldField until={until} reason={pass} onChange={setPass} />
                        <div className="pair">
                            <NumberField title={tr('দাম', 'Price')} unit={taka()} places={2} value={price} onChange={setPrice} />
                            <NumberField title={tr('ওজন', 'Weight')} unit={tr('কেজি', 'kg')} places={3} value={weight} onChange={setWeight} hint={optional()} />
                        </div>
                        {!!price && <PayFields pay={pay} onChange={setPay} amount={price} kind="buyer" />}
                    </>
                )}
                <TextField title={sold ? tr('কেন বেচলেন', 'Why it was sold') : tr('কারণ বা কী হয়েছিল', 'The reason, or what happened')} placeholder={sold ? optional() : undefined} value={why} onChange={setWhy} maxLength={200} />
                <DayField title={tr('কোন দিন', 'Which day')} day={day} onChange={setDay} />
                {way === 'dead' && <p className="hint">{tr('ছবি রাখতে চাইলে সেভ করার আগে পশুর পাতায় যোগ করুন। হঠাৎ মৃত্যু হলে ছোঁয়ার আগে ডাক্তার ডাকুন।', 'Add photos on the page of the animal before you save. After a sudden death, call the vet before touching it.')}</p>}
            </Form>
        </Drawer>
    );
}

// ---- several animals at once

/** Puts animals into a group by hand, or lets the farm sort them again by milk, pregnancy and age (F047). */
export function GroupForm({ animals, onDone }: { animals: string[]; onDone?: () => void }) {
    const { s, write } = useFarm();
    const close = useOpen();
    const [group, setGroup] = useState<string | null | undefined>(undefined);
    const names = (s.animals ?? []).filter((a) => animals.includes(a.id)).map(animalName);
    return (
        <Drawer dairy title={tr('কোন দলে?', 'Into which group?')} icon="ui/users-three" under={names.slice(0, 6).join(', ') + (names.length > 6 ? tr(` ও আরও ${Say.number(names.length - 6)}টি`, ` and ${names.length - 6} more`) : '')} onClose={() => close(null)}>
            <Form ready={group !== undefined} onDone={() => { close(null); onDone?.(); }} save={async () => void (await write({ type: 'animal.group', data: { animals, group } }))}>
                <Pick<string | null> chosen={group === undefined ? [] : [group]} onPick={setGroup} choices={[...Core.groupNames().map((g) => ({ value: g.id as string | null, words: g.words, icon: g.icon })), { value: null, words: tr('নিজে থেকে ভাগ হোক', 'Sorted automatically'), icon: 'ui/arrows-clockwise' }]} />
                <p className="hint">{tr('নিজে থেকে ভাগ হলে দুধ, গর্ভ ও বয়স দেখে দল বদলায়।', 'Sorted automatically, the group follows milk, pregnancy and age.')}</p>
            </Form>
        </Drawer>
    );
}

/** Feed for a group at once; every animal carries an equal part of the cost (F047). */
export function GroupFeedForm({ group, name, animals }: { group: string; name: string; animals: string[] }) {
    const { s, write, choices, choose } = useFarm();
    const close = useOpen();
    const feeds = feedsOf(s), known = choices.groupFeed ?? {};
    const [day, setDay] = useState(s.today);
    const [g, setG] = useState<Record<string, number | null>>({});
    const last = Object.fromEntries(feeds.map((f) => [f.id, known[`${group}:${f.id}`] ?? null]));
    const feed = feeds.filter((f) => g[f.id]).map((f) => ({ item_id: f.id, g: g[f.id]! }));
    return (
        <Drawer dairy title={tr('দলের খাদ্য', 'Feed of the group')} icon="farm/feed-sack" under={tr(`${name}, ${Say.number(animals.length)}টি`, `${name}, ${animals.length}`)} onClose={() => close(null)}>
            <Form ready={feed.length > 0} onDone={() => close(null)} save={async () => {
                await write({ type: 'herd.feed', day, data: { animals, ...(Core.groupNames().some((x) => x.id === group) ? { group } : {}), feed } });
                choose({ groupFeed: { ...known, ...Object.fromEntries(feed.map((f) => [`${group}:${f.item_id}`, f.g])) } });
            }}>
                {!feeds.length && <p className="lead">{tr('আগে খাদ্য কেনা লিখুন, তারপর এখানে দেওয়া যাবে।', 'Write feed that you bought first.')}</p>}
                {Object.values(last).some((v) => v !== null) && <Button icon="ui/clock-counter-clockwise" onClick={() => setG(last)}>{tr('আগের বারের মতোই', 'The same as last time')}</Button>}
                {feeds.map((f) => <NumberField key={f.id} title={f.name} unit={tr('কেজি', 'kg')} places={3} value={g[f.id] ?? null} before={last[f.id]} onChange={(v) => setG((o) => ({ ...o, [f.id]: v }))} />)}
                <DayField title={tr('কোন দিন', 'Which day')} day={day} onChange={setDay} />
                <p className="hint">{tr('মোট খাদ্য লিখুন। খরচ সবার মধ্যে সমান ভাগ হবে।', 'Write the sum. The cost is split equally among them.')}</p>
            </Form>
        </Drawer>
    );
}

/** Animals fattened together for a day and a weight (F060, F062). */
export function LotForm({ lot }: { lot?: { lot: string; target_on: string | null; target_g: number | null; animals: { id: string }[] } }) {
    const { s, write } = useFarm();
    const close = useOpen();
    const before = (lot?.animals ?? []).map((a) => a.id);
    const [name, setName] = useState(lot?.lot ?? '');
    const [on, setOn] = useState(lot?.target_on ?? '');
    const [g, setG] = useState<number | null>(lot?.target_g ?? null);
    const [chosen, setChosen] = useState(before);
    const feast = Core.feasts().find((f) => f.what === 'adha');
    const free = (s.animals ?? []).filter((a) => a.state !== 'milking' && (!a.lot || before.includes(a.id)));
    const out = before.filter((id) => !chosen.includes(id));
    return (
        <Drawer dairy title={lot?.lot ?? tr('নতুন মোটাতাজার ব্যাচ', 'New fattening batch')} icon="farm/bull" onClose={() => close(null)}>
            <Form ready={name.trim() !== '' && chosen.length > 0 && (g === null || (g >= 1000 && g <= 2000000))} onDone={() => close(null)} save={async () => void (await write([
                { type: 'animal.target', data: { animals: chosen, lot: name.trim(), target_g: g, target_on: on || null } }, ...(out.length ? [{ type: 'animal.target', data: { animals: out, lot: null } }] : []),
            ]))}>
                <TextField title={tr('ব্যাচের নাম', 'Name of the batch')} placeholder={tr('যেমন: কোরবানি ২০২৭', 'Such as: Eid 2027')} value={name} onChange={setName} maxLength={60} />
                <div className="pair">
                    <Field title={tr('কোন দিন বেচবেন', 'Day of the sale')} hint={on ? tr(`${Say.date(on)}, বাকি ${Say.days(Math.max(0, daysFrom(s.today, on)))}`, `${Say.date(on)}, ${Say.days(Math.max(0, daysFrom(s.today, on)))} left`) : optional()}>
                        <input type="date" value={on} min={s.today} onChange={(e) => setOn(e.target.value)} />
                    </Field>
                    <NumberField title={tr('লক্ষ্য ওজন, একটির', 'Target weight of each')} unit={tr('কেজি', 'kg')} places={3} value={g} onChange={setG} hint={optional()} />
                </div>
                {feast && on !== feast.on && <Button icon="ui/moon-stars" onClick={() => setOn(feast.on)}>{tr(`${feast.name}: আনুমানিক ${Say.date(feast.on)}`, `${feast.name}: about ${Say.date(feast.on)}`)}</Button>}
                {free.length ? <Pick many title={tr('কোন কোন গরু?', 'Which animals?')} chosen={chosen} onPick={(id) => setChosen((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]))} choices={free.map((a) => ({ value: a.id, words: animalName(a), icon: animalIcon(a) }))} />
                    : <p className="lead">{tr('আগে পশু যোগ করুন। দুধের গাভী এই ব্যাচে নেওয়া যায় না।', 'Add animals first. Cows in milk cannot be fattened.')}</p>}
            </Form>
        </Drawer>
    );
}

// ---- milk

const ways = () => [{ value: 'calf', words: tr('বাছুর খেল', 'For the calves'), icon: 'farm/calf' }, { value: 'home', words: tr('বাড়ি', 'At home'), icon: 'ui/house-line' }, { value: 'wasted', words: tr('নষ্ট', 'Wasted'), icon: 'ui/trash' }];

export function UseMilkForm() {
    const { s, write } = useFarm();
    const close = useOpen();
    const [way, setWay] = useState<string | null>(null);
    const [ml, setMl] = useState<number | null>(null);
    const [day, setDay] = useState(s.today);
    return (
        <Drawer dairy title={tr('দুধ কোথায় গেল?', 'Where did the milk go?')} icon="farm/milk-can" onClose={() => close(null)}>
            <Form ready={way !== null && !!ml} onDone={() => close(null)} save={async () => void (await write({ type: 'milk.use', day, data: { way, ml } }))}>
                <Pick chosen={way ? [way] : []} onPick={setWay} choices={ways()} />
                <NumberField title={tr('কত লিটার', 'How many litres')} unit={tr('লিটার', 'litres')} places={3} value={ml} onChange={setMl} />
                <DayField title={tr('কোন দিন', 'Which day')} day={day} onChange={setDay} />
            </Form>
        </Drawer>
    );
}

/** Milk that was sold, with a price that may follow the fat (F043). */
export function SellMilkForm() {
    const { s, setting, write, choices, choose } = useFarm();
    const close = useOpen();
    const rule = setting<{ base_p?: number; fat_x100?: number; step_p?: number } | null>('milk_price', null);
    const byFat = rule?.base_p != null && rule.fat_x100 != null && rule.step_p != null;
    const [ml, setMl] = useState<number | null>(null);
    const [fat, setFat] = useState<number | null>(null);
    const [typed, setTyped] = useState<number | null>(choices.prices?.milk ?? null);
    const [day, setDay] = useState(s.today);
    const [pay, setPay] = usePaying();
    const by = byFat && fat !== null ? Core.calc('fatPrice', { baseP: rule!.base_p, baseFatX100: rule!.fat_x100, stepP: rule!.step_p, fatX100: fat }) : null;
    const price = by ?? typed, amount = ml && price !== null ? Core.calc('amount', { qty: ml, priceP: price }) : 0;
    const over = ml !== null && s.tank_ml != null && ml > s.tank_ml;
    return (
        <Drawer dairy about="milk.sell" title={tr('দুধ বিক্রি', 'Milk sold')} icon="ui/hand-coins" onClose={() => close(null)}>
            <Form ready={!!ml && !over && price !== null && price >= 0 && payOk(pay, amount)} onDone={() => close(null)} go={tr('বিক্রি সেভ করুন', 'Save the sale')} save={async () => {
                await write([...partyEntry(pay.who, 'buyer'), { type: 'milk.sell', day, data: { ml, price_p: price, ...payData(pay, amount) } }]);
                if (by === null) choose({ prices: { ...choices.prices, milk: price! } });
            }}>
                <div className="pair">
                    <NumberField title={tr('কত লিটার', 'How many litres')} unit={tr('লিটার', 'litres')} places={3} value={ml} onChange={setMl} hint={(s.tank_ml ?? 0) > 0 ? tr(`ক্যানে থাকার কথা ${Units.litre(s.tank_ml!)}`, `The can should hold ${Units.litre(s.tank_ml!)}`) : undefined} />
                    {byFat && <NumberField title={tr('ফ্যাট', 'Fat')} unit="%" places={2} value={fat} onChange={setFat} hint={tr('দিলে দাম নিজে হিসাব হবে', 'With it the price works itself out')} />}
                    {by === null && <NumberField title={tr('এক লিটারের দাম', 'Price of one litre')} unit={taka()} places={2} value={typed} onChange={setTyped} />}
                </div>
                {by !== null && <p className="lead">{tr(`ফ্যাট ধরে এক লিটারের দাম ${Say.taka(by)}`, `${Say.taka(by)} a litre by its fat`)}</p>}
                {amount > 0 && <p className="sum"><b>{Say.taka(amount)}</b></p>}
                {over && <p className="wrong">{tr('ক্যানে এত দুধ নেই। আগে দোহানো দুধ লিখুন।', 'There is not so much milk in the can. Write what was milked first.')}</p>}
                <PayFields pay={pay} onChange={setPay} amount={amount} kind="buyer" />
                <DayField title={tr('কোন দিন', 'Which day')} day={day} onChange={setDay} />
            </Form>
        </Drawer>
    );
}

const limits: Record<string, [number, number]> = { fat_x100: [50, 1500], snf_x100: [100, 2000], density_x10: [50, 500], temp_c10: [-50, 600] };

/** An own test, or what the centre wrote on its receipt (F043). */
export function MilkTestForm() {
    const { s, write } = useFarm();
    const close = useOpen();
    const [source, setSource] = useState('own');
    const [who, setWho] = useWith();
    const [day, setDay] = useState(s.today);
    const [v, setV] = useState<Record<string, number | null>>({});
    const wrong = (k: string) => v[k] != null && !!limits[k] && (v[k]! < limits[k][0] || v[k]! > limits[k][1]);
    const row = (k: string, title: string, unit: string, places: number) => (
        <NumberField title={title} unit={unit} places={places} value={v[k] ?? null} onChange={(n) => setV((o) => ({ ...o, [k]: n }))} hint={wrong(k) ? <span className="watch">{tr('সংখ্যাটি মিলছে না, আবার দেখুন', 'This number cannot be right')}</span> : undefined} />
    );
    const got = Object.fromEntries(Object.entries(v).filter(([, n]) => n !== null));
    const party = source === 'centre' ? partyId(who) : null;
    return (
        <Drawer dairy about="milk.test" title={tr('দুধের পরীক্ষা', 'Milk test')} icon="farm/vial" onClose={() => close(null)}>
            <Form ready={Object.keys(got).length > 0 && !Object.keys(got).some(wrong)} onDone={() => close(null)} save={async () => void (await write([...(party ? partyEntry(who, 'centre') : []), { type: 'milk.test', day, data: { source, ...(party ? { party_id: party } : {}), ...got } }]))}>
                <Pick chosen={[source]} onPick={setSource} choices={[{ value: 'own', words: tr('নিজের পরীক্ষা', 'Own test'), icon: 'farm/milk-can' }, { value: 'centre', words: tr('কেন্দ্রের রসিদ', 'Receipt of the centre'), icon: 'ui/receipt' }]} />
                {source === 'centre' && <WithField kind="centre" chosen={who} onChange={setWho} />}
                <div className="pair">
                    {row('fat_x100', tr('ফ্যাট', 'Fat'), '%', 2)}
                    {row('snf_x100', 'SNF', '%', 2)}
                    {row('density_x10', tr('ঘনত্ব (ল্যাক্টোমিটার)', 'Density (lactometer)'), '', 1)}
                    {row('temp_c10', tr('তাপমাত্রা', 'Temperature'), tr('°সে', '°C'), 1)}
                    {row('ml', tr('কত দুধ', 'How much milk'), tr('লিটার', 'litres'), 3)}
                    <DayField title={tr('কোন দিন', 'Which day')} day={day} onChange={setDay} />
                </div>
            </Form>
        </Drawer>
    );
}

// ---- a card for buyers (F063): a link that opens without an account and ends on the day that is written on it

export function SaleCardForm({ animal: a }: { animal: Animal }) {
    const { s, reload, tell, choices, choose } = useFarm();
    const close = useOpen();
    const [id] = useState(() => crypto.randomUUID());
    const grown = Core.growth(a);
    const all = (s.files ?? []).filter((f) => f.animal_id === a.id && f.kind === 'photo').map((f) => f.id);
    const [photos, setPhotos] = useState<string[]>(() => Object.values(portraits(s, a.id)));
    const [price, setPrice] = useState<number | null>(null);
    const [weight, setWeight] = useState<number | null>(grown.last_g);
    const [place, setPlace] = useState(choices.salePlace ?? '');
    const [phone, setPhone] = useState(choices.salePhone ?? '');
    const [note, setNote] = useState('');
    const [days, setDays] = useState(15);
    const [link, setLink] = useState<string | null>(null);
    const now = s.shares?.find((x) => x.about_id === a.id);
    const until = heldUntil('meat', s.today, { animal: a.id });
    const guess = weight !== null && weight === grown.last_g && !!grown.guess;
    if (link) {
        return (
            <Drawer dairy title={tr('বিক্রির কার্ড তৈরি', 'The card is ready')} icon="ui/share-network" under={animalName(a)} onClose={() => close(null)}>
                <div className="form">
                    <div className="form-fields">
                        <TextField title={tr('এই লিংক ক্রেতাকে পাঠান', 'Send this link to buyers')} value={link} onChange={() => {}} readOnly onFocus={(e) => e.target.select()} />
                        <div className="buttons">
                            <Button kind="main" icon="ui/share-network" onClick={() => void navigator.clipboard.writeText(link).then(() => tell(tr('কপি হয়েছে', 'Copied')), () => tell(tr('ব্রাউজার কপি করতে দেয়নি। লিংকটি বেছে নিয়ে কপি করুন।', 'The browser did not allow it. Mark the link and copy it.')))}>{tr('কপি করুন', 'Copy')}</Button>
                            <a className="button quiet" href={`https://wa.me/?text=${encodeURIComponent(link)}`} target="_blank" rel="noreferrer">{tr('নিজের WhatsApp-এ খুলুন', 'Open in your WhatsApp')}</a>
                            <a className="button quiet" href={link} target="_blank" rel="noreferrer">{tr('কার্ড দেখুন', 'See the card')}</a>
                        </div>
                        <p className="hint">{tr('লিংকটি পরে আর দেখানো হবে না, কারণ সার্ভারে শুধু এর ছাপ থাকে। হারালে নতুন বানান।', 'The link is not shown again, because the server keeps only its fingerprint. Make a new one if you lose it.')}</p>
                    </div>
                </div>
            </Drawer>
        );
    }
    return (
        <Drawer dairy title={tr('বিক্রির কার্ড', 'Card for sale')} icon="ui/share-network" under={animalName(a)} onClose={() => close(null)}>
            <Form ready={!until} go={now ? tr('নতুন লিংক বানান', 'Make a new link') : tr('লিংক বানান', 'Make the link')} onDone={() => {}} save={async () => {
                const said = (t: string) => t.trim() || undefined;
                const got = await call<{ url: string }>('POST', 'shares', { id, animal_id: a.id, days, photos, price_p: price ?? undefined, weight_g: weight ?? undefined, guess: weight === null ? undefined : guess, place: said(place), phone: said(phone), note: said(note) });
                choose({ salePlace: place.trim(), salePhone: phone.trim() });
                await reload();
                setLink(got.url);
            }}>
                {until && <ul className="list"><Line held icon="farm/vial" title={tr('ওষুধের মেয়াদ চলছে', 'A medicine is still working')} under={tr('মেয়াদ শেষ হলে কার্ড বানানো যাবে', 'The card can be made when it is over')} /></ul>}
                {now && (
                    <ul className="list"><Line icon="ui/x" title={tr('এখনকার কার্ড বন্ধ করুন', 'Close the card that is open')} under={tr(`${Say.date(now.until)} পর্যন্ত চালু। নতুন লিংক বানালে আগেরটি নিজে বন্ধ হবে।`, `Open until ${Say.date(now.until)}. A new link closes it as well.`)}
                        onClick={() => close(<Ask title={tr('কার্ড বন্ধ করবেন?', 'Close the card?')} words={tr('যাদের লিংক দিয়েছেন, তারা আর দেখতে পাবে না।', 'Nobody who has the link can see it any more.')} yes={tr('বন্ধ করুন', 'Close it')} onClose={() => close(null)}
                            onYes={async () => { await call('POST', 'shares/end', { id: now.id }); await reload(); tell(tr('কার্ড বন্ধ হয়েছে', 'The card is closed')); }} />)} /></ul>
                )}
                {all.length ? <PhotoPick all={all} chosen={photos} onChange={setPhotos} /> : <p className="lead">{tr('পশুর পাতায় ছবি যোগ করলে এখানে বাছা যাবে।', 'Add photos on the page of the animal to choose them here.')}</p>}
                <div className="pair">
                    <NumberField title={tr('দাম', 'Price')} unit={taka()} places={2} value={price} onChange={setPrice} hint={tr('না দিলে "দাম আলোচনায়" লেখা থাকবে', 'Without it the card says "to be agreed"')} />
                    <NumberField title={tr('ওজন', 'Weight')} unit={tr('কেজি', 'kg')} places={3} value={weight} onChange={setWeight} hint={guess ? tr('ফিতায় মাপা, কার্ডে "আনুমানিক" লেখা থাকবে', 'By tape; the card says that it is a guess') : undefined} />
                    <TextField title={tr('খামারের ঠিকানা', 'Address of the farm')} hint={tr('যতটুকু ক্রেতাকে জানাতে চান', 'As much as a buyer should know')} value={place} onChange={setPlace} maxLength={160} />
                    <TextField title={tr('ফোন', 'Phone')} inputMode="tel" value={phone} onChange={setPhone} maxLength={20} />
                </div>
                <TextField title={tr('আরও কিছু', 'Anything else')} placeholder={optional()} value={note} onChange={setNote} maxLength={300} />
                <Pick title={tr('লিংক কত দিন চলবে?', 'How long should the link work?')} chosen={[days]} onPick={setDays} choices={[7, 15, 30, 60].map((d) => ({ value: d, words: Say.days(d) }))} />
                <p className="hint">{tr('যার কাছে লিংক আছে সে-ই দেখতে পাবে। খামারের নাম থাকে, আর কোনো তথ্য যায় না।', 'Whoever has the link can see it. The name of the farm is on it and nothing else of the farm.')}</p>
            </Form>
        </Drawer>
    );
}

function PhotoPick({ all, chosen, onChange }: { all: string[]; chosen: string[]; onChange: (ids: string[]) => void }) {
    return (
        <fieldset className="pick photo-pick">
            <legend className="field-title">{tr('ছবি, সর্বোচ্চ ৪টি', 'Photos, 4 at most')}</legend>
            <div>
                {all.map((id, i) => (
                    <label key={id} className={cx(chosen.includes(id) && 'on')}>
                        <input type="checkbox" checked={chosen.includes(id)} disabled={!chosen.includes(id) && chosen.length >= 4} aria-label={tr(`ছবি ${Say.number(i + 1)}`, `Photo ${i + 1}`)} onChange={() => onChange(chosen.includes(id) ? chosen.filter((x) => x !== id) : [...chosen, id])} />
                        <PhotoOf id={id} />
                    </label>
                ))}
            </div>
        </fieldset>
    );
}

// ---- everything that can be written about one animal

type Thing = { icon: string; words: string; form: ReactNode };

/** What fits the state of the animal comes first. */
export function thingsAbout(s: State, a: Animal, can: (ability: string) => boolean): Thing[] {
    const [daily, look] = [can('daily'), can('look')];
    const cow = a.sex === 'f' && a.state !== 'calf';
    const turn = Core.turn(a), running = cow && turn.service_id !== null, pregnant = cow && turn.pregnant;
    const waiting = (s.calvings ?? []).filter((c) => c.animal_id === a.id && c.placenta === 'waiting').at(-1);
    const calve = { icon: 'farm/calf', words: tr('প্রসব', 'Calving'), form: <CalveForm animal={a} /> }, dry = { icon: 'farm/milk-can', words: tr('দুধ শুকানো', 'Drying off'), form: <DryForm animal={a} /> };
    const list: (Thing | false | undefined)[] = [
        waiting && daily && { icon: 'ui/warning', words: tr('ফুল পড়েছে', 'The afterbirth is out'), form: <PlacentaAsk calving={waiting.id} /> },
        a.state === 'milking' && daily && { icon: 'farm/milk-can', words: tr('দুধ', 'Milk'), form: <MilkForm /> },
        pregnant && daily && calve,
        pregnant && daily && a.state === 'milking' && dry,
        running && !pregnant && look && { icon: 'ui/stethoscope', words: tr('গর্ভ পরীক্ষা', 'Pregnancy test'), form: <CheckForm animal={a} /> },
        cow && !pregnant && daily && { icon: 'farm/cow', words: tr('গরম হয়েছে', 'In heat'), form: <HeatForm animal={a} /> },
        cow && !pregnant && daily && { icon: 'farm/semen-straw', words: tr('বীজ দেওয়া', 'Service'), form: <ServeForm animal={a} /> },
        cow && !pregnant && daily && calve,
        cow && !pregnant && daily && a.state === 'milking' && dry,
        pregnant && look && { icon: 'ui/stethoscope', words: tr('আবার গর্ভ পরীক্ষা', 'Another pregnancy test'), form: <CheckForm animal={a} /> },
        a.state === 'calf' && daily && { icon: 'farm/calf', words: tr('বাছুরের যত্ন', 'Care of the calf'), form: <CalfForm animal={a} /> },
        can('weigh') && { icon: 'farm/weigh', words: tr('ওজন', 'Weight'), form: <WeighAnimalForm animal={a} /> },
        cow && look && { icon: 'farm/drinker', words: tr('ওলান পরীক্ষা', 'Udder test'), form: <UdderForm animal={a} /> },
        look && a.state !== 'calf' && { icon: 'farm/cow', words: tr('শরীরের অবস্থা', 'Body condition'), form: <ScoreForm animal={a} /> },
        running && look && { icon: 'ui/warning', words: tr('গর্ভপাত', 'She lost the calf'), form: <LostCalf animal={a} /> },
        can('batch.open') && { icon: 'ui/pencil-simple-line', words: tr('তথ্য বদলান', 'Change'), form: <AnimalForm animal={a} /> },
        (can('sell') || daily) && { icon: 'ui/handshake', words: tr('বিক্রি, মৃত্যু বা চুরি', 'Sold, dead or stolen'), form: <LeaveForm animal={a} /> },
    ];
    return list.filter((x): x is Thing => !!x);
}

/** First which animal, by its name, its tag or a reader that types its number (F040), then what about it. */
export function AboutAnimal({ animal: first }: { animal?: Animal }) {
    const { s, can } = useFarm();
    const open = useOpen();
    const [text, setText] = useState('');
    const [a, setA] = useState(first);
    const all = s.animals ?? [];
    if (a) {
        return (
            <Drawer dairy title={animalName(a)} under={tr('কী লিখবেন?', 'What do you want to write?')} icon={animalIcon(a)} onClose={() => open(null)}>
                <div className="form"><div className="form-fields"><ul className="list">{thingsAbout(s, a, can).map((x) => <Line key={x.words} dairy icon={x.icon} title={x.words} onClick={() => open(x.form)} />)}</ul></div></div>
            </Drawer>
        );
    }
    const shown = all.filter((x) => fits(x, text));
    const scan = () => all.find((x) => x.id === Core.byTag(text)) ?? (shown.length === 1 ? shown[0] : undefined);
    return (
        <Drawer dairy title={tr('কোন পশু?', 'Which animal?')} icon="farm/ear-tag" onClose={() => open(null)}>
            <form className="form" onSubmit={(e) => { e.preventDefault(); const found = scan(); if (found) setA(found); }}>
                <div className="form-fields">
                    <TextField title={tr('নাম, ট্যাগ বা চিপ নম্বর', 'Name, tag or number of the chip')} hint={tr('RFID রিডার কিবোর্ডের মতো কাজ করলে এখানে চাপ দিয়ে স্ক্যান করুন', 'With an RFID reader that types like a keyboard, scan into this field')} value={text} onChange={setText} />
                    {shown.length ? <ul className="list">{shown.slice(0, 60).map((x) => <Line key={x.id} dairy icon={animalIcon(x)} title={animalName(x)} under={[x.name && x.tag && x.tag, Core.turn(x).words].filter(Boolean).join(', ')} onClick={() => setA(x)} />)}</ul>
                        : <Empty icon="ui/magnifying-glass" title={tr('মেলেনি', 'Nothing found')} words={tr('অন্য নাম বা ট্যাগ দিয়ে দেখুন।', 'Try another name or tag.')} />}
                </div>
            </form>
        </Drawer>
    );
}

const plain = (t: string) => t.toLowerCase().replace(/[০-৯]/g, (d) => String('০১২৩৪৫৬৭৮৯'.indexOf(d)));
/** Whether a name, a tag, a chip or a breed has these letters; ১২ finds 12. */
export const fits = (a: Animal, text: string) => plain([a.name, a.tag, a.chip, a.breed].join(' ')).includes(plain(text.trim()));
