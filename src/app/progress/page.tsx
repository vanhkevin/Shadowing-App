import type { Metadata } from "next";
import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { PageHeader, PageMain } from "@/components/Page";
import { SignInPrompt } from "@/components/SignInPrompt";
import { ListSkeleton } from "@/components/Skeleton";
import { StudyBadges, StudyCalendar, StudyTotals, WeekChart } from "@/components/StudyStats";
import { getStreak, getStudyStats, getUserSettings } from "@/lib/user-data";

export const metadata: Metadata = { title: "Progress · Shadowing English" };

const DEFAULT_GOAL = 15;

export default function ProgressPage() {
  return (
    <AppShell active="/progress">
      <PageMain width="xl">
        <PageHeader title="Progress" tagline="How much you have studied, day by day." />
        <Suspense fallback={<ListSkeleton rows={3} />}>
          <ProgressContent />
        </Suspense>
      </PageMain>
    </AppShell>
  );
}

async function ProgressContent() {
  const [stats, streak, settings] = await Promise.all([
    getStudyStats().catch(() => null),
    getStreak().catch(() => null),
    getUserSettings().catch(() => null),
  ]);
  if (!stats) return <SignInPrompt message="Sign in to see your progress." />;
  const goalMinutes = settings?.dailyGoalMinutes ?? DEFAULT_GOAL;

  return (
    <div className="mt-6 space-y-4">
      <StudyTotals stats={stats} />
      <div className="grid gap-4 lg:grid-cols-2">
        <WeekChart stats={stats} goalMinutes={goalMinutes} />
        <StudyCalendar stats={stats} goalMinutes={goalMinutes} />
      </div>
      <StudyBadges stats={stats} longestStreak={streak?.longest ?? 0} />
    </div>
  );
}
