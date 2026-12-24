import { useState } from 'react';
import { Core, Say, tr } from './core';
import { useFarm, type Entry } from './farm';
import { Button, Line, NumberField, Pick, TextField } from './parts';

const purses = ['cash', 'bkash', 'nagad', 'bank'];
const taka = () => tr('টাকা', 'taka');

const titles = (kind: string) => ({ hatchery: tr('হ্যাচারি', 'Hatchery'), buyer: tr('কে কিনলেন', 'Who bought'), dealer: tr('ডিলার', 'Dealer'), technician: tr('টেকনিশিয়ান', 'Technician'), centre: tr('সংগ্রহ কেন্দ্র', 'Collecting centre') })[kind] ?? tr('কার সঙ্গে', 'With whom');

/** Somebody the farm trades with: chosen from the list, or a new name that is saved together with the form. */
export type With = { id: string | null; fresh: string; name: string };

export function useWith(id: string | null = null): [With, (w: With) => void] {
    return useState<With>(() => ({ id, fresh: crypto.randomUUID(), name: '' }));
}
export const partyId = (w: With) => w.id ?? (w.name.trim() ? w.fresh : null);
export const partyEntry = (w: With, kind: string): Entry[] => (w.id === null && w.name.trim() ? [{ type: 'party.save', data: { id: w.fresh, kind, name: w.name.trim() } }] : []);

