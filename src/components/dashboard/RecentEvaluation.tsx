import { Trophy } from "lucide-react";
import { Card, CardBody, CardHeader } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import { evaluationSummary } from "@/data/evaluationResults";
import { formatScore } from "@/utils/format";

export function RecentEvaluation() {
  return (
    <Card>
      <CardHeader
        title="Recent evaluation summary"
        description="Winning image per prompt (blind)"
        icon={<Trophy className="h-4 w-4" />}
      />
      <CardBody className="space-y-3">
        {evaluationSummary.map((row) => (
          <div
            key={row.prompt}
            className="flex items-center justify-between gap-3 rounded-lg border border-gray-100 bg-gray-50 px-4 py-3"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-gray-900">
                {row.prompt}
              </p>
              <p className="mt-0.5 text-xs text-gray-500">{row.votes}</p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <Badge variant="brand" className="rounded-md">
                {row.winner}
              </Badge>
              <span className="text-sm font-semibold text-gray-900">
                {formatScore(row.topScore)}
              </span>
            </div>
          </div>
        ))}
      </CardBody>
    </Card>
  );
}
