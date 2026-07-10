"use client";

import { useState } from "react";
import { Trophy } from "lucide-react";
import { Card, CardBody, CardHeader } from "@/components/common/Card";
import { RankBadge, getRankStyle } from "./RankBadge";
import { getModel } from "@/data/models";
import { rankedModelScores } from "@/data/evaluationResults";
import {
  ACTIVE_LEADERBOARD_CATEGORY,
  LEADERBOARD_CATEGORIES,
  LEADERBOARD_METRIC_COLUMNS,
} from "@/lib/constants";
import { formatScore } from "@/utils/format";

export function LeaderboardTable() {
  const [activeCategory, setActiveCategory] = useState(
    ACTIVE_LEADERBOARD_CATEGORY,
  );

  return (
    <Card>
      <CardHeader
        title="India-context model leaderboard"
        description="How models rank across India-specific image evaluations. This run contributes the Health Campaigns category."
        icon={<Trophy className="h-4 w-4" />}
      />
      <CardBody className="space-y-5">
        {/* Category filter */}
        <div className="flex flex-wrap gap-2">
          {LEADERBOARD_CATEGORIES.map((cat) => {
            const active = cat === activeCategory;
            const disabled = cat !== ACTIVE_LEADERBOARD_CATEGORY;
            return (
              <button
                key={cat}
                onClick={() => !disabled && setActiveCategory(cat)}
                disabled={disabled}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-brand-600 text-white"
                    : disabled
                      ? "cursor-not-allowed border border-dashed border-gray-200 text-gray-300"
                      : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                }`}
              >
                {cat}
                {disabled ? (
                  <span className="ml-1.5 text-[10px] uppercase tracking-wide">
                    soon
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        {/* Leaderboard table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-gray-200 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                <th className="whitespace-nowrap px-3 py-3">Rank</th>
                <th className="whitespace-nowrap px-3 py-3">Model</th>
                <th className="whitespace-nowrap px-3 py-3 text-center">
                  Avg Score
                </th>
                {LEADERBOARD_METRIC_COLUMNS.map((col) => (
                  <th
                    key={col.key}
                    className="whitespace-nowrap px-3 py-3 text-center"
                  >
                    {col.label}
                  </th>
                ))}
                <th className="whitespace-nowrap px-3 py-3 text-center">
                  Prompt Wins
                </th>
              </tr>
            </thead>
            <tbody>
              {rankedModelScores.map((score, index) => {
                const model = getModel(score.modelId)!;
                const rankStyle = getRankStyle(index);
                return (
                  <tr
                    key={score.modelId}
                    className="border-b border-gray-100 last:border-0 hover:bg-gray-50/60"
                  >
                    <td className="px-3 py-4">
                      <RankBadge index={index} />
                    </td>
                    <td className="px-3 py-4">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: model.color }}
                        />
                        <div className="leading-tight">
                          <p className="font-medium text-gray-900">
                            {model.name}
                          </p>
                          <p className="text-xs text-gray-500">{model.vendor}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-4 text-center">
                      <span
                        className={`inline-flex min-w-14 justify-center rounded-md px-2.5 py-1 text-sm font-semibold ${rankStyle.badgeClass}`}
                      >
                        {formatScore(score.averageScore)}
                      </span>
                    </td>
                    {LEADERBOARD_METRIC_COLUMNS.map((col) => (
                      <td
                        key={col.key}
                        className="px-3 py-4 text-center tabular-nums text-gray-700"
                      >
                        {formatScore(score[col.key])}
                      </td>
                    ))}
                    <td className="px-3 py-4 text-center">
                      <span className="font-medium text-gray-900">
                        {score.promptWins}
                      </span>
                      <span className="text-gray-400"> / 4</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </CardBody>
    </Card>
  );
}
