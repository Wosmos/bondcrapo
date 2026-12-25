import { pricesForPeriods, storedPeriods, upsertPriceObservations, type PriceObservation } from "@bondcheck/db/queries/prices";
import { NATIONAL } from "@bondcheck/shared";
import type { Job, JobContext, JobResult } from "../job";
import { parseSpiWeekly, type SpiWeek } from "./spi";
import { readXlsx } from "./xlsx";

export const SPI_WEEKLY = "pbs-spi-weekly";

/** The PBS WordPress media index lists every uploaded file; weekly annexes are named Annex_DD.MM.YYYY.xlsx. */
export const PBS_MEDIA = "https://www.pbs.gov.pk/wp-json/wp/v2/media?search=annex&per_page=100&_fields=source_url";
const ANNEX = /\/Annex_(\d{2})\.(\d{2})\.(\d{4})(?:-\d+)?\.xlsx$/;

/** PBS publishes on Friday for the week that ended on Thursday; allow a long weekend and a holiday. */
const STALE_AFTER_DAYS = 11;
/** Fewer than this many observations means the layout changed, not that some prices are missing. */
const MIN_OBSERVATIONS = 45 * 15;
/** A national average moving this much in one week is far more likely a typing error than a price change. */
const MAX_WEEKLY_JUMP = 0.6;

const DAY = 86_400_000;
const daysBetween = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / DAY);

/** Weekly annex URL per week-ended date, from every page of the media index. */
async function availableWeeks(ctx: JobContext): Promise<Map<string, string>> {
  const weeks = new Map<string, string>();
  for (let page = 1; page <= 10; page++) {
    const res = await ctx.fetcher.get(`${PBS_MEDIA}&page=${page}`);
    if (!res.ok) {
      // WordPress answers 400 past the last page.
      if (res.status === 400 && page > 1) break;
      throw new Error(`PBS media index page ${page}: HTTP ${res.status}`);
    }
    const items = JSON.parse(res.body) as { source_url?: string }[];
    for (const { source_url: url } of items) {
      const m = url ? ANNEX.exec(url) : null;
      const date = m ? `${m[3]}-${m[2]}-${m[1]}` : null;
      // The index lists the newest upload first; a corrected re-upload of a week (…-1.xlsx) wins.
      if (date && !weeks.has(date)) weeks.set(date, url!);
    }
    if (items.length < 100) break;
  }
  return weeks;
}

/** National averages that moved implausibly since the previous stored week. */
async function implausibleJumps(ctx: JobContext, week: SpiWeek, previous: string | undefined): Promise<string[]> {
  if (!previous) return [];
  const before = new Map((await pricesForPeriods(ctx.db, SPI_WEEKLY, [previous], [NATIONAL])).map((o) => [o.item, o.avg]));
  return week.observations
    .filter((o) => o.city === NATIONAL && before.has(o.item))
    .filter((o) => Math.abs(o.avg / before.get(o.item)! - 1) > MAX_WEEKLY_JUMP)
    .map((o) => `${o.item}: national average ${before.get(o.item)} on ${previous} to ${o.avg}`);
}

/**
 * prices-spi: stores every weekly SPI annex PBS has published that is not stored yet, oldest
 * first, so the first run is also the backfill. Raises an alert when a file cannot be trusted or
 * PBS has not published for more than a week and a half.
 */
export const pricesSpiJob: Job = {
  name: "prices-spi",
  async run(ctx): Promise<JobResult> {
    const today = ctx.now().toISOString().slice(0, 10);
    const available = await availableWeeks(ctx);
    const stored = new Set(await storedPeriods(ctx.db, SPI_WEEKLY));
    const missing = [...available.keys()].filter((d) => !stored.has(d)).sort();
    const alerts: string[] = [];
    const ingested: string[] = [];

    let i = 0;
    for (; i < missing.length; i++) {
      if (i > 0 && ctx.shouldStop()) break;
      const expected = missing[i]!;
      const url = available.get(expected)!;
      const res = await ctx.fetcher.get(url, { bytes: true });
      if (!res.ok || !res.data) {
        alerts.push(`${expected}: HTTP ${res.status} for ${url}`);
        continue;
      }
      const week = parseSpiWeekly(await readXlsx(res.data));
      if (week.weekEnded !== expected) week.problems.push(`file is dated ${week.weekEnded || "nothing"}, its name says ${expected}`);
      const previous = [...stored].filter((d) => d < expected).sort().pop();
      week.problems.push(...(await implausibleJumps(ctx, week, previous)));

      for (const message of week.problems) {
        await ctx.issue({ severity: "warn", entity: "price-file", entityKey: url, message });
      }
      if (week.observations.length < MIN_OBSERVATIONS || week.weekEnded !== expected) {
        alerts.push(`${expected}: not stored, only ${week.observations.length} prices read (${week.problems[0] ?? "layout changed"})`);
        continue;
      }
      const rows: PriceObservation[] = week.observations.map((o) => ({
        dataset: SPI_WEEKLY,
        ...o,
        period: expected,
        sourceUrl: url,
        sourceSha256: res.sha256,
        fetchedAt: res.fetchedAt,
      }));
      await upsertPriceObservations(ctx.db, rows);
      stored.add(expected);
      ingested.push(expected);
    }

    const latest = [...available.keys()].sort().pop();
    if (!latest) alerts.push("the PBS media index lists no weekly SPI annex");
    else if (daysBetween(latest, today) > STALE_AFTER_DAYS) alerts.push(`latest weekly SPI annex is for ${latest}, ${daysBetween(latest, today)} days ago`);
    for (const message of alerts) await ctx.issue({ severity: "error", entity: "job", entityKey: "prices-spi", message });

    const done = i >= missing.length;
    return {
      done,
      cursor: null,
      stats: { available: available.size, ingested, remaining: missing.length - i, latest, ...(alerts.length ? { alerts } : {}) },
      ...(alerts.length ? { status: "partial" as const } : {}),
    };
  },
};

export const priceJobs: Job[] = [pricesSpiJob];
