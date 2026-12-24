import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

const css = readFileSync('resources/css/app.css', 'utf8');
const look = (start: string) => {
    const block = css.slice(css.indexOf(start), css.indexOf('\n}', css.indexOf(start)));
    return Object.fromEntries([...block.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2]]));
};
const day = look(':root {');
const night = { ...day, ...look(":root[data-look='night'] {") };
const light = (hex: string) => {
    const full = hex.length === 4 ? hex.replace(/[\da-f]/gi, '$&$&') : hex;
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(full.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => {
    const [x, y] = [light(a), light(b)].sort((m, n) => n - m);
    return (x + 0.05) / (y + 0.05);
};

test.each([['day', day], ['night', night]])('all words can be read by %s', (_, c) => {
    for (const words of ['ink', 'soft', 'blue', 'alarm', 'watch'])
        for (const under of ['ground', 'sheet', 'raised', 'hollow']) expect(contrast(c[words], c[under]), `${words} on ${under}`).toBeGreaterThanOrEqual(4.5);
    // Every colour that a field runs through.
    for (const field of ['yolk-field', 'milk-field', 'earth']) for (const hex of c[field].match(/#[\da-f]{6}/gi)!) expect(contrast(c.ink, hex), `ink on ${field} ${hex}`).toBeGreaterThanOrEqual(4.5);
    for (const hex of c.press.match(/#[\da-f]{6}/gi)!) expect(contrast(c['on-yolk'], hex)).toBeGreaterThanOrEqual(4.5);
});
