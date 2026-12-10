import { recordServerError } from "@/lib/error-log";
import { summarizeLessons } from "@/lib/summarize";

// Each run summarises at most this many new lessons: 20 Workers AI calls fit in the time limit.
const LESSONS_PER_RUN = 20;

export const maxDuration = 300;

// Writes summaries for lessons that have none, on Workers AI only (never Claude credits). vercel.json runs it twice a
// day, at 02:00 and 04:00 UTC: after the free allowance resets at 00:00 UTC, and two hours apart because Hobby crons
// may start any time in their hour, so the runs never pick the same lessons. 40 lessons use about a third of the
// allowance, which leaves the rest for learners. Does nothing, and costs nothing, when every lesson has a summary.
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ error: "unauthorized" }, { status: 401 });
  }
  try {
    const result = await summarizeLessons({ limit: LESSONS_PER_RUN, isWorkersOnly: true });
    if (result.fatalError || result.failed > 0) {
      await recordServerError({
        error: new Error(`Summaries: ${result.failed} failed${result.fatalError ? `, stopped: ${result.fatalError}` : ""}`),
        path: "/api/cron/summaries",
        method: "GET",
        routeType: "route",
        routePath: "/api/cron/summaries",
      });
    }
    return Response.json(result);
  } catch (err) {
    await recordServerError({ error: err, path: "/api/cron/summaries", method: "GET", routeType: "route", routePath: "/api/cron/summaries" });
    return Response.json({ error: err instanceof Error ? err.message : "failed" }, { status: 500 });
  }
}
