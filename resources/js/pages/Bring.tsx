import { useMemo, useRef, useState } from 'react';
import { MOST_ROWS, readFile, Unread, type Read, type WhyNot } from '../bring/sheet';
import { fields, guess, make, type Cols, type Options, type What } from '../bring/plans';
import { Core, Say, tr } from '../core';
import { call, feedsOf, sendAll, Trouble, useFarm, type Answer } from '../farm';
import { Ask, Band, Button, cx, Empty, Failed, Field, Line, Loading, Panel, Pic, Pick, useOpen, useServer } from '../parts';

type Row = { uuid: string; type: string; work_date: string; data: Record<string, unknown>; lines: number[] };
type Before = { id: string; on: string; what: What; file: string | null; count: number; left: number[] };

const SHOWN = 100;

const whats = (birds: boolean, cattle: boolean): { value: What; words: string; icon: string }[] => [
    ...(cattle ? [{ value: 'animals' as const, words: tr('পশু', 'Animals'), icon: 'farm/cow' }, { value: 'milk' as const, words: tr('দুধ', 'Milk'), icon: 'farm/milk-can' }] : []),
    ...(birds ? [{ value: 'days' as const, words: tr('ব্যাচের প্রতিদিন', 'Days of a batch'), icon: 'farm/shed' }] : []),
    { value: 'expenses', words: tr('খরচ', 'Expenses'), icon: 'ui/hand-coins' },
    { value: 'sales', words: cattle ? tr('দুধ ও অন্যান্য বিক্রি', 'Milk and other sales') : tr('অন্যান্য বিক্রি', 'Other sales'), icon: 'ui/coins' },
    { value: 'items', words: tr('মজুদ', 'Store'), icon: 'farm/feed-sack' },
    { value: 'parties', words: tr('নাম ও আগের বাকি', 'Names and old debts'), icon: 'ui/handshake' },
];

const whyNot = (why: WhyNot) => ({
    old_excel: tr('এটি পুরোনো ধরনের Excel (.xls)। Excel-এ খুলে "Save As" থেকে .xlsx করে নিন।', 'This is an old kind of Excel file (.xls). Open it in Excel and save it as .xlsx.'),
    locked: tr('ফাইলটিতে পাসওয়ার্ড আছে। পাসওয়ার্ড তুলে সেভ করে আবার দিন।', 'The file has a password. Save it without one and choose it again.'),
    not_a_table: tr('ফাইলটি পড়া যায়নি। .xlsx বা .csv ফাইল দিন।', 'The file cannot be read. Choose an .xlsx or a .csv file.'),
    too_big: tr(`ফাইলটি বড়। একবারে ${Say.number(MOST_ROWS)} লাইন পর্যন্ত আনা যায়, ভাগ করে দিন।`, `The file is large. Up to ${Say.number(MOST_ROWS)} lines come in at once, so split it.`),
})[why];

