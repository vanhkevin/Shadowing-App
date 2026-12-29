// What ties a day of the 30-day plan together: its words, and the small talk with Emma about its video and its read.
import { isWordUsed } from "@/lib/word-use";
import { PLAN_DAYS, isRepeatDay } from "./plan-ids";
import contexts from "./plan-words-context.json";
import ipa from "./plan-words-ipa.json";
import { READ_WORD_NOTES, VIDEO_WORDS } from "./plan-words";
import { READS, type DailyRead } from "./reads";
import type { TalkScene } from "./talk-scenes";

// "Any time" fits friends, work and strangers alike.
type WordTone = "Any time" | "Casual" | "Polite" | "Formal";

export interface PlanWord {
  word: string;
  meaning: string;
  // From everyday life.
  example: string;
  uses: string[];
  ipa: string;
  tone: WordTone;
  // Where and with whom it is used.
  when: string;
  from: "video" | "article";
  // The word in the article, when it is there as it is.
  quote?: string;
}

// The words of each day's read that are easiest to use in a chat: they come first.
const READ_WORDS: string[][] = [
  ["modest", "conclusion", "fall apart"],
  ["memorise", "pattern", "assume"],
  ["recipe", "organise", "in the worst case"],
  ["raw", "ancestor", "ignore"],
  ["original", "identity", "thread"],
  ["cycle", "cause and effect", "standard"],
  ["complicated", "layer", "leak"],
  ["expectation", "chorus", "delay"],
  ["respected", "judgement", "reputation"],
  ["sequence", "otherwise", "variety"],
  ["defeat", "process", "permanent"],
  ["invent", "confident", "draft"],
  ["harm", "identical", "scarce"],
  ["alarm", "pretend", "colleague"],
  ["on purpose", "overcome", "belong"],
  ["at random", "observe", "evidence"],
  ["shadow", "familiar", "hint"],
  ["crave", "generation", "willpower"],
  ["vague", "deny", "convinced"],
  ["limit", "ambition", "selfish"],
  ["reliability", "disaster", "absorb"],
  ["curious", "tap", "ancient"],
  ["flourish", "generosity", "reckless"],
  ["choke", "automatic", "anxious"],
  ["tangled", "dare", "essential"],
  ["detect", "blame", "tempting"],
  ["yeast", "sour", "trace"],
  ["ban", "offensive", "principle"],
  ["illusion", "focus on", "exposure"],
  ["reward", "measure", "afford"],
];

// How Emma moves the chat on to the day's read. Written out, since the model sometimes forgets to.
const READ_BRIDGES: string[] = [
  "You know, I keep thinking about Socrates in our article. He was wise because he knew that he didn't know. What's one thing you believe strongly, and what could change your mind?",
  "And our article says learning isn't the same as memorising. When did you memorise something without really understanding it?",
  "Now, our article said a better idea beats a faster machine. Which job at home or at work could you do in a smarter way?",
  "And our article says cooking may have helped to make us human. Which meal brings the people in your life together?",
  "So, that old ship in our article! They changed every plank. How are you different from the person you were five years ago?",
  "And our article asked if guessing is the same as knowing. What can you predict but not really explain?",
  "You know what I liked in our article? We send photos without knowing how it works. What do you use every day without understanding it?",
  "And our article says music plays with what we expect. Which song gives you chills, and when do you listen to it?",
  "I liked our article: some things are up to us and some aren't. What annoyed you this week, and which part was up to you?",
  "And our article says every program needs just three simple patterns. If your morning were a program, what would the steps be?",
  "So, our article! It says democracy needs people who can accept losing. When did you last lose a game or an argument, and how did it feel?",
  "And our article says AI can sound sure and still be wrong. When did you believe someone just because they sounded confident?",
  "Now I have to ask about our article: one person or five? What would you do with that lever, and why?",
  "And our article says people are often the weakest link in security. What strange message or call did you get that didn't feel right?",
  "You know, our article asked why we care so much about games. Which game or team do you care about, and what does it give you?",
  "And our article says good programmers test instead of guessing. When something breaks at home, what do you do first?",
  "I loved Plato's cave in our article, with people who only saw shadows. What did you believe for years until you saw the truth?",
  "And our article explains why we crave sugar, fat and salt. Which food is hardest for you to stop eating?",
  "So, our article asked if a machine can think. How do you feel about chatbots: do they understand us or just sound like it?",
  "And our article says power needs someone to check it. At home or at work, who makes the big decisions, and who can say no?",
  "Our article says big internet companies expect things to fail. What would cause you big problems if it stopped working tomorrow?",
  "And that dancing parrot in our article! It says moving together builds trust. When did you last dance or sing with other people?",
  "You know, Aristotle says happiness is something you do. What small thing do you do that makes your life better?",
  "And our article says thinking too much can make experts fail. What makes you nervous, and how do you calm down?",
  "So, our article says things fail when they get too complicated. What in your life is more complicated than it needs to be?",
  "And our article asked who is responsible when a machine gets it wrong. If an app gave you bad advice, who would you blame, and why?",
  "Our article made me hungry, with all that kimchi and fish sauce! Which fermented food do you eat, and who makes it best?",
  "And our article was about free speech. When someone says something you think is wrong, what do you usually do?",
  "You know, our article says we like things more when they come back again and again. Which song did you dislike at first but love now?",
  "And our article says a number can become more important than the goal. Which number do you check often, like steps or likes, and why?",
];

