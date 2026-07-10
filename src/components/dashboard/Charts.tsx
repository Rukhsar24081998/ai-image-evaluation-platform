import { BarChart3 } from "lucide-react";
import { Card, CardBody, CardHeader } from "@/components/common/Card";
import { ModelComparisonChart } from "./ModelComparisonChart";
import { PromptComparisonChart } from "./PromptComparisonChart";

export function Charts() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader
          title="Overall model comparison"
          description="Average score across all prompts (1–5 scale)"
          icon={<BarChart3 className="h-4 w-4" />}
        />
        <CardBody>
          <ModelComparisonChart />
        </CardBody>
      </Card>

      <Card>
        <CardHeader
          title="Prompt-wise comparison"
          description="Average score per model, broken down by prompt"
          icon={<BarChart3 className="h-4 w-4" />}
        />
        <CardBody>
          <PromptComparisonChart />
        </CardBody>
      </Card>
    </div>
  );
}
