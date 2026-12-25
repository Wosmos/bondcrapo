"use client";

import { useRef, useState, useTransition } from "react";
import { NATIONAL, PRICE_ITEMS, priceItemBySlug, type PriceItem } from "@bondcheck/shared/prices";
import { StaticGrid, type StaticColumn, type StaticRow } from "@/components/ui/DataGrid";
import { formatAmount, formatDate, formatNumber } from "@/i18n/format";
import { Link } from "@/i18n/navigation";
import { priceChange, type PriceChange } from "../lib/compare";
import { PriceControls, type CityGroup, type PriceControlsLabels } from "./PriceControls";

export interface WeekRow {
  item: string;
  city: string;
  avg: number;
  min: number | null;
  max: number | null;
  previous: number | null;
  yearAgo: number | null;
}

export interface WeekData {
  periods: { latest: string; previous: string | null; yearAgo: string | null };
  weeks: string[];
  sourceUrl: string;
  rows: WeekRow[];
}

/** Every string the island shows, resolved on the server (placeholders like {amount} filled here). */
export interface PricesTableLabels {
  controls: PriceControlsLabels;
  rupees: string;
  noPrice: string;
  weekOf: string;
  surveyNote: string;
  source: string;
  readReport: string;
  aboutSource: string;
  loadError: string;
  change: Record<"up" | "down" | "same" | "yearUp" | "yearDown" | "yearSame", string>;
  table: Record<"item" | "group" | "price" | "week" | "year" | "city" | "range" | "caption" | "cityCaption" | "file", string>;
  item: Record<"national" | "cheapest" | "dearest", string>;
  categories: Record<string, string>;
  cityNames: Record<string, string>;
}

const fill = (template: string, vars: Record<string, string>) => template.replace(/\{(\w+)\}/g, (m, k: string) => vars[k] ?? m);
const money = (locale: string, n: number) => formatAmount(locale, n, n < 20 ? 2 : 0);
const signedPct = (c: PriceChange | null) => (c ? (c.direction === "down" ? -c.pct : c.direction === "up" ? c.pct : 0) : null);

function Rupees({ locale, value, labels, className = "" }: { locale: string; value: number; labels: PricesTableLabels; className?: string }) {
  return (
    <bdi dir="ltr" className={`tabular-nums ${className}`}>
      {fill(labels.rupees, { amount: money(locale, value) })}
    </bdi>
  );
}

/** A change in words with an arrow; neutral colour, since a price rise is not an error. */
function ChangeLine({ change, price, kind, locale, labels }: { change: PriceChange | null; price: number; kind: "week" | "year"; locale: string; labels: PricesTableLabels }) {
  if (!change) return <span className="text-sm text-ink-2">-</span>;
  const icon = change.direction === "up" ? "▲" : change.direction === "down" ? "▼" : "=";
  const text =
    kind === "week"
      ? fill(labels.change[change.direction], { amount: formatAmount(locale, change.amount, price < 20 ? 2 : 0) })
      : fill(labels.change[change.direction === "same" ? "yearSame" : change.direction === "up" ? "yearUp" : "yearDown"], {
          pct: `${formatNumber(locale, change.pct, { maximumFractionDigits: 1 })}%`,
        });
  return (
    <span className={`inline-flex items-baseline gap-1.5 text-sm ${kind === "week" ? "text-ink" : "text-ink-2"}`}>
      <span aria-hidden="true" className="text-xs">
        {icon}
      </span>
      <span>{text}</span>
    </span>
  );
}

const itemName = (i: PriceItem, locale: string) => (locale === "ur" ? i.ur : i.en);
const unitName = (i: PriceItem, locale: string) => (locale === "ur" ? i.unitUr : i.unitEn);
const cityPath = (slug: string) => (slug === NATIONAL ? "/prices" : `/prices/${slug}`);

/**
 * The price table of a city page or an item page, with its city dropdown and week picker. The page
 * is pre-built with the newest week; another week is fetched as one cached JSON answer and swapped
 * in here, so choosing a week never rebuilds the page on the server.
 */
