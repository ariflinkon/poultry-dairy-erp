import { fromBijoy, looksBijoy } from './bijoy';

/** Reads .xlsx and .csv in the browser. The file itself never leaves the computer; only the lines that were chosen are sent. */

export type Sheet = { name: string; rows: string[][] };
export type Read = { sheets: Sheet[]; bijoy: boolean };
export type WhyNot = 'old_excel' | 'not_a_table' | 'too_big' | 'locked';

export class Unread extends Error {
    constructor(readonly why: WhyNot) {
        super(why);
    }
}

export const MOST_ROWS = 5000;
const MOST_BYTES = 60_000_000;

export async function readFile(name: string, bytes: Uint8Array<ArrayBuffer>, bijoy: 'guess' | 'yes' | 'no' = 'guess'): Promise<Read> {
    if (bytes[0] === 0x50 && bytes[1] === 0x4b) return readXlsx(bytes, bijoy);
    // Both an .xls and a workbook with a password begin like this.
    if (bytes[0] === 0xd0 && bytes[1] === 0xcf) throw new Unread(/\.xlsx$/i.test(name) ? 'locked' : 'old_excel');
    if (bytes.length > MOST_BYTES) throw new Unread('too_big');
    const text = words(bytes);
    if (text.includes('\0')) throw new Unread('not_a_table');
    const rows = tidy(readCsv(text));
    const old = bijoy === 'yes' || (bijoy === 'guess' && rows.slice(0, 200).flat().filter(looksBijoy).length > 1);
    return { sheets: rows.length ? [{ name: '', rows: old ? rows.map((r) => r.map(plainOrBijoy)) : rows }] : [], bijoy: old };
}

/** A number, a date or a phone stays; every other word of a Bijoy file is turned. */
const plainOrBijoy = (cell: string) => (/^[\d\s.,:/+-]*$/.test(cell) ? cell : fromBijoy(cell));

function words(bytes: Uint8Array<ArrayBuffer>): string {
    if (bytes[0] === 0xff && bytes[1] === 0xfe) return new TextDecoder('utf-16le').decode(bytes);
    if (bytes[0] === 0xfe && bytes[1] === 0xff) return new TextDecoder('utf-16be').decode(bytes);
    try {
        return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    } catch {
        return new TextDecoder('windows-1252').decode(bytes);
    }
}

export function readCsv(text: string): string[][] {
    const head = text.slice(0, 5000).replace(/"[^"]*"/g, '').split(/\r?\n/, 5).join('\n');
    const between = ['\t', ';', ','].map((c) => [head.split(c).length, c] as const).sort((a, b) => b[0] - a[0])[0][1];
    const rows: string[][] = [[]];
    let cell = '', quoted = false;
    for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (quoted) {
            if (c !== '"') cell += c;
            else if (text[i + 1] === '"') cell += text[++i];
            else quoted = false;
        } else if (c === '"' && cell === '') quoted = true;
        else if (c === between || c === '\n') {
            rows[rows.length - 1].push(cell.replace(/\r$/, ''));
            cell = '';
            if (c === '\n') rows.push([]);
        } else cell += c;
    }
    rows[rows.length - 1].push(cell);
    return rows;
}

function tidy(rows: string[][]): string[][] {
    const out = rows.map((r) => r.map((c) => c.replace(/[\s\u00a0\ufeff]+/g, ' ').trim()));
    while (out.length && out[out.length - 1].every((c) => c === '')) out.pop();
    if (out.length > MOST_ROWS + 1) throw new Unread('too_big');
    return out;
}

// ---- the parts of an .xlsx: a zip with XML inside

