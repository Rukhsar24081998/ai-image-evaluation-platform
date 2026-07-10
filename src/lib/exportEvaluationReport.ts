import { jsPDF } from "jspdf";
import { evaluationMeta } from "@/data/placeholderData";
import {
  dashboardSummary,
  evaluationSummary,
  promptComparisonData,
  rankedModelScores,
} from "@/data/evaluationResults";
import { getModel } from "@/data/models";
import { metrics } from "@/data/prompts";
import type { MetricKey } from "@/types";

const REPORT_FILENAME = "AI_Image_Evaluation_Report.pdf";

const METRIC_KEYS: MetricKey[] = [
  "overallQuality",
  "promptAdherence",
  "authenticity",
  "clarityOfMessage",
  "suitability",
];

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function buildKeyFindings(): string[] {
  const winner = rankedModelScores[0];
  const winnerModel = getModel(winner.modelId);
  const runnerUp = rankedModelScores[1];
  const runnerUpModel = getModel(runnerUp.modelId);
  const findings: string[] = [];

  findings.push(
    `${winnerModel?.name ?? winner.modelId} ranked first with an overall average score of ${winner.averageScore.toFixed(2)} and ${winner.promptWins} of ${dashboardSummary.prompts} prompt wins.`,
  );

  findings.push(
    `${runnerUpModel?.name ?? runnerUp.modelId} placed second (${runnerUp.averageScore.toFixed(2)}), ahead of ${getModel(rankedModelScores[2].modelId)?.name ?? rankedModelScores[2].modelId} (${rankedModelScores[2].averageScore.toFixed(2)}).`,
  );

  for (const row of evaluationSummary) {
    findings.push(
      `${row.prompt}: ${row.winner} (${row.votes}; top score ${row.topScore.toFixed(2)}).`,
    );
  }

  findings.push(
    `Across ${dashboardSummary.participants} participants, ${dashboardSummary.ratingsCollected} metric ratings were collected over ${dashboardSummary.prompts} prompts and ${dashboardSummary.models} models.`,
  );

  return findings;
}

/**
 * Builds and downloads the evaluation report PDF from live dashboard data.
 */
