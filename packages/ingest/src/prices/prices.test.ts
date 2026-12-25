import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { beforeEach, describe, expect, it } from "vitest";
import { eq } from "drizzle-orm";
import { ingestionIssues, priceObservations } from "@bondcheck/db";
import { pricesForPeriods } from "@bondcheck/db/queries/prices";
import { createTestDb, type TestDb } from "@bondcheck/db/testing";
import { Fetcher } from "../fetcher";
import { runJob } from "../run-job";
import { PBS_MEDIA, pricesSpiJob, SPI_WEEKLY } from "./jobs";
import { parseSpiWeekly } from "./spi";
import { readXlsx, type Sheet } from "./xlsx";

const DIR = fileURLToPath(new URL("../../fixtures/prices/", import.meta.url));
const bytes = (name: string) => new Uint8Array(readFileSync(DIR + name));
const UPLOADS = "https://www.pbs.gov.pk/wp-content/uploads/2020/07/";
const WEEK_1 = `${UPLOADS}Annex_26.11.2026.xlsx`;
const WEEK_2 = `${UPLOADS}Annex_03.12.2026-1.xlsx`;
/** The first upload of week 2; the index lists the corrected re-upload (WEEK_2) before it. */
const WEEK_2_FIRST = `${UPLOADS}Annex_03.12.2026.xlsx`;

type Route = Uint8Array | string | (() => Response);
function fetcherFor(overrides: Record<string, Route> = {}) {
  const routes: Record<string, Route> = {
    [`${PBS_MEDIA}&page=1`]: readFileSync(DIR + "media-page-1.json", "utf8"),
    [WEEK_1]: bytes("Annex_26.11.2026.xlsx"),
    [WEEK_2]: bytes("Annex_03.12.2026.xlsx"),
    [WEEK_2_FIRST]: () => new Response("superseded upload", { status: 500 }),
    ...overrides,
  };
  const requested: string[] = [];
  const fetch = (async (url: string) => {
    requested.push(url);
    const route = routes[url];
    if (typeof route === "function") return route();
    if (route === undefined) return new Response("not found", { status: 404 });
    return new Response(route as BodyInit, { status: 200 });
  }) as unknown as typeof globalThis.fetch;
  return { fetcher: new Fetcher({ userAgent: "BondCheckTest/1.0", fetch, sleep: async () => undefined, minIntervalMs: 0, maxRetries: 0 }), requested };
}

describe("parseSpiWeekly", () => {
  let sheets: Sheet[];
  beforeEach(async () => {
    sheets = await readXlsx(bytes("Annex_03.12.2026.xlsx"));
  });

  it("reads the survey date and min, average and max for a city and the national average", () => {
    const week = parseSpiWeekly(sheets);
    expect(week.weekEnded).toBe("2026-12-03");
    const flour = week.observations.filter((o) => o.item === "wheat-flour");
    expect(flour.find((o) => o.city === "islamabad")).toEqual({ item: "wheat-flour", city: "islamabad", min: 3560, avg: 3603.2, max: 3666.67 });
    expect(flour.find((o) => o.city === "khuzdar")).toEqual({ item: "wheat-flour", city: "khuzdar", min: 3200, avg: 3265.32, max: 3400 });
    expect(flour.find((o) => o.city === "pakistan")?.avg).toBe(3271.33);
  });

  it("reads all 51 items in 17 cities plus the national average, skipping cities with no price", () => {
    const week = parseSpiWeekly(sheets);
    expect(week.problems).toEqual([]);
    expect(new Set(week.observations.map((o) => o.item)).size).toBe(51);
    expect(new Set(week.observations.map((o) => o.city)).size).toBe(18);
    // IRRI rice has no price in Gujranwala, Sialkot and Lahore that week (zeros in the source).
    expect(week.observations).toHaveLength(51 * 18 - 3);
    expect(week.observations.some((o) => o.item === "rice-irri" && o.city === "lahore")).toBe(false);
  });

  it("reports a renamed item instead of filing its prices under the old name", () => {
    const edited = structuredClone(sheets);
    const row = edited[0]!.rows.find((r) => r[1] === "Sugar Refined")!;
    row[1] = "Brown Sugar";
    const week = parseSpiWeekly(edited);
    expect(week.problems).toContain('item 24 is "Brown Sugar", expected "Sugar Refined"');
    // Only the first city block was renamed: its cities lose sugar, the other blocks keep it.
    const sugarCities = week.observations.filter((o) => o.item === "sugar").map((o) => o.city);
    expect(sugarCities).not.toContain("islamabad");
    expect(sugarCities).toContain("karachi");
  });
});

