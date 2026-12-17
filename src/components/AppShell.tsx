import Link from "next/link";
import { Suspense, cache, type ReactNode } from "react";
import { AuthButton } from "@/components/AuthButton";
import { Icon } from "@/components/Icon";
import { SidebarNav, type SidebarGroup } from "@/components/SidebarNav";
import { SymbolArt } from "@/components/SymbolArt";
import { TabBar } from "@/components/TabBar";
import { NAV_GROUPS, NAV_ITEMS } from "@/data/nav-items";
import { ThemeToggle } from "@/components/ThemeToggle";
import { isAdminEmail } from "@/lib/admin-emails";
import { getAppSettings } from "@/lib/app-settings";
import { getDueWords, getPinnedNav, getUserContext } from "@/lib/user-data";

const toSidebarItems = (hrefs: string[]) =>
  hrefs.flatMap((href) => NAV_ITEMS.filter((item) => item.href === href).map(({ label, icon, skill }) => ({ label, icon, href, skill })));

const SIDEBAR_GROUPS: SidebarGroup[] = NAV_GROUPS.map((group) => ({ label: group.label, items: toSidebarItems(group.hrefs) }));

// The More sheet on phones: the sidebar's groups with Search too; whatever is a tab right now is left out of it.
const MORE_GROUPS: SidebarGroup[] = SIDEBAR_GROUPS.map((group) => ({
  ...group,
  items: [...group.items, ...(group.label === "Me" ? toSidebarItems(["/search"]) : [])],
}));

const REVIEW_HREF = "/review";

interface AppShellProps {
  active: string;
  children: ReactNode;
}

export function AppShell({ active, children }: AppShellProps) {
  return (
    <div className="flex min-h-dvh">
      <aside className="no-scrollbar sticky top-0 hidden h-dvh w-64 shrink-0 flex-col overflow-y-auto border-r border-line bg-surface px-4 py-5 md:flex">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex min-w-0 flex-1 items-center gap-2 px-2">
            <Suspense fallback={<span className="size-10 rounded-xl bg-brand" />}>
              <BrandMark />
            </Suspense>
            <span className="text-xl font-extrabold text-ink">
              Shadow<span className="text-brand">ing</span>
            </span>
          </Link>
          <Link
            href="/search"
            aria-label="Search phrases"
            aria-current={active === "/search" ? "page" : undefined}
            title="Search phrases"
            className={`grid size-11 shrink-0 place-items-center rounded-full transition-colors ${
              active === "/search" ? "bg-brand-soft text-brand" : "text-muted hover:bg-cream hover:text-ink"
            }`}
          >
            <Icon name="search" className="size-5" />
          </Link>
        </div>

        <nav className="mt-6 flex flex-col">
          <Suspense fallback={<SidebarNav groups={SIDEBAR_GROUPS} active={active} />}>
            <SidebarWithBadge active={active} />
          </Suspense>
          <Suspense fallback={null}>
            <AdminNavLink isActive={active === "/admin"} />
          </Suspense>
        </nav>

        <div className="mt-auto space-y-3 pt-6">
          <ThemeToggle />
          <AuthButton variant="full" />
          <div className="flex gap-3 px-2 text-xs text-muted">
            <Link href="/account" className="hover:text-ink">
              Account
            </Link>
            <Link href="/about" className="hover:text-ink">
              About
            </Link>
            <Link href="/privacy" className="hover:text-ink">
              Privacy
            </Link>
          </div>
        </div>
      </aside>

      {/* Leaves room for the floating tab bar plus the iPhone home indicator. */}
      <div className="flex min-w-0 flex-1 flex-col pb-[calc(env(safe-area-inset-bottom)+6rem)] md:pb-0">
        {/* Each page renders its own AppShell, so every navigation mounts this again and the content rises in;
            the sidebar and bottom bar stay put. */}
        <div className="flex flex-1 animate-page-in flex-col">{children}</div>
      </div>

      <nav
        aria-label="Main"
        className="fixed inset-x-3 bottom-[calc(env(safe-area-inset-bottom)+0.5rem)] z-40 flex justify-around rounded-[1.75rem] border border-line/60 bg-surface/90 p-1.5 shadow-[0_8px_30px_-8px_rgba(0,0,0,0.3)] backdrop-blur-xl md:hidden"
      >
        <Suspense fallback={<TabBar items={NAV_ITEMS} moreGroups={MORE_GROUPS} active={active} adminLink={null} />}>
          <TabBarWithData active={active} />
        </Suspense>
      </nav>
    </div>
  );
}

// Saved words due for review, shown on Review in the sidebar and as a dot on More. Zero for visitors.
const getDueCount = cache(async () => (await getDueWords(1).catch(() => null))?.dueCount ?? 0);

async function SidebarWithBadge({ active }: { active: string }) {
  const [due, pins] = await Promise.all([getDueCount(), getPinnedNav().catch(() => null)]);
  return <SidebarNav groups={SIDEBAR_GROUPS} active={active} badges={{ [REVIEW_HREF]: due }} accountPins={pins} />;
}

async function TabBarWithData({ active }: { active: string }) {
  const [due, pins] = await Promise.all([getDueCount(), getPinnedNav().catch(() => null)]);
  return (
    <TabBar
      items={NAV_ITEMS}
      moreGroups={MORE_GROUPS}
      active={active}
      badges={{ [REVIEW_HREF]: due }}
      accountPins={pins}
      adminLink={
        <Suspense fallback={null}>
          <AdminNavLink isActive={active === "/admin"} />
        </Suspense>
      }
    />
  );
}

// Cached because the sidebar and the phone menu both ask on every page.
const getIsAdmin = cache(async () => {
  const ctx = await getUserContext().catch(() => null);
  return Boolean(ctx && isAdminEmail(ctx.user.email));
});

// Streams in after the static shell, only for the two admin accounts.
async function AdminNavLink({ isActive }: { isActive: boolean }) {
  if (!(await getIsAdmin())) return null;
  return (
    <Link
      href="/admin"
      aria-current={isActive ? "page" : undefined}
      className={`mt-3 flex items-center gap-3 rounded-2xl border border-dashed px-4 py-3 font-semibold transition-colors ${
        isActive ? "border-brand bg-brand-soft text-brand" : "border-line text-ink/80 hover:bg-cream"
      }`}
    >
      <Icon name="chart" className="size-5" />
      Admin
    </Link>
  );
}

// The sidebar logo follows the icon chosen in Admin -> Theme.
async function BrandMark() {
  const { icon } = await getAppSettings();
  if (icon.kind === "image") {
    // eslint-disable-next-line @next/next/no-img-element -- small uploaded logo; the URL changes on every upload
    return <img src={icon.url} alt="" className="size-10 rounded-xl object-cover shadow-[0_3px_0_0_var(--color-brand-dark)]" />;
  }
  return (
    <span className="grid size-10 place-items-center rounded-xl bg-brand text-on-brand shadow-[0_3px_0_0_var(--color-brand-dark)]">
      <SymbolArt symbol={icon.symbol} className="size-6" lineWidth={2} />
    </span>
  );
}
