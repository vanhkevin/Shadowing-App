// What ties a day of the 30-day plan together: its words, and the small talk with Emma about its video and its read.
import { isWordUsed } from "@/lib/word-use";
import { PLAN_DAYS } from "./plan-ids";
import { READS, type DailyRead } from "./reads";
import type { TalkScene } from "./talk-scenes";

export interface PlanWord {
  word: string;
  meaning: string;
  example: string;
}

// The words of each day's read that are easiest to use in a chat.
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

interface VideoTalk {
  // Emma's first line.
  opening: string;
  // Three phrases said in the video.
  words: PlanWord[];
}

const phrase = (word: string, meaning: string, example: string): PlanWord => ({ word, meaning, example });

// By video, not by day: a learner can be on another video than the plan's. A video without an entry gets a general
// first line and three more words from the read.
const VIDEO_TALKS: Record<string, VideoTalk> = {
  // How to Describe Yourself
  ovl9kM46r10: {
    opening: "Hey! So Bob is afraid of heights. I had no idea! What's one thing most people don't know about you?",
    words: [
      phrase("afraid of", "feeling fear about something", "I'm afraid of heights, so I never look down."),
      phrase("grow up", "live somewhere as a child, until you are an adult", "I grew up in a small town by the sea."),
      phrase("middle child", "a child with both older and younger brothers or sisters", "I'm the middle child, so I'm good at sharing."),
    ],
  },
  // English Greetings
  amxeGGNwwzE: {
    opening: "Hey, how's it going? I just watched Bob's video on greetings. How do you usually say hi to your friends?",
    words: [
      phrase("how's it going", "a friendly way to ask how someone is", "Hey, how's it going? I haven't seen you all week."),
      phrase("what's up", "an informal way to ask what someone is doing", "Hi! What's up? Are you busy?"),
      phrase("not much", "nothing special is happening", "Not much. I'm just making dinner."),
    ],
  },
  // How to Order Food at a Restaurant
  uUMPULuwdLI: {
    opening: "Hi! Bob ate pizza, a burger and donuts, all in one video. Now I'm hungry! What do you usually order when you eat out?",
    words: [
      phrase("I'll have", "what you say to choose your food or drink", "I'll have the chicken soup, please."),
      phrase("could I get", "a polite way to ask for something in a shop or café", "Could I get two coffees, please?"),
      phrase("for here", "to eat inside, not to take away", "A coffee for here, please."),
    ],
  },
  // Gifts and a trip to a jewelry store
  "8Ed5fcX_Yws": {
    opening: "Hey! Bob bought earrings for his daughter. So sweet! What's the best gift you ever gave someone?",
    words: [
      phrase("pay attention", "listen or watch carefully", "Pay attention when friends say what they like."),
      phrase("figure out", "find the answer after thinking", "I can't figure out what to buy for my dad."),
      phrase("wrap", "cover a gift with paper", "I wrap every gift in blue paper."),
    ],
  },
  // Common Small Talk Questions
  jciRPDMJ_ao: {
    opening: "Hi there! Bob says a day can be awful or awesome. So, how was your day?",
    words: [
      phrase("awful", "very bad", "The traffic was awful this morning."),
      phrase("gorgeous", "very beautiful", "The weather is gorgeous today."),
      phrase("disappointing", "not as good as you hoped", "The end of the film was disappointing."),
    ],
  },
  // English You Will Hear at a Restaurant
  fx4Db7QD8yU: {
    opening: "Hey! I just watched Bob explain a whole restaurant visit. When did you last eat out, and what was it like?",
    words: [
      phrase("ready to order", "sure about what you want to eat", "Give us a minute. We're not ready to order yet."),
      phrase("enjoy your meal", "what you say to someone who is starting to eat", "Here's your soup. Enjoy your meal!"),
      phrase("bill", "the paper that says how much you must pay", "Could we have the bill, please?"),
    ],
  },
  // Daily Routine
  ecF1y2bI2T4: {
    opening: "Morning! Well, Bob's morning, anyway. He pressed snooze, just like me! What's the first thing you do when you wake up?",
    words: [
      phrase("snooze", "the button that lets you sleep a few minutes more", "I press snooze three times every morning."),
      phrase("make the bed", "put the sheets and pillows in order", "I always make the bed before breakfast."),
      phrase("get dressed", "put on your clothes", "I get dressed in five minutes."),
    ],
  },
  // Small Talk for Fridays and Mondays
  "cZcwcRgKK-o": {
    opening: "Hey! After Bob's video I have to ask it his way: how was your weekend?",
    words: [
      phrase("catch a game", "watch a sports match", "We're going to catch a game on Saturday."),
      phrase("did you hear about", "a way to start talking about some news", "Did you hear about the new café?"),
      phrase("any plans", "a short way to ask what someone will do", "Any plans for the weekend?"),
    ],
  },
  // At a Hotel
  MYX7RVOf3Yc: {
    opening: "Hi! Bob's hotel had a pool and a free breakfast. I'd love that! What do you like most about staying in a hotel?",
    words: [
      phrase("check in", "say you have arrived at a hotel and get your key", "We can check in after two o'clock."),
      phrase("complimentary", "free, given to guests as something extra", "Breakfast is complimentary at this hotel."),
      phrase("vending machine", "a machine that sells snacks and drinks", "I got some water from the vending machine."),
    ],
  },
  // Canadian Snacks
  NDwGlzf2B9s: {
    opening: "Hey! Ketchup chips! Bob loves his Canadian snacks, but I'm not so sure about that one. What snack do you always have at home?",
    words: [
      phrase("in a pinch", "when there is nothing better", "Crackers will do for dinner in a pinch."),
      phrase("cup of tea", "something you like, mostly used with not", "Very sweet snacks are not my cup of tea."),
      phrase("flavour", "the taste of a food or drink", "My favourite flavour is vanilla."),
    ],
  },
  // How and When to Talk to Strangers
  zsYrrKKmMZ0: {
    opening: "Hi! Bob makes talking to strangers look so easy. When did you last chat with someone you didn't know?",
    words: [
      phrase("excuse me", "polite words to get someone's attention", "Excuse me, is this seat free?"),
      phrase("in line", "standing with others and waiting for your turn", "We talked while we waited in line."),
      phrase("stranger", "a person you don't know", "A stranger helped me with my bags."),
    ],
  },
  // At the Airport
  "43xsHPFMMOU": {
    opening: "Hey! That airport video made me want to fly somewhere. Where would you go if you had a ticket today?",
    words: [
      phrase("drop off", "take someone to a place and leave them there", "My brother will drop me off at the airport."),
      phrase("pick up", "go and get someone from a place", "Can you pick me up at six?"),
      phrase("boarding pass", "the card you need to get on a plane", "I have my boarding pass on my phone."),
    ],
  },
  // At the Shopping Mall
  HQUW4T0w2zY: {
    opening: "Hi! Bob showed us so many shops in that mall, and then he got a burger. Which shop do you always go into?",
    words: [
      phrase("go shopping", "visit shops to buy things", "I go shopping with my sister once a month."),
      phrase("grab", "get something quickly", "Let's grab some lunch first."),
      phrase("food court", "the part of a mall with many places to eat", "We met at the food court at noon."),
    ],
  },
  // 14 Ways to Answer "How's it going?"
  bOQZkKqtUXU: {
    opening: "Hey, how's it going? And after Bob's video, just saying fine isn't enough!",
    words: [
      phrase("can't complain", "things are fine", "Work is busy, but I can't complain."),
      phrase("same old, same old", "nothing has changed", "How's work? Oh, same old, same old."),
      phrase("one thing after another", "many problems, each soon after the last", "Today was just one thing after another."),
    ],
  },
  // How to Describe Being Sick
  cs5US0Tpi1A: {
    opening: "Hi! Poor Bob was sick for a week. What do you do to feel better when you're ill?",
    words: [
      phrase("under the weather", "a little sick", "I feel a bit under the weather today."),
      phrase("sick day", "a day off work because you are ill", "I took a sick day on Monday."),
      phrase("take it easy", "rest and not do much", "The doctor told me to take it easy."),
    ],
  },
  // Describing Location and Motion
  _UwT0tC5JTk: {
    opening: "Hey! Bob spent a whole video walking around a barrel. So let's try it: where are you now, and what's next to you?",
    words: [
      phrase("next to", "beside", "There's a small park next to my house."),
      phrase("upside down", "with the top part at the bottom", "You're holding the map upside down."),
      phrase("in front of", "before something, not behind it", "A big tree stands in front of our window."),
    ],
  },
  // What Are You Up To?
  "4O8GbPwwSzg": {
    opening: "Hey, it's been a while! So, what are you up to these days?",
    words: [
      phrase("these days", "now, in this part of your life", "I'm really busy these days."),
      phrase("lately", "in the last few days or weeks", "I've been cooking a lot lately."),
      phrase("up to", "doing, in a question about what someone does", "What are you up to tonight?"),
    ],
  },
  // Clothing and How People Dress
  Do9ikN_NqtE: {
    opening: "Hi! I'm in my comfy clothes right now, just like Bob at home. What do you wear on a lazy day?",
    words: [
      phrase("overdressed", "wearing clothes that are too smart for the place", "I wore a suit and felt overdressed."),
      phrase("comfy", "comfortable, in an informal way", "I change into comfy clothes after work."),
      phrase("layers", "clothes worn one over another", "Wear layers, because it gets cold at night."),
    ],
  },
  // At the Gym
  "8vuzfcVel6I": {
    opening: "Hey! Bob worked hard in that gym. I got tired just watching! How do you stay active?",
    words: [
      phrase("in shape", "healthy and fit", "I run to stay in shape."),
      phrase("warm up", "do light exercise before the hard part", "I warm up for five minutes first."),
      phrase("work out", "do exercise to get fit", "I work out twice a week."),
    ],
  },
  // Talking About Towns and Cities
  KLnH1HHzaho: {
    opening: "Hi! Bob's video made me think about my street. It's so noisy! What's the area around your home like?",
    words: [
      phrase("busy street", "a street with a lot of traffic", "I live on a busy street, so I close the windows."),
      phrase("green space", "an area with grass and trees", "My city needs more green space."),
      phrase("parking lot", "a place where people leave their cars", "The parking lot is full on Saturdays."),
    ],
  },
  // Job Interview Questions
  "-AOQl94ZYn8": {
    opening: "Hey! Those interview questions make me nervous, even in a video. What would you say if someone asked about your strengths?",
    words: [
      phrase("strength", "something you are good at", "My biggest strength is staying calm."),
      phrase("weakness", "something you are not good at", "My weakness is that I say yes to everything."),
      phrase("motivate", "make someone want to work hard", "Good teammates motivate me."),
    ],
  },
  // At a Movie Theatre
  MqvCqskYor8: {
    opening: "Hi! Now I really want popcorn. What's the last movie you saw, and how was it?",
    words: [
      phrase("see a movie", "watch a film, mostly in a movie theatre", "Let's see a movie on Friday."),
      phrase("horror", "films made to scare you", "I can't sleep after a horror movie."),
      phrase("snack bar", "a place that sells small things to eat and drink", "I always stop at the snack bar first."),
    ],
  },
  // Talking About a Long Weekend
  DW_G5c7zXhM: {
    opening: "Hey! Three days off in a row, just like in Bob's video. What would you do with a long weekend?",
    words: [
      phrase("long weekend", "a weekend with one extra day off", "We went to the beach on the long weekend."),
      phrase("day off", "a day when you don't work", "Friday is my day off."),
      phrase("personal day", "a day off you take for your own reasons", "I took a personal day to move house."),
    ],
  },
  // Phone Phrases
  u40ZKHC98k0: {
    opening: "Hello, can you hear me now? Just kidding, that's from Bob's video! Which do you like better, calling people or texting them?",
    words: [
      phrase("cutting out", "when the sound on a call stops and starts", "You're cutting out. Can you say that again?"),
      phrase("bad connection", "a call or internet link that doesn't work well", "Sorry, we have a bad connection."),
      phrase("gotta go", "have to leave, in very informal English", "I gotta go. Talk to you later!"),
    ],
  },
  // A Beautiful Spring Day
  rodSOxxpvcE: {
    opening: "Hi! Bob's farm looked so pretty, even with all that mud. What's your favourite time of year, and why?",
    words: [
      phrase("look forward to", "feel happy about something that will happen", "I look forward to the summer holidays."),
      phrase("clean up", "make a place tidy", "We clean up the garden every spring."),
      phrase("puddle", "a small pool of water after rain", "My dog jumps into every puddle."),
    ],
  },
  // Ways to Say Thank You
  "D4Oi6OJSK-k": {
    opening: "Hey! Ten ways to say thank you, and I only ever use one. Who would you like to thank this week, and for what?",
    words: [
      phrase("thanks a lot", "a warm way to say thank you", "Thanks a lot for your help."),
      phrase("grateful", "feeling thankful", "I'm grateful for my family."),
      phrase("thanks a bunch", "a friendly, informal thank you", "Thanks a bunch for the ride!"),
    ],
  },
  // How to Describe Places
  SmSRH7kpdYA: {
    opening: "Hi! That lake in Bob's video looked so quiet. Where do you go when you want some peace?",
    words: [
      phrase("around the corner", "very near", "There's a bakery just around the corner."),
      phrase("off the beaten path", "in a place where few people go", "We found a beach off the beaten path."),
      phrase("middle of nowhere", "a place far from any town", "The hotel was in the middle of nowhere."),
    ],
  },
  // 12 Phrases to Use at Work
  VvK6aZ61oxQ: {
    opening: "Hey! Bob is back at work after his break. What's the hardest part of going back for you?",
    words: [
      phrase("back at it", "working again after a break", "The holiday is over, so I'm back at it."),
      phrase("get down to business", "start the real work", "Let's have a coffee, then get down to business."),
      phrase("go the extra mile", "do more than people expect", "Our teacher always goes the extra mile."),
    ],
  },
  // Ways to Wish Someone Well
  puIjSYTsDwo: {
    opening: "Hi! After Bob's video I sent my sister a good luck message. What do you say to a friend before a big test?",
    words: [
      phrase("all the best", "a kind way to wish someone success", "All the best with your new job!"),
      phrase("good luck", "I hope things go well for you", "Good luck with your exam tomorrow."),
      phrase("thinking of you", "kind words for a friend in a hard time", "I'll be thinking of you on Monday."),
    ],
  },
  // Ways to Ask for Help
  J2t1Ncy6Yg0: {
    opening: "Hey! Bob knows nine ways to ask for help. When did you last ask someone for help?",
    words: [
      phrase("give me a hand", "help me", "Can you give me a hand with this box?"),
      phrase("could use", "would be happy to have", "I could use a little help here."),
      phrase("able to", "can do something", "Would you be able to help me move?"),
    ],
  },
};

