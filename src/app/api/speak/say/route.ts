import type { NextRequest } from "next/server";
import { isSignedText, sayNaturally } from "@/lib/natural-voice";
import { SPEAK_FEEDBACK_PER_MINUTE, SPEAK_SAY_PER_DAY, checkRateLimits, getRateLimitSubject } from "@/lib/rate-limit";
import { isSpeakingCoachConfigured } from "@/lib/speaking-coach";
import { getUserContext } from "@/lib/user-data";

// A corrected answer, or the AI's line in a conversation, as natural speech. The link comes signed from the server.
export async function GET(request: NextRequest) {
  const text = request.nextUrl.searchParams.get("text") ?? "";
  if (!isSpeakingCoachConfigured()) return new Response(null, { status: 503 });
  if (!text || !isSignedText(text, request.nextUrl.searchParams.get("sig") ?? "")) return new Response(null, { status: 403 });

  const ctx = await getUserContext().catch(() => null);
  const subject = await getRateLimitSubject(ctx?.user.id ?? null);
  if (!(await checkRateLimits(`say:${subject}`, [SPEAK_FEEDBACK_PER_MINUTE]))) return new Response(null, { status: 429 });
  if (!(await checkRateLimits("everyone", [SPEAK_SAY_PER_DAY]))) return new Response(null, { status: 429 });

  const audio = await sayNaturally(text).catch(() => null);
  if (!audio) return new Response(null, { status: 502 });
  // Hearing it again doesn't spend the allowance again.
  return new Response(audio, { headers: { "Content-Type": "audio/mpeg", "Cache-Control": "private, max-age=86400" } });
}
