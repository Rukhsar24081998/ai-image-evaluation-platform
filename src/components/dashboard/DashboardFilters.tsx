"use client";

import { useState } from "react";
import { Filter } from "lucide-react";
import { Card, CardBody, CardHeader } from "@/components/common/Card";
import { Select } from "@/components/common/Select";
import {
  metricFilterOptions,
  modelFilterOptions,
  promptFilterOptions,
} from "@/data/placeholderData";

export function DashboardFilters() {
  const [promptFilter, setPromptFilter] = useState("all");
  const [modelFilter, setModelFilter] = useState("all");
  const [metricFilter, setMetricFilter] = useState("averageScore");

  return (
    <Card>
      <CardHeader
        title="Filters"
        description="Refine the results by prompt, model or metric."
        icon={<Filter className="h-4 w-4" />}
      />
      <CardBody>
        <div className="grid gap-4 sm:grid-cols-3">
          <Select
            id="filter-prompt"
            label="Prompt"
            value={promptFilter}
            onChange={setPromptFilter}
            options={promptFilterOptions}
          />
          <Select
            id="filter-model"
            label="Model"
            value={modelFilter}
            onChange={setModelFilter}
            options={modelFilterOptions}
          />
          <Select
            id="filter-metric"
            label="Metric"
            value={metricFilter}
            onChange={setMetricFilter}
            options={metricFilterOptions}
          />
        </div>
      </CardBody>
    </Card>
  );
}
