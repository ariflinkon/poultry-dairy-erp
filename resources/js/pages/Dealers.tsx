import { useState } from 'react';
import { Core, Say, tr, type Client, type CompareLine } from '../core';
import { call, planOf, useFarm, type Batch, type Grant } from '../farm';
import { WriteButton } from '../entryform';
import { Ask, Band, Button, cx, Drawer, Empty, Field, Form, Line, Panel, Pic, Pick, TextField, useOpen } from '../parts';
import { go, Link } from '../route';
import { partyEntry, partyId, useWith, WithField } from '../trade';
import { RecordDrawer, SendText } from './Books';
import { Gone } from './FarmPages';

/** The figures of the farmer and of the company beside each other (F121). */
export function ContractTable({ rows, settled }: { rows: CompareLine[]; settled: boolean }) {
    if (!rows.length) return null;
    return (
        <div>
            <h3>{settled ? tr('আপনার হিসাব ও কোম্পানির হিসাব', 'Your figures and theirs') : tr('আজ পর্যন্ত আপনার হিসাব', 'By your book until today')}</h3>
            <div className="scroll">
                <table className="table">
                    <thead><tr><th /><th>{tr('আপনার', 'Yours')}</th>{settled && <><th>{tr('কোম্পানির', 'Theirs')}</th><th>{tr('কোম্পানি ধরেছে', 'The company says')}</th></>}</tr></thead>
                    <tbody>{rows.map((r) => <tr key={r.name}><th scope="row">{r.name}</th><td>{r.ours ?? '–'}</td>{settled && <><td>{r.theirs ?? '–'}</td><td className={cx(r.difference && 'watch')}>{r.difference}</td></>}</tr>)}</tbody>
                </table>
            </div>
        </div>
    );
}

