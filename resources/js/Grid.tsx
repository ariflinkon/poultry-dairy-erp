import { useEffect, useLayoutEffect, useRef, useState, type ClipboardEvent, type KeyboardEvent } from 'react';
import { Say, tr } from './core';
import { area, fromClipboard, spread, step, toClipboard, type Spot } from './grid';
import { cx, Pic } from './parts';

export type GridGroup = { key: string; title: string; under?: string; icon?: string; dairy?: boolean; cols: number };
export type GridCol = { key: string; title: string; first?: boolean };
export type GridRow = { key: string; title: string; under?: string; strong?: boolean };
export type Cell = { text: string; closed?: boolean; missing?: boolean; held?: boolean; edited?: boolean; mark?: 'bad' | 'watch' };

/**
 * A ledger to be filled from the keyboard: arrows, Enter and Tab move, typing writes, shift marks, and a block from a spreadsheet can be pasted.
 * The marked cell holds a real field, so that every way of typing Bangla works in it.
 */
export function Grid({ name, corner, groups, cols, rows, cell, foot, onEdit, onOutside }: {
    name: string; corner: string; groups: GridGroup[]; cols: GridCol[]; rows: GridRow[]; cell: (row: number, col: number) => Cell; foot?: { title: string; cells: string[] };
    onEdit: (changes: { row: number; col: number; text: string }[]) => void; onOutside: (count: number) => void;
}) {
    const size = { rows: rows.length, cols: cols.length };
    const [at, setAt] = useState<Spot | null>(null);
    const [from, setFrom] = useState<Spot | null>(null);
    const [typing, setTyping] = useState(false);
    const before = useRef('');
    const field = useRef<HTMLInputElement>(null);
    const box = useRef<HTMLDivElement>(null);
    const dragging = useRef(false);

    // The newest day is in sight first.
    useLayoutEffect(() => {
        const show = () => {
            if (!box.current) return;
            box.current.scrollTop = box.current.scrollHeight;
            // Where the days stand beside each other, the newest is at the right.
            if (groups[0]?.dairy) box.current.scrollLeft = box.current.scrollWidth;
        };
        show();
        // The letters change the height of the lines when they arrive.
        if (document.fonts.status === 'loading') void document.fonts.ready.then(show);
    }, []);
    useEffect(() => {
        const up = () => (dragging.current = false);
        window.addEventListener('pointerup', up);
        return () => window.removeEventListener('pointerup', up);
    }, []);
    const spot = at && at.row < size.rows && at.col < size.cols ? at : null;
    useEffect(() => {
        if (!spot) return;
        field.current?.focus({ preventScroll: true });
        field.current?.select();
        field.current?.closest('td')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }, [spot?.row, spot?.col]);

    const move = (to: Spot, mark = false) => {
        setAt(to);
        if (!mark) setFrom(to);
        setTyping(false);
        before.current = cell(to.row, to.col).text;
    };
    const marked = spot && from ? area(from, spot) : null;
    const inside = (row: number, col: number) => !!marked && row >= marked.top && row <= marked.bottom && col >= marked.left && col <= marked.right;
    const put = (cells: (Spot & { text: string })[], lost = 0) => {
        const open = cells.filter((c) => !cell(c.row, c.col).closed);
        onEdit(open);
        const outside = lost + cells.filter((c) => c.text !== '' && cell(c.row, c.col).closed).length;
        if (outside) onOutside(outside);
        setTyping(false);
        requestAnimationFrame(() => field.current?.select());
    };

    const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
        if (!spot || !marked || e.nativeEvent.isComposing) return;
        const ctrl = e.ctrlKey || e.metaKey;
        if (e.key === 'Escape') {
            if (typing) {
                onEdit([{ ...spot, text: before.current }]);
                setTyping(false);
                requestAnimationFrame(() => field.current?.select());
            }
            return;
        }
        if (e.key === 'F2') return setTyping(true), field.current?.setSelectionRange(99, 99);
        if (e.key === 'Enter' || e.key === 'Tab') {
            // From the last cell on, Tab leaves the grid like any other field.
            const [r, c] = e.key === 'Enter' ? [e.shiftKey ? -1 : 1, 0] : [0, e.shiftKey ? -1 : 1];
            const to = { row: spot.row + r, col: spot.col + c };
            if (to.col < 0 || to.col >= size.cols) return;
            e.preventDefault();
            if (to.row >= 0 && to.row < size.rows) move(to);
            return;
        }
        if (ctrl && e.key.toLowerCase() === 'd') {
            e.preventDefault();
            const cells: (Spot & { text: string })[] = [];
            for (let row = Math.max(1, marked.top); row <= marked.bottom; row++)
                for (let col = marked.left; col <= marked.right; col++) {
                    const text = cells.find((x) => x.row === row - 1 && x.col === col)?.text ?? cell(row - 1, col).text;
                    if (!cell(row, col).closed) cells.push({ row, col, text });
                }
            return put(cells);
        }
        if (typing && (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'Home' || e.key === 'End')) return;
        if ((e.key === 'Delete' || e.key === 'Backspace') && !typing) {
            e.preventDefault();
            const cells: (Spot & { text: string })[] = [];
            for (let row = marked.top; row <= marked.bottom; row++) for (let col = marked.left; col <= marked.right; col++) cells.push({ row, col, text: '' });
            return put(cells);
        }
        const to = step(spot, e.key, size, ctrl);
        if (to) {
            e.preventDefault();
            move(to, e.shiftKey);
        }
    };
    const onCopy = (e: ClipboardEvent) => {
        if (!marked || typing) return;
        e.preventDefault();
        const block = [];
        for (let row = marked.top; row <= marked.bottom; row++) block.push(cols.slice(marked.left, marked.right + 1).map((_, i) => cell(row, marked.left + i).text));
        e.clipboardData.setData('text/plain', toClipboard(block));
    };
    const onPaste = (e: ClipboardEvent) => {
        if (!spot || !from) return;
        const block = fromClipboard(e.clipboardData.getData('text/plain'));
        if (typing && block.length === 1 && block[0].length === 1) return;
        e.preventDefault();
        const { cells, outside } = spread(block, from, spot, size);
        put(cells, outside);
    };

    return (
        <div className="grid" ref={box} onCopy={onCopy} onPaste={onPaste}>
            <table role="grid" aria-label={name} aria-rowcount={rows.length} aria-colcount={cols.length} aria-multiselectable="true">
                <thead>
                    <tr className="groups">
                        <th scope="col" rowSpan={2}>{corner}</th>
                        {groups.map((g) => (
                            <th key={g.key} scope="colgroup" colSpan={g.cols} className={cx(g.dairy && 'dairy')}>
                                <span className="group">
                                    {g.icon && <Pic name={g.icon} size={22} tone={g.dairy ? 'milk' : undefined} />}
                                    <span><b>{g.title}</b>{g.under && <small>{g.under}</small>}</span>
                                </span>
                            </th>
                        ))}
                    </tr>
                    <tr className="cols">
                        {cols.map((c) => <th key={c.key} scope="col" className={cx(c.first && 'first')}>{c.title}</th>)}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((r, row) => (
                        <tr key={r.key} className={cx(r.strong && 'strong')}>
                            <th scope="row">{r.title}{r.under && <small>{r.under}</small>}</th>
                            {cols.map((c, col) => {
                                const x = cell(row, col);
                                const here = spot?.row === row && spot.col === col;
                                return (
                                    <td key={c.key} role="gridcell" aria-selected={inside(row, col)} aria-disabled={x.closed}
                                        className={cx(c.first && 'first', x.closed && 'closed', x.missing && 'missing', x.held && 'held', x.edited && 'edited', x.mark, inside(row, col) && 'in', here && 'at')}
                                        onPointerDown={(e) => {
                                            if (here || e.button !== 0) return;
                                            e.preventDefault();
                                            dragging.current = true;
                                            move({ row, col }, e.shiftKey && !!from);
                                        }}
                                        onPointerEnter={() => dragging.current && !here && move({ row, col }, true)}
                                        onDoubleClick={() => setTyping(true)}>
                                        {here ? (
                                            <input ref={field} value={x.text} readOnly={x.closed} inputMode="decimal" autoComplete="off" onKeyDown={onKey}
                                                aria-label={`${r.title}, ${groupOf(groups, col)?.title ?? ''}, ${c.title}`} aria-invalid={x.mark === 'bad'}
                                                onChange={(e) => {
                                                    if (!typing) setTyping(true);
                                                    onEdit([{ row, col, text: e.target.value }]);
                                                }} />
                                        ) : (
                                            Say.digits(x.text)
                                        )}
                                    </td>
                                );
                            })}
                        </tr>
                    ))}
                </tbody>
                {foot && (
                    <tfoot>
                        <tr>
                            <th scope="row">{foot.title}</th>
                            {foot.cells.map((t, i) => <td key={cols[i].key} className={cx(cols[i].first && 'first')}>{t}</td>)}
                        </tr>
                    </tfoot>
                )}
            </table>
            {!spot && (
                <button type="button" className="grid-start" onClick={() => move({ row: size.rows - 1, col: 0 })}>{tr('কীবোর্ডে লেখা শুরু করুন', 'Start writing with the keyboard')}</button>
            )}
        </div>
    );
}

function groupOf(groups: GridGroup[], col: number): GridGroup | undefined {
    let sum = 0;
    return groups.find((g) => (sum += g.cols) > col);
}
