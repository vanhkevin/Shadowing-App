import { MEANINGFUL_SONGS } from "./meaningful";
import { LAWN_SONGS } from "./one-more-lawn";
import { SING_SONGS } from "./sing-along";
import { toSong, type Song, type SongGroup } from "./types";

export type { Song, SongGroup } from "./types";

export const SONG_COURSE_ID = "songs";

export const SONG_GROUPS: { id: SongGroup; title: string; hint: string }[] = [
  {
    id: "lawn",
    title: "One More Lawn",
    hint: "The radio of a lawn-mowing game (2026): silly, often rude songs made with AI, in easy everyday English. Rude words are marked, so you know when not to use them.",
  },
  { id: "meaningful", title: "Songs with a story", hint: "Famous songs, why they were written and what they mean." },
  { id: "sing", title: "Sing along", hint: "Old songs everybody knows, with the words to read and sing." },
];

export const SONGS: Song[] = [
  ...LAWN_SONGS.map((song) => toSong("lawn", song)),
  ...MEANINGFUL_SONGS.map((song) => toSong("meaningful", song)),
  ...SING_SONGS.map((song) => toSong("sing", song)),
];

export function getSong(slug: string): Song | undefined {
  return SONGS.find((song) => song.slug === slug);
}

// What has to be done to finish a song.
export const SONG_STAGES = ["phrases", "check", "talk"] as const;

export type SongStage = (typeof SONG_STAGES)[number];

// What is narrated for a song with Kokoro (scripts/story-audio). The talk questions and answers come first,
// interleaved, because QuickAnswers finds question i at line 2i and its model answer at 2i + 1.
export const getSongNarrationId = (song: Song) => `song-${song.slug}`;

export function getSongNarration(song: Song): string[] {
  return [
    ...song.talk.flatMap((item) => [item.question, item.answer]),
    ...song.phrases.flatMap((phrase) => [phrase.text, phrase.example]),
    ...song.story,
    ...song.parts.map((part) => part.meaning),
    ...song.quiz.map((item) => item.options[0]),
    ...(song.lyrics ?? []).flat(),
  ];
}