async function unzip(bytes: Uint8Array<ArrayBuffer>): Promise<(name: string) => Promise<string | null>> {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.length);
    let end = bytes.length - 22;
    while (end >= 0 && view.getUint32(end, true) !== 0x06054b50) end--;
    if (end < 0) throw new Unread('not_a_table');
    const parts = new Map<string, { at: number; size: number; way: number }>();
    let at = view.getUint32(end + 16, true);
    for (let n = view.getUint16(end + 10, true); n > 0 && at + 46 <= bytes.length && view.getUint32(at, true) === 0x02014b50; n--) {
        const long = view.getUint16(at + 28, true);
        parts.set(new TextDecoder().decode(bytes.subarray(at + 46, at + 46 + long)), { at: view.getUint32(at + 42, true), size: view.getUint32(at + 20, true), way: view.getUint16(at + 10, true) });
        at += 46 + long + view.getUint16(at + 30, true) + view.getUint16(at + 32, true);
    }
    return async (name) => {
        const p = parts.get(name);
        if (!p) return null;
        if (p.at + 30 > bytes.length) throw new Unread('not_a_table');
        const from = p.at + 30 + view.getUint16(p.at + 26, true) + view.getUint16(p.at + 28, true);
        const packed = bytes.subarray(from, from + p.size);
        if (p.way === 0) return new TextDecoder().decode(packed);
        if (p.way !== 8) throw new Unread('not_a_table');
        const reader = new Blob([packed]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
        const decode = new TextDecoder();
        let out = '', size = 0;
        for (;;) {
            const { done, value } = await reader.read().catch(() => { throw new Unread('not_a_table'); });
            if (done) return out + decode.decode();
            // A small file can hold a very large one.
            if ((size += value.length) > MOST_BYTES) {
                await reader.cancel();
                throw new Unread('too_big');
            }
            out += decode.decode(value, { stream: true });
        }
    };
}

