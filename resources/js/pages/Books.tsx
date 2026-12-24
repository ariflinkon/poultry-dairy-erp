import { useState, type ReactNode } from 'react';
import { Core, Say, Units, tr, type BookRecord, type Json, type ShelfBook } from '../core';
import { animalIcon, animalName, call, useFarm, type Sensor } from '../farm';
import { EntryForm, WriteButton } from '../entryform';
import { Ask, Band, Button, cx, Drawer, Empty, Failed, Form, Line, Loading, NumberField, Panel, Pic, Pick, TextField, useOpen, useServer } from '../parts';
import { Photos } from '../Photos';
import { Link, usePath } from '../route';
import { MilkRoundForm, PartiesPart } from './Debts';
import { AntibioticsPart, MedicinesPart, VaccinesPart, VetLinksPart } from './Health';
import { MixPart, StockPart } from './Store';
import { ContractTable, GrantsPart } from './Dealers';
import { Gone } from './FarmPages';

export type Shelf = 'health' | 'safety' | 'store' | 'money' | 'clients' | 'staff' | 'office';
export const shelfPath = (shelf: Shelf) => ({ money: '/debts', clients: '/visits', office: '/papers' } as Partial<Record<Shelf, string>>)[shelf] ?? `/${shelf}`;
export const shelfIcons: Record<Shelf, string> = { health: 'ui/first-aid-kit', safety: 'ui/lock-key', store: 'farm/feed-sack', money: 'ui/handshake', clients: 'ui/note-pencil', staff: 'ui/users-three', office: 'ui/file-text' };

/** The shelves of this person on this farm. Health always; the easy mode keeps the rest away until it is turned on. */
export function useShelves(): { shelf: Shelf; title: string; books: ShelfBook[] }[] {
    const { has } = useFarm();
    return Core.shelves()
        .map((s) => ({ ...s, shelf: s.shelf as Shelf, books: s.shelf === 'money' && !has('money') ? s.books.filter((b) => b.book === 'parties') : s.books }))
        .filter((s) => s.books.length > 0 && (['health', 'clients', 'staff'].includes(s.shelf) || s.shelf === 'money' || has(s.shelf)));
}

type Part = { at: string; words: string; icon: string; page: ReactNode };

/** One shelf: a tab for each of its books, and the book as a table. */
export function ShelfPage({ shelf, at }: { shelf: Shelf; at?: string }) {
    const { s, can, birds, setting } = useFarm();
    const mine = useShelves().find((x) => x.shelf === shelf);
    const path = usePath();
    if (!mine) return <Gone />;
    // The routine care of the herd is only written; it stands afterwards among the medicines.
    const care = mine.books.find((b) => b.book === 'care');
    const parts: Part[] = [
        ...mine.books.filter((b) => b !== care).map((b) => ({ at: b.book, words: b.title, icon: b.icon, page: bookPart(b) })),
        ...(shelf === 'health' && can('see.health') ? [{ at: 'antibiotics', words: tr('অ্যান্টিবায়োটিক', 'Antibiotics'), icon: 'ui/chart-line-up', page: <AntibioticsPart /> }] : []),
        ...(shelf === 'health' && s.links ? [{ at: 'vet', words: tr('ডাক্তারকে দেখতে দিন', 'Let a vet look'), icon: 'ui/share-network', page: <VetLinksPart /> }] : []),
        ...(shelf === 'money' && s.grants ? [{ at: 'look', words: tr('কে দেখতে পারেন', 'Who may look'), icon: 'ui/eye', page: <GrantsPart /> }] : []),
        ...(shelf === 'store' && can('see.money') ? [{ at: 'mix', words: tr('কম খরচে মিশ্রণ', 'The cheapest mix'), icon: 'ui/scales', page: <MixPart /> }] : []),
    ];
    const now = at ? parts.find((p) => p.at === at) : parts[0];
    if (!now) return <Gone />;
    const link = (p: Part) => (p === parts[0] ? shelfPath(shelf) : `${shelfPath(shelf)}/${p.at}`);
    const book = mine.books.find((b) => b.book === now.at);
    return (
        <div className="page">
            {parts.length > 1 && (
                <nav className={cx('tabs', birds && 'yolk')} aria-label={mine.title}>
                    {parts.map((p) => <Link key={p.at} to={link(p)} aria-current={p === now || path === link(p) ? 'page' : undefined}>{p.words}</Link>)}
                </nav>
            )}
            <Band dairy={!birds} title={now.words} icon={now.icon} under={book?.about}
                actions={
                    <>
                        {care && ['vaccines', 'medicines'].includes(now.at) && <WriteButton type={care.type} icon={care.icon}>{care.title}</WriteButton>}
                        {now.at === 'customer' && Core.records('customer').some((r) => r.record.open) && <RoundButton />}
                        {now.at === 'ill' && can('farm.manage') && <WriteButton type="farm.save" icon="ui/phone" given={{ 'settings.ill_name': setting('ill_name', undefined), 'settings.ill_phone': setting('ill_phone', undefined) }}>{Core.formTitle('farm.save').title}</WriteButton>}
                        {book && now.at !== 'stock' && <WriteButton type={book.type} kind="main" icon="ui/plus">{Core.formTitle(book.type).title}</WriteButton>}
                    </>
                } />
            {now.page}
        </div>
    );
}

