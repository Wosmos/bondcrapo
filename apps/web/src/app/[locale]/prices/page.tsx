import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { NATIONAL } from "@bondcheck/shared";
import { PricesCityPage } from "@/features/prices/views/PricesViews";
import { pageMetadata } from "@/i18n/seo";
import type { AppLocale } from "@/i18n/routing";

// Pre-built and refreshed every 12 hours (and by the `prices` tag); other weeks load in the browser.
export const revalidate = 43200;

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "prices" });
  return pageMetadata({ locale, path: "/prices", title: t("city.metaTitleNational"), description: t("city.descriptionNational") });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <PricesCityPage locale={locale as AppLocale} city={NATIONAL} />;
}