interface RecalledWord {
  word: string;
  question: string;
}

// Two words of each day's read that come back in later talks, each in a question that uses it. Written out, like the bridges.
// The last days have none or one: no talk comes after them to ask it in.
const RECALL_QUESTIONS: RecalledWord[][] = [
  [
    { word: "modest", question: "By the way, who do you know who is really good at something but very modest about it?" },
    { word: "fall apart", question: "Oh, my old hiking shoes are falling apart! What do you own that is falling apart but you still keep?" },
  ],
  [
    { word: "pattern", question: "You know, I see a pattern: I always eat more when I'm tired. What pattern do you see in your own days?" },
    {
      word: "assume",
      question: "Here's a funny one. I assumed the shop was open today and it wasn't! When did you assume something and get it wrong?",
    },
  ],
  [
    { word: "recipe", question: "By the way, I need a new recipe for the weekend. Which recipe do you know by heart?" },
    { word: "organise", question: "So, I organized my whole kitchen yesterday. What do you need to organize at home or at work?" },
  ],
  [
    { word: "raw", question: "Oh, a friend took me out for raw fish last night! What raw food do you like and what would you never try?" },
    { word: "ignore", question: "My phone never stops, so I ignore most messages. Which calls or messages do you usually ignore?" },
  ],
  [
    {
      word: "original",
      question: "You know, I like the original version of most films better. Which original song or film is better than the new one?",
    },
    { word: "identity", question: "Something I think about a lot: music is a big part of my identity. What is a big part of yours?" },
  ],
  [
    {
      word: "cycle",
      question: "I'm stuck in a cycle: I sleep late, then I need coffee, then I sleep late again! What cycle would you like to break?",
    },
    { word: "standard", question: "By the way, I went to a hotel with a really high standard. Where do you get food or service of a high standard?" },
  ],
  [
    { word: "complicated", question: "Oh, I tried a new board game and it was so complicated! What is too complicated for you to learn?" },
    { word: "layer", question: "It's cold here in Boston, so I wear three layers. How many layers do you wear when it's cold and what are they?" },
  ],
  [
    { word: "expectation", question: "You know, I saw a film that was better than my expectations. What was better than your expectations lately?" },
    { word: "delay", question: "My train had a long delay this morning. What do you do when there's a delay and you have to wait?" },
  ],
  [
    { word: "reputation", question: "By the way, I'm looking for a new café. Which place near you has a good reputation and why?" },
    { word: "judgement", question: "I trust my sister's judgment on almost everything. Whose judgment do you trust the most and why?" },
  ],
  [
    { word: "variety", question: "So, my week needs more variety. What do you do to add some variety to yours?" },
    {
      word: "otherwise",
      question: "I have to write everything down, otherwise I forget it. What do you have to do every day, otherwise things go wrong?",
    },
  ],
  [
    { word: "process", question: "You know, learning the piano was a slow process for me. What was a long process for you, but worth it?" },
    { word: "permanent", question: "My friend just got a permanent job and moved here. What would be your perfect permanent job?" },
  ],
  [
    { word: "confident", question: "Oh, I had to speak in front of fifty people today! When do you feel most confident?" },
    { word: "invent", question: "I once invented a silly excuse to miss a party. What excuse have you or a friend invented?" },
  ],
  [
    {
      word: "identical",
      question: "By the way, my neighbors are identical twins and I always mix them up! Who do people say you look or sound like?",
    },
    { word: "scarce", question: "Free time is scarce for me this month. What is scarce in your life right now?" },
  ],
  [
    { word: "pretend", question: "I'll be honest: sometimes I pretend to like my aunt's cooking. When do you pretend to like something?" },
    { word: "colleague", question: "So, I had lunch with a new colleague today. What makes someone a good colleague, do you think?" },
  ],
  [
    {
      word: "overcome",
      question: "You know, it took me years to overcome my fear of singing alone. Which fear did you overcome, or want to overcome?",
    },
    { word: "belong", question: "My hiking group is a place where I really belong. Where do you feel that you belong?" },
  ],
  [
    { word: "at random", question: "I picked a book at random last week and I loved it! What did you choose at random that turned out well?" },
    { word: "observe", question: "I love to sit in a café and observe people. Where do you like to sit and observe the world?" },
  ],
  [
    { word: "familiar", question: "Oh, I saw a familiar face on the bus today. Which song or smell feels familiar from when you were a child?" },
    { word: "hint", question: "My birthday is coming, so I'm dropping a few hints! What present would you hint at before yours?" },
  ],
  [
    { word: "generation", question: "My grandma's generation wrote long letters. What does the younger generation do differently from yours?" },
    { word: "willpower", question: "I don't have the willpower to stop eating cookies! What do you need a lot of willpower for?" },
  ],
  [
    { word: "vague", question: "You know, my friend's plans are always so vague! What vague plan do you have for this year?" },
    { word: "convinced", question: "I'm convinced that a short walk fixes everything. What small thing are you convinced really works?" },
  ],
  [
    { word: "ambition", question: "So, my ambition is to write one good song. What's a big ambition of yours?" },
    { word: "limit", question: "I have a limit of two coffees a day. What do you put a limit on and does it work?" },
  ],
  [
    { word: "disaster", question: "Oh, my last dinner party was a total disaster! What went wrong the last time you had a small disaster?" },
    { word: "absorb", question: "I can't absorb anything new after nine at night. When is the best time of day for you to absorb new things?" },
  ],
  [
    { word: "curious", question: "You know, I'm always curious about other people's jobs. What are you curious about these days?" },
    { word: "ancient", question: "I'd love to see an ancient city one day. Which ancient place have you visited, or would you like to visit?" },
  ],
  [
    { word: "generosity", question: "My neighbor brought me soup when I was ill. Such generosity! When did someone's generosity surprise you?" },
    {
      word: "reckless",
      question: "I once drove home in a snowstorm, which was a bit reckless! What reckless thing did you do when you were younger?",
    },
  ],
  [
    { word: "automatic", question: "My morning coffee is completely automatic now. Which habit is automatic for you?" },
    { word: "anxious", question: "I always get anxious before a flight. What helps you when you feel anxious?" },
  ],
  [
    { word: "essential", question: "So, music is essential for me on a long trip. What's essential for you when you travel?" },
    { word: "dare", question: "I'd never dare to jump out of a plane! What would you never dare to do?" },
  ],
  [
    { word: "tempting", question: "Oh, there's a bakery next to my work and it's so tempting! What do you find tempting when you're tired?" },
    { word: "blame", question: "When I'm late, I always blame the traffic. What do you usually blame when you're late?" },
  ],
  [{ word: "sour", question: "I put lemon on everything because I love sour food. Which sour food do you like, or what do you like instead?" }],
  [{ word: "principle", question: "You know, I never lie to friends. It's a matter of principle. What principle is important to you?" }],
];
// How many days later each of the two comes back.
const RECALL_AFTER_DAYS = [1, 3];