export function WithField({ kind, chosen, onChange, must, title }: { kind: string; chosen: With; onChange: (w: With) => void; must?: boolean; title?: string }) {
    const { s, can } = useFarm();
    const all = [...(s.parties ?? [])].sort((a, b) => Number(b.kind === kind) - Number(a.kind === kind) || a.name.localeCompare(b.name, 'bn'));
    const own = all.filter((p) => p.kind === kind);
    // A long list is searched by the browser itself.
    return (
        <>
            <label className="field">
                <span className="field-title">{title ?? titles(kind)}</span>
                <select value={chosen.id ?? ''} onChange={(e) => onChange({ ...chosen, id: e.target.value || null })}>
                    <option value="">{must ? tr('বেছে নিন', 'Choose') : tr('না দিলেও চলে', 'Optional')}</option>
                    {(own.length ? [own, all.filter((p) => p.kind !== kind)] : [all]).flat().map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
            </label>
            {chosen.id === null && can('buy') && <TextField title={tr('অথবা নতুন নাম', 'Or a new name')} value={chosen.name} maxLength={120} onChange={(name) => onChange({ ...chosen, name })} />}
        </>
    );
}

/** How something was paid: all of it, a part, or nothing yet. What is open stands with a name. */
export type Paying = { way: 'all' | 'part' | 'none'; paid: number | null; account: string; who: With };

export function usePaying(): [Paying, (p: Paying) => void] {
    return useState<Paying>(() => ({ way: 'all', paid: null, account: 'cash', who: { id: null, fresh: crypto.randomUUID(), name: '' } }));
}
const paidOf = (p: Paying, amount: number) => (p.way === 'all' ? amount : p.way === 'none' ? 0 : (p.paid ?? 0));
export const payOk = (p: Paying, amount: number) => p.way === 'all' || (partyId(p.who) !== null && (p.way === 'none' || (p.paid !== null && p.paid <= amount)));
export const payData = (p: Paying, amount: number) => ({
    ...(amount > 0 && p.way !== 'all' ? { paid_p: paidOf(p, amount) } : {}),
    account: p.account,
    ...(partyId(p.who) ? { party_id: partyId(p.who) } : {}),
});

export function PayFields({ pay, onChange, amount, kind }: { pay: Paying; onChange: (p: Paying) => void; amount: number; kind: string }) {
    const get = kind === 'buyer';
    const left = amount - paidOf(pay, amount);
    return (
        <>
            <Pick title={get ? tr('টাকা পেয়েছেন?', 'Did you get the money?') : tr('টাকা দিয়েছেন?', 'Did you pay?')} chosen={[pay.way]} onPick={(way) => onChange({ ...pay, way })}
                choices={[{ value: 'all', words: tr('সব', 'All of it') }, { value: 'part', words: tr('কিছু', 'A part') }, { value: 'none', words: tr('পুরো বাকি', 'Nothing yet') }]} />
            {pay.way === 'part' && (
                <NumberField title={get ? tr('পেয়েছেন', 'Got') : tr('দিয়েছেন', 'Paid')} unit={taka()} places={2} value={pay.paid} onChange={(paid) => onChange({ ...pay, paid })}
                    hint={pay.paid !== null && left >= 0 ? tr(`বাকি ${Say.taka(left)}`, `${Say.taka(left)} open`) : undefined} />
            )}
            <WithField kind={kind} chosen={pay.who} must={pay.way !== 'all'} onChange={(who) => onChange({ ...pay, who })} />
            {pay.way !== 'none' && (
                <Pick title={get ? tr('কোথায় রাখলেন?', 'Where did it go?') : tr('কোথা থেকে দিলেন?', 'Paid from')} chosen={[pay.account]} onPick={(account) => onChange({ ...pay, account })}
                    choices={purses.map((p) => ({ value: p, words: Core.purse(p) }))} />
            )}
        </>
    );
}

/** Until when a medicine holds a sale: null for free, `unknown` when nobody wrote the period. */
export function heldUntil(product: 'meat' | 'egg' | 'milk', day: string, about: { batch?: string; animal?: string }): string | 'unknown' | null {
    const all = Core.holds(product, day, about).map((h) => Core.calc<{ heldThrough: string | null }>('withdrawal', { lastDose: h.last_dose_on, days: h[`${product}_days`] ?? null }).heldThrough);
    return !all.length ? null : all.includes(null) ? 'unknown' : (all as string[]).sort().at(-1)!;
}

/** The lock of a medicine in a form that sells. An owner may pass it with a written reason. */
export function HoldField({ until, reason, onChange }: { until: string | 'unknown' | null; reason: string; onChange: (r: string) => void }) {
    const { can } = useFarm();
    if (!until) return null;
    return (
        <>
            <ul className="list">
                <Line held icon="farm/vial" title={until === 'unknown' ? tr('বিক্রি বন্ধ: ওষুধের পর কত দিন, জানা নেই', 'Sale held: the period of the medicine is not known') : tr(`${Say.date(until)} পর্যন্ত বিক্রি বন্ধ`, `Sale held through ${Say.date(until)}`)}
                    under={can('hold.override') ? tr('পার হতে চাইলে কারণ লিখুন। কারণটি ইতিহাসে থাকবে।', 'To pass it, write why. The reason stays in the history.') : tr('ওষুধের মেয়াদ চলছে। শুধু মালিক কারণ লিখে পার হতে পারেন।', 'A withdrawal period. Only the owner may pass it, with a reason.')} />
            </ul>
            {can('hold.override') && <TextField title={tr('কারণ', 'Reason')} value={reason} onChange={onChange} maxLength={300} />}
        </>
    );
}
export const useHoldOk = () => {
    const { can } = useFarm();
    return (until: string | null, reason: string) => !until || (can('hold.override') && reason.trim().length >= 5);
};

/** A price that moves by a taka with a press, or is typed. */
export function PriceStep({ value, onChange }: { value: number | null; onChange: (p: number | null) => void }) {
    const by = (n: number) => onChange(Math.max(0, (value ?? 0) + n));
    return (
        <div className="price-step">
            <Button icon="ui/arrow-down" onClick={() => by(-100)} aria-label={tr('এক টাকা কম', 'One taka less')} />
            <NumberField title={tr('আজকের দর, ১ কেজি', 'Price today, 1 kg')} unit={taka()} places={2} value={value} onChange={onChange} />
            <Button icon="ui/arrow-up" onClick={() => by(100)} aria-label={tr('এক টাকা বেশি', 'One taka more')} />
        </div>
    );
}
