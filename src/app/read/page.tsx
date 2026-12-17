import type { Metadata } from "next";
import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { PageHeader, PageMain } from "@/components/Page";
import { ReadList } from "@/components/reading/ReadList";
import { ReadingTabs } from "@/components/reading/ReadingTabs";
import { READS, toReadListItem } from "@/data/reads";
import { getReadsDone } from "@/lib/user-data";

const READ_ITEMS = READS.map(toReadListItem);

export const metadata: Metadata = { title: "Daily read · Shadowing English" };

export default function ReadPage() {
  return (
    <AppShell active="/read">
      <PageMain width="xl">
        <PageHeader
          title="Daily read"
          isTab
          info={
            <p>
              One article a day, written for learners in everyday English (A2–B1) about ideas worth thinking about: philosophy, AI, programming and
              technology, and sometimes politics, food, music and sport. Read it, check what you understood and write your thoughts in the note beside
              it.
            </p>
          }
        />
        <ReadingTabs current="read" />
        <Suspense fallback={<ReadList reads={READ_ITEMS} accountDone={null} />}>
          <AccountReadList />
        </Suspense>
      </PageMain>
    </AppShell>
  );
}

async function AccountReadList() {
  const accountDone = await getReadsDone().catch(() => null);
  return <ReadList reads={READ_ITEMS} accountDone={accountDone} />;
}