// The question in a day's talk that brings back a word from yesterday (0) or from three days ago (1).
export function getRecallQuestion(day: number, index: number): string | null {
  if (isRepeatDay(day)) return null;
  return RECALL_QUESTIONS[day - RECALL_AFTER_DAYS[index] - 1]?.[index]?.question ?? null;
}

// Emma's first line. By video, not by day: a learner can be on another video than the plan's.
const VIDEO_OPENINGS: Record<string, string> = {
  // How to Describe Yourself
  ovl9kM46r10: "Hey! So Bob is afraid of heights. I had no idea! What's one thing most people don't know about you?",
  // English Greetings
  amxeGGNwwzE: "Hey, how's it going? I just watched Bob's video on greetings. How do you usually say hi to your friends?",
  // How to Order Food at a Restaurant
  uUMPULuwdLI: "Hi! Bob ate pizza, a burger and donuts, all in one video. Now I'm hungry! What do you usually order when you eat out?",
  // Gifts and a trip to a jewelry store
  "8Ed5fcX_Yws": "Hey! Bob bought earrings for his daughter. So sweet! What's the best gift you ever gave someone?",
  // Common Small Talk Questions
  jciRPDMJ_ao: "Hi there! Bob says a day can be awful or awesome. So, how was your day?",
  // English You Will Hear at a Restaurant
  fx4Db7QD8yU: "Hey! I just watched Bob explain a whole restaurant visit. When did you last eat out, and what was it like?",
  // Daily Routine
  ecF1y2bI2T4: "Morning! Well, Bob's morning, anyway. He pressed snooze, just like me! What's the first thing you do when you wake up?",
  // Small Talk for Fridays and Mondays
  "cZcwcRgKK-o": "Hey! After Bob's video I have to ask it his way: how was your weekend?",
  // At a Hotel
  MYX7RVOf3Yc: "Hi! Bob's hotel had a pool and a free breakfast. I'd love that! What do you like most about staying in a hotel?",
  // Canadian Snacks
  NDwGlzf2B9s: "Hey! Ketchup chips! Bob loves his Canadian snacks, but I'm not so sure about that one. What snack do you always have at home?",
  // How and When to Talk to Strangers
  zsYrrKKmMZ0: "Hi! Bob makes talking to strangers look so easy. When did you last chat with someone you didn't know?",
  // At the Airport
  "43xsHPFMMOU": "Hey! That airport video made me want to fly somewhere. Where would you go if you had a ticket today?",
  // At the Shopping Mall
  HQUW4T0w2zY: "Hi! Bob showed us so many shops in that mall, and then he got a burger. Which shop do you always go into?",
  // 14 Ways to Answer "How's it going?"
  bOQZkKqtUXU: "Hey, how's it going? And after Bob's video, just saying fine isn't enough!",
  // How to Describe Being Sick
  cs5US0Tpi1A: "Hi! Poor Bob was sick for a week. What do you do to feel better when you're ill?",
  // Describing Location and Motion
  _UwT0tC5JTk: "Hey! Bob spent a whole video walking around a barrel. So let's try it: where are you now, and what's next to you?",
  // What Are You Up To?
  "4O8GbPwwSzg": "Hey, it's been a while! So, what are you up to these days?",
  // Clothing and How People Dress
  Do9ikN_NqtE: "Hi! I'm in my comfy clothes right now, just like Bob at home. What do you wear on a lazy day?",
  // At the Gym
  "8vuzfcVel6I": "Hey! Bob worked hard in that gym. I got tired just watching! How do you stay active?",
  // Talking About Towns and Cities
  KLnH1HHzaho: "Hi! Bob's video made me think about my street. It's so noisy! What's the area around your home like?",
  // Job Interview Questions
  "-AOQl94ZYn8": "Hey! Those interview questions make me nervous, even in a video. What would you say if someone asked about your strengths?",
  // At a Movie Theatre
  MqvCqskYor8: "Hi! Now I really want popcorn. What's the last movie you saw, and how was it?",
  // Talking About a Long Weekend
  DW_G5c7zXhM: "Hey! Three days off in a row, just like in Bob's video. What would you do with a long weekend?",
  // Phone Phrases
  u40ZKHC98k0: "Hello, can you hear me now? Just kidding, that's from Bob's video! Which do you like better, calling people or texting them?",
  // A Beautiful Spring Day
  rodSOxxpvcE: "Hi! Bob's farm looked so pretty, even with all that mud. What's your favourite time of year, and why?",
  // Ways to Say Thank You
  "D4Oi6OJSK-k": "Hey! Ten ways to say thank you, and I only ever use one. Who would you like to thank this week, and for what?",
  // How to Describe Places
  SmSRH7kpdYA: "Hi! That lake in Bob's video looked so quiet. Where do you go when you want some peace?",
  // 12 Phrases to Use at Work
  VvK6aZ61oxQ: "Hey! Bob is back at work after his break. What's the hardest part of going back for you?",
  // Ways to Wish Someone Well
  puIjSYTsDwo: "Hi! After Bob's video I sent my sister a good luck message. What do you say to a friend before a big test?",
  // Ways to Ask for Help
  J2t1Ncy6Yg0: "Hey! Bob knows nine ways to ask for help. When did you last ask someone for help?",
};

