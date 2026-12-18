"""Makes the audio for the phrase clips with Kokoro: the phrase on its own, then the two lines of its chat, in one
MP3 per clip under public/phrases/, and the time of every word in src/data/phrases/timings.json.

Needs the Kokoro venv (see scripts/story-audio/run_local.py) and ffmpeg. Run from the repository root:
  npx tsx scripts/phrase-audio/export-phrases.ts > phrases.json
  .venv-kokoro/Scripts/python.exe scripts/phrase-audio/generate_phrases.py phrases.json [ids...]
Clips that already have an MP3 and timings are skipped unless their id is given.
"""

from __future__ import annotations

import json
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
import soundfile
from kokoro import KPipeline

REPO = Path(__file__).resolve().parents[2]
AUDIO_DIR = REPO / "public" / "phrases"
TIMINGS = REPO / "src" / "data" / "phrases" / "timings.json"
SAMPLE_RATE = 24000
# The phrase is said a little slower, then the chat at normal speed.
PHRASE_SPEED = 0.9
AFTER_PHRASE_S = 0.8
BETWEEN_LINES_S = 0.45
VOICES = {"A": "af_heart", "B": "bm_george"}

Token = tuple[str, float | None, float | None]


def letters(text: str) -> int:
    return sum(c.isalnum() for c in text)


def synthesize(pipelines: dict[str, KPipeline], text: str, voice: str, speed: float) -> tuple[np.ndarray, list[Token]]:
    chunks: list[np.ndarray] = []
    tokens: list[Token] = []
    length = 0
    for result in pipelines[voice[0]](text, voice=voice, speed=speed):
        if result.audio is None:
            continue
        audio = np.asarray(result.audio)
        offset = length / SAMPLE_RATE
        for token in result.tokens or []:
            tokens.append(
                (
                    token.text,
                    token.start_ts + offset if token.start_ts is not None else None,
                    token.end_ts + offset if token.end_ts is not None else None,
                )
            )
        chunks.append(audio)
        length += len(audio)
    if not chunks:
        raise RuntimeError(f"No audio for: {text}")
    return np.concatenate(chunks), tokens


def time_words(text: str, tokens: list[Token], duration: float) -> list[tuple[float, float]]:
    """Each word's start and end, found by walking the tokens and counting letters; spread evenly when the
    tokens can't be matched to the words."""
    words = text.split()
    if sum(letters(t[0]) for t in tokens) == sum(letters(w) for w in words):
        times: list[tuple[float, float]] = []
        index = 0
        for word in words:
            remaining = letters(word)
            starts: list[float] = []
            ends: list[float] = []
            while remaining > 0 and index < len(tokens):
                token, start, end = tokens[index]
                index += 1
                remaining -= letters(token)
                if letters(token) and start is not None:
                    starts.append(start)
                if letters(token) and end is not None:
                    ends.append(end)
            if remaining != 0 or not starts or not ends:
                break
            times.append((starts[0], ends[-1]))
        if len(times) == len(words):
            return times
    print(f"  spreading word times evenly: {text}", flush=True)
    step = duration / len(words)
    return [(i * step, (i + 1) * step) for i in range(len(words))]


def make_clip(clip: dict, pipelines: dict[str, KPipeline]) -> tuple[np.ndarray, list[dict]]:
    parts: list[np.ndarray] = []
    segments: list[dict] = []
    position = 0
    for i, part in enumerate(clip["parts"]):
        if i > 0:
            pause = np.zeros(int((AFTER_PHRASE_S if i == 1 else BETWEEN_LINES_S) * SAMPLE_RATE), dtype=np.float32)
            parts.append(pause)
            position += len(pause)
        audio, tokens = synthesize(pipelines, part["text"], VOICES[part["speaker"]], PHRASE_SPEED if i == 0 else 1.0)
        offset = position / SAMPLE_RATE
        words = time_words(part["text"], tokens, len(audio) / SAMPLE_RATE)
        segments.append(
            {
                "start": round(offset + words[0][0], 2),
                "end": round(offset + words[-1][1], 2),
                "words": [[round(offset + s, 2), round(offset + e, 2)] for s, e in words],
            }
        )
        parts.append(audio)
        position += len(audio)
    return np.concatenate(parts), segments


def save_mp3(audio: np.ndarray, dest: Path) -> None:
    with tempfile.TemporaryDirectory() as tmp:
        wav = Path(tmp) / "clip.wav"
        soundfile.write(wav, audio, SAMPLE_RATE)
        subprocess.run(
            ["ffmpeg", "-y", "-loglevel", "error", "-i", str(wav), "-ac", "1", "-b:a", "48k", str(dest)],
            check=True,
        )


def write_timings(timings: dict) -> None:
    # One clip per line keeps the file small and its diffs readable.
    rows = [f"  {json.dumps(k)}: {json.dumps(v, separators=(',', ':'))}" for k, v in sorted(timings.items())]
    TIMINGS.write_text("{\n" + ",\n".join(rows) + "\n}\n", encoding="utf-8")


def main() -> None:
    clips = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    only = set(sys.argv[2:])
    timings = json.loads(TIMINGS.read_text(encoding="utf-8")) if TIMINGS.exists() else {}
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    pipelines = {lang: KPipeline(lang_code=lang) for lang in {voice[0] for voice in VOICES.values()}}
    for clip in clips:
        dest = AUDIO_DIR / f"{clip['id']}.mp3"
        if not only and dest.exists() and clip["id"] in timings:
            continue
        if only and clip["id"] not in only:
            continue
        audio, segments = make_clip(clip, pipelines)
        save_mp3(audio, dest)
        timings[clip["id"]] = segments
        write_timings(timings)
        print(f"{clip['id']}: {len(audio) / SAMPLE_RATE:.1f}s", flush=True)
    # Clips that were removed from the list lose their timings.
    ids = {clip["id"] for clip in clips}
    write_timings({k: v for k, v in timings.items() if k in ids})


if __name__ == "__main__":
    main()
