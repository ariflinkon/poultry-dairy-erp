import { useEffect, useState } from 'react';
import { Core, Say, tr } from '../core';
import { call, Trouble, unitOf, useFarm, type Person } from '../farm';
import { Ask, Band, Button, Drawer, Empty, Failed, Form, Line, Loading, Panel, Pick, TextField, useOpen, useServer } from '../parts';

type Phone = { device: string; name: string | null; linked: boolean; people: string[]; used_at: number | null };

export function PeoplePage() {
    const { s } = useFarm();
    const open = useOpen();
    const people = s.people ?? [];
    const phones = useServer(() => call<{ phones: Phone[] }>('GET', 'phones'), []);
    const sheds = (p: Person) => (p.unit_ids ?? []).map((id) => unitOf(s, id)?.name).filter(Boolean).join(tr(' ও ', ' and ')) || tr('কোনো শেড দেওয়া হয়নি', 'no shed given');
    const off = (p: Phone) =>
        open(
            <Ask alarm title={tr('এই ফোন বাদ দেবেন?', 'Take this phone off?')} yes={tr('বাদ দিন', 'Take it off')} onClose={() => open(null)}
                words={tr('ফোনটি পরের বার নেটে এলে খামারের সব তথ্য মুছে যাবে। এখনও না পাঠানো লেখাও হারাবে।', 'The next time it has a network, everything of the farm on it is deleted, also what was not sent yet.')}
                onYes={async () => { await call('POST', 'phones/remove', { device: p.device }); phones.again(); }} />,
        );
    return (
        <div className="page">
            <Band title={tr('কর্মী ও ফোন', 'People and phones')} icon="ui/users-three" under={tr('কর্মী নিজের PIN দিয়ে ঢোকেন, শুধু নিজের শেড দেখেন, টাকা দেখেন না', 'A worker enters with a PIN of their own, sees only their sheds and no money')}
                actions={
                    <>
                        <Button icon="ui/qr-code" onClick={() => open(<LinkPhone />)}>{tr('ফোন যুক্ত করুন', 'Link a phone')}</Button>
                        <Button kind="main" icon="ui/plus" onClick={() => open(<PersonForm />)}>{tr('কর্মী যোগ করুন', 'Add a person')}</Button>
                    </>
                } />
            <div className="columns">
                <Panel title={tr('মানুষ', 'People')}>
                    <ul className="list">
                        {people.map((p) => (
                            <Line key={p.id} icon="ui/user-circle" title={p.name} under={[Core.role(p.role), p.role === 'worker' && sheds(p), p.role !== 'owner' && !p.pin && tr('PIN দেওয়া হয়নি', 'no PIN yet')].filter(Boolean).join(', ')}
                                onClick={p.role === 'owner' ? undefined : () => open(<PersonForm person={p} />)}
                                after={p.role !== 'owner' && <span className="row-buttons"><Button icon="ui/lock-key" onClick={() => open(<PinForm person={p} />)}>{p.pin ? tr('PIN বদলান', 'Change PIN') : tr('PIN দিন', 'Give a PIN')}</Button></span>} />
                        ))}
                    </ul>
                </Panel>
                <Panel title={tr('যুক্ত ফোন', 'Linked phones')} under={tr('ফোন হারালে এখান থেকে বাদ দিন', 'Take a lost phone off here')}>
                    {phones.wrong ? <Failed trouble={phones.wrong} again={phones.again} /> : !phones.got ? <Loading rows={3} /> : !phones.got.phones.length ? (
                        <Empty icon="ui/device-mobile" title={tr('কোনো ফোন যুক্ত নেই', 'No phone is linked')} words={tr('QR দিয়ে কর্মীর ফোন যুক্ত করলে এখানে আসবে।', 'Phones that you link with a QR code come here.')} />
                    ) : (
                        <ul className="list">
                            {phones.got.phones.map((p) => (
                                <Line key={p.device} icon="ui/device-mobile" title={p.name ?? tr('ফোন', 'Phone')}
                                    under={[...p.people.filter(Boolean), p.used_at && tr(`শেষ দেখা ${Say.when(Core.calc<string>('dhakaDate', { utcSeconds: p.used_at }))}`, `last seen ${Say.when(Core.calc<string>('dhakaDate', { utcSeconds: p.used_at }))}`)].filter(Boolean).join(', ')}
                                    after={<span className="row-buttons"><Button icon="ui/trash" onClick={() => off(p)}>{tr('বাদ দিন', 'Take off')}</Button></span>} />
                            ))}
                        </ul>
                    )}
                </Panel>
            </div>
        </div>
    );
}