const OPENINGS = [
  "Hey! I just watched today's video too. What do you remember best from it?",
  "Hi! So, today's video. Which part did you like most, and why?",
];

const getQuote = (read: DailyRead, word: string) => {
  const sentences = read.blocks.flatMap((block) => (block.type === "p" ? (block.text.match(/[^.!?]+[.!?]+/g) ?? []) : []));
  return sentences.find((sentence) => isWordUsed(word, sentence))?.trim();
};

const getDetails = (word: string) => ({
  ipa: (ipa as Record<string, string>)[word] ?? "",
  ...(contexts as Record<string, Pick<PlanWord, "tone" | "when">>)[word],
});

// Ten words a day: four phrases from the video and the six words of the read. A video without phrases leaves the six.
export function getPlanWords(day: number, videoId: string | null): PlanWord[] {
  const read = READS[day - 1];
  const chosen = READ_WORDS[day - 1];
  const spoken = videoId ? (VIDEO_WORDS[videoId] ?? []) : [];
  const fromRead = [...read.words].sort((a, b) => Number(chosen.includes(b.word)) - Number(chosen.includes(a.word)));
  return [
    ...spoken.map((item) => ({ ...item, ...getDetails(item.word), from: "video" as const })),
    ...fromRead.map(({ word, meaning }) => ({
      word,
      meaning,
      ...READ_WORD_NOTES[word],
      ...getDetails(word),
      from: "article" as const,
      quote: getQuote(read, word),
    })),
  ];
}

