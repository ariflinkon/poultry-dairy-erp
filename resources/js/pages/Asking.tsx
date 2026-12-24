import { useState } from 'react';
import { Core, tr, type OtherRow } from '../core';
import { call, Trouble, useFarm } from '../farm';
import { Band, Button, cx, Empty, Failed, Line, Loading, Panel, Pic, Pick, useServer } from '../parts';

function useKeep() {
    const { write, tell } = useFarm();
    return async (k: string, v: unknown) => {
        try {
            await write({ type: 'farm.save', data: { settings: { [k]: v } } });
        } catch (e) {
            if (!(e instanceof Trouble)) throw e;
            tell(e.message);
        }
    };
}

/** The farm beside the average of others that agreed to it, without a name (F129). */
export function OthersPage() {
    const { setting, can, birds, cattle } = useFarm();
    const keep = useKeep();
    const joined = setting('share_figures', false);
    const { got, wrong, again } = useServer(() => call<{ joined: boolean; rows: OtherRow[] }>('GET', 'books/others'), [joined]);
    const rows = got?.joined ? Core.others(got.rows) : [];
    return (
        <div className="page">
            <Band dairy={cattle && !birds} icon="ui/users-three" title={tr('অন্যদের তুলনায়', 'Beside other farms')} under={tr('একই ধরনের খামারের গড়, কারও নাম ছাড়া', 'The average of farms of the same kind, without a name')} />
            <div className="columns wide-left">
                <Panel title={tr('আপনার খামার ও অন্যদের গড়', 'Your farm and the average')} under={tr('শেষ এক বছরের শেষ হওয়া ব্যাচ, আর ৩০ দিনের ডিম ও দুধ', 'Finished batches of a year, eggs and milk of 30 days')}>
                    {wrong ? <Failed trouble={wrong} again={again} /> : !got ? <Loading rows={4} />
                        : !joined ? <Empty icon="ui/users-three" title={tr('যোগ দিলে দেখা যাবে', 'Join to see it')} words={tr('যে খামার নিজের গড় দেয়, শুধু সেই খামার অন্যদের গড় দেখে।', 'Only a farm that gives its own average sees that of the others.')} />
                            : !rows.length ? <Empty icon="ui/scales" title={tr('এখনও যথেষ্ট খামার নেই', 'Not enough farms yet')} words={tr('একই ধরনের অন্তত ২০টি খামার যোগ দিলে গড় দেখানো হয়। হিসাব সপ্তাহে একবার হয়।', 'The average shows once 20 farms of the same kind have joined. It is worked out once a week.')} />
                                : (
                                    <div className="scroll">
                                        <table className="table">
                                            <thead><tr><th /><th>{tr('আপনার', 'Yours')}</th><th>{tr('অন্যদের গড়', 'Others')}</th></tr></thead>
                                            <tbody>
                                                {rows.map((r, i) => (
                                                    <tr key={i}>
                                                        <th scope="row"><span className="with-pic"><Pic name={r.icon} size={26} />{r.title}</span><small>{r.kind}</small></th>
                                                        <td className={cx(r.better === false && 'watch')}><b>{r.own}</b><small>{r.better === null ? tr('সমান', 'the same') : r.better ? tr('ভালো', 'better') : tr('পিছিয়ে', 'behind')}</small></td>
                                                        <td>{r.others}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                </Panel>
                <Panel title={tr('যোগ দেবেন?', 'Take part?')}>
                    <div className="settings">
                        <p>{tr('আপনার খামারের গড় (খাদ্য, মৃত্যু, খরচ, লাভ, ডিম, দুধ) অন্যদের সঙ্গে মিশে একটি গড় হবে। খামারের নাম, ফোন, ঠিকানা বা আলাদা সংখ্যা কেউ দেখবে না।', 'The averages of your farm (feed, deaths, costs, profit, eggs, milk) go into one average with the others. Nobody sees a name, a phone, a place or a single number.')}</p>
                        {can('farm.manage') ? <Pick<boolean> chosen={[joined]} onPick={(v) => void keep('share_figures', v)} choices={[{ value: true, words: tr('হ্যাঁ, যোগ দিন', 'Yes, take part') }, { value: false, words: tr('না', 'No') }]} />
                            : <p className="hint">{tr('খামারের মালিক এটি ঠিক করেন।', 'The owner of the farm decides this.')}</p>}
                        <p className="hint">{tr('যেকোনো সময় বন্ধ করা যায়। পরের সপ্তাহের গড়ে আপনার খামার আর থাকবে না।', 'You can stop at any time. The average of the next week is then made without your farm.')}</p>
                    </div>
                </Panel>
            </div>
        </div>
    );
}

/** Questions about the own numbers (F133), answered by rules on this device. */
export function AskPage() {
    const { birds, cattle } = useFarm();
    const [text, setText] = useState('');
    const [asked, setAsked] = useState<string | null>(null);
    const examples = Core.examples();
    const a = asked ? Core.answer(asked) : null;
    const put = (q: string) => { setText(q); setAsked(q.trim() || null); };
    return (
        <div className="page">
            <Band dairy={cattle && !birds} icon="ui/question" title={tr('নিজের তথ্যকে প্রশ্ন', 'Ask your own numbers')} under={tr('উত্তর শুধু এই খামারে যা লেখা আছে তা থেকে', 'Answered only from what is written on this farm')}>
                <form className="asking" onSubmit={(e) => { e.preventDefault(); put(text); }}>
                    <input type="text" value={text} maxLength={200} onChange={(e) => setText(e.target.value)} aria-label={tr('প্রশ্ন', 'Question')} placeholder={examples[0] ?? tr('খাদ্য কত দিন চলবে?', 'How long will the feed last?')} />
                    <Button kind="main" icon="ui/magnifying-glass" type="submit">{tr('উত্তর দেখুন', 'Answer')}</Button>
                </form>
            </Band>
            <div className="columns wide-left">
                <Panel title={a?.title ?? tr('কী জানতে চান?', 'What do you want to know?')} under={a?.words}>
                    <div aria-live="polite">
                        {!a && <Empty icon="ui/question" title={tr('উপরে লিখুন, বা পাশের একটি বেছে নিন', 'Write above, or choose one beside this')} />}
                        {a && a.lines.length > 0 && (
                            <>
                                <h3 className="from">{tr('যে সংখ্যা থেকে', 'From these numbers')}</h3>
                                <ul className="list">{a.lines.map((l, i) => <Line key={i} icon={l.icon} title={l.title} under={l.under ?? undefined} value={l.value} />)}</ul>
                            </>
                        )}
                        {a?.vet && <ul className="list"><Line icon="ui/stethoscope" title={tr('লক্ষণ লিখে ডাক্তারকে পাঠান', 'Write the signs and send them to the vet')} to="/health" /></ul>}
                    </div>
                </Panel>
                <Panel title={tr('যেমন', 'For example')}>
                    <ul className="list">{examples.map((q) => <Line key={q} icon="ui/caret-right" title={q} onClick={() => put(q)} />)}</ul>
                </Panel>
            </div>
        </div>
    );
}
