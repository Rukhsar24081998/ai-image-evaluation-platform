import { Trophy, Medal, Award, type LucideIcon } from "lucide-react";
import { formatRank } from "@/utils/format";

interface RankStyle {
  icon: LucideIcon;
  iconClass: string;
  badgeClass: string;
}

const RANK_STYLES: RankStyle[] = [
  { icon: Trophy, iconClass: "text-amber-500", badgeClass: "bg-amber-50 text-amber-700" },
  { icon: Medal, iconClass: "text-gray-400", badgeClass: "bg-gray-100 text-gray-600" },
  { icon: Award, iconClass: "text-orange-400", badgeClass: "bg-orange-50 text-orange-700" },
];

/** Returns the visual style for a given rank index (0-based). */
export const getRankStyle = (index: number): RankStyle =>
  RANK_STYLES[index] ?? RANK_STYLES[RANK_STYLES.length - 1];

/** Renders the rank icon + zero-padded position, e.g. 🏆 01. */
export function RankBadge({ index }: { index: number }) {
  const style = getRankStyle(index);
  const Icon = style.icon;
  return (
    <div className="flex items-center gap-2">
      <Icon className={`h-4.5 w-4.5 ${style.iconClass}`} />
      <span className="font-semibold text-gray-900">{formatRank(index + 1)}</span>
    </div>
  );
}
