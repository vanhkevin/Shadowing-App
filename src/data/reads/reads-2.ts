import type { DailyRead } from "./types";

// Days 11–20.
export const READS_2: DailyRead[] = [
  {
    id: "read-000011",
    title: "What is democracy and why do we vote?",
    topic: "Politics",
    summary: "Democracy means “power of the people”. But which people, how much power and why should one vote matter?",
    blocks: [
      {
        type: "p",
        text: "The word democracy comes from two Greek words: demos, which means “the people” and kratos, which means “power”. So democracy is “power of the people”. It sounds simple. But who are the people and how do they use their power? These questions have very different answers in different times and places.",
      },
      { type: "h", text: "The first democracy" },
      {
        type: "p",
        text: "About 2,500 years ago, the city of Athens tried something new. Instead of a king making the decisions, citizens met together, discussed laws and voted on them directly. Some public jobs were even given out by lottery, so that ordinary people would take turns in power. But there was a big limit. Only free adult men could be citizens. Women, slaves and foreigners could not vote. In practice, most people in Athens had no voice at all.",
      },
      { type: "h", text: "Democracy today" },
      {
        type: "p",
        text: "Modern countries are far too big for everyone to meet in one place. So most democracies are representative. Citizens choose people to represent them in a parliament and those people make laws. Every few years, there is an election. If voters are unhappy, they can choose someone else. Over time, the right to vote was given to more and more groups. In many countries, women only won it in the twentieth century.",
      },
      {
        type: "p",
        text: "Voting is only one part of a democracy. Many political thinkers say a healthy democracy also needs free newspapers that can criticise the government, courts that follow the law, the freedom to meet and protest and protection for minorities. Without these, an election can be just a show. A country can hold votes and still not be truly democratic.",
      },
      { type: "h", text: "Why vote if one vote is so small?" },
      {
        type: "p",
        text: "It is true that one vote rarely decides an election. So why do people bother? One answer is that elections are a peaceful way to change who has power. In much of history, power changed hands through wars and violence. Elections let a country change direction without anyone getting hurt. Another answer is that voting is like many other shared actions. One person who doesn't throw rubbish in the street doesn't make the city clean. But when most people do it, the city is clean.",
      },
      {
        type: "p",
        text: "Democracy also has weaknesses. Decisions can be slow. Voters can be misled by false information. A majority can treat a minority unfairly. The British leader Winston Churchill once said, repeating what others had said, that democracy is the worst form of government, except for all the others that have been tried.",
      },
      {
        type: "p",
        text: "In the end, democracy is less a machine than a habit. It works best when people stay informed, listen to those they disagree with and accept results they don't like. The power of the people only works if the people use it carefully.",
      },
    ],
    words: [
      { word: "citizen", meaning: "a person who belongs to a country and has rights there" },
      { word: "lottery", meaning: "a way of choosing by chance, like picking names from a hat" },
      { word: "represent", meaning: "speak or act for other people" },
      { word: "election", meaning: "a time when people vote to choose a leader or government" },
      { word: "criticise", meaning: "say what is wrong with something" },
      { word: "minority", meaning: "a smaller group inside a bigger one" },
      { word: "bother", meaning: "make the effort to do something" },
      { word: "misled", meaning: "made to believe something that is not true" },
    ],
    grammar: {
      point: "could / couldn't for past ability or permission",
      explanation: "Could is the past of can. We use it for what was possible or allowed in the past.",
      examples: ["Only free adult men could be citizens.", "Women, slaves and foreigners could not vote.", "When I was ten, I couldn't swim."],
    },
    questions: [
      {
        question: "What was a big limit of democracy in ancient Athens?",
        options: ["Only free adult men could vote", "There were no laws", "The king made all the decisions"],
        answer: 0,
      },
      {
        question: "What is a representative democracy?",
        options: [
          "Everyone meets in one place to vote on every law",
          "Citizens choose people to make laws for them",
          "A democracy with no elections",
        ],
        answer: 1,
      },
      {
        question: "According to the article, why do elections matter even if one vote is small?",
        options: ["Because one vote always decides the result", "Because voting is a holiday", "Because they let power change peacefully"],
        answer: 2,
      },
    ],
    think: "Besides voting, what do you think a country needs to be truly democratic? Choose the one thing you think matters most.",
  },
  {
    id: "read-000012",
    title: "Why AI makes things up",
    topic: "AI",
    summary: "Chatbots sometimes invent facts, books and even court cases. Here is why it happens and how to protect yourself.",
    blocks: [
      {
        type: "p",
        text: "In 2023, two lawyers in New York used ChatGPT to help them write a document for a court. The chatbot gave them several older court cases that supported their argument. There was only one problem: the cases didn't exist. The AI had invented them, with names, dates and quotes. The judge was not happy and the lawyers had to pay a fine.",
      },
      {
        type: "p",
        text: "Stories like this are common. AI tools sometimes invent books, scientific studies, historical events or facts about real people. This is called hallucination. To understand why it happens, we need to remember what these tools are designed to do.",
      },
      { type: "h", text: "Trained to sound right" },
      {
        type: "p",
        text: "A language model learns by reading enormous amounts of text and guessing the next word, again and again. It becomes extremely good at producing text that looks like the text it has seen. A court case usually has a name like “Smith versus Jones”, a year and a short summary. So when the model is asked for court cases, it produces things with exactly that shape. The shape is perfect. Whether the case is real is a different question and the model has no built-in way to check.",
      },
      {
        type: "p",
        text: "In other words, the model doesn't know the difference between “I remember this” and “this sounds like something that could exist”. Both come out in the same calm, confident voice. That is what makes hallucinations dangerous. A person who is unsure usually sounds unsure. A chatbot often doesn't.",
      },
      { type: "h", text: "When is it most likely?" },
      {
        type: "p",
        text: "Hallucinations are more common with very specific details: exact numbers, dates, quotes, names of articles and links. They are also more common with topics that appear rarely in the training data, like a small local company or a person who isn't famous. Questions that suggest a false idea can make it worse. If you ask “Why did Einstein win two Nobel Prizes?”, a model may try to explain something that never happened. He won one.",
      },
      {
        type: "p",
        text: "AI companies are working on the problem. Some tools now search the internet and show their sources. Others are trained to say “I'm not sure”. These help, but none of them removes the problem completely.",
      },
      { type: "h", text: "How to protect yourself" },
      {
        type: "p",
        text: "A few simple habits help a lot. Use AI for ideas, drafts and explanations, but check facts before you rely on them. When it gives a source, open the source and see if it really says that. Be extra careful with numbers, quotes and anything about real people. And if something sounds surprisingly perfect, ask yourself if it is a little too perfect.",
      },
      {
        type: "p",
        text: "The lesson is not that AI is useless. It is a powerful tool for writing and thinking. But it is a tool that sounds sure even when it is wrong. The responsibility to check is still ours.",
      },
    ],
    words: [
      { word: "invent", meaning: "here: create something that is not true" },
      { word: "argument", meaning: "here: reasons that support an idea" },
      { word: "fine", meaning: "here: money you must pay as a punishment" },
      { word: "built-in", meaning: "part of something from the start" },
      { word: "specific", meaning: "exact and detailed" },
      { word: "source", meaning: "where information comes from" },
      { word: "rely on", meaning: "trust and depend on something" },
      { word: "responsibility", meaning: "a duty to take care of something" },
    ],
    grammar: {
      point: "the past perfect (had + past participle)",
      explanation: "We use the past perfect for something that happened before another past moment.",
      examples: [
        "The AI had invented them.",
        "By the time the judge read the document, nobody had checked the cases.",
        "By the time I arrived, the meeting had started.",
      ],
    },
    questions: [
      {
        question: "Why do AI tools invent things that look real?",
        options: [
          "They are trained to produce text with the right shape, not to check facts",
          "They want to trick people",
          "They copy wrong websites on purpose",
        ],
        answer: 0,
      },
      {
        question: "When are hallucinations more common?",
        options: ["With very simple questions", "With exact details and rare topics", "Only in the evening"],
        answer: 1,
      },
      {
        question: "What does the article suggest?",
        options: ["Never use AI", "Believe AI when it sounds confident", "Use AI for ideas but check facts and sources"],
        answer: 2,
      },
    ],
    think: "Have you ever believed something that turned out to be false? How did you find out and what would have helped you check earlier?",
  },
  {
    id: "read-000013",
    title: "The trolley problem: is it right to harm one to save five?",
    topic: "Philosophy",
    summary: "A runaway train, five people and one lever. A simple story that reveals two very different ways of judging right and wrong.",
    blocks: [
      {
        type: "p",
        text: "Imagine a trolley, a kind of tram, rolling down a track with no brakes. Ahead of it, five people are tied to the track. They cannot move. You are standing next to a lever. If you pull it, the trolley will switch to another track. But on that track, one person is tied up. What do you do?",
      },
      {
        type: "p",
        text: "Most people say they would pull the lever. One death is terrible, but five deaths are worse. This puzzle was described by the British philosopher Philippa Foot in 1967 and it has been discussed ever since.",
      },
      { type: "h", text: "Now change the story" },
      {
        type: "p",
        text: "Here is a second version. This time there is no lever. You are standing on a bridge above the track, next to a very large man. If you push him off the bridge, his body will stop the trolley. He will die, but the five people will live. Would you push him?",
      },
      {
        type: "p",
        text: "Most people say no. But wait. The numbers are exactly the same: one person dies, five are saved. Why does pulling a lever feel acceptable while pushing a person feels like murder? This is where the puzzle becomes really interesting.",
      },
      { type: "h", text: "Two ways of thinking about right and wrong" },
      {
        type: "p",
        text: "One group of thinkers, often called utilitarians, says we should judge actions by their results. The right action is the one that produces the most good and the least harm. For them, both cases are the same: save five, lose one. If you don't push the man, five people die because of your choice.",
      },
      {
        type: "p",
        text: "Another group, influenced by the German philosopher Immanuel Kant, says some actions are wrong in themselves, whatever the results. Using a person as a tool, like a human brake, is one of them. People are not objects. In the first case, the death of the one person is a sad side effect. In the second case, his death is the plan. For these thinkers, that difference is everything.",
      },
      { type: "h", text: "Not just a classroom game" },
      {
        type: "p",
        text: "These questions are becoming real. A self-driving car may one day have to choose between two bad outcomes in an accident. Engineers have to write those choices into code before anything happens. Researchers at MIT asked millions of people around the world what such cars should do. Many answers were similar, but there were also clear differences between cultures.",
      },
      {
        type: "p",
        text: "Doctors deciding who gets a scarce medicine, or governments deciding how to spend money on safety, face similar choices every day. The trolley problem doesn't give us an answer. It does something more useful. It shows us that our feelings about right and wrong follow rules we don't always notice and it makes us ask whether those rules are good ones.",
      },
    ],
    words: [
      { word: "brake", meaning: "the part that makes a vehicle slow down or stop" },
      { word: "lever", meaning: "a handle you pull or push to control a machine" },
      { word: "switch", meaning: "change from one thing to another" },
      { word: "acceptable", meaning: "good enough; allowed" },
      { word: "judge", meaning: "form an opinion about whether something is good or bad" },
      { word: "side effect", meaning: "an extra result that you didn't plan" },
      { word: "outcome", meaning: "a result" },
      { word: "scarce", meaning: "not enough for everyone" },
    ],
    grammar: {
      point: "the second conditional (if + past, would + verb)",
      explanation: "We use the second conditional to imagine situations that are not real or not likely.",
      examples: ["If you pushed him off the bridge, the trolley would stop.", "Would you push him?", "If I had more time, I would learn to cook."],
    },
    questions: [
      {
        question: "Why do most people pull the lever but not push the man?",
        options: ["The numbers are different", "Pushing a person feels like using him as a tool", "The bridge is too high"],
        answer: 1,
      },
      {
        question: "How do utilitarians judge an action?",
        options: ["By its results", "By the law", "By how old the person is"],
        answer: 0,
      },
      {
        question: "Why does the article mention self-driving cars?",
        options: ["They will stop all accidents", "They are trolleys", "Engineers must decide what cars do before an accident happens"],
        answer: 2,
      },
    ],
    think: "Would you pull the lever? Would you push the man? Explain the rule behind your two answers.",
  },
  {
    id: "read-000014",
    title: "Passwords, hackers and why “123456” is a bad idea",
    topic: "IT",
    summary: "Hackers rarely guess your password one try at a time. Here is how they really do it and what actually keeps you safe.",
    blocks: [
      {
        type: "p",
        text: "Every year, security companies publish lists of the most common passwords. Every year, the top of the list looks almost the same: 123456, password, qwerty, 111111. Millions of people use them. To a hacker, these passwords are like a door with the key still in the lock.",
      },
      { type: "h", text: "How hackers really guess" },
      {
        type: "p",
        text: "In films, a hacker sits in a dark room and types guesses one by one. In reality, computers do the guessing and they are very fast. A program can try billions of combinations. It starts with the most common passwords, then dictionary words, names, dates and simple changes like replacing “a” with “@”. People think “P@ssword1” is clever. Hacking programs think it is one of the first things to try.",
      },
      {
        type: "p",
        text: "Often, hackers don't even need to guess. When a big website is hacked, millions of emails and passwords can be stolen and shared online. If you used the same password on that website and on your email, the hackers now have both. This is why reusing passwords is so dangerous. One weak website can open all your doors.",
      },
      { type: "h", text: "Length beats complexity" },
      {
        type: "p",
        text: "For a long time, people were told to make short passwords with strange symbols. It turns out that length matters much more. Every extra character multiplies the number of possible passwords. A password of eight random characters can be broken quickly with modern computers. A phrase of four or five random words, like “purple river coffee window”, is much longer, much harder to break and much easier to remember.",
      },
      {
        type: "p",
        text: "The key word is random. A famous song lyric or your favourite team plus your birth year is not random, because hackers' programs know about lyrics and birthdays too.",
      },
      { type: "h", text: "The two habits that matter most" },
      {
        type: "p",
        text: "First, use a password manager. This is an app that creates a long, random password for every website and remembers them for you. You only need to remember one strong password: the one that opens the manager. Most phones and browsers now have one built in.",
      },
      {
        type: "p",
        text: "Second, turn on two-factor authentication, often called 2FA. With 2FA, logging in needs two things: something you know, like your password and something you have, like your phone. Even if a hacker steals your password, they still can't get in without the code on your phone. Some services now use passkeys, which replace passwords with your phone's fingerprint or face check.",
      },
      {
        type: "p",
        text: "None of this makes you perfectly safe, because nothing does. But hackers usually look for easy targets. A long, unique password and a second factor are usually enough to make them move on to someone else.",
      },
    ],
    words: [
      { word: "publish", meaning: "make information available to everyone" },
      { word: "combination", meaning: "a mix of things, like letters and numbers" },
      { word: "steal (stolen)", meaning: "take something that is not yours" },
      { word: "reuse", meaning: "use again" },
      { word: "complexity", meaning: "being complicated, with many different parts" },
      { word: "multiply", meaning: "make something many times bigger" },
      { word: "random", meaning: "chosen by chance, with no pattern" },
      { word: "target", meaning: "a person or thing that someone attacks" },
    ],
    grammar: {
      point: "comparatives: longer, harder, much easier",
      explanation: "Short adjectives add -er. Long adjectives use more. We can use much to make a comparison stronger.",
      examples: [
        "A phrase of five words is much longer and much harder to break.",
        "It is also much easier to remember.",
        "Length is more important than strange symbols.",
      ],
    },
    questions: [
      {
        question: "Why is reusing the same password dangerous?",
        options: ["If one website is hacked, your other accounts can be opened too", "It makes the password shorter", "Websites don't allow it"],
        answer: 0,
      },
      {
        question: "Which password is the strongest?",
        options: ["P@ssword1", "purple river coffee window", "liverpool1998"],
        answer: 1,
      },
      {
        question: "What does two-factor authentication add?",
        options: ["A longer password", "A second password to remember", "Something you have, like a code on your phone"],
        answer: 2,
      },
    ],
    think: "Look at your own accounts. Which one would cause the most trouble if it were hacked and what is one thing you will change to protect it?",
  },
  {
    id: "read-000015",
    title: "Why we love watching sports",
    topic: "Sports",
    summary: "Billions of people watch other people run, kick and throw. What do we get from it? More than you might think.",
    blocks: [
      {
        type: "p",
        text: "Think about it for a moment. Millions of people pay money, travel across cities and shout at screens to watch other people kick a ball. They feel real joy when their team wins and real sadness when it loses, even though nothing in their own life has changed. Why do we care so much?",
      },
      { type: "h", text: "Nobody knows the ending" },
      {
        type: "p",
        text: "Films and books have stories, but someone has already written the ending. Sport is a story written live. Nobody knows what will happen, not even the players. A team that is losing three to nothing can still come back. A tiny mistake in the last minute can change everything. This uncertainty keeps our attention in a way few other things can. Our brains love to predict and sport constantly tests our predictions.",
      },
      {
        type: "p",
        text: "Sport also loves certain kinds of stories. The small team that beats the giant. The old player in one last match. The young star coming from nowhere. These are some of the oldest stories humans tell and sport gives us new versions every week.",
      },
      { type: "h", text: "We become part of a group" },
      {
        type: "p",
        text: "For most of human history, belonging to a group meant survival. We still have a strong need to belong. A team gives us a tribe: shared colours, songs and enemies. Strangers in the same shirt hug each other after a goal. Psychologists have noticed something interesting about how fans talk. When their team wins, fans say “we won”. When it loses, they often say “they lost”. We want to share the glory, but not the defeat.",
      },
      {
        type: "p",
        text: "Sport also connects generations. Many people support the same team as their parents or grandparents. Watching a match together can be one of the few times a family sits in the same room and feels the same thing.",
      },
      { type: "h", text: "We feel it in our bodies" },
      {
        type: "p",
        text: "When we watch someone jump, run or fall, our bodies react as if we were moving too. Some scientists believe parts of our brain partly copy the movements we see. That may be why we jump up from the sofa or hold our breath during a penalty. Studies have also found that fans' heart rates and stress hormones go up during big matches, just like the players'.",
      },
      {
        type: "p",
        text: "Of course, this passion has a dark side. Some fans become violent and losing can lead to anger at home. But for most people, sport is a safe place to feel big emotions: hope, fear, joy and disappointment, all in ninety minutes. Then, when the match ends, life goes on. Maybe that is the real gift. Sport lets us practise feeling deeply about something, with very little real danger.",
      },
    ],
    words: [
      { word: "uncertainty", meaning: "not knowing what will happen" },
      { word: "constantly", meaning: "all the time" },
      { word: "belong", meaning: "be part of a group" },
      { word: "survival", meaning: "staying alive" },
      { word: "tribe", meaning: "a group of people who share a culture and feel close" },
      { word: "glory", meaning: "great honour and praise" },
      { word: "defeat", meaning: "losing a game or a fight" },
      { word: "generation", meaning: "all the people of about the same age in a family or society" },
    ],
    grammar: {
      point: "as if + past",
      explanation: "We use as if to say how something seems. After as if we often use a past form for something that is not really true.",
      examples: ["Our bodies react as if we were moving too.", "He talks as if he owned the team.", "She looked as if she had seen a ghost."],
    },
    questions: [
      {
        question: "What makes sport different from films, according to the article?",
        options: ["Nobody knows the ending", "Sport is always happy", "Films are more expensive"],
        answer: 0,
      },
      {
        question: "What do fans often say when their team loses?",
        options: ["“We lost”", "“They lost”", "“Nobody lost”"],
        answer: 1,
      },
      {
        question: "What is the writer's final idea about sport?",
        options: [
          "It should be stopped because it causes anger",
          "It is only for young people",
          "It lets us feel big emotions with little real danger",
        ],
        answer: 2,
      },
    ],
    think: "Why do you, or people you know, watch sport? Which of the reasons in the article feels most true?",
  },
  {
    id: "read-000016",
    title: "Why programmers love bugs: debugging as a way of thinking",
    topic: "Programming",
    summary: "Most of a programmer's time is spent fixing mistakes. The best ones treat each bug like a small mystery to solve.",
    blocks: [
      {
        type: "p",
        text: "In 1947, engineers working on an early computer at Harvard University found a problem. The machine wasn't working properly. When they looked inside, they found a moth stuck in one of its parts. They taped it into their notebook and wrote: “First actual case of bug being found.” The word “bug” was already used for small technical problems, but this real insect made the story famous. Today the moth is kept at a museum in the United States.",
      },
      { type: "h", text: "Programs are full of bugs" },
      {
        type: "p",
        text: "A bug is any mistake that makes a program do something it shouldn't. A button that does nothing, an app that crashes, a total that is wrong by one cent. Beginners often think good programmers write perfect code. They don't. Good programmers write code with bugs like everyone else. The difference is that they are very good at finding and fixing them. This process is called debugging and many programmers spend more time debugging than writing new code.",
      },
      { type: "h", text: "Debugging is like being a detective" },
      {
        type: "p",
        text: "Good debugging follows the same steps as science. First, observe: what exactly is wrong? “It doesn't work” is not enough. “When I add two items to the cart, the total shows only the first one” is a useful observation. Second, make a guess, which scientists call a hypothesis. Maybe the program forgets the first item when it adds the second. Third, test the guess. Add some lines that print the cart after each step and look. Was the guess right? If not, make a new one.",
      },
      {
        type: "p",
        text: "The most important rule is to check, not assume. Many bugs survive for hours because the programmer is sure that one part “definitely works”. Often, that is exactly where the bug is hiding.",
      },
      { type: "h", text: "Talk to the duck" },
      {
        type: "p",
        text: "Programmers have a strange trick called rubber duck debugging. You put a small toy duck on your desk. When you are stuck, you explain your code to the duck, line by line. Very often, halfway through the explanation, you suddenly see the mistake yourself. The duck doesn't help, of course. Explaining slowly forces you to look at what the code really does, not what you think it does.",
      },
      { type: "h", text: "Why bugs can be fun" },
      {
        type: "p",
        text: "Bugs are frustrating, but they are also puzzles. Every bug is proof that your understanding was wrong somewhere. When you fix it, you understand the program and often the world, a little better. That feeling of finally finding the problem after two hours is one of the best feelings in programming.",
      },
      {
        type: "p",
        text: "These steps are useful outside computers too. When something goes wrong in your life, you can describe it exactly, make a guess, test it and stay open to being wrong. Thinking like a debugger is just thinking clearly.",
      },
    ],
    words: [
      { word: "moth", meaning: "an insect like a butterfly that flies at night" },
      { word: "crash", meaning: "here: when a program suddenly stops working" },
      { word: "observe", meaning: "watch carefully" },
      { word: "hypothesis", meaning: "an idea you test to see if it is true" },
      { word: "assume", meaning: "think something is true without checking" },
      { word: "stuck", meaning: "unable to continue" },
      { word: "frustrating", meaning: "making you feel annoyed because you can't do something" },
      { word: "proof", meaning: "something that shows that an idea is true" },
    ],
    grammar: {
      point: "verb + -ing as a subject",
      explanation: "We can use the -ing form of a verb like a noun, at the start of a sentence.",
      examples: [
        "Explaining slowly forces you to look at what the code really does.",
        "Thinking like a debugger is just thinking clearly.",
        "Reading every day improves your English.",
      ],
    },
    questions: [
      {
        question: "What makes good programmers different, according to the article?",
        options: ["They never make mistakes", "They are good at finding and fixing bugs", "They only write short programs"],
        answer: 1,
      },
      {
        question: "What is the most important rule of debugging?",
        options: ["Check, don't assume", "Work very fast", "Always start again from zero"],
        answer: 0,
      },
      {
        question: "Why does rubber duck debugging work?",
        options: ["The duck knows programming", "Ducks are relaxing", "Explaining slowly makes you see what the code really does"],
        answer: 2,
      },
    ],
    think: "Think of a problem you solved recently. Describe how you found the cause, step by step, like a debugger.",
  },
  {
    id: "read-000017",
    title: "Plato's cave: how do we know what is real?",
    topic: "Philosophy",
    summary: "Prisoners watch shadows on a wall and think they are seeing the world. A 2,400-year-old story that feels very modern.",
    blocks: [
      {
        type: "p",
        text: "In his book The Republic, the Greek philosopher Plato tells a strange story. Imagine some people who have lived their whole lives in a cave. They are chained so that they can only look at the wall in front of them. Behind them there is a fire. Between the fire and the prisoners, other people walk past carrying objects. The prisoners can't see the objects. They only see their shadows moving on the wall.",
      },
      {
        type: "p",
        text: "For the prisoners, the shadows are reality. They give them names. They compete to guess which shadow will come next. They have never seen anything else, so why would they think there is anything more?",
      },
      { type: "h", text: "Leaving the cave" },
      {
        type: "p",
        text: "Now imagine one prisoner is freed. He turns around and sees the fire. The light hurts his eyes. He is confused. The objects look less real to him than the shadows he knows. Then someone drags him up and out of the cave into the sunlight. At first he is blinded. Slowly, he sees reflections in water, then real trees, people and finally the sun itself. He understands that the shadows were only a poor copy of the real world.",
      },
      {
        type: "p",
        text: "Happy and amazed, he goes back down into the cave to tell the others. But in the dark, his eyes don't work well anymore. He can't play the shadow game. The others laugh at him and say that going outside ruined his eyes. Plato adds a dark detail: if he tried to free them, they might want to kill him.",
      },
      { type: "h", text: "What does it mean?" },
      {
        type: "p",
        text: "For Plato, the cave is our normal life. We take what we see and hear as the whole truth. The journey out of the cave is education: the painful, slow process of learning to see more deeply. It is uncomfortable, because it means accepting that we were wrong. And people who return with new ideas are often not welcomed, but mocked. Many readers think of Plato's teacher Socrates, who was sentenced to death for asking questions.",
      },
      { type: "h", text: "Our caves today" },
      {
        type: "p",
        text: "The story feels very modern. Think of a social media feed. It shows us a selection of the world, chosen by algorithms to keep us watching. If we only ever see that feed, it can start to feel like the whole world. Each of us may be sitting in a slightly different cave, looking at slightly different shadows and arguing with people who see other ones.",
      },
      {
        type: "p",
        text: "Plato's story doesn't tell us to trust nothing. It asks us to stay curious about what we can't see yet. What are the shadows in my life? Who chose them? What would I see if I turned around? These are uncomfortable questions. Plato thought they were the start of wisdom.",
      },
    ],
    words: [
      { word: "chained", meaning: "tied with metal chains so you can't move" },
      { word: "shadow", meaning: "a dark shape made when something blocks light" },
      { word: "reality", meaning: "what is real" },
      { word: "drag", meaning: "pull something heavy along" },
      { word: "blinded", meaning: "unable to see for a time" },
      { word: "reflection", meaning: "an image you see in water or a mirror" },
      { word: "mock", meaning: "laugh at someone in an unkind way" },
      { word: "feed", meaning: "here: the list of posts and videos an app shows you" },
    ],
    grammar: {
      point: "so that for purpose and result",
      explanation: "We use so that + clause to explain the purpose or result of an action.",
      examples: [
        "They are chained so that they can only look at the wall.",
        "I wrote it down so that I wouldn't forget.",
        "Speak slowly so that everyone can understand.",
      ],
    },
    questions: [
      {
        question: "What do the prisoners think is real?",
        options: ["The fire", "The shadows on the wall", "The sun"],
        answer: 1,
      },
      {
        question: "What happens when the freed prisoner returns?",
        options: ["The others laugh at him", "Everyone follows him outside", "He becomes their king"],
        answer: 0,
      },
      {
        question: "How does the article connect the cave to today?",
        options: ["Modern people live in caves", "Fires are dangerous", "A social media feed can feel like the whole world"],
        answer: 2,
      },
    ],
    think: "What is one “shadow” in your life: something you accepted as the whole truth, but later saw more clearly?",
  },
  {
    id: "read-000018",
    title: "The science of salt, sugar and fat",
    topic: "Cooking",
    summary: "Why do chips, cake and fried chicken taste so good? The answer goes back to how our ancestors survived.",
    blocks: [
      {
        type: "p",
        text: "Put a plate of fresh vegetables next to a plate of hot, salty fries. Most people know which one they will finish first. It is easy to feel guilty about this, but our love of salt, sugar and fat is not a weakness. It is a very old survival system, built for a world that no longer exists.",
      },
      { type: "h", text: "Why our bodies want them" },
      {
        type: "p",
        text: "For our ancestors, these three things were rare and precious. Sugar mostly came from ripe fruit and honey. Sweetness told them: this food is safe and full of quick energy. Fat was even more valuable. One gram of fat contains about nine calories, more than twice as much as sugar or protein, which have about four. For people who never knew when the next meal would come, fat meant survival through hard times. Salt is necessary too. Our nerves and muscles need it to work and in many places it was hard to find.",
      },
      {
        type: "p",
        text: "So the brain learned to reward us when we found them. Eating them feels good. The problem is that today, in many countries, these foods are cheap and everywhere. Our brains still act as if they were rare.",
      },
      { type: "h", text: "What they do in the kitchen" },
      {
        type: "p",
        text: "Cooks use these ingredients for more than just taste. Salt makes flavours stronger and, surprisingly, makes bitter food taste less bitter. That is why a little salt can improve coffee or dark chocolate. It also pulls water out of vegetables and meat, which changes their texture.",
      },
      {
        type: "p",
        text: "Sugar does more than sweeten. When it is heated, it melts and turns brown, a process called caramelisation, which creates hundreds of new flavours. A different process happens when protein and sugar are heated together at high temperatures, like on the outside of grilled meat, fresh bread or roasted coffee. It is called the Maillard reaction and it is responsible for many of the smells we love most.",
      },
      {
        type: "p",
        text: "Fat carries flavour. Many flavour molecules dissolve in fat, not water, so fat helps spread them around your mouth. Fat also makes food feel smooth and rich and it lets us cook at higher temperatures than water, which is why fried food becomes crispy.",
      },
      { type: "h", text: "Too much of a good thing" },
      {
        type: "p",
        text: "Many processed foods combine all three in amounts that never appear in nature. A fruit has sugar, but also water and fibre that fill you up. A packet of biscuits has sugar, fat and salt and almost nothing that tells your body to stop. This makes it very easy to eat too much.",
      },
      {
        type: "p",
        text: "Understanding the science doesn't mean you can never enjoy fries again. It means you can see what is happening. When you want a whole packet of crisps, that is not you being weak. It is your ancestors' brain doing its job, in a world it was not designed for.",
      },
    ],
    words: [
      { word: "guilty", meaning: "here: feeling bad because you did something you think is wrong" },
      { word: "precious", meaning: "very valuable and important" },
      { word: "ripe", meaning: "ready to eat (for fruit)" },
      { word: "calorie", meaning: "a unit for the energy in food" },
      { word: "bitter", meaning: "with a strong, sharp taste, like black coffee" },
      { word: "texture", meaning: "how something feels, for example soft, hard or crispy" },
      { word: "dissolve", meaning: "mix completely into a liquid" },
      { word: "processed food", meaning: "food changed in a factory, often with added sugar, salt or fat" },
    ],
    grammar: {
      point: "when + present for things that always happen",
      explanation: "We use when + present simple for general facts and things that always happen in the same situation.",
      examples: [
        "When sugar is heated, it melts and turns brown.",
        "When you add salt, bitter food tastes less bitter.",
        "When water reaches 100 degrees, it boils.",
      ],
    },
    questions: [
      {
        question: "Why did our ancestors love sugar, fat and salt?",
        options: ["They were rare and helped them survive", "They were cheap and everywhere", "Doctors told them to eat more"],
        answer: 0,
      },
      {
        question: "What does a little salt do to bitter food?",
        options: ["Makes it sweeter than sugar", "Makes it taste less bitter", "Makes it melt"],
        answer: 1,
      },
      {
        question: "Why is it easy to eat too much processed food?",
        options: ["It is always cold", "It has a lot of fibre", "It combines sugar, fat and salt with little that tells us to stop"],
        answer: 2,
      },
    ],
    think: "Which food do you find hardest to stop eating? After reading this, how do you explain it?",
  },
  {
    id: "read-000019",
    title: "Can a machine think? The Turing test and the Chinese room",
    topic: "AI",
    summary: "One famous idea says a machine thinks if it talks like a human. Another says talking is not the same as understanding.",
    blocks: [
      {
        type: "p",
        text: "Today chatbots can write poems, explain science and joke with us. It is natural to ask: do they actually think? This is not a new question. Two famous ideas, one from 1950 and one from 1980, still shape how people argue about it.",
      },
      { type: "h", text: "Turing's game" },
      {
        type: "p",
        text: "Alan Turing was a British mathematician who helped break secret German codes in the Second World War and is often called a father of computer science. In 1950 he wrote a paper that began with the question “Can machines think?” He thought the question was too vague, because nobody agrees on what “thinking” means. So he suggested a game instead.",
      },
      {
        type: "p",
        text: "In what he called the imitation game, a person sends written messages to two hidden partners. One is a human and one is a machine. The person can ask anything. If, after a conversation, the person can't reliably tell which is the machine, then the machine has passed. Turing's point was practical: we can't look inside other people's minds either. We decide that they think because of how they behave. Why not judge machines the same way? This idea became known as the Turing test.",
      },
      { type: "h", text: "Searle's room" },
      {
        type: "p",
        text: "In 1980, the American philosopher John Searle answered with a thought experiment. Imagine he is locked in a room. He doesn't speak any Chinese. People outside push questions written in Chinese under the door. Inside the room, he has a huge book of rules that tells him, step by step, which Chinese symbols to write back for any symbols he receives. He follows the rules and pushes the answers out.",
      },
      {
        type: "p",
        text: "To the people outside, the answers are perfect. They think someone in the room understands Chinese. But Searle understands nothing. He is only moving symbols around according to rules. And that, Searle said, is exactly what a computer does. A program can pass the Turing test without understanding a single word. Doing the right things with symbols is not the same as knowing what they mean.",
      },
      { type: "h", text: "The argument continues" },
      {
        type: "p",
        text: "Many people have answered Searle. One popular reply says: the man doesn't understand Chinese, but maybe the whole system does: the man, the book and the room together. Another reply asks how our own brains are different. Brain cells also follow physical rules and none of them understands English alone. Searle's supporters say that something important is still missing, like experience or meaning.",
      },
      {
        type: "p",
        text: "Modern chatbots make the debate feel urgent. Some of them can probably pass simple versions of Turing's test. Does that mean they think, or are they very large Chinese rooms? There is still no agreed answer. But the question forces us to think about something just as difficult: what do we really mean when we say that we understand?",
      },
    ],
    words: [
      { word: "shape", meaning: "here: influence how something develops" },
      { word: "vague", meaning: "not clear or exact" },
      { word: "imitation", meaning: "copying someone or something" },
      { word: "reliably", meaning: "in a way you can trust, again and again" },
      { word: "behave", meaning: "act in a certain way" },
      { word: "thought experiment", meaning: "an imagined situation used to test an idea" },
      { word: "symbol", meaning: "a sign or character that stands for something" },
      { word: "urgent", meaning: "needing attention now" },
    ],
    grammar: {
      point: "reported speech with say and tell",
      explanation: "We use say (that) + clause and tell + person to report what someone said. The verb often moves one step into the past.",
      examples: [
        "Searle said that a program can pass the test without understanding.",
        "The book tells him which symbols to write.",
        "Turing thought the question was too vague.",
      ],
    },
    questions: [
      {
        question: "How does a machine pass Turing's imitation game?",
        options: ["By solving a hard maths problem", "By making a person unable to tell it from a human", "By writing a poem"],
        answer: 1,
      },
      {
        question: "What does the man in the Chinese room understand?",
        options: ["Everything", "Only the questions", "Nothing: he only follows rules"],
        answer: 2,
      },
      {
        question: "What is the “whole system” reply?",
        options: ["The man, book and room together might understand", "The room should be bigger", "Computers can't follow rules"],
        answer: 0,
      },
    ],
    think: "Do you think a chatbot understands you? What would it need to do to convince you?",
  },
  {
    id: "read-000020",
    title: "Why power is split into three parts",
    topic: "Politics",
    summary:
      "Many countries divide power between those who make laws, those who carry them out and those who judge. Why not give it to one strong leader?",
    blocks: [
      {
        type: "p",
        text: "Imagine one person who writes the laws, decides how to use them and also acts as the judge when someone breaks them. That person could write a law against their enemies, arrest them and then find them guilty. Nobody could stop it. For most of history, this was not imagination. It was how many kingdoms worked.",
      },
      { type: "h", text: "An idea from the 1700s" },
      {
        type: "p",
        text: "In 1748, the French thinker Montesquieu published a book called The Spirit of the Laws. He studied many governments and came to a clear conclusion: when all power is in the same hands, freedom is in danger. His solution was to divide power into three parts, which are often called branches.",
      },
      {
        type: "p",
        text: "The legislative branch makes the laws. This is usually a parliament or congress elected by the people. The executive branch carries out the laws and runs the country day to day. This is the government, led by a president or prime minister. The judicial branch interprets the laws and decides when they have been broken. These are the courts and judges.",
      },
      { type: "h", text: "Checks and balances" },
      {
        type: "p",
        text: "Dividing power is only the first step. The branches also need to be able to stop each other from going too far. This is often called checks and balances. In some countries, for example, the president can refuse to sign a law, but parliament can still pass it if enough members agree. Courts can decide that a law breaks the constitution, the country's most important set of rules. Parliament can question ministers and, in serious cases, remove a leader.",
      },
      {
        type: "p",
        text: "This can make government slow and frustrating. Leaders often complain that the courts or parliament are blocking them. But that slowness is partly the point. It forces people with different views to negotiate. It makes it harder for one person or one group to take everything.",
      },
      { type: "h", text: "Different countries, different designs" },
      {
        type: "p",
        text: "Not every country divides power in the same way. In the United States, the president is elected separately from congress. In parliamentary systems like the United Kingdom or Japan, the prime minister comes from parliament, so those two branches are closely connected. Many countries also add other protections, such as independent election commissions and central banks.",
      },
      {
        type: "p",
        text: "The rules on paper matter, but they are not enough alone. A constitution is only a document. It works when judges are brave enough to say no, when parliaments do their job and when citizens care whether the rules are followed. Montesquieu's idea was simple: don't trust anyone with all the power. More than 250 years later, many countries still build their governments on it.",
      },
    ],
    words: [
      { word: "arrest", meaning: "when police take someone because they may have broken the law" },
      { word: "conclusion", meaning: "an opinion you reach after thinking about something" },
      { word: "branch", meaning: "here: one part of a government" },
      { word: "carry out", meaning: "do or complete a task" },
      { word: "interpret", meaning: "explain the meaning of something" },
      { word: "constitution", meaning: "the basic laws and rules of a country" },
      { word: "negotiate", meaning: "discuss to reach an agreement" },
      { word: "independent", meaning: "not controlled by others" },
    ],
    grammar: {
      point: "relative clauses with which",
      explanation: "We use which to add information about a thing. With a comma, the clause gives extra information.",
      examples: [
        "He divided power into three parts, which are often called branches.",
        "The constitution, which is the country's most important set of rules, protects citizens.",
        "He wrote a book which changed how governments work.",
      ],
    },
    questions: [
      {
        question: "What did Montesquieu believe?",
        options: ["Freedom is in danger when all power is in the same hands", "A king is the best leader", "Courts should make the laws"],
        answer: 0,
      },
      {
        question: "What does the judicial branch do?",
        options: ["Makes the laws", "Interprets the laws and decides when they are broken", "Runs the country day to day"],
        answer: 1,
      },
      {
        question: "According to the article, why can slowness be useful?",
        options: ["It saves money", "It makes leaders happy", "It forces different groups to negotiate"],
        answer: 2,
      },
    ],
    think: "Why do you think it is dangerous for one person to have all the power, even a good person?",
  },
];
