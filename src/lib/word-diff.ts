export interface DiffPart {
  kind: "same" | "removed" | "added";
  text: string;
}

const split = (text: string) => text.split(/\s+/).filter(Boolean);

// The words of `before` and `after` in one line: kept, taken out, or put in. Neighbours of a kind are joined.
export function diffWords(before: string, after: string): DiffPart[] {
  const a = split(before);
  const b = split(after);
  // lengths[i][j]: the longest run of shared words in a[i..] and b[j..].
  const lengths = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) lengths[i][j] = a[i] === b[j] ? lengths[i + 1][j + 1] + 1 : Math.max(lengths[i + 1][j], lengths[i][j + 1]);
  }

  const parts: DiffPart[] = [];
  const push = (kind: DiffPart["kind"], text: string) => {
    const last = parts.at(-1);
    if (last?.kind === kind) last.text += ` ${text}`;
    else parts.push({ kind, text });
  };
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      push("same", a[i]);
      i++;
      j++;
    } else if (i < a.length && (j === b.length || lengths[i + 1][j] >= lengths[i][j + 1])) push("removed", a[i++]);
    else push("added", b[j++]);
  }
  return parts;
}
