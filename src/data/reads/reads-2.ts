import type { DailyRead } from "./types";

// Days 11–20.
export const READS_2: DailyRead[] = [
  {
    id: "read-000011",
    title: "What is democracy and why do we vote?",
    topic: "Politics",
    summary: "Democracy began in ancient Athens. The idea is simple. Making it work is not.",
    blocks: [
      {
        type: "p",
        text: "The word democracy comes from two Greek words: demos, “the people” and kratos, “power”. So democracy means “power of the people”. The idea started in Athens about 2,500 years ago.",
      },
      { type: "h", text: "From Athens to today" },
      {
        type: "p",
        text: "In Athens, citizens met in a large open space, discussed laws and voted on them directly. But “citizens” meant only free adult men. Women, slaves and foreigners had no vote. So it was a beginning, not a finished idea.",
      },
      {
        type: "p",
        text: "Most modern countries are too big for everyone to vote on every law. Instead, people vote for representatives, like members of parliament, who make laws for them. If voters don't like what they do, they can choose someone else at the next election.",
      },
      { type: "h", text: "Why voting matters" },
      {
        type: "p",
        text: "The most important thing about voting may be this: it allows a country to change its leaders without violence. In many periods of history, power changed hands through wars. Elections offer a peaceful way.",
      },
      {
        type: "p",
        text: "Democracy also needs more than elections. It needs free newspapers, courts that are fair and people who are allowed to disagree. Without these, an election can be just a show. A democracy works best when citizens stay informed, ask questions and take part, not only on election day.",
      },
    ],
    words: [
      { word: "citizen", meaning: "a person who legally belongs to a country" },
      { word: "directly", meaning: "without anyone or anything in between" },
      { word: "representative", meaning: "a person chosen to speak or act for others" },
      { word: "election", meaning: "a time when people vote to choose someone" },
      { word: "violence", meaning: "actions that hurt people" },
      { word: "informed", meaning: "knowing the facts about something" },
    ],
    grammar: {
      point: "be allowed to",
      explanation: "We use be allowed to + verb to say that something is permitted.",
      examples: [
        "Democracy needs people who are allowed to disagree.",
        "In Athens, women were not allowed to vote.",
        "Are we allowed to take photos here?",
      ],
    },
    questions: [
      {
        question: "What does the word democracy mean?",
        options: ["Power of the people", "Rule of the king", "Law of the gods"],
        answer: 0,
      },
      {
        question: "Who could vote in ancient Athens?",
        options: ["Everyone who lived there", "Only free adult men", "Only women"],
        answer: 1,
      },
      {
        question: "According to the article, what may be the most important thing about voting?",
        options: ["It is fun", "It makes laws longer", "It allows a peaceful change of leaders"],
        answer: 2,
      },
    ],
    think: "Besides voting, what is one way a citizen can take part in their community?",
  },
  {
    id: "read-000012",
    title: "Why AI makes things up",
    topic: "AI",
    summary: "Chatbots sometimes give answers that sound perfect but are completely false. There is a reason.",
    blocks: [
      {
        type: "p",
        text: "Ask a chatbot for a book about a small topic and it may give you a title, an author and a year. Everything sounds real. Then you search for the book and it doesn't exist. People call this an AI “hallucination”.",
      },
      { type: "h", text: "Sounding right, not being right" },
      {
        type: "p",
        text: "A chatbot learns patterns from huge amounts of text. When it answers, it builds the most likely sentence, word by word. Most of the time, likely words are also true words. But when it doesn't have good information, it still produces something that sounds right. It doesn't “know” that it doesn't know.",
      },
      {
        type: "p",
        text: "This can cause real problems. In 2023, lawyers in New York used a chatbot to prepare a court document. It included several court cases that had never happened. The judge noticed and the lawyers were fined.",
      },
      { type: "h", text: "How to use it safely" },
      {
        type: "p",
        text: "Companies are working to reduce these mistakes, for example by letting the AI search real sources and show links. But the mistakes haven't disappeared.",
      },
      {
        type: "p",
        text: "So be careful with names, numbers, dates and quotes. Ask the chatbot where the information comes from and then check that source yourself. Use it to explain, brainstorm and practise, but don't let it be your only source for important facts.",
      },
    ],
    words: [
      { word: "exist", meaning: "be real" },
      { word: "pattern", meaning: "something that happens again and again in the same way" },
      { word: "produce", meaning: "make or create" },
      { word: "court", meaning: "the place where a judge decides legal cases" },
      { word: "fine", meaning: "here: make someone pay money as a punishment" },
      { word: "source", meaning: "where information comes from" },
    ],
    grammar: {
      point: "the present perfect with never / haven't",
      explanation: "We use have / has + past participle to talk about experiences or results up to now.",
      examples: [
        "It included court cases that had never happened.",
        "The mistakes haven't disappeared.",
        "I have never used a chatbot for homework.",
      ],
    },
    questions: [
      {
        question: "What is an AI “hallucination”?",
        options: ["A false answer that sounds real", "A picture made by AI", "A broken computer"],
        answer: 0,
      },
      {
        question: "What happened in New York in 2023?",
        options: ["A chatbot won a court case", "Lawyers used fake court cases from a chatbot", "A judge banned all computers"],
        answer: 1,
      },
      {
        question: "What does the article suggest you do?",
        options: ["Stop using chatbots", "Believe the chatbot if it sounds confident", "Check names, numbers and sources yourself"],
        answer: 2,
      },
    ],
    think: "What kind of question would you trust a chatbot with and what kind would you check?",
  },
  {
    id: "read-000013",
    title: "The trolley problem: is it right to harm one to save five?",
    topic: "Philosophy",
    summary: "A runaway train, five people and one lever. This famous puzzle shows how we decide right and wrong.",
    blocks: [
      {
        type: "p",
        text: "Imagine a train with no brakes. On the track ahead are five people who can't move. You are standing next to a lever. If you pull it, the train will go onto another track, where there is one person. What would you do?",
      },
      { type: "h", text: "Two ways of thinking" },
      {
        type: "p",
        text: "The philosopher Philippa Foot described a version of this problem in 1967. Most people say they would pull the lever. Five lives are more than one. This way of thinking looks at results: the right action is the one that causes the least harm.",
      },
      {
        type: "p",
        text: "Now change the story. You are on a bridge above the track, next to a very large person. If you push this person off the bridge, their body will stop the train and save the five. Most people say they wouldn't do it, even though the numbers are the same.",
      },
      { type: "h", text: "Why it matters today" },
      {
        type: "p",
        text: "Why do we feel so differently? Many people believe there are things we should never do to another person, whatever the result. Using someone's body as a tool feels like one of them.",
      },
      {
        type: "p",
        text: "The puzzle isn't only for philosophers. Engineers building self-driving cars and doctors deciding who gets help first, face similar questions. There is no easy answer, but thinking about it helps us understand our own values.",
      },
    ],
    words: [
      { word: "brake", meaning: "the part that makes a vehicle stop" },
      { word: "lever", meaning: "a handle you pull or push to make a machine work" },
      { word: "harm", meaning: "damage or hurt" },
      { word: "result", meaning: "what happens because of something" },
      { word: "tool", meaning: "something you use to do a job" },
      { word: "values", meaning: "beliefs about what is right and important" },
    ],
    grammar: {
      point: "the second conditional (if + past, would + verb)",
      explanation: "We use the second conditional for imagined situations that are not real now.",
      examples: ["What would you do?", "Most people say they would pull the lever.", "If I saw the train, I would call for help."],
    },
    questions: [
      {
        question: "In the first story, what happens if you pull the lever?",
        options: ["The train stops", "The train goes onto a track with one person", "Everyone is saved"],
        answer: 1,
      },
      {
        question: "Why do most people refuse to push the person off the bridge?",
        options: ["Using someone's body as a tool feels wrong", "The numbers are different", "The bridge is too high"],
        answer: 0,
      },
      {
        question: "Who faces similar questions today?",
        options: ["Only philosophers", "Train drivers only", "Engineers building self-driving cars and doctors"],
        answer: 2,
      },
    ],
    think: "Would you pull the lever? Would you push the person? Explain why your answers are the same or different.",
  },
  {
    id: "read-000014",
    title: "Passwords, hackers and why “123456” is a bad idea",
    topic: "IT",
    summary: "Hackers don't guess passwords by hand. They use computers. Here is how to stay a step ahead.",
    blocks: [
      {
        type: "p",
        text: "Every year, security companies publish lists of the most common passwords. Every year, “123456” and “password” are near the top. Millions of people still use them.",
      },
      { type: "h", text: "How passwords are broken" },
      {
        type: "p",
        text: "Hackers don't sit and guess passwords one by one. They use programs that try millions of passwords a second. First they try the common ones, then words from the dictionary, then names with numbers like “anna1990”. A short or common password can be found in seconds.",
      },
      {
        type: "p",
        text: "Another big danger is using the same password everywhere. When a website is hacked, the stolen passwords are often shared online. Hackers then try them on email, banking and social media accounts.",
      },
      { type: "h", text: "Three simple habits" },
      {
        type: "p",
        text: "First, make passwords long. A sentence of four random words, like “purple river laptop dance”, is easy to remember but very hard to break. Length matters more than strange symbols.",
      },
      {
        type: "p",
        text: "Second, use a different password for every important account. A password manager can remember them for you. Third, turn on two-factor authentication. Then a password alone isn't enough. A hacker also needs a code from your phone. These habits take a few minutes but can save you from a lot of trouble.",
      },
    ],
    words: [
      { word: "publish", meaning: "make information available to everyone" },
      { word: "common", meaning: "used or seen very often" },
      { word: "hack", meaning: "get into a computer system without permission" },
      { word: "steal (stolen)", meaning: "take something that is not yours" },
      { word: "random", meaning: "chosen by chance, without a plan" },
      { word: "authentication", meaning: "checking that someone is who they say they are" },
    ],
    grammar: {
      point: "should / shouldn't for advice",
      explanation: "We use should + verb to say what is a good idea and shouldn't for what is a bad idea.",
      examples: [
        "You should make passwords long.",
        "You shouldn't use the same password everywhere.",
        "Everyone should turn on two-factor authentication.",
      ],
    },
    questions: [
      {
        question: "How do hackers usually find passwords?",
        options: ["They guess by hand", "They ask the bank", "They use programs that try millions a second"],
        answer: 2,
      },
      {
        question: "Why is using the same password everywhere dangerous?",
        options: ["Stolen passwords are tried on other accounts", "It is hard to remember", "Websites don't allow it"],
        answer: 0,
      },
      {
        question: "What makes a password strong, according to the article?",
        options: ["Strange symbols only", "Length, like four random words", "Your birthday"],
        answer: 1,
      },
    ],
    think: "Which of the three habits do you already have? Which one will you start this week?",
  },
  {
    id: "read-000015",
    title: "Why we love watching sports",
    topic: "Sports",
    summary: "Millions of people shout at a screen while other people play. Why do we care so much?",
    blocks: [
      {
        type: "p",
        text: "Every weekend, millions of people watch others run, kick and throw. They shout, jump and sometimes cry. They aren't playing, but they feel every moment. Why?",
      },
      { type: "h", text: "Nobody knows the ending" },
      {
        type: "p",
        text: "A film has a script. A match doesn't. Even a weak team can sometimes beat a strong one. This uncertainty keeps us watching. Our brains love waiting for a result we can't predict and a last-minute goal feels amazing because it was so unlikely.",
      },
      { type: "h", text: "We become part of the team" },
      {
        type: "p",
        text: "Fans often say “we won”, not “they won”. In a famous 1976 study, the psychologist Robert Cialdini found that American students wore their university's clothes more often after their football team won. People enjoy sharing the success of a group they belong to. He called it “basking in reflected glory”.",
      },
      {
        type: "p",
        text: "Supporting a team also connects us with other people. Strangers in a stadium sing the same songs. Families pass their team down from parents to children. For many fans, the team is part of who they are.",
      },
      { type: "h", text: "Stories of effort" },
      {
        type: "p",
        text: "Finally, sport is full of human stories: years of training, injuries, comebacks and the courage to try again. Watching people push their limits can inspire us to push our own. That might be the best reason to watch.",
      },
    ],
    words: [
      { word: "script", meaning: "the written words of a film or play" },
      { word: "uncertainty", meaning: "not knowing what will happen" },
      { word: "belong to", meaning: "be a member of a group" },
      { word: "stranger", meaning: "a person you don't know" },
      { word: "injury", meaning: "damage to the body" },
      { word: "inspire", meaning: "make someone want to do something good" },
    ],
    grammar: {
      point: "-ing forms after enjoy and love",
      explanation: "After verbs like enjoy and love we often use verb + -ing.",
      examples: [
        "People enjoy sharing the success of a group.",
        "Our brains love waiting for a result.",
        "I enjoy watching football with my friends.",
      ],
    },
    questions: [
      {
        question: "Why does uncertainty keep us watching?",
        options: ["The rules change every game", "Our brains love waiting for a result we can't predict", "Matches are very short"],
        answer: 1,
      },
      {
        question: "What did Cialdini's 1976 study find?",
        options: ["Students wore university clothes more after a win", "Fans stop watching after a loss", "Sport makes people tired"],
        answer: 0,
      },
      {
        question: "What can watching people push their limits do for us?",
        options: ["Make us lazy", "Make us angry", "Inspire us to push our own"],
        answer: 2,
      },
    ],
    think: "Which team or athlete do you follow, or would you like to? What makes them special to you?",
  },
  {
    id: "read-000016",
    title: "Why programmers love bugs: debugging as a way of thinking",
    topic: "Programming",
    summary: "A real insect once stopped a computer. Today, finding bugs is one of the best ways to learn.",
    blocks: [
      {
        type: "p",
        text: "In 1947, engineers working on the Harvard Mark II computer found a problem. Inside the machine was a moth, a real insect, stuck in one of its parts. They taped it into their notebook and wrote: “First actual case of bug being found.”",
      },
      { type: "img", text: "Grace Hopper, a pioneer of programming, loved telling the story of the moth." },
      {
        type: "p",
        text: "The word “bug” was already used for technical problems before that day, but the story made it famous. Today, a bug is any mistake in a program and debugging means finding and fixing it.",
      },
      { type: "h", text: "Bugs are clues" },
      {
        type: "p",
        text: "Beginners often feel bad when their code doesn't work. Experienced programmers see a bug as a clue. The program is doing exactly what the code says, so the question is: what did I tell it to do?",
      },
      {
        type: "p",
        text: "Good debugging is like detective work. Make a guess about the cause. Test it. If you were wrong, cross that idea out and try the next one. Many programmers also explain their code, line by line, to a rubber duck on their desk. Saying it out loud often shows the mistake.",
      },
      { type: "h", text: "A skill for life" },
      {
        type: "p",
        text: "This way of thinking is useful outside programming too. When something goes wrong, don't just feel frustrated. Ask what is happening, make a guess, test it and learn. Every bug you fix teaches you something about how things really work.",
      },
    ],
    words: [
      { word: "insect", meaning: "a small animal with six legs, like a fly or a moth" },
      { word: "stuck", meaning: "unable to move" },
      { word: "clue", meaning: "a piece of information that helps you find an answer" },
      { word: "cause", meaning: "the reason something happens" },
      { word: "out loud", meaning: "so that other people can hear" },
      { word: "frustrated", meaning: "annoyed because you can't do something" },
    ],
    grammar: {
      point: "the past continuous for background (was / were + -ing)",
      explanation: "We use the past continuous for an action in progress when something else happened.",
      examples: [
        "Engineers were working on the computer when they found the moth.",
        "The program was running when it suddenly stopped.",
        "I was writing code when I noticed the mistake.",
      ],
    },
    questions: [
      {
        question: "What did engineers find inside the Harvard Mark II in 1947?",
        options: ["A moth", "A mouse", "A broken screen"],
        answer: 0,
      },
      {
        question: "How do experienced programmers see a bug?",
        options: ["As a reason to give up", "As a clue", "As the computer's fault"],
        answer: 1,
      },
      {
        question: "Why do some programmers talk to a rubber duck?",
        options: ["It brings good luck", "The duck can fix code", "Explaining code out loud often shows the mistake"],
        answer: 2,
      },
    ],
    think: "Think of a problem you solved recently. How did you find the cause?",
  },
  {
    id: "read-000017",
    title: "Plato's cave: how do we know what is real?",
    topic: "Philosophy",
    summary: "Prisoners who only see shadows think the shadows are real. Plato asked: are we the same?",
    blocks: [
      {
        type: "p",
        text: "About 2,400 years ago, the Greek philosopher Plato told a story that people still discuss today. It is called the allegory of the cave.",
      },
      { type: "h", text: "Shadows on the wall" },
      {
        type: "p",
        text: "Imagine people who have lived their whole lives inside a dark cave. They are chained so they can only look at the wall in front of them. Behind them is a fire. Between the fire and the prisoners, other people carry objects, which make shadows on the wall. The prisoners have never seen anything else, so they believe the shadows are the real world.",
      },
      { type: "img", text: "The cave: prisoners watch shadows while the real objects and the fire are behind them." },
      {
        type: "p",
        text: "One day, a prisoner is freed. At first the fire hurts their eyes. Then they leave the cave and see the sun, trees and real animals. Slowly they understand that the shadows were only a poor copy.",
      },
      { type: "h", text: "Going back" },
      {
        type: "p",
        text: "The freed prisoner returns to tell the others. But they laugh. They don't believe there is anything more than shadows. Plato suggests that learning the truth can be hard and others may not want to hear it.",
      },
      {
        type: "p",
        text: "Today, the story feels very modern. Our “shadows” might be social media, advertising or news that shows only one side. The cave asks a simple question: how much of what you believe have you checked for yourself?",
      },
    ],
    words: [
      { word: "allegory", meaning: "a story with a hidden meaning" },
      { word: "chain", meaning: "tie someone with metal rings joined together" },
      { word: "prisoner", meaning: "a person who is kept somewhere and is not free" },
      { word: "shadow", meaning: "a dark shape made when something blocks light" },
      { word: "free (freed)", meaning: "let someone go so they are not a prisoner" },
      { word: "advertising", meaning: "messages that try to make people buy things" },
    ],
    grammar: {
      point: "so + that for results",
      explanation: "We use so (that) to say why something is done or what result it has.",
      examples: [
        "They are chained so they can only look at the wall.",
        "The prisoners have never seen anything else, so they believe the shadows are real.",
        "I wrote it down so that I wouldn't forget.",
      ],
    },
    questions: [
      {
        question: "What do the prisoners think the shadows are?",
        options: ["A game", "Dreams", "The real world"],
        answer: 2,
      },
      {
        question: "What happens when the freed prisoner returns?",
        options: ["The others laugh and don't believe them", "Everyone leaves the cave", "The fire goes out"],
        answer: 0,
      },
      {
        question: "What might our “shadows” be today, according to the article?",
        options: ["Real trees", "Social media, advertising or one-sided news", "School books"],
        answer: 1,
      },
    ],
    think: "What is one thing you believed for a long time and later found was not true? How did you find out?",
  },
  {
    id: "read-000018",
    title: "The science of salt, sugar and fat",
    topic: "Cooking",
    summary: "Why are crisps, cakes and fries so hard to stop eating? Our bodies were made for a different world.",
    blocks: [
      {
        type: "p",
        text: "It is easy to eat a whole bag of crisps without noticing. It is much harder to eat a whole bag of carrots. This isn't because you are weak. It is because of how human bodies developed.",
      },
      { type: "h", text: "Rare treasures" },
      {
        type: "p",
        text: "For most of human history, people lived in a world with very little sugar, salt or fat. Sweet fruit appeared only in some seasons. Fat came from animals that were hard to hunt. Salt was so valuable that it was traded like money.",
      },
      {
        type: "p",
        text: "These foods were important for survival. Sugar and fat give a lot of energy and our bodies need salt to work. So our brains learned to love them. When we eat them, the brain rewards us with a good feeling.",
      },
      { type: "h", text: "A new world" },
      {
        type: "p",
        text: "Today, these foods are cheap and everywhere. Food companies know what we like. They test recipes to find the exact amount of sugar, salt and fat that makes us want more. The food scientist Howard Moskowitz called the perfect point for sugar the “bliss point”.",
      },
      {
        type: "p",
        text: "Knowing this can help. Cooking at home lets you control what goes into your food. Eating slowly gives your body time to feel full. And a little salt, sugar or fat isn't the enemy. It is what makes food delicious. The trick is to enjoy them without letting them decide for you.",
      },
    ],
    words: [
      { word: "crisps", meaning: "thin, dry slices of fried potato sold in bags" },
      { word: "rare", meaning: "not common; not found often" },
      { word: "valuable", meaning: "worth a lot of money or very useful" },
      { word: "survival", meaning: "staying alive" },
      { word: "reward", meaning: "give something good to someone for what they did" },
      { word: "bliss", meaning: "perfect happiness" },
    ],
    grammar: {
      point: "so + adjective + that",
      explanation: "We use so + adjective + that to show a result.",
      examples: [
        "Salt was so valuable that it was traded like money.",
        "The cake was so sweet that I couldn't finish it.",
        "The crisps were so good that I ate the whole bag.",
      ],
    },
    questions: [
      {
        question: "Why do our brains love sugar, salt and fat?",
        options: ["They were rare and important for survival", "They are always healthy", "We learned it at school"],
        answer: 0,
      },
      {
        question: "What is the “bliss point”?",
        options: ["The best time to eat", "The perfect amount of sugar that makes us want more", "A restaurant"],
        answer: 1,
      },
      {
        question: "Which tip does the article give?",
        options: ["Never eat salt", "Eat as fast as you can", "Cook at home and eat slowly"],
        answer: 2,
      },
    ],
    think: "Which salty, sweet or fatty food is hardest for you to stop eating? When do you usually eat it?",
  },
  {
    id: "read-000019",
    title: "Can a machine think? The Turing test and the Chinese room",
    topic: "AI",
    summary: "If a computer talks like a person, does it understand? Two famous ideas give different answers.",
    blocks: [
      {
        type: "p",
        text: "Can a machine think? In 1950, the British mathematician Alan Turing suggested a practical way to answer this question.",
      },
      { type: "h", text: "The imitation game" },
      {
        type: "p",
        text: "Turing imagined a game. A judge has a written conversation with two hidden players: one human and one machine. If the judge can't tell which one is the machine, then, Turing said, we should accept that the machine is thinking. Today we call this the Turing test.",
      },
      {
        type: "p",
        text: "For many years, no computer came close. Today, chatbots can hold long, natural conversations. Many people say modern AI can pass at least simple versions of the test.",
      },
      { type: "h", text: "The Chinese room" },
      {
        type: "p",
        text: "In 1980, the philosopher John Searle replied with another story. Imagine a man who doesn't speak Chinese, alone in a room with a huge book of rules. People pass questions in Chinese under the door. He follows the rules, finds the right symbols and passes back perfect answers. People outside think he understands Chinese. But he doesn't understand a single word.",
      },
      {
        type: "p",
        text: "Searle said computers are like this man: they follow rules for symbols without understanding meaning. Others disagree. They say understanding might come from the whole system, not one part. The debate is not finished. As AI becomes more fluent, the question “Does it really understand?” matters more every year.",
      },
    ],
    words: [
      { word: "practical", meaning: "useful in real situations" },
      { word: "imitation", meaning: "copying someone or something" },
      { word: "hidden", meaning: "not able to be seen" },
      { word: "reply", meaning: "answer" },
      { word: "symbol", meaning: "a sign or shape that means something" },
      { word: "debate", meaning: "a discussion where people give different opinions" },
    ],
    grammar: {
      point: "can't tell (= not be able to know the difference)",
      explanation: "We use can't tell to say we are not able to see the difference or know something.",
      examples: [
        "If the judge can't tell which one is the machine, the machine passes.",
        "I can't tell if this photo is real or made by AI.",
        "Can you tell the difference between the twins?",
      ],
    },
    questions: [
      {
        question: "In the Turing test, when does the machine pass?",
        options: ["When it wins at chess", "When the judge can't tell it from the human", "When it writes code"],
        answer: 1,
      },
      {
        question: "What does the man in the Chinese room do?",
        options: ["He learns Chinese quickly", "He refuses to answer", "He follows rules without understanding"],
        answer: 2,
      },
      {
        question: "What do some people say against Searle?",
        options: ["Understanding might come from the whole system", "Computers can't follow rules", "The room is too small"],
        answer: 0,
      },
    ],
    think: "Do you think a chatbot understands you? What would convince you either way?",
  },
  {
    id: "read-000020",
    title: "Why power is split into three parts",
    topic: "Politics",
    summary: "Many countries divide power between those who make laws, use laws and judge laws. Here is why.",
    blocks: [
      {
        type: "p",
        text: "Imagine one person who could make any law, use the police to enforce it and then act as the judge in court. Who could stop that person from being unfair? Probably nobody.",
      },
      { type: "h", text: "Montesquieu's idea" },
      {
        type: "p",
        text: "In 1748, the French thinker Montesquieu wrote a book called The Spirit of the Laws. He argued that freedom is safest when power is divided. He described three branches. The legislative branch, like a parliament, makes laws. The executive branch, like a president or government, carries them out. The judicial branch, the courts, decides if laws have been broken.",
      },
      {
        type: "p",
        text: "His idea had a big influence. When the United States wrote its Constitution in 1787, it divided power in this way. Many countries have followed.",
      },
      { type: "h", text: "Checks and balances" },
      {
        type: "p",
        text: "The key is that each branch can limit the others. Courts can say a law breaks the constitution. Parliaments can refuse to give the government money. This is called checks and balances.",
      },
      {
        type: "p",
        text: "The system can be slow and frustrating, because the branches often disagree. But that is part of the design. It is harder for any one person or group to take all the power. As Montesquieu saw, people with power tend to use too much of it unless something stops them.",
      },
    ],
    words: [
      { word: "enforce", meaning: "make people obey a law or rule" },
      { word: "divide", meaning: "separate into parts" },
      { word: "branch", meaning: "here: one part of a larger organisation" },
      { word: "influence", meaning: "the power to change how others think or act" },
      { word: "constitution", meaning: "the basic laws of a country" },
      { word: "tend to", meaning: "usually do something" },
    ],
    grammar: {
      point: "unless (= if not)",
      explanation: "We use unless to mean “if not” or “except if”.",
      examples: [
        "People with power tend to use too much of it unless something stops them.",
        "You can't vote unless you are 18.",
        "Unless we leave now, we will be late.",
      ],
    },
    questions: [
      {
        question: "What did Montesquieu argue?",
        options: ["Freedom is safest when power is divided", "A king should have all the power", "Courts are not needed"],
        answer: 0,
      },
      {
        question: "What does the judicial branch do?",
        options: ["Makes laws", "Collects taxes", "Decides if laws have been broken"],
        answer: 2,
      },
      {
        question: "What are checks and balances?",
        options: ["A bank system", "Each branch can limit the others", "A type of election"],
        answer: 1,
      },
    ],
    think: "Why might it be dangerous if one person controlled the police, the laws and the courts? Give an example.",
  },
];