function RoundButton() {
    const open = useOpen();
    return <Button icon="farm/milk-can" onClick={() => open(<MilkRoundForm />)}>{tr('আজকের দুধ সব বাড়িতে', 'Today’s milk to all houses')}</Button>;
}

const bookPart = (b: ShelfBook): ReactNode =>
    ({ vaccines: <VaccinesPart />, medicines: <MedicinesPart />, stock: <StockPart />, parties: <PartiesPart />, air: <><SensorsPart /><RecordsPart book={b} /></> })[b.book] ?? <RecordsPart book={b} />;

/** Devices that send the air of a house by themselves (F092). Without one it is written by hand. */
function SensorsPart() {
    const { s, can, reload } = useFarm();
    const open = useOpen();
    const all = s.sensors ?? [], manage = can('farm.manage');
    if (!all.length && !manage) return null;
    const end = (x: Sensor) =>
        open(<Ask alarm title={tr(`${x.name}: যন্ত্রটি বন্ধ করবেন?`, `End ${x.name}?`)} words={tr('এর চাবি আর চলবে না। আগের মাপ খাতায় থাকবে।', 'Its key stops working. What it measured stays in the book.')} yes={tr('বন্ধ করুন', 'End it')} onClose={() => open(null)}
            onYes={async () => { await call('POST', 'shares/end', { id: x.id }); await reload(); }} />);
    return (
        <Panel title={tr('নিজে মাপে এমন যন্ত্র', 'Devices that measure by themselves')} under={all.length ? undefined : tr('তাপমাত্রা, আর্দ্রতা বা অ্যামোনিয়ার যন্ত্র থাকলে যোগ করুন। না থাকলে নিচে হাতে লিখুন।', 'Add one if you have it. If not, write by hand below.')}
            action={manage && s.units?.length ? <Button icon="ui/plus" onClick={() => open(<SensorForm />)}>{tr('যন্ত্র যোগ করুন', 'Add a device')}</Button> : undefined}>
            {all.length > 0 && <ul className="list">{all.map((x) => { const r = Core.sensor(x); return <Line key={x.id} icon={r.icon} title={r.title} under={r.under} value={r.value} tone={x.wrong ? 'watch' : undefined} after={manage ? <span className="row-buttons"><Button onClick={() => end(x)}>{tr('বন্ধ করুন', 'End it')}</Button></span> : undefined} />; })}</ul>}
        </Panel>
    );
}

function SensorForm() {
    const { s, tell, reload } = useFarm();
    const open = useOpen();
    const [name, setName] = useState('');
    const [unit, setUnit] = useState(s.units!.length === 1 ? s.units![0].id : '');
    const [low, setLow] = useState<number | null>(null);
    const [high, setHigh] = useState<number | null>(null);
    const [ammonia, setAmmonia] = useState<number | null>(null);
    const [made, setMade] = useState<string | null>(null);
    const close = () => { open(null); if (made) void reload(); };
    const crossed = low !== null && high !== null && low >= high;
    const save = async () => {
        const got = await call<{ url: string; key: string }>('POST', 'sensors', { id: crypto.randomUUID(), name: name.trim(), unit_id: unit, low_c10: low, high_c10: high, ammonia_x10: ammonia });
        setMade(Core.sensorSetup(got.url, got.key));
    };
    const title = tr('যন্ত্র যোগ করুন', 'Add a device');
    if (made) {
        return (
            <Drawer title={title} icon="ui/thermometer-simple" onClose={close}>
                <div className="form-fields made"><p className="hint">{tr('চাবিটি আর দেখানো হবে না। যিনি যন্ত্র বসাবেন তাঁকে এখনই পাঠিয়ে দিন।', 'The key is not shown again. Send it now to the one who sets up the device.')}</p><SendText text={made} tell={tell} /></div>
            </Drawer>
        );
    }
    return (
        <Drawer title={title} icon="ui/thermometer-simple" onClose={close}><Form save={save} onDone={() => {}} ready={!!name.trim() && !!unit} stop={crossed ? tr('নিচের সীমা উপরের সীমার কম হবে', 'The lower limit must be below the upper one') : null}>
            <TextField title={tr('যন্ত্রের নাম', 'Name of the device')} value={name} onChange={setName} maxLength={60} />
            <Pick<string> title={tr('কোন ঘরে', 'In which house')} chosen={[unit]} onPick={setUnit} choices={s.units!.map((u) => ({ value: u.id, words: u.name }))} />
            <p className="hint">{tr('কোন সীমার বাইরে গেলে আজকের কাজে জানাবে, তা আপনি ঠিক করুন। খালি রাখলে শুধু মাপ লেখা হবে।', 'Choose the limits outside which it stands in the work of today. Left empty, it only measures.')}</p>
            <div className="pair">
                <NumberField title={tr('এর নিচে হলে', 'Colder than')} unit="°C" places={1} value={low} onChange={setLow} />
                <NumberField title={tr('এর বেশি হলে', 'Hotter than')} unit="°C" places={1} value={high} onChange={setHigh} />
            </div>
            <NumberField title={tr('অ্যামোনিয়া এর বেশি হলে', 'Ammonia above')} unit="ppm" places={1} value={ammonia} onChange={setAmmonia} />
        </Form></Drawer>
    );
}

