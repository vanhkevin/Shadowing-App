"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Icon } from "@/components/Icon";
import { WordLookupSheet } from "@/components/WordLookupSheet";
import { useWordLookup } from "@/hooks/useWordLookup";
import { decodeLyrics, parseLyrics, readRawLyrics, subscribeToLyrics, toLrc, writeLyrics, type LyricLine } from "@/lib/song-lyrics";

interface SongLyricsProps {
  slug: string;
  videoId: string;
  // Where the song starts in the video.
  start: number;
  // The app's own words, for songs out of copyright.
  words: string[];
  currentTime: number;
  isPlaying: boolean;
  // Plays the video from a time, to the end of the song unless given.
  onPlay: (from: number, to?: number) => void;
  onPause: () => void;
  onSay: (text: string) => void;
}

// A tap comes a moment after the line is heard.
const REACTION_S = 0.25;

// The song's words, running along with the music: pasted by the learner and timed by tapping along once.
export function SongLyrics({ slug, videoId, start, words, currentTime, isPlaying, onPlay, onPause, onSay }: SongLyricsProps) {
  const raw = useSyncExternalStore(
    subscribeToLyrics,
    () => readRawLyrics(slug),
    () => null,
  );
  const saved = useMemo(() => decodeLyrics(raw), [raw]);
  const lines = useMemo<LyricLine[]>(() => saved ?? words.map((text) => ({ text, at: null })), [saved, words]);
  const [draft, setDraft] = useState<string | null>(null);
  // The times tapped so far, while timing the lines.
  const [taps, setTaps] = useState<number[] | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const { openWord, sheetProps } = useWordLookup(videoId, []);

  const isTimed = lines.some((line) => line.at !== null);
  const active = isPlaying || currentTime > start ? lines.findLastIndex((line) => line.at !== null && line.at <= currentTime) : -1;

  // Keeps the line being sung in the middle of the list, without moving the page.
  useEffect(() => {
    const list = listRef.current;
    const item = list?.children[active];
    if (!list || !(item instanceof HTMLElement)) return;
    list.scrollTo({ top: item.offsetTop - list.clientHeight / 2 + item.clientHeight / 2, behavior: "smooth" });
  }, [active]);

  const save = (next: LyricLine[]) => {
    if (!writeLyrics(slug, next)) setMessage("This browser won't store them.");
  };

  const handleSaveDraft = () => {
    save(parseLyrics(draft ?? "", start, lines));
    setDraft(null);
  };

  const handleStartTiming = () => {
    setMessage(null);
    setTaps([]);
    onPlay(start);
  };

  const finishTiming = (times: number[]) => {
    onPause();
    setTaps(null);
    if (times.length > 0) save(lines.map((line, i) => ({ text: line.text, at: times[i] ?? null })));
  };

  const handleTap = () => {
    if (!taps) return;
    const times = [...taps, Math.max(start, currentTime - REACTION_S)];
    if (times.length >= lines.length) finishTiming(times);
    else setTaps(times);
  };

  // Takes the last tap back and replays from a little before it.
  const handleUndo = () => {
    if (!taps || taps.length === 0) return;
    const last = taps[taps.length - 1];
    setTaps(taps.slice(0, -1));
    onPlay(Math.max(start, last - 3));
  };

  const handleCopy = async () => {
    const isCopied = await navigator.clipboard.writeText(toLrc(lines, start)).then(
      () => true,
      () => false,
    );
    setMessage(isCopied ? "Copied. Paste it here on another device." : "Couldn't copy.");
  };

  return (
    <section aria-label="Lyrics">
      <h2 className="text-xl font-extrabold text-ink">Lyrics</h2>

      {draft !== null ? (
        <div className="mt-3">
          <label htmlFor="song-lyrics" className="text-sm text-muted">
            Paste the words, one line each, or an .lrc file with times. They stay in this browser.
          </label>
          <textarea
            id="song-lyrics"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            rows={12}
            lang="en"
            className="mt-2 w-full rounded-2xl border border-line bg-surface p-3 text-ink"
          />
          <div className="mt-2 flex gap-2">
            <button type="button" onClick={() => setDraft(null)} className="btn-3d flex-1 py-3">
              Cancel
            </button>
            <button type="button" onClick={handleSaveDraft} className="btn-3d btn-brand flex-1 py-3">
              Save lyrics
            </button>
          </div>
        </div>
      ) : taps ? (
        <div className="mt-3 rounded-2xl border border-brand/30 bg-brand-soft p-4">
          <p className="text-sm text-muted">
            Line {taps.length + 1} of {lines.length}. Tap the moment you hear it start.
          </p>
          <button type="button" onClick={handleTap} lang="en" className="btn-3d btn-brand mt-3 min-h-24 w-full px-4 py-4 text-xl">
            {lines[taps.length].text}
          </button>
          {lines[taps.length + 1] && (
            <p lang="en" className="mt-3 text-center text-muted">
              Next: {lines[taps.length + 1].text}
            </p>
          )}
          <div className="mt-4 flex gap-2">
            <button type="button" onClick={handleUndo} disabled={taps.length === 0} className="btn-3d flex-1 py-2.5 disabled:opacity-40">
              Undo
            </button>
            <button type="button" onClick={() => finishTiming(taps)} className="btn-3d flex-1 py-2.5">
              Stop and save
            </button>
          </div>
        </div>
      ) : lines.length === 0 ? (
        <div className="mt-3 rounded-2xl border border-line bg-surface p-4">
          <p className="text-muted">
            YouTube&apos;s automatic subtitles get songs wrong. Paste the right words here, then tap along once, and they run with the music.
            They stay in this browser.
          </p>
          <button type="button" onClick={() => setDraft("")} className="btn-3d btn-brand mt-3 w-full py-3">
            <Icon name="plus" className="size-4" />
            Add lyrics
          </button>
        </div>
      ) : (
        <>
          <p className="mt-1 text-sm text-muted">
            {isTimed ? "Tap play on a line to hear it, or a word for its meaning." : "Tap along once to make the words run with the music. Until then, play reads a line out."}
          </p>
          <ol ref={listRef} lang="en" className="relative mt-3 max-h-96 space-y-1 overflow-y-auto rounded-2xl border border-line bg-surface p-3">
            {lines.map((line, i) => (
              <li key={i} aria-current={i === active ? "true" : undefined} className={`flex items-start gap-2 rounded-xl px-2 py-1.5 ${i === active ? "bg-brand-soft" : ""}`}>
                <button
                  type="button"
                  onClick={() => (line.at === null ? onSay(line.text) : onPlay(line.at, lines.slice(i + 1).find((next) => next.at !== null)?.at ?? undefined))}
                  aria-label={`Play: ${line.text}`}
                  className="grid size-8 shrink-0 place-items-center rounded-full text-brand hover:bg-brand-soft"
                >
                  <Icon name={line.at === null ? "volume" : "play"} className="size-4" />
                </button>
                <p className={`pt-0.5 text-lg text-ink ${i === active ? "font-bold" : ""}`}>
                  {line.text.split(/(\s+)/).map((token, t) =>
                    token.trim() === "" ? (
                      token
                    ) : (
                      <button
                        key={t}
                        type="button"
                        onClick={() => {
                          onPause();
                          openWord(token, line.text);
                        }}
                        className="hover:text-brand"
                      >
                        {token}
                      </button>
                    ),
                  )}
                </p>
              </li>
            ))}
          </ol>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={handleStartTiming} className={`btn-3d px-4 py-2.5 ${isTimed ? "" : "btn-brand"}`}>
              {isTimed ? "Time the lines again" : "Tap along to time them"}
            </button>
            <button type="button" onClick={() => setDraft(lines.map((line) => line.text).join("\n"))} className="btn-3d px-4 py-2.5">
              Edit
            </button>
            <button type="button" onClick={handleCopy} className="btn-3d px-4 py-2.5">
              Copy
            </button>
          </div>
        </>
      )}
      {message && <p className="mt-2 text-sm font-semibold text-brand">{message}</p>}
      {sheetProps && <WordLookupSheet {...sheetProps} />}
    </section>
  );
}
