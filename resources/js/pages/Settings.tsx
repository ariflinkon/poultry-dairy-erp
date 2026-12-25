import { useState } from 'react';
import { Core, Say, Units, tr } from '../core';
import { call, Trouble, useFarm } from '../farm';
import { Ask, Band, Button, cx, Drawer, Failed, Field, Form, Loading, NumberField, Panel, Pic, Pick, Taught, TextField, useOpen, useServer } from '../parts';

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

type Rule = { key: string; words: string; cow: [number, number] };
const herdRules = (): Rule[] => [
    { key: 'cycle_days', words: tr('কত দিন পর পর গরম হয়', 'Days between heats'), cow: [1, 60] },
    { key: 'gestation_days', words: tr('গর্ভকাল', 'Length of the pregnancy'), cow: [100, 400] },
    { key: 'dry_days', words: tr('প্রসবের কত দিন আগে দুধ শুকাবেন', 'Dry off before calving'), cow: [0, 120] },
    { key: 'check_days', words: tr('বীজের কত দিন পর গর্ভ পরীক্ষা', 'Pregnancy test after a service'), cow: [18, 120] },
    { key: 'wait_days', words: tr('প্রসবের কত দিন পর আবার বীজ', 'Rest after a calving'), cow: [20, 150] },
];
const usualRules = (species: string): Record<string, number | null> => {
    const r = Core.rules(species);
    return { cycle_days: r.cycle, gestation_days: r.gestation, dry_days: r.dry, check_days: r.check, wait_days: r.wait || null };
};

