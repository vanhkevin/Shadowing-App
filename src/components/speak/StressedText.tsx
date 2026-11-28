import type { StressWord, StressedSentence } from "@/lib/stress";

interface StressedTextProps {
  sentence: StressedSentence;
}

const isWord = (part: StressWord | string): part is StressWord => typeof part !== "string";
const isLong = (part: StressWord | string): part is Required<StressWord> => isWord(part) && part.syllables !== undefined;

// Sentence stress in bold, and the stressed syllable of each longer word underlined.
export function StressedText({ sentence }: StressedTextProps) {
  return (
    <>
      {sentence.map((part, i) => {
        if (!isWord(part)) return <span key={i}>{part}</span>;
        const Tag = part.isStrong ? "b" : "span";
        return (
          <Tag key={i} className={part.isStrong ? "font-extrabold" : "font-normal"}>
            {isLong(part)
              ? part.syllables.map((syllable, s) =>
                  s === part.stressed ? (
                    <span key={s} className="underline decoration-accent decoration-2 underline-offset-4">
                      {syllable}
                    </span>
                  ) : (
                    syllable
                  ),
                )
              : part.text}
          </Tag>
        );
      })}
    </>
  );
}

// The longer words split into syllables, the stressed one in capitals: BAD·min·ton.
export function WordStressList({ sentence }: StressedTextProps) {
  const words = [...new Map(sentence.filter(isLong).map((word) => [word.text.toLowerCase(), word])).values()];
  if (words.length === 0) return null;
  return (
    <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Word stress">
      {words.map((word) => (
        <li key={word.text} lang="en" className="rounded-lg border border-line px-2 py-0.5 text-sm text-ink">
          {word.syllables.map((syllable, s) => (
            <span key={s}>
              {s > 0 && <span className="text-muted">·</span>}
              {s === word.stressed ? <b className="font-extrabold text-accent">{syllable.toUpperCase()}</b> : syllable.toLowerCase()}
            </span>
          ))}
        </li>
      ))}
    </ul>
  );
}
