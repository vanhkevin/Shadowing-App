// Phrase clips: short everyday phrases (A2-B1), each heard on its own and then in a two-line chat. The audio is
// made with Kokoro by scripts/phrase-audio/generate_phrases.py into public/phrases/, with each word's time in
// timings.json. A line must contain its clip's phrase word for word, so the quick check can blank it out.
import timings from "./timings.json";

export interface PhraseLine {
  speaker: "A" | "B";
  text: string;
}

export interface Phrase {
  id: string;
  theme: PhraseThemeId;
  phrase: string;
  meaning: string;
  lines: [PhraseLine, PhraseLine];
}

// Seconds: where each part (the phrase, then each line) starts and ends, with the time of each of its words.
export interface PhraseSegment {
  start: number;
  end: number;
  // [start, end] of each word.
  words: number[][];
}

// One photo per theme from Wikimedia Commons, cropped to 16:9 in public/phrases/themes/.
const theme = (id: string, title: string, imageAlt: string, credit: string) => ({ id, title, image: `/phrases/themes/${id}.webp`, imageAlt, credit });

export const PHRASE_THEMES = [
  theme("meeting", "Meeting people", "Two people shaking hands", "San Diego Air & Space Museum Archives, Public domain"),
  theme("small-talk", "Small talk", "People chatting at tables in a garden café", "Acabashi, CC BY-SA 4.0"),
  theme("work", "At work", "An open-plan office with rows of desks", "Mojmir Churavy, CC0"),
  theme("teamwork", "Working with others", "A team talking in front of a whiteboard", "Fabrice Florin and Aaron Arcos, CC BY-SA 3.0"),
  theme("shopping", "Shopping", "Colourful shirts on rails in a clothes shop", "Steffen Mokosch, CC BY-SA 4.0"),
  theme("eating-out", "Eating out", "A restaurant room with tables set for dinner", "Basile Morin, CC BY-SA 4.0"),
  theme("getting-around", "Getting around", "People waiting at a city bus stop in Helsinki", "Petri Sipilä, CC BY 4.0"),
  theme("plans", "Plans and invitations", "A wall calendar with one day marked", "Claudio Elias, Public domain"),
  theme("feelings", "Feelings", "Two friends sitting on a wooden dock by a lake", "Alex Bellink, CC BY 2.0"),
  theme("problems", "Problems and help", "A person fixing a small device at a workbench", "Shixart1985, CC BY 2.0"),
  theme("phone", "Phone and messages", "People looking at their phones on a train platform", "Rawpixel.com, CC0"),
  theme("opinions", "Opinions", "A small group talking around a table", "Wikimedia Bangladesh, CC BY-SA 4.0"),
] as const;

export type PhraseThemeId = (typeof PHRASE_THEMES)[number]["id"];

const chat = (a: string, b: string): [PhraseLine, PhraseLine] => [
  { speaker: "A", text: a },
  { speaker: "B", text: b },
];

