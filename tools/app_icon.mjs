// Draws the icon of the app: a barn whose door is an egg, filled below with milk. Run with: node tools/app_icon.mjs
// Needs Playwright only to turn the drawing into PNG files.
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const root = new URL('../clients/mobile/', import.meta.url).pathname;
const INK = '#1F1B16', CREAM = '#FFFDF7', MILK = '#A9CBE8', FIELD = ['#FFE08A', '#FFC832', '#F9AE0C'];
// On the 108 grid of Android, inside the circle of 66 that every phone shows.
const BARN = 'M31 50L39.5 38.5L54 31L68.5 38.5L77 50V74Q77 77 74 77H34Q31 77 31 74Z';
const EGG = 'M54 43.5C60.4 43.5 66 53.4 66 60.4C66 67.2 60.8 71.8 54 71.8C47.2 71.8 42 67.2 42 60.4C42 53.4 47.6 43.5 54 43.5Z';
const LEVEL = 'M42.1 58.6C46 55.6 50 55.6 54 58.4C58 61.2 62 61.2 65.9 58.8C66 59.3 66 59.9 66 60.4C66 67.2 60.8 71.8 54 71.8C47.2 71.8 42 67.2 42 60.4C42 59.8 42 59.2 42.1 58.6Z';

const drawing = `<path d="${BARN}" fill="${INK}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="${EGG}" fill="${CREAM}"/><path d="${LEVEL}" fill="${MILK}"/>`;
const field = `<defs><linearGradient id="f" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${FIELD[0]}"/><stop offset=".5" stop-color="${FIELD[1]}"/><stop offset="1" stop-color="${FIELD[2]}"/></linearGradient></defs>`;
// The part of the grid that a phone shows is 72 wide.
const square = `${field}<rect width="108" height="108" fill="url(#f)"/>${drawing}`;
const round = `${field}<rect x="21" y="21" width="66" height="66" rx="15" fill="url(#f)"/><g transform="translate(54 54) scale(.88) translate(-54 -54)">${drawing}</g>`;

// The same barn in the browser's tab and on the side of the web.
writeFileSync(new URL('../public/icon.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="21 21 66 66">${round}</svg>\n`);

const vector = (body, tint = '') => `<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="108dp"
    android:height="108dp"
    android:viewportWidth="108"
    android:viewportHeight="108"${tint}>
${body}
</vector>
`;
const path = (d, color, more = '') => `    <path android:fillColor="${color}"${more} android:pathData="${d}" />`;
const line = (c) => ` android:strokeColor="${c}" android:strokeWidth="4" android:strokeLineJoin="round"`;
const put = (name, text) => { mkdirSync(dirname(root + name), { recursive: true }); writeFileSync(root + name, text); };
const res = 'android/app/src/main/res/';
put(res + 'drawable/ic_launcher_foreground.xml', vector([path(BARN, INK, line(INK)), path(EGG, CREAM), path(LEVEL, MILK)].join('\n')));
// One colour: the egg is a hole in the barn.
put(res + 'drawable/ic_launcher_monochrome.xml', vector(path(BARN + EGG, '#FFFFFF', ' android:fillType="evenOdd"')));
put(res + 'drawable/ic_launcher_field.xml', `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android">
    <gradient android:angle="315" android:startColor="${FIELD[0]}" android:centerColor="${FIELD[1]}" android:endColor="${FIELD[2]}" />
</shape>
`);
put(res + 'mipmap-anydpi-v26/ic_launcher.xml', `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@drawable/ic_launcher_field" />
    <foreground android:drawable="@drawable/ic_launcher_foreground" />
    <monochrome android:drawable="@drawable/ic_launcher_monochrome" />
</adaptive-icon>
`);
// In the bar at the top a reminder shows the same barn, white on nothing.
put(res + 'drawable/ic_bell.xml', vector(path(BARN + EGG, '#FFFFFF', ' android:fillType="evenOdd"'))
  .replace('android:width="108dp"', 'android:width="24dp"').replace('android:height="108dp"', 'android:height="24dp"')
  .replace('viewportWidth="108"', 'viewportWidth="54"').replace('viewportHeight="108"', 'viewportHeight="54"')
  .replace(/^ {4}<path/m, '    <group android:translateX="-27" android:translateY="-27">\n        <path').replace('/>\n</vector>', '/>\n    </group>\n</vector>'));

const { chromium } = createRequire(import.meta.url)('playwright');
const icons = 'ios/Runner/Assets.xcassets/AppIcon.appiconset/';
const browser = await chromium.launch(), page = await browser.newPage();
const png = async (name, size, view, body) => {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<style>*{margin:0}svg{display:block}</style><svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" width="${size}" height="${size}">${body}</svg>`);
  await page.screenshot({ path: name.startsWith('/') ? name : root + name, omitBackground: !name.startsWith(icons) });
};
for (const i of JSON.parse(readFileSync(root + icons + 'Contents.json')).images) {
  await png(icons + i.filename, Math.round(parseFloat(i.size) * parseInt(i.scale)), '18 18 72 72', square);
}
for (const [d, s] of [['mdpi', 48], ['hdpi', 72], ['xhdpi', 96], ['xxhdpi', 144], ['xxxhdpi', 192]]) {
  await png(`${res}mipmap-${d}/ic_launcher.png`, s, '18 18 72 72', round);
}
if (process.argv[2]) await png(process.argv[2], 512, '18 18 72 72', square);
await browser.close();