/** An old book or an Excel file comes in as ordinary entries (F139): match the columns, look, bring, and take back if it was wrong. */
export function BringPage() {
    const { birds, cattle, s } = useFarm();
    const all = whats(birds, cattle);
    const [what, setWhat] = useState<What>(all[0].value);
    const [file, setFile] = useState<{ name: string; bytes: Uint8Array<ArrayBuffer> } | null>(null);
    const [read, setRead] = useState<Read | null>(null);
    const [wrong, setWrong] = useState<string | null>(null);
    const [turn, setTurn] = useState(0);
    const pick = useRef<HTMLInputElement>(null);
    const before = useServer(() => call<{ rows: Before[] }>('GET', 'brings'), [turn, s]);
    const take = async (name: string, bytes: Uint8Array<ArrayBuffer>, bijoy: 'guess' | 'yes' | 'no') => {
        try {
            const got = await readFile(name, bytes, bijoy);
            setRead(got.sheets.length ? got : null);
            setWrong(got.sheets.length ? null : tr('ফাইলে কোনো লেখা নেই।', 'There is nothing in the file.'));
        } catch (e) {
            if (!(e instanceof Unread)) throw e;
            setRead(null);
            setWrong(whyNot(e.why));
        }
    };
    const choose = async (f: File | undefined) => {
        if (!f) return;
        const bytes = new Uint8Array(await f.arrayBuffer());
        setFile({ name: f.name, bytes });
        await take(f.name, bytes, 'guess');
    };
    const again = before.got?.rows.find((r) => r.file === file?.name && r.what === what && r.left.length > 0);
    return (
        <div className="page">
            <Band dairy={cattle && !birds} icon="ui/file-xls" title={tr('Excel ও পুরোনো খাতা থেকে আনা', 'Bring in Excel and old books')} under={tr('আগে দেখে নিন, তারপর আনুন। ভুল হলে এক চাপে ফেরানো যায়।', 'Look first, then bring it in. One press takes it back.')} />
            <Panel title={tr('কী আনবেন', 'What to bring in')}>
                <div className="settings">
                    <Pick chosen={[what]} onPick={setWhat} choices={all} />
                    <input ref={pick} type="file" accept=".xlsx,.csv,.txt,text/csv" aria-label={tr('ফাইল', 'File')} hidden onChange={(e) => { void choose(e.target.files?.[0]); e.target.value = ''; }} />
                    <button type="button" className="drop" onClick={() => pick.current?.click()} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); void choose(e.dataTransfer.files[0]); }}>
                        <Pic name="ui/upload-simple" size={32} />
                        <b>{file ? file.name : tr('ফাইল বাছুন বা এখানে ছাড়ুন', 'Choose a file or drop it here')}</b>
                        <small>{file ? tr('অন্য ফাইল দিতে চাপুন', 'Press to choose another file') : tr('Excel (.xlsx) বা CSV, বাংলা, ইংরেজি বা বিজয়ে লেখা', 'Excel (.xlsx) or CSV, in Bangla, English or Bijoy')}</small>
                    </button>
                    {wrong && <p className="alarm" role="alert">{wrong}</p>}
                    <p className="hint">
                        {tr('কোন কলাম লাগবে তা জানতে ', 'To see which columns are needed, take the ')}
                        <Button kind="bare" onClick={() => sample(what)}>{tr('নমুনা ফাইল নামান', 'sample file')}</Button>
                    </p>
                </div>
            </Panel>
            {file && read && <Match key={`${what} ${file.name} ${read.bijoy}`} what={what} file={file.name} read={read} twice={!!again} turnBijoy={(on) => void take(file.name, file.bytes, on ? 'yes' : 'no')}
                onDone={() => { setFile(null); setRead(null); setTurn((t) => t + 1); }} />}
            <Panel title={tr('আগে যা আনা হয়েছে', 'Brought in before')}>
                {before.wrong ? <Failed trouble={before.wrong} again={before.again} /> : !before.got ? <Loading rows={2} />
                    : !before.got.rows.length ? <Empty icon="ui/file-xls" title={tr('এখনও কিছু আনা হয়নি', 'Nothing yet')} words={tr('ফাইল থেকে আনা লেখা এখানে থাকবে, চাইলে একসঙ্গে ফেরানো যাবে।', 'What came from a file stands here and can be taken back at once.')} />
                        : <ul className="list">{before.got.rows.map((r) => <Brought key={r.id} row={r} name={whats(true, true).find((w) => w.value === r.what)!} onDone={() => setTurn((t) => t + 1)} />)}</ul>}
            </Panel>
        </div>
    );
}

