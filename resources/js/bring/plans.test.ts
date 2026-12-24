import { describe, expect, it } from 'vitest';
import type { State } from '../farm';
import { fields, guess, make, monthFirst, readDay, readNumber, type Options, type What } from './plans';

const farm = {
    today: '2027-02-01',
    animals: [{ id: 'cow-1', tag: 'K1', name: 'লালী' }, { id: 'cow-2', tag: 'K2', name: null }],
    parties: [{ id: 'p', name: 'রহিম ফিড' }], items: [{ id: 'feed', kind: 'feed', name: 'গ্রোয়ার', pack: 50000 }], milk: [{ on: '2027-01-31', session: 'am', cows: { 'cow-1': 5000 }, total_ml: 5000 }],
    batches: [{ id: 'b', name: 'ব্যাচ ৭', placed_on: '2027-01-01', days: [{ on: '2027-01-05', written: true }] }],
} as unknown as State;
const usual: Options = { account: 'opening', batch: 'b', feed: 'feed', feedIn: 'kg' };

const bring = (what: What, text: string, o: Partial<Options> = {}) => {
    const rows = text.trim().split('\n').map((l) => l.split('|').map((c) => c.trim()));
    const { head, cols } = guess(what, rows);
    const made = make(what, rows, head, cols, { ...usual, ...o }, farm);
    return { ...made, entries: made.good.flatMap((g) => g.entries), why: Object.fromEntries(made.bad.map((b) => [b.line, b.why])) };
};
const data = (e: { data: Record<string, unknown> }) => ({ ...e.data, id: undefined });

describe('days and numbers', () => {
    it('reads how farmers write a day', () => {
        for (const t of ['৫/৩/২৬', '05-03-2026', '5.3.2026', '2026-03-05', '৫ মার্চ ২০২৬', '5-Mar-26', 'March 5, 2026', '2026-03-05T00:00:00']) expect(readDay(t), t).toBe('2026-03-05');
        for (const t of ['31/2/2026', '5/13/2026', '5/3', 'কাল', '', '46022', '5/3/1026']) expect(readDay(t), t).toBeNull();
    });
    it('sees that a file writes the month first', () => {
        expect(monthFirst(['1/5/2026', '1/25/2026'])).toBe(true);
        expect(monthFirst(['5/1/2026', '25/1/2026'])).toBe(false);
        expect(monthFirst(['1/5/2026', '2/5/2026'])).toBe(false);
        expect(readDay('1/25/2026', true)).toBe('2026-01-25');
    });
    it('reads money and weight with their words, and rounds a formula once', () => {
        expect(['৳১,২০০/-', '1200 টাকা', '১২০০.০০', '1200.004999'].map((t) => readNumber(t, 2))).toEqual([120000, 120000, 120000, 120000]);
        expect(readNumber('১২.৫ কেজি', 3)).toBe(12500);
        for (const t of ['-5', '১২ বস্তা ৩', 'প্রায় ১০', '']) expect(readNumber(t, 2), t).toBeNull();
    });
});

describe('columns', () => {
    it('knows every column of the sample file', () => {
        for (const what of ['animals', 'parties', 'items', 'expenses', 'days', 'milk', 'sales'] as const) {
            const all = fields(what);
            expect(guess(what, [all.map((f) => f.title)]), what).toEqual({ head: 0, cols: Object.fromEntries(all.map((f, i) => [f.key, i])) });
        }
    });
    it('finds the names below the title of the page', () => expect(guess('expenses', [['রহমান খামার'], [], ['ক্রম', 'তারিখ', 'বিবরণ', 'মোট খরচ (টাকা)']])).toEqual({ head: 2, cols: { day: 1, note: 2, amount: 3 } }));
});

