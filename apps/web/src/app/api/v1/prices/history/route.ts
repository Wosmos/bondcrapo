import { NATIONAL, priceCityBySlug, priceItemBySlug, pricesHistory } from "@bondcheck/shared";
import { itemHistory } from "@/features/prices/server/data";
import { errorResponse, jsonResponse } from "@/server/http";

const MONTHS: Record<string, number> = { "1m": 1, "6m": 6, "1y": 12, "5y": 60 };

/**
 * GET /api/v1/prices/history?item=wheat-flour&city=lahore&range=1y
 * No per-request rate limit: the answer comes from the shared data cache and the CDN, and a
 * Postgres limiter would wake the database on every call.
 */
export async function GET(request: Request): Promise<Response> {
  const parsed = pricesHistory.query!.safeParse(Object.fromEntries(new URL(request.url).searchParams));
  if (!parsed.success) return errorResponse("bad_request", "invalid query parameters");
  const { item, city, range, from, to } = parsed.data;
  if (!priceItemBySlug(item) || (city !== NATIONAL && !priceCityBySlug(city))) return errorResponse("not_found", "unknown item or city");
  let points;
  try {
    points = await itemHistory(item, city);
  } catch {
    return errorResponse("unavailable", "price data is temporarily unavailable");
  }
  const last = points[points.length - 1]?.date;
  let start = from;
  if (!start && last && range !== "max") {
    const d = new Date(`${last}T00:00:00Z`);
    d.setUTCMonth(d.getUTCMonth() - MONTHS[range]!);
    start = d.toISOString().slice(0, 10);
  }
  const window = points.filter((p) => (!start || p.date >= start) && (!to || p.date <= to));
  return jsonResponse({ item, city, points: window }, { cache: { sMaxAge: 3600, staleWhileRevalidate: 86_400 } });
}
