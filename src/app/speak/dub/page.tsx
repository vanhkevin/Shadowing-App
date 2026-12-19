import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { PageHeader, PageMain } from "@/components/Page";
import { SpeakTabs } from "@/components/speak/SpeakTabs";
import { DUB_SCENES, getSceneSeconds } from "@/data/dub-scenes";
import { getThumbnailUrl } from "@/lib/media";

export const metadata: Metadata = { title: "Dub it · Shadowing English" };

const LEVELS = [
  { level: "A2", label: "Slow and clear" },
  { level: "B1", label: "Natural speed" },
] as const;

// The Speaking page's second tab: every scene to dub, by level.
export default function DubIndexPage() {
  return (
    <AppShell active="/speak">
      <PageMain width="lg">
        <PageHeader
          title="Speaking"
          isTab
          info={
            <p>
              Pick a short scene, watch it, practise its lines, then turn the sound off and speak for the actors in time with the subtitles. You hear
              your own voice on the scene at the end.
            </p>
          }
        />
        <SpeakTabs current="dub" />
        <p className="mt-4 text-sm text-muted">Turn the sound off and speak for the actors, in time with the subtitles.</p>
        {LEVELS.map(({ level, label }) => (
          <section key={level} aria-labelledby={`dub-${level}`} className="mt-6">
            <h2 id={`dub-${level}`} className="text-lg font-extrabold text-ink">
              {level} · {label}
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3">
              {DUB_SCENES.filter((scene) => scene.level === level).map((scene) => (
                <li key={scene.slug}>
                  <Link href={`/speak/dub/${scene.slug}`} className="card pressable block h-full overflow-hidden">
                    <span className="relative block aspect-video bg-line">
                      <Image src={getThumbnailUrl(scene.videoId)} alt="" fill sizes="(min-width: 768px) 260px, 50vw" className="object-cover" />
                    </span>
                    <span className="block p-3">
                      <span className="block font-extrabold leading-snug text-ink">{scene.title}</span>
                      <span className="block text-sm text-muted">
                        {getSceneSeconds(scene)}s · {scene.lines.length} lines
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </PageMain>
    </AppShell>
  );
}
