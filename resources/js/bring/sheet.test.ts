import { describe, expect, it } from 'vitest';
import { fromBijoy, looksBijoy } from './bijoy';
import { readFile, Unread } from './sheet';

describe('Bijoy', () => {
    const words: Record<string, string> = {
        Avgvi: 'আমার', 'Mvfx': 'গাভী', '`ya': 'দুধ', 'gyiwM': 'মুরগি', 'eªqjvi': 'ব্রয়লার', ZvwiL: 'তারিখ', cwigvY: 'পরিমাণ', 'wW‡m¤^i': 'ডিসেম্বর', 'Kg©Pvix': 'কর্মচারী', 'kªwgK': 'শ্রমিক',
        'Lv`¨': 'খাদ্য', 'ev”Pv': 'বাচ্চা', 'weµq': 'বিক্রয়', 'we`y¨r': 'বিদ্যুৎ', '†gvU': 'মোট', LiP: 'খরচ', 'gvwj‡Ki bvg': 'মালিকের নাম', 'Kvh©': 'কার্য', 'Ryb': 'জুন', 'cÖ_g': 'প্রথম', 'wbw`©ó': 'নির্দিষ্ট',
        'Ges †`vKvb': 'এবং দোকান', 'cv‡bi': 'পানের', 'gRywi 500': 'মজুরি ৫০০', 'kª×v': 'শ্রদ্ধা', 'evsjv‡`k': 'বাংলাদেশ', 'ivR¯^': 'রাজস্ব',
    };
    for (const [old, now] of Object.entries(words)) it(now, () => expect(fromBijoy(old)).toBe(now.normalize('NFC')));
    it('leaves Bangla alone', () => expect(fromBijoy('গাভী A1')).toBe('গাভী A1'));
    it('is not seen in English', () => {
        expect(looksBijoy('Holstein, 12.5 kg')).toBe(false);
        expect(looksBijoy('eªqjvi')).toBe(true);
        expect(looksBijoy('গাভী')).toBe(false);
    });
});

const bytes = (s: string) => new TextEncoder().encode(s) as Uint8Array<ArrayBuffer>;

describe('csv', () => {
    it('knows what stands between the cells', async () => {
        for (const c of [',', ';', '\t']) expect((await readFile('a.csv', bytes(`নাম${c}টাকা\r\nরহিম${c}"১${c}২"\r\n${c}\r\n`))).sheets[0].rows).toEqual([['নাম', 'টাকা'], ['রহিম', `১${c}২`.trim().replace('\t', ' ')]]);
    });
    it('takes the first sign of a file from Excel away', async () => expect((await readFile('a.csv', bytes('\ufeffনাম,x'))).sheets[0].rows).toEqual([['নাম', 'x']]));
    it('turns an old file with Bijoy, and leaves its numbers', async () => {
        const old = Uint8Array.from('bvg,cwigvY\neªqjvi wdW,12.5\nKg©Pvix,300\n', (c) => c.charCodeAt(0));
        expect(await readFile('a.csv', old)).toEqual({ bijoy: true, sheets: [{ name: '', rows: [['নাম', 'পরিমাণ'], ['ব্রয়লার ফিড'.normalize('NFC'), '12.5'], ['কর্মচারী', '300']] }] });
    });
});

/** A small .xlsx, as Excel writes it but without packing. */
function xlsx(parts: Record<string, string>): Uint8Array<ArrayBuffer> {
    const u16 = (n: number) => [n & 255, n >> 8], u32 = (n: number) => [...u16(n & 65535), ...u16(n >>> 16)];
    const body: number[] = [], list: number[] = [];
    for (const [name, text] of Object.entries(parts)) {
        const n = [...bytes(name)], t = [...bytes(text)], at = body.length;
        const same = [...u16(20), ...u16(0), ...u16(0), ...u32(0), ...u32(0), ...u32(t.length), ...u32(t.length), ...u16(n.length), ...u16(0)];
        body.push(...u32(0x04034b50), ...same, ...n, ...t);
        list.push(...u32(0x02014b50), ...u16(20), ...same, ...u16(0), ...u16(0), ...u16(0), ...u32(0), ...u32(at), ...n);
    }
    const count = Object.keys(parts).length;
    return Uint8Array.from([...body, ...list, ...u32(0x06054b50), ...u16(0), ...u16(0), ...u16(count), ...u16(count), ...u32(list.length), ...u32(body.length), ...u16(0)]);
}

describe('xlsx', () => {
    const file = () => xlsx({
        'xl/workbook.xml': '<workbook xmlns:r="x"><sheets><sheet name="খরচ &amp; আয়" sheetId="1" r:id="rId1"/><sheet name="x" sheetId="2" state="hidden" r:id="rId1"/></sheets></workbook>',
        'xl/_rels/workbook.xml.rels': '<Relationships><Relationship Id="rId1" Type="t" Target="worksheets/sheet1.xml"/></Relationships>',
        'xl/styles.xml': '<styleSheet><numFmts count="2"><numFmt numFmtId="164" formatCode="dd/mm/yyyy"/><numFmt numFmtId="165" formatCode="#,##0.00&quot;day&quot;"/></numFmts><fonts><font><name val="Calibri"/></font><font><name val="SutonnyMJ"/></font></fonts><cellStyleXfs><xf numFmtId="14"/></cellStyleXfs><cellXfs><xf numFmtId="0" fontId="0"/><xf numFmtId="164" fontId="0"/><xf numFmtId="0" fontId="1"/><xf numFmtId="165" fontId="0"/></cellXfs></styleSheet>',
        'xl/sharedStrings.xml': '<sst><si><t>তারিখ</t></si><si><t>LiP</t></si><si><r><rPr><rFont val="SutonnyMJ"/></rPr><t>gRywi</t></r><r><rPr><rFont val="Arial"/></rPr><t xml:space="preserve"> LiP</t></r></si></sst>',
        'xl/worksheets/sheet1.xml': '<worksheet><sheetData><row r="1"><c r="A1" t="s"><v>0</v></c><c r="C1" s="2" t="s"><v>1</v></c></row><row r="3"><c r="A3" s="1"><v>46022</v></c><c r="B3" s="3"><v>12.300000000000001</v></c><c r="C3" t="s"><v>2</v></c><c r="D3" t="inlineStr"><is><t>a &lt; b</t></is></c></row></sheetData></worksheet>',
    });
    it('reads words, days, numbers and the font of Bijoy', async () => {
        const got = await readFile('a.xlsx', file());
        expect(got.bijoy).toBe(true);
        expect(got.sheets).toEqual([{ name: 'খরচ & আয়', rows: [['তারিখ', '', 'খরচ'], [], ['2025-12-31', '12.3', 'মজুরি LiP', 'a < b']] }]);
    });
    it('turns nothing when it was told so', async () => expect((await readFile('a.xlsx', file(), 'no')).sheets[0].rows[0][2]).toBe('LiP'));
    it('says why a file cannot be read', async () => {
        const why = (name: string, b: number[]) => readFile(name, Uint8Array.from(b)).then(() => null, (e) => (e instanceof Unread ? e.why : e));
        expect(await why('a.xls', [0xd0, 0xcf, 0x11, 0xe0])).toBe('old_excel');
        expect(await why('a.xlsx', [0xd0, 0xcf, 0x11, 0xe0])).toBe('locked');
        expect(await why('a.xlsx', [0x50, 0x4b, 3, 4])).toBe('not_a_table');
        expect(await why('a.png', [0x89, 0x50, 0, 0, 0])).toBe('not_a_table');
    });
});
