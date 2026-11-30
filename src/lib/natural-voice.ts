// Reads a corrected answer out in a natural voice, on Workers AI's free allowance (about 2.7 neurons a character).
// Only text the app itself produced is read: its link carries a signature, the same one a conversation's lines carry.
import { createHmac, timingSafeEqual } from "node:crypto";

const MODEL = "@cf/deepgram/aura-2-en";
const SPEAKER = "luna";
const MAX_CHARS = 500;

export const signText = (text: string) => createHmac("sha256", `natural-voice:${process.env.CLOUDFLARE_API_TOKEN}`).update(text).digest("hex").slice(0, 32);

export function getSayUrl(text: string): string | null {
  return text.length <= MAX_CHARS ? `/api/speak/say?${new URLSearchParams({ text, sig: signText(text) })}` : null;
}

export function isSignedText(text: string, signature: string): boolean {
  const expected = Buffer.from(signText(text));
  const given = Buffer.from(signature);
  return text.length <= MAX_CHARS && expected.length === given.length && timingSafeEqual(expected, given);
}

export async function sayNaturally(text: string): Promise<ArrayBuffer> {
  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/ai/run/${MODEL}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.CLOUDFLARE_API_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({ text, speaker: SPEAKER, encoding: "mp3" }),
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok || !res.headers.get("content-type")?.startsWith("audio/")) throw new Error(`Workers AI ${MODEL} answered ${res.status}`);
  return res.arrayBuffer();
}
