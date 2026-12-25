"use client";

import { useState, useTransition } from "react";
import { CalendarDotsIcon } from "@/components/ui/icons";
import { SelectField, type SelectOption } from "@/components/ui/SelectField";
import { Calendar } from "@/components/shadcn/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/shadcn/popover";
import { formatDate } from "@/i18n/format";
import { useRouter } from "@/i18n/navigation";
import { PriceChart, type ChartLabels } from "@/features/markets/components/PriceChart";

const fromIso = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y!, m! - 1, d!);
};
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export interface CityGroup {
  label: string;
  options: SelectOption[];
}

/** "Week ending ..." button with a calendar in which only weeks PBS published can be chosen. */
function WeekPicker({ locale, weeks, week, label, onPick }: { locale: string; weeks: string[]; week: string; label: string; onPick: (week: string) => void }) {
  const [open, setOpen] = useState(false);
  const available = new Set(weeks);
  const first = weeks[weeks.length - 1];
  const last = weeks[0];
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="inline-flex h-11 w-full items-center gap-2 rounded-md border border-input bg-surface px-3 text-start text-base text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          <CalendarDotsIcon aria-hidden="true" className="size-5 text-ink-2" />
          <span className="tabular-nums">{label.replace("{date}", formatDate(locale, week, "long"))}</span>
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto border-line bg-surface p-0 shadow-card">
        <Calendar
          mode="single"
          dir={locale === "ur" ? "rtl" : "ltr"}
          captionLayout="dropdown"
          startMonth={first ? fromIso(first) : undefined}
          endMonth={last ? fromIso(last) : undefined}
          defaultMonth={fromIso(week)}
          selected={fromIso(week)}
          disabled={(d) => !available.has(iso(d))}
          onSelect={(d) => {
            if (!d) return;
            setOpen(false);
            onPick(iso(d));
          }}
          formatters={{
            formatMonthDropdown: (d) => d.toLocaleString(locale, { month: "short", numberingSystem: "latn" }),
            formatWeekdayName: (d) => d.toLocaleString(locale, { weekday: locale === "ur" ? "short" : "narrow" }),
          }}
        />
      </PopoverContent>
    </Popover>
  );
}

export interface PriceControlsLabels {
  city: string;
  week: string;
  /** "Week ending {date}" */
  weekValue: string;
  latest: string;
}

/**
 * City dropdown and week picker above the price table. A city is its own pre-built page, so the
 * dropdown navigates; a week is swapped in by the table itself (`onWeek`), so the page stays static.
 */
export function PriceControls(props: {
  locale: string;
  city: string;
  /** Path of the current page, e.g. "/prices/lahore" or "/prices/sugar". */
  path: string;
  /** Omit on pages that are not per city (an item page). */
  cities?: CityGroup[];
  weeks: string[];
  week: string;
  labels: PriceControlsLabels;
  onWeek: (week: string) => void;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const latest = props.weeks[0];
  const goCity = (c: string) => startTransition(() => router.push(c === "pakistan" ? "/prices" : `/prices/${c}`));

  return (
    <div aria-busy={pending} className={`mb-6 grid gap-4 rounded-xl border border-line bg-surface p-4 shadow-sm ${props.cities ? "sm:grid-cols-2" : ""}`}>
      {props.cities ? (
        <div>
          <label htmlFor="price-city" className="mb-1.5 block text-sm font-medium text-ink">
            {props.labels.city}
          </label>
          <SelectField id="price-city" options={props.cities} value={props.city} onValueChange={goCity} />
        </div>
      ) : null}
      <div>
        <span className="mb-1.5 block text-sm font-medium text-ink">
          {props.labels.week}
          {props.week === latest ? <span className="ms-2 text-xs font-normal text-ink-2">({props.labels.latest})</span> : null}
        </span>
        <WeekPicker locale={props.locale} weeks={props.weeks} week={props.week} label={props.labels.weekValue} onPick={props.onWeek} />
      </div>
    </div>
  );
}

/** The item chart with its own city dropdown; switching city remounts the chart, which then fetches that city's series. */
export function ItemChart(props: {
  locale: string;
  item: string;
  subject: string;
  cities: CityGroup[];
  cityLabel: string;
  initialPoints: { date: string; value: number }[];
  labels: ChartLabels;
}) {
  const [city, setCity] = useState("pakistan");
  return (
    <div>
      <div className="mb-3 max-w-xs">
        <label htmlFor="chart-city" className="mb-1.5 block text-sm font-medium text-ink">
          {props.cityLabel}
        </label>
        <SelectField id="chart-city" options={props.cities} value={city} onValueChange={setCity} />
      </div>
      <PriceChart
        key={city}
        locale={props.locale}
        subject={props.subject}
        currency="PKR"
        decimals={0}
        tone="platinum"
        ranges={["6m", "1y", "max"]}
        initialRange="max"
        initialPoints={city === "pakistan" ? props.initialPoints : []}
        source={{ kind: "price", item: props.item, city }}
        labels={props.labels}
      />
    </div>
  );
}