export function PricesTable(props: {
  locale: string;
  mode: { kind: "city"; city: string } | { kind: "item"; item: string };
  initial: WeekData;
  cities: CityGroup[];
  labels: PricesTableLabels;
}) {
  const { locale, labels, mode } = props;
  const [data, setData] = useState(props.initial);
  const [error, setError] = useState(false);
  const [pending, startTransition] = useTransition();
  const cache = useRef(new Map<string, WeekData>([[props.initial.periods.latest, props.initial]]));

  const pickWeek = (week: string) => {
    const hit = cache.current.get(week);
    if (hit) return setData(hit);
    startTransition(async () => {
      try {
        const res = await fetch(`/api/v1/prices/week?week=${week}`, { headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error(String(res.status));
        const next = ((await res.json()) as { data: WeekData }).data;
        cache.current.set(week, next);
        setError(false);
        setData(next);
      } catch {
        setError(true);
      }
    });
  };

  const date = formatDate(locale, data.periods.latest, "long");
  const city = mode.kind === "city" ? mode.city : NATIONAL;
  const path = mode.kind === "city" ? cityPath(mode.city) : `/prices/${mode.item}`;

  let columns: StaticColumn[];
  let rows: StaticRow[];
  let caption: string;
  let hero = null;

  if (mode.kind === "city") {
    const byItem = new Map(data.rows.filter((r) => r.city === mode.city).map((r) => [r.item, r]));
    caption = fill(labels.table.caption, { city: labels.cityNames[mode.city] ?? mode.city, date });
    columns = [
      { key: "item", header: labels.table.item },
      { key: "group", header: labels.table.group, filter: "select" },
      { key: "price", header: labels.table.price, numeric: true },
      { key: "week", header: labels.table.week, numeric: true },
      { key: "year", header: labels.table.year, numeric: true },
    ];
    rows = PRICE_ITEMS.map((item) => {
      const r = byItem.get(item.slug);
      const week = r ? priceChange(r.avg, r.previous) : null;
      const year = r ? priceChange(r.avg, r.yearAgo) : null;
      return {
        id: item.slug,
        values: [itemName(item, locale), labels.categories[item.category] ?? item.category, r?.avg ?? null, signedPct(week), signedPct(year)],
        cells: [
          <Link key="i" href={`/prices/${item.slug}`} className="block min-w-40 py-1 underline-offset-4 hover:underline">
            <span className="block font-semibold text-ink">{itemName(item, locale)}</span>
            <span className="block text-sm text-ink-2">{unitName(item, locale)}</span>
          </Link>,
          <span key="g">{labels.categories[item.category]}</span>,
          r ? <Rupees key="p" locale={locale} value={r.avg} labels={labels} className="text-base font-bold text-ink" /> : <span key="p" className="text-sm text-ink-2">{labels.noPrice}</span>,
          r ? <ChangeLine key="w" change={week} price={r.avg} kind="week" locale={locale} labels={labels} /> : null,
          r ? <ChangeLine key="y" change={year} price={r.avg} kind="year" locale={locale} labels={labels} /> : null,
        ],
      };
    });
  } else {
    const item = priceItemBySlug(mode.item)!;
    const all = data.rows.filter((r) => r.item === mode.item);
    const national = all.find((r) => r.city === NATIONAL);
    const cities = all.filter((r) => r.city !== NATIONAL).sort((a, b) => a.avg - b.avg);
    caption = fill(labels.table.cityCaption, { item: itemName(item, locale), date });
    columns = [
      { key: "city", header: labels.table.city },
      { key: "price", header: labels.table.price, numeric: true },
      { key: "range", header: labels.table.range, filter: false },
      { key: "week", header: labels.table.week, numeric: true },
      { key: "year", header: labels.table.year, numeric: true },
    ];
    rows = cities.map((r) => {
      const week = priceChange(r.avg, r.previous);
      const year = priceChange(r.avg, r.yearAgo);
      return {
        id: r.city,
        values: [labels.cityNames[r.city] ?? r.city, r.avg, r.min, signedPct(week), signedPct(year)],
        cells: [
          <Link key="c" href={cityPath(r.city)} className="font-semibold text-ink underline-offset-4 hover:underline">
            {labels.cityNames[r.city] ?? r.city}
          </Link>,
          <Rupees key="p" locale={locale} value={r.avg} labels={labels} className="font-bold text-ink" />,
          r.min !== null && r.max !== null ? (
            <bdi key="r" dir="ltr" className="text-sm text-ink-2 tabular-nums">
              {money(locale, r.min)} – {money(locale, r.max)}
            </bdi>
          ) : (
            <span key="r">-</span>
          ),
          <ChangeLine key="w" change={week} price={r.avg} kind="week" locale={locale} labels={labels} />,
          <ChangeLine key="y" change={year} price={r.avg} kind="year" locale={locale} labels={labels} />,
        ],
      };
    });
    const cheapest = cities[0];
    const dearest = cities[cities.length - 1];
    hero = national ? (
      <section aria-labelledby="national-h" className="mb-6 grid gap-4 rounded-xl border border-line bg-surface p-5 shadow-sm sm:grid-cols-[1.2fr_1fr] sm:p-6">
        <div>
          <h2 id="national-h" className="text-base font-medium text-ink-2">
            {fill(labels.item.national, { unit: unitName(item, locale) })}
          </h2>
          <p className="mt-1 text-4xl font-bold tracking-tight text-ink">
            <Rupees locale={locale} value={national.avg} labels={labels} />
          </p>
          <div className="mt-3 flex flex-col gap-1">
            {national.previous !== null ? <ChangeLine change={priceChange(national.avg, national.previous)} price={national.avg} kind="week" locale={locale} labels={labels} /> : null}
            {national.yearAgo !== null ? <ChangeLine change={priceChange(national.avg, national.yearAgo)} price={national.avg} kind="year" locale={locale} labels={labels} /> : null}
          </div>
        </div>
        {cheapest && dearest && cities.length > 1 ? (
          <dl className="grid content-center gap-3 text-base">
            {[
              [labels.item.cheapest, cheapest],
              [labels.item.dearest, dearest],
            ].map(([label, r]) => (
              <div key={label as string} className="rounded-lg bg-surface-2 p-3">
                <dt className="text-sm text-ink-2">{label as string}</dt>
                <dd className="font-semibold text-ink">
                  {labels.cityNames[(r as WeekRow).city]} · <Rupees locale={locale} value={(r as WeekRow).avg} labels={labels} />
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
      </section>
    ) : null;
  }

  return (
    <div aria-busy={pending}>
      <PriceControls
        locale={locale}
        city={city}
        path={path}
        cities={mode.kind === "city" ? props.cities : undefined}
        weeks={data.weeks}
        week={data.periods.latest}
        labels={labels.controls}
        onWeek={pickWeek}
      />
      {error ? (
        <p role="alert" className="mb-4 rounded-lg border border-warning/40 bg-warning/10 px-4 py-2 text-sm text-warning">
          {labels.loadError}
        </p>
      ) : null}
      <div className={pending ? "opacity-60 transition-opacity" : "transition-opacity"}>
        {hero}
        <div className="mb-6 text-sm leading-relaxed text-ink-2">
          <p>
            <span className="font-medium text-ink">{fill(labels.weekOf, { date })}.</span> {labels.surveyNote}
          </p>
          <p className="mt-1">
            {labels.source}{" "}
            {data.sourceUrl ? (
              <a href={data.sourceUrl} className="font-medium text-brand underline underline-offset-2" rel="noopener">
                {labels.readReport}
              </a>
            ) : null}
            {" · "}
            <Link href="/about/data/pbs" className="font-medium text-brand underline underline-offset-2">
              {labels.aboutSource}
            </Link>
          </p>
        </div>
        <StaticGrid caption={caption} columns={columns} rows={rows} fileName={`${labels.table.file}-${mode.kind === "city" ? mode.city : mode.item}-${data.periods.latest}`} />
      </div>
    </div>
  );
}
