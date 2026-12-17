"use client";

import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FavoriteButton } from "@/components/FavoriteButton";
import { ArticleLayout } from "@/components/reading/ArticleLayout";
import { getArticleHref, getTopicHref } from "@/lib/news";
import type { TechArticle } from "@/lib/tech-news";

interface TechArticleReaderProps {
  article: TechArticle;
  dateLabel: string | null;
  initialSavedWords: string[];
  initialIsFavorite: boolean;
}

// An article republished from The Conversation under CC BY-ND: its words stay as written, it credits the authors
// and the source at the top, and it shows their page counter. Listening uses the voice on the learner's device.
export function TechArticleReader({ article, dateLabel, initialSavedWords, initialIsFavorite }: TechArticleReaderProps) {
  return (
    <ArticleLayout
      id={article.id}
      initialSavedWords={initialSavedWords}
      note={{ lessonKey: `tech:${article.id}`, title: article.title, href: getArticleHref(article.id) }}
      blocks={article.blocks}
      header={
        <>
          <div className="flex items-center justify-between gap-3">
            <Breadcrumbs
              items={[{ label: "News", href: "/news" }, { label: article.topic, href: getTopicHref(article.topic) }, { label: article.title }]}
              className="min-w-0"
            />
            <FavoriteButton videoId={article.id} title={article.title} initialIsFavorite={initialIsFavorite} />
          </div>
          <p className="mt-2 text-xs font-bold uppercase tracking-wide text-accent">
            Estimated level ≈{article.level}
            {dateLabel && <span className="text-muted"> · {dateLabel}</span>}
          </p>
          <h1 className="mt-1 text-2xl font-extrabold leading-tight tracking-tight text-ink md:text-3xl">{article.title}</h1>
          <p className="mt-2 text-sm text-ink">{article.authors.join("; ")}</p>
          <p className="mt-1 text-sm text-muted">
            Republished from{" "}
            <a href={article.source_url} target="_blank" rel="noopener" className="font-semibold text-brand">
              The Conversation
            </a>{" "}
            under{" "}
            <a href="https://creativecommons.org/licenses/by-nd/4.0/" target="_blank" rel="noopener license" className="font-semibold text-brand">
              CC BY-ND 4.0
            </a>
            . Read the original for its images and links.
          </p>
        </>
      }
      renderAfter={() => (
        <>
          {article.disclosure && <p className="mt-8 text-xs italic text-muted">{article.disclosure}</p>}

          {/* The page counter The Conversation requires for republished articles. */}
          {/* eslint-disable-next-line @next/next/no-img-element -- a 1x1 counter must load as they serve it */}
          <img src={article.counter_url} alt="" width={1} height={1} className="absolute size-px" />
        </>
      )}
    />
  );
}
