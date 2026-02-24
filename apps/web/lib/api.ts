import type { AskOrthoResponse } from "@/lib/types";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";

export async function askOrtho(query: string): Promise<AskOrthoResponse> {
  const response = await fetch(`${API_BASE}/ask-ortho`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, top_k: 5 }),
  });

  if (!response.ok) {
    throw new Error("Failed to generate AI explanation.");
  }

  return response.json() as Promise<AskOrthoResponse>;
}
