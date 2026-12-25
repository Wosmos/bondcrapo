import "server-only";
import { readFileSync } from "node:fs";
import { unstable_cache } from "next/cache";
import { pricesForPeriods, storedPeriods, type PriceObservation } from "@bondcheck/db/queries/prices";
import { NATIONAL } from "@bondcheck/shared";
import { PRICES_TAG } from "@/platform/revalidate";
import { getDb } from "@/server/db";
import { comparisonPeriods, type ComparisonPeriods } from "../lib/compare";

const DATASET = "pbs-spi-weekly";
/** PBS publishes once a week; every price page shares these two cached reads, so the database wakes rarely. */
const CACHE_SECONDS = 43_200;

export interface PriceRow {
  item: string;
  city: string;
  avg: number;
  min: number | null;
  max: number | null;
  previous: number | null;
  yearAgo: number | null;
}

export interface PricesWeek {
  periods: ComparisonPeriods;
  /** Every stored week, newest first, for the week picker. */
  weeks: string[];
  rows: PriceRow[];
  sourceUrl: string;
}

export interface NationalPoint {
  item: string;
  period: string;
  avg: number;
}

export type Loaded<T> = { ok: true; data: T } | { ok: false };

const key = (o: { item: string; city: string }) => `${o.item}|${o.city}`;

interface PricesStore {
  periods(): Promise<string[]>;
  forPeriods(periods: string[], cities?: string[]): Promise<PriceObservation[]>;
}

/**
 * Postgres in production. Local development and end to end tests can set PRICES_FIXTURE_FILE to a
 * JSON array of observations recorded from real PBS files (`bun run --cwd packages/ingest prices:e2e-snapshot`).
 */
function store(): PricesStore {
  const file = process.env.PRICES_FIXTURE_FILE;
  if (file) {
    const rows = (JSON.parse(readFileSync(file, "utf8")) as (Omit<PriceObservation, "fetchedAt"> & { fetchedAt: string })[]).map((r) => ({
      ...r,
      fetchedAt: new Date(r.fetchedAt),
    }));
    return {
      periods: async () => [...new Set(rows.map((r) => r.period))].sort().reverse(),
      forPeriods: async (periods, cities) => rows.filter((r) => periods.includes(r.period) && (!cities || cities.includes(r.city))),
    };
  }
  const db = getDb();
  return { periods: () => storedPeriods(db, DATASET), forPeriods: (periods, cities) => pricesForPeriods(db, DATASET, periods, cities) };
}

async function computeWeek(week: string | null): Promise<PricesWeek | null> {
  const s = store();
  const all = await s.periods();
  const chosen = week && all.includes(week) ? all.filter((p) => p <= week) : all;
  const periods = comparisonPeriods(chosen);
  if (!periods) return null;
  const wanted = [periods.latest, periods.previous, periods.yearAgo].filter((p): p is string => p !== null);
  const rows = await s.forPeriods(wanted);
  const at = (period: string | null) => new Map(rows.filter((o) => o.period === period).map((o) => [key(o), o.avg]));
  const previous = at(periods.previous);
  const yearAgo = at(periods.yearAgo);
  const latest = rows.filter((o) => o.period === periods.latest);
  return {
    periods,
    weeks: all,
    sourceUrl: latest[0]?.sourceUrl ?? "",
    rows: latest.map((o: PriceObservation) => ({
      item: o.item,
      city: o.city,
      avg: o.avg,
      min: o.min,
      max: o.max,
      previous: previous.get(key(o)) ?? null,
      yearAgo: yearAgo.get(key(o)) ?? null,
    })),
  };
}

async function computeHistory(item: string, city: string): Promise<{ date: string; value: number }[]> {
  const s = store();
  const rows = await s.forPeriods(await s.periods(), [city]);
  return rows.filter((o) => o.item === item).map((o) => ({ date: o.period, value: o.avg })).sort((a, b) => a.date.localeCompare(b.date));
}

async function computeNationalHistory(): Promise<NationalPoint[]> {
  const s = store();
  const rows = await s.forPeriods(await s.periods(), [NATIONAL]);
  return rows.map((o) => ({ item: o.item, period: o.period, avg: o.avg })).sort((a, b) => a.period.localeCompare(b.period));
}

const cachedWeek = unstable_cache(computeWeek, ["prices-week"], { tags: [PRICES_TAG], revalidate: CACHE_SECONDS });
const cachedHistory = unstable_cache(computeNationalHistory, ["prices-national-history"], { tags: [PRICES_TAG], revalidate: CACHE_SECONDS });
const cachedItemHistory = unstable_cache(computeHistory, ["prices-item-history"], { tags: [PRICES_TAG], revalidate: CACHE_SECONDS });

/** Failures (no database at build time, an outage) are not cached: pages show an "unavailable" state. */
async function load<T>(name: string, fn: () => Promise<T | null>): Promise<Loaded<T>> {
  try {
    const data = await fn();
    return data === null ? { ok: false } : { ok: true, data };
  } catch (error) {
    console.warn(`[prices] ${name} unavailable: ${error instanceof Error ? error.message : String(error)}`);
    return { ok: false };
  }
}

/** The given week (or the newest when it is missing or unknown), compared with the week before and a year earlier. */
export const loadPricesWeek = (week: string | null = null) => load("week", () => cachedWeek(week));
/** Weekly averages of one item in one city, oldest first; cached, so the history API rarely reaches the database. */
export const itemHistory = (item: string, city: string) => cachedItemHistory(item, city);
export const loadNationalHistory = () => load("history", cachedHistory);
