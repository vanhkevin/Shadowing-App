import type { Metadata } from "next";
import { AppShell } from "@/components/AppShell";
import { PageHeader, PageMain } from "@/components/Page";
import { ReadList } from "@/components/reading/ReadList";
import { ReadingTabs } from "@/components/reading/ReadingTabs";
import { READS, toReadListItem } from "@/data/reads";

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
        <ReadList reads={READS.map(toReadListItem)} />
      </PageMain>
    </AppShell>
  );
}
