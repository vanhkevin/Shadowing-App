// The Small talk course: ten days, each a short dialogue written for the app, read in two voices
// (scripts/story-audio). A day is: listen with the text hidden, learn the phrases that keep a chat going, listen
// again and shadow, answer questions about what was said, then make the same kind of small talk with Emma.

import type { CoursePhrase } from "./course-a2";
import type { StoryLine } from "./stories";

export const SMALL_TALK_COURSE_ID = "small-talk-1";

// The parts of a day, in order; a day is done when all are.
export const SMALL_TALK_PARTS = ["listen", "phrases", "shadow", "quiz", "talk"] as const;

export interface SmallTalkQuestion {
  prompt: string;
  answer: string;
  wrong: string[];
}

export interface SmallTalkDay {
  day: number;
  title: string;
  // The skill the day trains, and how to do it.
  skill: string;
  tip: string;
  // Narration id (11 characters, like a video id, so words saved from it go to My words).
  id: string;
  summary: string;
  lines: StoryLine[];
  phrases: CoursePhrase[];
  questions: SmallTalkQuestion[];
  // The small talk with Emma that ends the day (src/data/talk-scenes.ts).
  scene: string;
  // Read in a man's voice; Lucia, the learner's side, is always the same woman's voice.
  isPartnerMale: boolean;
}

