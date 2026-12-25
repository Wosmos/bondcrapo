import { getTranslations } from "next-intl/server";
import { CalendarDotsIcon, CartIcon, CoinsIcon, GasPumpIcon, MagnifyingGlassIcon, MoneyIcon, type IconComponent } from "@/components/ui/icons";
import { Link } from "@/i18n/navigation";

const TILES: { id: string; href: string; icon: IconComponent }[] = [
  { id: "check", href: "/prize-bonds/check", icon: MagnifyingGlassIcon },
  { id: "gold", href: "/gold-rate", icon: CoinsIcon },
  { id: "dollar", href: "/currency/usd-to-pkr", icon: MoneyIcon },
  { id: "prices", href: "/prices", icon: CartIcon },
  { id: "fuel", href: "/prices/petrol", icon: GasPumpIcon },
  { id: "schedule", href: "/prize-bonds/schedule", icon: CalendarDotsIcon },
];

/** Big icon-and-word tiles for the most common tasks, high on the home page so nobody has to hunt. */
export async function HomeTiles({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "common.home.tiles" });
  return (
    <section aria-labelledby="tiles-title" className="mx-auto mb-16 max-w-6xl px-4 sm:px-6">
      <h2 id="tiles-title" className="mb-4 text-2xl font-semibold tracking-tight text-ink">
        {t("title")}
      </h2>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {TILES.map(({ id, href, icon: Icon }) => (
          <li key={id}>
            <Link
              href={href}
              className="flex h-full min-h-28 flex-col items-start justify-between gap-3 rounded-xl border border-line bg-surface p-4 shadow-sm hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <span aria-hidden="true" className="flex size-11 items-center justify-center rounded-full bg-brand/12 text-brand">
                <Icon className="size-6" />
              </span>
              <span className="text-base leading-snug font-semibold text-ink">{t(id)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
