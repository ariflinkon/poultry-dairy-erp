import { useState } from 'react';
import { Core, Say, Units, tr } from '../core';
import { EntryForm, WriteButton } from '../entryform';
import { call, Trouble, url, useFarm, type Party } from '../farm';
import { Band, Button, cx, DayField, Drawer, Empty, Failed, Form, Loading, NumberField, Panel, Pick, useOpen, useServer } from '../parts';
import { Photos } from '../Photos';
import { Link } from '../route';
import { SendText, type PartyLine } from './Books';
import { Gone } from './FarmPages';

const ages = () => [['to30', tr('৩০ দিনের মধ্যে', 'Up to 30 days')], ['to60', tr('৩১–৬০ দিন', '31–60 days')], ['to90', tr('৬১–৯০ দিন', '61–90 days')], ['over90', tr('৯০ দিনের বেশি', 'Over 90 days')]] as ['to30' | 'to60' | 'to90' | 'over90', string][];
const over = (p: Party) => p.credit_limit_p != null && (p.owes_us_p ?? 0) > p.credit_limit_p;

/** Who owes us since when, and whom we owe, the largest first (F095, F106). */
export function PartiesPart() {
    const { s } = useFarm();
    const all = s.parties ?? [];
    const by = (k: 'owes_us_p' | 'we_owe_p') => all.filter((p) => (p[k] ?? 0) !== 0).sort((a, b) => b[k]! - a[k]!);
    const ours = by('owes_us_p'), theirs = by('we_owe_p'), rest = all.filter((p) => !p.owes_us_p && !p.we_owe_p);
    const sum = (l: Party[], k: 'owes_us_p' | 'we_owe_p') => l.reduce((a, p) => a + p[k]!, 0);
    const kind = (p: Party) => Core.word('party', p.kind);
    if (!all.length) return <Panel><Empty icon="ui/handshake" title={tr('কারও নাম লেখা নেই', 'No names yet')} words={tr('বাকিতে কিনলে বা বেচলে নামটি এখানে আসবে।', 'When you buy or sell on credit the name comes here.')} /></Panel>;
    return (
        <>
            <div className="columns debts">
                <Panel title={tr(`আমরা পাব ${Say.taka(sum(ours, 'owes_us_p'))}`, `We get ${Say.taka(sum(ours, 'owes_us_p'))}`)} under={tr('বাকি কত দিনের পুরোনো', 'How old the debts are')} action={<WriteButton type="debt.pay" given={{ way: 'receive' }} icon="ui/coins">{tr('টাকা পেলাম', 'We got money')}</WriteButton>}>
                    {!ours.length ? <p className="hint">{tr('কারও কাছে পাওনা নেই।', 'Nobody owes the farm.')}</p> : (
                        <div className="scroll">
                            <table className="table">
                                <thead><tr><th>{tr('নাম', 'Name')}</th>{ages().map(([k, w]) => <th key={k}>{w}</th>)}<th>{tr('মোট', 'All')}</th></tr></thead>
                                <tbody>
                                    {ours.map((p) => (
                                        <tr key={p.id}>
                                            <th scope="row"><Link to={`/party/${p.id}`}>{p.name}</Link><small>{kind(p)}</small></th>
                                            {ages().map(([k]) => <td key={k} className={cx(k === 'over90' && (p.age?.[k] ?? 0) > 0 && 'watch')}>{p.age?.[k] ? Say.about(p.age[k]) : '–'}</td>)}
                                            <td><b>{Say.taka(p.owes_us_p!)}</b>{over(p) && <small className="watch">{tr(`সীমা ${Say.taka(p.credit_limit_p!)}`, `limit ${Say.taka(p.credit_limit_p!)}`)}</small>}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </Panel>
                <Panel title={tr(`আমরা দেব ${Say.taka(sum(theirs, 'we_owe_p'))}`, `We owe ${Say.taka(sum(theirs, 'we_owe_p'))}`)} action={<WriteButton type="debt.pay" given={{ way: 'give' }} icon="ui/coins">{tr('টাকা দিলাম', 'We paid')}</WriteButton>}>
                    {!theirs.length ? <p className="hint">{tr('খামারের কোনো দেনা নেই।', 'The farm owes nobody.')}</p> : (
                        <table className="table"><tbody>{theirs.map((p) => <tr key={p.id}><th scope="row"><Link to={`/party/${p.id}`}>{p.name}</Link><small>{kind(p)}</small></th><td><b>{Say.taka(p.we_owe_p!)}</b></td></tr>)}</tbody></table>
                    )}
                </Panel>
            </div>
            {rest.length > 0 && <Panel title={tr('বাকি নেই', 'Nothing open')}><p className="names">{rest.map((p) => <Link key={p.id} to={`/party/${p.id}`}>{p.name}<small>{kind(p)}</small></Link>)}</p></Panel>}
        </>
    );
}

/** The book of one dealer or buyer, line by line, with what was open after each. */
export function PartyPage({ id }: { id: string }) {
    const { s, can, tell, birds } = useFarm();
    const open = useOpen();
    const p = s.parties?.find((x) => x.id === id);
    const { got, wrong, again } = useServer(() => call<{ lines: PartyLine[] }>('GET', `books/party?party=${id}`), [id, s]);
    if (!p || !can('see.debts')) return <Gone />;
    const owes = p.owes_us_p ?? 0, owe = p.we_owe_p ?? 0;
    const change = Object.fromEntries((['id', 'kind', 'name', 'phone', 'credit_limit_p'] as const).filter((k) => p[k] != null).map((k) => [k, p[k]]));
    let now = 0;
    const lines = (got?.lines ?? []).map((l) => ({ ...l, after: (now += l.p) })).reverse();
    return (
        <div className="page">
            <nav className={cx('tabs', birds && 'yolk')}><Link to="/debts">{tr('দেনা-পাওনায় ফিরুন', 'Back to the debts')}</Link></nav>
            <Band dairy={!birds} icon="ui/user-circle" title={p.name} under={[Core.word('party', p.kind), p.phone && Say.digits(p.phone)].filter(Boolean).join(', ')}
                actions={
                    <>
                        {p.kind === 'buyer' && <a className="button quiet" href={url(`api/v1/papers/bill/${id}?month=${s.today.slice(0, 7)}`)} target="_blank" rel="noreferrer">{tr('এই মাসের বিল (PDF)', 'Bill of this month (PDF)')}</a>}
                        <WriteButton type="party.save" given={change} icon="ui/pencil-simple-line">{tr('নাম, ফোন ও সীমা', 'Name, phone and limit')}</WriteButton>
                        <WriteButton type="debt.open" given={{ party_id: id }} icon="ui/clock-counter-clockwise">{tr('আগের বাকি লিখুন', 'A debt from before')}</WriteButton>
                        {(owes > 0 || owe > 0) && <WriteButton type="debt.pay" kind="main" icon="ui/coins" given={{ party_id: id, way: owe > owes ? 'give' : 'receive' }}>{owe > owes ? tr('টাকা দিলাম', 'We paid') : tr('টাকা পেলাম', 'We got money')}</WriteButton>}
                    </>
                }>
                {(owes !== 0 || owe !== 0) && (
                    <dl className="facts">
                        {owes !== 0 && <div><dt>{tr('আমরা পাব', 'We get')}</dt><dd>{Say.taka(owes)}</dd></div>}
                        {owe !== 0 && <div><dt>{tr('আমরা দেব', 'We owe')}</dt><dd>{Say.taka(owe)}</dd></div>}
                        {p.age && ages().map(([k, w]) => (p.age![k] ? <div key={k}><dt>{w}</dt><dd>{Say.about(p.age![k])}</dd></div> : null))}
                    </dl>
                )}
            </Band>
            <div className="columns wide-left">
                <Panel title={tr('লেনদেনের খাতা', 'Line by line')}>
                    {wrong ? <Failed trouble={wrong} again={again} /> : !got ? <Loading /> : !lines.length ? <p className="hint">{tr('এখনও কোনো লেনদেন নেই।', 'Nothing yet.')}</p> : (
                        <div className="scroll">
                            <table className="table">
                                <thead><tr><th>{tr('কী', 'What')}</th><th>{tr('দিন', 'Day')}</th><th>{tr('আমাদের পক্ষে', 'For us')}</th><th>{tr('তাদের পক্ষে', 'For them')}</th><th>{tr('এর পরে বাকি', 'Open after it')}</th></tr></thead>
                                <tbody>
                                    {lines.map((l, i) => (
                                        <tr key={i}>
                                            <th scope="row">{Core.entry(l.type, {}).title}{l.item && <small>{l.item}</small>}</th>
                                            <td>{Say.date(l.on)}</td><td>{l.p > 0 ? Say.taka(l.p) : ''}</td><td>{l.p < 0 ? Say.taka(-l.p) : ''}</td>
                                            <td>{l.after === 0 ? tr('শোধ', 'even') : <>{Say.taka(Math.abs(l.after))}<small>{l.after > 0 ? tr('আমরা পাব', 'we get') : tr('আমরা দেব', 'we owe')}</small></>}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </Panel>
                <div className="stack">
                    {owes > 0 && <Panel title={tr('ভদ্রভাবে মনে করিয়ে দিন', 'A polite reminder')} under={tr('আপনার নিজের WhatsApp থেকে আপনি পাঠাবেন', 'You send it from your own WhatsApp')}><SendText text={Core.reminder(p)} tell={tell} />{p.phone && <AutoRemind party={id} name={p.name} />}</Panel>}
                    {owes > 0 && owe > 0 && Core.formMay('debt.offset') && <Panel title={tr('পাওনা ও দেনা দুটোই আছে', 'There are debts on both sides')}><Button icon="ui/arrows-clockwise" onClick={() => open(<EntryForm type="debt.offset" given={{ party_id: id, amount_p: Math.min(owes, owe) }} />)}>{tr('পাওনা দিয়ে দেনা কাটুন', 'Set one against the other')}</Button></Panel>}
                    {s.files && <Photos field="about_id" id={id} />}
                </div>
            </div>
        </div>
    );
}

/** A reminder that the server sends by itself, in the name of the farm. Only there when the super admin has turned such a channel on. */
function AutoRemind({ party, name }: { party: string; name: string }) {
    const { s, tell, reload } = useFarm();
    const [sure, setSure] = useState<'sms' | 'whatsapp' | null>(null);
    const [busy, setBusy] = useState(false);
    // The same press, sent again after a lost answer, is one message.
    const [id] = useState(() => crypto.randomUUID());
    const list = (['sms', 'whatsapp'] as const).flatMap((c) => (s.channels?.[c] ? [{ c, ...s.channels[c] }] : []));
    if (!list.length) return null;
    const send = async (channel: string) => {
        setBusy(true);
        try {
            const got = await call<{ state: string }>('POST', 'messages', { id, channel, party_id: party });
            tell(got.state === 'test' ? tr('পরীক্ষা: বার্তা সত্যি যায়নি', 'A test: nothing went out') : tr('পাঠানো হয়েছে', 'Sent'));
            void reload();
        } catch (e) {
            if (!(e instanceof Trouble)) throw e;
            tell(e.message);
        }
        setBusy(false);
        setSure(null);
    };
    const word = (c: string) => (c === 'sms' ? tr('SMS করে মনে করান', 'Remind by SMS') : tr('WhatsApp-এ নিজে পাঠাক', 'Send on WhatsApp by itself'));
    return (
        <div className="buttons">
            {sure === null ? list.map((x) => <Button key={x.c} icon="ui/bell" disabled={x.left === 0} onClick={() => setSure(x.c)}>{word(x.c)}{x.left !== null && ` (${tr('বাকি', 'left')} ${Say.number(x.left)})`}</Button>) : (
                <>
                    <p>{tr(`${name}-কে খামারের নামে একটি ছোট বার্তা যাবে: কত টাকা বাকি, সুবিধামতো দিতে অনুরোধ।`, `One short message goes to ${name} in the name of your farm: how much is open, and please pay when it suits.`)}</p>
                    <Button kind="main" disabled={busy} onClick={() => void send(sure)}>{tr('পাঠান', 'Send')}</Button>
                    <Button onClick={() => setSure(null)}>{tr('থাক', 'No')}</Button>
                </>
            )}
        </div>
    );
}

/** The milk of one round to all houses (F103). The usual amount stands there; only what is different is touched. */
export function MilkRoundForm() {
    const { s, write } = useFarm();
    const open = useOpen();
    const [day, setDay] = useState(s.today);
    const [session, setSession] = useState<'am' | 'pm'>(() => (new Date(Date.now() + 6 * 36e5).getUTCHours() < 12 ? 'am' : 'pm'));
    const [other, setOther] = useState<Record<string, number | null>>({});
    const houses = Core.records('customer').map((r) => r.record).filter((r) => r.open) as unknown as { id: string; party_id: string; am_ml: number; pm_ml: number; price_p: number }[];
    const usual = (h: (typeof houses)[number]) => h[`${session}_ml`];
    const ml = (h: (typeof houses)[number]) => (h.id in other ? (other[h.id] ?? 0) : usual(h));
    const sum = houses.reduce((a, h) => a + ml(h), 0);
    const save = async () => void (await write({ type: 'milk.round', day, data: { session, lines: houses.map((h) => ({ party_id: h.party_id, ml: ml(h), price_p: h.price_p })) } }));
    return (
        <Drawer dairy title={tr('বাড়ি বাড়ি দুধ', 'Milk round')} under={tr(`মোট ${Units.litre(sum)}`, `${Units.litre(sum)} in all`)} icon="farm/milk-can" onClose={() => open(null)}>
            <Form ready={sum > 0} onDone={() => open(null)} save={save}>
                <Pick chosen={[session]} onPick={(x) => { setSession(x); setOther({}); }} choices={[{ value: 'am', words: tr('সকাল', 'Morning'), icon: 'ui/sun' }, { value: 'pm', words: tr('বিকাল', 'Evening'), icon: 'ui/moon-stars' }]} />
                {(s.animals ?? []).some((a) => Core.holds('milk', day, { animal: a.id }).length > 0) && <p className="question">{tr('কোনো গাভীর ওষুধের মেয়াদ চলছে। তার দুধ যেন এই পাত্রে না থাকে।', 'A cow is under a medicine. Her milk must not be in this can.')}</p>}
                <div className="asks">
                    {houses.map((h) => <NumberField key={h.id + session} title={s.parties?.find((p) => p.id === h.party_id)?.name ?? ''} unit={tr('লিটার', 'litres')} places={3} value={h.id in other ? other[h.id] : usual(h)} onChange={(v) => setOther({ ...other, [h.id]: v })} hint={ml(h) !== usual(h) ? tr(`রোজ ${Units.litre(usual(h))}`, `usually ${Units.litre(usual(h))}`) : undefined} />)}
                </div>
                <DayField title={tr('কোন দিন', 'Which day')} day={day} onChange={setDay} />
            </Form>
        </Drawer>
    );
}
