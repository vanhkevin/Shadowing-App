import Link from "next/link";
import { Icon } from "@/components/Icon";

export interface Crumb {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  // The trail after Home; the last item is the current page.
  items: Crumb[];
  className?: string;
}

// The nearest page up the trail.
export function getBackCrumb(items: Crumb[]): { label: string; href: string } {
  const parent = items.slice(0, -1).findLast((crumb) => crumb.href);
  return { label: parent?.label ?? "Home", href: parent?.href ?? "/" };
}

// The whole trail on wider screens; on phones, one step back.
export function Breadcrumbs({ items, className = "mb-3" }: BreadcrumbsProps) {
  const trail: Crumb[] = [{ label: "Home", href: "/" }, ...items];
  const back = getBackCrumb(items);
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <Link
        href={back.href}
        aria-label={`Back to ${back.label}`}
        className="-ml-2.5 inline-flex min-h-11 items-center gap-0.5 rounded-full pl-1 pr-3 font-semibold text-ink active:bg-line md:hidden"
      >
        <Icon name="back" className="size-6" />
        {back.label}
      </Link>
      <ol className="hidden min-w-0 flex-wrap items-center gap-x-1.5 gap-y-1 text-sm md:flex">
        {trail.map((crumb, i) => {
          const isLast = i === trail.length - 1;
          return (
            <li key={`${crumb.label}-${i}`} className="flex min-w-0 items-center gap-1.5">
              {i > 0 && (
                <span aria-hidden="true" className="text-muted">
                  ›
                </span>
              )}
              {crumb.href && !isLast ? (
                <Link href={crumb.href} className="-my-2 inline-block py-2 font-semibold text-brand hover:text-brand-dark">
                  {crumb.label}
                </Link>
              ) : (
                <span aria-current={isLast ? "page" : undefined} className="max-w-[14rem] truncate text-muted sm:max-w-sm">
                  {crumb.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
