import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { sha256Hex } from "../fetcher";
import { SPI_WEEKLY } from "./jobs";
import { parseSpiWeekly } from "./spi";
import { readXlsx } from "./xlsx";

/**
 * Writes the observations of weekly annexes as JSON for the web app's PRICES_FIXTURE_FILE: the
 * recorded fixtures by default, or every Annex_*.xlsx in a folder given as the second argument.
 */
const out = process.argv[2];
const dir = process.argv[3] ? `${process.argv[3].replace(/\/$/, "")}/` : fileURLToPath(new URL("../../fixtures/prices/", import.meta.url));
if (!out) throw new Error("usage: e2e-snapshot.ts <output.json> [folder]");
// Keyed by week, item and city: when PBS re-uploads a week (Annex_DD.MM.YYYY-1.xlsx), the later file wins, as in the database.
const rows = new Map<string, Record<string, unknown>>();
for (const name of readdirSync(dir).filter((f) => /^Annex_.*\.xlsx$/.test(f)).sort()) {
  const bytes = new Uint8Array(readFileSync(dir + name));
  const week = parseSpiWeekly(await readXlsx(bytes));
  if (week.problems.length) console.warn(`${name}: ${week.problems.length} problem(s): ${week.problems.slice(0, 2).join("; ")}`);
  const sourceSha256 = await sha256Hex(bytes);
  for (const o of week.observations) {
    rows.set(`${week.weekEnded}|${o.item}|${o.city}`, { dataset: SPI_WEEKLY, ...o, period: week.weekEnded, sourceUrl: `https://www.pbs.gov.pk/wp-content/uploads/2020/07/${name}`, sourceSha256, fetchedAt: "2026-12-08T00:00:00.000Z" });
  }
}
writeFileSync(out, `${JSON.stringify([...rows.values()])}\n`);
console.log(`${rows.size} observations written to ${out}`);
