"use client";

import { DeletePastButton } from "@/components/speak/DeletePastButton";
import type { TalkSummary } from "@/lib/talk-history";

interface TalkHistoryProps {
  talks: TalkSummary[];
  isDisabled: boolean;
  onOpen: (id: string) => void;
  onDelete: (id: string) => Promise<boolean>;
}

const formatDate = (date: string) => new Date(date).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
const formatCount = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

// The earlier conversations on a topic, the newest first.
export function TalkHistory({ talks, isDisabled, onOpen, onDelete }: TalkHistoryProps) {
  return (
    <section aria-labelledby="past-talks" className="mt-8">
      <h2 id="past-talks" className="text-lg font-extrabold text-ink">
        Past conversations
      </h2>
      <ul className="card mt-2 divide-y divide-line/60 px-4">
        {talks.map((talk) => (
          <li key={talk.id} className="flex items-center gap-1">
            <button type="button" onClick={() => onOpen(talk.id)} disabled={isDisabled} className="flex min-w-0 flex-1 items-center justify-between gap-3 py-3 text-left">
              <span>
                <span className="block font-bold text-ink">{formatDate(talk.createdAt)}</span>
                <span className="block text-sm text-muted">
                  {formatCount(talk.answers, "answer")} · {formatCount(talk.mistakes, "mistake")}
                </span>
              </span>
              {!talk.isDone && <span className="shrink-0 text-sm font-semibold text-accent">Not finished</span>}
            </button>
            <DeletePastButton what="conversation" when={formatDate(talk.createdAt)} isDisabled={isDisabled} onDelete={() => onDelete(talk.id)} />
          </li>
        ))}
      </ul>
    </section>
  );
}
