import {
  LayoutDashboard,
  ClipboardCheck,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { metrics } from "@/data/prompts";
import type { MetricKey } from "@/types";

/** App-wide metadata. */
export const APP_NAME = "AI Image Evaluation Platform";
export const APP_SHORT_NAME = "Eval Platform";
export const APP_DESCRIPTION =
  "Internal platform for blind human evaluation of AI-generated images for public health awareness campaigns in rural India.";

/** Primary navigation, shared by the sidebar and the mobile header. */
export interface NavItem {
  href: string;
  label: string;
  shortLabel: string;
  icon: LucideIcon;
}

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Dashboard", shortLabel: "Dashboard", icon: LayoutDashboard },
  {
    href: "/evaluate",
    label: "Participant Evaluation",
    shortLabel: "Evaluate",
    icon: ClipboardCheck,
  },
  { href: "/leaderboard", label: "Leaderboard", shortLabel: "Leaderboard", icon: Trophy },
];

/** Human-readable labels for each star value (1–5). */
export const RATING_LABELS = ["Poor", "Fair", "Good", "Very good", "Excellent"];

/** Leaderboard evaluation categories. Only "Health Campaigns" is active. */
export const LEADERBOARD_CATEGORIES = [
  "Health Campaigns",
  "E-commerce",
  "Education",
  "Civic / Government",
  "Festivals & Culture",
];

export const ACTIVE_LEADERBOARD_CATEGORY = "Health Campaigns";

/** Compact column headers for the leaderboard metric columns. */
const SHORT_METRIC_LABELS: Partial<Record<MetricKey, string>> = {
  clarityOfMessage: "Clarity",
  suitability: "Suitability",
};

export const LEADERBOARD_METRIC_COLUMNS: { key: MetricKey; label: string }[] =
  metrics.map((m) => ({
    key: m.key,
    label: SHORT_METRIC_LABELS[m.key] ?? m.label,
  }));
