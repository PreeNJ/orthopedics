import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Ortho SRS",
  description: "AI-powered spaced repetition for OITE and ABOS prep",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main className="mx-auto min-h-screen w-full max-w-5xl px-4 pb-10 pt-4 sm:px-6">
          <header className="mb-5 flex items-center justify-between rounded-xl border bg-card p-3">
            <h1 className="text-base font-semibold sm:text-lg">Ortho SRS</h1>
            <nav className="flex items-center gap-3 text-sm text-muted-foreground">
              <Link href="/study">Study</Link>
              <Link href="/dashboard">Dashboard</Link>
            </nav>
          </header>
          {children}
        </main>
      </body>
    </html>
  );
}
