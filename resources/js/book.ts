// What the changed cells of the book mean as entries. No page and no network here, so that every rule has a test.
import { parseFixed } from './numbers';

export const flockFields = ['dead', 'culled', 'feed', 'water', 'temp'] as const;
export type FlockField = (typeof flockFields)[number];

/** How each column is written: whole birds, thousandths of a sack or litre, tenths of a degree. */
export const places: Record<FlockField, number> = { dead: 0, culled: 0, feed: 3, water: 3, temp: 1 };

/** The row of one shed on one day, as it was changed. An emptied cell is null. */
export type Changed = Partial<Record<FlockField, number | null>>;

export function readCell(text: string, decimals: number): { ok: boolean; value: number | null } {
    if (text.trim() === '') return { ok: true, value: null };
    const value = parseFixed(text, decimals);
    return { ok: value !== null, value };
}

/** Grams from thousandths of a unit, rounded once at the end. */
export const grams = (thousandths: number, each: number): number => Math.floor((thousandths * each) / 1000 + 0.5);

/** A day that nobody wrote yet. Dead birds that were left empty are none; water that was left empty is unknown and stays out. */
export function newDay(batch: string, c: Changed, feed: { item: string; each: number } | null): Record<string, unknown> {
    return {
        batch_id: batch,
        dead: c.dead ?? 0,
        culled: c.culled ?? 0,
        ...(c.feed && feed ? { feed: [{ item_id: feed.item, g: grams(c.feed, feed.each) }] } : {}),
        ...(c.water != null ? { water_ml: c.water } : {}),
        ...(c.temp != null ? { temp_c10: c.temp } : {}),
    };
}

type Daily = { batch_id: string; dead?: number; culled?: number; feed?: { item_id: string; g: number }[]; water_ml?: number | null; temp_c10?: number | null } & Record<string, unknown>;

/**
 * The same day put right: only what was changed differs, and a note or a cause that stands there stays.
 * Null when two kinds of feed are written, because the one number of the cell does not say which of them changed.
 */
export function rightDay(old: Daily, c: Changed, feed: { item: string; each: number } | null): Record<string, unknown> | null {
    const now: Daily = { ...old };
    if ('dead' in c) now.dead = c.dead ?? 0;
    if ('culled' in c) now.culled = c.culled ?? 0;
    if ('water' in c) c.water === null ? delete now.water_ml : (now.water_ml = c.water);
    if ('temp' in c) c.temp === null ? delete now.temp_c10 : (now.temp_c10 = c.temp);
    if ('feed' in c) {
        const before = old.feed ?? [];
        if (before.length > 1) return null;
        const item = before[0]?.item_id ?? feed?.item;
        if (!c.feed) delete now.feed;
        else if (!item || !feed) return null;
        else now.feed = [{ item_id: item, g: grams(c.feed, feed.each) }];
    }
    return now;
}

export type MilkData = { session: 'am' | 'pm'; cows?: { animal_id: string; ml: number }[]; total_ml?: number } & Record<string, unknown>;

/**
 * The changed milk of one milking. What stands in an entry already corrects that entry, and the rest becomes one new entry.
 * An emptied cell takes the cow out; an entry without any cow left is taken back as a whole (`data` is null).
 */
export function milkEntries(session: 'am' | 'pm', changed: Record<string, number | null>, written: { id: number; data: MilkData }[]): { fix: { id: number; data: MilkData | null }[]; fresh: MilkData | null } {
    const rest = { ...changed };
    const fix: { id: number; data: MilkData | null }[] = [];
    for (const w of written) {
        if (w.data.session !== session || !w.data.cows?.some((c) => c.animal_id in rest)) continue;
        const cows = w.data.cows.flatMap((c) => {
            if (!(c.animal_id in rest)) return [c];
            const ml = rest[c.animal_id];
            delete rest[c.animal_id];
            return ml === null ? [] : [{ animal_id: c.animal_id, ml }];
        });
        fix.push({ id: w.id, data: cows.length ? { ...w.data, cows } : null });
    }
    const cows = Object.entries(rest).flatMap(([animal_id, ml]) => (ml === null ? [] : [{ animal_id, ml }]));
    return { fix, fresh: cows.length ? { session, cows } : null };
}
