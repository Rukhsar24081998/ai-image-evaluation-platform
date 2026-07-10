"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { evaluationMeta } from "@/data/placeholderData";
import { downloadEvaluationReport } from "@/lib/exportEvaluationReport";

type ToastKind = "success" | "error";

export function EvaluationOverview() {
  const [exporting, setExporting] = useState(false);
  const [toast, setToast] = useState<{ kind: ToastKind; message: string } | null>(
    null,
  );

  const showToast = (kind: ToastKind, message: string) => {
    setToast({ kind, message });
    setTimeout(() => setToast(null), 2800);
  };

  const handleExport = () => {
    if (exporting) return;
    setExporting(true);
    try {
      downloadEvaluationReport();
      showToast("success", "Evaluation report downloaded successfully.");
    } catch {
      showToast(
        "error",
        "Failed to generate the evaluation report. Please try again.",
      );
    } finally {
      setExporting(false);
    }
  };

  return (
    <>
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

        <Button
          onClick={handleExport}
          className="shrink-0"
          disabled={exporting}
          aria-label="Export Evaluation Report"
        >
          <Download className="h-4 w-4" />
          {exporting ? "Generating…" : "Export Report"}
        </Button>
      </div>

      {toast ? (
        <div
          role="status"
          className={`fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-lg px-4 py-2.5 text-sm font-medium text-white shadow-lg ${
            toast.kind === "success" ? "bg-emerald-700" : "bg-red-700"
          }`}
        >
          {toast.message}
        </div>
      ) : null}
    </>
  );
}
