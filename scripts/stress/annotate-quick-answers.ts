// Writes the stress of every model answer (quick answers and songs) to src/data/quick-answers-stress.json, so pages can show it
// without loading the word-stress dictionary. Run after changing the answers:
//   npx tsx scripts/stress/annotate-quick-answers.ts
import { writeFileSync } from "node:fs";
import { QUICK_TOPICS } from "../../src/data/quick-answers";
import { SONGS } from "../../src/data/songs";
import { getSentenceStress } from "../../src/lib/word-stress";

const answers = [...QUICK_TOPICS.flatMap((topic) => topic.questions), ...SONGS.flatMap((song) => song.talk)].map((item) => item.answer);
const stress = Object.fromEntries(answers.map((answer) => [answer, getSentenceStress(answer)]));
writeFileSync(new URL("../../src/data/quick-answers-stress.json", import.meta.url), `${JSON.stringify(stress)}\n`);
console.log(`${answers.length} answers`);
