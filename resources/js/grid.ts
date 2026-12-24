// The ledger-like grid without its pictures: what a paste means, where the cursor goes.

export type Spot = { row: number; col: number };

/** Rows of cells from a spreadsheet, which puts tabs between cells and quotes around a cell with a line break. */
export function fromClipboard(text: string): string[][] {
    const rows: string[][] = [[]];
    let cell = '';
    let quoted = false;
    const t = text.replace(/\r\n?/g, '\n').replace(/\n$/, '');
    for (let i = 0; i < t.length; i++) {
        const c = t[i];
        if (quoted) {
            if (c !== '"') cell += c;
            else if (t[i + 1] === '"') (cell += '"'), i++;
            else quoted = false;
        } else if (c === '"' && cell === '') quoted = true;
        else if (c === '\t') rows.at(-1)!.push(cell), (cell = '');
        else if (c === '\n') rows.at(-1)!.push(cell), rows.push([]), (cell = '');
        else cell += c;
    }
    rows.at(-1)!.push(cell);
    return rows.map((r) => r.map((x) => x.trim()));
}

export const toClipboard = (rows: string[][]): string => rows.map((r) => r.map((c) => (/[\t\n"]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c)).join('\t')).join('\n');

/** The rectangle between two spots. */
export function area(a: Spot, b: Spot): { top: number; bottom: number; left: number; right: number } {
    return { top: Math.min(a.row, b.row), bottom: Math.max(a.row, b.row), left: Math.min(a.col, b.col), right: Math.max(a.col, b.col) };
}

/**
 * Which cell gets which text. One copied cell fills everything that is marked; more than one keep their shape from the first
 * marked cell on, and what would stand outside the grid is counted, not silently lost.
 */
export function spread(rows: string[][], from: Spot, to: Spot, size: { rows: number; cols: number }): { cells: (Spot & { text: string })[]; outside: number } {
    const a = area(from, to);
    const one = rows.length === 1 && rows[0].length === 1;
    const cells: (Spot & { text: string })[] = [];
    let outside = 0;
    if (one) {
        for (let row = a.top; row <= a.bottom; row++) for (let col = a.left; col <= a.right; col++) cells.push({ row, col, text: rows[0][0] });
        return { cells, outside };
    }
    rows.forEach((r, i) =>
        r.forEach((text, j) => {
            const spot = { row: a.top + i, col: a.left + j };
            if (spot.row < size.rows && spot.col < size.cols) cells.push({ ...spot, text });
            else if (text !== '') outside++;
        }),
    );
    return { cells, outside };
}

export function step(at: Spot, key: string, size: { rows: number; cols: number }, jump = false): Spot | null {
    const clamp = (s: Spot) => ({ row: Math.max(0, Math.min(size.rows - 1, s.row)), col: Math.max(0, Math.min(size.cols - 1, s.col)) });
    switch (key) {
        case 'ArrowUp': return clamp({ ...at, row: jump ? 0 : at.row - 1 });
        case 'ArrowDown': return clamp({ ...at, row: jump ? size.rows - 1 : at.row + 1 });
        case 'ArrowLeft': return clamp({ ...at, col: jump ? 0 : at.col - 1 });
        case 'ArrowRight': return clamp({ ...at, col: jump ? size.cols - 1 : at.col + 1 });
        case 'Home': return clamp({ row: jump ? 0 : at.row, col: 0 });
        case 'End': return clamp({ row: jump ? size.rows - 1 : at.row, col: size.cols - 1 });
        default: return null;
    }
}
