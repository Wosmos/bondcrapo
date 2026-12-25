import { date, index, numeric, pgTable, primaryKey, text, timestamp } from "drizzle-orm/pg-core";

const ts = (name: string) => timestamp(name, { withTimezone: true, mode: "date" });

/**
 * Official consumer prices, one row per item, city and period. Item and city slugs come from the
 * catalogue in @bondcheck/shared (prices.ts); the city "pakistan" is the national average.
 */
export const priceObservations = pgTable(
  "price_observations",
  {
    /** 'pbs-spi-weekly' (period = week-ended Thursday) | 'pbs-spi-monthly' (period = first of month) */
    dataset: text("dataset").notNull(),
    item: text("item").notNull(),
    city: text("city").notNull(),
    period: date("period").notNull(),
    min: numeric("min", { precision: 14, scale: 2 }),
    avg: numeric("avg", { precision: 14, scale: 2 }).notNull(),
    max: numeric("max", { precision: 14, scale: 2 }),
    sourceUrl: text("source_url").notNull(),
    sourceSha256: text("source_sha256").notNull(),
    fetchedAt: ts("fetched_at").notNull(),
  },
  (t) => [
    primaryKey({ columns: [t.dataset, t.item, t.city, t.period] }),
    index("idx_price_observations_period").on(t.dataset, t.period),
  ],
);
