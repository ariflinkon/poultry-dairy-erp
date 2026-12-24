import { useRef, useState, type PointerEvent } from 'react';
import { Core, Say, tr } from '../core';
import { animalIcon, animalName, dayOf, heldNow, type State, type Unit } from '../farm';
import { cx, Pic } from '../parts';
import { Link } from '../route';

export type Place = { x: number; y: number; w: number; h: number };
type House = { unit: Unit; place: Place; barn: boolean };

/** The houses in the arrangement of the farmer, or two beside each other until somebody arranges them. In thousandths of the yard's width. */
export function housesOf(s: State): House[] {
    const units = s.units ?? [];
    let y = Math.max(40, ...units.map((u) => (u.place ? u.place.y + u.place.h + 50 : 0)));
    let column = 0;
    return units.map((unit) => {
        const barn = unit.type !== 'shed';
        if (unit.place) return { unit, barn, place: unit.place };
        if (barn) {
            if (column) y += 290;
            column = 0;
            const h = (s.animals ?? []).filter((a) => a.unit_id === unit.id).length > 8 ? 380 : 270;
            const place = { x: 40, y, w: 920, h };
            y += h + 50;
            return { unit, barn, place };
        }
        const place = { x: column ? 520 : 40, y, w: 440, h: 240 };
        if (column) y += 290;
        column = column ? 0 : 1;
        return { unit, barn, place };
    });
}

const bottom = (places: Place[]) => Math.max(0, ...places.map((p) => p.y + p.h));
const spot = (p: Place, height: number) => ({ left: `${p.x / 10}%`, top: `${(p.y / height) * 100}%`, width: `${p.w / 10}%`, height: `${(p.h / height) * 100}%` });

/** A trodden path that joins the doors. */
function Path({ places, height }: { places: Place[]; height: number }) {
    const doors = places.map((p) => ({ x: p.x + p.w / 2, y: p.y + p.h + 22 })).sort((a, b) => b.y - a.y);
    return (
        <svg className="yard-path" viewBox={`0 0 1000 ${height}`} preserveAspectRatio="none" aria-hidden="true">
            <path d={doors.length ? `M500 ${height}${doors.map((d) => `L500 ${d.y}L${d.x} ${d.y}M500 ${d.y}`).join('')}` : ''} />
        </svg>
    );
}

/** The farm from above, in the arrangement the farmer made. Each roof opens the work of that house. */
export function FarmMap({ s }: { s: State }) {
    const houses = housesOf(s);
    const height = Math.max(420, bottom(houses.map((h) => h.place)) + 70);
    return (
        <div className="yard" style={{ aspectRatio: `1000 / ${height}` }}>
            <Path places={houses.map((h) => h.place)} height={height} />
            {houses.map(({ unit, place, barn }) => {
                const batch = s.batches?.find((b) => b.unit_id === unit.id);
                const stalls = (s.animals ?? []).filter((a) => a.unit_id === unit.id);
                const day = batch && dayOf(batch, s.today);
                const empty = barn ? !stalls.length : !batch;
                const held = !!batch && heldNow(s, { batch: batch.id });
                return (
                    <Link key={unit.id} to={batch ? `/batch/${batch.id}` : `/unit/${unit.id}`} style={spot(place, height)} className={cx('house', barn && 'dairy', empty && 'empty-house', batch?.crowded && 'alarmed', held && 'held-roof')}>
                        <span className="house-name">
                            {unit.name}
                            {batch?.crowded && <Pic name="ui/warning" size={20} label={tr('শেডে জায়গার চেয়ে বেশি পাখি', 'More birds than the shed holds')} />}
                        </span>
                        {empty ? (
                            <span className="house-state">{barn ? tr('কোনো পশু নেই', 'No animals') : Core.shed(unit.state)}</span>
                        ) : barn ? (
                            <span className="stalls" style={{ gridTemplateColumns: `repeat(${columnsFor(stalls.length, place)}, 1fr)` }}>
                                {stalls.map((a) => (
                                    <span key={a.id} className={cx('stall', heldNow(s, { animal: a.id }) && 'held')} title={animalName(a)}>
                                        <Pic name={animalIcon(a)} size={0} tone="milk" label={animalName(a)} />
                                    </span>
                                ))}
                            </span>
                        ) : (
                            <span className="house-facts">
                                <span><small>{tr('বয়স', 'Age')}</small><b>{Say.days(batch!.figures.age_days)}</b></span>
                                <span><small>{tr('আছে', 'Birds')}</small><b>{Say.number(batch!.figures.left)}</b></span>
                                <span><small>{tr('আজ মরেছে', 'Died today')}</small><b>{day?.written ? Say.number(day.dead ?? 0) : tr('লেখা হয়নি', 'not written')}</b></span>
                            </span>
                        )}
                    </Link>
                );
            })}
        </div>
    );
}

