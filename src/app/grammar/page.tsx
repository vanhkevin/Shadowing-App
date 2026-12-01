import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { PageHeader, PageMain } from "@/components/Page";
import { Icon } from "@/components/Icon";
import { GRAMMAR_COURSE_ID, GRAMMAR_UNITS, getStoryPicture } from "@/data/grammar";
import { getCourseProgress } from "@/lib/user-data";

export const metadata: Metadata = { title: "Grammar · Shadowing English" };

export default function GrammarPage() {
  return (
    <AppShell active="/grammar">
      <PageMain width="lg">
        <PageHeader
          title="Grammar"
          info={<p>The grammar of level A2, as a break from long videos. Each unit tells a picture story that uses one pattern again and again. You understand the story first, then notice the pattern, hear it in real videos and say it yourself. About 15 minutes a unit. The words are in Vocabulary.</p>}
        />
        <Suspense fallback={<UnitList passed={new Set()} />}>
          <UnitListWithProgress />
        </Suspense>
      </PageMain>
    </AppShell>
  );
}

async function UnitListWithProgress() {
  const progress = await getCourseProgress(GRAMMAR_COURSE_ID).catch(() => null);
  const passed = new Set(GRAMMAR_UNITS.filter((unit) => progress?.[unit.id]?.includes("check")).map((unit) => unit.id));
  return <UnitList passed={passed} />;
}

function UnitList({ passed }: { passed: ReadonlySet<number> }) {
  return (
    <ol className="stagger mt-6 space-y-3">
      {GRAMMAR_UNITS.map((unit) => {
        const isDone = passed.has(unit.id);
        return (
          <li key={unit.id}>
            <Link
              href={`/grammar/${unit.slug}`}
              className="flex items-center gap-4 card p-4 transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <span className="relative shrink-0">
                <Image src={getStoryPicture(unit, 0)} alt="" width={128} height={128} className="size-16 rounded-2xl border border-line" />
                <span
                  className={`absolute -left-1.5 -top-1.5 grid size-6 place-items-center rounded-full text-xs font-extrabold ${isDone ? "bg-accent text-white" : "bg-brand text-on-brand"}`}
                >
                  {isDone ? "✓" : unit.id}
                </span>
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-bold text-ink">{unit.title}</p>
                <p className="truncate text-sm text-muted">
                  {unit.topic} · {unit.canDo}
                </p>
              </div>
              <Icon name="chevronRight" className="size-5 shrink-0 text-muted" />
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