const roleUnder = (role: string) =>
    ({
        worker: tr('নিজের শেডের দৈনিক হিসাব লেখেন। টাকা দেখেন না।', 'Writes the day of their own sheds. Does not see money.'),
        manager: tr('ব্যাচ, খাদ্য, খরচ ও বিক্রি লেখেন। লাভ দেখেন শুধু অনুমতি দিলে।', 'Writes batches, feed, costs and sales. Sees profit only when you allow it.'),
        field: tr('খামারে গিয়ে যা দেখেন তা লেখেন। টাকা দেখেন না।', 'Writes what they saw at the farms. Does not see money.'),
        vet: tr('চিকিৎসা ও টিকা লেখেন। টাকা দেখেন না।', 'Writes treatments and vaccines. Does not see money.'),
        accountant: tr('খরচ, বাকি ও রিপোর্ট দেখেন ও লেখেন।', 'Sees and writes costs, debts and reports.'),
    })[role];

function PersonForm({ person: old }: { person?: Person }) {
    const { s, write, desk } = useFarm();
    const open = useOpen();
    const [name, setName] = useState(old?.name ?? '');
    const [phone, setPhone] = useState(old?.phone ?? '');
    const [role, setRole] = useState(old?.role ?? (desk ? 'field' : 'worker'));
    const [units, setUnits] = useState<string[]>(old?.unit_ids ?? []);
    const [extra, setExtra] = useState<string[]>(old?.extra ?? []);
    const flip = (list: string[], x: string) => (list.includes(x) ? list.filter((y) => y !== x) : [...list, x]);
    const save = async () => {
        await write(
            {
                type: 'person.save',
                data: {
                    ...(old ? { id: old.id } : {}), name: name.trim(), ...(phone.trim() ? { phone: phone.trim().replace(/[০-৯]/g, (d) => String('০১২৩৪৫৬৭৮৯'.indexOf(d))) } : {}), role,
                    ...(role === 'worker' ? { unit_ids: units } : {}), ...(role === 'manager' ? { extra } : {}),
                },
            },
            old ? undefined : tr('যোগ হয়েছে। এবার তাঁকে একটি PIN দিন।', 'Added. Now give them a PIN.'),
        );
    };
    return (
        <Drawer title={old?.name ?? tr('কর্মী যোগ', 'Add a person')} icon="ui/user-circle" onClose={() => open(null)}>
            <Form ready={name.trim() !== ''} save={save} onDone={() => open(null)}>
                <TextField title={tr('নাম', 'Name')} value={name} onChange={setName} maxLength={120} />
                <TextField title={tr('ফোন নম্বর', 'Phone number')} placeholder={tr('না দিলেও চলে', 'Optional')} value={phone} onChange={setPhone} inputMode="tel" maxLength={20} />
                <Pick title={tr('কী কাজ করেন?', 'What do they do?')} choices={(desk ? ['field', 'manager', 'accountant'] : ['worker', 'manager', 'vet', 'accountant']).map((r) => ({ value: r, words: Core.role(r) }))} chosen={[role]} onPick={setRole} />
                <p className="hint">{roleUnder(role)}</p>
                {role === 'worker' && (s.units ?? []).length > 0 && <Pick many title={tr('কোন কোন শেড দেখবেন?', 'Which sheds?')} choices={s.units!.map((u) => ({ value: u.id, words: u.name, icon: u.type === 'shed' ? 'farm/shed' : 'farm/barn' }))} chosen={units} onPick={(u) => setUnits(flip(units, u))} />}
                {role === 'manager' && <Pick many title={tr('আর কী দেখতে পারবেন?', 'What else may they see?')} choices={[{ value: 'see.money', words: tr('খরচ ও লাভ', 'Costs and profit') }, { value: 'see.debts', words: tr('দেনা-পাওনা', 'Debts') }]} chosen={extra} onPick={(x) => setExtra(flip(extra, x))} />}
                {old && (
                    <Button icon="ui/sign-out" kind="alarm" onClick={() => open(
                        <Ask alarm title={tr(`${old.name}-এর প্রবেশ বন্ধ করবেন?`, `End the access of ${old.name}?`)} yes={tr('বন্ধ করুন', 'End it')} onClose={() => open(null)}
                            words={tr('সঙ্গে সঙ্গে আর ঢুকতে পারবেন না। ফোনে থাকা খামারের তথ্যও মুছে যাবে, পুরোনো লেখা থাকবে।', 'They cannot enter from now on. The copy of the farm on their phone is deleted too, and what they wrote stays.')}
                            onYes={async () => void (await write({ type: 'person.stop', data: { id: old.id } }, tr('প্রবেশ বন্ধ হয়েছে', 'The access has ended')))} />,
                    )}>{tr('কাজ ছেড়ে গেছেন', 'They left')}</Button>
                )}
            </Form>
        </Drawer>
    );
}

