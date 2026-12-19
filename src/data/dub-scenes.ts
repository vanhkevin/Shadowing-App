// Scenes to dub (/speak/dub): a short stretch of a YouTube video whose sound is turned off while the learner speaks its lines.
// The lines and times come from each video's English subtitles, tidied by hand. Times are seconds in the video.
export interface DubLine {
  start: number;
  end: number;
  text: string;
}

export interface DubScene {
  slug: string;
  videoId: string;
  title: string;
  intro: string;
  level: "A2" | "B1";
  channel: string;
  lines: DubLine[];
}

const line = (start: number, end: number, text: string): DubLine => ({ start, end, text });

// The picture starts a little before the first line, for the countdown, and runs on a moment after the last one.
const LEAD_IN_S = 3;
const TAIL_S = 0.6;

export const DUB_SCENES: DubScene[] = [
  {
    slug: "hotel-check-in",
    videoId: "2eXHcmbqFFg",
    title: "Checking in at a hotel",
    intro: "A guest arrives late at a small hotel. Slow, clear English.",
    level: "A2",
    channel: "Easy English",
    lines: [
      line(252.1, 254.1, "Evening, sir."),
      line(254.3, 256.4, "Are you checking in?"),
      line(256.7, 258.8, "I am, thank you."),
      line(259.4, 265, "I have a reservation under the name Mitch."),
      line(265.3, 268, "Ah yes, of course."),
      line(268.3, 271.8, "Here is your room card."),
      line(272, 273.6, "Thank you."),
      line(274.9, 280.6, "If you would like room service, please call down to reception."),
      line(281.2, 289, "Otherwise, continental breakfast is served from 6 a.m. until 11 a.m."),
    ],
  },
  {
    slug: "doctor-appointment",
    videoId: "LAYbOaKn8DY",
    title: "Calling the doctor",
    intro: "Someone with a strange problem calls to book an appointment. Slow, clear English.",
    level: "A2",
    channel: "Easy English",
    lines: [
      line(208, 212, "Easy English Surgery. Good morning."),
      line(212.7, 217.8, "Hello, can I book an appointment with my GP, please?"),
      line(218.9, 222.3, "Can I take your full name, please?"),
      line(222.7, 225.5, "Mitch Mitch."),
      line(228, 234.8, "Okay. And can you give me your date of birth, please, Mr Mitch?"),
      line(236.4, 240.5, "First of the first, oh one."),
      line(244.9, 249.6, "And can I ask what it's regarding?"),
      line(249.9, 256.2, "I have a migraine and also a strange stain on my face."),
    ],
  },
  {
    slug: "ordering-drinks",
    videoId: "LLLJwE6vr2k",
    title: "A table for two",
    intro: "A waiter takes a drinks order from someone who is still waiting for company. Slow, clear English.",
    level: "A2",
    channel: "Easy English",
    lines: [
      line(118.7, 122.1, "Hello, how are we doing?"),
      line(122.3, 126.7, "Can I get you a drink to start with?"),
      line(127, 135.4, "Um, I'll take the bottle of house red wine, please."),
      line(136.2, 139.4, "Bottle of house red."),
      line(141.4, 146, "And can I have two glasses, please?"),
      line(147.2, 149.8, "I'm waiting for someone."),
      line(151.9, 153.8, "Sure you are."),
    ],
  },
  {
    slug: "game-night",
    videoId: "IdmWYZP57sQ",
    title: "What should we play?",
    intro: "The movie is over and it's still early. Friends try to agree on a game.",
    level: "B1",
    channel: "Studio C",
    lines: [
      line(24.2, 26, "Well, it's only nine o'clock."),
      line(26, 27.7, "You guys want to play any games or something?"),
      line(27.7, 28.9, "Yeah! Oh, yeah!"),
      line(29.2, 30.2, "What games do you guys have?"),
      line(30.2, 32, "Uh, we have Risk."),
      line(32, 33.3, "Yeah! Nice!"),
      line(33.3, 35.5, "Why do guys like Risk so much?"),
      line(35.5, 37.2, "Seriously! It takes forever."),
      line(37.9, 40.1, "It's not even that long of a game."),
      line(40.1, 44, "Hey! How about we play the quiet game?"),
      line(45.4, 46.4, "Okay, Mom."),
      line(46.4, 48.2, "Sorry, Nat."),
      line(48.2, 49.3, "No, I'm serious."),
    ],
  },
  {
    slug: "pick-me",
    videoId: "pmTr0oCx6Og",
    title: "Can I be on your team?",
    intro: "Nobody wants to pick the last player. Time to prove them wrong.",
    level: "B1",
    channel: "Studio C",
    lines: [
      line(128.4, 129.9, "Are you serious?"),
      line(129.9, 131.8, "Why am I even friends with you people?"),
      line(131.8, 134.2, "Hey, we just know you can't catch the ball."),
      line(134.2, 136, "Look, I can catch the ball, I promise."),
      line(136, 138.4, "Okay? Just throw it here."),
      line(140.6, 143.2, "I caught it."),
      line(143.4, 146.3, "All right. Well, I guess we were wrong about you."),
      line(146.3, 148.8, "You can be on our team."),
      line(148.8, 151.6, "Thanks. Means a lot."),
      line(151.8, 155, "Now toss the ball back and let's play."),
    ],
  },
  {
    slug: "restaurant-of-life",
    videoId: "PL5q8HOYVU0",
    title: "The restaurant of life",
    intro: "At this restaurant you order your future from the menu. First course: education.",
    level: "B1",
    channel: "Studio C",
    lines: [
      line(14.5, 15.8, "Can I get you started with some education?"),
      line(15.8, 17.8, "Yeah, how much are your college degrees?"),
      line(17.8, 18.8, "Four years apiece."),
      line(18.8, 19.8, "Great, I'll have business."),
      line(19.8, 21.4, "All right."),
      line(21.5, 22.4, "Engineering."),
      line(22.4, 23.3, "That's an extra two years."),
      line(23.3, 26.6, "I'm not doing anything else right now, so..."),
      line(26.7, 30.6, "Okay. And for you, miss?"),
      line(30.6, 33.3, "Um, I can't decide."),
      line(33.3, 34.3, "It'll be a year."),
      line(34.3, 36, "What? I didn't order yet."),
      line(36, 37.4, "Two years."),
      line(37.4, 39.7, "The liberal arts!"),
      line(39.7, 41.2, "You're going to regret that."),
    ],
  },
  {
    slug: "lie-detector",
    videoId: "_3HmZMOIEkc",
    title: "The lie detector",
    intro: "A therapist wakes up in a strange room, next to a strange machine.",
    level: "B1",
    channel: "Studio C",
    lines: [
      line(5.8, 7.4, "What's going on? Where am I?"),
      line(7.4, 8.5, "Never mind that."),
      line(8.5, 12.4, "But if you ever want to go home again, you will answer a few questions."),
      line(12.4, 16.2, "Questions? I don't know anything."),
      line(16.2, 18, "Is that a lie detector?"),
      line(18, 21.5, "Yes. And I assume you know how it works?"),
      line(21.5, 22.7, "Yes."),
      line(22.7, 25, "Kind of."),
      line(25.2, 27.8, "I think I get it now, but why me?"),
    ],
  },
  {
    slug: "fortune-cookies",
    videoId: "92zPiKwr8i4",
    title: "The fortune cookies",
    intro: "A birthday dinner ends with three fortune cookies that know a little too much.",
    level: "B1",
    channel: "Studio C",
    lines: [
      line(5.2, 7.6, "Okay, guys. Here's your bill and your fortune cookies."),
      line(7.6, 8.7, "Thank you."),
      line(8.7, 10.5, "Guys, thank you so much for dinner."),
      line(10.5, 13.4, "Yeah, you're welcome, man. Happy birthday."),
      line(14.1, 19.4, "You will commit a crime in three minutes. Huh."),
      line(19.5, 20.3, "That's pretty direct."),
      line(20.3, 21.5, "Right?"),
      line(21.6, 23, "Yeah, mine are never that specific."),
      line(23, 23.8, "What does yours say?"),
      line(23.8, 28.7, "Uh, mine says: you will witness a crime in three minutes."),
      line(28.8, 29.7, "Jeremy, what does yours..."),
      line(29.7, 35.2, "You will die in three minutes."),
    ],
  },
  {
    slug: "easily-offended",
    videoId: "8t5PXQX4E1o",
    title: "I'm right here",
    intro: "Lunch with friends, until one of them thinks every comment is personal.",
    level: "B1",
    channel: "Studio C",
    lines: [
      line(37.4, 38.2, "What?"),
      line(38.2, 39.3, "I said I'm right here."),
      line(39.3, 44, "You're talking about me like I'm not here, but I am and I don't like what you're saying about me."),
      line(44, 45.7, "Jeremy, I don't think she was referring to you."),
      line(45.7, 46.7, "How could she not be?"),
      line(46.7, 51.3, "You guys know how much I hate sandwiches and love being negative."),
      line(51.4, 52.7, "I didn't know you hated sandwiches."),
      line(52.7, 54.2, "Why do you think I'm eating soup, Stephen?"),
      line(54.2, 56.8, "It's like a hundred degrees outside."),
      line(56.9, 58.4, "I guess that makes sense."),
      line(58.4, 60.5, "Look, Jeremy, I wasn't referring to you, really."),
      line(60.5, 62.1, "Promise?"),
      line(62.2, 64, "I promise."),
    ],
  },
  {
    slug: "desert-island",
    videoId: "QCUyhiF6-0Q",
    title: "The ocean blaster",
    intro: "Lost on an island, the group meets an inventor with a very bad idea.",
    level: "B1",
    channel: "Studio C",
    lines: [
      line(45.4, 47.2, "Um, anyone thirsty?"),
      line(47.2, 49.3, "Yeah! Yeah!"),
      line(49.4, 51.6, "Well, you're in luck."),
      line(51.6, 53.6, "Drink up."),
      line(60.9, 63.3, "Are you crazy? This is salt water!"),
      line(63.3, 69.1, "No, no, no, my friends, that is fresh water that has been molecularly altered with this."),
      line(69.2, 72.4, "The Ocean Blaster 2000!"),
      line(72.5, 74.1, "I can see you're impressed."),
      line(74.1, 75.8, "Let me explain how it works."),
    ],
  },
];

export function getDubScene(slug: string): DubScene | undefined {
  return DUB_SCENES.find((scene) => scene.slug === slug);
}

export function getSceneRange(scene: DubScene): { start: number; end: number } {
  return { start: Math.max(0, scene.lines[0].start - LEAD_IN_S), end: scene.lines[scene.lines.length - 1].end + TAIL_S };
}

export function getSceneSeconds(scene: DubScene): number {
  const { start, end } = getSceneRange(scene);
  return Math.round(end - start);
}
