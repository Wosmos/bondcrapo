import { z } from "zod";
import { isoDateSchema } from "./common";
import { defineEndpoint } from "./endpoint";
import { rangeSchema } from "./markets";

const slugSchema = z.string().regex(/^[a-z0-9-]{2,40}$/);

/** One item's weekly average in one city (or "pakistan" for the national average). */
export const pricesHistory = defineEndpoint({
  id: "prices.history",
  method: "GET",
  path: "/prices/history",
  auth: "none",
  query: z
    .object({
      item: slugSchema,
      city: slugSchema.default("pakistan"),
      range: rangeSchema.default("max"),
      from: isoDateSchema.optional(),
      to: isoDateSchema.optional(),
    })
    .refine((q) => !q.from || !q.to || q.from <= q.to, { message: "to is before from", path: ["to"] }),
  response: z.object({
    item: z.string(),
    city: z.string(),
    points: z.array(z.object({ date: isoDateSchema, value: z.number() })),
  }),
});

const weekRowSchema = z.object({
  item: z.string(),
  city: z.string(),
  avg: z.number(),
  min: z.number().nullable(),
  max: z.number().nullable(),
  previous: z.number().nullable(),
  yearAgo: z.number().nullable(),
});

/** Every item in every city for one week, with the week before and a year earlier: one cacheable answer per week. */
export const pricesWeek = defineEndpoint({
  id: "prices.week",
  method: "GET",
  path: "/prices/week",
  auth: "none",
  query: z.object({ week: isoDateSchema.optional() }),
  response: z.object({
    periods: z.object({ latest: isoDateSchema, previous: isoDateSchema.nullable(), yearAgo: isoDateSchema.nullable() }),
    weeks: z.array(isoDateSchema),
    sourceUrl: z.string(),
    rows: z.array(weekRowSchema),
  }),
});

export const pricesEndpoints = { pricesHistory, pricesWeek } as const;