function PinForm({ person }: { person: Person }) {
    const { reload, tell } = useFarm();
    const open = useOpen();
    const [text, setText] = useState('');
    const pin = text.replace(/[০-৯]/g, (d) => String('০১২৩৪৫৬৭৮৯'.indexOf(d)));
    const whole = /^\d{6}$/.test(pin);
    const easy = /^(\d)\1{5}$/.test(pin) || ['123456', '654321'].includes(pin);
    return (
        <Drawer title={tr(`${person.name}-এর নতুন PIN`, `New PIN of ${person.name}`)} icon="ui/lock-key" onClose={() => open(null)}>
            <Form ready={whole && !easy} onDone={() => open(null)} save={async () => {
                await call('POST', `people/${person.id}/pin`, { pin });
                await reload();
                tell(tr('নতুন PIN চালু হয়েছে', 'The new PIN works now'));
            }}>
                <TextField title="PIN" hint={easy ? tr('এই PIN সহজে ধরা যায়। অন্যটি দিন।', 'This PIN is easy to guess. Choose another.') : tr('ঠিক ৬ সংখ্যা। পুরোনো PIN দিয়ে খোলা অ্যাপ বন্ধ হয়ে যাবে।', 'Exactly 6 digits. What the old PIN opened is closed.')} value={text} onChange={setText} inputMode="numeric" maxLength={6} />
            </Form>
        </Drawer>
    );
}

function LinkPhone() {
    const open = useOpen();
    const [code, setCode] = useState<string | null>(null);
    const [wrong, setWrong] = useState<Trouble | null>(null);
    const [turn, setTurn] = useState(0);
    const [left, setLeft] = useState(0);
    // Each code works once, so it is asked for exactly once per opening.
    useEffect(() => {
        let here = true;
        setCode(null);
        setWrong(null);
        call<{ code: string; seconds: number }>('POST', 'people/link-code').then((c) => here && (setCode(c.code), setLeft(c.seconds)), (e: Trouble) => here && setWrong(e));
        return () => {
            here = false;
        };
    }, [turn]);
    useEffect(() => {
        const tick = setInterval(() => setLeft((n) => Math.max(0, n - 1)), 1000);
        return () => clearInterval(tick);
    }, []);
    const rows = code ? Core.qr(code) : [];
    const n = rows.length;
    return (
        <Drawer title={tr('ফোন যুক্ত করুন', 'Link a phone')} icon="ui/qr-code" onClose={() => open(null)}>
            <div className="form-fields">
                <p className="lead">{tr('কর্মীর ফোনে অ্যাপ খুলে "কর্মীর ফোন যুক্ত করুন" চাপুন, তারপর এই QR স্ক্যান করুন। একবারই কাজ করবে।', 'Open the app on the phone of the worker, tap "Link a phone for workers" and scan this. It works once.')}</p>
                {wrong ? <Failed trouble={wrong} again={() => setTurn((t) => t + 1)} /> : !code ? <Loading rows={3} /> : left > 0 ? (
                    <>
                        <svg className="qr" viewBox={`-4 -4 ${n + 8} ${n + 8}`} role="img" aria-label={tr('যুক্ত করার QR', 'QR code for linking')} shapeRendering="crispEdges">
                            <rect x="-4" y="-4" width={n + 8} height={n + 8} fill="#fff" />
                            <path fill="#000" d={rows.flatMap((r, y) => [...r].flatMap((c, x) => (c === '1' ? [`M${x} ${y}h1v1h-1z`] : []))).join('')} />
                        </svg>
                        <p className="hint">{tr(`আর ${Say.number(Math.ceil(left / 60))} মিনিট কাজ করবে`, `Works for ${Math.ceil(left / 60)} more minutes`)}</p>
                    </>
                ) : <Empty icon="ui/clock-counter-clockwise" title={tr('এই QR-এর সময় শেষ', 'This code has run out')} />}
                {code && <Button icon="ui/arrows-clockwise" onClick={() => setTurn((t) => t + 1)}>{tr('নতুন QR', 'New code')}</Button>}
            </div>
        </Drawer>
    );
}