/** As many columns as give the largest square stalls. */
function columnsFor(count: number, place: Place): number {
    let best = 1;
    let side = 0;
    for (let c = 1; c <= count; c++) {
        const now = Math.min(place.w / c, (place.h - 60) / Math.ceil(count / c));
        if (now > side) [side, best] = [now, c];
    }
    return best;
}

const settle = (v: number) => Math.round(v / 20) * 20;
const clamp = (v: number, least: number, most: number) => Math.max(least, Math.min(most, v));

/** Pull a house to its place, or its corner to make it larger; the arrow keys do the same. It settles on a fine grid. */
export function Arrange({ s, places, onChange }: { s: State; places: Record<string, Place>; onChange: (p: Record<string, Place>) => void }) {
    const yard = useRef<HTMLDivElement>(null);
    const [pull, setPull] = useState<{ id: string; size: boolean; x: number; y: number; from: Place } | null>(null);
    const height = Math.max(700, bottom(Object.values(places)) + 260);
    const fit = (p: Place): Place => {
        const w = settle(clamp(p.w, 220, 960));
        const h = settle(clamp(p.h, 160, 900));
        return { w, h, x: settle(clamp(p.x, 20, 980 - w)), y: settle(clamp(p.y, 20, 6000)) };
    };
    const put = (id: string, p: Place) => onChange({ ...places, [id]: p });
    const down = (id: string, size: boolean) => (e: PointerEvent) => {
        e.stopPropagation();
        e.currentTarget.setPointerCapture(e.pointerId);
        setPull({ id, size, x: e.clientX, y: e.clientY, from: places[id] });
    };
    const drag = (e: PointerEvent) => {
        if (!pull) return;
        const one = 1000 / yard.current!.clientWidth;
        const [dx, dy] = [(e.clientX - pull.x) * one, (e.clientY - pull.y) * one];
        const f = pull.from;
        put(pull.id, pull.size ? { ...f, w: Math.max(120, f.w + dx), h: Math.max(100, f.h + dy) } : { ...f, x: f.x + dx, y: f.y + dy });
    };
    const up = () => {
        if (pull) put(pull.id, fit(places[pull.id]));
        setPull(null);
    };
    return (
        <div className="yard arrange" ref={yard} style={{ aspectRatio: `1000 / ${height}` }} onPointerMove={drag} onPointerUp={up} onPointerCancel={up}>
            {(s.units ?? []).map((u) => places[u.id] && (
                <div key={u.id} tabIndex={0} role="button" className={cx('house', u.type !== 'shed' && 'dairy', pull?.id === u.id && 'pulled')} style={spot(places[u.id], height)}
                    aria-label={tr(`${u.name}: তীর চিহ্ন দিয়ে সরান, Shift সহ চাপলে বড় বা ছোট হয়`, `${u.name}: move with the arrow keys, with Shift to change its size`)}
                    onPointerDown={down(u.id, false)}
                    onKeyDown={(e) => {
                        const [dx, dy] = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key] ?? [0, 0];
                        if (!dx && !dy) return;
                        e.preventDefault();
                        const p = places[u.id];
                        put(u.id, fit(e.shiftKey ? { ...p, w: p.w + dx, h: p.h + dy } : { ...p, x: p.x + dx, y: p.y + dy }));
                    }}>
                    <span className="house-name">{u.name}</span>
                    <span className="corner" onPointerDown={down(u.id, true)} />
                </div>
            ))}
        </div>
    );
}
