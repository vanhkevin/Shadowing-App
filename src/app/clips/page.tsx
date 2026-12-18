import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { ClipsFeed } from "@/components/clips/ClipsFeed";
import { getClipFeed } from "@/lib/clips";

export const metadata: Metadata = { title: "Clips · Shadowing English" };

async function Feed() {
  // A new mix on every visit.
  await connection();
  const items = await getClipFeed();
  return <ClipsFeed items={items} mode="videos" />;
}

export default function ClipsPage() {
  return (
    <Suspense fallback={<div className="fixed inset-0 z-[60] grid place-items-center bg-black text-sm text-white/70">Loading clips…</div>}>
      <Feed />
    </Suspense>
  );
}
