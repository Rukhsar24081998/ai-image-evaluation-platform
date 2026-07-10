import { MessageSquareText } from "lucide-react";
import { Card, CardBody, CardHeader } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import { participantComments } from "@/data/evaluationResults";

export function ParticipantComments() {
  return (
    <Card>
      <CardHeader
        title="Recent participant comments"
        description="Qualitative feedback from raters"
        icon={<MessageSquareText className="h-4 w-4" />}
      />
      <CardBody className="space-y-3">
        {participantComments.map((c) => (
          <div
            key={c.id}
            className="rounded-lg border border-gray-100 bg-gray-50 p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-medium text-gray-900">
                {c.participant}
              </p>
              <Badge variant="outline" className="rounded-md px-2 py-0.5">
                Image {c.image}
              </Badge>
            </div>
            <p className="mt-1 text-xs text-gray-400">{c.prompt}</p>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              “{c.comment}”
            </p>
          </div>
        ))}
      </CardBody>
    </Card>
  );
}
