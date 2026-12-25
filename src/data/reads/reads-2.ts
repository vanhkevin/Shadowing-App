import type { DailyRead } from "./types";

// Days 11–20.
export const READS_2: DailyRead[] = [
  {
    id: "read-000011",
    title: "Why democracy needs losers who accept losing",
    topic: "Politics",
    summary: "We usually judge democracy by who wins. Its real test is what the losers do the next morning.",
    blocks: [
      {
        type: "p",
        text: "On election night, all eyes are on the winner. But the most important moment in a democracy may come the next day, when the losing side says: we lost and we will try again next time.",
      },
      { type: "h", text: "A way to change rulers without blood" },
      {
        type: "p",
        text: "For most of history, power changed hands through war, murder or the death of a king. The Austrian-British philosopher Karl Popper argued that the main question of politics is not “who should rule?” Any ruler can be bad. The better question is: how can we remove bad rulers without violence? His answer was democracy. Its greatest value is not that the people always choose well. It is that they can change their mind peacefully.",
      },
      {
        type: "p",
        text: "The political scientist Adam Przeworski put it in one short sentence: democracy is a system in which parties lose elections. If one side can never lose, there is no democracy, whatever the voting looks like.",
      },
      { type: "h", text: "Why would anyone accept losing?" },
      {
        type: "p",
        text: "Losers accept defeat when two things are true. First, they believe the rules were fair. Second, they believe they will get another real chance. Losing today is acceptable if winning tomorrow is still possible. This is why free courts, a free press and fair counting matter so much. They protect the loser's future, not only the winner's present.",
      },
      {
        type: "p",
        text: "The same idea works in smaller groups: a class, a company, a family. When people trust the process, they can disagree strongly and still stay together. When they stop trusting it, every loss feels permanent and every argument becomes a fight. Learning to lose well is not weakness. It is what makes living together possible.",
      },
    ],
    words: [
      { word: "ruler", meaning: "a person who controls a country" },
      { word: "violence", meaning: "actions that hurt or kill people" },
      { word: "peacefully", meaning: "without fighting" },
      { word: "defeat", meaning: "losing a fight, game or election" },
      { word: "process", meaning: "the steps or rules used to do something" },
      { word: "permanent", meaning: "lasting forever" },
    ],
    grammar: {
      point: "first conditional (if + present, will + verb)",
      explanation: "We use if + present simple, will + verb for a real possibility in the future.",
      examples: [
        "If the rules are fair, the losers will accept the result.",
        "If you lose today, you will get another chance.",
        "If people stop trusting the process, they will fight.",
      ],
    },
    questions: [
      {
        question: "What did Popper think was the better question in politics?",
        options: [
          "How can we remove bad rulers without violence?",
          "How can we find the wisest person to rule us?",
          "How can we make sure the people always choose well?",
        ],
        answer: 0,
      },
      {
        question: "When do losers accept defeat, according to the article?",
        options: [
          "When the rules are fair and they can try again",
          "When the winner promises to give them some power",
          "When they lose by a very large number of votes",
        ],
        answer: 0,
      },
      {
        question: "What does Przeworski's sentence mean?",
        options: [
          "If one side can never lose, it is not a democracy",
          "If a party loses, the election was not fair",
          "If many parties lose, democracy has stopped working",
        ],
        answer: 0,
      },
    ],
    think: "When did you last lose an argument or a vote? What made it easy or hard to accept?",
    apply:
      "Next time your group makes a decision, agree on the rule first (vote, the expert decides, or everyone agrees). People accept a result much more easily when they agreed on the rule before they knew the result.",
    sources: [
      { title: "Stanford Encyclopedia of Philosophy: Democracy", href: "https://plato.stanford.edu/entries/democracy/" },
      { title: "Karl Popper, The Open Society and Its Enemies (overview)", href: "https://en.wikipedia.org/wiki/The_Open_Society_and_Its_Enemies" },
      { title: "Peaceful transition of power", href: "https://en.wikipedia.org/wiki/Peaceful_transition_of_power" },
    ],
  },
  {
    id: "read-000012",
    title: "Fluent is not true: why AI makes things up",
    topic: "AI",
    summary:
      "AI can write a confident answer that is completely wrong. The reason is not a bug in one app. It comes from how these systems are trained and tested.",
    blocks: [
      {
        type: "p",
        text: "In 2023, two lawyers in New York gave a court a document full of earlier cases to support their argument. The cases sounded real. They had names, dates and quotes. But none of them existed. A chatbot had invented them. The judge fined the lawyers and the case became famous around the world.",
      },
      { type: "h", text: "Why machines guess" },
      {
        type: "p",
        text: "AI researchers call this “hallucination”: the system produces something that sounds right but is false. Why does it happen? A language model learns to produce text that is likely to come next. Fluent, confident sentences are very common in its training data. Saying “I don't know” is much less common.",
      },
      {
        type: "p",
        text: "A 2025 paper from OpenAI researchers added another reason. Many tests that measure AI give points for correct answers and nothing for “I don't know”. It is like a multiple-choice exam with no penalty for wrong answers: the best strategy is always to guess. If we reward guessing, we should not be surprised when machines guess.",
      },
      { type: "h", text: "Sounding sure is not being right" },
      {
        type: "p",
        text: "The deeper lesson is about people too. We tend to trust speakers who are fluent and confident. But fluency is about how something is said, not whether it is true. A smooth answer from a person or a machine still needs checking.",
      },
      {
        type: "p",
        text: "So use AI the way a good editor uses a fast junior writer: helpful for ideas and first drafts, but every important fact must be checked against a real source. The more serious the decision, the more checking it needs.",
      },
    ],
    words: [
      { word: "invent", meaning: "make up something that is not true" },
      { word: "fine", meaning: "make someone pay money as a punishment" },
      { word: "fluent", meaning: "speaking or writing smoothly and easily" },
      { word: "confident", meaning: "sure about yourself or your answer" },
      { word: "penalty", meaning: "a punishment for breaking a rule" },
      { word: "draft", meaning: "an early version of a piece of writing" },
    ],
    grammar: {
      point: "the more …, the more …",
      explanation: "We use the + comparative, the + comparative to show that two things change together.",
      examples: [
        "The more serious the decision, the more checking it needs.",
        "The more you practise, the better you get.",
        "The faster the answer, the less I trust it.",
      ],
    },
    questions: [
      {
        question: "What happened in the New York court case in 2023?",
        options: [
          "A judge asked a chatbot to choose the winner",
          "Lawyers used cases that a chatbot had invented",
          "A chatbot was allowed to speak as a lawyer",
        ],
        answer: 1,
      },
      {
        question: "According to the 2025 paper, why do many tests encourage AI to guess?",
        options: [
          "They take away points for every wrong answer",
          "They give nothing for “I don't know”",
          "They ask questions that nobody can answer",
        ],
        answer: 1,
      },
      {
        question: "What is the deeper lesson of the article?",
        options: [
          "People who speak with confidence usually know the facts",
          "Sounding fluent is not the same as being right",
          "AI should never be used for writing first drafts",
        ],
        answer: 1,
      },
    ],
    think: "Have you ever believed something because the person said it very confidently? How did you find out the truth?",
    apply:
      "The next time an AI gives you an important fact, a date, a number or a quote, ask it for the source and open that source yourself. If you can't find it, treat the fact as unproven.",
    sources: [
      { title: "Kalai et al. (2025), Why Language Models Hallucinate", href: "https://arxiv.org/abs/2509.04664" },
      { title: "Mata v. Avianca, Inc. (the fake-cases court case)", href: "https://en.wikipedia.org/wiki/Mata_v._Avianca,_Inc." },
      { title: "Hallucination (artificial intelligence)", href: "https://en.wikipedia.org/wiki/Hallucination_(artificial_intelligence)" },
    ],
  },
  {
    id: "read-000013",
    title: "The trolley problem: results or rules?",
    topic: "Philosophy",
    summary: "Would you pull a lever to save five people if it killed one? Your answer shows which of two great moral theories you lean towards.",
    blocks: [
      {
        type: "p",
        text: "A runaway train is heading towards five workers on the track. You are standing next to a lever. If you pull it, the train moves to another track, where it will kill one worker instead. Do you pull it? Most people say yes. The British philosopher Philippa Foot described a version of this problem in 1967.",
      },
      { type: "h", text: "Two ways of judging" },
      {
        type: "p",
        text: "The first answer comes from a theory called consequentialism, made famous by John Stuart Mill. What matters is the result: choose the action that brings the most good and the least harm. Five lives are more than one, so pull the lever.",
      },
      {
        type: "p",
        text: "The second comes from the German philosopher Immanuel Kant. Some actions are wrong whatever the result. Kant said we must treat people never merely as a means to an end, but always also as ends in themselves. People are not tools.",
      },
      { type: "h", text: "The bridge" },
      {
        type: "p",
        text: "The American philosopher Judith Jarvis Thomson made the puzzle harder. Now you are on a bridge above the track, next to a very large person. If you push them off, their body will stop the train and save the five. The numbers are the same: one dies, five live. Yet most people refuse to push. Pushing someone uses them as a tool. Pulling a lever doesn't feel the same, even if the result is identical.",
      },
      {
        type: "p",
        text: "This is not just a classroom game. Doctors deciding who gets a scarce treatment and engineers programming self-driving cars face versions of it. The MIT Moral Machine project collected millions of answers from around the world and found that people in different cultures choose differently. There is no easy answer, but knowing which way you lean helps you see your own reasons more clearly.",
      },
    ],
    words: [
      { word: "runaway", meaning: "moving out of control" },
      { word: "lever", meaning: "a bar you pull or push to make a machine work" },
      { word: "harm", meaning: "damage or injury" },
      { word: "means to an end", meaning: "something used only to get something else" },
      { word: "identical", meaning: "exactly the same" },
      { word: "scarce", meaning: "not enough for everyone" },
    ],
    grammar: {
      point: "second conditional for imagined situations",
      explanation: "We use if + past simple, would + verb for situations that are imagined or unlikely.",
      examples: [
        "Would you pull the lever if it killed one person?",
        "If I were on the bridge, I wouldn't push anyone.",
        "If the numbers were different, would you change your answer?",
      ],
    },
    questions: [
      {
        question: "According to consequentialism, what matters most?",
        options: ["The rule you follow", "The feelings you have when you act", "The result of the action"],
        answer: 2,
      },
      {
        question: "What did Kant say about people?",
        options: [
          "They should choose what helps the largest number",
          "They can be used as tools if it saves lives",
          "They must never be used merely as tools",
        ],
        answer: 2,
      },
      {
        question: "Why do most people refuse to push the person off the bridge?",
        options: ["More people would die than with the lever", "They don't believe it would stop the train", "Pushing someone uses them as a tool"],
        answer: 2,
      },
    ],
    think: "Would you pull the lever? Would you push the person? If your answers are different, what is the reason?",
    apply:
      "When you face a hard choice, ask two questions: Which option gives the best result? Which option treats everyone with respect? If both questions point the same way, you can act with confidence. If not, you have found the real problem.",
    sources: [
      { title: "Stanford Encyclopedia of Philosophy: Consequentialism", href: "https://plato.stanford.edu/entries/consequentialism/" },
      { title: "Stanford Encyclopedia of Philosophy: Kant's Moral Philosophy", href: "https://plato.stanford.edu/entries/kant-moral/" },
      { title: "MIT Moral Machine", href: "https://www.moralmachine.net/" },
    ],
  },
  {
    id: "read-000014",
    title: "Security and the weakest link",
    topic: "IT",
    summary: "The strongest lock is useless if someone opens the door for the thief. Security is about the whole chain, especially the human part.",
    blocks: [
      {
        type: "p",
        text: "Imagine a bank with a steel door, cameras and alarms. A visitor in a delivery uniform walks in with a box and a friendly smile. A worker holds the door open. All the technology was strong. The human link was not.",
      },
      { type: "h", text: "A chain is only as strong as its weakest link" },
      {
        type: "p",
        text: "Security experts often use this old saying. Attackers don't try to break the strongest part of a system. They look for the weakest. Very often, that is a person. Kevin Mitnick, one of the most famous hackers of the 1990s, said that many of his attacks used no clever technology at all. He simply phoned people, pretended to be a colleague and asked for passwords. This is called social engineering.",
      },
      {
        type: "p",
        text: "Today it usually arrives as an email or message: “Your account will be closed. Click here now.” The goal is to make you act fast, before you think.",
      },
      { type: "h", text: "Rules that fit humans" },
      {
        type: "p",
        text: "Bad security rules can make the human link even weaker. For years, websites forced people to use short passwords full of symbols, like “Tr0ub4dor&3” and to change them every few months. People could not remember them, so they wrote them on notes or reused them everywhere. The web comic xkcd showed that four random common words, like “correct horse battery staple”, are both easier to remember and harder to guess.",
      },
      {
        type: "p",
        text: "The US standards agency NIST now agrees. Its guidelines say length matters more than strange symbols and that people should not be forced to change passwords without a reason. The deeper lesson: good security is designed around how people really behave, not how we wish they behaved.",
      },
    ],
    words: [
      { word: "alarm", meaning: "a device that makes a loud noise to warn people" },
      { word: "link", meaning: "one ring in a chain; a connection" },
      { word: "attacker", meaning: "a person who tries to break into or damage something" },
      { word: "pretend", meaning: "act as if something is true when it is not" },
      { word: "colleague", meaning: "a person you work with" },
      { word: "guideline", meaning: "advice about how to do something" },
    ],
    grammar: {
      point: "make / force someone do / to do something",
      explanation: "We use make + person + verb (no to) and force + person + to + verb for actions people must do.",
      examples: ["The goal is to make you act fast.", "Websites forced people to change their passwords.", "My boss made me use a longer password."],
    },
    questions: [
      {
        question: "What do attackers usually look for?",
        options: ["The weakest part of a system", "The newest part", "The most expensive part of a system"],
        answer: 0,
      },
      {
        question: "What is social engineering?",
        options: [
          "Tricking people into giving access or information",
          "Teaching workers how to use social media safely",
          "Breaking passwords with a very fast computer",
        ],
        answer: 0,
      },
      {
        question: "What does NIST now say about passwords?",
        options: [
          "Length matters more than strange symbols",
          "Symbols matter more than the number of letters",
          "People should change them every few months",
        ],
        answer: 0,
      },
    ],
    think: "Have you ever received a message that tried to make you act fast? What made it look real?",
    apply:
      "Make one strong password today: four or five random words you can picture together. Turn on two-step login for your main email account. And when a message says “act now”, wait one minute before you click.",
    sources: [
      { title: "xkcd 936: Password Strength", href: "https://xkcd.com/936/" },
      { title: "NIST SP 800-63B: Digital Identity Guidelines", href: "https://pages.nist.gov/800-63-4/sp800-63b.html" },
      { title: "Social engineering (security)", href: "https://en.wikipedia.org/wiki/Social_engineering_(security)" },
    ],
  },
  {
    id: "read-000015",
    title: "Why we care about games that don't matter",
    topic: "Sports",
    summary: "Putting a ball in a net changes nothing in the world. Yet millions of people cry over it. A philosopher found out why.",
    blocks: [
      {
        type: "p",
        text: "In golf, the goal is to put a small ball into a hole. The easiest way would be to walk over and drop it in. But that is not allowed. You must hit it with a stick from hundreds of metres away. Why do we make things harder on purpose?",
      },
      { type: "h", text: "Unnecessary obstacles" },
      {
        type: "p",
        text: "In 1978, the Canadian philosopher Bernard Suits wrote a famous definition: playing a game is the voluntary attempt to overcome unnecessary obstacles. The rules of a game make an easy goal hard and we accept them freely because the difficulty is the point. Nobody wants to win a race by taking a taxi.",
      },
      {
        type: "p",
        text: "Suits suggested that games may be what humans would do in a perfect world where all work was finished. In games, we choose our problems for the joy of solving them. That makes play one of the freest things we do.",
      },
      { type: "h", text: "“We won”" },
      {
        type: "p",
        text: "But why do fans care so much about games they don't even play? In 1976, the psychologist Robert Cialdini studied American university students. After their football team won, more students wore clothes with the university's name the next Monday. They also said “we won”. After a loss, they more often said “they lost”. Cialdini called this “basking in reflected glory”.",
      },
      {
        type: "p",
        text: "Supporting a team gives people a group to belong to, a shared story and a safe place for strong feelings. The result changes nothing practical, but the belonging is very real. Sport lets us feel together what everyday life rarely allows: hope, fear and joy, all in ninety minutes.",
      },
    ],
    words: [
      { word: "on purpose", meaning: "because you want to, not by accident" },
      { word: "voluntary", meaning: "done because you choose to" },
      { word: "obstacle", meaning: "something that blocks your way" },
      { word: "overcome", meaning: "succeed in dealing with a problem" },
      { word: "glory", meaning: "great honour and praise" },
      { word: "belong", meaning: "feel that you are part of a group" },
    ],
    grammar: {
      point: "would for imagined situations",
      explanation: "We use would + verb to talk about something imagined, not real.",
      examples: [
        "The easiest way would be to walk over and drop it in.",
        "Games may be what humans would do in a perfect world.",
        "I would play more football if I had time.",
      ],
    },
    questions: [
      {
        question: "How did Bernard Suits define playing a game?",
        options: [
          "Trying to beat other people under strict rules",
          "Freely trying to overcome unnecessary obstacles",
          "Reaching a goal in the easiest possible way",
        ],
        answer: 1,
      },
      {
        question: "What did students do after their team won, in Cialdini's study?",
        options: [
          "They said “they won” and went back to their studies",
          "They said “we won” and wore university clothes",
          "They bought tickets for the next game",
        ],
        answer: 1,
      },
      {
        question: "According to the article, what does supporting a team give people?",
        options: [
          "A practical change in their daily lives",
          "A group to belong to and a shared story",
          "A chance to forget their feelings for a while",
        ],
        answer: 1,
      },
    ],
    think: "Which game or team do you care about? What does it give you that daily life doesn't?",
    apply:
      "Turn one boring task into a game this week: add a rule, a time limit or a score. Notice whether the “unnecessary obstacle” makes the task more interesting.",
    sources: [
      { title: "Bernard Suits, author of The Grasshopper: Games, Life and Utopia", href: "https://en.wikipedia.org/wiki/Bernard_Suits" },
      {
        title: "Cialdini et al. (1976), Basking in reflected glory: three (football) field studies",
        href: "https://doi.org/10.1037/0022-3514.34.3.366",
      },
      { title: "Basking in reflected glory", href: "https://en.wikipedia.org/wiki/Basking_in_reflected_glory" },
    ],
  },
  {
    id: "read-000016",
    title: "Debugging is the scientific method",
    topic: "Programming",
    summary: "When code breaks, guessing wastes hours. Good programmers fix bugs the way scientists test ideas.",
    blocks: [
      {
        type: "p",
        text: "In 1947, engineers working on the Harvard Mark II computer found a moth stuck inside the machine. They taped it into their logbook with a note: “First actual case of bug being found.” The word “bug” for a technical problem was already old, but the computer scientist Grace Hopper loved telling this story and helped make it famous.",
      },
      { type: "img", text: "Grace Hopper, a pioneer of programming, loved telling the story of the moth." },
      { type: "h", text: "Guessing is not a method" },
      {
        type: "p",
        text: "When a program breaks, beginners often change things at random and hope. Sometimes the bug disappears, but they don't know why, so it comes back. Experienced programmers work differently. They follow the same steps as a scientist.",
      },
      {
        type: "p",
        text: "First, observe: what exactly happens and when? Second, make a hypothesis: “Maybe the date is in the wrong format.” Third, design a test that could prove the hypothesis wrong. Fourth, run it. If the test fails, you have learned something and you choose the next hypothesis. Each round makes the space where the bug can hide smaller.",
      },
      { type: "h", text: "Trying to prove yourself wrong" },
      {
        type: "p",
        text: "The philosopher Karl Popper argued that science moves forward by falsification. You can never prove a theory true forever, but one clear failed test can prove it false. A good scientist doesn't look for evidence that they are right. They look for evidence that they are wrong.",
      },
      {
        type: "p",
        text: "This is hard for humans. We like to be right, so we look for proof that supports our first idea. In debugging, that habit is expensive. The fastest programmers are not the ones who guess well. They are the ones who test their guesses honestly and let the evidence change their mind.",
      },
    ],
    words: [
      { word: "moth", meaning: "an insect like a butterfly that flies at night" },
      { word: "logbook", meaning: "a book where you write what happens each day" },
      { word: "at random", meaning: "without a plan or pattern" },
      { word: "observe", meaning: "watch carefully" },
      { word: "hypothesis", meaning: "an idea that you test to see if it is true" },
      { word: "evidence", meaning: "facts that show if something is true" },
    ],
    grammar: {
      point: "imperatives for steps (First, observe …)",
      explanation: "We use the base form of the verb, with no subject, to give instructions or steps.",
      examples: ["First, observe what exactly happens.", "Make a hypothesis and test it.", "Don't change things at random."],
    },
    questions: [
      {
        question: "What did engineers find in the Harvard Mark II in 1947?",
        options: ["A broken cable", "A wrong number written in the logbook", "A moth stuck inside the machine"],
        answer: 2,
      },
      {
        question: "What is the third step of debugging in the article?",
        options: [
          "Look for more proof that your first idea is right",
          "Change several things at once and see what happens",
          "Design a test that could prove your idea wrong",
        ],
        answer: 2,
      },
      {
        question: "What did Popper say about scientific theories?",
        options: [
          "Enough good tests can prove them true forever",
          "They don't need tests if experts agree",
          "One clear failed test can prove them false",
        ],
        answer: 2,
      },
    ],
    think: "When something goes wrong in your life, do you guess or do you test? Think of a recent example.",
    apply:
      "Next time something stops working (a phone, a recipe, a habit), write down one hypothesis and one small test that could prove it wrong. Change only one thing at a time.",
    sources: [
      { title: "Stanford Encyclopedia of Philosophy: Karl Popper", href: "https://plato.stanford.edu/entries/popper/" },
      { title: "The Debugging Book: tools and techniques for debugging", href: "https://www.debuggingbook.org/" },
      { title: "Software bug, including the 1947 moth", href: "https://en.wikipedia.org/wiki/Software_bug" },
    ],
  },
  {
    id: "read-000017",
    title: "Plato's cave: the shadows we mistake for reality",
    topic: "Philosophy",
    summary: "2,400 years ago, Plato imagined people who only ever saw shadows. The story asks how much of what we see is real.",
    blocks: [
      {
        type: "p",
        text: "In his book The Republic, Plato tells a story. Prisoners have lived their whole lives in a cave, chained so they can only look at the wall in front of them. Behind them burns a fire. People walk past the fire carrying objects and the objects throw shadows on the wall. The prisoners have never seen anything else, so they believe the shadows are the real world.",
      },
      { type: "img", text: "The cave: prisoners watch shadows while the real objects and the fire are behind them." },
      { type: "h", text: "Leaving the cave" },
      {
        type: "p",
        text: "One day, a prisoner is freed and turned around. The fire hurts their eyes. The real objects look strange and less real than the familiar shadows. Then they are pulled up out of the cave into the sunlight. At first they are blinded. Slowly, they see trees, water and finally the sun itself. They understand that everything below was only a copy of a copy.",
      },
      {
        type: "p",
        text: "The freed prisoner goes back down to tell the others. But now their eyes are not used to the dark and they can't play the shadow games as well. The prisoners laugh at them and decide that going up is dangerous. Plato hints that they might even kill anyone who tried to free them, just as Athens killed his teacher Socrates.",
      },
      { type: "h", text: "Our own shadows" },
      {
        type: "p",
        text: "For Plato, education is not putting information into empty heads. It is turning the whole person around to face what is real. The story also explains why learning can be painful. Leaving familiar ideas feels uncomfortable and people often prefer comfortable shadows.",
      },
      {
        type: "p",
        text: "Today the shadows can be headlines, short videos or a feed designed to show us what we already like. The question Plato asks is still useful: am I looking at the thing itself, or at a shadow of it?",
      },
    ],
    words: [
      { word: "prisoner", meaning: "a person who is kept somewhere and is not free" },
      { word: "chained", meaning: "held by a chain so you can't move" },
      { word: "shadow", meaning: "a dark shape made when something blocks light" },
      { word: "familiar", meaning: "well known to you" },
      { word: "blinded", meaning: "unable to see for a time" },
      { word: "hint", meaning: "say something in an indirect way" },
    ],
    grammar: {
      point: "be used to + noun / -ing",
      explanation: "We use be used to for something that feels normal because we have done it many times.",
      examples: ["Their eyes are not used to the dark.", "I'm used to getting up early.", "My friends aren't used to reading long books."],
    },
    questions: [
      {
        question: "What do the prisoners believe is the real world?",
        options: ["The shadows on the wall", "The fire", "The objects that people carry past"],
        answer: 0,
      },
      {
        question: "What happens when the freed prisoner returns to the cave?",
        options: ["The others laugh and refuse to leave", "The others thank them and follow them out", "The others have already left the cave"],
        answer: 0,
      },
      {
        question: "What is education, according to Plato?",
        options: [
          "Turning the whole person to face what is real",
          "Putting as much information as possible into the mind",
          "Learning to describe the shadows better than others",
        ],
        answer: 0,
      },
    ],
    think: "What is one “shadow” in your life, something you believed until you saw the real thing?",
    apply:
      "Choose one news story you saw this week and find the original source: the study, the full speech or the official data. Compare it with the headline. How far was the shadow from the thing itself?",
    sources: [
      { title: "Plato, The Republic (Project Gutenberg)", href: "https://www.gutenberg.org/ebooks/1497" },
      { title: "Stanford Encyclopedia of Philosophy: Plato", href: "https://plato.stanford.edu/entries/plato/" },
      { title: "Allegory of the cave (overview)", href: "https://en.wikipedia.org/wiki/Allegory_of_the_cave" },
    ],
  },
  {
    id: "read-000018",
    title: "Why we crave what harms us",
    topic: "Cooking",
    summary: "Our taste for sugar, fat and salt once kept us alive. In a world full of cheap snacks, the same taste works against us.",
    blocks: [
      {
        type: "p",
        text: "Why is it so easy to eat a whole bag of crisps and so hard to eat a whole plate of broccoli? The answer is not that you are weak. It is that your body was built for a world that no longer exists.",
      },
      { type: "h", text: "A body built for scarcity" },
      {
        type: "p",
        text: "For most of human history, food was hard to find. Sweet fruit meant energy. Fat meant survival through hard times. Salt was rare and necessary. People who loved these tastes ate more of them and survived more often. Over many generations, the love of sugar, fat and salt became part of us.",
      },
      {
        type: "p",
        text: "Scientists call this evolutionary mismatch: a trait that helped in an old environment causes problems in a new one. Today, sugar, fat and salt are cheap and everywhere and food companies design products that combine them in ways nature rarely did.",
      },
      { type: "h", text: "What one experiment showed" },
      {
        type: "p",
        text: "In 2019, the scientist Kevin Hall and his team at the US National Institutes of Health did a careful study. Twenty adults lived in a clinic for a month. For two weeks they ate ultra-processed food and for two weeks mostly whole foods. Both diets offered the same amounts of sugar, fat and fibre and people could eat as much as they wanted. On the ultra-processed diet, they ate about 500 more calories a day and gained weight. They ate faster, too.",
      },
      {
        type: "p",
        text: "The lesson is not to blame yourself. Willpower alone is a weak tool against a body designed by millions of years of hunger. A better strategy is to change your environment: what you buy, what is visible at home and how fast you eat. It is easier to win a fight you avoid.",
      },
    ],
    words: [
      { word: "crave", meaning: "want something very strongly" },
      { word: "scarcity", meaning: "a situation where there is not enough of something" },
      { word: "survival", meaning: "staying alive" },
      { word: "generation", meaning: "all the people born at about the same time" },
      { word: "trait", meaning: "a quality that is part of a person or animal" },
      { word: "willpower", meaning: "the ability to control what you do" },
    ],
    grammar: {
      point: "it is easy / hard + to + verb",
      explanation: "We use it is + adjective + to + verb to talk about how easy or difficult an action is.",
      examples: [
        "It is so easy to eat a whole bag of crisps.",
        "It is easier to win a fight you avoid.",
        "It is hard to change habits without a plan.",
      ],
    },
    questions: [
      {
        question: "Why did humans develop a love of sugar, fat and salt?",
        options: [
          "Food companies taught children to like these tastes",
          "These tastes helped people survive hard times",
          "These foods were everywhere in the past",
        ],
        answer: 1,
      },
      {
        question: "What happened on the ultra-processed diet in Hall's study?",
        options: ["They ate more slowly and enjoyed food less", "They ate about 500 more calories a day", "They ate about 500 fewer calories a day"],
        answer: 1,
      },
      {
        question: "What strategy does the article suggest?",
        options: ["Use more willpower", "Change your environment", "Stop eating sugar, fat and salt completely"],
        answer: 1,
      },
    ],
    think: "Which food is hardest for you to stop eating? Where is it in your home right now?",
    apply:
      "Make one small change to your environment this week: keep fruit on the table and snacks in a high cupboard, or put food on a plate instead of eating from the bag. Watch what happens without trying harder.",
    sources: [
      {
        title: "Hall et al. (2019), Ultra-processed diets cause excess calorie intake and weight gain (Cell Metabolism)",
        href: "https://doi.org/10.1016/j.cmet.2019.05.008",
      },
      { title: "Evolutionary mismatch (overview)", href: "https://en.wikipedia.org/wiki/Evolutionary_mismatch" },
      { title: "Ultra-processed food", href: "https://en.wikipedia.org/wiki/Ultra-processed_food" },
    ],
  },
  {
    id: "read-000019",
    title: "Can a machine think? Turing's test and Searle's room",
    topic: "AI",
    summary:
      "In 1950, Alan Turing proposed a simple test for machine intelligence. Thirty years later, John Searle imagined a room that seemed to break it.",
    blocks: [
      {
        type: "p",
        text: "“Can machines think?” In 1950, the British mathematician Alan Turing said this question was too vague to answer. So he replaced it with a game. A judge chats by text with two hidden players: a human and a machine. If the judge can't reliably tell which is which, Turing said, we have no good reason to deny that the machine thinks.",
      },
      { type: "h", text: "The Chinese room" },
      {
        type: "p",
        text: "In 1980, the American philosopher John Searle answered with a famous thought experiment. Imagine a person who speaks no Chinese locked in a room. People pass in questions written in Chinese. The person has a huge rule book that says which symbols to send back for which symbols come in and follows the rules perfectly. Outside, people think the room understands Chinese. But inside, nobody understands anything.",
      },
      {
        type: "p",
        text: "Searle's point: a computer is like the person in the room. It follows rules about symbols without knowing what they mean. Passing Turing's test shows good behaviour, not understanding.",
      },
      { type: "h", text: "The systems reply" },
      {
        type: "p",
        text: "Many philosophers were not convinced. The person doesn't understand Chinese, they said, but maybe the whole system does: the person, the rule book and the room together. After all, no single cell in your brain understands English, yet you do. Searle replied that even if the person memorised the whole book, there would still be no understanding.",
      },
      {
        type: "p",
        text: "Today's chatbots have made this debate practical. They can pass many conversation tests, yet people still argue about whether they understand anything. Perhaps the real lesson is that we don't fully know what understanding is, even in ourselves. Turing and Searle gave us two tools: judge by behaviour and ask what is happening inside.",
      },
    ],
    words: [
      { word: "vague", meaning: "not clear or exact" },
      { word: "reliably", meaning: "in a way you can trust, again and again" },
      { word: "deny", meaning: "say that something is not true" },
      { word: "thought experiment", meaning: "an imagined situation used to test an idea" },
      { word: "symbol", meaning: "a sign or mark that stands for something" },
      { word: "convinced", meaning: "sure that something is true" },
    ],
    grammar: {
      point: "even if for a condition that changes nothing",
      explanation: "We use even if to say that the result is the same whether or not the condition is true.",
      examples: [
        "Even if the person memorised the whole book, they still wouldn't understand.",
        "Even if it rains, we'll play.",
        "Even if you pass the test, you may not understand the topic.",
      ],
    },
    questions: [
      {
        question: "What did Turing replace the question “Can machines think?” with?",
        options: [
          "A maths exam that only a machine could pass",
          "A race to see which computer works fastest",
          "A chat game with a human and a machine",
        ],
        answer: 2,
      },
      {
        question: "What was Searle's point with the Chinese room?",
        options: [
          "A computer needs more rules to learn Chinese",
          "People follow rules more carefully than computers",
          "Following rules is not the same as understanding",
        ],
        answer: 2,
      },
      {
        question: "What does the systems reply say?",
        options: ["Maybe the person slowly learns some Chinese", "Maybe the rule book is missing some symbols", "Maybe the whole system understands"],
        answer: 2,
      },
    ],
    think: "Do you think a chatbot understands you? What would convince you either way?",
    apply:
      "Ask a chatbot a question that needs real-world common sense, such as what happens if you put a phone in the freezer overnight. Then ask a strange follow-up. Notice where its answers seem to understand and where they seem to follow patterns.",
    sources: [
      { title: "Turing (1950), Computing Machinery and Intelligence", href: "https://doi.org/10.1093/mind/LIX.236.433" },
      { title: "Stanford Encyclopedia of Philosophy: The Turing Test", href: "https://plato.stanford.edu/entries/turing-test/" },
      { title: "Stanford Encyclopedia of Philosophy: The Chinese Room Argument", href: "https://plato.stanford.edu/entries/chinese-room/" },
    ],
  },
  {
    id: "read-000020",
    title: "Power must check power",
    topic: "Politics",
    summary: "The best political systems don't depend on good leaders. They are built so that even bad leaders can't do too much harm.",
    blocks: [
      {
        type: "p",
        text: "Imagine choosing the most honest, intelligent person in your country and giving them total power. It might work for a while. But people change, mistakes happen and the next leader might be terrible. Total power has no brakes.",
      },
      { type: "h", text: "Montesquieu's idea" },
      {
        type: "p",
        text: "In 1748, the French thinker Montesquieu wrote The Spirit of the Laws. He studied many governments and noticed that people with power tend to use it until they meet limits. His solution was not to find better people. It was to arrange things so that power should be a check to power. He divided government into three parts: one makes laws, one carries them out and one judges. Each part can stop the others.",
      },
      { type: "h", text: "If men were angels" },
      {
        type: "p",
        text: "The writers of the American Constitution took this idea seriously. In 1788, James Madison wrote in The Federalist No. 51: “Ambition must be made to counteract ambition.” He added: “If men were angels, no government would be necessary.” Since people are not angels, the system must use their own ambition to watch and limit each other.",
      },
      {
        type: "p",
        text: "This is a strange but wise kind of design. It doesn't hope for good people. It expects selfish people and turns their selfishness into protection. Courts that can stop a president, a parliament that controls money and a free press that asks hard questions all work this way.",
      },
      {
        type: "p",
        text: "The idea is useful far beyond government. In a company, the person who spends money should not be the only person who checks the accounts. In software, code is often reviewed by someone other than its writer. Good systems assume mistakes and bad intentions and build in a second pair of eyes.",
      },
    ],
    words: [
      { word: "brake", meaning: "the part that makes a car slow down or stop" },
      { word: "limit", meaning: "the greatest amount allowed" },
      { word: "divide", meaning: "separate into parts" },
      { word: "ambition", meaning: "a strong wish to succeed or get power" },
      { word: "counteract", meaning: "act against something to reduce its effect" },
      { word: "selfish", meaning: "caring only about yourself" },
    ],
    grammar: {
      point: "should not for advice and rules",
      explanation: "We use should / should not + verb to say what is right or wrong to do.",
      examples: [
        "The person who spends money should not be the only person who checks the accounts.",
        "Power should be a check to power.",
        "You shouldn't review your own work alone.",
      ],
    },
    questions: [
      {
        question: "What was Montesquieu's solution to the danger of power?",
        options: ["Arrange things so that power checks power", "Choose leaders who are honest and intelligent", "Give all the power to the courts"],
        answer: 0,
      },
      {
        question: "What did Madison mean by “If men were angels, no government would be necessary”?",
        options: [
          "People are not perfect, so power needs limits",
          "People are good, so they don't need any rules",
          "Leaders should try to live like angels",
        ],
        answer: 0,
      },
      {
        question: "Which example from outside government does the article give?",
        options: [
          "Code is checked by someone who didn't write it",
          "The fastest programmer leads the whole team",
          "A company spends its money without asking anyone",
        ],
        answer: 0,
      },
    ],
    think: "In your work or family, who checks the decisions of the most powerful person? What happens if nobody does?",
    apply:
      "Find one important thing you do alone, like sending money, publishing work or making a big purchase and add one check: a second person, a waiting day or a checklist.",
    sources: [
      { title: "James Madison, The Federalist No. 51 (Avalon Project, Yale)", href: "https://avalon.law.yale.edu/18th_century/fed51.asp" },
      { title: "Stanford Encyclopedia of Philosophy: Montesquieu", href: "https://plato.stanford.edu/entries/montesquieu/" },
      { title: "Separation of powers", href: "https://en.wikipedia.org/wiki/Separation_of_powers" },
    ],
  },
];
