import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { PageHeader, PageMain } from "@/components/Page";
import { ReviewSession } from "@/components/ReviewSession";
import { SignInPrompt } from "@/components/SignInPrompt";
import { ListSkeleton } from "@/components/Skeleton";
import { StreakBadge } from "@/components/StreakBadge";
import { getDueWords, getStreak } from "@/lib/user-data";

const SESSION_SIZE = 20;

export default function ReviewPage() {
  return (
    <AppShell active="/review">
      <PageMain width="xl">
        <PageHeader title="Review" tagline="Your saved words, shown again right before you would forget them." />
        <Suspense fallback={<ListSkeleton rows={2} />}>
          <ReviewContent />
        </Suspense>
      </PageMain>
    </AppShell>
  );
}

async function ReviewContent() {
  let due: Awaited<ReturnType<typeof getDueWords>>;
  try {
    due = await getDueWords(SESSION_SIZE);
  } catch {
    return <p className="mt-8 text-red-600">Couldn&apos;t load your review cards. Please try again later.</p>;
  }
  if (!due) return <SignInPrompt message="Sign in to review the words you save while watching." />;

  const streak = await getStreak().catch(() => null);
  return (
    <>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        {streak && <StreakBadge streak={streak} />}
        <span className="text-sm font-semibold text-muted">{due.dueCount} due</span>
      </div>
      <ReviewSession cards={due.cards} />
    </>
  );
}
