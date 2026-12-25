import "server-only";
import { getTranslations } from "next-intl/server";
import { NATIONAL, PRICE_CATEGORIES, PRICE_CITIES, PRICE_ITEMS, priceCityBySlug, priceItemBySlug, type PriceItem } from "@bondcheck/shared";
import { PageHeader } from "@/components/ui";
import { Breadcrumbs, Unavailable } from "@/features/markets/components/bits";
import { chartLabels, marketsT } from "@/features/markets/views/labels";
import { Link } from "@/i18n/navigation";
import { ItemChart, type CityGroup } from "../components/PriceControls";
import { PricesTable, type PricesTableLabels } from "../components/PricesTable";
import { loadNationalHistory, loadPricesWeek } from "../server/data";

type T = Awaited<ReturnType<typeof getTranslations<"prices">>>;
type Locale = "en" | "ur";

const itemName = (item: PriceItem, locale: string) => (locale === "ur" ? item.ur : item.en);
const unitName = (item: PriceItem, locale: string) => (locale === "ur" ? item.unitUr : item.unitEn);
const cityName = (slug: string, locale: string, t: T) => {
  if (slug === NATIONAL) return t("city.national");
  const c = priceCityBySlug(slug);
  return c ? (locale === "ur" ? c.ur : c.en) : slug;
};

/** Cities grouped by province for the dropdowns, the national average first. */
function cityGroups(locale: string, t: T): CityGroup[] {
  const provinces = [...new Set(PRICE_CITIES.map((c) => c.province))];
  return [
    { label: t("city.national"), options: [{ value: NATIONAL, label: t("city.national") }] },
    ...provinces.map((p) => ({
      label: p === "ICT" ? "Islamabad" : p,
      options: PRICE_CITIES.filter((c) => c.province === p).map((c) => ({ value: c.slug, label: locale === "ur" ? c.ur : c.en })),
    })),
  ];
}

/** Every string the table island needs, with ICU placeholders left for it to fill. */
function tableLabels(locale: string, t: T): PricesTableLabels {
  const raw = (key: string) => t.raw(key) as string;
  return {
    controls: { city: t("controls.city"), week: t("controls.week"), weekValue: raw("controls.weekValue"), latest: t("controls.latest") },
    rupees: raw("common.rupees"),
    noPrice: t("common.noPrice"),
    weekOf: raw("common.weekOf"),
    surveyNote: t("common.surveyNote"),
    source: t("common.source"),
    readReport: t("common.readReport"),
    aboutSource: t("common.aboutSource"),
    loadError: t("common.unavailableBody"),
    change: { up: raw("change.up"), down: raw("change.down"), same: raw("change.same"), yearUp: raw("change.yearUp"), yearDown: raw("change.yearDown"), yearSame: raw("change.yearSame") },
    table: {
      item: t("table.item"),
      group: t("table.group"),
      price: t("table.price"),
      week: t("table.week"),
      year: t("table.year"),
      city: t("table.city"),
      range: t("table.range"),
      caption: raw("table.caption"),
      cityCaption: raw("table.cityCaption"),
      file: t("table.file"),
    },
    item: { national: raw("item.national"), cheapest: t("item.cheapestLabel"), dearest: t("item.dearestLabel") },
    categories: Object.fromEntries(PRICE_CATEGORIES.map((c) => [c, t(`categories.${c}`)])),
    cityNames: Object.fromEntries([NATIONAL, ...PRICE_CITIES.map((c) => c.slug)].map((s) => [s, cityName(s, locale, t)])),
  };
}

/** One city's (or the national) prices: pre-built with the newest week; the table island swaps in others. */
export async function PricesCityPage({ locale, city }: { locale: Locale; city: string }) {
  const t = await getTranslations({ locale, namespace: "prices" });
  const data = await loadPricesWeek();
  const isNational = city === NATIONAL;
  const name = cityName(city, locale, t);
  const title = isNational ? t("city.titleNational") : t("city.title", { city: name });
  const has = data.ok && data.data.rows.some((r) => r.city === city);

  return (
    <article className="mx-auto max-w-5xl">
      <Breadcrumbs
        label={t("common.breadcrumb")}
        items={[{ name: t("common.home"), href: "/" }, ...(isNational ? [{ name: t("nav.title") }] : [{ name: t("nav.title"), href: "/prices" }, { name }])]}
      />
      <PageHeader title={title} description={isNational ? t("city.descriptionNational") : t("city.description", { city: name })} />
      {!data.ok || !has ? (
        <Unavailable title={t("common.unavailableTitle")} description={t("common.unavailableBody")} />
      ) : (
        <PricesTable locale={locale} mode={{ kind: "city", city }} initial={data.data} cities={cityGroups(locale, t)} labels={tableLabels(locale, t)} />
      )}
    </article>
  );
}

/** One item: the national average, every city, and the weekly chart with a city dropdown. */
export async function PriceItemPage({ locale, item: slug }: { locale: Locale; item: string }) {
  const t = await getTranslations({ locale, namespace: "prices" });
  const item = priceItemBySlug(slug)!;
  const [data, history, mt] = await Promise.all([loadPricesWeek(), loadNationalHistory(), marketsT(locale)]);
  const name = itemName(item, locale);
  const unit = unitName(item, locale);
  const has = data.ok && data.data.rows.some((r) => r.item === slug && r.city === NATIONAL);
  const series = history.ok ? history.data.filter((p) => p.item === slug).map((p) => ({ date: p.period, value: p.avg })) : [];

  return (
    <article className="mx-auto max-w-5xl">
      <Breadcrumbs label={t("common.breadcrumb")} items={[{ name: t("common.home"), href: "/" }, { name: t("nav.title"), href: "/prices" }, { name }]} />
      <PageHeader title={t("item.title", { item: name })} description={t("item.description", { item: name, unit })} />
      {!data.ok || !has ? (
        <Unavailable title={t("common.unavailableTitle")} description={t("common.unavailableBody")} />
      ) : (
        <>
          <PricesTable locale={locale} mode={{ kind: "item", item: slug }} initial={data.data} cities={[]} labels={tableLabels(locale, t)} />

          <section aria-labelledby="history-h" className="my-10">
            <h2 id="history-h" className="mb-3 text-xl font-semibold text-ink">
              {t("item.history")}
            </h2>
            <ItemChart
              locale={locale}
              item={slug}
              subject={t("chart.subject", { item: name, unit })}
              cities={cityGroups(locale, t)}
              cityLabel={t("chart.city")}
              initialPoints={series}
              labels={chartLabels(mt)}
            />
          </section>

          <nav aria-labelledby="related-h" className="mb-10">
            <h2 id="related-h" className="mb-3 text-xl font-semibold text-ink">
              {t("item.related")}
            </h2>
            <ul className="flex flex-wrap gap-2">
              {PRICE_ITEMS.filter((i) => i.category === item.category && i.slug !== slug).map((i) => (
                <li key={i.slug}>
                  <Link href={`/prices/${i.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-surface px-4 text-base text-ink hover:border-line-strong">
                    {itemName(i, locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </>
      )}
    </article>
  );
}
