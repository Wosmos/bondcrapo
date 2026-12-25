import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PRICE_CITIES, PRICE_ITEMS, priceCityBySlug, priceItemBySlug } from "@bondcheck/shared";
import { PriceItemPage, PricesCityPage } from "@/features/prices/views/PricesViews";
import { routing, type AppLocale } from "@/i18n/routing";
import { pageMetadata } from "@/i18n/seo";

// Pre-built and refreshed every 12 hours (and by the `prices` tag); other weeks load in the browser.
export const revalidate = 43200;
export const dynamicParams = false;

type Props = { params: Promise<{ locale: string; slug: string }> };

/** One segment serves both kinds of page: city and item slugs never overlap (checked in prices.test.ts). */
export function generateStaticParams() {
  const slugs = [...PRICE_CITIES.map((c) => c.slug), ...PRICE_ITEMS.map((i) => i.slug)];
  return routing.locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: "prices" });
  const city = priceCityBySlug(slug);
  if (city) {
    const name = locale === "ur" ? city.ur : city.en;
    return pageMetadata({ locale, path: `/prices/${slug}`, title: t("city.metaTitle", { city: name }), description: t("city.description", { city: name }) });
  }
  const item = priceItemBySlug(slug);
  if (!item) return {};
  const name = locale === "ur" ? item.ur : item.en;
  const unit = locale === "ur" ? item.unitUr : item.unitEn;
  return pageMetadata({ locale, path: `/prices/${slug}`, title: t("item.metaTitle", { item: name }), description: t("item.description", { item: name, unit }) });
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  if (priceCityBySlug(slug)) return <PricesCityPage locale={locale as AppLocale} city={slug} />;
  if (priceItemBySlug(slug)) return <PriceItemPage locale={locale as AppLocale} item={slug} />;
  notFound();
}
