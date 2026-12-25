import type { DatasetFreshness } from "@/server/freshness";

/** Data sources named on /about/data, one page each. Text lives in `common.data.sources.<id>`. */
export interface SourceRef {
  id: string;
  url: string;
  /** The kinds of figure it feeds (rows of the freshness table). */
  datasets: DatasetFreshness["id"][];
  /** Pages that show those figures: a path and its label's message key. */
  usedOn: { href: string; labelKey: string }[];
}

const BONDS = [{ href: "/prize-bonds", labelKey: "bonds.nav.title" }];
const GOLD = { href: "/gold-rate", labelKey: "markets.subnav.gold" };
const METALS = [GOLD, { href: "/silver-rate", labelKey: "markets.subnav.silver" }, { href: "/metals/platinum", labelKey: "markets.subnav.metals" }];
const CURRENCY = [{ href: "/currency", labelKey: "markets.subnav.currency" }];

export const BOND_SOURCES: SourceRef[] = [
  { id: "nss", url: "https://savings.gov.pk/", datasets: ["bonds"], usedOn: BONDS },
  { id: "pkprizebond", url: "https://pkprizebond.com/", datasets: ["bonds"], usedOn: BONDS },
  { id: "prizeinfo", url: "https://prizeinfo.net/", datasets: ["bonds"], usedOn: BONDS },
];

export const PRICE_SOURCES: SourceRef[] = [
  { id: "pbs", url: "https://www.pbs.gov.pk/price-statistics/", datasets: ["prices"], usedOn: [{ href: "/prices", labelKey: "prices.nav.title" }] },
];

export const MARKET_SOURCES: SourceRef[] = [
  { id: "goldapi", url: "https://gold-api.com/", datasets: ["spot"], usedOn: METALS },
  { id: "metalpriceapi", url: "https://metalpriceapi.com/", datasets: ["spot"], usedOn: METALS },
  { id: "freegoldapi", url: "https://freegoldapi.com/", datasets: [], usedOn: [GOLD] },
  { id: "erapi", url: "https://www.exchangerate-api.com", datasets: ["fx"], usedOn: CURRENCY },
  { id: "fawaz", url: "https://github.com/fawazahmed0/exchange-api", datasets: ["fx"], usedOn: CURRENCY },
  { id: "sbp", url: "https://www.sbp.org.pk/", datasets: ["interbank", "openMarket"], usedOn: CURRENCY },
  { id: "fap", url: "https://www.forex.pk/", datasets: ["openMarket"], usedOn: CURRENCY },
  { id: "app", url: "https://www.app.com.pk/", datasets: ["pkReported"], usedOn: [GOLD] },
];

export const ALL_SOURCES: SourceRef[] = [...BOND_SOURCES, ...PRICE_SOURCES, ...MARKET_SOURCES];
export const sourceById = (id: string): SourceRef | undefined => ALL_SOURCES.find((s) => s.id === id);
export const sourcePath = (id: string): string => `/about/data/${id}`;
