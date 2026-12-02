import type { HistoryCounts } from "@/lib/talk-history";
import { getUserContext } from "@/lib/user-data";

const tally = (rows: Record<string, string>[] | null, key: string) =>
  (rows ?? []).reduce<Record<string, number>>((counts, row) => {
    counts[row[key]] = (counts[row[key]] ?? 0) + 1;
    return counts;
  }, {});

// How many past conversations and quick sessions each topic has, counted as their lists show them.
export async function GET() {
  const ctx = await getUserContext().catch(() => null);
  if (!ctx) return Response.json({ error: "Sign in to keep your history." }, { status: 401 });

  const [talks, quick] = await Promise.all([
    ctx.supabase.from("talks").select("scene").gt("answer_count", 0),
    ctx.supabase.from("quick_sessions").select("topic"),
  ]);
  if (talks.error || quick.error) return Response.json({ error: "Couldn't reach your history." }, { status: 503 });

  const counts: HistoryCounts = { talks: tally(talks.data, "scene"), quick: tally(quick.data, "topic") };
  return Response.json(counts);
}