/** The lines of one book, what is still open first. */
function RecordsPart({ book }: { book: ShelfBook }) {
    const open = useOpen();
    const all = Core.records(book.book);
    const groups = [all.filter((r) => r.record.open), all.filter((r) => !r.record.open)];
    if (!all.length) {
        return (
            <Panel>
                <Empty icon={book.icon} title={tr('এখনও কিছু লেখা হয়নি', 'Nothing written yet')} words={Core.formTitle(book.type).words ?? book.about}>
                    <WriteButton type={book.type} kind="main" icon="ui/plus">{tr('প্রথমটি লিখুন', 'Write the first')}</WriteButton>
                </Empty>
            </Panel>
        );
    }
    return (
        <Panel>
            <div className="scroll">
                <table className="table books">
                    <thead><tr><th>{book.title}</th><th /><th>{tr('দিন', 'Day')}</th><th /></tr></thead>
                    {groups.map((rows, i) => rows.length > 0 && (
                        <tbody key={i}>
                            {groups[0].length > 0 && groups[1].length > 0 && <tr className="day"><th colSpan={4} scope="rowgroup">{i === 0 ? tr('চলছে', 'Open') : tr('আগের', 'Before')}</th></tr>}
                            {rows.map((r) => {
                                const first = Core.recordNext(r.record).next[0];
                                return (
                                    <tr key={r.record.id}>
                                        <td className="what"><Pic name={r.icon} size={28} /><span><button type="button" className="text-button plain" onClick={() => open(<RecordDrawer kind={book.book} id={r.record.id} />)}>{r.title}</button>{r.under && <small>{r.under}</small>}</span></td>
                                        <td><b>{r.value}</b></td>
                                        <td>{r.value !== Say.when(r.record.on) && Say.when(r.record.on)}</td>
                                        <td>{first && <span className="row-buttons"><Button icon={first.icon} onClick={() => open(<EntryForm type={first.type} given={first.given} under={r.title} />)}>{first.words}</Button></span>}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    ))}
                </table>
            </div>
        </Panel>
    );
}

const withPhotos = ['inquiry', 'sick', 'advice', 'loan', 'machine', 'order', 'waste', 'visit', 'contract', 'paper'];

/** One line of a book: all of it, what to do next, its photos, and putting it right. */
export function RecordDrawer({ kind, id }: { kind: string; id: string }) {
    const { s, write, tell, birds } = useFarm();
    const open = useOpen();
    const row = Core.records(kind).find((r) => r.record.id === id);
    if (!row) return null;
    const r = row.record, more = Core.recordNext(r);
    const book = Core.shelves().flatMap((x) => x.books).find((b) => b.book === kind);
    const end = () =>
        open(<Ask title={tr('শেষ, আর চলছে না?', 'Is it over?')} words={row.title} yes={tr('হ্যাঁ, শেষ', 'Yes, it is over')} onClose={() => open(null)} onYes={async () => void (await write({ type: 'record.end', data: { id } }))} />);
    return (
        <Drawer title={row.title} under={[book?.title, Say.when(r.on)].filter(Boolean).join(', ')} icon={row.icon} dairy={!birds} wide={['ration', 'statement', 'contract'].includes(kind)} onClose={() => open(null)}>
            <div className="form-fields">
                {row.value && <p className="big-value">{row.value}</p>}
                {row.under && <ul className="plain">{row.under.split(', ').map((p) => <li key={p}>{p}</li>)}</ul>}
                {r.note && <p className="lead">{r.note}</p>}
                {more.portions && <Portions rows={more.portions} source={r.source as string} />}
                {more.contract && <ContractTable rows={more.contract} settled={r.settled != null} />}
                {more.paid.length > 0 && <div><h3>{tr('যা দেওয়া হয়েছে', 'What was paid')}</h3><ul className="list">{more.paid.map((p, i) => <Line key={i} icon="ui/coins" title={p.title} under={p.under} value={p.value} />)}</ul></div>}
                {kind === 'statement' && <CompareBooks statement={r} />}
                <div className="buttons">
                    {more.next.map((n) => <Button key={n.type} icon={n.icon} onClick={() => open(<EntryForm type={n.type} given={n.given} under={row.title} />)}>{n.words}</Button>)}
                    {more.again && <Button icon="ui/pencil-simple-line" onClick={() => open(<EntryForm type={`${kind}.save`} given={more.again as Json} day={kind === 'attend' ? r.on : undefined} under={row.title} />)}>{kind === 'order' ? tr('কত এসেছে লিখুন বা বদলান', 'Write what came, or change it') : tr('বদলান', 'Change it')}</Button>}
                    {more.ends && <Button icon="ui/check-circle" onClick={end}>{tr('শেষ, আর চলছে না', 'Over')}</Button>}
                </div>
                {more.text && (
                    <div>
                        <h3>{kind === 'sick' ? tr('ডাক্তারকে পাঠান', 'Send it to the vet') : tr('অর্ডারটি পাঠান', 'Send the order')}</h3>
                        <SendText text={more.text} tell={tell} />
                    </div>
                )}
                {withPhotos.includes(kind) && s.files && <Photos field="about_id" id={id} />}
            </div>
        </Drawer>
    );
}

/** A text that the person sends from an account of their own. */
export function SendText({ text, tell }: { text: string; tell: (words: string) => void }) {
    const { s } = useFarm();
    return (
        <>
            <p className="evening">{text}</p>
            <div className="buttons">
                <Button icon="ui/share-network" onClick={() => void navigator.clipboard.writeText(text).then(() => tell(tr('কপি হয়েছে', 'Copied')), () => tell(tr('ব্রাউজার কপি করতে দেয়নি। লেখাটি বেছে নিয়ে কপি করুন।', 'The browser did not allow it. Mark the text and copy it.')))}>{tr('কপি করুন', 'Copy')}</Button>
                {s.channels?.share && <a className="button quiet" href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer">{tr('নিজের WhatsApp-এ খুলুন', 'Open in your WhatsApp')}</a>}
            </div>
        </>
    );
}

/** Who gets how much of a ration (F067). */
function Portions({ rows, source }: { rows: { animal_id: string; g: number | null; morning_g?: number | null; lines: { name: string; g: number }[] }[]; source: string }) {
    const { s } = useFarm();
    if (!rows.length) return <p className="hint">{tr('এই দলে এখন কোনো পশু নেই।', 'There is no animal in this group now.')}</p>;
    const names = rows[0].lines.map((l) => l.name), morning = rows.some((r) => r.morning_g != null);
    return (
        <div>
            <h3>{tr('কে কতটুকু পাবে', 'Who gets how much')}</h3>
            <div className="scroll">
                <table className="table">
                    <thead><tr><th>{tr('পশু', 'Animal')}</th>{names.map((n) => <th key={n}>{n}</th>)}{names.length > 1 && <th>{tr('মোট', 'All')}</th>}{morning && <th>{tr('সকালে', 'Morning')}</th>}</tr></thead>
                    <tbody>
                        {rows.map((r) => {
                            const a = s.animals?.find((x) => x.id === r.animal_id);
                            return (
                                <tr key={r.animal_id}>
                                    <th scope="row" className="what">{a && <Pic name={animalIcon(a)} size={24} />}<span>{a && <Link to={`/animal/${a.id}`}>{animalName(a)}</Link>}</span></th>
                                    {r.g === null ? <td className="watch" colSpan={names.length + 2}>{tr('ওজন লেখা নেই, তাই হিসাব হয়নি', 'No weight is written, so it is not worked out')}</td> : (
                                        <>{r.lines.map((l) => <td key={l.name}>{Units.kg(l.g)}</td>)}{names.length > 1 && <td><b>{Units.kg(r.g)}</b></td>}{morning && <td>{r.morning_g == null ? '–' : Units.kg(r.morning_g)}</td>}</>
                                    )}
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
            <p className="hint">{tr(`নিয়মটি দিয়েছেন: ${source}`, `Set by: ${source}`)}</p>
        </div>
    );
}

export type PartyLine = { on: string; account: string; p: number; type: string; operation_id: number; item: string | null; qty: number | null };

/** The dealer's lines beside our own (F095). The same amount within a few days is the same line. */
function CompareBooks({ statement }: { statement: BookRecord }) {
    const { got, wrong, again } = useServer(() => call<{ lines: PartyLine[] }>('GET', `books/party?party=${statement.party_id}`), [statement.party_id]);
    if (wrong) return <Failed trouble={wrong} again={again} />;
    if (!got) return <Loading rows={3} />;
    const r = Core.books(statement, got.lines);
    const rows = [...r.theirs.map((l) => ({ ...l, who: 'theirs' })), ...r.ours.map((l) => ({ ...l, who: 'ours' }))].sort((a, b) => a.on.localeCompare(b.on));
    return (
        <div>
            <h3>{r.difference_p === 0 ? tr('দুই খাতা সমান', 'Both books are even') : r.difference_p > 0 ? tr(`ডিলার ${Say.taka(r.difference_p)} বেশি পাবেন বলছেন`, `The dealer asks for ${Say.taka(r.difference_p)} more`) : tr(`ডিলার ${Say.taka(-r.difference_p)} কম পাবেন বলছেন`, `The dealer asks for ${Say.taka(-r.difference_p)} less`)}</h3>
            <p className="hint">{tr(`${Say.number(r.same)}টি লাইন দুই খাতায় একই।`, `${r.same} lines are the same in both.`)}</p>
            {rows.length > 0 && (
                <table className="table">
                    <thead><tr><th>{tr('দিন', 'Day')}</th><th className="left">{tr('কী', 'What')}</th><th>{tr('ডিলারের খাতা', 'Dealer’s book')}</th><th>{tr('আমাদের খাতা', 'Our book')}</th></tr></thead>
                    <tbody>
                        {rows.map((l, i) => {
                            const sum = <b>{Say.taka(Math.abs(l.p))}</b>, none = <span className="watch">{tr('নেই', 'missing')}</span>;
                            return <tr key={i}><th scope="row">{Say.date(l.on)}</th><td className="left">{l.p > 0 ? tr('মাল নেওয়া', 'goods taken') : tr('শোধ', 'paid')}</td><td>{l.who === 'theirs' ? sum : none}</td><td>{l.who === 'ours' ? sum : none}</td></tr>;
                        })}
                    </tbody>
                </table>
            )}
        </div>
    );
}

/** What moved against its own last days, and what to look at (F079). No disease is named. */
export function SignalDrawer({ task }: { task: { task: string; due_on: string; about?: string | null; title: string; under: string | null } & Json }) {
    const { write, can } = useFarm();
    const open = useOpen();
    const [busy, setBusy] = useState(false);
    const fine = async () => {
        setBusy(true);
        await write({ type: 'task.mark', data: { task: task.task, due_on: task.due_on, state: 'done' } }).finally(() => setBusy(false));
        open(null);
    };
    return (
        <Drawer title={task.title} under={task.under} icon="ui/warning" onClose={() => open(null)}>
            <div className="form-fields">
                <p className="lead">{tr('নিজের গত ৭ দিনের সঙ্গে মিলিয়ে দেখা হয়েছে। এর মানে রোগ নয়, তবে এখনই গিয়ে দেখা ভালো।', 'It was compared with its own last 7 days. It does not mean a disease, but go and look now.')}</p>
                {task.estimated === true && <p className="hint">{tr('কিছু দিনের হিসাব লেখা নেই, তাই আনুমানিক।', 'Some days are not written, so this is an estimate.')}</p>}
                <h3>{tr('কী কী দেখবেন', 'What to look at')}</h3>
                <ul className="list">{Core.looks(task.what as string[]).map((l) => <Line key={l} icon="ui/eye" title={l} />)}</ul>
                {can('daily') && (
                    <div className="buttons">
                        <WriteButton type="sick.save" given={{ about: task.about }} kind="main" icon="ui/stethoscope">{tr('অসুস্থ মনে হচ্ছে, লিখুন', 'Something looks ill, write it')}</WriteButton>
                        <Button icon="ui/check" disabled={busy} onClick={() => void fine()}>{tr('দেখে এসেছি, সব ঠিক আছে', 'I looked, all is well')}</Button>
                    </div>
                )}
            </div>
        </Drawer>
    );
}
