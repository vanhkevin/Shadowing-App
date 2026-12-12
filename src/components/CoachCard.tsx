import Link from "next/link";
import { Icon } from "@/components/Icon";
import { getCoachState, type CoachState } from "@/lib/coach";

function HardWords({ words }: { words: string[] }) {
  if (words.length === 0) return null;
  return (
    <div className="mt-4 border-t border-line pt-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-bold uppercase tracking-wide text-muted">Words you keep forgetting</p>
        <Link href="/review" className="text-sm font-semibold text-brand">
          Review →
        </Link>
      </div>
      <ul className="mt-2 flex flex-wrap gap-2">
        {words.map((word) => (
          <li key={word} lang="en" className="rounded-xl border border-line px-3 py-1 text-sm font-semibold text-ink">
            {word}
          </li>
        ))}
      </ul>
    </div>
  );
}

// What to work on next, from the learner's own mistakes. Nothing for visitors.
export async function CoachCard() {
  const state = await getCoachState().catch(() => null);
  return state && <CoachCardView state={state} />;
}

export function CoachCardView({ state }: { state: CoachState }) {
  if (state.kind === "too-few") {
    return (
      <section aria-label="Your coach" className="card sk-words animate-fade-up border-l-4 border-l-sk p-5">
        <p className="text-xs font-bold uppercase tracking-wide text-sk">Your coach</p>
        <p className="mt-1 font-bold text-ink">Speak a little more, and I&apos;ll show you what to work on.</p>
        <p className="mt-1 text-sm text-muted">
          Talk with AI or answer a few quick questions. I look at the mistakes in your answers and find the one that comes back most.
        </p>
        <Link href="/speak" className="btn-3d btn-brand mt-4 px-4 py-2.5">
          <Icon name="mic" className="size-4" />
          Go to Speaking
        </Link>
        <HardWords words={state.hardWords} />
      </section>
    );
  }

  const { advice } = state;
  return (
    <section aria-label="Your coach" className="card sk-words animate-fade-up border-l-4 border-l-sk p-5">
      <p className="text-xs font-bold uppercase tracking-wide text-sk">Your coach · work on this</p>
      <h2 className="mt-1 text-xl font-extrabold text-ink">{advice.focus}</h2>
      <p className="mt-1 text-ink">{advice.summary}</p>

      {advice.examples.length > 0 && (
        <ul className="mt-3 space-y-1" lang="en">
          {advice.examples.map((e) => (
            <li key={`${e.said}|${e.better}`} className="text-sm">
              <s className="text-red-600">{e.said}</s> {"→"} <b className="text-green-700 dark:text-green-400">{e.better}</b>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
        {advice.grammar && (
          <Link href={`/grammar/${advice.grammar.slug}`} className="sk-words pressable flex items-center gap-3 rounded-2xl border border-line p-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-sk-soft text-sk">
              <Icon name="book" className="size-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-bold uppercase tracking-wide text-muted">Study</span>
              <span className="block font-bold leading-snug text-ink">{advice.grammar.title}</span>
            </span>
          </Link>
        )}
        {advice.scene && (
          <Link href={`/speak/talk/${advice.scene.slug}`} className="sk-speak pressable flex items-center gap-3 rounded-2xl border border-line p-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-sk-soft text-sk">
              <Icon name="mic" className="size-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-bold uppercase tracking-wide text-muted">Then practise it</span>
              <span className="block font-bold leading-snug text-ink">{advice.scene.title}</span>
              <span className="block text-sm leading-snug text-muted">{advice.scene.reason}</span>
            </span>
          </Link>
        )}
      </div>

      <HardWords words={state.hardWords} />
      <p className="mt-4 text-xs text-muted">From your last {state.mistakeCount} mistakes in Speaking. It changes as you practise.</p>
    </section>
  );
}
