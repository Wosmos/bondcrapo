import { matchesPbsName, NATIONAL, normalisePbsName, PRICE_CITIES, PRICE_ITEMS } from "@bondcheck/shared";
import type { Cell, Sheet } from "./xlsx";

export interface SpiObservation {
  item: string;
  city: string;
  min: number | null;
  avg: number;
  max: number | null;
}

export interface SpiWeek {
  /** ISO date of the Thursday the survey week ended. */
  weekEnded: string;
  observations: SpiObservation[];
  /** Layout or data problems; any entry means the file must not be trusted blindly. */
  problems: string[];
}

const CITY = /^(.+?)\s*\((\d{1,2})\)$/;
const PRICES_ON = /PRICES ON\s+(\d{2})-(\d{2})-(\d{4})/i;
const num = (c: Cell | undefined) => (typeof c === "number" && Number.isFinite(c) && c > 0 ? c : null);

/** Maps each city header cell of a block to its column (MIN, AVG and MAX follow in that order). */
function cityColumns(row: Cell[], problems: string[]): Map<number, string> | null {
  const cols = new Map<number, string>();
  row.forEach((cell, col) => {
    if (typeof cell !== "string") return;
    const label = cell.trim();
    if (/^national average$/i.test(label)) {
      cols.set(col, NATIONAL);
      return;
    }
    const m = CITY.exec(label);
    if (!m) return;
    const city = PRICE_CITIES.find((c) => c.pbsCode === Number(m[2]));
    if (!city || normalisePbsName(city.en) !== normalisePbsName(m[1]!)) problems.push(`unknown city header "${label}"`);
    else cols.set(col, city.slug);
  });
  return cols.size ? cols : null;
}

/** Parses Appendix-A of the weekly SPI annex: MIN, AVG and MAX per item for 17 cities and the national average. */
export function parseSpiWeekly(sheets: Sheet[]): SpiWeek {
  const problems: string[] = [];
  const sheet = sheets.find((s) => /appendix-a/i.test(s.name)) ?? sheets[0];
  const observations: SpiObservation[] = [];
  const dates = new Set<string>();
  let cols: Map<number, string> | null = null;

  for (const row of sheet?.rows ?? []) {
    const header = cityColumns(row, problems);
    if (header) {
      cols = header;
      continue;
    }
    const dated = row.map((c) => (typeof c === "string" ? PRICES_ON.exec(c) : null)).find(Boolean);
    if (dated) {
      dates.add(`${dated[3]}-${dated[2]}-${dated[1]}`);
      continue;
    }
    if (!cols || typeof row[0] !== "number" || typeof row[1] !== "string") continue;
    const item = PRICE_ITEMS.find((i) => i.spiNo === row[0]);
    if (!item || !matchesPbsName(item, row[1])) {
      problems.push(`item ${row[0]} is "${row[1]}", expected "${item?.pbsName ?? "nothing"}"`);
      continue;
    }
    for (const [col, city] of cols) {
      const avg = num(row[col + 1]);
      if (avg === null) continue;
      let min = num(row[col]);
      let max = num(row[col + 2]);
      // A range that does not contain the average is a typing error in the source; keep the average only.
      if (min !== null && max !== null && (min > avg * 1.001 || max < avg * 0.999)) {
        problems.push(`${item.slug} ${city}: min ${min}, avg ${avg}, max ${max} out of order`);
        min = null;
        max = null;
      }
      observations.push({ item: item.slug, city, min, avg, max });
    }
  }

  if (dates.size !== 1) problems.push(dates.size ? `blocks disagree on the date: ${[...dates].join(", ")}` : "no 'PRICES ON' date found");
  const items = new Set(observations.map((o) => o.item));
  const cities = new Set(observations.map((o) => o.city));
  if (items.size !== PRICE_ITEMS.length) problems.push(`${items.size} of ${PRICE_ITEMS.length} items have prices`);
  if (cities.size !== PRICE_CITIES.length + 1) problems.push(`${cities.size} of ${PRICE_CITIES.length + 1} cities have prices`);
  return { weekEnded: [...dates][0] ?? "", observations, problems };
}
