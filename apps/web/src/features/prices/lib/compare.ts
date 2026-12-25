/** Pure helpers for the price pages: which weeks to compare and how much a price moved. Client safe. */

export interface ComparisonPeriods {
  latest: string;
  previous: string | null;
  /** The stored week closest to 52 weeks before `latest`, if one is within ten days of it. */
  yearAgo: string | null;
}

const DAY = 86_400_000;

export function comparisonPeriods(periods: readonly string[]): ComparisonPeriods | null {
  const sorted = [...periods].sort().reverse();
  const latest = sorted[0];
  if (!latest) return null;
  const target = Date.parse(latest) - 364 * DAY;
  let yearAgo: string | null = null;
  let best = 10 * DAY;
  for (const p of sorted) {
    const gap = Math.abs(Date.parse(p) - target);
    if (gap <= best) {
      best = gap;
      yearAgo = p;
    }
  }
  return { latest, previous: sorted[1] ?? null, yearAgo };
}

export type Direction = "up" | "down" | "same";

export interface PriceChange {
  direction: Direction;
  /** Absolute change in rupees, always positive. */
  amount: number;
  /** Absolute change in percent, always positive. */
  pct: number;
}

/** Moves smaller than half a percent read as "about the same": PBS averages wobble by a few paisa. */
export function priceChange(now: number, then: number | null | undefined): PriceChange | null {
  if (then === null || then === undefined || then <= 0) return null;
  const diff = now - then;
  const pct = (Math.abs(diff) / then) * 100;
  return { direction: pct < 0.5 ? "same" : diff > 0 ? "up" : "down", amount: Math.abs(diff), pct };
}