const RAW: Omit<Phrase, "id">[] = [
  // Meeting people
  {
    theme: "meeting",
    phrase: "Nice to meet you",
    meaning: "A friendly thing to say when you meet someone for the first time.",
    lines: chat("Hi, I'm Sam. I just joined the team.", "Nice to meet you, Sam. I'm Lan."),
  },
  {
    theme: "meeting",
    phrase: "What do you do?",
    meaning: "A common way to ask about someone's job.",
    lines: chat("So, what do you do?", "I'm a nurse. I work at the hospital in town."),
  },
  {
    theme: "meeting",
    phrase: "How do you know",
    meaning: "Asks how someone met a person you both know.",
    lines: chat("How do you know Mia?", "We went to university together."),
  },
  {
    theme: "meeting",
    phrase: "I've heard a lot about you",
    meaning: "Friends have told me about you before, so I feel I know you a little.",
    lines: chat("This is my sister, Kim.", "Hi Kim! I've heard a lot about you."),
  },
  {
    theme: "meeting",
    phrase: "Let's keep in touch",
    meaning: "Let's talk or write to each other after today.",
    lines: chat("It was great to see you again.", "You too. Let's keep in touch."),
  },
  // Small talk
  {
    theme: "small-talk",
    phrase: "How's it going?",
    meaning: "An easy way to say hello and ask how someone is.",
    lines: chat("Hey, how's it going?", "Not bad, thanks. Busy week, but good."),
  },
  {
    theme: "small-talk",
    phrase: "Any plans for the weekend?",
    meaning: "A short question about what someone will do on Saturday and Sunday.",
    lines: chat("Any plans for the weekend?", "Nothing big. I might just stay home and relax."),
  },
  {
    theme: "small-talk",
    phrase: "It's been ages",
    meaning: "It has been a very long time since we last met.",
    lines: chat("Oh wow, it's been ages!", "I know! How have you been?"),
  },
  {
    theme: "small-talk",
    phrase: "It's freezing today",
    meaning: "It is very cold today.",
    lines: chat("It's freezing today, isn't it?", "It really is. I should have worn a thicker coat."),
  },
  {
    theme: "small-talk",
    phrase: "How was your weekend?",
    meaning: "A friendly Monday question about someone's days off.",
    lines: chat("How was your weekend?", "Really nice. We went to the beach on Sunday."),
  },
  // At work
  {
    theme: "work",
    phrase: "I'm running late",
    meaning: "I will arrive later than I planned.",
    lines: chat("Sorry, I'm running late. The traffic is terrible.", "No problem. We'll wait for you."),
  },
  {
    theme: "work",
    phrase: "give me a hand",
    meaning: "Help me with something, usually something physical.",
    lines: chat("Could you give me a hand with these boxes?", "Sure. Where do they go?"),
  },
  {
    theme: "work",
    phrase: "I'll get back to you",
    meaning: "I will answer you later, when I know more.",
    lines: chat("Can you finish the report by Friday?", "Let me check my schedule. I'll get back to you this afternoon."),
  },
  {
    theme: "work",
    phrase: "I'm snowed under",
    meaning: "I have far too much work right now.",
    lines: chat("Do you want to grab lunch?", "I'd love to, but I'm snowed under today."),
  },
  {
    theme: "work",
    phrase: "Let's call it a day",
    meaning: "Let's stop working for today.",
    lines: chat("It's almost seven o'clock.", "You're right. Let's call it a day."),
  },
  // Working with others
  {
    theme: "teamwork",
    phrase: "Does that make sense?",
    meaning: "Is what I said clear to you?",
    lines: chat("We send the files first, then the bill. Does that make sense?", "Yes, that's clear. Thanks."),
  },
  {
    theme: "teamwork",
    phrase: "Can I ask a quick question?",
    meaning: "A polite way to start a short question when someone is busy.",
    lines: chat("Sorry to bother you. Can I ask a quick question?", "Of course. What is it?"),
  },
  {
    theme: "teamwork",
    phrase: "Let me know if you need anything",
    meaning: "Tell me if I can help you with something.",
    lines: chat("Thanks for showing me around.", "No problem. Let me know if you need anything."),
  },
  {
    theme: "teamwork",
    phrase: "That works for me",
    meaning: "That time or plan is fine for me.",
    lines: chat("How about Tuesday at ten?", "That works for me."),
  },
  {
    theme: "teamwork",
    phrase: "Keep me posted",
    meaning: "Tell me any news as soon as it happens.",
    lines: chat("The client hasn't replied yet.", "Okay. Keep me posted."),
  },
  // Shopping
  {
    theme: "shopping",
    phrase: "I'm just looking",
    meaning: "I don't need help. I'm only looking at things for now.",
    lines: chat("Can I help you find anything?", "No thanks, I'm just looking."),
  },
  {
    theme: "shopping",
    phrase: "in a smaller size",
    meaning: "The same thing, but a size down.",
    lines: chat("Do you have this in a smaller size?", "Let me check in the back for you."),
  },
  {
    theme: "shopping",
    phrase: "Can I pay by card?",
    meaning: "Asks if you can pay with a bank card instead of cash.",
    lines: chat("Can I pay by card?", "Yes, just tap it here."),
  },
  {
    theme: "shopping",
    phrase: "it's a bit pricey",
    meaning: "It costs a little too much.",
    lines: chat("What do you think of this jacket?", "I like it, but it's a bit pricey."),
  },
  {
    theme: "shopping",
    phrase: "I'll take it",
    meaning: "I will buy it.",
    lines: chat("This one is on sale today.", "Great, I'll take it."),
  },
  // Eating out
  {
    theme: "eating-out",
    phrase: "A table for two, please",
    meaning: "Asks for a table for two people in a restaurant.",
    lines: chat("Good evening. Do you have a booking?", "No, we don't. A table for two, please."),
  },
  {
    theme: "eating-out",
    phrase: "What do you recommend?",
    meaning: "Asks which dish someone thinks is best.",
    lines: chat("What do you recommend?", "The fish curry is very popular here."),
  },
  {
    theme: "eating-out",
    phrase: "I'm allergic to nuts",
    meaning: "Eating nuts makes me ill.",
    lines: chat("Is there anything you can't eat?", "Yes, I'm allergic to nuts."),
  },
  {
    theme: "eating-out",
    phrase: "Could we have the bill, please?",
    meaning: "Asks the waiter for the paper that shows how much to pay.",
    lines: chat("Could we have the bill, please?", "Of course. I'll bring it right over."),
  },
  {
    theme: "eating-out",
    phrase: "It's on me",
    meaning: "I will pay for it.",
    lines: chat("How much do I owe you?", "Nothing. It's on me tonight."),
  },
  // Getting around
  {
    theme: "getting-around",
    phrase: "how do I get to",
    meaning: "Asks for the way to a place.",
    lines: chat("Excuse me, how do I get to the train station?", "Go straight on and turn left at the bank."),
  },
  {
    theme: "getting-around",
    phrase: "Is this seat taken?",
    meaning: "Asks if anyone is sitting here already.",
    lines: chat("Is this seat taken?", "No, go ahead."),
  },
  {
    theme: "getting-around",
    phrase: "I missed my bus",
    meaning: "The bus left before I got to the stop.",
    lines: chat("Why are you so late?", "I missed my bus, so I had to walk."),
  },
  {
    theme: "getting-around",
    phrase: "drop me off here",
    meaning: "Stop the car here so I can get out.",
    lines: chat("Could you drop me off here, please?", "Sure. That's twelve dollars."),
  },
  {
    theme: "getting-around",
    phrase: "It's within walking distance",
    meaning: "It is close enough to walk there.",
    lines: chat("Should we take a taxi to the museum?", "No need. It's within walking distance."),
  },
  // Plans and invitations
  {
    theme: "plans",
    phrase: "Are you free on Saturday?",
    meaning: "Asks if someone has time on Saturday.",
    lines: chat("Are you free on Saturday?", "I think so. What's the plan?"),
  },
  {
    theme: "plans",
    phrase: "Do you fancy a coffee",
    meaning: "Would you like to have a coffee with me?",
    lines: chat("Do you fancy a coffee after work?", "Sounds great. Where should we go?"),
  },
  {
    theme: "plans",
    phrase: "I'm afraid I can't make it",
    meaning: "A polite way to say: sorry, I can't come.",
    lines: chat("Are you coming to the party tonight?", "I'm afraid I can't make it. I have to work."),
  },
  {
    theme: "plans",
    phrase: "Maybe another time",
    meaning: "We can do it on a different day.",
    lines: chat("I'm sorry I can't come this week.", "Don't worry. Maybe another time."),
  },
  {
    theme: "plans",
    phrase: "Let's play it by ear",
    meaning: "Let's decide later, when we know more.",
    lines: chat("Should we go to the beach or the park?", "Let's play it by ear and see what the weather is like."),
  },
  // Feelings
  {
    theme: "feelings",
    phrase: "I'm really looking forward to it",
    meaning: "I'm happy and excited about something that will happen soon.",
    lines: chat("Your trip is next week, right?", "Yes! I'm really looking forward to it."),
  },
  {
    theme: "feelings",
    phrase: "I'm a bit nervous",
    meaning: "I feel a little worried about something.",
    lines: chat("How do you feel about the interview?", "I'm a bit nervous, but I'm ready."),
  },
  {
    theme: "feelings",
    phrase: "That's a relief",
    meaning: "I'm glad a worry is over.",
    lines: chat("Good news. The test results are fine.", "Oh, that's a relief!"),
  },
  {
    theme: "feelings",
    phrase: "I'm fed up with",
    meaning: "I'm tired of something and it annoys me.",
    lines: chat("I'm fed up with the noise from next door.", "Maybe you should talk to them about it."),
  },
  {
    theme: "feelings",
    phrase: "It made my day",
    meaning: "It made me very happy today.",
    lines: chat("Did you like the card from the kids?", "I loved it. It made my day."),
  },
  // Problems and help
  {
    theme: "problems",
    phrase: "Something's wrong with",
    meaning: "There is a problem with something.",
    lines: chat("Something's wrong with my laptop. It won't turn on.", "Have you tried charging it?"),
  },
  {
    theme: "problems",
    phrase: "Do you mind if I",
    meaning: "A polite way to ask if you can do something.",
    lines: chat("Do you mind if I open the window?", "Not at all. It's warm in here."),
  },
  {
    theme: "problems",
    phrase: "No worries",
    meaning: "It's fine. Don't feel bad about it.",
    lines: chat("Sorry, I forgot to bring your book.", "No worries. You can bring it next time."),
  },
  {
    theme: "problems",
    phrase: "I'll sort it out",
    meaning: "I will fix the problem.",
    lines: chat("The printer is stuck again.", "Leave it with me. I'll sort it out."),
  },
  {
    theme: "problems",
    phrase: "Never mind",
    meaning: "Forget it. It isn't important.",
    lines: chat("Sorry, what did you say?", "Never mind. It wasn't important."),
  },
  // Phone and messages
  {
    theme: "phone",
    phrase: "you're breaking up",
    meaning: "Your voice keeps cutting out on the call.",
    lines: chat("Hello? Are you still there?", "Yes, but you're breaking up. I'll call you back."),
  },
  {
    theme: "phone",
    phrase: "Can I take a message?",
    meaning: "Offers to pass on what the caller wants to say.",
    lines: chat("Hi, is Alex there?", "Sorry, Alex is out right now. Can I take a message?"),
  },
  {
    theme: "phone",
    phrase: "I'll text you",
    meaning: "I will send you a message on my phone.",
    lines: chat("What time should we meet?", "I'm not sure yet. I'll text you later."),
  },
  {
    theme: "phone",
    phrase: "wrong number",
    meaning: "You called the wrong person by mistake.",
    lines: chat("Hi, is this the pizza place?", "Sorry, you have the wrong number."),
  },
  {
    theme: "phone",
    phrase: "Hold on a second",
    meaning: "Please wait a moment.",
    lines: chat("Can you give me your address?", "Hold on a second. Let me find a pen."),
  },
  // Opinions
  {
    theme: "opinions",
    phrase: "I totally agree",
    meaning: "I think exactly the same.",
    lines: chat("This city needs more parks.", "I totally agree."),
  },
  {
    theme: "opinions",
    phrase: "I see what you mean, but",
    meaning: "I understand your idea, but I think a little differently.",
    lines: chat("We should leave at six to miss the traffic.", "I see what you mean, but that's too early for me."),
  },
  {
    theme: "opinions",
    phrase: "It depends",
    meaning: "The answer changes with the situation.",
    lines: chat("Is it better to rent or buy a flat?", "It depends on how long you want to stay."),
  },
  {
    theme: "opinions",
    phrase: "If you ask me",
    meaning: "In my opinion.",
    lines: chat("If you ask me, the old design was better.", "Really? I like the new one."),
  },
  {
    theme: "opinions",
    phrase: "Fair enough",
    meaning: "That's a good reason. I accept it.",
    lines: chat("I can't come because my mum is ill.", "Fair enough. I hope your mum feels better soon."),
  },
];

export const PHRASES: Phrase[] = RAW.map((phrase, i) => ({ ...phrase, id: `phrase-${String(i + 1).padStart(3, "0")}` }));

const TIMINGS = timings as Record<string, PhraseSegment[]>;

// The phrase, then each line; empty until the audio is generated.
export function getPhraseSegments(id: string): PhraseSegment[] {
  return TIMINGS[id] ?? [];
}

export function getPhraseAudioUrl(id: string): string {
  return `/phrases/${id}.mp3`;
}

export function getPhraseThemeTitle(id: PhraseThemeId): string {
  return PHRASE_THEMES.find((theme) => theme.id === id)?.title ?? "";
}