/** The days that go for each species, what much milk is, weaning, prices and the vet. The dates of the whole barn follow from these. */
export function HerdRulesForm() {
    const { s, setting, write } = useFarm();
    const open = useOpen();
    const species = [...(s.farm.kinds.some((k) => k === 'dairy' || k === 'fattening') ? ['cow'] : []), ...['buffalo', 'goat', 'sheep'].filter((x) => s.farm.kinds.includes(x))];
    const [days, setDays] = useState(() => Object.fromEntries(species.map((x) => [x, usualRules(x)])));
    const price = setting<{ base_p?: number; fat_x100?: number; step_p?: number } | null>('milk_price', null);
    const [v, setV] = useState<Record<string, number | null>>({
        high_ml: setting('high_ml', null), wean_days: setting('wean_days', null), open_day_p: setting('open_day_p', null), base_p: price?.base_p ?? null, fat_x100: price?.fat_x100 ?? 400, step_p: price?.step_p ?? null,
    });
    const [phone, setPhone] = useState(setting('vet_phone', ''));
    const put = (k: string) => (n: number | null) => setV((o) => ({ ...o, [k]: n }));
    const within = (n: number | null, [least, most]: [number, number]) => n === null || (n >= least && n <= most);
    const say = ([least, most]: [number, number]) => <span className="watch">{tr(`${Say.number(least)} থেকে ${Say.number(most)}-এর মধ্যে লিখুন`, `From ${least} to ${most}`)}</span>;
    const limit = (x: string, r: Rule): [number, number] => (x === 'cow' ? r.cow : [1, 400]);
    const fine = species.every((x) => herdRules().every((r) => within(days[x][r.key], limit(x, r)) && (x !== 'cow' || days[x][r.key] !== null))) && within(v.high_ml, [500, 60000]) && within(v.wean_days, [20, 365]);
    const save = async () => {
        const others = species.filter((x) => x !== 'cow');
        await write({
            type: 'farm.save',
            data: { settings: {
                ...(days.cow ?? {}), ...(others.length ? { species: { ...setting<Record<string, unknown>>('species', {}), ...Object.fromEntries(others.map((x) => [x, days[x]])) } } : {}),
                high_ml: v.high_ml, wean_days: v.wean_days, open_day_p: v.open_day_p, vet_phone: phone.trim() || null,
                milk_price: v.base_p === null ? null : { base_p: v.base_p, fat_x100: v.fat_x100 ?? 400, step_p: v.step_p ?? 0 },
            } },
        });
    };
    return (
        <Drawer dairy title={tr('গোয়ালের নিয়ম', 'Rules of the herd')} icon="farm/cow" under={tr('সব তারিখ ও সতর্কতা এগুলো ধরে হয়', 'All dates and warnings follow these')} onClose={() => open(null)}>
            <Form ready={fine} onDone={() => open(null)} save={save}>
                {species.map((x) => (
                    <div key={x} className="settings">
                        <h3>{x === 'cow' ? tr('গরু', 'Cattle') : Core.kind(x).name}</h3>
                        {x !== 'cow' && <p className="hint">{tr('এই প্রাণীর দিনগুলো জাত ধরে আলাদা। ডাক্তারকে জিজ্ঞেস করে লিখুন; না লিখলে কোনো তারিখ দেখানো হবে না।', 'These days differ by breed. Ask your vet and write them; without them no dates are shown.')}</p>}
                        <div className="pair">
                            {herdRules().map((r) => <NumberField key={r.key} title={r.words} unit={tr('দিন', 'days')} value={days[x][r.key]} onChange={(n) => setDays((o) => ({ ...o, [x]: { ...o[x], [r.key]: n } }))} hint={within(days[x][r.key], limit(x, r)) ? undefined : say(limit(x, r))} />)}
                        </div>
                    </div>
                ))}
                {species.includes('cow') && <p className="hint">{tr('গরুর গরম ২১ দিন, গর্ভকাল ২৮৩ দিন ও শুকানো ৬০ দিন প্রচলিত হিসাব। আপনার জাত বা ডাক্তার অন্য কথা বললে বদলে নিন।', 'For cattle 21 days between heats, 283 days of pregnancy and 60 dry days are the usual figures. Change them if your breed or vet says otherwise.')}</p>}
                <h3>{tr('দল, বাছুর ও ডাক্তার', 'Groups, calves and the vet')}</h3>
                <div className="pair">
                    <NumberField title={tr('দিনে কত লিটারে "বেশি দুধ"', 'Litres a day that are high milk')} unit={tr('লিটার', 'litres')} places={3} value={v.high_ml} onChange={put('high_ml')} hint={tr('না লিখলে দুধের গাভী এক দলে থাকে', 'Without it all cows in milk are one group')} />
                    <NumberField title={tr('কত দিনে দুধ ছাড়াবেন', 'Wean at')} unit={tr('দিন', 'days')} value={v.wean_days} onChange={put('wean_days')} hint={within(v.wean_days, [20, 365]) ? tr('ডাক্তারের পরামর্শে লিখুন', 'As your vet advises') : say([20, 365])} />
                </div>
                <TextField title={tr('ডাক্তারের ফোন', 'Phone of the vet')} inputMode="tel" value={phone} onChange={setPhone} maxLength={20} />
                <h3>{tr('টাকা', 'Money')}</h3>
                <div className="pair">
                    <NumberField title={tr('গাভী এক দিন খালি থাকলে ক্ষতি', 'Loss of one empty day')} unit={tr('টাকা', 'taka')} places={2} value={v.open_day_p} onChange={put('open_day_p')} hint={tr('না লিখলে গড় খাদ্য খরচ ধরা হয়', 'Without it, the average feed of a cow in milk')} />
                    <NumberField title={tr('দুধের মূল দাম, লিটারে', 'Base price of a litre')} unit={tr('টাকা', 'taka')} places={2} value={v.base_p} onChange={put('base_p')} hint={tr('ফ্যাট ধরে দাম হলে লিখুন', 'When the price follows the fat')} />
                    {v.base_p !== null && <NumberField title={tr('মূল দাম কত ফ্যাটে', 'Fat of the base price')} unit="%" places={2} value={v.fat_x100} onChange={put('fat_x100')} />}
                    {v.base_p !== null && <NumberField title={tr('প্রতি ০.১ ফ্যাটে বাড়ে-কমে', 'Change for every 0.1 of fat')} unit={tr('টাকা', 'taka')} places={2} value={v.step_p} onChange={put('step_p')} />}
                </div>
            </Form>
        </Drawer>
    );
}

