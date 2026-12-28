// Prints everything narrated with Kokoro as JSON for generate_audio.py, split into the sentences the app highlights
// and plays one by one: the daily stories, the daily reads, the grammar units, the vocabulary topics and word sets, the quick-answer questions,
// the songs' lessons, the 30-day plan's words, the Small talk course's days and the app's other sentences (level checks, video guide models). The ids match what the pages ask for.
import { APP_NARRATION_ID, getAppNarration } from "../../src/data/app-narration";
import { LEARNER_NAME, SMALL_TALK_DAYS, getSmallTalkNarration, getSmallTalkPartner } from "../../src/data/course-small-talk";
import { GRAMMAR_UNITS, getGrammarNarration, getGrammarNarrationId } from "../../src/data/grammar";
import { PLAN_WORDS_ID, getPlanWordsNarration } from "../../src/data/plan-talks";
import { QUICK_TOPICS, getQuickNarration, getQuickNarrationId } from "../../src/data/quick-answers";
import { READS, getReadNarration } from "../../src/data/reads";
import { SONGS, getSongNarration, getSongNarrationId } from "../../src/data/songs";
import { STORIES, splitSentences } from "../../src/data/stories";
import { VOCAB_SETS, getSetNarration, getSetNarrationId } from "../../src/data/vocab-path";
import { VOCAB_TOPICS, getVocabNarration, getVocabNarrationId } from "../../src/data/vocabulary";

type Line = { speaker: string | null; text: string };
const toLines = (lines: Line[]) => lines.map((line) => ({ speaker: line.speaker, sentences: splitSentences(line.text) }));
const narrator = (texts: string[]): Line[] => texts.map((text) => ({ speaker: null, text }));

const stories = [
  ...STORIES.map((story) => ({ id: story.id, lines: toLines(story.lines.map((line) => ({ speaker: line.speaker ?? null, text: line.text }))) })),
  ...READS.map((read) => ({ id: read.id, lines: toLines(narrator(getReadNarration(read))) })),
  ...GRAMMAR_UNITS.map((unit) => ({ id: getGrammarNarrationId(unit), lines: toLines(getGrammarNarration(unit)) })),
  ...VOCAB_TOPICS.map((topic) => ({ id: getVocabNarrationId(topic), lines: toLines(getVocabNarration(topic)) })),
  ...VOCAB_SETS.map((_, i) => ({ id: getSetNarrationId(i), lines: toLines(narrator(getSetNarration(i))) })),
  ...QUICK_TOPICS.map((topic) => ({ id: getQuickNarrationId(topic), lines: toLines(narrator(getQuickNarration(topic))) })),
  ...SONGS.map((song) => ({ id: getSongNarrationId(song), lines: toLines(narrator(getSongNarration(song))) })),
  { id: PLAN_WORDS_ID, lines: toLines(narrator(getPlanWordsNarration())) },
  { id: APP_NARRATION_ID, lines: toLines(narrator(getAppNarration())) },
  // Lucia, the learner's side, always in the same American woman's voice (it also reads the phrases); the other
  // speaker in a British voice of their own.
  ...SMALL_TALK_DAYS.map((day) => ({
    id: day.id,
    lines: toLines(getSmallTalkNarration(day).map((line) => ({ speaker: line.speaker ?? null, text: line.text }))),
    speakers: [LEARNER_NAME, getSmallTalkPartner(day)],
    voices: ["af_heart", day.isPartnerMale ? "bm_george" : "bf_emma"],
  })),
];
process.stdout.write(JSON.stringify(stories));
