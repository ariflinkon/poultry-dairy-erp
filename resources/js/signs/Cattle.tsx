import { useId, type ReactNode } from 'react';
import { Core, Say, tr, type Turn } from '../core';
import { cx, Pic } from '../parts';
import { Link } from '../route';

// ---- the turn of one cow: calving, heat, service, pregnancy, dry, and calving again

/** The days of the ring, or null when her last calving or the length of a pregnancy is not known. */
export function ringOf(t: Turn) {
    if (t.since === null || t.gestation === null) return null;
    const today = t.since, goal = t.goal ?? 85;
    const served = t.served_day ?? Math.max(goal, today);
    const calving = served + t.gestation;
    const holds = t.served_day !== null;
    return { today, goal, served, calving, dryOff: calving - (t.dry ?? 0), rest: t.wait, holds, late: !holds && today > goal, losing: (!holds || !t.pregnant) && served > goal };
}
export type Ring = NonNullable<ReturnType<typeof ringOf>>;

const S = 340;
const spot = (part: number, r: number, size = S): [number, number] => {
    const a = part * 2 * Math.PI - Math.PI / 2;
    return [size / 2 + Math.cos(a) * r, size / 2 + Math.sin(a) * r];
};
/** A piece of a ring, from one part of the turn to another. */
function arc(from: number, to: number, r: number, thick: number, size = S): string {
    const big = to - from > 0.5 ? 1 : 0;
    const [a, b, c, d] = [spot(from, r + thick / 2, size), spot(to, r + thick / 2, size), spot(to, r - thick / 2, size), spot(from, r - thick / 2, size)];
    return `M${a}A${r + thick / 2} ${r + thick / 2} 0 ${big} 1 ${b}L${c}A${r - thick / 2} ${r - thick / 2} 0 ${big} 0 ${d}Z`;
}

export function CowRing({ ring }: { ring: Ring }) {
    const r = 126, thick = 30, gap = 0.003;
    const part = (day: number) => Math.min(1, Math.max(0, day / ring.calving));
    const open = Math.min(ring.served, ring.goal);
    const pieces: [string, number, number][] = [
        ['turn-rest', 0, Math.min(ring.rest, open)], ['turn-open', ring.rest, open], ['turn-late', open, ring.served],
        [ring.holds ? 'turn-with' : 'turn-ahead', ring.served, ring.dryOff], [ring.holds ? 'turn-dry' : 'turn-ahead', ring.dryOff, ring.calving],
    ];
    const [value, words] = ring.late ? [ring.today - ring.goal, tr('দিন বৃথা গেছে', 'days lost')]
        : !ring.holds ? [ring.today, tr('দিন আগে প্রসব', 'days since calving')]
        : [Math.max(0, ring.calving - ring.today), tr('দিন পরে প্রসব', 'days to calving')];
    const marks: [number, string, string][] = [[0, 'farm/calf', tr('প্রসব', 'Calving')], ...(ring.holds ? [[ring.served, 'farm/semen-straw', tr('বীজ দেওয়া', 'Service')], [ring.dryOff, 'farm/milk-can', tr('দুধ শুকানো', 'Drying off')]] as [number, string, string][] : [])];
    const now = part(ring.today);
    const [from, to] = [spot(now, r - thick / 2 - 12), spot(now, r + thick / 2 + 10)];
    return (
        <div className="ring" role="img" aria-label={`${Say.number(value)} ${words}`}>
            <svg viewBox={`0 0 ${S} ${S}`} aria-hidden="true">
                <circle className="turn-bed" cx={S / 2} cy={S / 2} r={r} strokeWidth={thick + 9} />
                {pieces.map(([name, a, b], i) => part(b) - part(a) > 0.004 && <path key={i} className={name} d={arc(part(a) + gap, part(b) - gap, r, thick)} />)}
                <line className="turn-hand-edge" x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} />
                <line className="turn-hand" x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} />
            </svg>
            {marks.map(([day, icon, name]) => {
                const [x, y] = spot(part(day), r);
                return <span key={icon} className="ring-mark" title={name} style={{ left: `${(x / S) * 100}%`, top: `${(y / S) * 100}%` }}><Pic name={icon} size={23} tone="milk" /></span>;
            })}
            <p className={cx(ring.late && 'late')}><b>{Say.number(value)}</b>{words}</p>
        </div>
    );
}

// ---- the whole barn on one wheel; every part has a fixed width, because all cows share one ring

