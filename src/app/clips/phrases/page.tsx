import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { ClipsFeed } from "@/components/clips/ClipsFeed";
import { getPhraseFeed } from "@/lib/clips";

export const metadata: Metadata = { title: "Phrase clips · Shadowing English" };

async function Feed() {
  // A new mix on every visit.
  await connection();
  return <ClipsFeed items={getPhraseFeed()} mode="phrases" />;
}

export default function PhraseClipsPage() {
  return (
    <Suspense fallback={<div className="fixed inset-0 z-[60] grid place-items-center bg-black text-sm text-white/70">Loading phrases…</div>}>
      <Feed />
    </Suspense>
  );
}
