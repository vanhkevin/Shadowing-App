// Lyrics a learner pastes for themselves. They stay in this browser and are never sent anywhere.
export interface LyricLine {
  text: string;
  // Seconds into the video, once the line has been timed.
  at: number | null;
}

const CHANGE_EVENT = "song-lyrics";
const getKey = (slug: string) => `song-lyrics:${slug}`;

export function readRawLyrics(slug: string): string | null {
  try {
    return localStorage.getItem(getKey(slug));
  } catch {
    return null;
  }
}

export function subscribeToLyrics(onChange: () => void): () => void {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

// False when the browser won't store it.
export function writeLyrics(slug: string, lines: LyricLine[] | null): boolean {
  try {
    if (lines === null || lines.length === 0) localStorage.removeItem(getKey(slug));
    else localStorage.setItem(getKey(slug), JSON.stringify(lines));
    window.dispatchEvent(new Event(CHANGE_EVENT));
    return true;
  } catch {
    return false;
  }
}

export function decodeLyrics(raw: string | null): LyricLine[] | null {
  if (!raw) return null;
  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return null;
    const lines = value.flatMap((line): LyricLine[] =>
      typeof line?.text === "string" ? [{ text: line.text, at: typeof line.at === "number" ? line.at : null }] : [],
    );
    return lines.length > 0 ? lines : null;
  } catch {
    return null;
  }
}

const TIMED_LINE = /^((?:\[\d+:\d{1,2}(?:\.\d+)?\])+)\s*(.*)$/;

// Pasted text as lines: plain text, or timed .lrc lines ([mm:ss.xx] from the start of the song). Headings such as
// [Chorus] are dropped. A line that didn't change keeps the time it had.
export function parseLyrics(text: string, songStart: number, previous: LyricLine[]): LyricLine[] {
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .flatMap((line): LyricLine[] => {
      const timed = line.match(TIMED_LINE);
      if (timed) {
        if (!timed[2]) return [];
        // A repeated line may carry several times.
        return [...timed[1].matchAll(/\[(\d+):([\d.]+)\]/g)].map((t) => ({ text: timed[2], at: songStart + Number(t[1]) * 60 + Number(t[2]) }));
      }
      return line === "" || /^\[.*\]$/.test(line) ? [] : [{ text: line, at: null }];
    });
  if (lines.some((line) => line.at !== null)) return lines.sort((a, b) => (a.at ?? 0) - (b.at ?? 0));
  return lines.map((line, i) => (previous[i]?.text === line.text ? previous[i] : line));
}

// The same lines as .lrc text, to keep them or paste them on another device.
export function toLrc(lines: LyricLine[], songStart: number): string {
  return lines
    .map(({ text, at }) => {
      if (at === null) return text;
      const seconds = Math.max(0, at - songStart);
      const minutes = Math.floor(seconds / 60);
      return `[${String(minutes).padStart(2, "0")}:${(seconds - minutes * 60).toFixed(2).padStart(5, "0")}]${text}`;
    })
    .join("\n");
}