export function SettingsPage() {
    const { s, can, birds, cattle, desk, has, setting, write, tell, choices, choose } = useFarm();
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
                        <Panel title={tr('খামার', 'The farm')} action={!desk && <Button icon="ui/squares-four" onClick={() => open(<KindsForm />)}>{tr('কী পালন করেন', 'What you keep')}</Button>}>
                            <div className="settings">
                                <NameField name={s.farm.name} onSave={(name) => save({ name })} />
                                <p className="hint">{s.farm.kinds.map((k) => Core.kind(k).name).join(', ')}</p>
                                <Pick title={tr('কতটা দেখাবে?', 'How much is shown?')} chosen={[s.farm.mode]} onPick={(mode) => void save({ mode })} choices={[{ value: 'easy', words: tr('সহজ মোড', 'Easy mode') }, { value: 'full', words: tr('পূর্ণ মোড', 'Full mode') }]} />
                                <p className="hint">{easy ? tr('দৈনিক লেখা, টাকা আর টিকা সব সময় থাকে। আর কী চান, বেছে নিন। বদলালে কোনো তথ্য হারায় না।', 'The daily entry, money and vaccines are always there. Choose what else you want. Nothing is lost when you change this.') : tr('সব সুবিধা দেখানো হচ্ছে। বদলালে কোনো তথ্য হারায় না।', 'Everything is shown. Nothing is lost when you change this.')}</p>
                                {easy && (
                                    <Pick many chosen={extras} onPick={(x) => keep('extras', extras.includes(x) ? extras.filter((y) => y !== x) : [...extras, x])}
                                        choices={[...(birds ? [{ value: 'weigh', words: tr('ওজন নেওয়া মনে করানো', 'Reminders to weigh'), icon: 'farm/weigh' }] : []), { value: 'tasks', words: tr('নিজের কাজ', 'Own tasks'), icon: 'ui/calendar-check' }, { value: 'map', words: tr('খামারের নকশা সাজানো', 'Arranging the farm'), icon: 'ui/map-trifold' }, { value: 'safety', words: tr('জৈব নিরাপত্তা', 'Biosecurity'), icon: 'ui/lock-key' }, { value: 'store', words: tr('মজুদ, রেসিপি ও ঘাস', 'Store, recipes and grass'), icon: 'farm/feed-sack' }, { value: 'office', words: tr('কাগজপত্র', 'Papers'), icon: 'ui/file-text' }, { value: 'money', words: tr('ঋণ, যন্ত্র ও পুরো হিসাব', 'Loans, machines and full accounts'), icon: 'ui/scales' }]} />
                                )}
                                {!desk && <><Pick<boolean> title={tr('নিজের তথ্যকে প্রশ্ন করার পাতা', 'A page to ask your own numbers')} chosen={[setting('ask_own', false)]} onPick={(v) => keep('ask_own', v)} choices={[{ value: true, words: tr('চালু', 'On') }, { value: false, words: tr('বন্ধ', 'Off') }]} />
                                    <p className="hint">{tr('যেমন "গত ব্যাচে লাভ কম কেন?" উত্তর এই যন্ত্রেই তৈরি হয়, কোনো তথ্য বাইরে যায় না।', 'Such as "Why did the last batch earn less?" The answer is made on this device, and nothing leaves it.')}</p></>}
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
                <div className="stack">
                {manage && cattle && (
                    <Panel title={tr('গোয়ালের নিয়ম', 'Rules of the herd')} under={tr('গরমের চক্র, গর্ভকাল, দুধের দাম ও ডাক্তারের ফোন', 'Heat, pregnancy, price of milk and the vet')} action={<Button icon="ui/pencil-simple-line" onClick={() => open(<HerdRulesForm />)}>{tr('বদলান', 'Change')}</Button>}>
                        {s.farm.kinds.some((k) => k === 'dairy' || k === 'fattening') && (
                            <dl className="about">
                                {herdRules().map((r) => <div key={r.key}><dt>{r.words}</dt><dd>{Say.days(usualRules('cow')[r.key] ?? 0)}</dd></div>)}
                                <div><dt>{tr('ডাক্তারের ফোন', 'Phone of the vet')}</dt><dd>{setting('vet_phone', null) ? Say.digits(setting('vet_phone', '')) : tr('লেখা নেই', 'Not written')}</dd></div>
                            </dl>
                        )}
                    </Panel>
                )}
                <Panel title={tr('এই কম্পিউটার', 'This computer')} under={tr('শুধু এখানে বদলায়, অন্য কারও নয়', 'Changes only here, for nobody else')}>
                    <div className="settings">
                        <Pick title={tr('আলো', 'Light')} chosen={[choices.look]} onPick={(look) => choose({ look })} choices={[{ value: 'system', words: tr('কম্পিউটারের মতো', 'As the computer') }, { value: 'day', words: tr('দিন', 'Day'), icon: 'ui/sun' }, { value: 'night', words: tr('রাত', 'Night'), icon: 'ui/moon-stars' }]} />
                        <Pick title={tr('অক্ষর', 'Letters')} chosen={[choices.size]} onPick={(size) => choose({ size })} choices={[{ value: 'normal', words: tr('সাধারণ', 'Normal') }, { value: 'large', words: tr('বড়', 'Large') }]} />
                        <Pick title={tr('ভাষা', 'Language')} chosen={[choices.lang]} onPick={(lang) => choose({ lang })} choices={[{ value: 'bn', words: 'বাংলা' }, { value: 'en', words: 'English' }]} />
                    </div>
                </Panel>
                <HelpPanel />
                {s.me.role === 'owner' && !s.farm.sample && !s.erase_at && (
                    <Panel title={tr('অ্যাকাউন্ট মোছা', 'Deleting the account')} under={tr('৭ দিন সময় থাকে, তারপর আর ফেরানো যায় না।', 'You have 7 days, after that there is no way back.')}>
                        <div className="buttons"><Button icon="ui/trash" onClick={() => open(<LeaveForGood />)}>{tr('অ্যাকাউন্ট ও সব তথ্য মুছুন', 'Delete the account and all data')}</Button></div>
                    </Panel>
                )}
                </div>
            </div>
        </div>
    );
}