export function downloadEvaluationReport(): void {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 48;
  const contentWidth = pageWidth - marginX * 2;
  let y = 52;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - 56) {
      doc.addPage();
      y = 52;
    }
  };

  const sectionTitle = (title: string) => {
    ensureSpace(36);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.setTextColor(17, 24, 39);
    doc.text(title, marginX, y);
    y += 8;
    doc.setDrawColor(37, 99, 235);
    doc.setLineWidth(1.5);
    doc.line(marginX, y, marginX + 56, y);
    y += 18;
  };

  // --- Header ---
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.setTextColor(17, 24, 39);
  doc.text("AI Image Evaluation Report", marginX, y);
  y += 22;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(75, 85, 99);
  doc.text(`Evaluation: ${evaluationMeta.evaluation}`, marginX, y);
  y += 14;
  doc.text(`Category: ${evaluationMeta.category}`, marginX, y);
  y += 14;
  doc.text(`Use Case: ${evaluationMeta.useCase}`, marginX, y);
  y += 14;
  doc.text(`Date Generated: ${formatDate(new Date())}`, marginX, y);
  y += 22;

  // --- Summary KPIs ---
  sectionTitle("Study Summary");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(31, 41, 55);
  const summaryLines = [
    `Participants: ${dashboardSummary.participants}`,
    `Models Evaluated: ${dashboardSummary.models}`,
    `Prompts: ${dashboardSummary.prompts}`,
    `Ratings Collected: ${dashboardSummary.ratingsCollected}`,
  ];
  for (const line of summaryLines) {
    doc.text(line, marginX, y);
    y += 14;
  }
  y += 8;

  // --- Overall rankings ---
  sectionTitle("1. Overall Model Rankings");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(107, 114, 128);
  doc.text("Rank", marginX, y);
  doc.text("Model", marginX + 40, y);
  doc.text("Avg Score", marginX + 280, y);
  doc.text("Prompt Wins", marginX + 360, y);
  y += 6;
  doc.setDrawColor(229, 231, 235);
  doc.setLineWidth(0.5);
  doc.line(marginX, y, marginX + contentWidth, y);
  y += 14;

  rankedModelScores.forEach((score, index) => {
    ensureSpace(16);
    const model = getModel(score.modelId);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(17, 24, 39);
    doc.text(String(index + 1), marginX, y);
    doc.text(model?.name ?? score.modelId, marginX + 40, y);
    doc.text(score.averageScore.toFixed(2), marginX + 280, y);
    doc.text(String(score.promptWins), marginX + 360, y);
    y += 16;
  });
  y += 10;

  // --- Prompt-wise results ---
  sectionTitle("2. Prompt-wise Results");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(107, 114, 128);
  const promptCols = [
    { label: "Prompt", x: marginX },
    { label: "GPT Image 1", x: marginX + 160 },
    { label: "Gemini 2.5", x: marginX + 250 },
    { label: "Gemini 3.1", x: marginX + 340 },
    { label: "Winner", x: marginX + 420 },
  ];
  for (const col of promptCols) {
    doc.text(col.label, col.x, y);
  }
  y += 6;
  doc.setDrawColor(229, 231, 235);
  doc.line(marginX, y, marginX + contentWidth, y);
  y += 14;

  promptComparisonData.forEach((row, index) => {
    ensureSpace(16);
    const summary = evaluationSummary[index];
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(17, 24, 39);
    doc.text(String(row.prompt), marginX, y);
    doc.text(Number(row["GPT Image 1"]).toFixed(2), marginX + 160, y);
    doc.text(Number(row["Gemini 2.5"]).toFixed(2), marginX + 250, y);
    doc.text(Number(row["Gemini 3.1"]).toFixed(2), marginX + 340, y);
    const winnerLabel = summary?.winner ?? "—";
    const truncated =
      winnerLabel.length > 28 ? `${winnerLabel.slice(0, 27)}…` : winnerLabel;
    doc.text(truncated, marginX + 420, y);
    y += 16;
  });
  y += 10;

  // --- Metric breakdown ---
  sectionTitle("3. Metric Breakdown");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(107, 114, 128);
  doc.text("Metric", marginX, y);
  rankedModelScores.forEach((score, index) => {
    const model = getModel(score.modelId);
    const short =
      model?.name.replace(" Flash Image", "").replace(" Image", "") ??
      score.modelId;
    doc.text(short, marginX + 180 + index * 100, y);
  });
  y += 6;
  doc.setDrawColor(229, 231, 235);
  doc.line(marginX, y, marginX + contentWidth, y);
  y += 14;

  for (const key of METRIC_KEYS) {
    ensureSpace(16);
    const metric = metrics.find((m) => m.key === key);
    const label =
      key === "clarityOfMessage"
        ? "Clarity"
        : key === "suitability"
          ? "Suitability"
          : (metric?.label ?? key);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(17, 24, 39);
    doc.text(label, marginX, y);
    rankedModelScores.forEach((score, index) => {
      doc.text(score[key].toFixed(2), marginX + 180 + index * 100, y);
    });
    y += 16;
  }
  y += 10;

  // --- Key findings ---
  sectionTitle("4. Key Findings");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(31, 41, 55);
  for (const finding of buildKeyFindings()) {
    const lines = doc.splitTextToSize(`•  ${finding}`, contentWidth);
    ensureSpace(lines.length * 13 + 6);
    doc.text(lines, marginX, y);
    y += lines.length * 13 + 6;
  }

  // --- Footer on every page ---
  const pageCount = doc.getNumberOfPages();
  for (let page = 1; page <= pageCount; page += 1) {
    doc.setPage(page);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(156, 163, 175);
    doc.text(
      "Generated by AI Image Evaluation Platform",
      pageWidth / 2,
      pageHeight - 28,
      { align: "center" },
    );
    doc.text(`Page ${page} of ${pageCount}`, pageWidth - marginX, pageHeight - 28, {
      align: "right",
    });
  }

  doc.save(REPORT_FILENAME);
}
