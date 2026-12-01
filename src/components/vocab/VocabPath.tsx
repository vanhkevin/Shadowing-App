import Link from "next/link";
import { Icon } from "@/components/Icon";
import { ReviewButton } from "@/components/vocab/ReviewButton";
import { PATH_DAYS, PATH_WEEK_COUNT, WORDS_PER_DAY, getPathDay, getPathWeek, weekOfPathDay } from "@/data/vocab-path";
import { getWordClips, isPathDayDone, withSimilarWords, type VocabPathState } from "@/lib/vocab-path";

interface VocabPathProps {
  // null when signed out.
  state: VocabPathState | null;
}

// The vocabulary path: what to do today, and every day of it week by week.
export async function VocabPath({ state }: VocabPathProps) {
  const review = withSimilarWords(state?.due ?? []);
  const clips = review.length > 0 ? await getWordClips(review.map((item) => item.word)) : {};
  const done = state?.done ?? {};
  const nextDay = state ? state.nextDay : 1;
  const next = nextDay === null ? undefined : getPathDay(nextDay);
  const doneCount = PATH_DAYS.filter((d) => isPathDayDone(done, d.day)).length;
  const dueCount = state?.due.length ?? 0;
  const isRest = state?.isDoneToday ?? false;
  const currentWeek = weekOfPathDay(nextDay ?? PATH_DAYS.length);

  return (
    <>
      <section aria-label="Today" className="mt-2 animate-fade-up rounded-[1.75rem] bg-brand p-5 text-on-brand shadow-[0_16px_32px_-20px_rgba(0,0,0,0.5)]">
        <p className="text-xs font-bold uppercase tracking-wide opacity-75">
          {next ? (isRest ? `Done for today · next is day ${next.day}` : `Day ${next.day} of ${PATH_DAYS.length}`) : "The whole path is done"}
        </p>
        <h2 className="mt-1 text-2xl font-extrabold leading-tight">{next ? next.title : "Keep reviewing"}</h2>
        <p className="mt-1 text-sm opacity-85">
          {[next && !isRest && `${WORDS_PER_DAY} new`, dueCount > 0 ? `${dueCount} to review` : state && "nothing to review", doneCount > 0 && `${doneCount * WORDS_PER_DAY} learned`]
            .filter(Boolean)
            .join(" · ")}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {next && (
            <Link
              href={`/words/day/${next.day}`}
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-5 font-bold ${isRest ? "border border-on-brand/50" : "bg-on-brand text-brand"}`}
            >
              {isRest ? `Learn ${WORDS_PER_DAY} more` : (done[next.day]?.length ?? 0) > 0 ? "Continue" : "Start"}
              <Icon name="chevronRight" className="size-4" />
            </Link>
          )}
          {review.length > 0 && <ReviewButton words={review} clips={clips} isMain={isRest || !next} />}
        </div>
      </section>

      <section aria-label="The path" className="mt-4 space-y-3">
        {Array.from({ length: PATH_WEEK_COUNT }, (_, i) => i + 1).map((week) => {
          const days = getPathWeek(week);
          const lastDay = days[days.length - 1].day;
          const doneInWeek = days.filter((d) => isPathDayDone(done, d.day)).length;
          return (
            <details key={week} open={week === currentWeek} className="card group">
              <summary className="flex cursor-pointer list-none items-center gap-3 p-4 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0 flex-1">
                  <span className="block font-extrabold text-ink">Week {week}</span>
                  <span className="block truncate text-sm text-muted">{days.map((d) => d.title).join(" · ")}</span>
                </span>
                {state && (
                  <span className="shrink-0 text-xs font-semibold text-accent">
                    {doneInWeek}/{days.length}
                  </span>
                )}
                <Icon name="chevronDown" className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180" />
              </summary>
              <ol className="px-2 pb-3">
                {days.map((d) => {
                  const isDone = isPathDayDone(done, d.day);
                  // Signed-in learners open days in order; visitors can look at all of them.
                  const isLocked = state !== null && !isDone && d.day !== nextDay;
                  return (
                    <li key={d.day}>
                      <PathRow href={isLocked ? null : `/words/day/${d.day}`} mark={isDone ? "✓" : String(d.day)} isDone={isDone} isNext={d.day === nextDay} title={d.title} detail={d.words.slice(0, 3).map((w) => w.phrase).join(", ")} />
                    </li>
                  );
                })}
                <li>
                  <PathRow
                    href={state === null || doneInWeek === days.length ? `/words/test/${week}` : null}
                    mark={done[lastDay]?.includes("test") ? "✓" : "★"}
                    isDone={done[lastDay]?.includes("test") ?? false}
                    isNext={false}
                    title={`Week ${week} test`}
                    detail="20 words from the week"
                  />
                </li>
              </ol>
            </details>
          );
        })}
      </section>
    </>
  );
}

interface PathRowProps {
  // null while it is locked.
  href: string | null;
  mark: string;
  isDone: boolean;
  isNext: boolean;
  title: string;
  detail: string;
}

function PathRow({ href, mark, isDone, isNext, title, detail }: PathRowProps) {
  const content = (
    <>
      <span
        className={`grid size-11 shrink-0 place-items-center rounded-full font-extrabold ${
          isDone ? "bg-accent text-white" : isNext ? "bg-brand text-on-brand" : "bg-brand-soft text-brand"
        }`}
      >
        {mark}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-bold text-ink">{title}</span>
        <span className="block truncate text-sm text-muted">{detail}</span>
      </span>
      {href && <Icon name="chevronRight" className="size-5 shrink-0 text-muted" />}
    </>
  );
  return href ? (
    <Link href={href} className="pressable flex items-center gap-4 rounded-2xl p-2.5 hover:bg-cream active:bg-cream">
      {content}
    </Link>
  ) : (
    <div className="flex items-center gap-4 p-2.5 opacity-50">{content}</div>
  );
}