export const PLAN_WORDS_ID = "plan-words";

// Read out by scripts/story-audio, each word once.
export function getPlanWordsNarration(): string[] {
  const spoken = Object.values(VIDEO_WORDS).flat();
  return [...new Set([...spoken, ...READS.slice(0, PLAN_DAYS).flatMap((read) => read.words)].map((item) => item.word))];
}

export function getPlanOpenings(day: number, videoId: string | null): string[] {
  const own = videoId ? VIDEO_OPENINGS[videoId] : undefined;
  const openings = own ? [own] : OPENINGS;
  return isRepeatDay(day) ? openings.map((line) => `It's Day ${day}! Let's have our first talk again. ${line}`) : openings;
}

export const getReadBridge = (day: number): string => READ_BRIDGES[day - 1];

// The day whose video, read and words the talk is about.
export const getPlanTalkTopicDay = (day: number) => (isRepeatDay(day) ? 1 : day);

// The scenes of the plan's talks are "day-1" to "day-30".
export const getPlanTalkSlug = (day: number) => `day-${day}`;

export function getPlanTalkDay(slug: string): number | null {
  const day = Number(/^day-(\d{1,2})$/.exec(slug)?.[1]);
  return day >= 1 && day <= PLAN_DAYS ? day : null;
}

export function getPlanTalkScene(slug: string): TalkScene | undefined {
  const day = getPlanTalkDay(slug);
  if (day === null) return undefined;
  return {
    slug: getPlanTalkSlug(day),
    title: `Day ${day}`,
    intro: "Emma watched the same video and read the same article as you. Tell her what you think and ask her things too.",
    brief:
      "You are the learner's friend and you are having a coffee together. You both watched the same video and read the same article today. You are from Boston, teach music, and like hiking and cooking; share a little of that sometimes.",
    openings: OPENINGS,
    isSmallTalk: true,
  };
}
