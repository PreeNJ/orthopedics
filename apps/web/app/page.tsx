import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <section className="grid gap-4">
      <div className="rounded-xl border bg-card p-5">
        <h2 className="text-xl font-semibold">Orthopedic Boards Prep</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Mobile-first study sessions powered by FSRS and context-grounded orthopedic guidelines.
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Link href="/study" className="flex items-center justify-between rounded-xl border p-4 hover:bg-muted">
          <span className="font-medium">Study Mode</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link href="/dashboard" className="flex items-center justify-between rounded-xl border p-4 hover:bg-muted">
          <span className="font-medium">Readiness Dashboard</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
