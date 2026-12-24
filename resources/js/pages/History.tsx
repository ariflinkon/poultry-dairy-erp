import { useEffect, useState } from 'react';
import { Core, Say, tr } from '../core';
import { call, Trouble, useFarm, type HistoryRow, type Waiting } from '../farm';
import { Ask, Band, Button, cx, Empty, Failed, Loading, Panel, Pic, useOpen } from '../parts';

// What a person can take back. The rest is changed on its own page.
const correctable = ['batch.daily', 'batch.weigh', 'batch.sell', 'eggs.collect', 'eggs.out', 'milk.record', 'milk.use', 'milk.sell', 'stock.buy', 'expense.add', 'debt.pay', 'purse.move'];

const stateWords = (status: string) =>
    ({ reversed: tr('বাতিল করা হয়েছে', 'taken back'), review: tr('সিদ্ধান্তের অপেক্ষায়', 'waiting for a decision'), refused: tr('নেওয়া হয়নি', 'not taken') })[status];

// In the order in which things were written, also when somebody fills in last week today.
const arrived = (r: HistoryRow) => Core.calc<string>('dhakaDate', { utcSeconds: r.at });

/** Who wrote or changed what, and when (F137). Nothing here can be deleted; a mistake is corrected by a new line. */
export function HistoryList({ type, person, day }: { type?: string; person?: number; day?: string }) {
    const { s, can, write, tell } = useFarm();
    const open = useOpen();
    const [rows, setRows] = useState<HistoryRow[] | null>(null);
    const [more, setMore] = useState(false);
    const [busy, setBusy] = useState(false);
    const [wrong, setWrong] = useState<Trouble | null>(null);
    const [turn, setTurn] = useState(0);
    const load = async (before?: number) => {
        const query = new URLSearchParams({ ...(type ? { type } : {}), ...(person ? { user_id: String(person) } : {}), ...(day ? { on: day } : {}), ...(before ? { before: String(before) } : {}) });
        return call<{ rows: HistoryRow[]; more: boolean }>('GET', `history?${query}`);
    };
    // The state changes with every entry, so the newest lines stand here at once.
    useEffect(() => {
        let here = true;
        load().then(
            (got) => {
                if (!here) return;
                setRows(got.rows);
                setMore(got.more);
                setWrong(null);
            },
            (e: Trouble) => here && setWrong(e),
        );
        return () => {
            here = false;
        };
    }, [type, person, day, turn, s]);
    const older = async () => {
        setBusy(true);
        try {
            const got = await load(rows!.at(-1)!.id);
            setRows([...rows!, ...got.rows]);
            setMore(got.more);
        } catch (e) {
            if (!(e instanceof Trouble)) throw e;
            tell(e.message);
        } finally {
            setBusy(false);
        }
    };
    if (wrong && !rows) return <Failed trouble={wrong} again={() => setTurn((t) => t + 1)} />;
    if (!rows) return <Loading />;
    if (!rows.length) return <Empty icon="ui/note-pencil" title={tr('এখানে কিছু লেখা নেই', 'Nothing written here')} words={tr('যা লেখা হবে, কে কখন লিখলেন সহ এখানে থাকবে।', 'Everything that is written stands here, with who and when.')} />;
    const back = (r: HistoryRow) =>
        open(
            <Ask reason alarm title={tr('এটি ভুল, বাতিল করবেন?', 'Take this back?')} yes={tr('বাতিল করুন', 'Take it back')} onClose={() => open(null)}
                words={tr('হিসাব থেকে বাদ যাবে, তবে ইতিহাসে থাকবে। পরে ঠিকটা নতুন করে লিখুন।', 'It leaves the figures but stays in the history. Write the right one after that.')}
                onYes={async (reason) => void (await write({ type: 'entry.correct', day: r.work_date, data: { operation_id: r.id, reason } }, tr('বাতিল করা হয়েছে', 'Taken back')))} />,
        );
    return (
        <>
            <div className="scroll">
                <table className="table history">
                    <thead><tr><th>{tr('কী', 'What')}</th><th className="left">{tr('কে', 'Who')}</th><th className="left">{tr('পৌঁছেছে', 'Arrived')}</th><th /></tr></thead>
                    {[...new Set(rows.map(arrived))].map((on) => (
                        <tbody key={on}>
                            <tr className="day"><th colSpan={4} scope="rowgroup">{Say.when(on)}</th></tr>
                            {rows.filter((r) => arrived(r) === on).map((r) => {
                                const said = Core.entry(r.type, Array.isArray(r.data) ? {} : r.data);
                                const state = stateWords(r.status);
                                const may = r.status === 'done' && correctable.includes(r.type) && (can('accept') || (can('daily') && r.work_date === s.today));
                                return (
                                    <tr key={r.id} className={cx(state && 'dim')}>
                                        <td className="what"><Pic name={said.icon} size={26} /><span><b>{said.title}</b>{said.under && <small>{said.under}</small>}{r.work_date !== on && <small>{tr(`${Say.when(r.work_date)}-এর হিসাবে`, `for ${Say.when(r.work_date)}`)}</small>}{state && <small className="watch">{state}</small>}</span></td>
                                        <td className="left">{r.who ?? '–'}</td>
                                        <td className="left">{Say.time(r.at)}{r.written_at !== null && r.at - r.written_at > 600 && <small>{tr(`ফোনে লেখা ${Say.time(r.written_at)}`, `on the phone ${Say.time(r.written_at)}`)}</small>}</td>
                                        <td>{may && <button type="button" className="text-button" onClick={() => back(r)}>{tr('ভুল, বাতিল', 'Wrong, take back')}</button>}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    ))}
                </table>
            </div>
            {more && <div className="buttons"><Button disabled={busy} onClick={() => void older()}>{busy ? tr('আনা হচ্ছে', 'Loading') : tr('আরও আগের', 'Older')}</Button></div>}
        </>
    );
}

export function HistoryPage() {
    const { s } = useFarm();
    const [day, setDay] = useState('');
    const [type, setType] = useState('');
    const types: [string, string][] = [
        ['', tr('সব ধরনের লেখা', 'Everything')], ['batch.daily', tr('দৈনিক হিসাব', 'Daily entries')], ['milk.record', tr('দুধ', 'Milk')], ['batch.weigh', tr('ওজন', 'Weighings')],
        ['expense.add', tr('খরচ', 'Expenses')], ['stock.buy', tr('কেনা', 'Purchases')], ['entry.correct', tr('বাতিল ও সংশোধন', 'Corrections')],
    ];
    return (
        <div className="page">
            <Band title={tr('কাজের ইতিহাস', 'History')} icon="ui/clock-counter-clockwise" under={tr('কে কখন কী লিখলেন। কিছুই মোছা যায় না, ভুল হলে ঠিক করা যায়।', 'Who wrote what, and when. Nothing is deleted, a mistake can be put right.')} />
            <Panel>
                <div className="tools">
                    <label className="mini">{tr('কী', 'What')}<select value={type} onChange={(e) => setType(e.target.value)}>{types.map(([v, w]) => <option key={v} value={v}>{w}</option>)}</select></label>
                    <label className="mini">{tr('কোন দিন', 'Which day')}<input type="date" value={day} max={s.today} onChange={(e) => setDay(e.target.value)} /></label>
                    {(day || type) && <Button kind="bare" icon="ui/x" onClick={() => { setDay(''); setType(''); }}>{tr('সব দেখুন', 'See all')}</Button>}
                </div>
                <HistoryList type={type || undefined} day={day || undefined} />
            </Panel>
        </div>
    );
}

/** Entries that need a decision: two people wrote the same day, or a worker asks to be allowed something. */
export function WaitingPage() {
    const { s, write } = useFarm();
    const open = useOpen();
    const all = s.waiting ?? [];
    const ask = all.filter((w) => w.status === 'review');
    const refused = all.filter((w) => w.status === 'refused');
    const decide = (w: Waiting, choice: string, title: string, words: string) =>
        open(<Ask title={title} words={words} yes={title} onClose={() => open(null)} onYes={async () => void (await write({ type: 'review.decide', data: { operation_id: w.id, choice } }))} />);
    const What = ({ w }: { w: Waiting }) => {
        const said = Core.entry(w.type, w.data);
        return <div className="what"><Pic name={said.icon} size={34} /><span><b>{said.title}</b>{said.under && <span>{said.under}</span>}<small>{[w.who, Say.when(w.work_date)].filter(Boolean).join(', ')}</small></span></div>;
    };
    return (
        <div className="page">
            <Band title={tr('সিদ্ধান্ত দরকার', 'Waiting for a decision')} icon="ui/question" under={ask.length ? tr(`${Say.number(ask.length)}টি`, `${ask.length}`) : undefined} />
            {!all.length && <Panel><Empty icon="ui/check-circle" title={tr('সব দেখা হয়ে গেছে', 'All looked at')} words={tr('একই দিনের হিসাব দুজন লিখলে, বা কর্মী অনুমতি চাইলে এখানে আসবে।', 'When two people write the same day, or a worker asks for something, it comes here.')} /></Panel>}
            {ask.length > 0 && (
                <Panel>
                    {ask.map((w) => (
                        <div className="decision" key={w.id}>
                            <What w={w} />
                            <p className="watch">{w.message}</p>
                            <div className="buttons">
                                {w.code === 'same_or_separate' ? (
                                    <>
                                        <Button kind="main" onClick={() => decide(w, 'same', tr('একই ঘটনা, একবারই ধরুন', 'The same event, count it once'), tr('এই দ্বিতীয় লেখাটি হিসাবে আসবে না।', 'This second entry does not come into the figures.'))}>{tr('একই ঘটনা, একবারই ধরুন', 'The same event, count it once')}</Button>
                                        <Button onClick={() => decide(w, 'separate', tr('আলাদা ঘটনা, দুটোই ধরুন', 'Two events, count both'), tr('দুটি লেখার সংখ্যা যোগ হবে।', 'The numbers of both are added.'))}>{tr('আলাদা ঘটনা, দুটোই ধরুন', 'Two events, count both')}</Button>
                                    </>
                                ) : (
                                    <>
                                        <Button kind="main" onClick={() => decide(w, 'accept', tr('মেনে নিন', 'Accept'), tr('লেখাটি আপনার সম্মতিতে হিসাবে আসবে।', 'With your yes it comes into the figures.'))}>{tr('মেনে নিন', 'Accept')}</Button>
                                        <Button onClick={() => decide(w, 'reject', tr('নেবেন না', 'Do not take it'), tr('হিসাবে আসবে না, ইতিহাসে থাকবে।', 'It stays out of the figures and in the history.'))}>{tr('নেবেন না', 'Do not take it')}</Button>
                                    </>
                                )}
                            </div>
                        </div>
                    ))}
                </Panel>
            )}
            {refused.length > 0 && <Panel title={tr('নেওয়া হয়নি', 'Not taken')}>{refused.map((w) => <div className="decision" key={w.id}><What w={w} /><p className="alarm">{w.message}</p></div>)}</Panel>}
        </div>
    );
}
