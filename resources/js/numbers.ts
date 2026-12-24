/**
 * What somebody typed or pasted, in ১২৩ or 123, with commas or not, as a whole number of 1/10^places: "১২.৫" with 3 places is 12500.
 * Null when it is no such number, so that a slip is seen and never becomes a figure.
 */
export function parseFixed(text: string, places: number): number | null {
    const plain = text
        .replace(/[০-৯]/g, (d) => String('০১২৩৪৫৬৭৮৯'.indexOf(d)))
        .replace(/[,\s\u00a0]/g, '');
    const m = /^(\d{1,12})?(?:\.(\d*))?$/.exec(plain);
    if (!m || (m[1] === undefined && !m[2])) return null;
    const tail = (m[2] ?? '').replace(/0+$/, '');
    if (tail.length > places) return null;
    return Number(m[1] ?? '0') * 10 ** places + Number(tail.padEnd(places, '0') || '0');
}

/** The other way round, in plain digits and without needless zeros: 12500 with 3 places is "12.5". */
export function plainFixed(value: number, places: number): string {
    const s = String(Math.abs(value)).padStart(places + 1, '0');
    const head = s.slice(0, s.length - places);
    const tail = places ? s.slice(-places).replace(/0+$/, '') : '';
    return (value < 0 ? '-' : '') + head + (tail ? `.${tail}` : '');
}
