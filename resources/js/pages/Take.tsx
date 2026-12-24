import { useState } from 'react';
import { Core, Say, tr } from '../core';
import { Trouble, url, useFarm } from '../farm';
import { Band, DayField, Line, Panel, Pic, Pick } from '../parts';

type When = { every: 'week' | 'month'; day: number } | null;

/** The reports of a span of days as PDF or Excel (F130), and the papers for an office (F131). */
export function TakePage({ span }: { span?: string }) {
    const { s, can, birds, cattle } = useFarm();
    const { kinds, spans } = Core.reports();
    const given = span?.match(/^(\d{4}-\d\d-\d\d)_(\d{4}-\d\d-\d\d)$/);
    const [from, setFrom] = useState(given?.[1] ?? spans[0].from);
    const [to, setTo] = useState(given?.[2] ?? spans[0].to);
    const fine = from <= to;
    const file = (what: string, as: string) => url(`api/v1/papers/report?what=${what}&from=${from}&to=${to}&as=${as}&lang=${tr('bn', 'en')}`);
    return (
        <div className="page">
            <Band dairy={cattle && !birds} icon="ui/file-pdf" title={tr('রিপোর্ট', 'Reports')} under={fine ? `${Say.date(from)} – ${Say.date(to)}` : tr('শেষের দিনটি শুরুর আগে পড়েছে', 'The last day lies before the first')}>
                <Pick chosen={[spans.find((x) => x.from === from && x.to === to)?.words ?? '']} onPick={(w) => { const x = spans.find((y) => y.words === w)!; setFrom(x.from); setTo(x.to); }} choices={spans.map((x) => ({ value: x.words, words: x.words }))} />
            </Band>
            <div className="columns wide-left">
                <Panel title={tr('কোনটি নেবেন', 'Which one')} under={tr('PDF ছাপা বা পাঠানোর জন্য, Excel হিসাব করার জন্য', 'PDF to print or send, Excel to go on counting')}>
                    <ul className="list">
                        {kinds.map((k) => (
                            <Line key={k.id} icon={k.icon} title={k.title} under={k.about} after={
                                <span className="row-buttons">
                                    {(['pdf', 'xlsx'] as const).map((as) => (
                                        <a key={as} className="button quiet" aria-disabled={!fine} href={fine ? file(k.id, as) : undefined} aria-label={`${k.title}, ${as === 'pdf' ? 'PDF' : 'Excel'}`} download>
                                            <Pic name={as === 'pdf' ? 'ui/file-pdf' : 'ui/download-simple'} size={20} />{as === 'pdf' ? 'PDF' : 'Excel'}
                                        </a>
                                    ))}
                                </span>
                            } />
                        ))}
                    </ul>
                </Panel>
                <div className="stack">
                    <Panel title={tr('অন্য দিন', 'Other days')}>
                        <div className="settings">
                            <DayField title={tr('শুরু', 'From')} day={from} onChange={setFrom} />
                            <DayField title={tr('শেষ', 'To')} day={to} onChange={setTo} />
                        </div>
                    </Panel>
                    {can('farm.manage') && <Remind today={s.today} />}
                    {can('farm.manage') && (
                        <Panel title={tr('খামারের সব তথ্য', 'Everything of the farm')} under={tr('যা যা লেখা হয়েছে সব, একটি Excel ফাইলে। প্যাকেজের মেয়াদ শেষ হলেও নিতে পারবেন।', 'All that was ever written, in one Excel file. You can take it also after the package has ended.')}>
                            <p className="soft">{tr('ফাইলে নাম, ফোন ও টাকার হিসাব থাকে, তাই নিজের কাছে রাখুন। ছবি এই ফাইলে থাকে না, অ্যাপে দেখা যায়।', 'The file holds names, phone numbers and money, so keep it to yourself. Photos are not in it; they are seen in the app.')}</p>
                            <div className="buttons"><a className="button" href={url(`api/v1/papers/all?lang=${tr('bn', 'en')}`)} download><Pic name="ui/stack" size={20} />{tr('সব তথ্য নামান', 'Take everything')}</a></div>
                        </Panel>
                    )}
                </div>
            </div>
        </div>
    );
}

/** On which day the report stands in the list of today. */
function Remind({ today }: { today: string }) {
    const { setting, write, tell } = useFarm();
    const { weekdays } = Core.reports();
    const now = setting<When>('report', null);
    const keep = async (report: When) => {
        try {
            await write({ type: 'farm.save', data: { settings: { report } } });
        } catch (e) {
            if (!(e instanceof Trouble)) throw e;
            tell(e.message);
        }
    };
    return (
        <Panel title={tr('নির্দিষ্ট দিনে মনে করাবে', 'Remind on a fixed day')} under={tr('সেদিন আজকের কাজে রিপোর্টটি থাকবে', 'It then stands in the work of the day')}>
            <div className="settings">
                <Pick chosen={[now?.every ?? '']} onPick={(e) => void keep(e === '' ? null : { every: e as 'week' | 'month', day: 1 })} choices={[{ value: '', words: tr('লাগবে না', 'No') }, { value: 'week', words: tr('প্রতি সপ্তাহে', 'Every week') }, { value: 'month', words: tr('প্রতি মাসে', 'Every month') }]} />
                {now?.every === 'week' && <Pick chosen={[now.day]} onPick={(day) => void keep({ every: 'week', day })} choices={weekdays.map((words, i) => ({ value: i + 1, words }))} />}
                {now?.every === 'month' && <Pick chosen={[now.day]} onPick={(day) => void keep({ every: 'month', day })} choices={[...new Set([1, 5, 10, 15, 25, now.day])].sort((a, b) => a - b).map((d) => ({ value: d, words: Say.date(`${today.slice(0, 7)}-${String(d).padStart(2, '0')}`).split(' ')[0] }))} />}
            </div>
        </Panel>
    );
}
