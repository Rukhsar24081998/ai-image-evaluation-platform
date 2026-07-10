import { Card, CardBody, CardHeader } from "@/components/common/Card";
import { LeaderboardTable } from "@/components/leaderboard/LeaderboardTable";
import { getModel } from "@/data/models";
import { rankedModelScores } from "@/data/evaluationResults";

export default function LeaderboardPage() {
  return (
    <div className="space-y-6">
      <LeaderboardTable />

      {/* Full model names reference */}
      <Card>
        <CardHeader
          title="Models evaluated"
          description="Full identities — shown on internal views only, never to participants."
        />
        <CardBody>
          <ul className="grid gap-3 sm:grid-cols-3">
            {rankedModelScores.map((score) => {
              const model = getModel(score.modelId)!;
              return (
                <li
                  key={model.id}
                  className="flex items-center gap-2.5 rounded-lg border border-gray-100 bg-gray-50 px-4 py-3"
                >
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: model.color }}
                  />
                  <span className="text-sm font-medium text-gray-800">
                    {model.fullName}
                  </span>
                </li>
              );
            })}
          </ul>
        </CardBody>
      </Card>

      <div className="rounded-xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-800">
        <span className="font-semibold">At scale: </span>
        each new evaluation run (new category, rater batch or model version) would
        append to this table automatically, turning it into a living record rather
        than a one-time snapshot.
      </div>
    </div>
  );
}