const OPENINGS = [
  "Hey! I just watched today's video too. What do you remember best from it?",
  "Hi! So, today's video. Which part did you like most, and why?",
];

export const WORDS_PER_DAY = 6;

const getExample = (read: DailyRead, word: string) => {
  const sentences = read.blocks.flatMap((block) => (block.type === "p" ? (block.text.match(/[^.!?]+[.!?]+/g) ?? []) : []));
  return sentences.find((sentence) => isWordUsed(word, sentence))?.trim() ?? "";
};

// Six words a day: three phrases from the video and three words from the read, or six from the read.
export function getPlanWords(day: number, videoId: string | null): PlanWord[] {
  const read = READS[day - 1];
  const chosen = READ_WORDS[day - 1];
  const spoken = videoId ? (VIDEO_TALKS[videoId]?.words ?? []) : [];
  const fromRead = [...read.words].sort((a, b) => Number(chosen.includes(b.word)) - Number(chosen.includes(a.word)));
  return [...spoken, ...fromRead.slice(0, WORDS_PER_DAY - spoken.length).map((item) => ({ ...item, example: getExample(read, item.word) }))];
}

export const PLAN_WORDS_ID = "plan-words";

// Read out by scripts/story-audio, each word once.
export function getPlanWordsNarration(): string[] {
  const spoken = Object.values(VIDEO_TALKS).flatMap((talk) => talk.words);
  return [...new Set([...spoken, ...READS.slice(0, PLAN_DAYS).flatMap((read) => read.words)].map((item) => item.word))];
}

export function getPlanOpenings(videoId: string | null): string[] {
  const own = videoId ? VIDEO_TALKS[videoId] : undefined;
  return own ? [own.opening] : OPENINGS;
}

export const getReadBridge = (day: number): string => READ_BRIDGES[day - 1];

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
