import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { ReadinessDatum } from "@/lib/types";

export function ReadinessScore({ data }: { data: ReadinessDatum[] }) {
  const average = data.reduce((acc, item) => acc + item.score, 0) / Math.max(1, data.length);

  return (
    <Card>
      <CardHeader className="space-y-1 border-b pb-3">
        <h3 className="text-base font-semibold">Readiness Score</h3>
        <p className="text-sm text-muted-foreground">Sub-specialty mastery derived from recent FSRS outcomes.</p>
        <p className="text-xl font-bold">{Math.round(average)}%</p>
      </CardHeader>
      <CardContent className="space-y-4 pt-4">
        {data.map((item) => (
          <div key={item.subspecialty} className="space-y-1">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">{item.subspecialty}</span>
              <span className="text-muted-foreground">
                {item.score}% · {item.reviewedToday} reviewed
              </span>
            </div>
            <div className="h-2 rounded-full bg-muted">
              <div className="h-2 rounded-full bg-primary" style={{ width: `${item.score}%` }} />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
