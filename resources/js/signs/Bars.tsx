import { Core, Say, tr, type EggBook, type Keep } from '../core';
import { cx } from '../parts';

/** Seven days of keeping: above the ground there is more left than today, below it less. Days under a medicine are striped. */
export function KeepBars({ rows, best }: { rows: Keep['rows']; best: number | null }) {
    const up = Math.max(0, ...rows.map((r) => r.sum_p));
    const down = Math.max(0, ...rows.map((r) => -r.sum_p));
    const all = Math.max(1, up + down);
    const say = (p: number) => (p > 0 ? '+' : p < 0 ? '−' : '') + Say.about(Core.ratio([Math.abs(p)], [10000]) * 10000);
    return (
        <div className="keep-bars" role="img" aria-label={rows.map((r) => `${Say.date(r.on)}: ${say(r.sum_p)}`).join(', ')}>
            {rows.map((r) => (
                <div key={r.day} className={cx(r.held && 'held', r.day === best && 'best')}>
                    <span className="up" style={{ flexGrow: up / all }}>{r.sum_p >= 0 && <><b>{say(r.sum_p)}</b><i style={{ height: `${(r.sum_p / Math.max(1, up)) * 100}%` }} /></>}</span>
                    {down > 0 && <span className="down" style={{ flexGrow: down / all }}>{r.sum_p < 0 && <><i style={{ height: `${(-r.sum_p / Math.max(1, down)) * 100}%` }} /><b>{say(r.sum_p)}</b></>}</span>}
                    <small>{r.day === 1 ? tr('কাল', 'Tomorrow') : Say.date(r.on)}</small>
                </div>
            ))}
        </div>
    );
}

const W = 1100;
const H = 250;

/** The laying of a flock by weeks of life, and behind it what the breed is expected to lay (F033). */
export function LayLine({ weeks }: { weeks: EggBook['weeks'] }) {
    const got = weeks.filter((w) => w.x10 !== null);
    if (got.length < 2) return <p className="band-hint">{tr('দুই সপ্তাহের ডিম লেখা হলে এখানে ডিমের হারের রেখা আসবে।', 'After two weeks of eggs the line of the laying comes here.')}</p>;
    const [from, to] = [weeks[0].week, weeks.at(-1)!.week];
    const x = (w: number) => 52 + ((w - from) / Math.max(1, to - from)) * (W - 84);
    const y = (v: number) => H - 32 - (v / 1000) * (H - 60);
    const line = (p: [number, number][]) => p.map(([w, v], i) => `${i ? 'L' : 'M'}${x(w)} ${y(v)}`).join('');
    const wanted = weeks.flatMap((w) => (w.standard_x10 === null ? [] : [[w.week, w.standard_x10] as [number, number]]));
    const last = got.at(-1)!;
    const step = Math.max(1, Math.ceil((to - from) / 12));
    return (
        <figure className="flock">
            <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={got.map((w) => tr(`${Say.number(w.week)} সপ্তাহে ${Say.fixed(w.x10!, 1)}%`, `Week ${w.week}: ${Say.fixed(w.x10!, 1)}%`)).join(', ')}>
                {[0, 500, 1000].map((v) => <g key={v}><line className="flock-ground" x1="52" x2={W - 32} y1={y(v)} y2={y(v)} /><text x="44" y={y(v) + 5} textAnchor="end">{Say.number(v / 10)}%</text></g>)}
                {wanted.length > 1 && <path className="flock-standard" d={line(wanted)} />}
                <path className="flock-line" d={line(got.map((w) => [w.week, w.x10!]))} />
                <circle className="flock-ring" cx={x(last.week)} cy={y(last.x10!)} r="12" /><circle className="flock-core" cx={x(last.week)} cy={y(last.x10!)} r="7" />
                {weeks.filter((_, i) => (weeks.length - 1 - i) % step === 0).map((w) => <text key={w.week} x={x(w.week)} y={H - 6} textAnchor="middle">{Say.number(w.week)}</text>)}
            </svg>
            <figcaption><span>{tr('নিচে মুরগির বয়স, সপ্তাহে', 'Below: age of the hens in weeks')}</span>{wanted.length > 1 && <span className="flock-key">{tr('চওড়া হালকা রেখা জাতের মান', 'The broad pale line is the standard of the breed')}</span>}</figcaption>
        </figure>
    );
}
