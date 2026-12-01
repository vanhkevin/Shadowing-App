"use client";

import Link from "next/link";
import { Icon } from "@/components/Icon";
import type { StoryListItem } from "@/data/stories";
import { useReadStories } from "@/lib/story-progress";

interface StoryListProps {
  stories: StoryListItem[];
}

// Unread stories first; finished ones stay at the end, ticked, to read again.
export function StoryList({ stories }: StoryListProps) {
  const read = useReadStories();
  const readCount = stories.filter((s) => read.has(s.id)).length;
  const ordered = [...stories.filter((s) => !read.has(s.id)), ...stories.filter((s) => read.has(s.id))];

  return (
    <>
      {readCount > 0 && (
        <p className="mt-4 text-sm font-semibold text-muted">
          {readCount} of {stories.length} read
        </p>
      )}
      <ul className="stagger mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
        {ordered.map((story) => {
          const isRead = read.has(story.id);
          const level = story.label.split(" · ").at(-1);
          return (
            <li key={story.id}>
              <Link href={`/stories/${story.id}`} className={`card pressable flex h-full items-center gap-4 p-4 ${isRead ? "opacity-70" : ""}`}>
                <span className={`grid size-12 shrink-0 place-items-center rounded-2xl font-extrabold ${isRead ? "bg-brand text-on-brand" : "bg-accent-soft text-accent"}`}>
                  {isRead ? <Icon name="check" className="size-6" /> : level}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold text-muted">
                    {story.label.split(" · ").slice(0, -1).join(" · ")}
                    {isRead && " · Read"}
                  </span>
                  <span className="block font-bold leading-snug text-ink">{story.title}</span>
                  <span className="mt-0.5 line-clamp-1 text-sm text-muted">{story.summary}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