function Match({ what, file, read, twice, turnBijoy, onDone }: { what: What; file: string; read: Read; twice: boolean; turnBijoy: (on: boolean) => void; onDone: () => void }) {
    const { s, setting, reload } = useFarm();
    const [sheet, setSheet] = useState(0);
    const rows = read.sheets[sheet].rows;
    const seen = useMemo(() => guess(what, rows), [what, rows]);
    const [changed, setChanged] = useState<{ head?: number; cols: Cols }>({ cols: {} });
    const head = changed.head ?? seen.head;
    const cols = useMemo(() => Object.fromEntries(Object.entries({ ...seen.cols, ...changed.cols }).filter(([, c]) => c !== undefined && c >= 0)) as Cols, [seen, changed]);
    const feeds = feedsOf(s), batches = s.batches ?? [];
    const [o, setO] = useState<Options>({ account: 'opening', batch: batches[0]?.id ?? null, feed: feeds[0]?.id ?? null, feedIn: 'kg' });
    const [sending, setSending] = useState<{ rows: Row[]; answers: Answer[] } | null>(null);
    const [trouble, setTrouble] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);
    const wanted = fields(what);
    const lacks = wanted.filter((f) => f.must && cols[f.key] === undefined);
    // What was sent stays as it was shown, also when the farm has changed under it.
    const now = useMemo(() => make(what, rows, head, cols, o, s, setting('bag_kg', 50)), [what, rows, head, cols, o, s]);
    const [kept, setKept] = useState<typeof now | null>(null);
    const made = kept ?? now;
    const lines = new Set(made.good.flatMap((g) => g.lines));
    const why = new Map(made.bad.map((b) => [b.line, b.why]));
    const names = rows[head] ?? [];
    const width = Math.max(...rows.slice(0, 200).map((r) => r.length), 1);
    const colName = (i: number) => names[i] || tr(`কলাম ${Say.number(i + 1)}`, `Column ${i + 1}`);

    const send = async (list: Row[], from: number, begun: Answer[]) => {
        setBusy(true);
        setTrouble(null);
        const answers = [...begun];
        try {
            await sendAll(list.map(({ lines: _, ...r }) => r), from, (a) => { answers.push(...a); setSending({ rows: list, answers: [...answers] }); });
            await reload();
        } catch (e) {
            if (!(e instanceof Trouble)) throw e;
            setTrouble(e.message);
        } finally {
            setBusy(false);
        }
    };
    const bring = async () => {
        // The ids of one file begin the same way, so that it can be found and taken back as one.
        const begin = crypto.randomUUID().slice(0, 24);
        const list: Row[] = made.good.flatMap((g) => g.entries.map((e) => ({ uuid: '', type: e.type, work_date: e.day ?? s.today, data: e.data, lines: g.lines })));
        list.forEach((r, i) => { r.uuid = begin + (i + 1).toString(16).padStart(12, '0'); });
        const id = `${begin}000000000000`;
        setKept(made);
        const first: Row = { uuid: crypto.randomUUID(), type: 'bring.save', work_date: s.today, data: { id, what, file: file.slice(0, 200), count: list.length }, lines: [] };
        setSending({ rows: [first, ...list], answers: [] });
        await send([first, ...list], 0, []);
    };

    if (sending) {
        const done = sending.answers.length === sending.rows.length;
        const not = new Map<number, string>();
        sending.answers.forEach((a, i) => a.status !== 'done' && sending.rows[i].lines.forEach((l) => not.has(l) || not.set(l, a.message ?? '')));
        const came = new Set(sending.rows.slice(1, sending.answers.length).flatMap((r) => r.lines).filter((l) => !not.has(l))).size;
        const stopped = sending.answers[0]?.status === 'refused';
        return (
            <Panel title={stopped ? tr('আনা যায়নি', 'Nothing came in') : done ? tr(`${Say.number(came)}টি লাইন আনা হয়েছে`, `${Say.number(came)} lines came in`) : tr('আনা হচ্ছে…', 'Bringing it in…')}>
                <div className="settings">
                    {!done && <progress max={sending.rows.length} value={sending.answers.length} aria-label={tr('আনা হচ্ছে', 'Bringing it in')} />}
                    {trouble && <p className="alarm" role="alert">{trouble}</p>}
                    {trouble && <Button kind="main" disabled={busy} onClick={() => void send(sending.rows, sending.answers.length, sending.answers)}>{tr('বাকিটা আনুন', 'Bring the rest')}</Button>}
                    {not.size > 0 && <BadLines lines={[...not].map(([line, w]) => ({ line, why: w }))} rows={rows} head={head} title={tr('এগুলো নেওয়া হয়নি', 'These were not taken')} />}
                    {done && !trouble && <Button kind="main" icon="ui/check-circle" onClick={onDone}>{tr('ঠিক আছে', 'Done')}</Button>}
                </div>
            </Panel>
        );
    }
    return (
        <>
            <div className="columns wide-left">
                <Panel title={tr('কলাম মেলান', 'Match the columns')} under={tr('ফাইলের কোন কলামে কী আছে', 'What stands in which column of the file')}>
                    <div className="match">
                        {wanted.map((f) => (
                            <Field key={f.key} title={f.must ? `${f.title} *` : f.title} hint={f.hint}>
                                <select value={cols[f.key] ?? -1} onChange={(e) => setChanged((c) => ({ ...c, cols: { ...c.cols, [f.key]: Number(e.target.value) } }))}>
                                    <option value={-1}>{tr('নেই', 'None')}</option>
                                    {Array.from({ length: width }, (_, i) => <option key={i} value={i}>{colName(i)}</option>)}
                                </select>
                            </Field>
                        ))}
                    </div>
                </Panel>
                <Panel title={tr('ফাইলটি', 'The file')}>
                    <div className="settings">
                        {read.sheets.length > 1 && <Pick title={tr('কোন পাতা', 'Which sheet')} chosen={[sheet]} onPick={(i) => { setSheet(i); setChanged({ cols: {} }); }} choices={read.sheets.map((x, i) => ({ value: i, words: x.name }))} />}
                        <Field title={tr('কলামের নাম কোন লাইনে', 'The line with the names of the columns')}>
                            <select value={head} onChange={(e) => setChanged({ head: Number(e.target.value), cols: {} })}>
                                {rows.slice(0, 15).map((r, i) => <option key={i} value={i}>{`${Say.number(i + 1)}: ${r.filter(Boolean).slice(0, 4).join(', ').slice(0, 60)}`}</option>)}
                            </select>
                        </Field>
                        <Pick<boolean> title={tr('বিজয়ে লেখা?', 'Typed with Bijoy?')} chosen={[read.bijoy]} onPick={turnBijoy} choices={[{ value: true, words: tr('হ্যাঁ, বাংলা করে নিন', 'Yes, turn it') }, { value: false, words: tr('না', 'No') }]} />
                        {(what === 'expenses' || what === 'sales') && (
                            <Pick title={tr('টাকা কোথায় ধরবেন', 'Which money')} chosen={[o.account]} onPick={(account) => setO({ ...o, account })}
                                choices={[{ value: 'opening', words: tr('আগের হিসাব, হাতের টাকা বদলাবে না', 'Old accounts, no purse changes') }, ...['cash', 'bkash', 'bank'].map((value) => ({ value, words: Core.purse(value) }))]} />
                        )}
                        {what === 'days' && (
                            <>
                                {batches.length ? <Pick title={tr('কোন ব্যাচের', 'Of which batch')} chosen={[o.batch ?? '']} onPick={(batch) => setO({ ...o, batch })} choices={batches.map((b) => ({ value: b.id, words: b.name }))} /> : <p className="hint">{tr('আগে ব্যাচটি অ্যাপে তুলুন।', 'Write the batch down first.')}</p>}
                                {cols.feed !== undefined && (feeds.length ? <Pick title={tr('কোন খাদ্য', 'Which feed')} chosen={[o.feed ?? '']} onPick={(feed) => setO({ ...o, feed })} choices={feeds.map((x) => ({ value: x.id, words: x.name }))} /> : <p className="hint">{tr('আগে খাদ্য কেনা লিখুন, নইলে খাদ্যের দাম জানা যায় না।', 'Write the feed that was bought first, or its price is not known.')}</p>)}
                                {cols.feed !== undefined && <Pick title={tr('খাদ্য কিসে লেখা', 'Feed is written in')} chosen={[o.feedIn]} onPick={(feedIn) => setO({ ...o, feedIn })} choices={[{ value: 'kg' as const, words: tr('কেজি', 'Kg') }, { value: 'bag' as const, words: tr('বস্তা', 'Bags') }]} />}
                            </>
                        )}
                        {what === 'milk' && <p className="hint">{tr('পুরোনো দুধ আনলে তার বিক্রিও আনুন। নইলে হিসাবে দুধ ট্যাংকে রয়ে গেছে দেখাবে।', 'Bring the sales of old milk too, or it will seem to be in the tank still.')}</p>}
                    </div>
                </Panel>
            </div>
            <Panel title={lacks.length ? tr('আগে কলাম মেলান', 'Match the columns first') : tr(`${Say.number(lines.size)}টি লাইন আনা যাবে`, `${Say.number(lines.size)} lines can come in`)}
                under={lacks.length ? tr(`বাকি আছে: ${lacks.map((f) => f.title).join(', ')}`, `Still open: ${lacks.map((f) => f.title).join(', ')}`) : made.days ? `${Say.date(made.days[0])} – ${Say.date(made.days[1])}` : undefined}
                action={!lacks.length && lines.size > 0 && <Button kind="main" icon="ui/upload-simple" disabled={busy} onClick={() => void bring()}>{tr(`${Say.number(lines.size)}টি লাইন আনুন`, `Bring in ${Say.number(lines.size)} lines`)}</Button>}>
                {!lacks.length && (
                    <div className="settings">
                        {twice && <p className="alarm" role="alert">{tr('এই নামের ফাইল আগেও আনা হয়েছে, আর সেই লেখা এখনও আছে। আবার আনলে দুইবার গোনা হতে পারে।', 'A file of this name came in before and still counts. Bringing it again may count things twice.')}</p>}
                        {made.bad.length > 0 && <BadLines lines={made.bad} rows={rows} head={head} title={tr(`${Say.number(made.bad.length)}টি লাইনে সমস্যা, এগুলো আসবে না`, `${Say.number(made.bad.length)} lines have a fault and stay out`)} />}
                        <div className="scroll">
                            <table className="table lines">
                                <thead><tr><th>{tr('লাইন', 'Line')}</th>{wanted.filter((f) => cols[f.key] !== undefined).map((f) => <th key={f.key} className="left">{f.title}</th>)}</tr></thead>
                                <tbody>
                                    {rows.map((r, i) => ({ r, i })).slice(head + 1).filter(({ r }) => r.some(Boolean)).slice(0, SHOWN).map(({ r, i }) => (
                                        <tr key={i} className={cx(why.has(i + 1) && 'dim')} title={why.get(i + 1)}>
                                            <th scope="row">{Say.number(i + 1)}</th>
                                            {wanted.filter((f) => cols[f.key] !== undefined).map((f) => <td key={f.key} className="left">{r[cols[f.key]!] ?? ''}</td>)}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        {rows.length - head - 1 > SHOWN && <p className="hint">{tr(`প্রথম ${Say.number(SHOWN)}টি লাইন দেখানো হলো। আনা হবে সবগুলো।`, `The first ${SHOWN} lines are shown. All of them come in.`)}</p>}
                    </div>
                )}
            </Panel>
        </>
    );
}

/** What is wrong with which line, and the same lines as a file, to put them right in Excel. */
function BadLines({ lines, rows, head, title }: { lines: { line: number; why: string }[]; rows: string[][]; head: number; title: string }) {
    return (
        <details className="bad-lines" open={lines.length < 12}>
            <summary><Pic name="ui/warning" size={22} />{title}</summary>
            <ul>{lines.slice(0, 200).map((b) => <li key={b.line}><b>{tr(`লাইন ${Say.number(b.line)}`, `Line ${b.line}`)}</b> {b.why}</li>)}</ul>
            <Button icon="ui/download-simple" onClick={() => save(`${tr('ঠিক-করুন', 'to-correct')}.csv`, [[...(rows[head] ?? []), tr('সমস্যা', 'fault')], ...lines.map((b) => [...Array.from({ length: rows[head]?.length ?? 0 }, (_, i) => rows[b.line - 1][i] ?? ''), b.why])])}>
                {tr('এই লাইনগুলো নামিয়ে ঠিক করুন', 'Take these lines and put them right')}
            </Button>
        </details>
    );
}

function Brought({ row, name, onDone }: { row: Before; name: { words: string; icon: string }; onDone: () => void }) {
    const { reload, tell, s } = useFarm();
    const open = useOpen();
    const [at, setAt] = useState<number | null>(null);
    const back = async (reason: string) => {
        let refused = 0;
        setAt(0);
        try {
            // The last entry first: a name goes when nothing speaks of it any more.
            await sendAll(row.left.map((id) => ({ uuid: crypto.randomUUID(), type: 'entry.correct', work_date: s.today, data: { operation_id: id, reason } })), 0, (a) => {
                refused += a.filter((x) => x.status !== 'done').length;
                setAt((n) => (n ?? 0) + a.length);
            });
            tell(refused ? tr(`${Say.number(refused)}টি রয়ে গেছে, কারণ পরে সেগুলো নিয়ে আরও লেখা হয়েছে`, `${Say.number(refused)} stay, because more was written about them later`) : tr('ফেরানো হয়েছে', 'Taken back'));
        } finally {
            setAt(null);
            await reload();
            onDone();
        }
    };
    const ask = () => open(
        <Ask alarm title={tr('এই ফাইলের সব লেখা ফেরাবেন?', 'Take back everything from this file?')} yes={tr('ফেরান', 'Take it back')} onClose={() => open(null)} onYes={() => back(tr('ফাইল থেকে আনা লেখা ফেরানো', 'What came from a file is taken back'))}
            words={tr(`${Say.number(row.left.length)}টি লেখা হিসাব থেকে বাদ যাবে। আপনার নিজের হাতে লেখা কিছু বদলাবে না।`, `${Say.number(row.left.length)} entries leave the figures. Nothing that you wrote by hand changes.`)} />,
    );
    return (
        <Line icon={name.icon} title={`${name.words}${row.file ? `, ${row.file}` : ''}`} under={`${Say.date(row.on)}, ${row.left.length ? tr(`${Say.number(row.left.length)}টি লেখা আছে`, `${Say.number(row.left.length)} entries count`) : tr('ফেরানো হয়েছে', 'taken back')}`}
            after={at !== null ? <progress max={row.left.length} value={at} aria-label={tr('ফেরানো হচ্ছে', 'Taking back')} /> : row.left.length > 0 && <Button icon="ui/arrows-clockwise" onClick={ask}>{tr('সব ফেরান', 'Take it all back')}</Button>} />
    );
}

function save(name: string, rows: string[][]) {
    // The first sign tells Excel that the file is in Unicode. A cell that begins like a formula is kept as words.
    const text = '\ufeff' + rows.map((r) => r.map((c) => { const w = /^[=+@]/.test(c) ? `'${c}` : c; return /[",\n]/.test(w) ? `"${w.replace(/"/g, '""')}"` : w; }).join(',')).join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: 'text/csv' }));
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
}

function sample(what: What) {
    save(`${tr('নমুনা', 'sample')}-${what}.csv`, [fields(what).map((f) => f.title)]);
}
