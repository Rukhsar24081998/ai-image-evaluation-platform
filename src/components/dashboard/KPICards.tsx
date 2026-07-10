import type { ReactNode } from "react";
import { Users, Boxes, ListChecks, CircleCheckBig } from "lucide-react";
import { dashboardSummary } from "@/data/evaluationResults";

type Accent = "brand" | "emerald" | "violet" | "amber";

interface Kpi {
  label: string;
  value: string | number;
  hint: string;
  icon: ReactNode;
  accent: Accent;
}

const accentClasses: Record<Accent, string> = {
  brand: "bg-brand-50 text-brand-600",
  emerald: "bg-emerald-50 text-emerald-600",
  violet: "bg-violet-50 text-violet-600",
  amber: "bg-amber-50 text-amber-600",
};

export function KPICards() {
  const kpis: Kpi[] = [
    {
      label: "Participants",
      value: dashboardSummary.participants,
      hint: "18+, consented raters",
      icon: <Users className="h-4.5 w-4.5" />,
      accent: "brand",
    },
    {
      label: "Models",
      value: dashboardSummary.models,
      hint: "Evaluated blind",
      icon: <Boxes className="h-4.5 w-4.5" />,
      accent: "violet",
    },
    {
      label: "Prompts",
      value: dashboardSummary.prompts,
      hint: "Public health scenarios",
      icon: <ListChecks className="h-4.5 w-4.5" />,
      accent: "amber",
    },
    {
      label: "Ratings Collected",
      value: dashboardSummary.ratingsCollected,
      hint: "12 × 4 × 3 × 5 metrics",
      icon: <CircleCheckBig className="h-4.5 w-4.5" />,
      accent: "emerald",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {kpis.map((kpi) => (
        <div
          key={kpi.label}
          className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-500">{kpi.label}</p>
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-lg ${accentClasses[kpi.accent]}`}
            >
              {kpi.icon}
            </div>
          </div>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-gray-900">
            {kpi.value}
          </p>
          <p className="mt-1 text-xs text-gray-500">{kpi.hint}</p>
        </div>
      ))}
    </div>
  );
}
