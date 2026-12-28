import type { Metadata } from "next";
import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ThirtyDayPlan } from "@/components/course/ThirtyDayPlan";
import { DEFAULT_COLLECTION } from "@/data/collections";
import { getSelectedCollection } from "@/lib/collection";
import { getThirtyDayPlan } from "@/lib/course-plan";

export const metadata: Metadata = { title: "30-day plan · Shadowing English" };

export default function ThirtyDayPlanPage() {
  return (
    <AppShell active="/course">
      <main className="w-full max-w-6xl px-4 pb-8 pt-[calc(env(safe-area-inset-top)+0.25rem)] md:pt-8 md:px-10">
        <Breadcrumbs items={[{ label: "Course", href: "/course" }, { label: "30-day plan" }]} />
        <h1 className="mt-1 text-2xl font-extrabold leading-tight tracking-tight text-ink md:text-3xl">30-day plan</h1>
        <p className="mt-1 text-muted">Watch, read, then talk about both with Emma. About 30 to 40 minutes a day.</p>
        <Suspense fallback={<PlanSkeleton />}>
          <PlanWithProgress />
        </Suspense>
      </main>
    </AppShell>
  );
}

async function PlanWithProgress() {
  const collection = (await getSelectedCollection().catch(() => null)) ?? DEFAULT_COLLECTION;
  return <ThirtyDayPlan {...await getThirtyDayPlan(collection)} />;
}

function PlanSkeleton() {
  return (
    <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start lg:gap-8">
      <div className="card h-96 animate-pulse" />
      <div className="card h-96 animate-pulse" />
    </div>
  );
}
