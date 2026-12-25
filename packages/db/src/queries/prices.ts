import { and, asc, desc, eq, gte, inArray, sql } from "drizzle-orm";
import type { Db } from "../client";
import { priceObservations } from "../schema/prices";

/** Official consumer price queries. `numeric` columns come back as strings and are converted here. */

export interface PriceObservation {
  dataset: string;
  item: string;
  city: string;
  period: string;
  min: number | null;
  avg: number;
  max: number | null;
  sourceUrl: string;
  sourceSha256: string;
  fetchedAt: Date;
}

const money = (n: number | null) => (n === null ? null : n.toFixed(2));
const toNumber = (s: string | null) => (s === null ? null : Number(s));

type Row = typeof priceObservations.$inferSelect;
const fromRow = (r: Row): PriceObservation => ({
  dataset: r.dataset,
  item: r.item,
  city: r.city,
  period: r.period,
  min: toNumber(r.min),
  avg: Number(r.avg),
  max: toNumber(r.max),
  sourceUrl: r.sourceUrl,
  sourceSha256: r.sourceSha256,
  fetchedAt: r.fetchedAt,
});

/** Inserts or replaces observations; a re-published file overwrites the earlier figures for its period. */
export async function upsertPriceObservations(db: Db, rows: PriceObservation[]): Promise<number> {
  for (let i = 0; i < rows.length; i += 500) {
    const chunk = rows.slice(i, i + 500);
    await db
      .insert(priceObservations)
      .values(
        chunk.map((r) => ({
          dataset: r.dataset,
          item: r.item,
          city: r.city,
          period: r.period,
          min: money(r.min),
          avg: money(r.avg)!,
          max: money(r.max),
          sourceUrl: r.sourceUrl,
          sourceSha256: r.sourceSha256,
          fetchedAt: r.fetchedAt,
        })),
      )
      .onConflictDoUpdate({
        target: [priceObservations.dataset, priceObservations.item, priceObservations.city, priceObservations.period],
        set: {
          min: sql`excluded.min`,
          avg: sql`excluded.avg`,
          max: sql`excluded.max`,
          sourceUrl: sql`excluded.source_url`,
          sourceSha256: sql`excluded.source_sha256`,
          fetchedAt: sql`excluded.fetched_at`,
        },
      });
  }
  return rows.length;
}

/** Periods already stored for a dataset, newest first. */
export async function storedPeriods(db: Db, dataset: string): Promise<string[]> {
  const rows = await db
    .selectDistinct({ period: priceObservations.period })
    .from(priceObservations)
    .where(eq(priceObservations.dataset, dataset))
    .orderBy(desc(priceObservations.period));
  return rows.map((r) => r.period);
}

/** All observations of the given periods (e.g. this week, last week, a year ago), optionally for some cities. */
export async function pricesForPeriods(db: Db, dataset: string, periods: string[], cities?: string[]): Promise<PriceObservation[]> {
  if (!periods.length) return [];
  const rows = await db
    .select()
    .from(priceObservations)
    .where(
      and(
        eq(priceObservations.dataset, dataset),
        inArray(priceObservations.period, periods),
        cities?.length ? inArray(priceObservations.city, cities) : undefined,
      ),
    );
  return rows.map(fromRow);
}

/** One item's series in one city since `from`, oldest first. */
export async function priceHistory(db: Db, dataset: string, item: string, city: string, from: string): Promise<PriceObservation[]> {
  const rows = await db
    .select()
    .from(priceObservations)
    .where(
      and(
        eq(priceObservations.dataset, dataset),
        eq(priceObservations.item, item),
        eq(priceObservations.city, city),
        gte(priceObservations.period, from),
      ),
    )
    .orderBy(asc(priceObservations.period));
  return rows.map(fromRow);
}