/** Whom the farmer lets look into the farm, what they see and what they wrote (F123). */
export function GrantsPart() {
    const { s, reload } = useFarm();
    const open = useOpen();
    const all = s.grants ?? [];
    const add = <Button kind="main" icon="ui/plus" onClick={() => open(<GrantForm />)}>{tr('একজনকে দেখতে দিন', 'Let somebody look')}</Button>;
    if (!all.length) {
        return (
            <Panel>
                <Empty icon="ui/eye" title={tr('এখন কেউ দেখতে পারেন না', 'Nobody may look now')} words={tr('ডিলার বা কোম্পানিকে শুধু সেটুকু দেখান যেটুকু আপনি চান। যেকোনো সময় বন্ধ করা যায়।', 'Show a dealer or a company only what you want to. You can end it at any time.')}>{add}</Empty>
            </Panel>
        );
    }
    const end = (g: Grant) =>
        open(<Ask alarm title={tr(`${g.name}: দেখা বন্ধ করবেন?`, `End the look of ${g.name}?`)} words={tr('এখনই বন্ধ হবে, তিনি আর কিছু দেখবেন না।', 'It ends at once, and they see nothing more.')} yes={tr('বন্ধ করুন', 'End it')} onClose={() => open(null)}
            onYes={async () => { await call('POST', 'grants/end', { id: g.id }); await reload(); }} />);
    const parts = Core.grantParts();
    return (
        <>
            <Panel action={add}>
                <div className="scroll">
                    <table className="table books">
                        <thead><tr><th>{tr('কে', 'Who')}</th><th className="left">{tr('কী দেখেন', 'What they see')}</th><th>{tr('কত দিন', 'Until')}</th><th /></tr></thead>
                        <tbody>
                            {all.map((g) => (
                                <tr key={g.id}>
                                    <td className="what"><Pic name={g.taken ? 'ui/storefront' : 'ui/clock-counter-clockwise'} size={28} /><span>{g.name}<small>{g.taken ?? tr('লিঙ্কটি এখনও খোলেননি', 'has not opened the link yet')}</small></span></td>
                                    <td className="left wrap">{parts.filter((p) => g.sees.includes(p.id)).map((p) => p.title).join(', ')}</td>
                                    <td>{g.until ? Say.date(g.until) : tr('আপনি বন্ধ করা পর্যন্ত', 'until you end it')}</td>
                                    <td><span className="row-buttons"><Button onClick={() => open(<GrantForm grant={g} />)}>{tr('বদলান', 'Change')}</Button><Button onClick={() => end(g)}>{tr('বন্ধ করুন', 'End it')}</Button></span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Panel>
            {all.filter((g) => g.notes.length > 0).map((g) => (
                <Panel key={g.id} title={tr(`${g.name} যা লিখেছেন`, `What ${g.name} wrote`)}>
                    <ul className="list">{g.notes.map((n, i) => { const l = Core.grantNote(n); return <Line key={i} icon={l.icon} title={l.title} under={l.under} value={l.value} />; })}</ul>
                </Panel>
            ))}
        </>
    );
}

function GrantForm({ grant }: { grant?: Grant }) {
    const { s, write, reload, tell } = useFarm();
    const open = useOpen();
    const [who, setWho] = useWith(grant?.party_id ?? null);
    const [sees, setSees] = useState(grant?.sees ?? ['flocks', 'feed']);
    const [until, setUntil] = useState(grant?.until ?? '');
    const [made, setMade] = useState<string | null>(null);
    const [id] = useState(() => grant?.id ?? crypto.randomUUID());
    const parts = Core.grantParts();
    const close = () => { open(null); if (made) void reload(); };
    const title = grant ? grant.name : tr('দেখতে দিন', 'Let somebody look');
    if (made) {
        return (
            <Drawer title={title} icon="ui/eye" onClose={close}>
                <div className="form-fields made"><p className="hint">{tr('এই লিঙ্ক আর দেখানো হবে না, এখনই পাঠিয়ে দিন।', 'This link is not shown again. Send it now.')}</p><SendText text={made} tell={tell} /></div>
            </Drawer>
        );
    }
    const save = async () => {
        const people = partyEntry(who, 'dealer');
        if (people.length) await write(people);
        const got = await call<{ url?: string }>('POST', 'grants', { id, party_id: partyId(who), sees: parts.map((p) => p.id).filter((p) => sees.includes(p)), until: until || null });
        if (got.url) setMade(tr(`আমার খামারের তথ্য দেখতে এই লিঙ্ক খুলুন। ৭ দিনের মধ্যে একবার খোলা যাবে।\n${got.url}`, `Open this link to look at my farm. It opens once, within 7 days.\n${got.url}`));
        else { await reload(); open(null); }
    };
    return (
        <Drawer title={title} icon="ui/eye" onClose={close}>
            <Form save={save} onDone={() => {}} ready={partyId(who) !== null && sees.length > 0} go={grant ? undefined : tr('লিঙ্ক বানান', 'Make the link')}>
                {!grant && <WithField kind="dealer" must chosen={who} onChange={setWho} />}
                <fieldset className="pick">
                    <legend className="field-title">{tr('কী কী দেখবেন', 'What they see')}</legend>
                    {parts.map((p) => (
                        <label key={p.id} className="check-line">
                            <input type="checkbox" checked={sees.includes(p.id)} onChange={() => setSees(sees.includes(p.id) ? sees.filter((x) => x !== p.id) : [...sees, p.id])} />
                            <span><b>{p.title}</b><small>{p.about}</small></span>
                        </label>
                    ))}
                </fieldset>
                <p className="hint">{tr('আপনার লাভ, অন্য ডিলারের হিসাব, অন্য ক্রেতার দাম কখনো দেখানো হয় না।', 'Your profit, other dealers and the prices of other buyers are never shown.')}</p>
                <Field title={tr('কত দিন পর্যন্ত', 'Until which day')} hint={until ? Say.when(until) : tr('না দিলে আপনি বন্ধ করা পর্যন্ত', 'Without a day, until you end it')}>
                    <input type="date" min={s.today} value={until} onChange={(e) => setUntil(e.target.value)} />
                </Field>
            </Form>
        </Drawer>
    );
}

const add = () => tr('নতুন খামার যোগ করুন', 'Add a farm');

/** The farms that let this dealer or company look, the one that needs a call first at the top (F122). */
export function ClientsPage() {
    const { can } = useFarm();
    const open = useOpen();
    const [text, setText] = useState('');
    const all = Core.clients();
    const wanted = text.trim().toLowerCase();
    const shown = all.filter((c) => !wanted || [c.name, c.upazila, c.district].some((x) => x?.toLowerCase().includes(wanted)));
    const take = can('people') && <Button kind="main" icon="ui/plus" onClick={() => open(<TakeForm />)}>{add()}</Button>;
    const debts = all.some((c) => c.debt), birds = all.reduce((n, c) => n + (c.batches ?? []).reduce((m, b) => m + b.left, 0), 0), owed = all.reduce((n, c) => n + (c.owes_us_p ?? 0), 0);
    return (
        <div className="page">
            <Band title={tr('খামারিরা', 'Farmers')} icon="farm/shed" under={all.length ? tr(`${Say.number(all.length)}টি খামার দেখতে পারেন`, `You may look at ${all.length} farms`) : undefined} actions={take}>
                {all.length > 0 && (
                    <dl className="facts">
                        <div><dt>{tr('এখন আছে', 'Birds now')}</dt><dd>{Say.number(birds)}</dd></div>
                        <div><dt>{tr('আগে খোঁজ নেবেন', 'To call first')}</dt><dd>{Say.number(all.filter((c) => c.soon).length)}</dd></div>
                        {debts && <div><dt>{tr('মোট পাবেন', 'They owe in all')}</dt><dd>{Say.taka(owed)}</dd></div>}
                    </dl>
                )}
            </Band>
            <Panel action={all.length > 8 ? <input type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder={tr('নাম বা উপজেলা', 'Name or upazila')} aria-label={tr('খামার খুঁজুন', 'Find a farm')} /> : undefined}>
                {!all.length ? (
                    <Empty icon="farm/shed" title={tr('এখনও কোনো খামার যোগ হয়নি', 'No farm yet')} words={tr('খামারি নিজের অ্যাপে "ডিলার বা কোম্পানিকে দেখতে দিন" থেকে লিঙ্ক পাঠাবেন। সেই লিঙ্ক এখানে দিন।', 'The farmer sends a link from “Let a dealer or a company look” in their app. Put that link here.')}>{take}</Empty>
                ) : (
                    <div className="scroll">
                        <table className="table books">
                            <thead><tr><th>{tr('খামার', 'Farm')}</th><th className="left">{tr('ব্যাচ', 'Batches')}</th><th>{tr('খাদ্য', 'Feed')}</th><th>{tr('তোলার দিন', 'Lifting')}</th>{debts && <th>{tr('দেনা-পাওনা', 'Debts')}</th>}<th /></tr></thead>
                            <tbody>{shown.map((c) => <ClientRow key={c.id} c={c} debts={debts} />)}</tbody>
                        </table>
                        {!shown.length && <p className="hint">{tr('এই নামে কোনো খামার নেই।', 'No farm of this name.')}</p>}
                    </div>
                )}
            </Panel>
        </div>
    );
}

function ClientRow({ c, debts }: { c: Client; debts: boolean }) {
    const sells = (c.batches ?? []).flatMap((b) => b.sell_on ?? []).sort()[0];
    return (
        <tr>
            <td className="what"><Pic name={c.batches?.length ? Core.kind(c.batches[0].kind).icon : 'farm/shed'} size={28} /><span><Link to={`/client/${c.id}`}>{c.name}</Link><small>{[c.upazila, c.district].filter(Boolean).join(', ')}</small></span></td>
            <td className="left">{(c.batches ?? []).map((b) => <div key={b.id}>{tr(`${Say.number(b.left)}টি, ${Say.days(b.age_days)}`, `${Say.number(b.left)}, ${Say.days(b.age_days)}`)}{b.fcr_x100 != null && `, FCR ${Say.fixed(b.fcr_x100, 2)}`}</div>)}</td>
            <td className={cx(c.feed?.days != null && c.feed.days <= 3 && 'watch')}>{c.feed_words}</td>
            <td>{sells && Say.when(sells)}</td>
            {debts && <td><b>{c.debt}</b></td>}
            <td><span className="row-buttons"><WriteButton type="visit.save" icon="ui/note-pencil" given={{ grant_id: c.id, ...(c.batches?.length === 1 ? { flock: c.batches[0].name } : {}) }}>{tr('পরিদর্শন', 'Visit')}</WriteButton></span></td>
        </tr>
    );
}

/** One farm, with what its farmer lets see and what this desk wrote about it. */
export function ClientPage({ id }: { id: string }) {
    const { can, reload } = useFarm();
    const open = useOpen();
    const c = Core.clients().find((x) => x.id === id);
    if (!c) return <Gone />;
    const given = { grant_id: id, ...(c.batches?.length === 1 ? { flock: c.batches[0].name } : {}) };
    const books = ['visit', 'lift'].flatMap((k) => Core.records(k)).filter((r) => r.record.grant_id === id).sort((a, b) => b.record.on.localeCompare(a.record.on));
    const leave = () =>
        open(<Ask alarm title={tr(`${c.name} আর দেখবেন না?`, `Stop looking at ${c.name}?`)} words={tr('আবার দেখতে হলে খামারিকে নতুন লিঙ্ক দিতে হবে।', 'To look again you need a new link from the farmer.')} yes={tr('হ্যাঁ, বাদ দিন', 'Yes, stop')} onClose={() => open(null)}
            onYes={async () => { await call('POST', 'grants/end', { id }); go('/clients'); await reload(); }} />);
    return (
        <div className="page">
            <Band title={c.name} icon="farm/shed" under={[c.upazila, c.district].filter(Boolean).join(', ')}
                actions={
                    <>
                        {can('people') && <Button icon="ui/x" onClick={leave}>{tr('এই খামার বাদ দিন', 'Stop looking')}</Button>}
                        <WriteButton type="lift.save" icon="ui/truck" given={given}>{tr('তোলার পরিকল্পনা', 'Plan to lift')}</WriteButton>
                        <WriteButton type="visit.save" kind="main" icon="ui/note-pencil" given={given}>{tr('পরিদর্শন লিখুন', 'Write a visit')}</WriteButton>
                    </>
                }>
                {(c.feed_words || c.debt) && (
                    <dl className="facts">
                        {c.feed_words && <div><dt>{tr('খাদ্য', 'Feed')}</dt><dd>{c.feed_words}</dd></div>}
                        {c.debt && <div><dt>{tr('দেনা-পাওনা', 'Debts')}</dt><dd>{c.debt}</dd></div>}
                    </dl>
                )}
            </Band>
            <div className="columns">
                <Panel title={tr('ব্যাচ', 'Batches')}>
                    {c.batches?.length ? <ul className="list">{c.batches.map((b) => <Line key={b.id} icon={Core.kind(b.kind).icon} title={b.name} under={b.words.join(', ')} />)}</ul> : <p className="hint">{tr('এখন দেখার মতো কোনো ব্যাচ নেই।', 'There is no batch to see now.')}</p>}
                </Panel>
                <Panel title={tr('এই খামার নিয়ে লেখা', 'Written about this farm')}>
                    {books.length ? <ul className="list">{books.map((r) => <Line key={r.record.id} icon={r.icon} title={r.under ?? r.title} value={r.value} onClick={() => open(<RecordDrawer kind={r.record.kind} id={r.record.id} />)} />)}</ul> : <p className="hint">{tr('এখনও কোনো পরিদর্শন বা তোলার পরিকল্পনা লেখা হয়নি।', 'No visit and no plan is written yet.')}</p>}
                </Panel>
            </div>
        </div>
    );
}

function TakeForm({ code = '' }: { code?: string }) {
    const { reload, tell } = useFarm();
    const open = useOpen();
    const [text, setText] = useState(code);
    return (
        <Drawer title={add()} icon="farm/shed" onClose={() => open(null)}>
            <Form go={tr('যোগ করুন', 'Add it')} ready={text.trim().length >= 40} onDone={() => open(null)} save={async () => {
                const got = await call<{ id: string }>('POST', 'grants/take', { code: text.trim() });
                await reload();
                tell(tr('খামার যোগ হয়েছে', 'The farm was added'));
                go(`/client/${got.id}`);
            }}>
                <p className="lead">{tr('খামারি যে লিঙ্ক পাঠিয়েছেন তা পুরোটা এখানে বসান। লিঙ্ক একবারই কাজ করে।', 'Paste the whole link that the farmer sent. It works once.')}</p>
                <TextField title={tr('খামারির লিঙ্ক', 'Link of the farmer')} value={text} onChange={setText} maxLength={300} />
            </Form>
        </Drawer>
    );
}

/** The link of a farmer, opened in the browser. */
export function JoinPage({ secret }: { secret: string }) {
    const { desk, can } = useFarm();
    const open = useOpen();
    const may = desk && can('people');
    return (
        <div className="page">
            <Band title={tr('একজন খামারি আপনাকে দেখতে দিয়েছেন', 'A farmer lets you look')} icon="ui/eye" />
            <Panel>
                <Empty icon="ui/storefront" title={may ? tr('খামারটি আপনার প্যানেলে যোগ করুন', 'Add the farm to your panel') : tr('এই লিঙ্ক ডিলার বা কোম্পানির প্যানেলে খোলে', 'This link opens in the panel of a dealer or a company')}
                    words={may ? tr('লিঙ্কটি একবারই কাজ করে।', 'The link works once.') : tr('"সব খামার" পাতা থেকে আপনার প্যানেলে যান বা নতুন প্যানেল খুলুন, তারপর লিঙ্কটি আবার খুলুন।', 'Go to your panel or open a new one on the page “All farms”, then open the link again.')}>
                    {may ? <Button kind="main" icon="ui/plus" onClick={() => open(<TakeForm code={secret} />)}>{tr('খামার যোগ করুন', 'Add the farm')}</Button> : <Button kind="main" icon="ui/squares-four" onClick={() => go('/farms')}>{tr('সব খামার', 'All farms')}</Button>}
                </Empty>
            </Panel>
        </div>
    );
}

/** On the first page of a desk: the farms that need a call soon. */
export function ClientsToday() {
    const all = Core.clients().filter((c) => c.soon);
    if (!all.length) return null;
    return (
        <Panel title={tr('আগে যাদের খোঁজ নেবেন', 'Call these first')} action={<Link className="more" to="/clients">{tr('সব খামারি', 'All farmers')}</Link>}>
            <ul className="list">{all.map((c) => <Line key={c.id} icon="farm/shed" title={c.name} under={[c.feed_words, ...(c.batches ?? []).flatMap((b) => (b.sell_on ? [tr(`${b.name} তোলা ${Say.when(b.sell_on)}`, `${b.name} lifting ${Say.when(b.sell_on)}`)] : []))].filter(Boolean).join(', ')} to={`/client/${c.id}`} />)}</ul>
        </Panel>
    );
}

/** The birds of a company go to it, or to somebody else for money (F120). */
export function CompanyPick({ name, value, onChange }: { name: string; value: boolean; onChange: (v: boolean) => void }) {
    return (
        <>
            <Pick<boolean> title={tr('কে নিচ্ছেন?', 'Who takes them?')} chosen={[value]} onPick={onChange} choices={[{ value: true, words: name, icon: 'ui/handshake' }, { value: false, words: tr('অন্য কেউ, দাম দিয়ে', 'Somebody else, for money'), icon: 'ui/coins' }]} />
            {value && <p className="hint">{tr('কোম্পানির মুরগিতে এখন কোনো দাম ধরা হয় না। টাকা আসবে চুক্তির হিসাব মেলালে।', 'No price is counted for birds of the company. The money comes when you settle the contract.')}</p>}
        </>
    );
}

/** The day on which this batch is to be sold, which a dealer may see when the farmer allows it. */
export function SellOnForm({ batch }: { batch: Batch }) {
    const { s, write } = useFarm();
    const open = useOpen();
    const [day, setDay] = useState(planOf(batch).sell_on ?? '');
    return (
        <Drawer title={tr('কবে বিক্রি করবেন', 'When you want to sell')} under={batch.name} icon="ui/calendar-blank" onClose={() => open(null)}>
            <Form onDone={() => open(null)} save={async () => void (await write({ type: 'batch.set', data: { batch_id: batch.id, plan: { sell_on: day || null } } }))}>
                <Field title={tr('দিন', 'Day')} hint={day ? Say.when(day) : tr('খালি রাখলে কোনো দিন ঠিক নেই', 'Empty means that no day is set')}><input type="date" min={s.today} value={day} onChange={(e) => setDay(e.target.value)} /></Field>
                <p className="hint">{tr('ডিলার বা কোম্পানি এটি দেখবেন শুধু আপনি অনুমতি দিলে।', 'A dealer or a company sees it only if you allow it.')}</p>
            </Form>
        </Drawer>
    );
}
