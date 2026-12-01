import Link from "next/link";
import type { ReactNode } from "react";
import { Breadcrumbs, getBackCrumb, type Crumb } from "@/components/Breadcrumbs";
import { Icon } from "@/components/Icon";
import { InfoButton } from "@/components/InfoButton";

interface PageHeaderProps {
  title: string;
  // The pages between Home and this one.
  parents?: Crumb[];
  // A page of the phone tab bar, which needs no way back.
  isTab?: boolean;
  // One short line under the title.
  tagline?: string;
  // Anything longer, behind a "?" button.
  info?: ReactNode;
  // Buttons beside the title.
  actions?: ReactNode;
}

// A slim bar that stays on top on phones; a trail and a large title on wider screens.
export function PageHeader({ title, parents = [], isTab = false, tagline, info, actions }: PageHeaderProps) {
  const trail: Crumb[] = [...parents, { label: title }];
  const back = getBackCrumb(trail);
  return (
    <>
      <div className="hidden md:block">
        <Breadcrumbs items={trail} />
      </div>
      <header className="sticky top-0 z-30 -mx-4 bg-cream/90 px-4 pt-[env(safe-area-inset-top)] backdrop-blur-xl md:static md:mx-0 md:bg-transparent md:px-0 md:pt-0 md:backdrop-blur-none">
        <div className="flex min-h-14 items-center gap-2 md:min-h-0">
          {!isTab && (
            <Link
              href={back.href}
              aria-label={`Back to ${back.label}`}
              className="-ml-2.5 grid size-11 shrink-0 place-items-center rounded-full text-ink active:bg-line md:hidden"
            >
              <Icon name="back" className="size-6" />
            </Link>
          )}
          <h1 className="min-w-0 flex-1 truncate text-2xl font-extrabold tracking-tight text-ink md:text-4xl">{title}</h1>
          {actions}
          {info && <InfoButton title={title}>{info}</InfoButton>}
        </div>
      </header>
      {tagline && <p className="max-w-2xl text-muted md:mt-2">{tagline}</p>}
    </>
  );
}

const WIDTHS = { sm: "max-w-2xl", md: "max-w-3xl", lg: "max-w-4xl", xl: "max-w-6xl" };

interface PageMainProps {
  width?: keyof typeof WIDTHS;
  children: ReactNode;
}

// The space a page's content lives in; a PageHeader comes first.
export function PageMain({ width = "lg", children }: PageMainProps) {
  return <main className={`w-full ${WIDTHS[width]} px-4 pb-8 md:px-10 md:pt-8`}>{children}</main>;
}
