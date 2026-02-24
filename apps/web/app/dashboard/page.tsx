import { ReadinessScore } from "@/components/dashboard/readiness-score";
import type { ReadinessDatum } from "@/lib/types";

const readinessData: ReadinessDatum[] = [
  { subspecialty: "Trauma", score: 82, reviewedToday: 24 },
  { subspecialty: "Spine", score: 68, reviewedToday: 16 },
  { subspecialty: "Hand", score: 74, reviewedToday: 19 },
  { subspecialty: "Pediatrics", score: 55, reviewedToday: 10 },
];

export default function DashboardPage() {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold sm:text-xl">Performance Dashboard</h2>
        <p className="text-sm text-muted-foreground">Track readiness by orthopedic sub-specialty for targeted remediation.</p>
      </div>
      <ReadinessScore data={readinessData} />
    </section>
  );
}