function LeaveForGood() {
    const { reload } = useFarm();
    const open = useOpen();
    return (
        <Ask alarm title={tr('অ্যাকাউন্ট ও সব তথ্য মুছবেন?', 'Delete the account and all data?')} yes={tr('৭ দিন পরে সব মুছুন', 'Delete it all in 7 days')} onClose={() => open(null)}
            words={tr('আপনার সব খামার, সব লেখা, ছবি, নাম ও ফোন নম্বর ৭ দিন পরে মুছে যাবে, আর সব কর্মীর প্রবেশ বন্ধ হবে। রাখতে চাইলে আগে রিপোর্টের পাতা থেকে নামিয়ে নিন। ৭ দিনের মধ্যে ফেরানো যায়।', 'All your farms, entries, photos, names and phone numbers go after 7 days, and no worker can come in any more. To keep a copy, download it first from the page of the reports. Within 7 days you can call it off.')}
            onYes={async () => {
                await call('POST', 'account/leave', { on: true });
                await reload();
            }} />
    );
}

/** Every build has its own name, and the one that runs here says which it is. */
const webIs = /-([\w-]{8})\.js/.exec(import.meta.url)?.[1] ?? 'dev';

/** Help (F143): answers to common questions, the support, and the 24 hours in which the support may look. The message to the support names the version and nothing of the farm. */
function HelpPanel() {
    const { s, tell } = useFarm();
    const [until, setUntil] = useState(s.support_until ?? null);
    const [busy, setBusy] = useState(false);
    const owner = s.me.role === 'owner';
    const answers = Core.lessons().find((g) => g.topic === 'app')?.lessons ?? [];
    if (!owner && !s.help && !answers.length) return null;
    const let_ = async (on: boolean) => {
        setBusy(true);
        try {
            setUntil((await call<{ until: number | null }>('POST', 'support', { on })).until);
        } catch (e) {
            if (!(e instanceof Trouble)) throw e;
            tell(e.message);
        }
        setBusy(false);
    };
    const clock = until && Say.clock(new Date((until + 6 * 3600) * 1000).toISOString().slice(11, 16));
    return (
        <Panel title={tr('সাহায্য', 'Help')}>
            {answers.map((l) => <Taught key={l.id} lesson={l} />)}
            <div className="settings">
                {s.help && (
                    <div>
                        <a className="button quiet" href={`https://wa.me/${s.help.replace('+', '')}?text=${encodeURIComponent(tr(`সাহায্য দরকার। ওয়েব, সংস্করণ ${webIs}`, `I need help. Web, version ${webIs}`))}`} target="_blank" rel="noreferrer"><Pic name="ui/phone" size={20} />{tr('WhatsApp-এ সাপোর্টকে লিখুন', 'Write to the support on WhatsApp')}</a>
                        <p className="hint">{tr('বার্তায় শুধু পাতার সংস্করণ থাকে, খামারের কোনো তথ্য নয়।', 'The message names the version of the page and nothing of your farm.')}</p>
                    </div>
                )}
                {owner && (
                    <div>
                        <Button icon="ui/lock-key" disabled={busy} onClick={() => void let_(!until)}>{until ? tr('সাপোর্টের দেখা এখনই বন্ধ করুন', 'End the look of the support now') : tr('সাপোর্টকে ২৪ ঘণ্টা দেখতে দিন', 'Let the support look for 24 hours')}</Button>
                        {until && <p>{tr(`আগামীকাল ${clock} পর্যন্ত দেখতে পারবে।`, `It may look until ${clock} tomorrow.`)}</p>}
                        <p className="hint">{tr('সাপোর্ট শুধু দেখতে পারে: শেড, ব্যাচ আর কোন লেখা কেন আটকেছে। টাকা, দর, ক্রেতার নাম ও ফোন নম্বর দেখতে পায় না। কে কখন দেখল তা কাজের ইতিহাসে থাকে।', 'The support can only look: houses, batches and why an entry was stopped. It sees no money, no price, no name of a buyer and no phone number. That it looked stands in the history.')}</p>
                    </div>
                )}
            </div>
        </Panel>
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

type FarmRow = { person: number; name: string; sample: boolean; role: string; here: boolean; birds?: number; batches?: number; day?: { dead: number; milk_ml: number; eggs: number; feed_g: number }; month?: { cost_p: number; income_p: number }; year?: { batches: number; fcr_x100: number | null; death_x10: number | null; profit_p?: number } };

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
    const practise = async () => {
        setBusy(true);
        try {
            await enterFarm((await call<{ person: number }>('POST', 'farms/sample')).person);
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
        [tr('১২ মাসে শেষ হওয়া ব্যাচ', 'Batches finished in 12 months'), (f) => (f.year?.batches ? Say.number(f.year.batches) : null)],
        [tr('সেগুলোর গড় FCR', 'Their average FCR'), (f) => (f.year?.fcr_x100 ? Say.fixed(f.year.fcr_x100, 2) : null)],
        [tr('সেগুলোর গড় মৃত্যু', 'Their average deaths'), (f) => (f.year && f.year.death_x10 !== null ? `${Say.fixed(f.year.death_x10, 1)}%` : null)],
        [tr('১২ মাসের লাভ-ক্ষতি', 'Profit of 12 months'), (f) => (f.year?.profit_p !== undefined ? Say.taka(f.year.profit_p) : null)],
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
            {s.me.role === 'owner' && farms.got && !list.some((f) => f.sample) && (
                <Panel title={tr('নমুনা খামারে চর্চা', 'Try things out in a sample farm')} under={tr('বানানো তথ্যে ভরা একটি খামার, যেখানে ইচ্ছামতো লিখে দেখা যায়। পরে এক চাপে মুছে ফেলবেন।', 'A farm full of invented work, where you can write what you like. One press throws it away again.')}>
                    <div className="buttons"><Button icon="ui/eye" disabled={busy} onClick={() => void practise()}>{tr('নমুনা খামার খুলুন', 'Open a sample farm')}</Button></div>
                </Panel>
            )}
        </div>
    );
}

/** The key of the session belongs to one farm, so everything on the page is brought anew. */
async function enterFarm(person: number) {
    await call('POST', 'farms/switch', { person });
    location.reload();
}

function NewFarmForm() {
    const { s } = useFarm();
    const open = useOpen();
    const [name, setName] = useState('');
    const [kinds, setKinds] = useState<string[]>([]);
    const panel = kinds.includes('desk');
    return (
        <Drawer title={tr('নতুন খামার', 'New farm')} under={tr('এর হিসাব আলাদা থাকবে', 'It has books of its own')} icon="ui/house-line" onClose={() => open(null)}>
            <Form go={tr('খামার খুলুন', 'Open the farm')} ready={name.trim() !== '' && kinds.length > 0} onDone={() => open(null)} save={async () => enterFarm((await call<{ person: number }>('POST', 'farms', { name: name.trim(), kinds })).person)}>
                <TextField title={tr('খামারের নাম', 'Name of the farm')} value={name} onChange={setName} maxLength={160} />
                {s.may_desk && <Pick<boolean> title={tr('কী খুলছেন?', 'What do you open?')} chosen={[panel]} onPick={(p) => setKinds(p ? ['desk'] : [])} choices={[{ value: false, words: tr('খামার', 'A farm'), icon: 'farm/shed' }, { value: true, words: Core.kind('desk').name, icon: Core.kind('desk').icon }]} />}
                {panel ? <p className="hint">{tr('যে খামারিরা অনুমতি দেবেন, তাদের খামার এখানে এক জায়গায় দেখবেন।', 'The farms of those who allow it stand here in one place.')}</p> : <KindsPick chosen={kinds} onPick={(k) => setKinds(kinds.includes(k) ? kinds.filter((x) => x !== k) : [...kinds, k])} />}
            </Form>
        </Drawer>
    );
}