const parts = [0, 0.16, 0.34, 0.82, 1];
function place(r: Ring): number {
    const within = (i: number, from: number, to: number) => parts[i] + (parts[i + 1] - parts[i]) * Math.min(0.97, Math.max(0, (r.today - from) / Math.max(1, to - from)));
    if (!r.holds || r.today < r.served) return r.today < r.rest ? within(0, 0, r.rest) : within(1, r.rest, r.goal + 60);
    return r.today < r.dryOff ? within(2, r.served, r.dryOff) : within(3, r.dryOff, r.calving);
}

export function HerdWheel({ cows }: { cows: { id: string; name: string; ring: Ring }[] }) {
    const size = 460, dot = cows.length > 24 ? 40 : 48, outer = size / 2 - dot / 2 - 2;
    const taken: [number, number][] = [];
    const spots = [...cows].sort((a, b) => place(a.ring) - place(b.ring)).map((cow) => {
        // Two cows on the same day do not hide each other: the next one stands further in, and then a little further along.
        for (let turn = 0; ; turn += 0.01) {
            for (const ring of [0, 1, 2]) {
                const at = spot(place(cow.ring) + turn, outer - ring * (dot + 4), size);
                if (turn > 0.5 || taken.every(([x, y]) => Math.hypot(x - at[0], y - at[1]) >= dot + 2)) {
                    taken.push(at);
                    return { ...cow, at };
                }
            }
        }
    });
    const late = cows.filter((c) => c.ring.losing).length;
    const names = [['turn-rest', tr('বিশ্রামে', 'Resting')], ['turn-open', tr('বীজের সময়', 'To serve')], ['turn-with', tr('গাভিন', 'Pregnant')], ['turn-dry', tr('শুকনো', 'Dry')]];
    const count = (i: number) => cows.filter((c) => { const p = place(c.ring); return p >= parts[i] && p < parts[i + 1]; }).length;
    return (
        <div className="wheel-box">
            <div className="wheel">
                <svg viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
                    {names.map(([name], i) => <path key={name} className={name} d={arc(parts[i] + 0.003, parts[i + 1] - 0.003, outer, 14, size)} />)}
                </svg>
                {spots.map((c) => (
                    <Link key={c.id} to={`/animal/${c.id}`} className={cx('wheel-cow', c.ring.losing && 'late')}
                        style={{ left: `${(c.at[0] / size) * 100}%`, top: `${(c.at[1] / size) * 100}%`, width: `${(dot / size) * 100}%` }}
                        title={c.ring.losing ? tr(`${c.name}: দিন বৃথা যাচ্ছে`, `${c.name}: losing days`) : c.name}>{c.name}</Link>
                ))}
                <p className={cx(late > 0 && 'late')}><b>{Say.number(late)}</b>{tr('গাভীর দিন বৃথা যাচ্ছে', late === 1 ? 'cow is losing days' : 'cows are losing days')}</p>
            </div>
            <ul className="wheel-key">{names.map(([name, words], i) => <li key={name}><svg viewBox="0 0 22 10" aria-hidden="true"><rect className={name} width="22" height="10" rx="5" /></svg>{words} <b>{Say.number(count(i))}</b></li>)}</ul>
        </div>
    );
}

// ---- the body

/** The hind end of a cow, lean to fat, from the points in the core. */
export function Rump({ x100 }: { x100: number }) {
    const half = 92, middle = 100, top = 4;
    const points = Core.rump(x100);
    const deep = (500 - x100) / 400;
    const side = (way: number) => {
        const p = points.map(([x, y]) => [middle + way * x * half * 0.95, top + y * half]);
        // A soft line through the middles of the points.
        return `M${p[0]}` + p.slice(1, -1).map((q, i) => `Q${q} ${(q[0] + p[i + 2][0]) / 2},${(q[1] + p[i + 2][1]) / 2}`).join('') + `L${p.at(-1)}`;
    };
    const hip = points[4];
    return (
        <svg className="rump" viewBox="0 0 200 100" aria-hidden="true">
            {[1, -1].map((way) => (
                <g key={way}>
                    <path className="rump-hide" d={`${side(way)}L${middle} ${top + half}Z`} />
                    <path className="rump-line" d={side(way)} />
                    <ellipse cx={middle + way * half * 0.17} cy={top + half * 0.36} rx={half * 0.075} ry={half * (0.05 + 0.1 * deep)} opacity={0.5 * deep} />
                    <circle cx={middle + way * hip[0] * half * 0.95} cy={top + hip[1] * half + half * 0.05} r={half * 0.045} opacity={0.75 * deep} />
                </g>
            ))}
            <path className="rump-line tail" d={`M${middle} ${top + half * 0.08}Q${middle + half * 0.05} ${top + half * 0.45} ${middle} ${top + half * 0.98}`} />
        </svg>
    );
}