export const SMALL_TALK_DAYS: SmallTalkDay[] = [
  {
    day: 1,
    title: "In the lift",
    skill: "Answer, then ask back",
    tip: "Answer in a few words, add one small detail, then ask the same question back: \"How about you?\"",
    id: "talk-day-01",
    summary: "Lucia meets her neighbour Linda in the lift on a Friday morning.",
    lines: [
      { speaker: "Linda", text: "Morning, Lucia! How are you doing?" },
      { speaker: "Lucia", text: "Pretty good, thanks. A bit tired, but good. How about you?" },
      { speaker: "Linda", text: "Not bad at all. I'm just glad it's Friday." },
      { speaker: "Lucia", text: "Me too! Have you got any plans for the weekend?" },
      { speaker: "Linda", text: "My sister's coming to visit, so we're going to cook a big dinner." },
      { speaker: "Lucia", text: "Oh, that sounds lovely. Does she live far away?" },
      { speaker: "Linda", text: "About three hours by train. I haven't seen her since March." },
      { speaker: "Lucia", text: "Wow, that's a long time. You must be really excited." },
      { speaker: "Linda", text: "I am! What about you? Anything fun this weekend?" },
      { speaker: "Lucia", text: "Nothing special. I might go for a walk by the lake if the weather's nice." },
      { speaker: "Linda", text: "Good idea. They say it'll be sunny on Saturday." },
      { speaker: "Lucia", text: "Great. Oh, this is my floor. Have a lovely time with your sister!" },
      { speaker: "Linda", text: "Thanks, Lucia. See you later!" },
    ],
    phrases: [
      { text: "How are you doing?", meaning: "a friendly way to ask how someone is", example: "Morning, Lucia! How are you doing?" },
      { text: "Pretty good, thanks.", meaning: "a short, friendly answer when you are fine", example: "Pretty good, thanks. A bit tired, but good." },
      { text: "How about you?", meaning: "ask the same question back", example: "I'm fine, thanks. How about you?" },
      { text: "Have you got any plans for the weekend?", meaning: "ask what someone will do on Saturday and Sunday", example: "Me too! Have you got any plans for the weekend?" },
      { text: "Have a lovely time!", meaning: "say you hope someone enjoys what they will do", example: "Have a lovely time with your sister!" },
    ],
    questions: [
      { prompt: "Who is coming to visit Linda?", answer: "Her sister", wrong: ["Her mother", "A friend from work"] },
      { prompt: "When did Linda last see her sister?", answer: "In March", wrong: ["Last week", "At Christmas"] },
      { prompt: "What might Lucia do this weekend?", answer: "Go for a walk by the lake", wrong: ["Cook a big dinner", "Take a train"] },
      { prompt: "Which words does Lucia use to ask the question back?", answer: "How about you?", wrong: ["See you later!", "Pretty good, thanks."] },
    ],
    isPartnerMale: false,
    scene: "elevator",
  },
  {
    day: 2,
    title: "Monday morning",
    skill: "Say more: add a detail",
    tip: "Don't stop at \"It was good.\" Add one detail: where you went, who was there, or what you liked most.",
    id: "talk-day-02",
    summary: "Tom asks Lucia about her weekend at the office on Monday morning.",
    lines: [
      { speaker: "Tom", text: "Morning, Lucia! How was your weekend?" },
      { speaker: "Lucia", text: "It was really nice, thanks. I went to my cousin's wedding in Hai Phong." },
      { speaker: "Tom", text: "Oh, a wedding! Was it a big one?" },
      { speaker: "Lucia", text: "Huge! There were about three hundred guests. And the food was amazing, especially the seafood." },
      { speaker: "Tom", text: "Three hundred? Wow. Did you have to give a speech?" },
      { speaker: "Lucia", text: "No, thank goodness! But I did sing a song with my sisters." },
      { speaker: "Tom", text: "Ha, I'd love to see that. Which song did you sing?" },
      { speaker: "Lucia", text: "An old Vietnamese love song. My aunt cried a little. How about your weekend?" },
      { speaker: "Tom", text: "Much quieter than yours. I stayed home and fixed my bike." },
      { speaker: "Lucia", text: "Did you finish it?" },
      { speaker: "Tom", text: "Almost. I just need a new tyre. I'm hoping to ride it to work next week." },
      { speaker: "Lucia", text: "Good for you. That's a lot better than the bus!" },
    ],
    phrases: [
      { text: "How was your weekend?", meaning: "the usual Monday question at work", example: "Morning, Lucia! How was your weekend?" },
      { text: "It was really nice, thanks.", meaning: "a happy short answer, before you add a detail", example: "It was really nice, thanks. I went to a wedding." },
      { text: "especially", meaning: "more than the others", example: "The food was amazing, especially the seafood." },
      { text: "Much quieter than yours.", meaning: "my weekend was calmer than your weekend", example: "How was mine? Much quieter than yours." },
      { text: "Good for you.", meaning: "say you are happy about what someone did", example: "You fixed your bike? Good for you." },
    ],
    questions: [
      { prompt: "Where was the wedding?", answer: "In Hai Phong", wrong: ["In Ha Noi", "In Da Nang"] },
      { prompt: "How many guests were there?", answer: "About three hundred", wrong: ["About thirty", "About one hundred"] },
      { prompt: "What did Lucia do at the wedding?", answer: "She sang a song with her sisters", wrong: ["She gave a speech", "She cooked the seafood"] },
      { prompt: "What did Tom do at the weekend?", answer: "He fixed his bike", wrong: ["He went to a wedding", "He rode to work"] },
    ],
    isPartnerMale: true,
    scene: "monday-morning",
  },
  {
    day: 3,
    title: "At the bus stop",
    skill: "Start with what you both see",
    tip: "The weather, a late bus, a long queue: talk about something you both can see. A question tag like \"isn't it?\" invites an answer.",
    id: "talk-day-03",
    summary: "On a cold morning, Lucia and a stranger chat while the bus is late.",
    lines: [
      { speaker: "Grace", text: "Wow, it's freezing this morning, isn't it?" },
      { speaker: "Lucia", text: "It really is. I should have brought a thicker coat." },
      { speaker: "Grace", text: "Me too. And the bus is late again." },
      { speaker: "Lucia", text: "Is it usually late? I only moved here last month." },
      { speaker: "Grace", text: "Oh, welcome! Yes, the number twelve is never on time. Where did you move from?" },
      { speaker: "Lucia", text: "From Vietnam. It's much warmer there, as you can imagine." },
      { speaker: "Grace", text: "I bet! I went to Vietnam a few years ago. I loved Hoi An." },
      { speaker: "Lucia", text: "Really? Hoi An is beautiful. Did you try the cao lau noodles?" },
      { speaker: "Grace", text: "Yes! I still dream about them. Oh, here comes the bus, finally." },
      { speaker: "Lucia", text: "Great, I can feel my hands again soon! It was nice talking to you." },
      { speaker: "Grace", text: "You too. Enjoy your first winter here!" },
    ],
    phrases: [
      { text: "It's freezing, isn't it?", meaning: "it's very cold; \"isn't it?\" asks the other person to agree", example: "Wow, it's freezing this morning, isn't it?" },
      { text: "It really is.", meaning: "a quick way to agree", example: "It's so cold today, isn't it? It really is." },
      { text: "Where did you move from?", meaning: "ask where someone lived before", example: "Oh, you're new here? Where did you move from?" },
      { text: "I bet!", meaning: "I'm sure that's true", example: "It's much warmer in Vietnam. I bet!" },
      { text: "It was nice talking to you.", meaning: "a friendly way to end a chat", example: "Here's my bus. It was nice talking to you." },
    ],
    questions: [
      { prompt: "What is the weather like?", answer: "Very cold", wrong: ["Rainy", "Hot"] },
      { prompt: "When did Lucia move to the city?", answer: "Last month", wrong: ["Last year", "Last week"] },
      { prompt: "Which place did Grace love in Vietnam?", answer: "Hoi An", wrong: ["Ha Long Bay", "Sapa"] },
      { prompt: "Which bus are they waiting for?", answer: "The number twelve", wrong: ["The number two", "The number twenty"] },
    ],
    isPartnerMale: false,
    scene: "bus-stop",
  },
  {
    day: 4,
    title: "At a party",
    skill: "Ask a follow-up question",
    tip: "When someone tells you something, ask one more question about it: \"What did you study?\", \"Is it hard?\"",
    id: "talk-day-04",
    summary: "At Sarah's party, Lucia meets Daniel for the first time.",
    lines: [
      { speaker: "Daniel", text: "Hi, I don't think we've met. I'm Daniel." },
      { speaker: "Lucia", text: "Nice to meet you, Daniel. I'm Lucia." },
      { speaker: "Daniel", text: "So, how do you know Sarah?" },
      { speaker: "Lucia", text: "We work together. We sit next to each other in the office. How about you?" },
      { speaker: "Daniel", text: "We went to university together, a long time ago!" },
      { speaker: "Lucia", text: "Oh, nice. What did you study?" },
      { speaker: "Daniel", text: "Music, believe it or not. Now I teach guitar to kids." },
      { speaker: "Lucia", text: "That sounds like fun. Is it hard to teach children?" },
      { speaker: "Daniel", text: "Sometimes! They have so much energy. What do you do, Lucia?" },
      { speaker: "Lucia", text: "I'm an accountant. It's not as exciting as music, I'm afraid." },
      { speaker: "Daniel", text: "Hey, someone has to keep the money in order! Do you play any instruments?" },
      { speaker: "Lucia", text: "I played the piano when I was little, but I've forgotten most of it." },
      { speaker: "Daniel", text: "You should start again. It comes back faster than you think." },
    ],
    phrases: [
      { text: "I don't think we've met.", meaning: "a polite way to start talking to someone new", example: "Hi, I don't think we've met. I'm Daniel." },
      { text: "How do you know Sarah?", meaning: "ask how someone knows the person you both know", example: "So, how do you know Sarah?" },
      { text: "What do you do?", meaning: "ask about someone's job", example: "I'm a teacher. What do you do?" },
      { text: "That sounds like fun.", meaning: "show you like what you heard", example: "You teach guitar? That sounds like fun." },
      { text: "believe it or not", meaning: "this may surprise you, but it's true", example: "I studied music, believe it or not." },
    ],
    questions: [
      { prompt: "How does Lucia know Sarah?", answer: "They work together", wrong: ["They went to university together", "They are neighbours"] },
      { prompt: "What is Daniel's job?", answer: "He teaches guitar to kids", wrong: ["He is an accountant", "He plays in a band"] },
      { prompt: "What did Lucia play when she was little?", answer: "The piano", wrong: ["The guitar", "The violin"] },
      { prompt: "Which one is a follow-up question?", answer: "Is it hard to teach children?", wrong: ["Nice to meet you, Daniel.", "I'm an accountant."] },
    ],
    isPartnerMale: true,
    scene: "meeting-someone",
  },
  {
    day: 5,
    title: "A coffee break",
    skill: "React to show interest",
    tip: "Short reactions keep a chat alive: \"Oh really?\", \"No way!\", \"That's amazing\", \"What a small world!\"",
    id: "talk-day-05",
    summary: "Lucia meets Ben from the design team in the office kitchen.",
    lines: [
      { speaker: "Ben", text: "Hi! You're Lucia from finance, right? I'm Ben, from the design team." },
      { speaker: "Lucia", text: "Hi, Ben! Yes, that's me. How's your day going?" },
      { speaker: "Ben", text: "Busy! We're getting ready for a big launch next week." },
      { speaker: "Lucia", text: "Oh really? What are you launching?" },
      { speaker: "Ben", text: "A new app for booking sports courts. Tennis, badminton, that kind of thing." },
      { speaker: "Lucia", text: "No way! I play badminton every Thursday." },
      { speaker: "Ben", text: "Seriously? Me too! Where do you play?" },
      { speaker: "Lucia", text: "At the sports centre near the river." },
      { speaker: "Ben", text: "That's amazing. I play there too, but on Tuesdays." },
      { speaker: "Lucia", text: "What a small world! Maybe I can test your app." },
      { speaker: "Ben", text: "That would be great. I'll send you a link when it's ready." },
      { speaker: "Lucia", text: "Sounds good. Good luck with the launch!" },
    ],
    phrases: [
      { text: "How's your day going?", meaning: "a friendly question in the middle of the day", example: "Hi, Ben! How's your day going?" },
      { text: "Oh really?", meaning: "show interest and invite more", example: "We have a big launch next week. Oh really?" },
      { text: "No way!", meaning: "I'm surprised (in a happy way)", example: "No way! I play badminton too." },
      { text: "What a small world!", meaning: "say this when you find a surprising connection", example: "You play at the same place? What a small world!" },
      { text: "Good luck with the launch!", meaning: "wish someone success with something", example: "Sounds good. Good luck with the launch!" },
    ],
    questions: [
      { prompt: "Which team is Ben on?", answer: "The design team", wrong: ["The finance team", "The sales team"] },
      { prompt: "What does the new app do?", answer: "It books sports courts", wrong: ["It orders food", "It finds jobs"] },
      { prompt: "When does Lucia play badminton?", answer: "On Thursdays", wrong: ["On Tuesdays", "On Saturdays"] },
      { prompt: "What does Lucia say when she learns they play at the same place?", answer: "What a small world!", wrong: ["Good luck with the launch!", "Sounds good."] },
    ],
    isPartnerMale: true,
    scene: "coffee-break",
  },
  {
    day: 6,
    title: "An old friend",
    skill: "Catch up",
    tip: "Ask \"What have you been up to?\" about the time you were apart, and react to good news: \"Congratulations!\"",
    id: "talk-day-06",
    summary: "Lucia meets her school friend Hoa in the street after five years.",
    lines: [
      { speaker: "Hoa", text: "Lucia? Is that you? Oh my gosh!" },
      { speaker: "Lucia", text: "Hoa! I can't believe it! How long has it been?" },
      { speaker: "Hoa", text: "At least five years. Since our last year of school!" },
      { speaker: "Lucia", text: "You look great. So, what have you been up to?" },
      { speaker: "Hoa", text: "Lots! I moved to Da Nang and opened a small bakery there." },
      { speaker: "Lucia", text: "A bakery? That's wonderful. You always loved baking." },
      { speaker: "Hoa", text: "I know! What about you? Are you still in Ha Noi?" },
      { speaker: "Lucia", text: "Yes, I work for a bank now. And I got married last year." },
      { speaker: "Hoa", text: "Congratulations! I'm so happy for you. What's he like?" },
      { speaker: "Lucia", text: "He's very kind, and he makes me laugh every day." },
      { speaker: "Hoa", text: "That's the most important thing. Listen, I have to catch my train, but let's keep in touch." },
      { speaker: "Lucia", text: "Definitely. Give me your number, and let's meet properly next time." },
    ],
    phrases: [
      { text: "How long has it been?", meaning: "ask how much time has passed since you last met", example: "Hoa! How long has it been?" },
      { text: "What have you been up to?", meaning: "ask what someone has been doing lately", example: "You look great. So, what have you been up to?" },
      { text: "Congratulations!", meaning: "say this when someone has good news", example: "You got married? Congratulations!" },
      { text: "I'm so happy for you.", meaning: "show you are glad about someone's good news", example: "Congratulations! I'm so happy for you." },
      { text: "Let's keep in touch.", meaning: "let's keep talking to each other from now on", example: "I have to go, but let's keep in touch." },
    ],
    questions: [
      { prompt: "When did Lucia and Hoa last see each other?", answer: "About five years ago", wrong: ["Last year", "Last month"] },
      { prompt: "What did Hoa open in Da Nang?", answer: "A bakery", wrong: ["A café", "A bank"] },
      { prompt: "What is Lucia's big news?", answer: "She got married", wrong: ["She moved to Da Nang", "She opened a shop"] },
      { prompt: "Why does Hoa have to go?", answer: "To catch her train", wrong: ["To open the bakery", "To meet her husband"] },
    ],
    isPartnerMale: false,
    scene: "old-friend",
  },
  {
    day: 7,
    title: "In a taxi",
    skill: "Ask for a local's advice",
    tip: "People love to share what they know. Ask \"What should I see?\" or \"Where can I find good food?\", then thank them.",
    id: "talk-day-07",
    summary: "On her first trip to Singapore, Lucia chats with her taxi driver.",
    lines: [
      { speaker: "Driver", text: "Good afternoon! Going to the Grand Hotel, right?" },
      { speaker: "Lucia", text: "That's right. How long will it take?" },
      { speaker: "Driver", text: "About twenty minutes. Is this your first time in Singapore?" },
      { speaker: "Lucia", text: "Yes, it is. I'm here for a work conference." },
      { speaker: "Driver", text: "Ah, business! Will you have any free time?" },
      { speaker: "Lucia", text: "Just Saturday. What should I see if I only have one day?" },
      { speaker: "Driver", text: "Gardens by the Bay, for sure. Go in the evening, when the lights come on." },
      { speaker: "Lucia", text: "That sounds beautiful. And where can I find good local food?" },
      { speaker: "Driver", text: "Try a hawker centre. In my opinion, the chicken rice at Maxwell is the best in the city." },
      { speaker: "Lucia", text: "Chicken rice, okay. How long have you been driving a taxi?" },
      { speaker: "Driver", text: "Almost twenty years. I know every street!" },
      { speaker: "Lucia", text: "I believe you. Thanks for the tips!" },
    ],
    phrases: [
      { text: "Is this your first time in Singapore?", meaning: "ask if someone has visited a place before", example: "Welcome! Is this your first time in Singapore?" },
      { text: "I'm here for a conference.", meaning: "say why you are visiting", example: "Yes, it is. I'm here for a work conference." },
      { text: "What should I see?", meaning: "ask for ideas about places to visit", example: "I only have one day. What should I see?" },
      { text: "in my opinion", meaning: "this is what I think", example: "In my opinion, this is the best chicken rice in the city." },
      { text: "Thanks for the tips!", meaning: "thank someone for their advice", example: "Gardens by the Bay? Great. Thanks for the tips!" },
    ],
    questions: [
      { prompt: "Why is Lucia in Singapore?", answer: "For a work conference", wrong: ["For a holiday", "To visit her family"] },
      { prompt: "When is Lucia free?", answer: "On Saturday", wrong: ["On Sunday", "Every evening"] },
      { prompt: "When should she visit Gardens by the Bay?", answer: "In the evening", wrong: ["Early in the morning", "At lunchtime"] },
      { prompt: "How long has the driver been driving a taxi?", answer: "Almost twenty years", wrong: ["Twenty minutes", "Two years"] },
    ],
    isPartnerMale: true,
    scene: "taxi-ride",
  },
  {
    day: 8,
    title: "At the hairdresser's",
    skill: "Talk about your plans",
    tip: "Use \"I'm going to...\" or \"We're taking...\" for plans, and give one detail about how or why.",
    id: "talk-day-08",
    summary: "While Lily cuts her hair, Lucia talks about her weekend trip.",
    lines: [
      { speaker: "Lily", text: "So, just a trim today, or something different?" },
      { speaker: "Lucia", text: "Just a trim, please. Not too short." },
      { speaker: "Lily", text: "Sure. Are you doing anything nice this weekend?" },
      { speaker: "Lucia", text: "Actually, yes. I'm going to Da Lat with two friends." },
      { speaker: "Lily", text: "Oh, lucky you! How are you getting there?" },
      { speaker: "Lucia", text: "We're taking the night bus on Friday. It's cheaper than flying." },
      { speaker: "Lily", text: "Good idea. What are you planning to do there?" },
      { speaker: "Lucia", text: "We're going to visit the flower gardens, and maybe go camping by the lake." },
      { speaker: "Lily", text: "Camping! It gets cold at night up there, you know." },
      { speaker: "Lucia", text: "I know. I'm going to bring my warmest jacket." },
      { speaker: "Lily", text: "Smart. Okay, have a look. How's the length?" },
      { speaker: "Lucia", text: "Perfect, thank you. I love it." },
    ],
    phrases: [
      { text: "Are you doing anything nice this weekend?", meaning: "ask about someone's weekend plans", example: "Sure. Are you doing anything nice this weekend?" },
      { text: "Lucky you!", meaning: "say this when someone has something nice", example: "You're going to Da Lat? Lucky you!" },
      { text: "How are you getting there?", meaning: "ask how someone will travel", example: "A trip to Da Lat! How are you getting there?" },
      { text: "I'm going to...", meaning: "talk about a plan you have already made", example: "I'm going to bring my warmest jacket." },
      { text: "It's cheaper than flying.", meaning: "it costs less than going by plane", example: "We're taking the bus. It's cheaper than flying." },
    ],
    questions: [
      { prompt: "Where is Lucia going this weekend?", answer: "To Da Lat", wrong: ["To Hoi An", "To Sapa"] },
      { prompt: "How is she getting there?", answer: "By night bus", wrong: ["By plane", "By train"] },
      { prompt: "What does Lily warn her about?", answer: "It gets cold at night", wrong: ["It rains a lot", "The bus is often late"] },
      { prompt: "What haircut does Lucia want?", answer: "Just a trim", wrong: ["Very short hair", "A new colour"] },
    ],
    isPartnerMale: false,
    scene: "haircut",
  },
  {
    day: 9,
    title: "A nice compliment",
    skill: "Give and take a compliment",
    tip: "Compliment something specific. When you get a compliment, say thank you and add a little more, instead of \"No, no.\"",
    id: "talk-day-09",
    summary: "Lucia and her colleague Anna say nice things about each other.",
    lines: [
      { speaker: "Anna", text: "Lucia, I love your bag! Is it new?" },
      { speaker: "Lucia", text: "Thank you! Yes, I bought it last weekend at a market." },
      { speaker: "Anna", text: "It's so pretty. The colour really suits you." },
      { speaker: "Lucia", text: "That's so kind of you. I wasn't sure about the colour at first." },
      { speaker: "Anna", text: "No, it's perfect. Which market was it?" },
      { speaker: "Lucia", text: "The weekend market near the old station. They have lots of handmade things." },
      { speaker: "Anna", text: "I didn't know about it. I need to go!" },
      { speaker: "Lucia", text: "You should. Oh, and by the way, your presentation this morning was great." },
      { speaker: "Anna", text: "Really? I was so nervous!" },
      { speaker: "Lucia", text: "It didn't show at all. Your slides were really clear." },
      { speaker: "Anna", text: "Thanks, Lucia. That means a lot." },
      { speaker: "Lucia", text: "Let's go to the market together one Saturday." },
    ],
    phrases: [
      { text: "I love your bag!", meaning: "a friendly compliment about something someone has", example: "Lucia, I love your bag! Is it new?" },
      { text: "It really suits you.", meaning: "it looks good on you", example: "The colour really suits you." },
      { text: "That's so kind of you.", meaning: "a warm way to thank someone for a compliment", example: "You like my bag? That's so kind of you." },
      { text: "by the way", meaning: "use it to start a new topic", example: "Oh, and by the way, your presentation was great." },
      { text: "That means a lot.", meaning: "your words make me really happy", example: "Thanks, Lucia. That means a lot." },
    ],
    questions: [
      { prompt: "Where did Lucia buy her bag?", answer: "At a weekend market", wrong: ["At a shopping mall", "Online"] },
      { prompt: "What does Anna like about the bag?", answer: "The colour", wrong: ["The size", "The price"] },
      { prompt: "What did Anna do this morning?", answer: "She gave a presentation", wrong: ["She went to the market", "She bought a bag"] },
      { prompt: "How did Anna feel during it?", answer: "Nervous", wrong: ["Bored", "Angry"] },
    ],
    isPartnerMale: false,
    scene: "compliments",
  },
  {
    day: 10,
    title: "Time to go",
    skill: "End a chat politely",
    tip: "Say sorry, give a short reason, say something nice and suggest next time: \"I'm afraid I have to go. Let's talk more next time.\"",
    id: "talk-day-10",
    summary: "Lucia's chatty neighbour Mr Brown has a lot to say, but Lucia has to go.",
    lines: [
      { speaker: "Mr Brown", text: "Lucia! Lovely to see you. Have you heard about the new café on the corner?" },
      { speaker: "Lucia", text: "Hi, Mr Brown! No, I haven't. Is it nice?" },
      { speaker: "Mr Brown", text: "Oh, wonderful. The cakes are fantastic. I've been three times this week!" },
      { speaker: "Lucia", text: "Three times? It must be really good. I'll try it." },
      { speaker: "Mr Brown", text: "And the owner is from Italy, so the coffee is excellent. My wife says it's the best in town, and she..." },
      { speaker: "Lucia", text: "Sorry to stop you, Mr Brown, but I'm afraid I have to go. I've got a doctor's appointment at ten." },
      { speaker: "Mr Brown", text: "Oh, of course! I don't want to make you late." },
      { speaker: "Lucia", text: "It was really nice chatting. Let's talk more about the café next time." },
      { speaker: "Mr Brown", text: "Yes, let's. Good luck at the doctor's!" },
      { speaker: "Lucia", text: "Thank you. Say hello to your wife for me!" },
      { speaker: "Mr Brown", text: "I will. Bye, Lucia!" },
    ],
    phrases: [
      { text: "Sorry to stop you, but...", meaning: "a polite way to stop someone who is talking", example: "Sorry to stop you, but I have to go." },
      { text: "I'm afraid I have to go.", meaning: "a polite way to say you must leave now", example: "I'm afraid I have to go. I've got an appointment." },
      { text: "It was really nice chatting.", meaning: "say you enjoyed the talk, as you leave", example: "It was really nice chatting. See you soon!" },
      { text: "Let's talk more next time.", meaning: "end the chat but show you want to talk again", example: "I have to run. Let's talk more next time." },
      { text: "Say hello to your wife for me!", meaning: "ask someone to pass your greeting to another person", example: "Thank you. Say hello to your wife for me!" },
    ],
    questions: [
      { prompt: "What is new on the corner?", answer: "A café", wrong: ["A bakery", "A bookshop"] },
      { prompt: "Where is the owner from?", answer: "Italy", wrong: ["France", "Spain"] },
      { prompt: "Why does Lucia have to go?", answer: "She has a doctor's appointment", wrong: ["Her bus is coming", "She is late for work"] },
      { prompt: "Which words does Lucia use to leave politely?", answer: "I'm afraid I have to go.", wrong: ["No, I haven't.", "Is it nice?"] },
    ],
    isPartnerMale: true,
    scene: "time-to-go",
  },
];

export const LEARNER_NAME = "Lucia";

// What is narrated for a day: the dialogue, then each phrase and its example.
export function getSmallTalkNarration(day: SmallTalkDay): StoryLine[] {
  return [...day.lines, ...day.phrases.flatMap((phrase) => [{ text: phrase.text }, { text: phrase.example }])];
}

export function getSmallTalkPartner(day: SmallTalkDay): string {
  return day.lines.find((line) => line.speaker !== LEARNER_NAME)?.speaker ?? "";
}

export function getSmallTalkDay(day: number): SmallTalkDay | undefined {
  return SMALL_TALK_DAYS.find((item) => item.day === day);
}
