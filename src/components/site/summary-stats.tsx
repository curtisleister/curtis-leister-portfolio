import { RiCalendar2Line, RiExchangeDollarLine, RiLineChartLine, RiMoneyDollarCircleLine } from "@remixicon/react";
import { StatCards, type Stat } from "@/components/application/dashboard/stat-cards";
import type { StatIcon, stats as statsData } from "@/data/content";

const ICONS: Record<StatIcon, Stat["icon"]> = {
  calendar: RiCalendar2Line,
  revenue: RiMoneyDollarCircleLine,
  transactions: RiExchangeDollarLine,
  growth: RiLineChartLine,
};

/** Summary numbers as BoardUI stat cards; each chip carries a short label. */
export function SummaryStats({ stats }: { stats: typeof statsData }) {
  return (
    <StatCards
      stats={stats.map((s) => ({
        icon: ICONS[s.icon],
        label: s.label,
        value: s.value,
        delta: s.tag,
        deltaColor: "neutral",
      }))}
    />
  );
}
