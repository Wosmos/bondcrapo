import { pricesWeek } from "@bondcheck/shared";
import { loadPricesWeek } from "@/features/prices/server/data";
import { errorResponse, jsonResponse } from "@/server/http";

/**
 * GET /api/v1/prices/week?week=2026-11-26
 * One answer per week for every price page; it comes from the shared data cache and is cached by
 * the CDN for a day, so switching weeks almost never reaches the database.
 */
export async function GET(request: Request): Promise<Response> {
  const parsed = pricesWeek.query!.safeParse(Object.fromEntries(new URL(request.url).searchParams));
  if (!parsed.success) return errorResponse("bad_request", "invalid query parameters");
  const week = await loadPricesWeek(parsed.data.week ?? null);
  if (!week.ok) return errorResponse("unavailable", "price data is temporarily unavailable");
  // A past week never changes; the newest one changes when PBS republishes, so it is cached for less.
  const past = parsed.data.week !== undefined && parsed.data.week !== week.data.weeks[0];
  return jsonResponse(week.data, { cache: past ? { sMaxAge: 86_400, staleWhileRevalidate: 604_800 } : { sMaxAge: 3600, staleWhileRevalidate: 86_400 } });
}
