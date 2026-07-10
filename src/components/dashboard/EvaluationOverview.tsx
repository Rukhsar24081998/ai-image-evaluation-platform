"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { evaluationMeta } from "@/data/placeholderData";

export function EvaluationOverview() {
  const [exported, setExported] = useState(false);

  const handleExport = () => {
    setExported(true);
    setTimeout(() => setExported(false), 2200);
  };

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm lg:flex-row lg:items-start lg:justify-between">
      <div className="space-y-3">
        <Badge variant="brand">Evaluation Overview</Badge>
        <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
          {evaluationMeta.platformTitle}
        </h1>
        <dl className="grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
          <div className="flex gap-2">
            <dt className="text-gray-500">Evaluation:</dt>
            <dd className="font-medium text-gray-900">
              {evaluationMeta.evaluation}
            </dd>
          </div>
          <div className="flex gap-2">
            <dt className="text-gray-500">Category:</dt>
            <dd className="font-medium text-gray-900">
              {evaluationMeta.category}
            </dd>
          </div>
          <div className="flex gap-2 sm:col-span-2">
            <dt className="text-gray-500">Use Case:</dt>
            <dd className="font-medium text-gray-900">
              {evaluationMeta.useCase}
            </dd>
          </div>
        </dl>
      </div>

      <Button onClick={handleExport} className="shrink-0">
        <Download className="h-4 w-4" />
        {exported ? "Report exported" : "Export Report"}
      </Button>
    </div>
  );
}
