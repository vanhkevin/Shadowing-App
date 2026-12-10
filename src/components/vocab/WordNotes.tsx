import { Icon } from "@/components/Icon";
import type { VocabNote } from "@/data/vocab-notes-1";

interface WordNotesProps {
  note: VocabNote;
  onSay: (text: string) => void;
}

// What a word or phrase means exactly, then a few situations it is used in, each example read out on a tap.
export function WordNotes({ note, onSay }: WordNotesProps) {
  return (
    <div lang="en" className="space-y-5 text-left">
      <section>
        <h3 className="text-xs font-bold uppercase tracking-wide text-muted">What it means</h3>
        <p className="mt-1.5 text-ink">{note.detail}</p>
      </section>
      <section>
        <h3 className="text-xs font-bold uppercase tracking-wide text-muted">When to use it</h3>
        <ul className="mt-2 space-y-2">
          {note.uses.map(([when, example]) => (
            <li key={example}>
              <button
                type="button"
                onClick={() => onSay(example)}
                className="flex w-full items-start gap-3 rounded-2xl border border-line bg-surface px-4 py-3 text-left hover:border-brand"
              >
                <Icon name="volume" className="mt-0.5 size-5 shrink-0 text-brand" />
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-muted">{when}</span>
                  <span className="mt-0.5 block text-ink">{example}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
