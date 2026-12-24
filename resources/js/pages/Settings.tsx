import { useState } from 'react';
import { Core, Say, Units, tr } from '../core';
import { call, Trouble, useFarm } from '../farm';
import { Band, Button, cx, Drawer, Failed, Field, Form, Loading, Panel, Pick, TextField, useOpen, useServer } from '../parts';

function KindsPick({ chosen, onPick }: { chosen: string[]; onPick: (k: string) => void }) {
    const { birds, cattle } = Core.kinds();
    return [{ title: tr('পাখি', 'Birds'), kinds: birds }, { title: tr('গরু ও ছাগল', 'Cattle and goats'), kinds: cattle }].map((g) => (
        <Pick key={g.title} many title={g.title} choices={g.kinds.map((k) => ({ value: k, words: Core.kind(k).name, icon: Core.kind(k).icon }))} chosen={chosen} onPick={onPick} />
    ));
}

/** What this farm keeps decides which words and pages there are (F001). What stands on the farm cannot be taken out. */
export function KindsForm() {
    const { s, write } = useFarm();
    const open = useOpen();
    const [kinds, setKinds] = useState(s.farm.kinds);
    const [note, setNote] = useState('');
    const cattle = Core.kinds().cattle;
    const used = [...(s.batches ?? []).map((b) => b.kind), ...(s.animals?.length ? s.farm.kinds.filter((k) => cattle.includes(k)) : [])];
    return (
        <Drawer title={tr('কী কী পালন করেন', 'What you keep')} icon="ui/squares-four" under={tr('শুধু এগুলোর কাজ দেখানো হবে', 'Only the work of these is shown')} onClose={() => open(null)}>
            <Form ready={kinds.length > 0} onDone={() => open(null)} save={async () => void (await write({ type: 'farm.save', data: { kinds } }))}>
                <KindsPick chosen={kinds} onPick={(k) => {
                    if (kinds.includes(k) && used.includes(k)) return setNote(tr(`${Core.kind(k).name} খামারে আছে, তাই বাদ দেওয়া যাবে না`, `${Core.kind(k).name} is on the farm, so it cannot be taken out`));
                    setNote('');
                    setKinds(kinds.includes(k) ? kinds.filter((x) => x !== k) : [...kinds, k]);
                }} />
                {note && <p className="lead watch" role="alert">{note}</p>}
            </Form>
        </Drawer>
    );
}

