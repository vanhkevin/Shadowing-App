import type { DailyRead } from "./types";

// Days 41–50.
export const READS_5: DailyRead[] = [
  {
    id: "read-000041",
    title: "Premature optimisation: measure before you fix",
    topic: "Programming",
    summary:
      "Programmers love making code fast. A famous computer scientist warned that doing it too early is “the root of all evil”. The reason applies to almost any work.",
    blocks: [
      {
        type: "p",
        text: "Imagine you want to get to work faster. You spend a week finding the quickest route through the car park, saving ten seconds. Then you notice that you lose twenty minutes every morning looking for your keys. You optimised the wrong thing.",
      },
      { type: "h", text: "Knuth's warning" },
      {
        type: "p",
        text: "In 1974, the computer scientist Donald Knuth wrote one of the most quoted sentences in programming. Programmers, he said, waste enormous amounts of time worrying about the speed of unimportant parts of their programs. We should forget about small efficiencies about 97 percent of the time: premature optimisation is the root of all evil. But he added something people often forget: we should not miss our chances in that critical 3 percent.",
      },
      {
        type: "p",
        text: "Optimising code too early has real costs. Fast code is often harder to read and change. And programmers are surprisingly bad at guessing where the slow part is. In most programs, a small part of the code uses most of the time.",
      },
      { type: "h", text: "Measure first" },
      {
        type: "p",
        text: "So experienced programmers follow a simple order. First, make it work. Then make it clear. Then, if it is too slow, measure it with a tool called a profiler, which shows exactly where the time goes. Only then optimise and only the part that matters. Then measure again to check that the change really helped.",
      },
      {
        type: "p",
        text: "This rule is useful far beyond computers. A business that tries to cut costs everywhere usually saves little. One that finds the single biggest cost can change everything. In your own life, before you try to be more efficient, find out where your time, money or energy really goes. The answer is often a surprise and it is rarely where you were looking.",
      },
    ],
    words: [
      { word: "optimise", meaning: "make something work as well or as fast as possible" },
      { word: "enormous", meaning: "very large" },
      { word: "efficiency", meaning: "doing something well without wasting time or energy" },
      { word: "premature", meaning: "happening too early" },
      { word: "critical", meaning: "extremely important" },
      { word: "profiler", meaning: "a tool that measures where a program spends its time" },
    ],
    grammar: {
      point: "First … Then … Only then …",
      explanation: "We use sequence words to describe steps in order. Only then puts strong focus on the last step.",
      examples: ["First, make it work. Then make it clear.", "Only then optimise the part that matters.", "First read the question, then answer it."],
    },
    questions: [
      {
        question: "What did Knuth call “the root of all evil”?",
        options: ["Premature optimisation", "Long programs", "Slow computers"],
        answer: 0,
      },
      {
        question: "Why should programmers measure before optimising?",
        options: ["They are often wrong about where the slow part is", "Measuring is faster than coding", "Profilers are free"],
        answer: 0,
      },
      {
        question: "What part of Knuth's quote do people often forget?",
        options: ["That we should not miss chances in the critical 3 percent", "That computers are slow", "That all code should be fast"],
        answer: 0,
      },
    ],
    think: "Have you ever worked hard to improve something small while a bigger problem stayed hidden?",
    apply:
      "For one week, record where your time goes in 30-minute blocks. At the end, find the single biggest waste. Improve only that one thing and measure again the next week.",
    sources: [
      { title: "Knuth (1974), Structured Programming with go to Statements", href: "https://doi.org/10.1145/356635.356640" },
      { title: "Program optimization (overview)", href: "https://en.wikipedia.org/wiki/Program_optimization" },
      { title: "Profiling: measuring where a program spends its time", href: "https://en.wikipedia.org/wiki/Profiling_(computer_programming)" },
    ],
  },
  {
    id: "read-000042",
    title: "Technical debt: borrowing from your future self",
    topic: "Programming",
    summary:
      "Every shortcut in code is like a loan. It helps today, but you pay interest later. Ward Cunningham's metaphor explains much more than software.",
    blocks: [
      {
        type: "p",
        text: "You need to deliver a feature by Friday. There is a clean way to build it, which takes two weeks and a quick way, which takes two days but leaves the code messy. You choose the quick way. The feature ships. Everyone is happy, for now.",
      },
      { type: "h", text: "The metaphor" },
      {
        type: "p",
        text: "In 1992, the programmer Ward Cunningham, who also invented the wiki, described this situation with a money metaphor. Shipping quick, first-time code is like going into debt. A little debt can speed things up, as long as you pay it back soon by rewriting the code. The danger comes when the debt is never paid. Every minute spent working around messy code is like paying interest.",
      },
      {
        type: "p",
        text: "Interest grows. One shortcut makes the next change a little harder, so the team takes another shortcut. After a few years, simple changes take weeks, bugs appear in unexpected places and new team members are afraid to touch anything. Some companies have had to rewrite whole systems because the interest became bigger than the work itself.",
      },
      { type: "h", text: "Good debt and bad debt" },
      {
        type: "p",
        text: "Debt is not always bad. A start-up testing whether anyone wants its product may be wise to borrow heavily: if nobody wants it, the code will be thrown away anyway. The problem is not debt itself. It is debt that nobody knows about, that nobody decided to take and that nobody plans to repay.",
      },
      {
        type: "p",
        text: "The idea is useful outside programming. Skipping sleep before an exam, avoiding a hard conversation or leaving a messy desk are all small loans from your future self. Sometimes they are worth it. But it is better to borrow on purpose, write it down and pay it back before the interest grows.",
      },
    ],
    words: [
      { word: "deliver", meaning: "finish and give something that was promised" },
      { word: "metaphor", meaning: "describing one thing as if it were another" },
      { word: "debt", meaning: "money that you owe someone" },
      { word: "interest", meaning: "extra money you pay when you borrow" },
      { word: "start-up", meaning: "a new, small company" },
      { word: "repay", meaning: "pay back money you borrowed" },
    ],
    grammar: {
      point: "as long as for conditions",
      explanation: "We use as long as + clause to mean “only if” or “on the condition that”.",
      examples: [
        "A little debt can speed things up, as long as you pay it back soon.",
        "You can borrow my laptop as long as you return it tomorrow.",
        "Shortcuts are fine as long as you write them down.",
      ],
    },
    questions: [
      {
        question: "What did Ward Cunningham compare quick, first-time code to?",
        options: ["A gift", "Going into debt", "A holiday"],
        answer: 1,
      },
      {
        question: "What is like “paying interest” in the metaphor?",
        options: ["Buying new computers", "Time spent working around messy code", "Paying programmers"],
        answer: 1,
      },
      {
        question: "What kind of debt is the real problem, according to the article?",
        options: ["Debt taken by start-ups", "Debt nobody knows about, decided to take or plans to repay", "All debt"],
        answer: 1,
      },
    ],
    think: "What “loan” from your future self are you carrying now? What is its interest?",
    apply:
      "Make a short “debt list”: three things you have been postponing at work or home. For each one, write what it costs you every week. Pay back the most expensive one first.",
    sources: [
      { title: "Martin Fowler: Technical Debt", href: "https://martinfowler.com/bliki/TechnicalDebt.html" },
      { title: "Technical debt (overview)", href: "https://en.wikipedia.org/wiki/Technical_debt" },
      {
        title: "Ward Cunningham (1992), The WyCash Portfolio Management System (where the debt metaphor began)",
        href: "http://c2.com/doc/oopsla92.html",
      },
    ],
  },
  {
    id: "read-000043",
    title: "Explain it to a duck: why talking helps you think",
    topic: "Programming",
    summary:
      "Some programmers keep a rubber duck on their desk and explain their code to it. It sounds silly, but it works and psychology explains why.",
    blocks: [
      {
        type: "p",
        text: "You have been stuck on a problem for an hour. You go to a colleague and start explaining: “So first the program reads the file, then it checks the date, then… oh. Never mind. I see it.” Your colleague didn't say a word. Explaining was enough.",
      },
      { type: "h", text: "Rubber duck debugging" },
      {
        type: "p",
        text: "Programmers know this experience so well that they have a name for it. In the 1999 book The Pragmatic Programmer, Andrew Hunt and David Thomas told the story of a programmer who carried a rubber duck and explained code to it, line by line. The duck never answered. It didn't need to. The act of explaining forced the programmer to slow down and say every step clearly and that is where the mistake appeared.",
      },
      {
        type: "p",
        text: "When we think silently, our minds skip steps. We see what we expect to see. Speaking out loud forces us to put ideas in order, one word at a time. Gaps that were invisible in our heads become obvious in a sentence.",
      },
      { type: "h", text: "The self-explanation effect" },
      {
        type: "p",
        text: "Psychology supports this. In 1989, Michelene Chi and her colleagues studied students learning physics from worked examples. Students who explained each step to themselves, asking why it was done, learned much more than students who just read the examples. Later studies found similar results in maths, biology and other subjects.",
      },
      {
        type: "p",
        text: "This is useful for anyone learning anything, including English. When you read a sentence and think “I understand”, try explaining why it is written that way. If you can't, you have found exactly what you need to study. A duck, a pet, a notebook or an empty room will do. What matters is not the listener but the explaining.",
      },
    ],
    words: [
      { word: "stuck", meaning: "unable to continue or find an answer" },
      { word: "rubber", meaning: "a soft material that stretches, used for toys and tyres" },
      { word: "out loud", meaning: "so that it can be heard; not silently" },
      { word: "gap", meaning: "a missing part; an empty space" },
      { word: "obvious", meaning: "easy to see or understand" },
      { word: "worked example", meaning: "a problem shown with every step of the solution" },
    ],
    grammar: {
      point: "force someone to do something",
      explanation: "We use force + person + to + verb when something makes a person do an action.",
      examples: [
        "Explaining forced the programmer to slow down.",
        "Speaking out loud forces us to put ideas in order.",
        "The rain forced us to stay inside.",
      ],
    },
    questions: [
      {
        question: "Why does explaining to a duck help programmers?",
        options: ["Ducks bring good luck", "The duck gives good advice", "Explaining forces them to say every step clearly"],
        answer: 2,
      },
      {
        question: "What did Chi's 1989 study find?",
        options: ["Reading examples is enough", "Physics is too hard to learn", "Students who explained each step to themselves learned more"],
        answer: 2,
      },
      {
        question: "According to the article, what matters most?",
        options: ["Having a clever listener", "Owning a rubber duck", "The act of explaining"],
        answer: 2,
      },
    ],
    think: "When did explaining something to another person help you understand it better yourself?",
    apply:
      "Choose one English sentence you read today that seemed easy. Explain out loud why each part is written that way: the tense, the word order, the prepositions. Write down anything you couldn't explain and look it up.",
    sources: [
      { title: "Rubber duck debugging", href: "https://en.wikipedia.org/wiki/Rubber_duck_debugging" },
      { title: "Chi et al. (1989), Self-explanations: how students study and use examples", href: "https://doi.org/10.1207/s15516709cog1302_1" },
      { title: "The Pragmatic Programmer (book)", href: "https://en.wikipedia.org/wiki/The_Pragmatic_Programmer" },
    ],
  },
  {
    id: "read-000044",
    title: "A lock anyone can close: the idea behind public-key encryption",
    topic: "IT",
    summary:
      "How can two strangers share a secret over a network where anyone can listen? In 1976, two researchers found an answer that now protects almost everything online.",
    blocks: [
      {
        type: "p",
        text: "For thousands of years, secret messages had one big weakness. To read a coded message, you needed the key. But to share the key safely, you needed to meet, or trust a messenger. If an enemy stole the key, every message was open.",
      },
      { type: "h", text: "An open padlock" },
      {
        type: "p",
        text: "In 1976, Whitfield Diffie and Martin Hellman published a paper called “New Directions in Cryptography”. Their idea changed everything: use two keys instead of one. Imagine you give out hundreds of open padlocks. Anyone can take one, put a message in a box and click the padlock shut. But only you have the key that opens it. The padlock is your “public key”. The key you keep is your “private key”.",
      },
      {
        type: "p",
        text: "In computers, the padlock is a kind of mathematics that is easy to do in one direction and extremely hard to reverse. Multiplying two huge prime numbers is fast. Finding which two primes made the result can take ordinary computers longer than the age of the universe. In 1977, Rivest, Shamir and Adleman turned this into the RSA system, still used today.",
      },
      { type: "h", text: "Every day, without noticing" },
      {
        type: "p",
        text: "Whenever you see a small lock next to a web address, public-key methods are at work. Your browser and the website agree on a secret key over an open network, even though anyone could be listening. The same ideas protect messaging apps, bank cards and software updates.",
      },
      {
        type: "p",
        text: "There is a philosophical twist here. For most of history, security meant keeping methods secret. Public-key cryptography is the opposite: the method is published for everyone to study and attack. Its strength comes from openness. Systems that survive public attack earn a kind of trust that secret systems never can.",
      },
    ],
    words: [
      { word: "coded", meaning: "written in a secret system" },
      { word: "messenger", meaning: "a person who carries messages" },
      { word: "padlock", meaning: "a small lock you can attach to a door, box or bag" },
      { word: "reverse", meaning: "go back in the opposite direction" },
      { word: "prime number", meaning: "a number that can only be divided by 1 and itself" },
      { word: "twist", meaning: "a surprising change or idea" },
    ],
    grammar: {
      point: "easy / hard to + verb",
      explanation: "We use an adjective + to + verb to describe how difficult an action is.",
      examples: [
        "The maths is easy to do in one direction and hard to reverse.",
        "This password is hard to guess.",
        "The instructions were easy to follow.",
      ],
    },
    questions: [
      {
        question: "What was the big weakness of secret messages for thousands of years?",
        options: ["The key had to be shared safely", "Nobody could read", "They were too long"],
        answer: 0,
      },
      {
        question: "In the padlock picture, what is the “public key”?",
        options: ["The open padlock anyone can close", "The key only you keep", "The box"],
        answer: 0,
      },
      {
        question: "Where does the strength of public-key cryptography come from, according to the article?",
        options: ["Openness: the method survives public attack", "Keeping the method secret", "Using short keys"],
        answer: 0,
      },
    ],
    think: "Do you trust something more when its rules are secret or when anyone can check them? Why?",
    apply:
      "Before you type a password or card number today, look for the lock next to the web address and check that the address is spelled exactly right. Make this a habit for every site that asks for private data.",
    sources: [
      { title: "Diffie & Hellman (1976), New Directions in Cryptography", href: "https://doi.org/10.1109/TIT.1976.1055638" },
      { title: "Public-key cryptography (overview)", href: "https://en.wikipedia.org/wiki/Public-key_cryptography" },
      { title: "RSA (cryptosystem)", href: "https://en.wikipedia.org/wiki/RSA_(cryptosystem)" },
    ],
  },
  {
    id: "read-000045",
    title: "Backups and the 3-2-1 rule",
    topic: "IT",
    summary: "Everyone knows they should back up their files. Few people do it well until the day they lose everything. A simple rule makes it easy.",
    blocks: [
      {
        type: "p",
        text: "In May 2017, a program called WannaCry spread across more than 200,000 computers in about 150 countries. It locked people's files and demanded payment to unlock them. Hospitals in the UK had to cancel appointments and send ambulances elsewhere. The organisations that recovered fastest were the ones with good backups.",
      },
      { type: "h", text: "Why one copy is not enough" },
      {
        type: "p",
        text: "Data can disappear in many ways: a broken drive, a stolen laptop, a fire, a mistake, or ransomware like WannaCry. A copy on the same computer doesn't help if the computer is lost. A copy on a drive that is always connected can be locked by the same attack.",
      },
      {
        type: "p",
        text: "So professionals use the 3-2-1 rule. Keep three copies of important data. Store them on two different types of storage, for example a laptop and an external drive. Keep one copy in a different place, such as a cloud service or a friend's house. With this rule, no single disaster can destroy everything.",
      },
      { type: "h", text: "The untested backup" },
      {
        type: "p",
        text: "There is one more rule that many people forget: a backup you have never restored is only a hope. Files can be corrupted, settings can be wrong, passwords can be forgotten. Companies regularly practise restoring their data, just as schools practise fire drills.",
      },
      {
        type: "p",
        text: "Backups teach a quiet lesson about risk. Disasters are rare for each person, so it feels safe to do nothing. But over many years, rare events become likely. Good preparation is boring and that is the point: it turns a disaster into an inconvenience.",
      },
    ],
    words: [
      { word: "demand", meaning: "ask for something very strongly" },
      { word: "recover", meaning: "get back to normal after a problem" },
      { word: "ransomware", meaning: "harmful software that locks files and asks for money" },
      { word: "restore", meaning: "bring something back to how it was" },
      { word: "corrupted", meaning: "(of files) damaged so they can't be used" },
      { word: "inconvenience", meaning: "a small problem that causes trouble" },
    ],
    grammar: {
      point: "imperatives for rules (Keep … Store … )",
      explanation: "We use the base form of a verb to give rules or clear instructions.",
      examples: ["Keep three copies of important data.", "Store them on two different types of storage.", "Test your backup every few months."],
    },
    questions: [
      {
        question: "What did WannaCry do?",
        options: ["Deleted all hospitals' data permanently", "Locked people's files and demanded payment", "Made computers faster"],
        answer: 1,
      },
      {
        question: "What does the “1” in the 3-2-1 rule mean?",
        options: ["Use one password", "Keep one copy in a different place", "Make one backup a year"],
        answer: 1,
      },
      {
        question: "What is “a backup you have never restored”, according to the article?",
        options: ["A cloud service", "Only a hope", "The safest kind of backup"],
        answer: 1,
      },
    ],
    think: "If your phone were lost today, what would you lose forever?",
    apply:
      "Choose your most important folder, like photos or documents. Today, make sure it exists in three places, on two types of storage, with one copy outside your home. Then try to open one file from the backup.",
    sources: [
      { title: "WannaCry ransomware attack (overview)", href: "https://en.wikipedia.org/wiki/WannaCry_ransomware_attack" },
      { title: "Ransomware (overview)", href: "https://en.wikipedia.org/wiki/Ransomware" },
      { title: "Backup, including the 3-2-1 rule", href: "https://en.wikipedia.org/wiki/Backup" },
    ],
  },
  {
    id: "read-000046",
    title: "Even light is slow: distance and the speed of the internet",
    topic: "IT",
    summary:
      "The internet feels instant, but it is limited by the speed of light. Understanding this explains why websites put copies of themselves all over the world.",
    blocks: [
      {
        type: "p",
        text: "The computer scientist Grace Hopper used to give audiences a piece of wire about 30 centimetres long. That, she said, is a nanosecond: the distance electricity can travel in one billionth of a second. She used it to explain why computers had to be small and why sending signals far away always takes time.",
      },
      { type: "h", text: "The limit nobody can break" },
      {
        type: "p",
        text: "Light travels about 300,000 kilometres per second in empty space and about 200,000 in the glass fibres that carry internet data. That sounds instant. But a message from Vietnam to a server in the United States and back travels well over 25,000 kilometres. Even at perfect speed, it needs more than a tenth of a second. In real networks, with routers and indirect cables, it is usually more.",
      },
      {
        type: "p",
        text: "A tenth of a second is short for a person. But loading a single web page can require dozens of round trips. The delays add up and the page feels slow. No amount of money can make light faster.",
      },
      { type: "h", text: "Bringing the data closer" },
      {
        type: "p",
        text: "If you can't make the signal faster, you can make the trip shorter. That is the idea behind content delivery networks, or CDNs. Big websites keep copies of their images, videos and pages in data centres in many cities. When you open a video, it often comes from a server in your own country, not from the company's headquarters.",
      },
      {
        type: "p",
        text: "There is a lesson about physical reality here. Software can feel like pure thought, free from the world. But every message is a physical signal moving through real space. The best engineers never forget that distance is a cost. The same is true for teams: people in the same room can solve in minutes what takes days by email.",
      },
    ],
    words: [
      { word: "audience", meaning: "the people who watch or listen to a talk or show" },
      { word: "nanosecond", meaning: "one billionth of a second" },
      { word: "signal", meaning: "electricity, light or sound that carries information" },
      { word: "fibre", meaning: "a thin thread; here, a glass thread that carries light" },
      { word: "round trip", meaning: "a journey to a place and back again" },
      { word: "headquarters", meaning: "the main office of a company" },
    ],
    grammar: {
      point: "used to for past habits",
      explanation: "We use used to + verb for things that happened regularly in the past but don't happen now.",
      examples: [
        "Grace Hopper used to give audiences a piece of wire.",
        "I used to download whole albums overnight.",
        "Websites used to load much more slowly.",
      ],
    },
    questions: [
      {
        question: "What did Grace Hopper's 30-centimetre wire show?",
        options: ["How old computers looked", "How thin cables are", "How far electricity travels in a nanosecond"],
        answer: 2,
      },
      {
        question: "Why can't money make a long-distance connection much faster?",
        options: ["Cables are too expensive", "Routers are too slow to replace", "Nothing can travel faster than light"],
        answer: 2,
      },
      {
        question: "What does a CDN do?",
        options: ["Makes light travel faster", "Removes routers", "Keeps copies of content in many cities, closer to users"],
        answer: 2,
      },
    ],
    think: "Where in your work or life does distance cause delay? Could the “data” be brought closer?",
    apply:
      "Think of something you look up often, like a timetable, a document or a password. Keep a copy closer, on your home screen or desk and notice how much time the shorter trip saves.",
    sources: [
      { title: "Content delivery network (overview)", href: "https://en.wikipedia.org/wiki/Content_delivery_network" },
      { title: "Latency numbers every programmer should know", href: "https://gist.github.com/jboner/2841832" },
      { title: "Grace Hopper, including her nanosecond wires", href: "https://en.wikipedia.org/wiki/Grace_Hopper" },
    ],
  },
  {
    id: "read-000047",
    title: "Many eyes: open source and the Heartbleed lesson",
    topic: "IT",
    summary:
      "Open-source software can be checked by anyone. But “anyone can check” is not the same as “someone did check”, as one famous bug showed.",
    blocks: [
      {
        type: "p",
        text: "Much of the internet runs on open-source software: code that anyone can read, use and improve for free. Linux, which runs most web servers, is open source. So are many of the tools inside your phone. Why trust code written by volunteers?",
      },
      { type: "h", text: "Linus's law" },
      {
        type: "p",
        text: "In 1999, the programmer Eric Raymond gave one answer in his essay The Cathedral and the Bazaar. He named it Linus's law, after Linus Torvalds, the creator of Linux: “given enough eyeballs, all bugs are shallow”. When thousands of people can read the code, someone will spot each problem quickly.",
      },
      { type: "h", text: "Heartbleed" },
      {
        type: "p",
        text: "In April 2014, researchers announced a serious bug in OpenSSL, software used by a large part of the web to protect connections. The bug, named Heartbleed, let attackers read pieces of a server's memory, which could include passwords and secret keys. It had been in the code for about two years. Anyone could have found it. For two years, it seems, nobody did, or nobody reported it.",
      },
      {
        type: "p",
        text: "The surprising part was who maintained OpenSSL: a very small team of mostly volunteers, with little money, supporting software that huge companies depended on. There were many potential eyes, but few actual ones. After Heartbleed, technology companies started funding important open-source projects.",
      },
      {
        type: "p",
        text: "The lesson is about responsibility in any shared system. When everyone can check something, each person assumes someone else has. Psychologists call a similar effect the bystander effect. Openness creates the possibility of many eyes. It still takes people, time and money to turn that possibility into real checking.",
      },
    ],
    words: [
      { word: "volunteer", meaning: "a person who works without being paid" },
      { word: "bazaar", meaning: "a busy market with many small sellers" },
      { word: "shallow", meaning: "not deep; here, easy to find" },
      { word: "spot", meaning: "notice or see something" },
      { word: "maintain", meaning: "keep something working well" },
      { word: "bystander", meaning: "a person who watches something happen but doesn't take part" },
    ],
    grammar: {
      point: "past perfect (had been) for an earlier past",
      explanation: "We use had + past participle for something that happened before another past event.",
      examples: [
        "The bug had been in the code for about two years.",
        "When we arrived, the film had already started.",
        "Nobody had noticed the mistake before the report.",
      ],
    },
    questions: [
      {
        question: "What does Linus's law say?",
        options: ["With enough eyeballs, all bugs are shallow", "Linux has no bugs", "Software should be secret"],
        answer: 0,
      },
      {
        question: "What could attackers do with Heartbleed?",
        options: ["Read pieces of a server's memory", "Turn off the internet", "Change website colours"],
        answer: 0,
      },
      {
        question: "What was surprising about OpenSSL?",
        options: ["A very small team with little money maintained it", "It was written in one day", "It was very expensive"],
        answer: 0,
      },
    ],
    think: "Is there something in your group, office or building that “everyone” is responsible for? Does anyone actually look after it?",
    apply:
      "Find one shared thing you use, like a group document, a shared kitchen or a family account. Instead of assuming someone else checks it, check it yourself this week and fix one small problem.",
    sources: [
      { title: "Linus's law", href: "https://en.wikipedia.org/wiki/Linus%27s_law" },
      { title: "The Heartbleed Bug (official site)", href: "https://heartbleed.com/" },
      { title: "Heartbleed (overview)", href: "https://en.wikipedia.org/wiki/Heartbleed" },
    ],
  },
  {
    id: "read-000048",
    title: "The tragedy of the commons and how communities solve it",
    topic: "Politics",
    summary:
      "When everyone shares a resource, each person has a reason to take too much. For years, experts said only governments or private owners could fix this. Elinor Ostrom proved them wrong.",
    blocks: [
      {
        type: "p",
        text: "Imagine a village meadow where everyone can graze cows. Each farmer gains the full benefit of adding one more cow, but the cost, less grass for everyone, is shared. So each farmer adds cows. Soon the grass is gone and everyone loses.",
      },
      { type: "h", text: "Hardin's tragedy" },
      {
        type: "p",
        text: "In 1968, the ecologist Garrett Hardin made this story famous in an article called “The Tragedy of the Commons”. He used it to explain overfishing, pollution and overpopulation. His conclusion was dark: shared resources will be destroyed unless a government controls them or they are divided into private property.",
      },
      { type: "h", text: "Ostrom's answer" },
      {
        type: "p",
        text: "The political economist Elinor Ostrom wasn't convinced. She went and looked at real communities that had shared resources for centuries: mountain meadows in Switzerland, forests in Japan, irrigation systems in Spain and Nepal, fisheries in many countries. Many of them had not destroyed their commons at all. They had built their own rules.",
      },
      {
        type: "p",
        text: "Ostrom found common features in the successful ones. The boundaries were clear: everyone knew who could use the resource. The people who used it helped make the rules. Use was watched, often by the users themselves. Punishments started small and grew for repeated breaking. And there were cheap, local ways to settle arguments. In 2009, Ostrom became the first woman to win the Nobel Prize in Economics.",
      },
      {
        type: "p",
        text: "Her work changed the question. It is not “government or market?” but “what rules help people cooperate?” The same principles work for a shared office kitchen, an open-source project or a group chat. People are not doomed to selfishness. With the right rules, made by the people who live with them, they can look after what they share.",
      },
    ],
    words: [
      { word: "meadow", meaning: "a field of grass" },
      { word: "graze", meaning: "(of animals) eat grass in a field" },
      { word: "commons", meaning: "land or resources that a community shares" },
      { word: "irrigation", meaning: "bringing water to land so plants can grow" },
      { word: "boundary", meaning: "a line that marks the edge of an area" },
      { word: "doomed", meaning: "certain to fail or suffer" },
    ],
    grammar: {
      point: "unless = if not",
      explanation: "We use unless + present simple to mean “if … not”.",
      examples: [
        "Shared resources will be destroyed unless someone controls them.",
        "The project will fail unless we agree on rules.",
        "Don't call me unless it's urgent.",
      ],
    },
    questions: [
      {
        question: "Why does each farmer add more cows in Hardin's story?",
        options: ["The government tells them to", "Each gains the full benefit but shares the cost", "The grass grows faster"],
        answer: 1,
      },
      {
        question: "What did Ostrom find in real communities?",
        options: [
          "Only governments could help",
          "Many had built their own rules and protected their commons",
          "All of them destroyed their resources",
        ],
        answer: 1,
      },
      {
        question: "Which is one of Ostrom's features of successful commons?",
        options: ["Very heavy punishments from the start", "The people who use the resource help make the rules", "No rules at all"],
        answer: 1,
      },
    ],
    think: "Which shared resource in your life, like a kitchen, a park or a group chat, works well? What unwritten rules keep it working?",
    apply:
      "Pick one shared space that often goes wrong. Instead of complaining, invite the people who use it to agree on two or three simple rules together and a small, friendly consequence for breaking them.",
    sources: [
      { title: "Hardin (1968), The Tragedy of the Commons (Science)", href: "https://doi.org/10.1126/science.162.3859.1243" },
      {
        title: "Elinor Ostrom, Nobel Prize in Economic Sciences 2009 (facts)",
        href: "https://www.nobelprize.org/prizes/economic-sciences/2009/ostrom/facts/",
      },
      { title: "Elinor Ostrom (overview)", href: "https://en.wikipedia.org/wiki/Elinor_Ostrom" },
    ],
  },
  {
    id: "read-000049",
    title: "Rule of law: when even the king must obey",
    topic: "Politics",
    summary:
      "Every country has laws. Not every country has the rule of law. The difference began, in part, with an angry group of barons and a king in 1215.",
    blocks: [
      {
        type: "p",
        text: "Imagine a country with thousands of detailed laws, but the ruler can ignore any of them, change them overnight or use them only against enemies. That country has laws. But it does not have the rule of law.",
      },
      { type: "h", text: "1215: a king under the law" },
      {
        type: "p",
        text: "In 1215, a group of English barons forced King John to agree to a document that became known as Magna Carta. Much of it dealt with the barons' own complaints. But a few lines became famous for centuries. One of them says that no free man shall be imprisoned or have his property taken except by the lawful judgement of his equals or by the law of the land. In other words, even the king had to follow rules.",
      },
      {
        type: "p",
        text: "King John broke the agreement within months and it took centuries for the idea to grow. But it planted a powerful principle: power must work through law, not above it.",
      },
      { type: "h", text: "Rule of law or rule by law?" },
      {
        type: "p",
        text: "Legal thinkers often make a distinction. Rule by law means the government uses law as a tool to control people. Rule of law means the law also controls the government. Under the rule of law, laws are public, clear and stable. They apply equally to everyone, including the powerful. And independent courts can say no to the government.",
      },
      {
        type: "p",
        text: "Why does this matter in daily life? Because it makes the future predictable. People can start businesses, sign contracts and speak freely when they know the rules won't change suddenly for someone else's benefit. Trust in rules is a kind of invisible wealth. Countries that lose it often discover how much everything else depended on it.",
      },
    ],
    words: [
      { word: "baron", meaning: "a man of high rank with land, in the past" },
      { word: "imprison", meaning: "put someone in prison" },
      { word: "lawful", meaning: "allowed by law" },
      { word: "distinction", meaning: "a clear difference between two things" },
      { word: "stable", meaning: "not changing suddenly" },
      { word: "predictable", meaning: "able to be known in advance" },
    ],
    grammar: {
      point: "in other words for explaining again",
      explanation: "We use in other words to explain the same idea more simply.",
      examples: [
        "In other words, even the king had to follow rules.",
        "The shop is closed on public holidays. In other words, it's closed tomorrow.",
        "They said they were “between jobs”. In other words, they were unemployed.",
      ],
    },
    questions: [
      {
        question: "What did Magna Carta establish, according to the article?",
        options: ["That barons could not own property", "That the king owned all land", "That even the king had to follow rules"],
        answer: 2,
      },
      {
        question: "What is the difference between rule by law and rule of law?",
        options: ["There is no difference", "Rule by law means no laws at all", "Under rule of law, the law also controls the government"],
        answer: 2,
      },
      {
        question: "Why does the rule of law matter in daily life?",
        options: ["It makes laws longer", "It gives rulers more power", "It makes the future predictable"],
        answer: 2,
      },
    ],
    think: "In your workplace or school, do the rules apply equally to the people at the top? How can you tell?",
    apply:
      "If you are in charge of something, like a team, a class or a household, write down one rule you expect others to follow. Check honestly whether you follow it too. If not, either follow it or change it.",
    sources: [
      { title: "Stanford Encyclopedia of Philosophy: The Rule of Law", href: "https://plato.stanford.edu/entries/rule-of-law/" },
      { title: "Magna Carta (overview)", href: "https://en.wikipedia.org/wiki/Magna_Carta" },
      { title: "Rule of law (overview)", href: "https://en.wikipedia.org/wiki/Rule_of_law" },
    ],
  },
  {
    id: "read-000050",
    title: "The voting paradox: when the group can't make up its mind",
    topic: "Politics",
    summary:
      "Each person can have clear preferences, while the group as a whole goes round in circles. A French mathematician found this problem more than 200 years ago.",
    blocks: [
      {
        type: "p",
        text: "Three friends are choosing a restaurant: Pizza, Sushi or Pho. The first prefers Pizza to Sushi and Sushi to Pho. The second prefers Sushi to Pho and Pho to Pizza. The third prefers Pho to Pizza and Pizza to Sushi. Each person is perfectly logical.",
      },
      { type: "h", text: "Going round in circles" },
      {
        type: "p",
        text: "Now let them vote between pairs. Pizza against Sushi: two of the three prefer Pizza. Sushi against Pho: two prefer Sushi. So the group prefers Pizza to Sushi and Sushi to Pho. Surely it prefers Pizza to Pho? But in a vote between Pizza and Pho, two prefer Pho. The group's choice goes round in a circle. There is no winner.",
      },
      {
        type: "p",
        text: "The French mathematician and philosopher the Marquis de Condorcet described this problem in 1785. It is now called the Condorcet paradox. It means that the result can depend on the order of the votes. Whoever controls the agenda can sometimes decide the outcome without anyone changing their mind.",
      },
      { type: "h", text: "No perfect system" },
      {
        type: "p",
        text: "In 1951, the economist Kenneth Arrow went further. He listed a few reasonable conditions that any fair voting system should meet and proved that, with three or more options, no ranking system can meet all of them at once. Arrow later won a Nobel Prize, partly for this work.",
      },
      {
        type: "p",
        text: "This doesn't mean voting is useless. It means every voting system makes trade-offs and the choice of system is itself a political decision. It also teaches humility. When a group decides something, “what the people want” is not always a single, clear thing waiting to be discovered. Sometimes it is created by the way we ask the question.",
      },
    ],
    words: [
      { word: "preference", meaning: "something you like more than other things" },
      { word: "logical", meaning: "following clear, sensible reasoning" },
      { word: "agenda", meaning: "a list of things to discuss in a meeting, in order" },
      { word: "outcome", meaning: "the final result" },
      { word: "trade-off", meaning: "giving up one good thing to get another" },
      { word: "humility", meaning: "not thinking you are better or more certain than you are" },
    ],
    grammar: {
      point: "prefer A to B",
      explanation: "We use prefer + noun + to + noun to compare two things we like.",
      examples: [
        "The first friend prefers Pizza to Sushi.",
        "I prefer tea to coffee.",
        "Most people preferred the shorter meeting to the longer one.",
      ],
    },
    questions: [
      {
        question: "What happens in the restaurant example?",
        options: ["The group's choice goes round in a circle", "Everyone agrees on Pho", "Pizza wins every vote"],
        answer: 0,
      },
      {
        question: "Why can controlling the agenda matter?",
        options: ["The result can depend on the order of the votes", "Agendas are secret", "Voters can't read agendas"],
        answer: 0,
      },
      {
        question: "What did Kenneth Arrow prove?",
        options: ["No ranking system can meet all reasonable fairness conditions at once", "Voting is useless", "Two options are always unfair"],
        answer: 0,
      },
    ],
    think: "Have you been in a group decision where the order of choices changed the result?",
    apply:
      "Next time your group chooses between three or more options, show everyone all the options at once and let each person rank them, instead of voting on pairs one after another. Compare the result with what you expected.",
    sources: [
      { title: "Stanford Encyclopedia of Philosophy: Voting Methods", href: "https://plato.stanford.edu/entries/voting-methods/" },
      { title: "Condorcet paradox", href: "https://en.wikipedia.org/wiki/Condorcet_paradox" },
      { title: "Arrow's impossibility theorem", href: "https://en.wikipedia.org/wiki/Arrow%27s_impossibility_theorem" },
    ],
  },
];
