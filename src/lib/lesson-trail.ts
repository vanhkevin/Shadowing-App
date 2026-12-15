import type { Crumb } from "@/components/Breadcrumbs";

// Breadcrumb trail for a lesson page, from where it was opened (?from=course-3 comes back to /course).
export function getLessonTrail(backHref: string): Crumb[] {
  return backHref === "/course" ? [{ label: "Course", href: "/course" }, { label: "Lesson" }] : [{ label: "Lesson" }];
}