export function SettingsPage() {
    const { s, can, birds, cattle, has, setting, write, tell, choices, choose } = useFarm();
    const open = useOpen();
    const manage = can('farm.manage');
    const easy = s.farm.mode === 'easy';
    const extras = setting<string[]>('extras', []);
    const save = async (data: Record<string, unknown>) => {
        try {
            await write({ type: 'farm.save', data });
        } catch (e) {
            if (!(e instanceof Trouble)) throw e;
            tell(e.message);
        }
    };
    const keep = (k: string, v: unknown) => void save({ settings: { [k]: v } });
    const time = (k: string, usual: string, words: string) => (
        <Field title={words} hint={Say.clock(setting(k, usual))}>
            <input type="time" defaultValue={setting(k, usual)} onBlur={(e) => e.target.value && e.target.value !== setting(k, usual) && keep(k, e.target.value)} />
        </Field>
    );
    return (
        <div className="page">
            <Band title={tr('সেটিংস', 'Settings')} icon="ui/gear-six" dairy={cattle && !birds} />
            <div className="columns">
                {manage && (
                    <div className="stack">
                        <Panel title={tr('খামার', 'The farm')} action={<Button icon="ui/squares-four" onClick={() => open(<KindsForm />)}>{tr('কী পালন করেন', 'What you keep')}</Button>}>
                            <div className="settings">
                                <NameField name={s.farm.name} onSave={(name) => save({ name })} />
                                <p className="hint">{s.farm.kinds.map((k) => Core.kind(k).name).join(', ')}</p>
                                <Pick title={tr('কতটা দেখাবে?', 'How much is shown?')} chosen={[s.farm.mode]} onPick={(mode) => void save({ mode })} choices={[{ value: 'easy', words: tr('সহজ মোড', 'Easy mode') }, { value: 'full', words: tr('পূর্ণ মোড', 'Full mode') }]} />
                                <p className="hint">{easy ? tr('দৈনিক লেখা, টাকা আর টিকা সব সময় থাকে। আর কী চান, বেছে নিন। বদলালে কোনো তথ্য হারায় না।', 'The daily entry, money and vaccines are always there. Choose what else you want. Nothing is lost when you change this.') : tr('সব সুবিধা দেখানো হচ্ছে। বদলালে কোনো তথ্য হারায় না।', 'Everything is shown. Nothing is lost when you change this.')}</p>
                                {easy && (
                                    <Pick many chosen={extras} onPick={(x) => keep('extras', extras.includes(x) ? extras.filter((y) => y !== x) : [...extras, x])}
                                        choices={[...(birds ? [{ value: 'weigh', words: tr('ওজন নেওয়া মনে করানো', 'Reminders to weigh'), icon: 'farm/weigh' }] : []), { value: 'tasks', words: tr('নিজের কাজ', 'Own tasks'), icon: 'ui/calendar-check' }, { value: 'map', words: tr('খামারের নকশা সাজানো', 'Arranging the farm'), icon: 'ui/map-trifold' }]} />
                                )}
                            </div>
                        </Panel>
                        <Panel title={tr('একক', 'Units')} under={tr('বদলালে পুরোনো হিসাব ঠিকই থাকে', 'Old entries stay right when you change this')}>
                            <div className="settings">
                                <Pick title={tr('খাদ্য লিখবেন', 'Feed is written in')} choices={['bag', 'kg', 'mon'].map((x) => ({ value: x, words: Units.feedName(x) }))} chosen={[Units.feedUnit()]} onPick={(x) => keep('feed_unit', x)} />
                                <Pick title={tr('এক বস্তায়', 'One bag holds')} choices={[25, 50].map((x) => ({ value: x, words: tr(`${Say.number(x)} কেজি`, `${x} kg`) }))} chosen={[setting('bag_kg', 50)]} onPick={(x) => keep('bag_kg', x)} />
                                <Pick title={tr('এক মণ', 'One maund')} choices={[{ value: 40000, words: tr('৪০ কেজি', '40 kg') }, { value: 37324, words: tr('৩৭.৩২ কেজি', '37.32 kg') }]} chosen={[setting('mon_g', 40000)]} onPick={(x) => keep('mon_g', x)} />
                                {birds && <Pick title={tr('ডিম গোনেন', 'Eggs are counted in')} choices={['piece', 'hali', 'dozen', 'tray'].map((x) => ({ value: x, words: Units.eggName(x) }))} chosen={[Units.eggUnit()]} onPick={(x) => keep('egg_unit', x)} />}
                            </div>
                        </Panel>
                        <Panel title={tr('মনে করানোর সময়', 'Times of the reminders')} under={tr('ফোনের অ্যাপ এই সময়ে মনে করাবে', 'The phone app reminds at these times')}>
                            <div className="settings">
                                <div className="pair">
                                    {birds && time('time_daily', '07:00', tr('শেডের দৈনিক হিসাব', 'Daily entry of a shed'))}
                                    {cattle && time('time_am', '06:00', tr('সকালের দুধ', 'Morning milk'))}
                                    {cattle && time('time_pm', '16:00', tr('বিকালের দুধ', 'Evening milk'))}
                                </div>
                                {birds && has('weigh') && <Pick title={tr('কত দিন পর পর ওজন নেবেন?', 'Weigh every')} choices={[3, 7, 14].map((x) => ({ value: x, words: Say.days(x) }))} chosen={[setting('weigh_days', 7)]} onPick={(x) => keep('weigh_days', x)} />}
                                <Pick title={tr('সংখ্যা আগের দিনের কত গুণ হলে জিজ্ঞেস করবে?', 'Ask when a number is this many times the day before')} choices={[2, 3, 5, 10].map((x) => ({ value: x, words: tr(`${Say.number(x)} গুণ`, `${x} times`) }))} chosen={[setting('unusual_times', 3)]} onPick={(x) => keep('unusual_times', x)} />
                            </div>
                        </Panel>
                    </div>
                )}
                <Panel title={tr('এই কম্পিউটার', 'This computer')} under={tr('শুধু এখানে বদলায়, অন্য কারও নয়', 'Changes only here, for nobody else')}>
                    <div className="settings">
                        <Pick title={tr('আলো', 'Light')} chosen={[choices.look]} onPick={(look) => choose({ look })} choices={[{ value: 'system', words: tr('কম্পিউটারের মতো', 'As the computer') }, { value: 'day', words: tr('দিন', 'Day'), icon: 'ui/sun' }, { value: 'night', words: tr('রাত', 'Night'), icon: 'ui/moon-stars' }]} />
                        <Pick title={tr('অক্ষর', 'Letters')} chosen={[choices.size]} onPick={(size) => choose({ size })} choices={[{ value: 'normal', words: tr('সাধারণ', 'Normal') }, { value: 'large', words: tr('বড়', 'Large') }]} />
                        <Pick title={tr('ভাষা', 'Language')} chosen={[choices.lang]} onPick={(lang) => choose({ lang })} choices={[{ value: 'bn', words: 'বাংলা' }, { value: 'en', words: 'English' }]} />
                    </div>
                </Panel>
            </div>
        </div>
    );
}

