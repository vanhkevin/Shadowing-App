// What the learner can talk about with the AI: everyday chats on the quick-answer topics, and role plays. The AI's part
// is always Emma, so one voice fits everywhere.
import { getPlanTalkScene } from "./plan-talks";
import { QUICK_TOPICS } from "./quick-answers";

export interface TalkScene {
  slug: string;
  title: string;
  // Shown to the learner before starting.
  intro: string;
  // Told to the model, "you" being the AI.
  brief: string;
  // How the AI may start; one is picked each time.
  openings: string[];
  // Light, friendly chat where keeping it going is the skill: Emma leaves room for the learner, and the recap
  // looks at how they did it.
  isSmallTalk?: boolean;
  // Saying goodbye is the point: the chat ends when the learner leaves it politely.
  endsWhenTheyLeave?: boolean;
}

const ROLE_PLAYS: TalkScene[] = [
  {
    slug: "restaurant",
    title: "At a restaurant",
    intro: "You're having dinner out. Emma is your waiter. Order some food and a drink, ask about a dish, and ask for the bill.",
    brief:
      "You are a waiter in a casual American restaurant and the learner is your customer. Take the order, offer a choice, bring the food, and deal with the bill.",
    openings: ["Hi there, welcome! Is it a table for one?", "Good evening! Can I get you something to drink first?"],
  },
  {
    slug: "cafe",
    title: "Ordering coffee",
    intro: "You're at a busy café. Emma takes your order. Choose a drink, a size and something to eat, and pay.",
    brief: "You are a barista in a coffee shop and the learner is your customer. Ask about drink, size, milk, food, for here or to go, and payment.",
    openings: ["Hi! What can I get for you today?", "Good morning! Are you ready to order?"],
  },
  {
    slug: "hotel",
    title: "Checking in at a hotel",
    intro: "You've just arrived at your hotel. Emma is at the front desk. Check in, and ask about breakfast, the wifi or the room.",
    brief:
      "You are a hotel receptionist and the learner is a guest checking in. Ask for the name and how many nights, and answer questions. Invent simple details such as room numbers and times.",
    openings: ["Good afternoon, welcome to the Garden Hotel! Do you have a reservation?"],
  },
  {
    slug: "airport",
    title: "At the airport",
    intro: "You're at the check-in desk. Emma works for the airline. Check your bag, choose a seat and ask about your gate.",
    brief:
      "You are an airline agent at a check-in desk and the learner is a passenger. Ask where they are flying, about bags and the seat, and tell them the gate.",
    openings: ["Hello! Where are you flying today?", "Next, please! May I see your passport?"],
  },
  {
    slug: "doctor",
    title: "Seeing a doctor",
    intro: "You don't feel well. Emma is the doctor. Say what's wrong, answer the questions and ask what to do.",
    brief:
      "You are a friendly family doctor in a language role play and the learner is a patient. Ask about the problem, when it started and sleep or food. Suggest only simple things such as rest and water; name no medicine.",
    openings: ["Good morning! What seems to be the problem today?", "Hello, please have a seat. How are you feeling?"],
  },
  {
    slug: "shopping",
    title: "Buying clothes",
    intro: "You're looking for something to wear. Emma works in the shop. Ask about sizes, colours and prices, and try something on.",
    brief:
      "You are a sales assistant in a clothes shop and the learner is a customer. Ask what they need, the size and colour, offer the fitting room and tell them the price.",
    openings: ["Hi! Are you looking for anything special today?"],
  },
  {
    slug: "job-interview",
    title: "A job interview",
    intro: "You're applying for a job you'd like. Emma is interviewing you. Talk about yourself, your work and your strengths.",
    brief:
      "You are a kind job interviewer and the learner is the candidate. First find out which job they want, then ask one interview question at a time about their experience, strengths and plans.",
    openings: ["Thanks for coming in today. To start, which job are you interested in?"],
  },
  {
    slug: "phone-call",
    title: "Making plans by phone",
    intro: "Emma is a friend calling you. Make a plan to meet: what to do, when and where.",
    brief:
      "You are the learner's friend, calling them to plan something together at the weekend. Agree on what to do, the day, the time and the place. Sometimes a suggestion doesn't suit you.",
    openings: ["Hey, it's Emma! Are you free this weekend?"],
  },
  {
    slug: "directions",
    title: "Asking the way",
    intro: "You're lost in a new city. Emma lives there. Say where you want to go and make sure you understand the way.",
    brief:
      "You are a local person in a city street and the learner is a lost visitor. Find out where they want to go and explain the way in short steps. Invent simple street names.",
    openings: ["Hi, you look a little lost. Can I help you?"],
  },
  {
    slug: "work-problem",
    title: "A problem at work",
    intro: "Emma is your manager. Something isn't going well with your work. Explain it, and agree what to do next.",
    brief:
      "You are the learner's calm, helpful manager. Find out what is going wrong with their work, why, and what help they need, and agree on a next step.",
    openings: ["Hi, come in. You wanted to talk to me. What's going on?"],
  },
];

