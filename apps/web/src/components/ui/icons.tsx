/**
 * Every icon on the website, from Tabler Icons, by the names the rest of the code uses. One module,
 * so the set can be swapped in one place. Icons are decorative unless given a label. They default
 * to 1em (sized by the text around them) with a slightly lighter stroke; `size-*` classes override.
 * No "use client": Tabler renders on the server, so icons in server components ship no script.
 */
import {
  IconArrowRight,
  IconCalendar,
  IconCash,
  IconCheck,
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconChevronUp,
  IconChevronsLeft,
  IconChevronsRight,
  IconCircleFilled,
  IconCoins,
  IconCopy,
  IconDeviceDesktop,
  IconDeviceMobile,
  IconDownload,
  IconFilter,
  IconFilterX,
  IconGasStation,
  IconHome,
  IconInbox,
  IconLoader2,
  IconMaximize,
  IconMinimize,
  IconMoon,
  IconReceipt,
  IconRefresh,
  IconSearch,
  IconSelector,
  IconShieldCheck,
  IconShoppingCart,
  IconSun,
  IconTicket,
  IconTrendingUp,
  IconWallet,
  IconWifiOff,
  IconWorld,
  IconX,
} from "@tabler/icons-react";
import type { ComponentType, ReactElement, SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "stroke" | "ref"> & { size?: number | string; stroke?: number | string; title?: string };
export type IconComponent = (props: IconProps) => ReactElement;

const icon = (Tabler: unknown): IconComponent => {
  // Tabler's declared props do not resolve against this app's React types; the component itself is a plain SVG component.
  const Glyph = Tabler as ComponentType<IconProps>;
  return function AppIcon(props: IconProps) {
    return <Glyph size="1em" stroke={1.75} {...props} />;
  };
};

export const ArrowClockwiseIcon = icon(IconRefresh);
export const DownloadSimpleIcon = icon(IconDownload);
export const DownloadFilledIcon = icon(IconDownload);
export const ArrowRightIcon = icon(IconArrowRight);
export const ChartLineUpIcon = icon(IconTrendingUp);
export const TrayIcon = icon(IconInbox);
export const CalendarDotsIcon = icon(IconCalendar);
export const CartIcon = icon(IconShoppingCart);
export const GasPumpIcon = icon(IconGasStation);
export const MoneyIcon = icon(IconCash);
export const CoinsIcon = icon(IconCoins);
export const CheckIcon = icon(IconCheck);
export const CaretDoubleLeftIcon = icon(IconChevronsLeft);
export const CaretDoubleRightIcon = icon(IconChevronsRight);
export const CaretDownIcon = icon(IconChevronDown);
export const CaretLeftIcon = icon(IconChevronLeft);
export const CaretRightIcon = icon(IconChevronRight);
export const CaretUpDownIcon = icon(IconSelector);
export const CaretUpIcon = icon(IconChevronUp);
export const CircleIcon = icon(IconCircleFilled);
export const CopyIcon = icon(IconCopy);
export const MonitorIcon = icon(IconDeviceDesktop);
export const XIcon = icon(IconX);
export const FunnelXIcon = icon(IconFilterX);
export const FunnelIcon = icon(IconFilter);
export const ArrowsOutIcon = icon(IconMaximize);
export const ArrowsInIcon = icon(IconMinimize);
export const GlobeIcon = icon(IconWorld);
export const HouseIcon = icon(IconHome);
export const DeviceMobileIcon = icon(IconDeviceMobile);
export const ReceiptIcon = icon(IconReceipt);
export const MagnifyingGlassIcon = icon(IconSearch);
export const ShieldCheckIcon = icon(IconShieldCheck);
export const CircleNotchIcon = icon(IconLoader2);
export const TicketIcon = icon(IconTicket);
export const TicketFilledIcon = icon(IconTicket);
export const WalletIcon = icon(IconWallet);
export const MoonIcon = icon(IconMoon);
export const SunIcon = icon(IconSun);
export const WifiSlashIcon = icon(IconWifiOff);