const plain = (s: string) => s.replace(/<[^>]*>/g, '').replace(/&(?:#(\d+)|#x([\da-f]+)|(\w+));/gi, (all, ten, hex, name) =>
    ten ? String.fromCodePoint(Number(ten)) : hex ? String.fromCodePoint(parseInt(hex, 16)) : ({ amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }[name as string] ?? all)).replace(/_x000D_/g, '');
const attr = (tag: string, name: string) => new RegExp(`\\s${name}="([^"]*)"`).exec(tag)?.[1];
const all = (xml: string, tag: string) => [...xml.matchAll(new RegExp(`<(?:\\w+:)?${tag}(\\s[^>]*?)?(?:/>|>([\\s\\S]*?)</(?:\\w+:)?${tag}>)`, 'g'))].map((m) => ({ tag: m[1] ?? '', inside: m[2] ?? '' }));
const inner = (xml: string | null, tag: string) => (xml ? all(xml, tag)[0]?.inside ?? '' : '');

const isBijoy = (font: string | undefined) => !!font && /MJ$|^Sutonny|^Bijoy/i.test(font) && !/OMJ$|Unicode/i.test(font);

async function readXlsx(bytes: Uint8Array<ArrayBuffer>, bijoy: 'guess' | 'yes' | 'no'): Promise<Read> {
    const part = await unzip(bytes);
    const book = await part('xl/workbook.xml');
    if (!book) throw new Unread('not_a_table');
    const styles = await part('xl/styles.xml');
    const fonts = all(inner(styles, 'fonts'), 'font').map((f) => isBijoy(attr(all(f.inside, 'name')[0]?.tag ?? '', 'val')));
    const formats = new Map(all(inner(styles, 'numFmts'), 'numFmt').map((f) => [Number(attr(f.tag, 'numFmtId')), plain(attr(f.tag, 'formatCode') ?? '')]));
    const looks = all(inner(styles, 'cellXfs'), 'xf').map((x) => {
        const id = Number(attr(x.tag, 'numFmtId') ?? 0), code = (formats.get(id) ?? '').replace(/"[^"]*"|\[[^\]]*\]|\\./g, '');
        return { date: (id >= 14 && id <= 17) || id === 22 || (id >= 27 && id <= 36) || (id >= 50 && id <= 58) || (/[dy]/i.test(code) && !/[#0]/.test(code.replace(/0+$/, ''))), bijoy: fonts[Number(attr(x.tag, 'fontId') ?? 0)] ?? false };
    });
    let turned = false;
    const word = (text: string, old: boolean) => {
        if (bijoy === 'no' || !(old || bijoy === 'yes')) return text;
        turned = true;
        return plainOrBijoy(text);
    };
    // A cell may have several pieces, each in its own font. What sounds the letters out is not part of the word.
    const texts = all(inner(await part('xl/sharedStrings.xml'), 'sst'), 'si').map((si) => {
        const xml = si.inside.replace(/<rPh[\s\S]*?<\/rPh>/g, '');
        const runs = all(xml, 'r');
        return runs.length ? runs.map((r) => ({ text: all(r.inside, 't').map((t) => plain(t.inside)).join(''), bijoy: isBijoy(attr(all(r.inside, 'rFont')[0]?.tag ?? '', 'val')) as boolean | null }))
            : [{ text: all(xml, 't').map((t) => plain(t.inside)).join(''), bijoy: null as boolean | null }];
    });
    const since = /date1904="(?:1|true)"/.test(book) ? 24107 : 25569;
    const targets = new Map(all(inner(await part('xl/_rels/workbook.xml.rels'), 'Relationships'), 'Relationship').map((r) => [attr(r.tag, 'Id'), attr(r.tag, 'Target') ?? '']));
    const sheets: Sheet[] = [];
    for (const s of all(inner(book, 'sheets'), 'sheet')) {
        const target = targets.get(attr(s.tag, 'r:id')) ?? '';
        const xml = await part(target.startsWith('/') ? target.slice(1) : `xl/${target}`);
        if (!xml || attr(s.tag, 'state')?.includes('idden')) continue;
        const rows: string[][] = [];
        for (const r of all(inner(xml, 'sheetData'), 'row')) {
            const n = Number(attr(r.tag, 'r') ?? rows.length + 1) - 1;
            if (n > MOST_ROWS * 4) break;
            while (rows.length <= n) rows.push([]);
            for (const c of all(r.inside, 'c')) {
                const letters = /^[A-Z]+/.exec(attr(c.tag, 'r') ?? '')?.[0];
                const col = letters ? [...letters].reduce((a, l) => a * 26 + l.charCodeAt(0) - 64, 0) - 1 : rows[n].length;
                if (col > 200) continue;
                const look = looks[Number(attr(c.tag, 's') ?? 0)], kind = attr(c.tag, 't'), v = plain(inner(c.inside, 'v'));
                const text = kind === 's' ? (texts[Number(v)] ?? []).map((p) => word(p.text, p.bijoy ?? look?.bijoy ?? false)).join('')
                    : kind === 'inlineStr' ? word(all(c.inside, 't').map((t) => plain(t.inside)).join(''), look?.bijoy ?? false)
                        : kind === 'str' ? word(v, look?.bijoy ?? false) : kind === 'e' ? '' : v !== '' && look?.date ? dayFrom(Number(v), since) : number(v);
                while (rows[n].length < col) rows[n].push('');
                rows[n][col] = text;
            }
        }
        const kept = tidy(rows);
        if (kept.length) sheets.push({ name: plain(attr(s.tag, 'name') ?? ''), rows: kept });
    }
    return { sheets, bijoy: turned };
}

/** Excel counts days, and keeps 12.3 as 12.300000000000001. */
const dayFrom = (n: number, since: number) => (Number.isFinite(n) && n > 1 && n < 200000 ? new Date(Math.floor(n - since) * 86400000).toISOString().slice(0, 10) : String(n));
const number = (v: string) => (/^-?\d*\.?\d+(e[-+]?\d+)?$/i.test(v) ? Number(Number(v).toPrecision(14)).toLocaleString('en-US', { useGrouping: false, maximumFractionDigits: 10 }) : v);
