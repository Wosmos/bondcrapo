import { PRICE_CITIES, PRICE_ITEMS } from "@bondcheck/shared";

/** Locale-less paths of every price page, for the sitemap. */
export function pricesSitemapPaths(): string[] {
  return ["/prices", ...PRICE_CITIES.map((c) => `/prices/${c.slug}`), ...PRICE_ITEMS.map((i) => `/prices/${i.slug}`)];
}