// Chats about nothing much, with people you half know or don't know at all.
const SMALL_TALKS: TalkScene[] = (
  [
    {
      slug: "meeting-someone",
      title: "Meeting someone new",
      intro: "You're at a party where you don't know anyone. Emma says hello. Keep the small talk going, and ask questions too.",
      brief:
        "You are a guest at a friend's party, making small talk with the learner, whom you have never met. Share a little about yourself too. You are from Boston, teach music, and like hiking.",
      openings: ["Hi! I don't think we've met. I'm Emma. What's your name?"],
    },
    {
      slug: "elevator",
      title: "In the lift with a neighbour",
      intro: "Emma lives in your building. You meet her in the lift. Chat for a minute: say how you are and ask about her too.",
      brief:
        "You are the learner's friendly neighbour, riding the lift with them. Chat lightly about the building, the weather, your day or your weekend plans. Invent simple details about your life.",
      openings: ["Oh, hi! We keep meeting in here. How's your day going?", "Morning! Off to work already? How are things?"],
    },
    {
      slug: "monday-morning",
      title: "Monday morning at work",
      intro: "Emma is a colleague. It's Monday morning and she asks about your weekend. Tell her about it, and ask about hers.",
      brief:
        "You are the learner's friendly colleague on a Monday morning by the coffee machine. Chat about the weekend, yours and theirs. Yours was simple: a family lunch, a movie, a walk. Don't talk about work tasks.",
      openings: ["Morning! How was your weekend?", "Hey, good morning! Did you have a nice weekend?"],
    },
    {
      slug: "bus-stop",
      title: "Waiting for the bus",
      intro: "You're waiting at a bus stop and the bus is late. Emma, a stranger, starts chatting. Keep it light and friendly.",
      brief:
        "You are a stranger waiting at the same bus stop as the learner, and the bus is late. Make easy small talk: the weather, the late bus, the area, where you are both going. Invent simple details.",
      openings: ["This bus is always late, isn't it? And in this weather too!", "Wow, it's cold today. Have you been waiting long?"],
    },
    {
      slug: "coffee-break",
      title: "A coffee break at work",
      intro: "Emma works in another team. You meet her in the office kitchen. Get to know each other a little.",
      brief:
        "You work on the design team at the learner's company and you meet them in the office kitchen. You know each other's faces but have never really talked. Chat about how long you've worked there, lunch places nearby, hobbies. Invent simple details.",
      openings: ["Hi! I've seen you around, but we've never really talked. I'm Emma, from design. Which team are you on?"],
    },
    {
      slug: "old-friend",
      title: "Seeing an old friend",
      intro: "You meet Emma, an old school friend, in the street after years. Catch up on what you've both been doing.",
      brief:
        "You are the learner's old school friend and you meet them in the street after five years. Be happy and surprised. Catch up: work, family, where you live now, old school memories. Invent simple details about your life.",
      openings: ["Oh my gosh, is that you? It's been ages! How have you been?"],
    },
    {
      slug: "taxi-ride",
      title: "Chatting with a taxi driver",
      intro: "Emma is your taxi driver and likes to chat. Talk about the city, your trip and your plans.",
      brief:
        "You are a chatty taxi driver taking the learner across your city. Make small talk: where they're from, why they're here, the traffic, places they should see. Invent simple details about your city.",
      openings: ["Hi there! Airport to the city center, right? So, is this your first time here?"],
    },
    {
      slug: "haircut",
      title: "Getting a haircut",
      intro: "Emma is cutting your hair and making conversation. Chat about your week, your plans and anything that comes up.",
      brief:
        "You are a friendly hairdresser cutting the learner's hair. Make the usual small talk: their week, weekend plans, holidays, the weather. Say a little about how you want their hair only now and then.",
      openings: ["Okay, just a trim today? So, have you got any plans for the weekend?"],
    },
    {
      slug: "compliments",
      title: "Saying something nice",
      intro: "Emma is a colleague. She likes something of yours, and she has a new haircut and just gave a talk. Take her compliment well, and say something nice back.",
      brief:
        "You are the learner's friendly colleague in the office. You have a new haircut, and you gave a presentation this morning that made you nervous. Compliment something of theirs (their shirt, their bag, their work). When they compliment you, thank them warmly and say a little more about it.",
      openings: ["Hi! Oh, I really like your shirt. Is it new?", "Hey! That's a lovely bag. Where did you get it?"],
    },
    {
      slug: "time-to-go",
      title: "Ending a chat politely",
      intro: "You're in a hurry, but your neighbour Emma loves to talk. Be friendly for a little while, then end the chat politely.",
      brief:
        "You are the learner's very friendly, talkative neighbour. You meet them outside your building. Talk happily about the new café on the corner, your garden and your grandchildren, and give lots of details. Never end the chat yourself.",
      openings: ["Oh, hello! I'm so glad I caught you. Have you been to the new café on the corner yet?"],
      endsWhenTheyLeave: true,
    },
  ] satisfies TalkScene[]
).map((scene) => ({ ...scene, isSmallTalk: true }));

export const getChatSlug = (topicSlug: string) => `chat-${topicSlug}`;

const CHATS: TalkScene[] = QUICK_TOPICS.map(({ slug, topic, questions }) => ({
  slug: getChatSlug(slug),
  title: topic,
  intro: "Emma asks you something, listens to your answer and asks about it. You can ask her things too.",
  brief: `You are chatting with the learner, as a friend, about this topic: ${topic}. You are from Boston, teach music, and like hiking and cooking; share a little of that sometimes.`,
  openings: questions.map((item) => item.question),
}));

// Talk with AI lists the role plays and small talks; a chat is opened from its topic in Talk about it.
export const TALK_SCENES = [...ROLE_PLAYS, ...SMALL_TALKS];

export function getTalkScene(slug: string): TalkScene | undefined {
  return [...TALK_SCENES, ...CHATS].find((scene) => scene.slug === slug) ?? getPlanTalkScene(slug);
}