function NameField({ name, onSave }: { name: string; onSave: (name: string) => Promise<void> }) {
    const [text, setText] = useState(name);
    const changed = text.trim() !== name && text.trim() !== '';
    return (
        <div className="with-button">
            <TextField title={tr('খামারের নাম', 'Name of the farm')} value={text} onChange={setText} maxLength={160} />
            {changed && <Button kind="main" onClick={() => void onSave(text.trim())}>{tr('সেভ করুন', 'Save')}</Button>}
        </div>
    );
}

type FarmRow = { person: number; name: string; role: string; here: boolean; birds?: number; batches?: number; day?: { dead: number; milk_ml: number; eggs: number; feed_g: number }; month?: { cost_p: number; income_p: number } };

/** Several farms of one person, beside each other (F005). */
export function FarmsPage() {
    const { s, tell } = useFarm();
    const open = useOpen();
    const farms = useServer(() => call<{ farms: FarmRow[] }>('GET', 'farms'), []);
    const [busy, setBusy] = useState(false);
    const list = farms.got?.farms ?? [];
    const to = async (person: number) => {
        setBusy(true);
        try {
            await enterFarm(person);
        } catch (e) {
            if (!(e instanceof Trouble)) throw e;
            tell(e.message);
            setBusy(false);
        }
    };
    const rows: [string, (f: FarmRow) => string | null][] = [
        [tr('আপনার ভূমিকা', 'Your role'), (f) => Core.role(f.role)],
        [tr('পাখি', 'Birds'), (f) => (f.birds ? Say.number(f.birds) : null)],
        [tr('চলতি ব্যাচ', 'Running batches'), (f) => (f.batches ? Say.number(f.batches) : null)],
        [tr('আজ মরেছে', 'Died today'), (f) => (f.day && f.birds ? Say.number(f.day.dead) : null)],
        [tr('আজ খাদ্য', 'Feed today'), (f) => (f.day?.feed_g ? Units.kg(f.day.feed_g) : null)],
        [tr('আজ দুধ', 'Milk today'), (f) => (f.day?.milk_ml ? Units.litre(f.day.milk_ml) : null)],
        [tr('এই মাসে খরচ', 'Costs this month'), (f) => (f.month ? Say.taka(f.month.cost_p) : null)],
        [tr('এই মাসে বিক্রি', 'Sales this month'), (f) => (f.month ? Say.taka(f.month.income_p) : null)],
    ];
    return (
        <div className="page">
            <Band title={tr('আমার সব খামার', 'All my farms')} icon="ui/house-line" under={tr('প্রতিটির হিসাব আলাদা', 'Each has books of its own')}
                actions={s.me.role === 'owner' && <Button kind="main" icon="ui/plus" onClick={() => open(<NewFarmForm />)}>{tr('নতুন খামার বা শাখা', 'New farm or branch')}</Button>} />
            <Panel>
                {farms.wrong ? <Failed trouble={farms.wrong} again={farms.again} /> : !farms.got ? <Loading /> : (
                    <div className="scroll">
                        <table className="table compare">
                            <thead><tr><td />{list.map((f) => <th key={f.person} scope="col" className={cx(f.here && 'here')}>{f.name}</th>)}</tr></thead>
                            <tbody>
                                {rows.map(([words, of]) => list.some((f) => of(f) !== null) && <tr key={words}><th scope="row">{words}</th>{list.map((f) => <td key={f.person}>{of(f) ?? '–'}</td>)}</tr>)}
                                <tr><td />{list.map((f) => <td key={f.person}>{f.here ? <span className="hint">{tr('এখন খোলা', 'open now')}</span> : <Button disabled={busy} onClick={() => void to(f.person)}>{tr('এই খামারে যান', 'Go to this farm')}</Button>}</td>)}</tr>
                            </tbody>
                        </table>
                    </div>
                )}
            </Panel>
        </div>
    );
}

/** The key of the session belongs to one farm, so everything on the page is brought anew. */
async function enterFarm(person: number) {
    await call('POST', 'farms/switch', { person });
    location.reload();
}

function NewFarmForm() {
    const open = useOpen();
    const [name, setName] = useState('');
    const [kinds, setKinds] = useState<string[]>([]);
    return (
        <Drawer title={tr('নতুন খামার', 'New farm')} under={tr('এর হিসাব আলাদা থাকবে', 'It has books of its own')} icon="ui/house-line" onClose={() => open(null)}>
            <Form go={tr('খামার খুলুন', 'Open the farm')} ready={name.trim() !== '' && kinds.length > 0} onDone={() => open(null)} save={async () => enterFarm((await call<{ person: number }>('POST', 'farms', { name: name.trim(), kinds })).person)}>
                <TextField title={tr('খামারের নাম', 'Name of the farm')} value={name} onChange={setName} maxLength={160} />
                <KindsPick chosen={kinds} onPick={(k) => setKinds(kinds.includes(k) ? kinds.filter((x) => x !== k) : [...kinds, k])} />
            </Form>
        </Drawer>
    );
}
