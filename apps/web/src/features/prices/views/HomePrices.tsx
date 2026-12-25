import "server-only";
import { getTranslations } from "next-intl/server";
import { NATIONAL, priceItemBySlug } from "@bondcheck/shared";
import { formatAmount, formatDate } from "@/i18n/format";
import { Link } from "@/i18n/navigation";
import { priceChange } from "../lib/compare";
import { loadPricesWeek } from "../server/data";

/** The items people ask about most, shown on the home page. */
const HOME_ITEMS = ["wheat-flour", "sugar", "milk", "eggs", "petrol", "lpg-cylinder"] as const;

export async function HomePrices({ locale }: { locale: "en" | "ur" }) {
  const t = await getTranslations({ locale, namespace: "prices" });
  const week = await loadPricesWeek();
  if (!week.ok) return null;
  const national = new Map(week.data.rows.filter((r) => r.city === NATIONAL).map((r) => [r.item, r]));
  return (
    <section aria-labelledby="home-prices-title" className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
      <div className="mb-6">
        <h2 id="home-prices-title" className="font-display text-3xl font-semibold tracking-tight text-ink">
          {t("home.title")}
        </h2>
        <p className="mt-1 text-ink-2">
          {t("home.subtitle")} {t("common.weekOf", { date: formatDate(locale, week.data.periods.latest, "long") })}
        </p>
      </div>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {HOME_ITEMS.map((slug) => {
          const item = priceItemBySlug(slug)!;
          const row = national.get(slug);
          if (!row) return null;
          const change = priceChange(row.avg, row.previous);
          return (
            <li key={slug}>
              <Link
                href={`/prices/${slug}`}
                className="flex h-full min-h-32 flex-col rounded-xl border border-line bg-surface p-4 shadow-sm hover:border-line-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                <span className="text-base font-semibold text-ink">{locale === "ur" ? item.ur : item.en}</span>
                <span className="text-sm text-ink-2">{locale === "ur" ? item.unitUr : item.unitEn}</span>
                <bdi dir="ltr" className="mt-auto pt-2 text-2xl font-bold tabular-nums text-ink">
                  {t("common.rupees", { amount: formatAmount(locale, row.avg, 0) })}
                </bdi>
                {change ? (
                  <span className="text-sm text-ink-2">
                    <span aria-hidden="true">{change.direction === "up" ? "▲ " : change.direction === "down" ? "▼ " : "= "}</span>
                    {t(`change.${change.direction}`, { amount: formatAmount(locale, change.amount, 0) })}
                  </span>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-4">
        <Link href="/prices" className="inline-flex min-h-11 items-center text-base font-semibold text-brand underline underline-offset-4">
          {t("home.seeAll")}
        </Link>
      </p>
    </section>
  );
}
