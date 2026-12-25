/**
 * Justified-row layout for galleries. Given image aspect ratios, picks row
 * breaks so every row ends up close to a target height; images in a row share
 * one height and together fill the row width. Pure and deterministic, so the
 * server and client agree.
 */
export type Row = {
  items: number[];
  /** Widest the row may be (px) so that very tall rows don't stretch endlessly. */
  max: number;
};

type Options = {
  width: number; // reference container width in px
  gap: number;
  target: number; // ideal height for rows of ordinary images
  tallTarget: number; // ideal height for rows made only of tall (page-length) images
  maxHeight: number;
  maxPerRow: number;
  /** Page-length captures are never drawn narrower than this (px, capped at the container width). */
  tallMinWidth?: number;
};

const TALL = 0.7;

export function layoutRows(ratios: number[], o: Options): Row[] {
  const n = ratios.length;
  const span = (a: number, b: number) => {
    let sum = 0;
    let tall = 0;
    for (let k = a; k < b; k++) {
      sum += ratios[k];
      if (ratios[k] < TALL) tall++;
    }
    return { sum, tall: tall === b - a, mixed: tall > 0 && tall < b - a };
  };
  const cost = (a: number, b: number) => {
    if (b - a > o.maxPerRow) return Infinity;
    const { sum, tall, mixed } = span(a, b);
    if (mixed) return Infinity; // page-length captures never share a row with wide ones
    const h = (o.width - o.gap * (b - a - 1)) / sum;
    return Math.log(Math.min(h, o.maxHeight) / (tall ? o.tallTarget : o.target)) ** 2;
  };
  const best = Array<number>(n + 1).fill(Infinity);
  const from = Array<number>(n + 1).fill(0);
  best[0] = 0;
  for (let j = 1; j <= n; j++)
    for (let i = Math.max(0, j - o.maxPerRow); i < j; i++) {
      const c = best[i] + cost(i, j) + 0.02; // slight preference for fewer rows
      if (c < best[j]) {
        best[j] = c;
        from[j] = i;
      }
    }
  const rows: Row[] = [];
  for (let j = n; j > 0; j = from[j]) {
    const i = from[j];
    const items = Array.from({ length: j - i }, (_, k) => i + k);
    rows.unshift({
      items,
      max: Math.round(
        Math.max(
          span(i, j).sum * o.maxHeight + o.gap * (items.length - 1),
          span(i, j).tall ? Math.min(o.width, o.tallMinWidth ?? 0) : 0,
        ),
      ),
    });
  }
  return rows;
}

export type Column = {
  items: number[];
  /** CSS width. */
  width: string;
};

/** Columns may differ in width by up to this factor so that they all end level. */
const MAX_SPREAD = 1.3;

/**
 * Masonry packing: uncropped images of any shape interlock like puzzle pieces.
 * Each image goes to the currently shortest column, then images move or swap
 * between columns while that evens out the heights. What difference remains is
 * taken up by the column widths, so all columns end on one line. Deterministic,
 * so the server and client agree.
 */
export function layoutColumns(ratios: number[], count: number, gap: number): Column[] {
  const heights = ratios.map((ratio) => 1 / ratio);
  const cols: number[][] = Array.from({ length: Math.min(count, ratios.length) }, () => []);
  const tall = (col: number[]) => col.reduce((sum, i) => sum + heights[i], 0);
  heights.forEach((_, index) => {
    cols.reduce((a, b) => (tall(b) < tall(a) - 1e-9 ? b : a)).push(index);
  });
  const uneven = (a: number[], b: number[]) => Math.abs(tall(a) - tall(b));
  for (let pass = 0, changed = true; changed && pass < 50; pass++) {
    changed = false;
    for (let a = 0; a < cols.length; a++)
      for (let b = 0; b < cols.length; b++) {
        if (a === b) continue;
        let best = { by: uneven(cols[a], cols[b]) - 0.02, a: cols[a], b: cols[b] };
        for (const i of cols[a])
          for (const j of [undefined, ...cols[b]]) {
            const nextA = [...cols[a].filter((x) => x !== i), ...(j === undefined ? [] : [j])];
            const nextB = [...cols[b].filter((x) => x !== j), i];
            const by = uneven(nextA, nextB);
            if (nextA.length && by < best.by) best = { by, a: nextA, b: nextB };
          }
        if (best.a !== cols[a]) {
          [cols[a], cols[b]] = [best.a, best.b];
          changed = true;
        }
      }
  }
  cols.forEach((col) => col.sort((x, y) => x - y));
  cols.sort((x, y) => x[0] - y[0]);
  const totals = cols.map(tall);
  const level = Math.max(...totals) / Math.min(...totals) <= MAX_SPREAD;
  // Column i is width_i * totals_i + (items_i - 1) * gap tall. Solve for equal heights and widths that fill the row.
  const inverse = totals.reduce((sum, t) => sum + 1 / t, 0);
  const gaps = cols.reduce((sum, col, i) => sum + ((col.length - 1) * gap) / totals[i], 0);
  const between = (cols.length - 1) * gap;
  return cols.map((items, i) => {
    const share = level ? 1 / totals[i] / inverse : 1 / cols.length;
    const shift = level ? (gaps - between) * share - ((items.length - 1) * gap) / totals[i] : -between * share;
    return { items, width: `calc(${(share * 100).toFixed(4)}% + ${shift.toFixed(3)}px)` };
  });
}
