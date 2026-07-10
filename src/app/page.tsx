import { EvaluationOverview } from "@/components/dashboard/EvaluationOverview";
import { KPICards } from "@/components/dashboard/KPICards";
import { DashboardFilters } from "@/components/dashboard/DashboardFilters";
import { Charts } from "@/components/dashboard/Charts";
import { RecentEvaluation } from "@/components/dashboard/RecentEvaluation";
import { ParticipantComments } from "@/components/dashboard/ParticipantComments";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <EvaluationOverview />
      <KPICards />
      <DashboardFilters />
      <Charts />
      <div className="grid gap-6 lg:grid-cols-2">
        <RecentEvaluation />
        <ParticipantComments />
      </div>
    </div>
  );
}
