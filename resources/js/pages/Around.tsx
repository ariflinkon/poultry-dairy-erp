import { useState } from 'react';
import { Core, Say, tr } from '../core';
import { useFarm, type Price } from '../farm';
import { Band, Button, cx, Drawer, Field, Form, Line, NumberField, Panel, Pick, useOpen } from '../parts';
import places from '../../../shared/places.json';

type District = { id: string; bn: string; upazilas: [string, string][] };
const districts = places.districts as unknown as District[];
const names = new Map(districts.flatMap((d) => [[d.id, d.bn] as const, ...d.upazilas]));
export const placeName = (id: string) => tr(names.get(id) ?? id, id);

/** The district of the farm: its weather, prices, warnings and services (F082, F088, F090, F107, F108). */
export function AroundPage() {
    const { s, can, setting, write, tell, birds, cattle } = useFarm();
    const open = useOpen();
    const { district, upazila } = s.farm, manage = can('farm.manage'), around = s.around;
    const keep = (key: string, value: unknown) => void write({ type: 'farm.save', data: { settings: { [key]: value } } }).catch((e: Error) => tell(e.message));
    const mark = { hot: setting<number | null>('hot_c10', null), cold: setting<number | null>('cold_c10', null) };
    const days = around?.weather?.days ?? [];
    const [least, most] = [Math.min(...days.map((d) => d.low_c10)), Math.max(...days.map((d) => d.high_c10))];
    const prices = (list: Price[], farmers = false) => (
        <table className="table">
            <tbody>
                {list.map((p) => {
                    const a = Core.around(p);
                    return <tr key={p.what} className={cx(a.old && 'few')}><th scope="row">{a.what}<small>{farmers ? tr(`${Say.number(p.farms!)}টি খামার, শেষ ৭ দিন`, `${p.farms} farms, last 7 days`) : [p.source, Say.when(p.on!), a.old && tr('পুরোনো', 'old')].filter(Boolean).join(', ')}</small></th><td><b>{a.price}</b><small>{a.each}</small></td></tr>;
                })}
            </tbody>
        </table>
    );
    const nothing = !days.length && !around?.market?.length && !around?.services.length && !around?.alerts.length;
    return (
        <div className="page">
            <Band dairy={cattle && !birds} icon="ui/map-trifold" title={district ? [upazila, district].filter((x) => !!x).map((x) => placeName(x!)).join(', ') : tr('এলাকার খবর', 'Around the farm')}
                under={tr('শুধু জেলা ধরে খবর আসে, খামারের ঠিকানা কোথাও যায় না।', 'News comes by district. The address of the farm goes nowhere.')}
                actions={manage && <Button kind={district ? 'quiet' : 'main'} icon="ui/map-trifold" onClick={() => open(<DistrictForm />)}>{district ? tr('জেলা বদলান', 'Change the district') : tr('জেলা বেছে দিন', 'Choose the district')}</Button>}>
                {days.length > 0 && (
                    <>
                        <ol className="weather">
                            {days.map((d) => {
                                const hot = mark.hot !== null && d.high_c10 >= mark.hot, cold = mark.cold !== null && d.low_c10 <= mark.cold, span = Math.max(1, most - least);
                                return (
                                    <li key={d.on}>
                                        <span>{Say.when(d.on)}</span>
                                        <b>{Say.number(Core.ratio([d.high_c10], [10]))}°</b>
                                        <i><i style={{ top: `${((most - d.high_c10) / span) * 100}%`, bottom: `${((d.low_c10 - least) / span) * 100}%` }} /></i>
                                        <b>{Say.number(Core.ratio([d.low_c10], [10]))}°</b>
                                        {(hot || cold) && <em>{hot ? tr('বেশি গরম', 'too hot') : tr('বেশি ঠান্ডা', 'too cold')}</em>}
                                    </li>
                                );
                            })}
                        </ol>
                        <p className="band-hint">{around!.weather!.source}</p>
                    </>
                )}
                {district && nothing && <p className="band-hint">{tr('আপনার জেলার নতুন কোনো খবর এখন নেই।', 'There is no news for your district now.')}</p>}
            </Band>
            {!!around?.alerts.length && <Panel title={tr('সতর্কতা', 'Warnings')}><ul className="list">{around.alerts.map((a) => <Line key={a.id} icon="ui/warning" title={a.title} under={<>{a.words && <>{a.words}<br /></>}{tr(`সূত্র: ${a.source}, ${Say.date(a.on)}`, `Source: ${a.source}, ${Say.date(a.on)}`)}</>} />)}</ul></Panel>}
            {district && (
                <div className="columns">
                    <div className="stack">
                        {!!around?.market?.length && <Panel title={tr('বাজারদর', 'Market prices')}>{prices(around.market)}</Panel>}
                        {!!around?.farmers?.length && <Panel title={tr('এলাকার খামারিরা যে দর পেয়েছেন', 'What farms here really got')} under={tr('নাম ছাড়া, অন্তত ৫টি খামারের', 'Without names, of at least 5 farms')}>{prices(around.farmers, true)}</Panel>}
                        {manage && (
                            <Panel title={tr('আপনার বিক্রির দর নাম ছাড়া যোগ করবেন?', 'Add your own sale prices without a name?')} under={tr('তাহলে অন্য খামারিরা কত পেয়েছেন তা-ও দেখবেন। অন্তত ৫টি খামার হলে তবেই দেখায়।', 'Then you see what others got too. Nothing is shown below 5 farms.')}>
                                <Pick<boolean> chosen={[setting('share_prices', false)]} onPick={(v) => keep('share_prices', v)} choices={[{ value: true, words: tr('হ্যাঁ', 'Yes') }, { value: false, words: tr('না', 'No') }]} />
                            </Panel>
                        )}
                    </div>
                    <div className="stack">
                        {manage && <Marks key={`${mark.hot}/${mark.cold}`} hot={mark.hot} cold={mark.cold} />}
                        {!!around?.services.length && <Panel title={tr('কাছের সেবা', 'Services nearby')}><ul className="list">{around.services.map((x) => <Line key={x.id} icon="ui/phone" title={x.name} under={[x.what, x.upazila && placeName(x.upazila)].filter(Boolean).join(', ')} value={x.phone ? <a href={`tel:${x.phone}`}>{Say.digits(x.phone)}</a> : undefined} />)}</ul></Panel>}
                    </div>
                </div>
            )}
        </div>
    );
}

