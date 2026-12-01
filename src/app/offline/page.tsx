import type { Metadata } from "next";
import { AppShell } from "@/components/AppShell";
import { PageHeader, PageMain } from "@/components/Page";
import { OfflineLessons } from "@/components/OfflineLessons";

export const metadata: Metadata = { title: "Offline lessons · Shadowing English" };

// Also the page the service worker shows when a page can't load without a network.
export default function OfflinePage() {
  return (
    <AppShell active="/offline">
      <PageMain width="md">
        <PageHeader title="Offline lessons" tagline="News stories you saved, to open without internet. YouTube videos need a connection." />
        <OfflineLessons />
      </PageMain>
    </AppShell>
  );
}
