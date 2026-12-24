/**
 * Bangla that was typed with Bijoy (SutonnyMJ and its family) stands in a file as Latin signs: "Avgvi" for আমার.
 * This turns it into Bangla that every phone and every search knows. What is Bangla already stays as it is.
 */

const H = '\u09cd'; // ্
const REPH = '\ue000'; // stands behind its letter in Bijoy, and before it in Bangla

// Two or more signs of Bijoy that only together are one letter. Read before the single ones.
const pairs: Record<string, string> = { 'Av': 'আ', '”P': 'চ্চ', '”Q': 'চ্ছ', '”T': 'চ্ঞ', '•L': 'ঙ্খ', '•N': 'ঙ্ঘ', '•¶': 'ঙ্ক্ষ', 'šÍ': 'ন্ত', 'iæ': 'রু', 'i“': 'রু', 'iƒ': 'রূ', 'nè': 'হ্ণ' };

const signs: Record<string, string> = {
    A: 'অ', B: 'ই', C: 'ঈ', D: 'উ', E: 'ঊ', F: 'ঋ', G: 'এ', H: 'ঐ', I: 'ও', J: 'ঔ',
    K: 'ক', L: 'খ', M: 'গ', N: 'ঘ', O: 'ঙ', P: 'চ', Q: 'ছ', R: 'জ', S: 'ঝ', T: 'ঞ', U: 'ট', V: 'ঠ', W: 'ড', X: 'ঢ', Y: 'ণ', Z: 'ত', _: 'থ', '`': 'দ',
    a: 'ধ', b: 'ন', c: 'প', d: 'ফ', e: 'ব', f: 'ভ', g: 'ম', h: 'য', i: 'র', j: 'ল', k: 'শ', l: 'ষ', m: 'স', n: 'হ', o: 'ড়', p: 'ঢ়', q: 'য়', r: 'ৎ', s: 'ং', t: 'ঃ', u: 'ঁ',
    // Vowels: those before the letter in Bijoy are put behind it further down.
    v: 'া', w: 'ি', x: 'ী', y: 'ু', z: 'ু', '“': 'ু', '–': 'ু', æ: 'ু', '~': 'ূ', ƒ: 'ূ', '‚': 'ূ', '„': 'ৃ', '…': 'ৃ', '†': 'ে', '‡': 'ে', ˆ: 'ৈ', '‰': 'ৈ', Š: 'ৗ',
    '|': '।', '&': H, '©': REPH,
    // The second half of a joined letter.
    '¨': H + 'য', ª: H + 'র', '«': H + 'র', Ö: H + 'র', '¡': H + 'ব', '^': H + 'ব', '¦': H + 'ব', Ÿ: H + 'ব', '¢': H + 'ভ', '£': H + 'ভ' + H + 'র', '¥': H + 'ম', '§': H + 'ম', œ: H + 'ন',
    ø: H + 'ল', '¬': H + 'ল', '\u00ad': H + 'ল', '‹': H + 'ক', Œ: H + 'ক' + H + 'র', '—': H + 'ত', Í: H + 'ত', '‘': H + 'তু', '’': H + 'থ', '¿': H + 'ত' + H + 'র', ú: H + 'প',
    // The first half.
    '¤': 'ম' + H, '¯': 'স' + H, '®': 'ষ' + H, š: 'ন' + H, '›': 'ন' + H, '˜': 'দ' + H, '™': 'দ' + H, '”': 'চ' + H, '•': 'ঙ' + H,
    // Whole joined letters.
    '°': 'ক্ক', '±': 'ক্ট', '²': 'ক্ষ্ণ', '³': 'ক্ত', '´': 'ক্ম', 'µ': 'ক্র', '¶': 'ক্ষ', '·': 'ক্স', '¸': 'গু', '¹': 'জ্ঞ', º: 'গ্দ', '»': 'গ্ধ', '¼': 'ঙ্ক', '½': 'ঙ্গ', '¾': 'জ্জ', À: 'জ্ঝ', Á: 'জ্ঞ',
    Â: 'ঞ্চ', Ã: 'ঞ্ছ', Ä: 'ঞ্জ', Å: 'ঞ্ঝ', Æ: 'ট্ট', Ç: 'ড্ড', È: 'ণ্ট', É: 'ণ্ঠ', Ê: 'ণ্ড', Ë: 'ত্ত', Ì: 'ত্থ', Î: 'ত্র', Ï: 'দ্দ', Ð: 'ণ্ড', '×': 'দ্ধ', Ø: 'দ্ব', Ù: 'দ্ম', Ú: 'ন্ঠ', Û: 'ন্ড', Ü: 'ন্ধ', Ý: 'ন্স',
    Þ: 'প্ট', ß: 'প্ত', à: 'প্প', á: 'প্স', â: 'ব্জ', ã: 'ব্দ', ä: 'ব্ধ', å: 'ভ্র', ç: 'ম্ফ', é: 'ল্ক', ê: 'ল্গ', ë: 'ল্ট', ì: 'ল্ড', í: 'ল্প', î: 'ল্ফ', ï: 'শু', ð: 'শ্চ', ñ: 'শ্ছ', ò: 'ষ্ণ', ó: 'ষ্ট', ô: 'ষ্ঠ', õ: 'ষ্ফ',
    ö: 'স্খ', '÷': 'স্ট', ù: 'স্ফ', û: 'হু', ü: 'হৃ', ý: 'হ্ন', þ: 'হ্ম',
};

const letter = `[ক-হড়ঢ়য়ৎ](?:়)?(?:${H}[ক-হ])*`;

export function fromBijoy(text: string): string {
    if (/[\u0980-\u09ff]/.test(text)) return text;
    let out = '';
    for (let i = 0; i < text.length; i++) {
        const pair = pairs[text.slice(i, i + 2)];
        if (pair) i++;
        out += pair ?? (/[0-9]/.test(text[i]) ? String.fromCharCode(0x09e6 + Number(text[i])) : (signs[text[i]] ?? text[i]));
    }
    // "¤^" says the same twice, and a vowel may have been typed before the second half.
    out = out.replace(new RegExp(`${H}{2,}`, 'g'), H).replace(new RegExp(`([া-ৃ])((?:${H}[ক-হ])+)`, 'g'), '$2$1');
    // A joined second half that was typed behind the reph belongs to the letter.
    out = out.replace(new RegExp(`${REPH}((?:${H}[ক-হ])+)`, 'g'), `$1${REPH}`);
    out = out.replace(new RegExp(`(${letter})([া-ৌৗ]*)${REPH}`, 'g'), `র${H}$1$2`);
    out = out.replace(new RegExp(`([িেৈ])((?:র${H})?${letter})`, 'g'), '$2$1');
    return out.replaceAll('ো', 'ো').replaceAll('ৌ', 'ৌ').replaceAll('ৗ', 'ৌ').replaceAll(REPH, '').normalize('NFC');
}

/** Whether signs stand here that nobody types in English, and that Bijoy uses all the time. */
export const looksBijoy = (text: string): boolean => !/[\u0980-\u09ff]/.test(text) && /[†‡ˆ‰Š©¨ª«¯®š›¤¶³µ·‚„…•¡¿À-ÿ]/.test(text);
