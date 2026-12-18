// Prints the phrase clips as JSON for generate_phrases.py: the phrase, then each line of its chat.
import { PHRASES } from "../../src/data/phrases";

const clips = PHRASES.map((phrase) => ({
  id: phrase.id,
  parts: [{ speaker: "A", text: phrase.phrase }, ...phrase.lines],
}));
process.stdout.write(JSON.stringify(clips));
