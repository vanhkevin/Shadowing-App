import type { DailyRead } from "./types";

// Days 1–10.
export const READS_1: DailyRead[] = [
  {
    id: "read-000001",
    title: "Knowing that you don't know: Socrates and the art of questions",
    topic: "Philosophy",
    summary: "The wisest man in Athens said he knew nothing. He was not being modest. He had found something important about how thinking works.",
    blocks: [
      {
        type: "p",
        text: "In 399 BC, a jury in Athens sentenced a 70-year-old man to death. His crime was asking questions. His name was Socrates and he never wrote a single book. We know him through his student Plato.",
      },
      { type: "h", text: "The wisest man knows nothing" },
      {
        type: "p",
        text: "According to Plato's Apology, a friend of Socrates asked the oracle at Delphi if anyone was wiser than Socrates. The answer was no. Socrates was confused, because he believed he knew nothing important. So he went looking for someone wiser: politicians, poets and skilled workers. Each of them was sure about big questions like justice and courage. But when Socrates asked a few simple questions, their answers fell apart.",
      },
      {
        type: "p",
        text: "His conclusion was strange but deep. He was wiser only because he knew that he didn't know. The others didn't know either, but they thought they did.",
      },
      { type: "h", text: "Why this still matters" },
      {
        type: "p",
        text: "The problem Socrates found is very human. In 1999, the psychologists David Dunning and Justin Kruger showed that people with the weakest results in a test often rated themselves far too high. Not knowing hides itself: to see a gap in your knowledge, you already need some knowledge.",
      },
      {
        type: "p",
        text: "This is why questions are so powerful. A good question doesn't attack a person. It tests an idea. When an idea survives good questions, you can trust it more. When it fails, you have lost nothing but a mistake.",
      },
    ],
    words: [
      { word: "jury", meaning: "a group of people who decide in court if someone is guilty" },
      { word: "modest", meaning: "not talking about your own skills or success" },
      { word: "oracle", meaning: "in ancient Greece, a place where people asked the gods questions" },
      { word: "fall apart", meaning: "break into pieces; stop working" },
      { word: "conclusion", meaning: "what you decide after thinking about something" },
      { word: "rate", meaning: "give something or someone a score" },
    ],
    grammar: {
      point: "reported questions (asked if …)",
      explanation: "When we report a yes/no question, we use asked if + subject + verb, with no question word order.",
      examples: [
        "A friend asked the oracle if anyone was wiser than Socrates.",
        "My teacher asked me if I had finished the book.",
        "They asked if the answer was true.",
      ],
    },
    questions: [
      {
        question: "Why was Socrates confused by the oracle's answer?",
        options: [
          "He thought the oracle was joking with his friend",
          "He believed the politicians were wiser",
          "He believed he knew nothing important",
        ],
        answer: 2,
      },
      {
        question: "What made Socrates wiser than the others, in his own view?",
        options: ["He had read more books", "He could answer every question quickly", "He knew that he didn't know"],
        answer: 2,
      },
      {
        question: "What did Dunning and Kruger find?",
        options: [
          "People with the best results always rated themselves too high",
          "Most people can judge their own results very accurately",
          "People with weak results often rated themselves too high",
        ],
        answer: 2,
      },
    ],
    think: "What is one thing you believe strongly? What would change your mind about it?",
    apply:
      "Choose one opinion you hold strongly. Ask yourself: What exactly do I mean? How do I know it is true? What would change my mind? If you can't answer the last question, you may be holding a belief, not knowledge.",
    sources: [
      { title: "Stanford Encyclopedia of Philosophy: Socrates", href: "https://plato.stanford.edu/entries/socrates/" },
      { title: "Plato, Apology (free English text, Project Gutenberg)", href: "https://www.gutenberg.org/ebooks/1656" },
      { title: "Kruger & Dunning (1999), Unskilled and Unaware of It", href: "https://doi.org/10.1037/0022-3514.77.6.1121" },
    ],
  },
  {
    id: "read-000002",
    title: "What does it mean for a machine to “learn”?",
    topic: "AI",
    summary: "A machine that learns is not memorising. It is making a bet that the future will look like the past. That bet is older than computers.",
    blocks: [
      {
        type: "p",
        text: "Imagine two students preparing for a maths exam. The first memorises the answers to last year's questions. The second practises until they understand the method. On exam day, the questions are new. Only the second student does well.",
      },
      { type: "h", text: "Memorising is not learning" },
      {
        type: "p",
        text: "Machine learning faces the same problem. We show a program thousands of examples, like photos labelled “cat” or “dog”. It adjusts itself until it gets them right. But getting the training examples right is easy. A program can simply memorise them. The real test is new photos it has never seen. Engineers call memorising “overfitting”. What they want is generalisation: finding a pattern that works beyond the examples.",
      },
      {
        type: "p",
        text: "This is why they always keep some data hidden during training. If the program does well on the training data but badly on the hidden data, it has memorised, not learned.",
      },
      { type: "h", text: "Hume's old question" },
      {
        type: "p",
        text: "In 1748, the Scottish philosopher David Hume asked a question that still has no perfect answer. We believe the sun will rise tomorrow because it always has. But how do we know the future will be like the past? We can't prove it. We just expect it. Hume called this habit, not reason.",
      },
      {
        type: "p",
        text: "Every learning machine makes Hume's bet. It assumes that tomorrow's data will look like yesterday's. When the world changes, for example when people's habits change suddenly, a model trained on the old world can fail without warning. Learning is powerful, but it always depends on the world staying similar enough.",
      },
    ],
    words: [
      { word: "memorise", meaning: "learn something so you can repeat it exactly" },
      { word: "method", meaning: "a way of doing something" },
      { word: "adjust", meaning: "change something a little to make it better" },
      { word: "pattern", meaning: "something that happens again and again in the same way" },
      { word: "assume", meaning: "think something is true without proof" },
      { word: "warning", meaning: "a sign that something bad may happen" },
    ],
    grammar: {
      point: "the present perfect for experience (has never seen)",
      explanation: "We use have / has + past participle for experiences up to now, often with never or ever.",
      examples: ["The real test is new photos it has never seen.", "It has memorised, not learned.", "Have you ever used a translation app?"],
    },
    questions: [
      {
        question: "What is overfitting?",
        options: [
          "Learning a pattern so general that it fits everything",
          "Training a program for so long that it becomes slow",
          "Memorising examples instead of finding a pattern",
        ],
        answer: 2,
      },
      {
        question: "Why do engineers keep some data hidden during training?",
        options: [
          "To keep private photos safe from other companies",
          "To check if the program works on new data",
          "To make the training faster and cheaper",
        ],
        answer: 1,
      },
      {
        question: "What bet does every learning machine make, according to the article?",
        options: [
          "That the future will look like the past",
          "That more examples always remove every mistake",
          "That people will correct its answers later",
        ],
        answer: 0,
      },
    ],
    think: "When have you memorised something without really understanding it? What happened when the situation changed?",
    apply:
      "Next time you learn something, test yourself on a new example instead of the one you practised. If you can only solve the old one, you have memorised it. Go back to the method.",
    sources: [
      {
        title: "Google for Developers: Datasets, generalization and overfitting",
        href: "https://developers.google.com/machine-learning/crash-course/overfitting",
      },
      { title: "Stanford Encyclopedia of Philosophy: The Problem of Induction", href: "https://plato.stanford.edu/entries/induction-problem/" },
      { title: "Overfitting (overview)", href: "https://en.wikipedia.org/wiki/Overfitting" },
    ],
  },
  {
    id: "read-000003",
    title: "Algorithms: the way matters more than the machine",
    topic: "Programming",
    summary: "A faster computer can make a job a little quicker. A better idea can make it a million times quicker.",
    blocks: [
      {
        type: "p",
        text: "An algorithm is a list of steps to solve a problem, like a recipe. The word comes from al-Khwarizmi, a mathematician who worked in Baghdad more than 1,000 years ago. But the most interesting thing about algorithms is not what they are. It is how different two algorithms for the same job can be.",
      },
      { type: "h", text: "Two ways to find a name" },
      {
        type: "p",
        text: "Imagine a phone book with one million names in alphabetical order. You want to find “Nguyen”. The first way: start at page one and read every name. In the worst case, that is one million checks.",
      },
      {
        type: "p",
        text: "The second way: open the book in the middle. Is “Nguyen” before or after this page? Throw away the half you don't need and repeat. Each step cuts the problem in half. After about twenty steps, you have found the name. This is called binary search.",
      },
      { type: "h", text: "Growth is what matters" },
      {
        type: "p",
        text: "Now make the book twice as big. The first way needs twice as many checks. The second way needs just one more step. This is the key idea programmers study: not how fast an algorithm is today, but how its work grows when the problem grows.",
      },
      {
        type: "p",
        text: "A computer that is ten times faster only saves you from a bad algorithm for a while. A good algorithm saves you forever. That is why some of the most important progress in computing came from better ideas, not better machines. The lesson works outside programming too. Before working harder, ask if there is a smarter way to organise the work.",
      },
    ],
    words: [
      { word: "recipe", meaning: "instructions for cooking a dish" },
      { word: "alphabetical", meaning: "in the order of the letters A, B, C …" },
      { word: "in the worst case", meaning: "if everything goes as badly as possible" },
      { word: "cut in half", meaning: "make something half as big" },
      { word: "grow (growth)", meaning: "become bigger" },
      { word: "organise", meaning: "plan or arrange things in a good order" },
    ],
    grammar: {
      point: "as … as and twice as … as",
      explanation: "We use as + adjective + as to compare equal things and twice as, three times as for bigger differences.",
      examples: [
        "Now make the book twice as big.",
        "The first way needs twice as many checks.",
        "A good idea can be as important as a fast computer.",
      ],
    },
    questions: [
      {
        question: "How does binary search find a name?",
        options: [
          "It reads the names from the first page to the last",
          "It cuts the problem in half again and again",
          "It jumps to random pages until it finds the name",
        ],
        answer: 1,
      },
      {
        question: "What happens to binary search when the book becomes twice as big?",
        options: ["It stops working", "It needs just one more step", "It needs twice as many steps"],
        answer: 1,
      },
      {
        question: "What is the key idea programmers study, according to the article?",
        options: [
          "How fast the program runs on today's computers",
          "How the work grows when the problem grows",
          "How many lines of code the program needs",
        ],
        answer: 1,
      },
    ],
    think: "Think of a task you do often. Is there a smarter way to organise it, not just a faster way to do it?",
    apply:
      "Play “guess my number” with a friend between 1 and 1,000. Always guess the middle of what is left. Count your guesses: you should never need more than ten.",
    sources: [
      {
        title: "Khan Academy: Binary search",
        href: "https://www.khanacademy.org/computing/computer-science/algorithms/binary-search/a/binary-search",
      },
      {
        title: "Stanford Encyclopedia of Philosophy: Computational Complexity Theory",
        href: "https://plato.stanford.edu/entries/computational-complexity/",
      },
      { title: "Big O notation: describing how work grows", href: "https://en.wikipedia.org/wiki/Big_O_notation" },
    ],
  },
  {
    id: "read-000004",
    title: "Fire and the cooked brain: why cooking made us human",
    topic: "Cooking",
    summary: "Cooking is not only about taste. It may be the technology that gave us time, energy and big brains.",
    blocks: [
      {
        type: "p",
        text: "Your brain is about 2 percent of your body weight, but it uses about 20 percent of your energy. That is a very expensive organ. So how did our ancestors pay for it?",
      },
      { type: "h", text: "Cooking as outside digestion" },
      {
        type: "p",
        text: "The Harvard scientist Richard Wrangham has a bold answer: fire. Cooking does part of the work of digestion before food even enters the body. Heat makes food softer and breaks it down, so the body takes more energy from it with less effort. Raw food takes a long time to eat. Chimpanzees, our close relatives, spend around five to six hours a day chewing.",
      },
      {
        type: "p",
        text: "Cooking gave early humans two gifts: more energy and more free time. Wrangham argues that this changed our bodies. Our teeth, jaws and stomachs became smaller, while our brains grew. Scientists have found ash and burned bone in Wonderwerk Cave in South Africa, showing that humans were using fire about one million years ago.",
      },
      { type: "h", text: "The first social space" },
      {
        type: "p",
        text: "Fire also changed how people lived together. It gave light after dark, heat and safety from animals. Food was no longer eaten alone, where it was found. It was carried back, cooked and shared. Sitting around a fire may have helped conversation, stories and friendship develop.",
      },
      {
        type: "p",
        text: "Not every scientist agrees with every part of Wrangham's theory. But the basic idea is hard to ignore. Cooking is not a small skill added to human life. It may be one of the things that made human life possible. A shared meal is still one of the oldest ways we build trust.",
      },
    ],
    words: [
      { word: "organ", meaning: "a part of the body with a special job, like the heart" },
      { word: "ancestor", meaning: "a person in your family who lived long before you" },
      { word: "digestion", meaning: "how your body breaks down food" },
      { word: "raw", meaning: "not cooked" },
      { word: "jaw", meaning: "the bones of the mouth that hold your teeth" },
      { word: "ignore", meaning: "pay no attention to something" },
    ],
    grammar: {
      point: "the past continuous (was / were + -ing)",
      explanation: "We use the past continuous for an activity that was in progress at a time in the past.",
      examples: [
        "Humans were using fire about one million years ago.",
        "People were sitting around the fire when the stories began.",
        "We were cooking dinner when our friends arrived.",
      ],
    },
    questions: [
      {
        question: "Why is the brain called a very expensive organ?",
        options: ["It is hard to repair", "It makes up about 20 percent of our weight", "It uses about 20 percent of our energy"],
        answer: 2,
      },
      {
        question: "What does Wrangham mean when he says cooking does part of digestion?",
        options: [
          "Heat adds extra energy that raw food never had",
          "Warm food makes the stomach work harder and faster",
          "Heat breaks food down before we eat it",
        ],
        answer: 2,
      },
      {
        question: "What was found in Wonderwerk Cave?",
        options: [
          "Stone cooking pots from about ten thousand years ago",
          "Drawings of people cooking and sharing a meal",
          "Ash and burned bone from about a million years ago",
        ],
        answer: 2,
      },
    ],
    think: "Which meal in your life brings people together? What do people talk about during it?",
    apply: "Cook one simple dish this week and share it with someone. Notice how the conversation changes when you eat together instead of alone.",
    sources: [
      {
        title: "Catching Fire: How Cooking Made Us Human (Richard Wrangham)",
        href: "https://en.wikipedia.org/wiki/Catching_Fire:_How_Cooking_Made_Us_Human",
      },
      { title: "Berna et al. (2012), evidence of fire in Wonderwerk Cave (PNAS)", href: "https://doi.org/10.1073/pnas.1117620109" },
      { title: "Control of fire by early humans", href: "https://en.wikipedia.org/wiki/Control_of_fire_by_early_humans" },
    ],
  },
  {
    id: "read-000005",
    title: "The ship of Theseus: what makes you “you”?",
    topic: "Philosophy",
    summary: "Replace every plank of a ship and is it the same ship? Philosophers have turned this old puzzle into a question about you.",
    blocks: [
      {
        type: "p",
        text: "The Greek writer Plutarch told the story of the ship of the hero Theseus. The people of Athens kept it for centuries. Whenever a plank of wood became old, they replaced it. In the end, no original plank was left. Was it still the same ship?",
      },
      { type: "h", text: "From ships to people" },
      {
        type: "p",
        text: "The puzzle becomes personal very quickly. Many cells in your body are replaced over the years. Your opinions, friends and tastes change. So what makes the child in your old photos and the adult reading this the same person?",
      },
      {
        type: "p",
        text: "In 1694, the English philosopher John Locke gave a famous answer: memory. You are the same person as that child because you can remember being them. Your identity reaches as far back as your memories go.",
      },
      {
        type: "p",
        text: "But there is a problem. The Scottish philosopher Thomas Reid imagined an old general who remembers being a young officer, while the young officer remembered being a boy. The general no longer remembers being the boy. By Locke's rule, the general is the officer and the officer is the boy, but the general is not the boy. That doesn't make sense.",
      },
      { type: "h", text: "Continuity, not sameness" },
      {
        type: "p",
        text: "In the 1980s, the British philosopher Derek Parfit suggested a different way to think. Maybe what matters is not being exactly the same, but being connected: memories, habits and plans overlapping like threads in a rope. No single thread runs the whole length, but the rope is still one rope.",
      },
      {
        type: "p",
        text: "This view has a hopeful side. If you are a rope, not a stone, you are always being made. The person you will be in ten years is being built by what you repeat today.",
      },
    ],
    words: [
      { word: "plank", meaning: "a long, flat piece of wood" },
      { word: "original", meaning: "the first one, not a copy or a new part" },
      { word: "identity", meaning: "who or what someone or something is" },
      { word: "officer", meaning: "a person with a high position in the army" },
      { word: "overlap", meaning: "cover part of the same space or time" },
      { word: "thread", meaning: "a long, thin piece of cotton or other material" },
    ],
    grammar: {
      point: "while for two things at the same time or for contrast",
      explanation: "We use while to join two actions happening at the same time or to show a contrast.",
      examples: [
        "The general remembers being an officer, while the officer remembered being a boy.",
        "Your body changes, while your memories connect your life.",
        "I read while my friend cooked.",
      ],
    },
    questions: [
      {
        question: "What did John Locke say makes you the same person over time?",
        options: ["Your memory", "Your body", "Your name and your family"],
        answer: 0,
      },
      {
        question: "What problem did Thomas Reid find in Locke's idea?",
        options: ["The general both is and is not the boy", "Nobody remembers being a child", "Most of our memories are false after many years"],
        answer: 0,
      },
      {
        question: "How does Parfit's rope picture describe a person?",
        options: [
          "As many overlapping threads joined together",
          "As one strong thread that runs from birth to death",
          "As a stone that stays the same while the world changes",
        ],
        answer: 0,
      },
    ],
    think: "How are you different from the person you were five years ago? Which “threads” connect you to that person?",
    apply: "Write one sentence to the person you will be in five years. What habit, starting today, would you like that person to thank you for?",
    sources: [
      { title: "Stanford Encyclopedia of Philosophy: Personal Identity", href: "https://plato.stanford.edu/entries/identity-personal/" },
      { title: "Ship of Theseus (overview)", href: "https://en.wikipedia.org/wiki/Ship_of_Theseus" },
      { title: "Derek Parfit, Reasons and Persons (overview)", href: "https://en.wikipedia.org/wiki/Reasons_and_Persons" },
    ],
  },
  {
    id: "read-000006",
    title: "Prediction and understanding: is guessing the same as knowing?",
    topic: "AI",
    summary:
      "Ancient astronomers predicted eclipses without knowing why they happened. Today's AI predicts words. What is missing between predicting and understanding?",
    blocks: [
      {
        type: "p",
        text: "More than 2,000 years ago, astronomers in Babylon wrote what they saw in the sky on clay tablets, night after night, for centuries. From these records they found cycles and could predict eclipses of the moon. But they had no idea that the moon goes around the Earth. They could predict without understanding.",
      },
      { type: "h", text: "Machines that predict" },
      {
        type: "p",
        text: "Modern chatbots are prediction machines too. They are trained on huge amounts of text to predict the next word. They do it so well that they can explain grammar, write stories and solve problems. So do they understand?",
      },
      {
        type: "p",
        text: "In 2021, the linguist Emily Bender and her co-authors argued that language models are like “stochastic parrots”: they put words together based on probability, without any connection to meaning or the real world. Others disagree. They say that to predict text really well about a world full of causes and effects, a system must build some kind of model of that world inside it.",
      },
      { type: "h", text: "The test of “why”" },
      {
        type: "p",
        text: "One way to see the difference is to ask what happens when things change. The Babylonians could predict the usual eclipses, but they couldn't explain what would happen if the moon's path changed. Understanding means knowing why, which lets you handle new situations, not just repeat old patterns.",
      },
      {
        type: "p",
        text: "Interestingly, some brain scientists believe our own brains are prediction machines too, always guessing what we will see and hear next. Maybe understanding is not the opposite of prediction, but prediction that goes deep enough to include causes. That is a good standard for people as well as machines.",
      },
    ],
    words: [
      { word: "astronomer", meaning: "a scientist who studies the stars and planets" },
      { word: "eclipse", meaning: "when the moon or sun is covered and goes dark for a short time" },
      { word: "cycle", meaning: "events that happen again and again in the same order" },
      { word: "probability", meaning: "how likely something is to happen" },
      { word: "cause and effect", meaning: "one thing making another thing happen" },
      { word: "standard", meaning: "a level of quality used to judge something" },
    ],
    grammar: {
      point: "without + -ing",
      explanation: "We use without + verb-ing to say that something did not happen at the same time as another action.",
      examples: [
        "They could predict without understanding.",
        "Can a machine talk well without knowing what words mean?",
        "I solved the problem without asking for help.",
      ],
    },
    questions: [
      {
        question: "What could the Babylonian astronomers do?",
        options: ["Explain how the moon goes around the Earth", "Predict eclipses from their records", "Show that the Earth goes around the sun"],
        answer: 1,
      },
      {
        question: "What does “stochastic parrots” mean in the article?",
        options: [
          "They copy the voice of the person who is speaking",
          "They join words by probability, without meaning",
          "They understand words better than people do",
        ],
        answer: 1,
      },
      {
        question: "According to the article, what does understanding let you do?",
        options: [
          "Repeat the usual pattern faster than before",
          "Handle new situations because you know why",
          "Remember a larger number of facts for longer",
        ],
        answer: 1,
      },
    ],
    think: "Is there something you can predict but not explain? For example, how a friend will react, or how a machine works.",
    apply:
      "Pick one thing you “know”, like why it rains. Try to explain why, not just what happens, in three sentences. Where you get stuck is where prediction ends and understanding should begin.",
    sources: [
      { title: "Bender et al. (2021), On the Dangers of Stochastic Parrots", href: "https://doi.org/10.1145/3442188.3445922" },
      { title: "Babylonian astronomy (overview)", href: "https://en.wikipedia.org/wiki/Babylonian_astronomy" },
      { title: "Predictive coding: the brain as a prediction machine", href: "https://en.wikipedia.org/wiki/Predictive_coding" },
    ],
  },
  {
    id: "read-000007",
    title: "Abstraction: why you can use what you don't understand",
    topic: "IT",
    summary: "You send a photo across the world without knowing how. That is not ignorance. It is the most important idea in computing.",
    blocks: [
      {
        type: "p",
        text: "When you send a photo to a friend, a lot happens. The photo is cut into small packets. Each packet gets an address. Routers pass them through cables under streets and oceans. At the other end, they are put back in order. You don't think about any of this. You just press “send”.",
      },
      { type: "h", text: "Layers that hide details" },
      {
        type: "p",
        text: "This is possible because of abstraction: hiding complicated details behind a simple surface. The internet is built in layers. The app doesn't need to know about cables. The cables don't need to know what a photo is. Each layer does one job and offers a simple promise to the layer above it.",
      },
      {
        type: "p",
        text: "The philosopher Alfred North Whitehead wrote in 1911 that civilisation advances by increasing the number of important things we can do without thinking about them. A driver doesn't need to understand engines. A programmer doesn't need to understand electricity. Abstraction lets each of us build on the work of millions of others.",
      },
      { type: "h", text: "When the surface breaks" },
      {
        type: "p",
        text: "But there is a catch. In 2002, the programmer Joel Spolsky described “the law of leaky abstractions”: every useful abstraction sometimes leaks. Wi-Fi is supposed to just work, but sometimes your video call freezes and you need to understand something about networks to fix it. The hidden layer shows itself exactly when things go wrong.",
      },
      {
        type: "p",
        text: "So the best engineers live in two worlds. They use abstractions to work fast, but they also understand at least one layer below the one they work in. That deeper layer is what they reach for when the simple surface breaks.",
      },
    ],
    words: [
      { word: "packet", meaning: "here: a small piece of data sent over a network" },
      { word: "router", meaning: "a device that sends data on to the next step of its journey" },
      { word: "complicated", meaning: "difficult to understand, with many parts" },
      { word: "layer", meaning: "one level of something, on top of or below another" },
      { word: "civilisation", meaning: "a society with its own culture, laws and technology" },
      { word: "leak", meaning: "let something out through a hole by mistake" },
    ],
    grammar: {
      point: "be supposed to (expected, but maybe not true)",
      explanation: "We use be supposed to + verb for what is expected or planned, often when reality is different.",
      examples: ["Wi-Fi is supposed to just work.", "The train was supposed to arrive at six.", "You're supposed to update the app every month."],
    },
    questions: [
      {
        question: "What is abstraction?",
        options: [
          "Removing every detail that users don't like",
          "Hiding complicated details behind a simple surface",
          "Explaining every layer of a system to its users",
        ],
        answer: 1,
      },
      {
        question: "What did Whitehead say about civilisation?",
        options: [
          "It advances when we do more without thinking",
          "It advances when everyone understands how machines work",
          "It slows down when people stop thinking about details",
        ],
        answer: 0,
      },
      {
        question: "What is the law of leaky abstractions?",
        options: [
          "Good abstractions never need to be repaired or changed",
          "Every layer of a network slowly loses some data",
          "Useful abstractions sometimes show their hidden details",
        ],
        answer: 2,
      },
    ],
    think: "What tool do you use every day without understanding it? When has it “leaked” and made you learn more about it?",
    apply:
      "Choose one tool you use daily, like Wi-Fi or a bank card. Spend ten minutes learning what happens one layer below the surface. Next time it fails, you'll know where to look.",
    sources: [
      {
        title: "Joel Spolsky (2002), The Law of Leaky Abstractions",
        href: "https://www.joelonsoftware.com/2002/11/11/the-law-of-leaky-abstractions/",
      },
      { title: "A. N. Whitehead, An Introduction to Mathematics (Project Gutenberg)", href: "https://www.gutenberg.org/ebooks/41568" },
      { title: "The OSI model: the layers of a network", href: "https://en.wikipedia.org/wiki/OSI_model" },
    ],
  },
  {
    id: "read-000008",
    title: "Expectation: why music moves us",
    topic: "Music",
    summary: "Music plays with one of the brain's deepest habits: guessing what comes next.",
    blocks: [
      {
        type: "p",
        text: "Music is only air moving in patterns. Yet it can make a whole room cry or dance. Where does this power come from? One of the strongest answers is surprisingly simple: expectation.",
      },
      { type: "h", text: "A brain that guesses" },
      {
        type: "p",
        text: "Your brain is always predicting. As you listen, it guesses the next note, the next beat, the moment the chorus returns. You learned these expectations without trying, from every song you have ever heard. In 1956, the music theorist Leonard Meyer argued that emotion in music comes from these expectations being delayed, broken or finally satisfied.",
      },
      {
        type: "p",
        text: "The music scientist David Huron developed this idea in his book Sweet Anticipation. When a prediction is right, we feel a small reward. When the music surprises us in a way that still makes sense, the feeling can be even stronger. A good composer is someone who knows exactly how long to make you wait.",
      },
      { type: "h", text: "What the brain scans show" },
      {
        type: "p",
        text: "In 2011, researchers at McGill University in Canada scanned people listening to their favourite music. The brain released dopamine, a chemical linked to pleasure and reward, at the emotional peak. But it also released dopamine before the peak, while people were waiting for it. The waiting itself is part of the pleasure.",
      },
      {
        type: "p",
        text: "This explains why the same song can feel different over time. At first, you can't predict it. Later, you know it so well that you enjoy the anticipation. Much later, it may become too predictable and lose its power. Music, like a good story, lives between the expected and the surprising.",
      },
    ],
    words: [
      { word: "expectation", meaning: "a belief about what will happen" },
      { word: "chorus", meaning: "the part of a song that is repeated" },
      { word: "delay", meaning: "make something happen later" },
      { word: "anticipation", meaning: "the feeling of waiting for something" },
      { word: "composer", meaning: "a person who writes music" },
      { word: "peak", meaning: "the highest point" },
    ],
    grammar: {
      point: "being + past participle (passive -ing form)",
      explanation: "After prepositions and some verbs we use being + past participle when something happens to someone or something.",
      examples: [
        "Emotion comes from expectations being delayed or broken.",
        "I hate being interrupted when I listen to music.",
        "We enjoy being surprised by new songs.",
      ],
    },
    questions: [
      {
        question: "Where do our musical expectations come from?",
        options: ["From all the songs we have heard", "From music lessons", "From the way our parents spoke to us"],
        answer: 0,
      },
      {
        question: "What did the 2011 McGill study find?",
        options: [
          "The brain releases dopamine before the peak too",
          "The brain releases dopamine only after the song ends",
          "The brain releases more dopamine for sad songs",
        ],
        answer: 0,
      },
      {
        question: "Why can a song lose its power over time?",
        options: ["It becomes too predictable", "The singer changes", "Our brains stop making any predictions"],
        answer: 0,
      },
    ],
    think: "Which song gives you chills? Listen again and notice the moment just before it happens. What is the music doing?",
    apply:
      "Play a song you love and pause it just before your favourite part. Notice the feeling of waiting. That small tension is the anticipation the article describes.",
    sources: [
      { title: "Salimpoor et al. (2011), dopamine release during anticipation and peak emotion in music", href: "https://doi.org/10.1038/nn.2726" },
      { title: "David Huron, author of Sweet Anticipation", href: "https://en.wikipedia.org/wiki/David_Huron" },
      { title: "Leonard B. Meyer, author of Emotion and Meaning in Music", href: "https://en.wikipedia.org/wiki/Leonard_B._Meyer" },
    ],
  },
  {
    id: "read-000009",
    title: "Stoicism: the line between what is up to you and what isn't",
    topic: "Philosophy",
    summary: "A former slave said something 2,000 years ago that still helps people stay calm. Modern psychology took it seriously.",
    blocks: [
      {
        type: "p",
        text: "Epictetus was born a slave in the Roman Empire around the year 50. Later he became free and one of the most respected teachers of his time. His student Arrian wrote down his lessons in a short book, the Enchiridion. It begins with one idea: some things are up to us and some are not.",
      },
      { type: "h", text: "Two lists" },
      {
        type: "p",
        text: "What is up to us? Our judgements, our choices, our efforts. What is not? Our body's health, our reputation, other people's actions, the weather, the past. The Stoics said we suffer most when we treat the second list as if it were the first: when we demand that the world obey our wishes.",
      },
      {
        type: "p",
        text: "Epictetus put it sharply: people are not disturbed by things, but by the views they take of things. A late train is just a late train. The anger comes from our judgement that it should not be late.",
      },
      { type: "h", text: "From philosophy to therapy" },
      {
        type: "p",
        text: "In the twentieth century, the psychologists Albert Ellis and Aaron Beck built new forms of therapy on this idea. Their methods, which became cognitive behavioural therapy, teach people to notice their automatic thoughts and question them. Ellis openly said he had learned from Epictetus. Today these methods are among the most tested treatments for anxiety and depression.",
      },
      {
        type: "p",
        text: "Stoicism is often misunderstood as hiding your feelings. It is not. It is about putting your energy where it can work. Even the Roman emperor Marcus Aurelius, the most powerful man of his time, wrote notes to remind himself of this line again and again. If it was useful for an emperor, it may be useful for us.",
      },
    ],
    words: [
      { word: "respected", meaning: "admired by many people" },
      { word: "judgement", meaning: "an opinion you form about something" },
      { word: "reputation", meaning: "what people think about someone" },
      { word: "obey", meaning: "do what you are told to do" },
      { word: "disturbed", meaning: "worried or upset" },
      { word: "therapy", meaning: "treatment that helps a person's mind or body" },
    ],
    grammar: {
      point: "as if + past form for unreal comparisons",
      explanation: "We use as if + past simple (often were) to compare with something that is not true.",
      examples: [
        "We treat the second list as if it were the first.",
        "You talk as if you knew everything.",
        "They acted as if nothing had happened.",
      ],
    },
    questions: [
      {
        question: "Which of these is up to us, according to Epictetus?",
        options: ["The weather", "Our judgements", "What other people decide to do"],
        answer: 1,
      },
      {
        question: "What disturbs people, in Epictetus's view?",
        options: ["Bad luck", "The views they take of things", "The way other people treat them"],
        answer: 1,
      },
      {
        question: "Which modern therapy grew partly from Stoic ideas?",
        options: ["Music and movement therapy", "Cognitive behavioural therapy", "Sleep and relaxation therapy"],
        answer: 1,
      },
    ],
    think: "Think of something that annoyed you this week. Which part was up to you and which part was your judgement about it?",
    apply:
      "Tonight, write two short lists about one problem you have: “Up to me” and “Not up to me”. Choose one action from the first list and do it tomorrow. Let the second list go.",
    sources: [
      { title: "Epictetus, The Enchiridion (Project Gutenberg)", href: "https://www.gutenberg.org/ebooks/45109" },
      { title: "Stanford Encyclopedia of Philosophy: Stoicism", href: "https://plato.stanford.edu/entries/stoicism/" },
      { title: "Marcus Aurelius, Meditations (Project Gutenberg)", href: "https://www.gutenberg.org/ebooks/2680" },
    ],
  },
  {
    id: "read-000010",
    title: "Sequence, choice and repetition: the grammar of every program",
    topic: "Programming",
    summary: "In 1966, two Italian scientists proved that every program can be built from just three simple patterns.",
    blocks: [
      {
        type: "p",
        text: "A video game, a bank and a weather app look completely different. But in 1966, two Italian computer scientists, Corrado Böhm and Giuseppe Jacopini, proved something surprising. Any program a computer can run can be written using only three patterns.",
      },
      { type: "h", text: "The three patterns" },
      {
        type: "p",
        text: "The first is sequence: do this, then this, then this. The second is choice: if something is true, do one thing, otherwise do another. If the password is correct, open the account. If not, show an error. The third is repetition, or a loop: do this again and again until something changes. Send a message to every customer on the list.",
      },
      {
        type: "p",
        text: "These three patterns usually work with variables: named boxes that hold values, like a score or a name. Choices check the values, loops change them and the sequence keeps everything in order.",
      },
      { type: "h", text: "Why fewer tools are better" },
      {
        type: "p",
        text: "At the time, many programmers used a command called “go to”, which let the program jump anywhere. It was powerful but created code that nobody could follow. In 1968, Edsger Dijkstra wrote a famous letter called “Go To Statement Considered Harmful”. Using only the three clear patterns, he argued, makes programs easier to read and to check.",
      },
      {
        type: "p",
        text: "The lesson is deeper than programming. Like grammar in a language, a small set of rules can produce endless variety. You don't need a thousand tools. You need a few simple ones that you understand completely and can combine well. That is true of writing, cooking and planning a day as much as code.",
      },
    ],
    words: [
      { word: "prove", meaning: "show that something is true" },
      { word: "sequence", meaning: "a series of things in a particular order" },
      { word: "otherwise", meaning: "if not" },
      { word: "variable", meaning: "in code, a named box that holds a value" },
      { word: "harmful", meaning: "causing damage" },
      { word: "variety", meaning: "many different kinds" },
    ],
    grammar: {
      point: "until for the end point of an action",
      explanation: "We use until to say when an action stops.",
      examples: ["Do this again and again until something changes.", "The loop repeats until the list is empty.", "Wait here until I come back."],
    },
    questions: [
      {
        question: "What did Böhm and Jacopini prove in 1966?",
        options: ["Large programs always need the “go to” command", "Computers can think", "Any program can be written with three patterns"],
        answer: 2,
      },
      {
        question: "Why did Dijkstra criticise “go to”?",
        options: [
          "It made programs run more slowly than before",
          "It worked on only one kind of computer",
          "It created code that was very hard to follow",
        ],
        answer: 2,
      },
      {
        question: "What is the deeper lesson of the article?",
        options: [
          "The best tools are the ones with the most features",
          "Strict rules stop people from making anything new",
          "A few simple rules can produce endless variety",
        ],
        answer: 2,
      },
    ],
    think: "Describe your morning routine using only sequence, choice (if …) and repetition (until …). Is anything missing?",
    apply:
      "Write the steps for making tea or coffee using the three patterns. Use at least one “if” and one “until”. You have just written a program.",
    sources: [
      {
        title: "Böhm & Jacopini (1966), Flow diagrams, Turing machines and languages with only two formation rules",
        href: "https://doi.org/10.1145/355592.365646",
      },
      { title: "Dijkstra (1968), Go To Statement Considered Harmful", href: "https://doi.org/10.1145/362929.362947" },
      { title: "The structured program theorem (overview)", href: "https://en.wikipedia.org/wiki/Structured_program_theorem" },
    ],
  },
];
