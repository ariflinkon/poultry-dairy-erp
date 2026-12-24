import { readFileSync } from 'node:fs';
import { beforeAll, describe, expect, it } from 'vitest';
import { milkEntries, newDay, readCell, rightDay } from './book';
import { area, fromClipboard, spread, step, toClipboard } from './grid';
import { parseFixed, plainFixed } from './numbers';

describe('numbers', () => {
    it('reads both kinds of digits, commas and a point', () => {
        expect(parseFixed('১,২৩৪', 0)).toBe(1234);
        expect(parseFixed('12.5', 3)).toBe(12500);
        expect(parseFixed('.5', 1)).toBe(5);
        expect(parseFixed('৩১.০', 1)).toBe(310);
    });
    it('never makes a figure out of a slip', () => {
        for (const slip of ['', '.', 'x', '12x', '1.2.3', '-4', '1/2']) expect(parseFixed(slip, 3)).toBeNull();
        expect(parseFixed('1.5', 0)).toBeNull();
        expect(parseFixed('1.0005', 3)).toBeNull();
    });
    it('goes back the same way', () => {
        for (const [v, p] of [[12500, 3], [0, 0], [5, 1], [1234, 0], [7, 3]]) expect(parseFixed(plainFixed(v, p), p)).toBe(v);
        expect(plainFixed(12500, 3)).toBe('12.5');
    });
});

describe('paste', () => {
    it('takes a block from Excel with its last line break', () => expect(fromClipboard('1\t2\r\n3\t4\r\n')).toEqual([['1', '2'], ['3', '4']]));
    it('takes quoted cells', () => expect(fromClipboard('"a\nb"\t"say ""hi"""')).toEqual([['a\nb', 'say "hi"']]));
    it('comes back as it went', () => {
        const rows = [['1', 'a\tb'], ['"x"', '']];
        expect(fromClipboard(toClipboard(rows))).toEqual(rows);
    });
    it('fills what is marked with one cell', () => expect(spread([['3']], { row: 2, col: 1 }, { row: 0, col: 1 }, { rows: 5, cols: 5 }).cells.map((c) => c.row)).toEqual([0, 1, 2]));
    it('says what does not fit', () => {
        const got = spread([['1', '2'], ['3', '4']], { row: 4, col: 4 }, { row: 4, col: 4 }, { rows: 5, cols: 5 });
        expect(got.cells).toEqual([{ row: 4, col: 4, text: '1' }]);
        expect(got.outside).toBe(3);
    });
    it('keeps the cursor inside', () => {
        expect(step({ row: 0, col: 0 }, 'ArrowUp', { rows: 3, cols: 3 })).toEqual({ row: 0, col: 0 });
        expect(step({ row: 0, col: 0 }, 'ArrowDown', { rows: 3, cols: 3 }, true)).toEqual({ row: 2, col: 0 });
        expect(step({ row: 1, col: 1 }, 'a', { rows: 3, cols: 3 })).toBeNull();
        expect(area({ row: 2, col: 3 }, { row: 0, col: 4 })).toEqual({ top: 0, bottom: 2, left: 3, right: 4 });
    });
});

describe('days of a shed', () => {
    const feed = { item: 'f', each: 50000 };
    it('writes a new day, and leaves out what is unknown', () => {
        expect(newDay('b', { dead: 3, feed: 4500 }, feed)).toEqual({ batch_id: 'b', dead: 3, culled: 0, feed: [{ item_id: 'f', g: 225000 }] });
        expect(newDay('b', { water: 0 }, feed)).toEqual({ batch_id: 'b', dead: 0, culled: 0, water_ml: 0 });
    });
    it('puts right only what was changed', () => {
        const old = { batch_id: 'b', dead: 3, culled: 1, feed: [{ item_id: 'old', g: 100 }], water_ml: 900, note: 'n' };
        expect(rightDay(old, { dead: 5 }, feed)).toEqual({ ...old, dead: 5 });
        expect(rightDay(old, { feed: 1000 }, feed)).toEqual({ ...old, feed: [{ item_id: 'old', g: 50000 }] });
        expect(rightDay(old, { water: null }, feed)).not.toHaveProperty('water_ml');
        expect(old.water_ml).toBe(900);
    });
    it('does not guess between two feeds', () => {
        const old = { batch_id: 'b', feed: [{ item_id: 'x', g: 1 }, { item_id: 'y', g: 2 }] };
        expect(rightDay(old, { feed: 1000 }, feed)).toBeNull();
        expect(rightDay(old, { dead: 1 }, feed)).toEqual({ ...old, dead: 1 });
    });
    it('tells an empty cell from a wrong one', () => {
        expect(readCell(' ', 0)).toEqual({ ok: true, value: null });
        expect(readCell('২x', 0).ok).toBe(false);
    });
});

describe('milk', () => {
    const am = { id: 7, data: { session: 'am' as const, cows: [{ animal_id: 'a', ml: 5000 }, { animal_id: 'b', ml: 6000 }] } };
    it('corrects what is written and adds the rest', () => {
        const got = milkEntries('am', { a: 5500, c: 4000 }, [am]);
        expect(got.fix).toEqual([{ id: 7, data: { session: 'am', cows: [{ animal_id: 'a', ml: 5500 }, { animal_id: 'b', ml: 6000 }] } }]);
        expect(got.fresh).toEqual({ session: 'am', cows: [{ animal_id: 'c', ml: 4000 }] });
    });
    it('takes back an entry that has no cow left', () => expect(milkEntries('am', { a: null, b: null }, [am])).toEqual({ fix: [{ id: 7, data: null }], fresh: null }));
    it('leaves the other milking alone', () => expect(milkEntries('pm', { a: 1 }, [am]).fix).toEqual([]));
});

describe('the core of the phone, in a browser', () => {
    beforeAll(async () => {
        Object.assign(globalThis, { self: globalThis });
        await import('./core/core.js' as string);
    });
    it('gives the answers of shared/calc-vectors.json', () => {
        const all = JSON.parse(readFileSync('shared/calc-vectors.json', 'utf8'));
        const list = (all.vectors ?? all.cases ?? all) as { fn: string; in: unknown; out: unknown }[];
        expect(list.length).toBeGreaterThan(50);
        for (const v of list) expect(JSON.parse(farmCore('calc', JSON.stringify([v.fn, v.in]))), JSON.stringify(v)).toEqual(v.out);
    });
});
