import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { PageHeader, PageMain } from "@/components/Page";
import { Icon } from "@/components/Icon";
import { VOCAB_COURSE_ID, VOCAB_TOPICS, getPhrasePicture, getTopicChecks, type VocabTopic } from "@/data/vocabulary";
import { CourseSkeleton } from "@/components/Skeleton";
import { VocabPath } from "@/components/vocab/VocabPath";
import { getVocabPathState } from "@/lib/vocab-path";
import { getCourseProgress } from "@/lib/user-data";

export const metadata: Metadata = { title: "Vocabulary · Shadowing English" };

const SECTIONS: { kind: VocabTopic["kind"]; title: string; hint: string }[] = [
  { kind: "situation", title: "Phrases for everyday situations", hint: "Learn what to say, with pictures and real situations, then use it in a conversation." },
  { kind: "words", title: "Everyday words in pictures", hint: "The words of each grammar unit, one picture for each." },
];

export default function VocabularyPage() {
  return (
    <AppShell active="/words">
      <PageMain width="lg">
        <PageHeader
          title="Vocabulary"
          isTab
          info={<p>Twelve new words a day, about 15 minutes: meet them, choose and write them, then use them. Each word comes back after 1, 3, 7, 14 and 30 days, and the next day if you miss it. Every week ends with a test. The topics below are extra practice: conversations and speaking with the same phrases.</p>}
        />
        <Suspense fallback={<CourseSkeleton />}>
          <Path />
        </Suspense>
        <Suspense fallback={<TopicList done={new Set()} />}>
          <TopicListWithProgress />
        </Suspense>
      </PageMain>
    </AppShell>
  );
}

async function Path() {
  return <VocabPath state={await getVocabPathState().catch(() => null)} />;
}

async function TopicListWithProgress() {
  const progress = await getCourseProgress(VOCAB_COURSE_ID).catch(() => null);
  const done = new Set(VOCAB_TOPICS.filter((topic) => getTopicChecks(topic).every((check) => progress?.[topic.id]?.includes(check))).map((t) => t.id));
  return <TopicList done={done} />;
}

function TopicList({ done }: { done: ReadonlySet<number> }) {
  return SECTIONS.map((section) => (
    <section key={section.kind} className="mt-8">
      <h2 className="text-xl font-extrabold text-ink">{section.title}</h2>
      <p className="mt-1 text-sm text-muted">{section.hint}</p>
      <ul className="stagger mt-3 grid grid-cols-2 gap-3 md:grid-cols-3">
        {VOCAB_TOPICS.filter((topic) => topic.kind === section.kind).map((topic) => (
          <li key={topic.id}>
            <Link href={`/words/${topic.slug}`} className="card pressable block h-full overflow-hidden">
              <span className="relative block aspect-[4/3] bg-line">
                <Image src={getPhrasePicture(topic, topic.phrases[0])} alt="" fill sizes="(min-width: 768px) 260px, 50vw" className="object-cover" />
                {done.has(topic.id) && (
                  <span className="absolute right-2 top-2 grid size-7 place-items-center rounded-full bg-brand text-on-brand">
                    <Icon name="check" className="size-4" />
                  </span>
                )}
              </span>
              <span className="block p-3">
                <span className="block font-bold leading-snug text-ink">{topic.title}</span>
                <span className="block text-sm text-muted">
                  {topic.phrases.length} {topic.kind === "situation" ? "phrases" : "words"}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  ));
}
