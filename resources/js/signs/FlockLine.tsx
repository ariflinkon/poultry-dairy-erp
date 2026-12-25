import { useId, useRef, useState, type PointerEvent } from 'react';
import { Say, tr, type FlockDay } from '../core';

const W = 1100;
const H = 300;
const side = 34;
const top = 46;
const low = 34;

/** The one large line of a batch: the weight of these birds, and behind it what the breed can do. Pull along it to see any day. */
export function FlockLine({ days, standard, earlier = [], name }: { days: FlockDay[]; standard: { day: number; grams: number }[]; earlier?: { day: number; grams: number }[]; name?: string }) {
    const [at, setAt] = useState<number | null>(null);
    const box = useRef<SVGSVGElement>(null);
    const fill = useId();
    const end = Math.max(7, days.at(-1)!.day, ...standard.map((d) => d.day));
    // Whole weeks, and fewer of them for hens that live long, so that the numbers never touch.
    const step = 7 * Math.ceil(end / 70);
    // Of the earlier batch only the days that this one can still be compared with.
    const before = earlier.filter((d) => d.day <= end);
    const most = Math.max(...days.map((d) => d.grams), ...standard.map((d) => d.grams), ...before.map((d) => d.grams)) * 1.08;
    const x = (day: number) => side + (day / end) * (W - 2 * side);
    const y = (g: number) => H - low - (g / most) * (H - low - top);
    // A gentle curve that never swings past a point.
    const path = (p: { day: number; grams: number }[]) =>
        p.map((d, i) => {
            if (!i) return `M${x(d.day)} ${y(d.grams)}`;
            const [x0, y0, x1, y1] = [x(p[i - 1].day), y(p[i - 1].grams), x(d.day), y(d.grams)];
            const mid = (x0 + x1) / 2;
            return `C${mid} ${y0 + (y1 - y0) * 0.35} ${mid} ${y1 - (y1 - y0) * 0.35} ${x1} ${y1}`;
        }).join('');
    const now = days[at ?? days.length - 1];
    const line = path(days);
    const pull = (e: PointerEvent) => {
        const r = box.current!.getBoundingClientRect();
        const day = (((e.clientX - r.left) / r.width) * W - side) / ((W - 2 * side) / end);
        setAt(days.reduce((best, d, i) => (Math.abs(d.day - day) < Math.abs(days[best].day - day) ? i : best), 0));
    };
    return (
        <figure className="flock">
            <svg ref={box} viewBox={`0 0 ${W} ${H}`} tabIndex={0} role="slider" aria-valuemin={days[0].day} aria-valuemax={days.at(-1)!.day} aria-valuenow={now.day}
                aria-label={tr('ওজনের রেখা', 'Line of the weight')} aria-valuetext={tr(`দিন ${Say.number(now.day)}, গড় ওজন ${Say.number(now.grams)} গ্রাম`, `Day ${now.day}, average ${Say.number(now.grams)} grams`)}
                onPointerMove={pull} onPointerDown={pull} onPointerLeave={() => setAt(null)}
                onKeyDown={(e) => {
                    const i = at ?? days.length - 1;
                    if (e.key === 'ArrowLeft') setAt(Math.max(0, i - 1));
                    if (e.key === 'ArrowRight') setAt(Math.min(days.length - 1, i + 1));
                }}>
                <defs><linearGradient id={fill} x1="0" y1="0" x2="0" y2="1"><stop stopColor="currentColor" stopOpacity=".22" /><stop offset="1" stopColor="currentColor" stopOpacity="0" /></linearGradient></defs>
                {standard.length > 1 && <path className="flock-standard" d={path(standard)} />}
                {before.length > 1 && <path className="flock-earlier" d={path(before)} />}
                <path d={`${line}L${x(days.at(-1)!.day)} ${H - low}L${x(days[0].day)} ${H - low}Z`} fill={`url(#${fill})`} />
                <line className="flock-ground" x1={side} x2={W - side} y1={H - low} y2={H - low} />
                {Array.from({ length: Math.floor(end / step) + 1 }, (_, i) => i * step).map((d) => (
                    <g key={d}><line className="flock-ground" x1={x(d)} x2={x(d)} y1={H - low} y2={H - low + 6} /><text x={x(d)} y={H - 6} textAnchor="middle">{Say.number(d)}</text></g>
                ))}
                <path className="flock-line" d={line} />
                {days.filter((d) => d.weighed).map((d) => <circle key={d.day} className="flock-dot" cx={x(d.day)} cy={y(d.grams)} r="5" />)}
                <line className="flock-now" x1={x(now.day)} x2={x(now.day)} y1={y(now.grams)} y2={H - low} />
                <circle className="flock-ring" cx={x(now.day)} cy={y(now.grams)} r="12" />
                <circle className="flock-core" cx={x(now.day)} cy={y(now.grams)} r="7" />
                <text className="flock-day" x={Math.max(50, Math.min(W - 50, x(now.day)))} y={y(now.grams) - 22} textAnchor="middle">{tr(`দিন ${Say.number(now.day)}`, `Day ${now.day}`)}</text>
            </svg>
            <figcaption>
                <span><b>{Say.number(now.grams)} {tr('গ্রাম', 'g')}</b>{now.weighed ? tr('গড় ওজন', 'Average weight') : tr('আনুমানিক ওজন', 'Weight, estimated')}</span>
                <span><b>{now.fcr_x100 === null ? tr('তথ্য নেই', 'not known') : `${Say.fixed(now.fcr_x100, 2)} ${tr('কেজি', 'kg')}`}</b>{tr('১ কেজি ওজনে কত খাদ্য (FCR)', 'Feed for 1 kg of weight (FCR)')}</span>
                {(standard.length > 1 || before.length > 1) && (
                    <span className="flock-key">
                        {standard.length > 1 && <span>{tr('চওড়া হালকা রেখা জাতের মান', 'The broad pale line is the standard of the breed')}</span>}
                        {before.length > 1 && <span>{tr(`কাটা রেখা আগের ব্যাচ: ${name}`, `The broken line is an earlier batch: ${name}`)}</span>}
                    </span>
                )}
            </figcaption>
        </figure>
    );
}