describe('lines become entries', () => {
    it('animals', () => {
        const got = bring('animals', `ট্যাগ | নাম | লিঙ্গ | অবস্থা | শেষ বাচ্চা
            K9 | ময়না | | দুধে আছে | ১/১২/২৬
            K1 | | | শুকনা |
            K10 | | | |
            K11 | | ষাঁড় | |
            K9 | | | শুকনা |
            K12 | | | বাছুর |`);
        expect(got.entries.map(data)).toEqual([{ species: 'cow', sex: 'f', state: 'milking', tag: 'K9', name: 'ময়না', calved_on: '2026-12-01' }, { species: 'cow', sex: 'm', state: 'bull', tag: 'K11' }].map((x) => ({ ...x, id: undefined, name: x.name?.normalize('NFC') })).map((x) => (x.name === undefined ? { ...x, name: undefined } : x)));
        expect(Object.keys(got.why)).toEqual(['3', '4', '6', '7']);
    });
    it('names with their old debts, and the zero that Excel took from a phone', () => {
        const got = bring('parties', `নাম | ফোন | পাওনা | দেনা
            করিম | 1711000000 | ৩,০০০ |
            রহিম ফিড | | | 500`);
        expect(got.entries.map((e) => [e.type, e.data.kind ?? e.data.way, e.data.phone ?? e.data.amount_p])).toEqual([['party.save', 'buyer', '01711000000'], ['debt.open', 'owes_us', 300000]]);
        expect(got.entries[1].data.party_id).toBe(got.entries[0].data.id);
        expect(Object.keys(got.why)).toEqual(['3']);
    });
    it('what is in store, in bags or kilograms, never without its price', () => {
        const got = bring('items', `নাম | ধরন | পরিমাণ | একক | বস্তার ওজন | মোট দাম
            লেয়ার ফিড | খাদ্য | ১০.৫ | বস্তা | ৫০ | 30000
            ভুট্টা | | ২০০ | | | 6000
            ORS | ওষুধ | ১২ | | | 240
            ভুসি | | 5 | বস্তা | | 100
            খৈল | | 5 | | |`);
        expect(got.entries.filter((e) => e.type === 'stock.buy').map((e) => [e.data.qty, e.data.cost_p, e.data.account])).toEqual([[525000, 3000000, 'opening'], [200000, 600000, 'opening'], [12, 24000, 'opening']]);
        expect(Object.keys(got.why)).toEqual(['5', '6']);
    });
    it('costs, the oldest first, and what is not known as another cost with its words', () => {
        const got = bring('expenses', `তারিখ | খাত | টাকা | বিবরণ | ব্যাচ
            ৫/১/২৭ | কারেন্ট বিল | ১২০০ | জানুয়ারি |
            ৩/১/২৭ | দারোয়ান | ৫০০ | |
            ৪/১/২৭ | মজুরি | 700 | | ব্যাচ ৭
            ৪/৩/২৭ | মজুরি | 700 | |
            ৪/১/২৭ | মজুরি | | |
            ৪/১/২৭ | মজুরি | 5 | | ব্যাচ ১`);
        expect(got.entries.map((e) => [e.day, e.data.kind, e.data.amount_p, e.data.note, e.data.batch_id])).toEqual([['2027-01-03', 'other', 50000, 'দারোয়ান'.normalize('NFC'), undefined], ['2027-01-04', 'labour', 70000, undefined, 'b'], ['2027-01-05', 'power', 120000, 'জানুয়ারি'.normalize('NFC'), undefined]].map((r) => [...r]));
        expect(Object.keys(got.why)).toEqual(['5', '6', '7']);
        expect(got.days).toEqual(['2027-01-03', '2027-01-05']);
    });
    it('the days of a batch, in bags', () => {
        const got = bring('days', `তারিখ | মৃত | খাদ্য | ডিম
            ২/১/২৭ | ২ | 1.5 | 10
            ৫/১/২৭ | ১ | |
            ৩১/১২/২৬ | ১ | |
            ২/১/২৭ | ১ | |`, { feedIn: 'bag' });
        expect(got.entries).toEqual([{ type: 'batch.daily', day: '2027-01-02', data: { batch_id: 'b', dead: 2, culled: 0, feed: [{ item_id: 'feed', g: 75000 }] } }, { type: 'eggs.collect', day: '2027-01-02', data: { batch_id: 'b', good: 10 } }]);
        expect(Object.keys(got.why)).toEqual(['3', '4', '5']);
    });
    it('the milk of one session of all cows is one entry', () => {
        const got = bring('milk', `তারিখ | গাভী | সকাল | বিকাল
            ৩০/১/২৭ | k1 | ৫.৫ | ৪
            ৩০/১/২৭ | K2 | 6 |
            ৩১/১/২৭ | লালী | 5 |
            ৩০/১/২৭ | K77 | 5 |`);
        expect(got.good.map((g) => [g.lines, g.entries[0].data])).toEqual([[[2, 3], { session: 'am', cows: [{ animal_id: 'cow-1', ml: 5500 }, { animal_id: 'cow-2', ml: 6000 }] }], [[2], { session: 'pm', cows: [{ animal_id: 'cow-1', ml: 4000 }] }]]);
        expect(Object.keys(got.why)).toEqual(['4', '5']);
        expect(bring('milk', 'তারিখ | সকাল\n৩০/১/২৭ | ৫০').entries[0].data).toEqual({ session: 'am', total_ml: 50000 });
    });
    it('sales, only when quantity, rate and amount fit together', () => {
        const got = bring('sales', `তারিখ | কী বিক্রি | পরিমাণ | দর | মোট টাকা
            ৩০/১/২৭ | দুধ | ১০.৫ | ৬০ | ৬৩০
            ৩০/১/২৭ | | ১০ | | ৬৫৫
            ৩০/১/২৭ | গোবর | | | ৫০০
            ৩০/১/২৭ | দুধ | ১০ | ৬০ | ৭০০`);
        expect(got.entries.map((e) => [e.type, e.data.ml ?? e.data.what, e.data.price_p ?? e.data.amount_p])).toEqual([['milk.sell', 10500, 6000], ['milk.sell', 10000, 6550], ['other.sell', 'dung', 50000]]);
        expect(Object.keys(got.why)).toEqual(['5']);
    });
});