/** The farmer's own marks for heat and cold. The app does not know which is right for these houses. */
function Marks(was: { hot: number | null; cold: number | null }) {
    const { write, tell } = useFarm();
    const [hot, setHot] = useState(was.hot);
    const [cold, setCold] = useState(was.cold);
    const [busy, setBusy] = useState(false);
    const wrong = (hot !== null && (hot < 200 || hot > 500)) || (cold !== null && (cold < 0 || cold > 300));
    const save = async () => {
        setBusy(true);
        await write({ type: 'farm.save', data: { settings: { hot_c10: hot, cold_c10: cold } } }).catch((e: Error) => tell(e.message));
        setBusy(false);
    };
    return (
        <Panel title={tr('কখন আগের দিন জানাবে', 'When to tell you the day before')} under={tr('আপনার ঘর ও পালন ধরে ঠিক করুন', 'Choose it for your houses and what you keep')}>
            <form onSubmit={(e) => { e.preventDefault(); if (!wrong) void save(); }}>
                <div className="pair">
                    <NumberField title={tr('এর বেশি গরম হলে', 'Hotter than')} unit="°C" places={1} value={hot} onChange={setHot} hint={tr('২০ থেকে ৫০', '20 to 50')} />
                    <NumberField title={tr('এর নিচে ঠান্ডা হলে', 'Colder than')} unit="°C" places={1} value={cold} onChange={setCold} hint={tr('০ থেকে ৩০', '0 to 30')} />
                </div>
                <div className="buttons"><Button type="submit" kind="main" disabled={busy || wrong || (hot === was.hot && cold === was.cold)}>{tr('সেভ করুন', 'Save')}</Button></div>
            </form>
        </Panel>
    );
}

function DistrictForm() {
    const { s, write } = useFarm();
    const open = useOpen();
    const [district, setDistrict] = useState(s.farm.district ?? '');
    const [upazila, setUpazila] = useState(s.farm.upazila ?? '');
    const sorted = (list: [string, string][]) => [...list].sort((a, b) => tr(a[1], a[0]).localeCompare(tr(b[1], b[0]), tr('bn', 'en')));
    const now = districts.find((d) => d.id === district);
    return (
        <Drawer title={tr('খামার কোন জেলায়?', 'Which district is the farm in?')} icon="ui/map-trifold" onClose={() => open(null)}>
            <Form ready={!!district} onDone={() => open(null)} save={async () => void (await write({ type: 'farm.save', data: { district, upazila: upazila || null } }))}>
                <p className="lead">{tr('আবহাওয়া, বাজারদর, সতর্কতা ও কাছের সেবা জেলা ধরে আসে।', 'Weather, prices, warnings and services come by district.')}</p>
                <Field title={tr('জেলা', 'District')}><select value={district} onChange={(e) => { setDistrict(e.target.value); setUpazila(''); }}><option value="">{tr('বেছে নিন', 'Choose')}</option>{sorted(districts.map((d) => [d.id, d.bn])).map(([id]) => <option key={id} value={id}>{placeName(id)}</option>)}</select></Field>
                {now && <Field title={tr('উপজেলা', 'Upazila')}><select value={upazila} onChange={(e) => setUpazila(e.target.value)}><option value="">{tr('না দিলেও চলে', 'Optional')}</option>{sorted(now.upazilas).map(([id]) => <option key={id} value={id}>{placeName(id)}</option>)}</select></Field>}
            </Form>
        </Drawer>
    );
}

/** What of the district matters today, beside the tasks. */
export function AroundToday() {
    const { s, can } = useFarm();
    const a = s.around, day = a?.weather?.days.find((d) => d.on >= s.today), price = a?.market?.[0];
    if (!s.farm.district) return can('farm.manage') ? <Panel><ul className="list"><Line icon="ui/cloud-sun" title={tr('এলাকার খবর চালু করুন', 'Turn on news of the area')} under={tr('জেলা বেছে দিলে আবহাওয়া, বাজারদর ও কাছের সেবা আসবে', 'Choose the district for weather, prices and services')} to="/around" /></ul></Panel> : null;
    return (
        <Panel>
            <ul className="list">
                {a?.alerts.slice(0, 1).map((x) => <Line key={x.id} icon="ui/warning" title={x.title} under={tr(`সূত্র: ${x.source}`, `Source: ${x.source}`)} to="/around" />)}
                <Line icon="ui/cloud-sun" title={tr('এলাকার খবর', 'Around the farm')} to="/around"
                    under={[day && `${Say.when(day.on)} ${Say.fixed(day.low_c10, 1)}–${Say.fixed(day.high_c10, 1)}°C`, price && `${Core.around(price).what} ${Core.around(price).price}`].filter(Boolean).join(', ') || placeName(s.farm.district)} />
            </ul>
        </Panel>
    );
}
