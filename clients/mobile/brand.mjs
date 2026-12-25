// Name, colours and icon of the Android app and the name of the iPhone app, as the super admin saved them: node brand.mjs https://…/farm
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const base = (process.argv[2] ?? '').replace(/\/$/, '');
if (!base) throw new Error('Say which server: node brand.mjs https://…/farm');
const answer = await fetch(`${base}/api/v1/face`, { headers: { Accept: 'application/json' } });
if (!answer.ok) throw new Error(`The look did not come: HTTP ${answer.status}`);
const face = await answer.json();
const at = (path) => new URL(path, import.meta.url);
const change = (path, swaps) => { let text = readFileSync(at(path), 'utf8'); for (const [find, put] of swaps) text = text.replace(find, () => put); writeFileSync(at(path), text); };
const plain = (name) => name.replace(/[<>&"'\\]/g, '').trim();
const [bn, en] = [plain(face.name), plain(face.name_en)];
if (!bn || !en) throw new Error('The look has no name');
const res = 'android/app/src/main/res/';
const label = (name) => [[/<string name="app_name">.*?<\/string>/, `<string name="app_name">${name}</string>`]];
change(`${res}values/strings.xml`, label(en));
change(`${res}values-bn/strings.xml`, label(bn));
change('ios/Runner/Info.plist', [[/(?<=<key>CFBundleDisplayName<\/key>\s*<string>).*?(?=<\/string>)/, en]]);
for (const [language, name] of [['bn', bn], ['en', en]]) change(`ios/Runner/${language}.lproj/InfoPlist.strings`, [[/CFBundleDisplayName = ".*?";/, `CFBundleDisplayName = "${name}";`]]);
const colour = (list, k) => { const c = list[k]; if (!/^#[0-9A-F]{6}$/i.test(c)) throw new Error(`Not a colour: ${c}`); return c; };
if (face.look) {
    const { field, night, on, accent } = face.look;
    const set = (values) => Object.entries(values).map(([k, c]) => [new RegExp(`<color name="${k}">.*?</color>`), `<color name="${k}">${c}</color>`]);
    change(`${res}values/colors.xml`, set({ field_1: colour(field, 0), field_2: colour(field, 1), field_3: colour(field, 2), ink_button: colour([on], 0) }));
    change(`${res}values-night/colors.xml`, set({ field_1: colour(night, 0), field_2: colour(night, 1), field_3: colour(night, 2), ink_button: colour([accent], 0), on_ink: colour([on], 0) }));
    change(`${res}drawable/ic_launcher_field.xml`, [[/startColor="#\w+"/, `startColor="${field[0]}"`], [/centerColor="#\w+"/, `centerColor="${field[1]}"`], [/endColor="#\w+"/, `endColor="${field[2]}"`]]);
}
// The admin of the website draws every icon as a PNG of 512 pixels. Without an icon the built-in one stays, in the colours above.
if (face.app) {
    const file = await fetch(face.app);
    if (!file.ok) throw new Error(`The icon did not come: HTTP ${file.status}`);
    const bytes = Buffer.from(await file.arrayBuffer());
    mkdirSync(at(`${res}drawable-nodpi`), { recursive: true });
    writeFileSync(at(`${res}drawable-nodpi/brand_icon.png`), bytes);
    for (const size of ['mdpi', 'hdpi', 'xhdpi', 'xxhdpi', 'xxxhdpi']) writeFileSync(at(`${res}mipmap-${size}/ic_launcher.png`), bytes);
    writeFileSync(at(`${res}mipmap-anydpi-v26/ic_launcher.xml`), `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@android:color/white" />
    <foreground><inset android:drawable="@drawable/brand_icon" android:inset="22%" /></foreground>
</adaptive-icon>
`);
}
console.log(`${bn} / ${en}${face.look ? `, ${face.look.accent}` : ''}${face.app ? ', own icon' : ''}`);
