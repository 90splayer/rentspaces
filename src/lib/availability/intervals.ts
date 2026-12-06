/** Half-open time intervals [start, end) in epoch milliseconds. Pure functions; inputs are never mutated. */
export interface Interval {
  start: number;
  end: number;
}

export const overlaps = (a: Interval, b: Interval) => a.start < b.end && b.start < a.end;

/** Sort, drop empty intervals, and merge any that overlap OR touch (09:00–12:00 + 12:00–18:00 = 09:00–18:00). */
export function normalize(list: Interval[]): Interval[] {
  const sorted = list.filter((i) => i.end > i.start).map((i) => ({ start: i.start, end: i.end })).sort((a, b) => a.start - b.start || a.end - b.end);
  const out: Interval[] = [];
  for (const i of sorted) {
    const last = out[out.length - 1];
    if (last && i.start <= last.end) last.end = Math.max(last.end, i.end);
    else out.push(i);
  }
  return out;
}

/** a minus b. Both are normalised first. */
export function subtract(a: Interval[], b: Interval[]): Interval[] {
  const A = normalize(a);
  const B = normalize(b);
  const out: Interval[] = [];
  for (const iv of A) {
    let cursor = iv.start;
    for (const cut of B) {
      if (cut.end <= cursor) continue;
      if (cut.start >= iv.end) break;
      if (cut.start > cursor) out.push({ start: cursor, end: cut.start });
      cursor = Math.max(cursor, cut.end);
      if (cursor >= iv.end) break;
    }
    if (cursor < iv.end) out.push({ start: cursor, end: iv.end });
  }
  return out;
}

export function intersect(a: Interval[], b: Interval[]): Interval[] {
  const A = normalize(a);
  const B = normalize(b);
  const out: Interval[] = [];
  let i = 0;
  let j = 0;
  while (i < A.length && j < B.length) {
    const start = Math.max(A[i]!.start, B[j]!.start);
    const end = Math.min(A[i]!.end, B[j]!.end);
    if (end > start) out.push({ start, end });
    if (A[i]!.end < B[j]!.end) i++;
    else j++;
  }
  return out;
}

/** True when `iv` lies entirely inside ONE interval of the (normalised) list. An empty or inverted interval is never "contained". */
export function contains(list: Interval[], iv: Interval): boolean {
  if (!(iv.end > iv.start)) return false;
  return normalize(list).some((w) => w.start <= iv.start && iv.end <= w.end);
}

export const clip = (list: Interval[], bounds: Interval): Interval[] => intersect(list, [bounds]);
export const totalMinutes = (list: Interval[]) => normalize(list).reduce((n, i) => n + (i.end - i.start) / 60_000, 0);