/** Where the tape goes: around the chest, and along the side. */
export function Tape({ goat }: { goat?: boolean }) {
    return (
        <svg className="tape" viewBox="0 0 290 170" role="img" aria-label={tr('ছবি: ক সামনের পায়ের পেছনে বুকের চারপাশে, খ কাঁধ থেকে পাছার হাড় পর্যন্ত', 'Picture: A around the chest behind the front legs, B from the shoulder to the pin bone')}>
            <path className="tape-cow" d="M18 62L34 42Q44 34 58 38Q74 50 96 46Q160 52 226 44Q252 46 256 66L254 104L252 160L238 160L234 116Q222 112 214 108Q170 124 124 112L118 160L104 160L100 108Q84 100 78 84Q64 78 54 70Q36 76 24 74Z" />
            <path className="tape-line" d={`M256 62Q270 86 264 124M50 36Q48 ${goat ? '14 66 12' : '24 40 20'}`} />
            <path className="tape-tape" d="M126 48Q140 82 128 113M92 76L248 62" />
            {([[142, 132, tr('ক', 'A')], [190, 84, tr('খ', 'B')]] as const).map(([x, y, t]) => <g key={t}><circle cx={x} cy={y} r="14" /><text x={x} y={y + 6} textAnchor="middle">{t}</text></g>)}
        </svg>
    );
}

/** The udder from below, front quarters on top. Each quarter says its result in words. `one` may put something to choose with into it. */
export function Udder({ marks, one }: { marks: Record<string, number | null | undefined>; one?: (quarter: string, name: string) => ReactNode }) {
    const { quarters, marks: all } = Core.cow();
    return (
        <div className="udder">
            {quarters.map(({ id, words }) => {
                const n = marks[id];
                return (
                    <div key={id} className={cx(`q-${id}`, (n ?? 0) >= 2 && 'bad')}>
                        <span>{words}</span>
                        {one ? one(id, words) : <b>{n === undefined ? tr('লেখা হয়নি', 'not written') : all.find((m) => m.mark === n)?.words}</b>}
                    </div>
                );
            })}
        </div>
    );
}

// ---- two lines beside each other: this time and the time before, or one alone

type Point = { at: number; value: number };
const W = 620;
const H = 230;

export function TwoLines({ now, before = [], say, words, zero = true, from, to, unit }: {
    now: Point[]; before?: Point[]; say: (v: number) => string; words: string; zero?: boolean; from: string; to: string; unit: string;
}) {
    const fill = useId();
    const all = [...now, ...before];
    const end = Math.max(1, ...all.map((p) => p.at));
    const most = Math.max(1, ...all.map((p) => p.value)), least = zero ? 0 : Math.min(...all.map((p) => p.value));
    const room = Math.max(1, most - least), top = most + room * 0.08, low = zero ? 0 : Math.max(0, least - room * 0.15);
    const x = (at: number) => 64 + (at / end) * (W - 100);
    const y = (v: number) => H - 34 - ((v - low) / (top - low)) * (H - 56);
    const line = (p: Point[]) => p.map((d, i) => `${i ? 'L' : 'M'}${x(d.at)} ${y(d.value)}`).join('');
    const last = now.at(-1)!;
    return (
        <figure className="lines">
            <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={words}>
                <defs><linearGradient id={fill} x1="0" y1="0" x2="0" y2="1"><stop stopColor="currentColor" stopOpacity=".2" /><stop offset="1" stopColor="currentColor" stopOpacity="0" /></linearGradient></defs>
                {[low, (low + most) / 2, most].map((v) => <g key={v}><line className="lines-ground" x1="64" x2={W - 36} y1={y(v)} y2={y(v)} /><text x="54" y={y(v) + 6} textAnchor="end">{say(Math.round(v))}</text></g>)}
                {before.length > 1 && <path className="lines-before" d={line(before)} />}
                {now.length > 1 && <path d={`${line(now)}L${x(last.at)} ${y(low)}L${x(now[0].at)} ${y(low)}Z`} fill={`url(#${fill})`} />}
                <path className="lines-now" d={line(now)} />
                {now.map((p) => <circle key={p.at} className="lines-dot" cx={x(p.at)} cy={y(p.value)} r={p === last ? 7 : 4}><title>{`${say(p.value)} ${unit}`}</title></circle>)}
                <text x="64" y={H - 8}>{from}</text><text x={W - 36} y={H - 8} textAnchor="end">{to}</text>
            </svg>
        </figure>
    );
}