describe("prices-spi job", () => {
  let t: TestDb;
  beforeEach(async () => {
    t = await createTestDb();
  });
  const run = (fetcher: Fetcher, now = "2026-12-08T10:00:00Z") =>
    runJob(pricesSpiJob, { db: t.db, fetcher, trigger: "manual", now: () => new Date(now) });

  it("stores every published week on the first run and fetches nothing new on the second", async () => {
    const first = fetcherFor();
    const r1 = await run(first.fetcher);
    expect(r1.status).toBe("ok");
    expect(r1.stats).toMatchObject({ available: 2, ingested: ["2026-11-26", "2026-12-03"], remaining: 0 });
    // A week uploaded twice is read from its newest upload only.
    expect(first.requested).toContain(WEEK_2);
    expect(first.requested).not.toContain(WEEK_2_FIRST);
    const national = await pricesForPeriods(t.db, SPI_WEEKLY, ["2026-11-26", "2026-12-03"], ["pakistan"]);
    expect(national.filter((o) => o.item === "wheat-flour").map((o) => [o.period, o.avg]).sort()).toEqual([
      ["2026-11-26", 3277.56],
      ["2026-12-03", 3271.33],
    ]);

    const second = fetcherFor();
    const r2 = await run(second.fetcher);
    expect(r2.stats).toMatchObject({ ingested: [] });
    expect(second.requested.some((u) => u.endsWith(".xlsx"))).toBe(false);
  });

  it("does not store a file whose layout changed and raises an alert", async () => {
    const sheetless = new TextEncoder().encode("<html>not a spreadsheet</html>");
    const { fetcher } = fetcherFor({ [WEEK_2]: () => new Response(sheetless, { status: 200 }) });
    const r = await run(fetcher);
    expect(r.status).toBe("failed");
    const stored = await t.db.select().from(priceObservations).where(eq(priceObservations.period, "2026-12-03"));
    expect(stored).toHaveLength(0);
  });

  it("does not store a file whose survey date differs from its file name, and says why", async () => {
    const week2 = await readXlsx(bytes("Annex_03.12.2026.xlsx"));
    expect(parseSpiWeekly(week2).observations.length).toBeGreaterThan(900);
    const { fetcher } = fetcherFor({ [WEEK_2]: bytes("Annex_26.11.2026.xlsx") });
    const r = await run(fetcher);
    expect(r.status).toBe("partial");
    expect(r.stats.alerts).toEqual(["2026-12-03: not stored, only 915 prices read (file is dated 2026-11-26, its name says 2026-12-03)"]);
    expect(await t.db.select().from(priceObservations).where(eq(priceObservations.period, "2026-12-03"))).toHaveLength(0);
  });

  it("alerts when PBS has not published for more than eleven days", async () => {
    const fresh = await run(fetcherFor().fetcher, "2026-12-14T10:00:00Z");
    expect(fresh.stats).not.toHaveProperty("alerts");
    await t.db.delete(priceObservations);
    const stale = await run(fetcherFor().fetcher, "2026-12-15T10:00:00Z");
    expect(stale.status).toBe("partial");
    expect(stale.stats.alerts).toEqual(["latest weekly SPI annex is for 2026-12-03, 12 days ago"]);
    const issues = await t.db.select().from(ingestionIssues).where(eq(ingestionIssues.runId, stale.runId));
    expect(issues.map((i) => i.severity)).toEqual(["error"]);
  });
});
