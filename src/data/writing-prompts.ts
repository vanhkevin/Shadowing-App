// Topics for the daily writing practice (A2 to B1): a title, questions to help the learner start, and three words to
// use when they have no saved words yet.

export interface WritingPrompt {
  title: string;
  questions: string[];
  words: string[];
}

export const WRITING_PROMPTS: WritingPrompt[] = [
  {
    title: "Your last weekend",
    questions: ["Where did you go?", "Who were you with?", "What was the best part?"],
    words: ["relax", "spend time", "tired"],
  },
  {
    title: "Your morning routine",
    questions: ["What time do you get up?", "What do you eat?", "How do you get to work or school?"],
    words: ["usually", "in a hurry", "on the way"],
  },
  {
    title: "A friend you like",
    questions: ["How did you meet?", "What is this person like?", "What do you do together?"],
    words: ["get along", "funny", "trust"],
  },
  { title: "Your favorite food", questions: ["What is it?", "Who makes it best?", "When do you eat it?"], words: ["taste", "recipe", "spicy"] },
  {
    title: "A place you want to visit",
    questions: ["Where is it?", "Why do you want to go?", "What will you do there?"],
    words: ["dream", "save money", "abroad"],
  },
  {
    title: "Your job or your studies",
    questions: ["What do you do every day?", "What do you like about it?", "What is hard?"],
    words: ["busy", "deadline", "improve"],
  },
  { title: "A good day", questions: ["What happened?", "Why was it good?", "How did you feel?"], words: ["lucky", "surprise", "in the end"] },
  { title: "A bad day", questions: ["What went wrong?", "What did you do?", "What did you learn?"], words: ["late", "fix", "fed up"] },
  { title: "Your home", questions: ["Where is it?", "What is your favorite room?", "What would you change?"], words: ["cozy", "noisy", "neighbor"] },
  {
    title: "Learning English",
    questions: ["Why are you learning it?", "What is easy and what is hard?", "How do you practice?"],
    words: ["practice", "mistake", "confident"],
  },
  {
    title: "A holiday you remember",
    questions: ["Where did you go?", "What did you do there?", "Would you go again?"],
    words: ["book", "view", "memory"],
  },
  {
    title: "Your hometown",
    questions: ["Where is it?", "What is it famous for?", "What do you miss about it?"],
    words: ["grow up", "crowded", "miss"],
  },
  {
    title: "Your favorite movie or show",
    questions: ["What is it about?", "Who is your favorite character?", "Why do you like it?"],
    words: ["story", "boring", "recommend"],
  },
  { title: "Shopping", questions: ["Do you like shopping?", "Where do you shop?", "What did you buy last?"], words: ["cheap", "on sale", "afford"] },
  {
    title: "Your family",
    questions: ["How many people are there?", "Who are you close to?", "What do you do together?"],
    words: ["close to", "take care of", "share"],
  },
  {
    title: "Health and exercise",
    questions: ["Do you exercise?", "What do you do to stay healthy?", "What would you like to change?"],
    words: ["healthy", "work out", "habit"],
  },
  {
    title: "The weather today",
    questions: ["What is the weather like?", "How does it change your plans?", "What weather do you like most?"],
    words: ["forecast", "umbrella", "stay in"],
  },
  {
    title: "A skill you want to learn",
    questions: ["What is it?", "Why do you want to learn it?", "How will you start?"],
    words: ["learn", "take a class", "patient"],
  },
  {
    title: "Your phone and you",
    questions: ["How many hours do you use it?", "What apps do you use most?", "Is it a good or bad habit?"],
    words: ["addicted", "check", "turn off"],
  },
  {
    title: "A gift you gave or got",
    questions: ["What was it?", "Who was it for or from?", "Why was it special?"],
    words: ["wrap", "thoughtful", "thank"],
  },
  {
    title: "Your plans for next week",
    questions: ["What do you have to do?", "What are you looking forward to?", "What might be hard?"],
    words: ["look forward to", "appointment", "free time"],
  },
  {
    title: "A problem you solved",
    questions: ["What was the problem?", "What did you try?", "How did it end?"],
    words: ["solve", "advice", "work out"],
  },
  {
    title: "Eating out",
    questions: ["Where do you like to eat?", "What do you usually order?", "Tell about a great or bad meal."],
    words: ["order", "delicious", "bill"],
  },
  {
    title: "Your best teacher",
    questions: ["What did they teach?", "What were they like?", "What did you learn from them?"],
    words: ["explain", "strict", "encourage"],
  },
  {
    title: "Getting around your city",
    questions: ["How do you travel?", "How long does it take?", "What would make it better?"],
    words: ["traffic", "take the bus", "on time"],
  },
  {
    title: "Your dream job",
    questions: ["What is it?", "What would a day look like?", "What do you need to get it?"],
    words: ["career", "salary", "experience"],
  },
  {
    title: "A hobby you enjoy",
    questions: ["What is it?", "When did you start?", "Why do you enjoy it?"],
    words: ["hobby", "enjoy", "every now and then"],
  },
  {
    title: "Something you are proud of",
    questions: ["What did you do?", "Was it easy?", "How did people react?"],
    words: ["proud", "achieve", "give up"],
  },
  {
    title: "Your perfect day off",
    questions: ["When do you get up?", "Where do you go?", "Who is with you?"],
    words: ["sleep in", "chill out", "perfect"],
  },
  {
    title: "A change in your life",
    questions: ["What changed?", "Was it hard at first?", "How do you feel about it now?"],
    words: ["used to", "get used to", "different"],
  },
];

const DAY_MS = 24 * 60 * 60 * 1000;

// The same topic all day for everyone, a new one each day ("YYYY-MM-DD" in the learner's time zone).
export function getPromptIndexFor(day: string): number {
  const days = Math.floor(new Date(`${day}T00:00:00Z`).getTime() / DAY_MS);
  return days % WRITING_PROMPTS.length;
}
