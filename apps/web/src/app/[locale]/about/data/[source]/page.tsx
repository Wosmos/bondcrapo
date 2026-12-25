import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ContentPage } from "@/components/content/ContentPage";
import { ALL_SOURCES, BOND_SOURCES, sourceById, sourcePath } from "@/components/content/sources";
import { formatDate, formatDateTime } from "@/features/markets/lib/format";
import { Link } from "@/i18n/navigation";
import { paths } from "@/i18n/paths";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/i18n/seo";
import { loadFreshness, loadPricesFreshness } from "@/server/freshness";

export const dynamicParams = false;

type Props = { params: Promise<{ locale: string; source: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => ALL_SOURCES.map((s) => ({ locale, source: s.id })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, source } = await params;
  if (!sourceById(source)) return {};
  const t = await getTranslations({ locale, namespace: "common.data" });
  return pageMetadata({
    locale,
    path: sourcePath(source),
    title: t("page.metaTitle", { name: t(`sources.${source}.name`) }),
    description: t(`sources.${source}.role`),
  });
}

/** One data source: what we take from it, how often, how it is checked and where it shows up. */
export default async function SourcePage({ params }: Props) {
  const { locale, source: id } = await params;
  setRequestLocale(locale);
  const source = sourceById(id);
  if (!source) notFound();
  const t = await getTranslations({ locale, namespace: "common.data" });
  const label = await getTranslations({ locale });
  const isPbs = id === "pbs";
  const prices = isPbs ? await loadPricesFreshness() : null;
  const freshness = isPbs || source.datasets.length === 0 ? [] : ((await loadFreshness()) ?? []);
  const rows = source.datasets.map((d) => ({ id: d, latest: (prices ?? freshness.find((f) => f.id === d))?.latest ?? null }));
  const dated = rows.filter((r) => r.latest !== null);
  const checks = isPbs ? (t.raw("page.pbsChecks") as string[]) : BOND_SOURCES.includes(source) ? (t.raw("checks") as string[]) : [];

  return (
    <ContentPage title={t(`sources.${id}.name`)} lead={t(`sources.${id}.role`)}>
      <p>
        <a href={source.url} rel="noopener noreferrer">
          {t("page.visit")} (<bdi dir="ltr">{new URL(source.url).host.replace(/^www\./, "")}</bdi>)
        </a>
      </p>
      {t.has(`sources.${id}.credit`) ? (
        <p lang="en">
          <a href={source.url} rel="noopener">
            {t(`sources.${id}.credit`)}
          </a>
        </p>
      ) : null}

      {rows.length > 0 ? (
        <>
          <h2>{t("page.updates")}</h2>
          <ul>
            {rows.map((r) => (
              <li key={r.id}>
                <strong>{t(`freshness.rows.${r.id}.what`)}:</strong> {t(`freshness.rows.${r.id}.how`)}
              </li>
            ))}
          </ul>
        </>
      ) : null}

      {dated.length > 0 ? (
        <>
          <h2>{t("page.newest")}</h2>
          <ul>
            {dated.map((r) => (
              <li key={r.id}>
                {t(`freshness.rows.${r.id}.what`)}:{" "}
                <time dateTime={r.latest!}>{r.latest!.length > 10 ? formatDateTime(locale, r.latest!) : formatDate(locale, r.latest!, "long")}</time>
              </li>
            ))}
          </ul>
          {prices?.fileUrl ? (
            <p>
              <a href={prices.fileUrl} rel="noopener noreferrer">
                {t("page.file")}
              </a>
            </p>
          ) : (
            <p>{t("page.newestNote")}</p>
          )}
        </>
      ) : null}

      {checks.length > 0 ? (
        <>
          <h2>{t("page.checks")}</h2>
          <ul>
            {checks.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </>
      ) : null}

      <h2>{t("page.where")}</h2>
      <ul>
        {source.usedOn.map((u) => (
          <li key={u.href}>
            <Link href={u.href}>{label(u.labelKey)}</Link>
          </li>
        ))}
      </ul>
      <p>
        <Link href={paths.data}>{t("page.all")}</Link>
      </p>
    </ContentPage>
  );
}
