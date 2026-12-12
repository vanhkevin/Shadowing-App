import Link from "next/link";
import { Suspense } from "react";
import { Icon } from "@/components/Icon";
import { AppShell } from "@/components/AppShell";
import { PageHeader, PageMain } from "@/components/Page";
import { DeleteAccountButton } from "@/components/DeleteAccountButton";
import { SignInPrompt } from "@/components/SignInPrompt";
import { ListSkeleton } from "@/components/Skeleton";
import { StreakBadge } from "@/components/StreakBadge";
import { StudySettings } from "@/components/StudySettings";
import { getStreak, getUserContext, getUserSettings } from "@/lib/user-data";

export default function AccountPage() {
  return (
    <AppShell active="/account">
      <PageMain width="md">
        <PageHeader title="Account" />
        <Suspense fallback={<ListSkeleton rows={2} />}>
          <AccountDetails />
        </Suspense>
        <p className="mt-10 text-sm text-muted">
          <Link href="/privacy" className="font-semibold text-brand">
            Privacy Policy
          </Link>
        </p>
      </PageMain>
    </AppShell>
  );
}

async function AccountDetails() {
  const ctx = await getUserContext();
  if (!ctx) return <SignInPrompt message="Sign in to see your account." />;
  const [streak, settings] = await Promise.all([getStreak().catch(() => null), getUserSettings().catch(() => null)]);
  const name = (ctx.user.user_metadata.full_name as string | undefined) ?? ctx.user.email;

  return (
    <div className="mt-8 space-y-6">
      <section className="card p-5">
        <p className="text-xl font-extrabold text-ink">{name}</p>
        <p className="text-sm text-muted">{ctx.user.email} · signed in with Google</p>
        {streak && (
          <div className="mt-3">
            <StreakBadge streak={streak} />
          </div>
        )}
      </section>

      <Link href="/progress" className="card pressable flex items-center gap-4 p-4">
        <span className="tile size-11 shrink-0">
          <Icon name="chart" className="size-6" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-extrabold text-ink">See your progress</span>
          <span className="block text-sm text-muted">Study time, the last 12 weeks and your badges.</span>
        </span>
        <Icon name="chevronRight" className="size-5 shrink-0 text-muted" />
      </Link>

      {settings && <StudySettings initial={settings} />}

      <section className="card p-5">
        <h2 className="text-lg font-bold text-ink">Delete account</h2>
        <p className="mt-1 text-sm text-muted">
          Removes your account and everything stored with it. Your voice recordings are never uploaded, so there is nothing
          else to delete.
        </p>
        <div className="mt-4">
          <DeleteAccountButton />
        </div>
      </section>
    </div>
  );
}
