import Link from "next/link";
import { Suspense, cache, type ReactNode } from "react";
import { AuthButton } from "@/components/AuthButton";
import { Icon, type IconName } from "@/components/Icon";
import { MoreMenu } from "@/components/MoreMenu";
import { SidebarNav, type SidebarGroup } from "@/components/SidebarNav";
import { SymbolArt } from "@/components/SymbolArt";
import { ThemeToggle } from "@/components/ThemeToggle";
import { isAdminEmail } from "@/lib/admin-emails";
import { getAppSettings } from "@/lib/app-settings";
import { getDueWords, getUserContext } from "@/lib/user-data";

interface NavItem {
  label: string;
  shortLabel: string;
  icon: IconName;
  href: string;
  // The skill colour (.sk-*) its icon takes when it is the current page.
  skill?: string;
  // The phone tab bar has room for five: four of these and More, which holds the rest.
  isInMoreMenu?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", shortLabel: "Home", icon: "home", href: "/" },
  { label: "Course", shortLabel: "Course", icon: "course", href: "/course", skill: "sk-listen" },
  { label: "Speaking", shortLabel: "Speak", icon: "mic", href: "/speak", skill: "sk-speak" },
  { label: "Vocabulary", shortLabel: "Words", icon: "cards", href: "/words", skill: "sk-words" },
  { label: "Clips", shortLabel: "Clips", icon: "play", href: "/clips", skill: "sk-listen", isInMoreMenu: true },
  { label: "Songs", shortLabel: "Songs", icon: "music", href: "/songs", skill: "sk-listen", isInMoreMenu: true },
  { label: "Daily stories", shortLabel: "Stories", icon: "chat", href: "/stories", skill: "sk-listen", isInMoreMenu: true },
  { label: "News", shortLabel: "News", icon: "news", href: "/news", skill: "sk-listen", isInMoreMenu: true },
  { label: "Grammar", shortLabel: "Grammar", icon: "book", href: "/grammar", skill: "sk-words", isInMoreMenu: true },
  { label: "Review", shortLabel: "Review", icon: "repeat", href: "/review", skill: "sk-review", isInMoreMenu: true },
  { label: "Writing", shortLabel: "Write", icon: "pen", href: "/write", skill: "sk-write", isInMoreMenu: true },
  { label: "My words", shortLabel: "Words", icon: "bookmark", href: "/vocabulary", skill: "sk-words", isInMoreMenu: true },
  { label: "My notes", shortLabel: "Notes", icon: "note", href: "/notes", isInMoreMenu: true },
  { label: "Search phrases", shortLabel: "Search", icon: "search", href: "/search", isInMoreMenu: true },
  { label: "Favorites", shortLabel: "Favorites", icon: "heart", href: "/favorites", isInMoreMenu: true },
  { label: "Offline lessons", shortLabel: "Offline", icon: "download", href: "/offline", isInMoreMenu: true },
  { label: "Progress", shortLabel: "Progress", icon: "chart", href: "/progress", isInMoreMenu: true },
];

const toSidebarItems = (hrefs: string[]) =>
  hrefs.flatMap((href) => NAV_ITEMS.filter((item) => item.href === href).map(({ label, icon, skill }) => ({ label, icon, href, skill })));

// Search is a button beside the logo on desktop, so it has no place in these groups.
const SIDEBAR_GROUPS: SidebarGroup[] = [
  { label: "Learn", items: toSidebarItems(["/", "/course", "/clips", "/speak", "/words", "/write"]) },
  { label: "Explore", items: toSidebarItems(["/stories", "/news", "/songs", "/grammar"]) },
  { label: "Me", items: toSidebarItems(["/review", "/progress", "/vocabulary", "/notes", "/favorites", "/offline"]) },
];

// The More sheet on phones holds what the tab bar has no room for, in the sidebar's groups, with Search too.
const isInMoreMenu = (href: string) => NAV_ITEMS.some((item) => item.href === href && item.isInMoreMenu);
const MORE_GROUPS = SIDEBAR_GROUPS.map((group) => ({
  ...group,
  items: [...group.items.filter((item) => isInMoreMenu(item.href)), ...(group.label === "Me" ? toSidebarItems(["/search"]) : [])],
})).filter((group) => group.items.length > 0);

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
        {NAV_ITEMS.filter((item) => !item.isInMoreMenu).map((item) => {
          const isActive = item.href === active;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-[1.4rem] py-2 text-[11px] font-semibold transition-[color,background-color,transform] active:scale-95 ${
                isActive ? "bg-brand-soft text-brand" : "text-muted"
              }`}
            >
              <Icon name={item.icon} className="size-6" />
              {item.shortLabel}
            </Link>
          );
        })}
        <Suspense fallback={<MoreMenu groups={MORE_GROUPS} active={active} adminLink={null} />}>
          <MoreMenuWithBadge active={active} />
        </Suspense>
      </nav>
    </div>
  );
}

// Saved words due for review, shown on Review in the sidebar and as a dot on More. Zero for visitors.
const getDueCount = cache(async () => (await getDueWords(1).catch(() => null))?.dueCount ?? 0);

async function SidebarWithBadge({ active }: { active: string }) {
  const due = await getDueCount();
  return <SidebarNav groups={SIDEBAR_GROUPS} active={active} badges={{ [REVIEW_HREF]: due }} />;
}

async function MoreMenuWithBadge({ active }: { active: string }) {
  const due = await getDueCount();
  return (
    <MoreMenu
      groups={MORE_GROUPS}
      active={active}
      badges={{ [REVIEW_HREF]: due }}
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
