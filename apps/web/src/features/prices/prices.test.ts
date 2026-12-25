import { describe, expect, it } from "vitest";
import { PRICE_CITIES, PRICE_ITEMS } from "@bondcheck/shared";
import { comparisonPeriods, priceChange } from "./lib/compare";

describe("price page slugs", () => {
  it("never give a city and an item the same URL", () => {
    const cities = new Set(PRICE_CITIES.map((c) => c.slug));
    expect(PRICE_ITEMS.filter((i) => cities.has(i.slug)).map((i) => i.slug)).toEqual([]);
    expect(new Set(PRICE_ITEMS.map((i) => i.slug)).size).toBe(PRICE_ITEMS.length);
  });
});

describe("comparisonPeriods", () => {
  it("picks the newest week, the one before it and the week closest to a year earlier", () => {
    expect(comparisonPeriods(["2025-12-04", "2026-11-26", "2026-12-03", "2025-11-27"])).toEqual({
      latest: "2026-12-03",
      previous: "2026-11-26",
      yearAgo: "2025-12-04",
    });
  });

  it("has no year-ago week when nothing is stored within ten days of it", () => {
    expect(comparisonPeriods(["2026-12-03", "2026-11-26", "2025-11-13"])?.yearAgo).toBeNull();
  });
});

describe("priceChange", () => {
  it("reports the direction and size of a rise", () => {
    expect(priceChange(110, 100)).toEqual({ direction: "up", amount: 10, pct: 10 });
  });

  it("treats a move under half a percent as the same price", () => {
    expect(priceChange(100.4, 100)?.direction).toBe("same");
    expect(priceChange(99.4, 100)?.direction).toBe("down");
  });

  it("has nothing to say without an earlier price", () => {
    expect(priceChange(100, null)).toBeNull();
  });
});
