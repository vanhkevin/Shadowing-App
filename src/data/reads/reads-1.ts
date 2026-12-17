import type { DailyRead } from "./types";

// Days 1–10.
export const READS_1: DailyRead[] = [
  {
    id: "read-000001",
    title: "Why do we ask “why”? Socrates and the art of questions",
    topic: "Philosophy",
    summary: "A man who never wrote a book changed how the world thinks, just by asking questions.",
    blocks: [
      {
        type: "p",
        text: "Small children ask “why” all the time. Why is the sky blue? Why do I have to sleep? Why can't the dog talk? Then we grow up and most of us stop. We are busy and asking “why” too often can make people tired of us. But about 2,400 years ago, in the Greek city of Athens, one man never stopped. His name was Socrates.",
      },
      { type: "h", text: "A man with questions, not answers" },
      {
        type: "p",
        text: "Socrates didn't write any books. Everything we know about him comes from his students, especially Plato. He spent his days in the market, talking to anyone who wanted to talk. He would ask a simple question, like “What is courage?” Someone would give a confident answer: “Courage is never running away from a fight.” Then Socrates would ask more questions. “Is it brave to stay in a fight you cannot win? What if running away saves your friends?” Slowly, the confident answer fell apart.",
      },
      {
        type: "p",
        text: "This way of thinking is now called the Socratic method. You don't tell people the answer. You ask questions that help them find the weak points in their own ideas. Good teachers still use it today and so do good doctors, lawyers and programmers.",
      },
      { type: "h", text: "Knowing that you don't know" },
      {
        type: "p",
        text: "Socrates is famous for saying that he was wise only because he knew how little he knew. Other people, he noticed, were sure about things they had never really examined. He thought this was dangerous. If you believe you already know the answer, you stop looking. If you know that you don't know, you keep learning.",
      },
      {
        type: "p",
        text: "Not everyone liked this. Powerful people in Athens felt embarrassed when Socrates showed in public that their ideas didn't make sense. In 399 BC, he was taken to court. People said he was a bad influence on young people and that he didn't respect the gods. He was found guilty and sentenced to death. His friends offered to help him escape, but he refused. He drank poison and died calmly, still talking about ideas.",
      },
      { type: "h", text: "Why it still matters" },
      {
        type: "p",
        text: "At his trial, Socrates said something that people still quote: “The unexamined life is not worth living.” He meant that we should look carefully at what we believe and why we believe it. Where did this idea come from? Is it really true? What would change my mind?",
      },
      {
        type: "p",
        text: "Today we have more information than ever, but that doesn't make us better at thinking. A headline, a video or a chatbot can give us a quick answer. Socrates would tell us to ask one more question before we accept it. Asking “why” is not childish. It is the beginning of thinking for yourself.",
      },
    ],
    words: [
      { word: "confident", meaning: "sure that you are right" },
      { word: "courage", meaning: "being brave when something is difficult or dangerous" },
      { word: "fall apart", meaning: "stop working; break into pieces" },
      { word: "examine", meaning: "look at something very carefully" },
      { word: "embarrassed", meaning: "feeling silly or ashamed in front of others" },
      { word: "influence", meaning: "the power to change how someone thinks or acts" },
      { word: "guilty", meaning: "having done something wrong, according to a court" },
      { word: "refuse", meaning: "say no to doing something" },
    ],
    grammar: {
      point: "would for things that happened often in the past",
      explanation: "We can use would + verb to describe something a person did again and again in the past, like a habit.",
      examples: [
        "He would ask a simple question, like “What is courage?”",
        "Then Socrates would ask more questions.",
        "When I was a child, my grandfather would tell me stories every night.",
      ],
    },
    questions: [
      {
        question: "How do we know about Socrates' ideas?",
        options: ["From the books he wrote", "From his students, especially Plato", "From his letters to the court"],
        answer: 1,
      },
      {
        question: "What is the Socratic method?",
        options: [
          "Asking questions that show the weak points in an idea",
          "Giving people the right answer quickly",
          "Reading old books in the market",
        ],
        answer: 0,
      },
      {
        question: "Why did Socrates think it was dangerous to be sure about everything?",
        options: [
          "Because powerful people don't like it",
          "Because it makes you tired",
          "Because if you think you know the answer, you stop looking",
        ],
        answer: 2,
      },
    ],
    think: "What is one thing you believe strongly? Ask yourself three “why” questions about it. What did you find?",
  },
  {
    id: "read-000002",
    title: "What is AI, really? Machines that learn from examples",
    topic: "AI",
    summary: "AI sounds like magic, but the main idea is simple: instead of following rules, the computer learns from examples.",
    blocks: [
      {
        type: "p",
        text: "AI is everywhere now. It suggests videos, translates messages, recognises your face and writes emails. But what is it, really? Is it a robot brain? Is it alive? The truth is less dramatic and more interesting.",
      },
      { type: "h", text: "The old way: writing rules" },
      {
        type: "p",
        text: "For a long time, computers only did exactly what programmers told them. If you wanted a computer to find spam emails, you wrote rules. “If the email contains the words free money, it is spam.” This works for a while. But spammers quickly change their words and you can never write enough rules. Some tasks are even harder. Try writing rules to describe a cat in a photo. Pointy ears? Many animals have them. Four legs? So do tables.",
      },
      { type: "h", text: "The new way: learning from examples" },
      {
        type: "p",
        text: "AI, or more exactly machine learning, turns the problem around. Instead of giving the computer rules, we give it examples. Thousands of photos labelled “cat” and thousands labelled “not cat”. The computer looks for patterns by itself. At first its guesses are random. Each time it is wrong, it changes its inner settings a tiny bit. After millions of small changes, it becomes very good at the task, even with photos it has never seen.",
      },
      {
        type: "p",
        text: "This is called training and the examples are called training data. The result is a model: a very large set of numbers that turns an input, like a photo, into an output, like the word “cat”. Nobody writes those numbers by hand. They come from the data.",
      },
      { type: "h", text: "Clever, but not like us" },
      {
        type: "p",
        text: "Because AI learns from data, it is only as good as its data. If a face-recognition system is trained mostly on photos of one group of people, it will make more mistakes with other groups. If the data contains unfair ideas, the model can learn them too. The computer doesn't know what is fair. It only knows what is common in the examples.",
      },
      {
        type: "p",
        text: "AI is also very narrow. A system that plays chess better than any human cannot make a cup of tea. It cannot even play a slightly different game without new training. A five-year-old child learns what a cat is from a few examples and a lot of curiosity. A machine needs thousands of photos and a lot of electricity.",
      },
      { type: "h", text: "So, should we be impressed or worried?" },
      {
        type: "p",
        text: "Probably a little of both. Learning from examples lets computers do things that rules never could: understand speech, find illnesses in X-rays and translate between hundreds of languages. But a model has no goals, no common sense and no idea when it is wrong. Understanding this simple idea helps us use AI well. It is a powerful tool for finding patterns. It is not a mind.",
      },
    ],
    words: [
      { word: "recognise", meaning: "know who or what something is when you see it" },
      { word: "rule", meaning: "an instruction that says what must happen" },
      { word: "pattern", meaning: "something that happens again and again in a regular way" },
      { word: "random", meaning: "happening by chance, without a plan" },
      { word: "label", meaning: "a word that says what something is" },
      { word: "training data", meaning: "the examples an AI learns from" },
      { word: "narrow", meaning: "only able to do one small thing" },
      { word: "common sense", meaning: "basic, practical understanding of everyday life" },
    ],
    grammar: {
      point: "only as … as",
      explanation: "We use only as + adjective + as to say that something cannot be better than something else.",
      examples: [
        "AI is only as good as its data.",
        "A team is only as strong as its weakest player.",
        "Your answer is only as clear as your question.",
      ],
    },
    questions: [
      {
        question: "What is the main difference between the old way and machine learning?",
        options: [
          "Machine learning uses bigger computers",
          "Machine learning learns from examples instead of rules",
          "The old way used photos of cats",
        ],
        answer: 1,
      },
      {
        question: "Why can a face-recognition system be unfair?",
        options: [
          "Because computers don't like some people",
          "Because it was trained mostly on one group of people",
          "Because faces change every year",
        ],
        answer: 1,
      },
      {
        question: "What does the article mean when it says AI is narrow?",
        options: ["It can only do the task it was trained for", "It only works on small screens", "It is cheaper than a human"],
        answer: 0,
      },
    ],
    think: "Think of an AI tool you use. What examples do you think it learned from and what mistakes could that cause?",
  },
  {
    id: "read-000003",
    title: "What is an algorithm? A recipe for computers",
    topic: "Programming",
    summary: "Algorithms decide what we watch, buy and read. The idea behind them is older than computers and as simple as a recipe.",
    blocks: [
      {
        type: "p",
        text: "People often say “the algorithm” decided something: which videos you see, which song plays next, which news reaches you. It sounds mysterious, almost like a person hiding inside the phone. But an algorithm is something you use every day without a computer.",
      },
      { type: "h", text: "Steps that always work" },
      {
        type: "p",
        text: "An algorithm is a list of clear steps that solves a problem. A recipe is a good example. Boil water. Add the noodles. Wait three minutes. Add the sauce. If you follow the steps in the right order, you get the same result every time. A good algorithm has three things: each step is clear, the order is fixed and it finishes at some point. A recipe that says “cook until it feels right” is not a very good algorithm, because a computer has no feelings to check.",
      },
      {
        type: "p",
        text: "The word is older than you might think. It comes from the name of al-Khwarizmi, a Persian mathematician who worked in Baghdad more than 1,100 years ago. His books explained step-by-step methods for doing calculations and later writers in Europe turned his name into “algorithm”.",
      },
      { type: "h", text: "Clever ways to save time" },
      {
        type: "p",
        text: "Often there are many algorithms for the same problem and some are much faster than others. Imagine you are looking for a word in a paper dictionary with 1,000 pages. One method is to start at page one and check every page. That could take 1,000 steps. A better method is to open the dictionary in the middle. Is your word before or after this page? Now you can ignore half of the book. Open the middle of the half that is left and repeat. After only about ten steps, you find the right page.",
      },
      {
        type: "p",
        text: "Programmers call this binary search and it shows why algorithms matter. The computer is not smarter in the second method. The steps are smarter. With a billion items, the slow method needs up to a billion steps, but binary search needs only about thirty.",
      },
      { type: "h", text: "When algorithms choose for us" },
      {
        type: "p",
        text: "The algorithms on social media are much bigger, but the idea is the same: steps that turn input into output. The input is what you watched, liked and skipped. The output is the next video. The steps are designed by people and those people have goals, like keeping you on the app as long as possible.",
      },
      {
        type: "p",
        text: "So when someone says “the algorithm decided”, remember that a person decided what the algorithm should try to do. Algorithms are not good or bad by themselves. They follow their steps perfectly. The important question is always: who wrote the steps and what were they trying to achieve?",
      },
    ],
    words: [
      { word: "mysterious", meaning: "strange and difficult to understand" },
      { word: "step", meaning: "one action in a series of actions" },
      { word: "fixed", meaning: "not changing" },
      { word: "method", meaning: "a way of doing something" },
      { word: "calculation", meaning: "working out a number using maths" },
      { word: "ignore", meaning: "not pay attention to something" },
      { word: "input / output", meaning: "what goes into a system / what comes out of it" },
      { word: "achieve", meaning: "succeed in doing something you planned" },
    ],
    grammar: {
      point: "the first conditional (if + present, … will / present)",
      explanation: "We use if + present simple for something that is possible and the present simple or will for the result.",
      examples: [
        "If you follow the steps in the right order, you get the same result every time.",
        "If the list is sorted, binary search will find the word quickly.",
        "If you skip a video, the app shows you something different.",
      ],
    },
    questions: [
      {
        question: "Which of these is the best example of an algorithm?",
        options: ["A feeling that a meal is ready", "A recipe with clear steps in a fixed order", "A person hiding inside a phone"],
        answer: 1,
      },
      {
        question: "Why is binary search faster than checking every page?",
        options: ["It uses a faster computer", "It ignores half of what is left at each step", "It only works with short words"],
        answer: 1,
      },
      {
        question: "What is the writer's main point about social media algorithms?",
        options: ["They are dangerous and should be stopped", "They decide everything by themselves", "People choose what they try to do"],
        answer: 2,
      },
    ],
    think: "Write the algorithm for something you do every morning, step by step. Is every step clear enough for a robot?",
  },
  {
    id: "read-000004",
    title: "Why cooking made us human",
    topic: "Cooking",
    summary: "Some scientists believe that learning to cook did more than make food taste better. It may have helped build our big brains.",
    blocks: [
      {
        type: "p",
        text: "Every human culture cooks. No other animal does. We roast, boil, fry and bake and we think of it as normal. But some scientists believe cooking is one of the most important things that ever happened to our species. One of them, the British scientist Richard Wrangham, even says that cooking made us human.",
      },
      { type: "h", text: "The problem of raw food" },
      {
        type: "p",
        text: "Chimpanzees, our closest animal relatives, eat mostly raw plants and fruit. Raw food is hard work. It is tough, so it takes a long time to chew. Wrangham found that chimpanzees spend around six hours a day just chewing. Their bodies also need a lot of energy to digest raw food, which means breaking it down inside the stomach.",
      },
      {
        type: "p",
        text: "Cooking changes this. Heat makes food softer, so it is quicker to eat. It also breaks food down before it enters our body, so we get more energy from the same amount. A cooked potato gives you much more energy than a raw one and your stomach does less work to get it.",
      },
      { type: "h", text: "Energy for a big brain" },
      {
        type: "p",
        text: "Why does that matter? Because our brain is very expensive. It is only about two percent of our body weight, but it uses about twenty percent of our energy. Our ancestors' brains grew much bigger over hundreds of thousands of years. Wrangham's idea is that cooked food gave them the extra energy to feed a bigger brain. At the same time, their stomachs and teeth became smaller, because they no longer needed to work so hard.",
      },
      {
        type: "p",
        text: "Not every scientist agrees. It is difficult to know exactly when people started using fire for cooking, because old fires leave few clear signs. Some experts think meat and stone tools were more important. But most agree that cooking was a big step.",
      },
      { type: "h", text: "The first dinner parties" },
      {
        type: "p",
        text: "Cooking may have changed our social life too. A fire is a place where people come together. Food has to be collected, prepared and shared. Someone has to wait, someone has to trust that others will save them a piece. Sitting around a fire at night, people had time to talk and tell stories. Some researchers think this helped language and friendship grow.",
      },
      {
        type: "p",
        text: "So the next time you cook a simple meal, remember that you are doing something very old and very human. The rice in your pot is part of a story that started around a fire, a very long time ago.",
      },
    ],
    words: [
      { word: "species", meaning: "a group of animals or plants of the same kind" },
      { word: "raw", meaning: "not cooked" },
      { word: "chew", meaning: "break food with your teeth before you swallow it" },
      { word: "digest", meaning: "break down food in your stomach so your body can use it" },
      { word: "ancestor", meaning: "a family member who lived a very long time ago" },
      { word: "expensive", meaning: "here: needing a lot (of energy)" },
      { word: "trust", meaning: "believe that someone is honest and will do the right thing" },
      { word: "researcher", meaning: "a person who studies something to find new facts" },
    ],
    grammar: {
      point: "so and because for reasons and results",
      explanation: "Because introduces a reason. So introduces a result.",
      examples: [
        "Heat makes food softer, so it is quicker to eat.",
        "Their stomachs became smaller, because they no longer needed to work so hard.",
        "I was hungry, so I cooked some noodles.",
      ],
    },
    questions: [
      {
        question: "Why do chimpanzees spend so much time chewing?",
        options: ["Because raw food is tough", "Because they enjoy the taste", "Because they have small teeth"],
        answer: 0,
      },
      {
        question: "How might cooking have helped our brains grow?",
        options: ["Cooking is good exercise for the brain", "Cooked food gives more energy for a bigger brain", "Fire keeps the brain warm"],
        answer: 1,
      },
      {
        question: "What social change might cooking have brought?",
        options: ["People started living alone", "People stopped sharing food", "People came together, talked and shared food"],
        answer: 2,
      },
    ],
    think: "Is there a meal in your family that brings people together? What does it give you besides food?",
  },
  {
    id: "read-000005",
    title: "The ship of Theseus: are you the same person you were ten years ago?",
    topic: "Philosophy",
    summary: "If every part of a ship is replaced, is it still the same ship? An old puzzle with a very personal question inside.",
    blocks: [
      {
        type: "p",
        text: "Here is a puzzle that is about 2,000 years old. The Greek hero Theseus had a famous wooden ship. After his death, the people of Athens kept it in the harbour to remember him. Over the years, the wood started to rot. Each time a plank went bad, they took it out and put a new one in its place. After many years, not one piece of the original wood was left.",
      },
      { type: "p", text: "So here is the question: is it still the ship of Theseus?" },
      { type: "h", text: "Two easy answers that don't work" },
      {
        type: "p",
        text: "Many people first say “Yes, of course. It has the same name, the same shape and the same history.” Others say “No. Not a single original piece is there, so it is a copy.” Both answers have a problem. If you say yes, then what makes it the same? Not the wood. If you say no, then when did it stop being the same ship? After the first new plank? After half of them? It is hard to name the moment.",
      },
      {
        type: "p",
        text: "Later, the English philosopher Thomas Hobbes made the puzzle even harder. Imagine someone collected all the old, rotten planks and built a second ship from them. Now there are two ships. One has the original wood. The other has the original history. Which one is the real ship of Theseus?",
      },
      { type: "h", text: "The ship is you" },
      {
        type: "p",
        text: "This might sound like a game, but it is really a question about us. Your body is changing all the time. Many of your cells die and are replaced. Your skin is new every few weeks. Your opinions, friends and tastes change too. The child in your old photos had different thoughts, a different face and a different body. In what way are you the same person?",
      },
      {
        type: "p",
        text: "The philosopher John Locke had one answer: memory. You are the same person because you remember being that child. Your life is connected like a chain, each day linked to the one before. Other thinkers say the connection is your body, or the story you tell about yourself. Some Buddhist thinkers say there is no fixed self at all, only a flow of changing moments, like a river.",
      },
      { type: "h", text: "Why the question matters" },
      {
        type: "p",
        text: "These ideas are not only for philosophers. Should a person be punished for something they did thirty years ago, when they were very different? If you make a promise today, does the future you have to keep it? If someone loses their memories, are they still the same husband, wife or friend?",
      },
      {
        type: "p",
        text: "There is no simple answer. But the puzzle teaches us something useful. Things that seem solid, like a ship or a self, may be more like a river: always moving, always changing and still, somehow, the same.",
      },
    ],
    words: [
      { word: "harbour", meaning: "a safe place near the coast where ships stay" },
      { word: "rot", meaning: "become bad and break down slowly, like old wood or food" },
      { word: "plank", meaning: "a long, flat piece of wood" },
      { word: "original", meaning: "the first one, from the beginning" },
      { word: "replace", meaning: "put something new in the place of something old" },
      { word: "connected", meaning: "joined together" },
      { word: "punish", meaning: "make someone suffer because they did something wrong" },
      { word: "solid", meaning: "hard and firm; not changing" },
    ],
    grammar: {
      point: "the passive (is / are + past participle)",
      explanation: "We use the passive when the action is more important than who does it.",
      examples: ["Many of your cells die and are replaced.", "The ship was kept in the harbour.", "Each day is linked to the one before."],
    },
    questions: [
      {
        question: "What happened to the ship of Theseus over the years?",
        options: ["It was sold to another city", "Every old plank was replaced with a new one", "It sank in the harbour"],
        answer: 1,
      },
      {
        question: "What did Thomas Hobbes add to the puzzle?",
        options: ["A second ship built from the old planks", "A new name for the ship", "A story about Theseus' death"],
        answer: 0,
      },
      {
        question: "According to John Locke, what makes you the same person over time?",
        options: ["Your body", "Your name", "Your memory"],
        answer: 2,
      },
    ],
    think: "In what ways are you the same person you were ten years ago and in what ways are you different?",
  },
  {
    id: "read-000006",
    title: "How does ChatGPT write? It guesses the next word",
    topic: "AI",
    summary: "Chatbots seem to think, but the idea behind them is surprisingly simple: guess the next word, again and again.",
    blocks: [
      {
        type: "p",
        text: "Imagine you read this sentence: “I'm so hungry. I want to eat a big…” What comes next? Most people say “sandwich” or “pizza”. Nobody says “window”. You know this because you have read and heard millions of sentences in your life. Without thinking about it, your brain has learned which words usually go together.",
      },
      {
        type: "p",
        text: "A chatbot like ChatGPT does something very similar. It is a kind of AI called a large language model. The idea behind it is surprisingly simple: it looks at the words so far and guesses the next word. Then it adds that word and guesses again. And again. One word at a time, it builds a whole answer.",
      },
      { type: "h", text: "How does it learn to guess?" },
      {
        type: "p",
        text: "Before anyone can use it, the model “reads” a huge amount of text: books, websites, articles and conversations. We call this training. During training, the model plays a game billions of times. It hides a word, tries to guess it, then checks the real answer. When it is wrong, it changes a little. After a very long time, its guesses become very good.",
      },
      {
        type: "p",
        text: "The model does not keep these texts like a library. Instead, it learns patterns: which words go together, how questions are usually answered, how a story usually ends. That is why it can write a poem about your cat even if nobody has ever written that exact poem before.",
      },
      { type: "h", text: "Good guessing is not the same as knowing" },
      {
        type: "p",
        text: "Here is the important part. The model is trained to write text that sounds right, not text that is true. Most of the time, sounding right and being true go together. But not always. If you ask about a book that doesn't exist, the model may happily describe it, with a title, an author and a story. It isn't lying, because it has no idea what lying is. It is just continuing the pattern. People call this a hallucination.",
      },
      { type: "h", text: "So is it intelligent?" },
      {
        type: "p",
        text: "This is where the question becomes philosophical. Some people say: “It only predicts words, so it doesn't really understand anything.” Others answer: “Maybe understanding is also a kind of prediction. Your brain predicts the next word too.” Nobody has a final answer yet. But one thing is clear: the better we understand how these tools work, the better we can use them and the easier it is to notice when they are wrong.",
      },
      {
        type: "p",
        text: "Next time a chatbot gives you an answer, remember what it is doing. It is not looking up the truth. It is guessing, word by word, what a good answer would look like.",
      },
    ],
    words: [
      { word: "guess", meaning: "give an answer when you are not sure it is right" },
      { word: "pattern", meaning: "something that happens again and again in a regular way" },
      { word: "training", meaning: "the time when an AI learns from examples" },
      { word: "predict", meaning: "say what will happen next" },
      { word: "keep", meaning: "here: store; have something and not throw it away" },
      { word: "sound right", meaning: "seem correct when you hear or read it" },
      { word: "hallucination", meaning: "here: when an AI invents something that is not true" },
      { word: "exist", meaning: "be real" },
    ],
    grammar: {
      point: "the + comparative …, the + comparative …",
      explanation: "We use this pattern when one thing changes together with another.",
      examples: [
        "The better we understand how these tools work, the better we can use them.",
        "The more you read, the faster you learn.",
        "The longer it trains, the better its guesses become.",
      ],
    },
    questions: [
      {
        question: "What does a language model do again and again?",
        options: ["Looks up facts", "Guesses the next word", "Copies from a book"],
        answer: 1,
      },
      {
        question: "Why can it write a poem nobody has written before?",
        options: ["It has a library of poems", "A person helps it", "It learned patterns"],
        answer: 2,
      },
      {
        question: "Why does it sometimes invent things?",
        options: ["It is trained to sound right, not to be true", "It wants to trick you", "The internet is always wrong"],
        answer: 0,
      },
    ],
    think: "Can predicting words ever become real understanding? Why or why not?",
  },
  {
    id: "read-000007",
    title: "How the internet works: packets, roads and addresses",
    topic: "IT",
    summary: "When you send a photo, it doesn't travel in one piece. It is cut into small packets that find their own way across the world.",
    blocks: [
      {
        type: "p",
        text: "You send a photo to a friend in another country and one second later it is on their phone. It feels like magic, but it is really a very clever postal system. To understand it, we need three ideas: packets, addresses and roads.",
      },
      { type: "h", text: "Packets: cutting the photo into pieces" },
      {
        type: "p",
        text: "Your photo doesn't travel as one big thing. Before it leaves your phone, it is cut into thousands of small pieces called packets. Each packet carries a small part of the photo, plus some extra information: where it comes from, where it is going and its number in the order, like “piece 52 of 3,000”.",
      },
      {
        type: "p",
        text: "Why cut it up? Imagine a road where one enormous truck blocks everything until it arrives. Small packets can share the roads with everyone else's packets. If one gets lost, only that small piece needs to be sent again, not the whole photo.",
      },
      { type: "h", text: "Addresses: every device has a number" },
      {
        type: "p",
        text: "Every device on the internet has an address called an IP address. It is a number, a bit like a phone number. But people don't like remembering numbers, so we use names like google.com. A system called DNS works like a giant phone book. When you type a name, DNS finds the number behind it and your device sends its packets there.",
      },
      { type: "h", text: "Roads: routers pass the packets along" },
      {
        type: "p",
        text: "Between you and your friend there are many machines called routers. A router is like a post office at a crossroads. It looks at the address on each packet and sends it along a road that gets it closer. The next router does the same. A packet may pass through ten or twenty routers before it arrives.",
      },
      {
        type: "p",
        text: "Here is the surprising part: packets from the same photo can take different roads. If one road is busy, a router sends the next packet another way. They may even arrive in the wrong order. That is fine. Your friend's phone uses the numbers to put the pieces back together. If a piece is missing, it asks for it again.",
      },
      { type: "h", text: "Under the sea" },
      {
        type: "p",
        text: "And the roads themselves? Inside a city, they are cables under the streets and the air between your phone and the Wi-Fi router. Between continents, most internet traffic travels through cables at the bottom of the ocean, thin lines of glass that carry information as light. Satellites help too, but cables carry most of the world's data.",
      },
      {
        type: "p",
        text: "Nobody owns the whole internet and no single computer controls it. It works because millions of machines follow the same simple rules: cut the data into packets, write the address on each one and pass them along. Simple rules, repeated billions of times a second, are what make the magic possible.",
      },
    ],
    words: [
      { word: "packet", meaning: "a small piece of data sent over a network" },
      { word: "enormous", meaning: "very, very big" },
      { word: "device", meaning: "a machine like a phone, computer or tablet" },
      { word: "address", meaning: "here: the number that shows where a device is on the internet" },
      { word: "crossroads", meaning: "a place where two or more roads meet" },
      { word: "arrive", meaning: "reach the place you were going to" },
      { word: "cable", meaning: "a thick wire that carries electricity or data" },
      { word: "own", meaning: "have something that belongs to you" },
    ],
    grammar: {
      point: "may / might for possibility",
      explanation: "We use may or might + verb when something is possible but not certain.",
      examples: ["A packet may pass through ten or twenty routers.", "They may even arrive in the wrong order.", "The website might be slow today."],
    },
    questions: [
      {
        question: "Why is data cut into packets?",
        options: [
          "So it can share the roads and only lost pieces are sent again",
          "So it looks smaller on the screen",
          "Because photos are too beautiful to send",
        ],
        answer: 0,
      },
      {
        question: "What does DNS do?",
        options: ["It makes photos smaller", "It finds the number behind a name like google.com", "It builds cables under the sea"],
        answer: 1,
      },
      {
        question: "What happens if packets arrive in the wrong order?",
        options: ["The photo is lost", "The router stops working", "The phone uses their numbers to put them back together"],
        answer: 2,
      },
    ],
    think: "The internet works because everyone follows the same simple rules. Can you think of something in daily life that works the same way?",
  },
  {
    id: "read-000008",
    title: "Why does music make us feel things?",
    topic: "Music",
    summary: "Music is just vibrations in the air. So why can a song make us cry, dance or remember a summer from years ago?",
    blocks: [
      {
        type: "p",
        text: "From a scientific point of view, music is just air moving. A guitar string vibrates, the air vibrates and your ear turns those vibrations into signals for your brain. Nothing in this process looks emotional. And yet a few notes can give you goosebumps, make you cry or fill you with energy. How?",
      },
      { type: "h", text: "The brain loves to predict" },
      {
        type: "p",
        text: "One big reason is prediction. Your brain is always guessing what will happen next and music plays with these guesses. When you hear a song, your brain expects certain notes and rhythms. When the music gives you what you expect, it feels satisfying. When it surprises you in a good way, with a sudden change or a long-awaited chorus, it feels exciting.",
      },
      {
        type: "p",
        text: "In 2011, scientists in Canada scanned the brains of people listening to their favourite music. At the most emotional moments, the brain released dopamine, a chemical connected to pleasure and reward. Even more interesting: dopamine also rose a few seconds before the best moment, while people were waiting for it. The waiting is part of the joy.",
      },
      { type: "h", text: "Music copies our voices and bodies" },
      {
        type: "p",
        text: "Another reason is that music sounds like us. Sad people speak slowly, quietly and with low voices. Happy people speak faster and higher. Sad music often does the same and our brain reads it almost like a human voice. A fast beat is close to the speed of an excited heart and a slow beat is close to a resting one. Our bodies respond, sometimes before we even notice.",
      },
      {
        type: "p",
        text: "Culture matters too. In many Western songs, minor keys sound sad and major keys sound happy. But studies show that people from cultures with very different music don't always hear them the same way. Part of what we feel is learned from the songs we grew up with.",
      },
      { type: "h", text: "Songs hold our memories" },
      {
        type: "p",
        text: "Finally, music is a powerful memory key. A song you loved at sixteen can bring back a whole summer: the people, the places, even the smells. Many people find that the music they heard as teenagers stays special for the rest of their lives. Doctors have also noticed that some people with serious memory loss can still sing old songs perfectly.",
      },
      {
        type: "p",
        text: "So music touches us in several ways at once. It plays with our predictions, copies the sound of our feelings and opens doors to our past. Maybe that is why every human culture we know has music. It is not just entertainment. It is one of the oldest ways we have of sharing what we feel.",
      },
    ],
    words: [
      { word: "vibrate", meaning: "move quickly from side to side" },
      { word: "goosebumps", meaning: "small bumps on your skin when you are cold or excited" },
      { word: "expect", meaning: "think something will happen" },
      { word: "satisfying", meaning: "making you feel pleased" },
      { word: "chorus", meaning: "the part of a song that repeats" },
      { word: "release", meaning: "let something go out" },
      { word: "reward", meaning: "something good you get for doing something" },
      { word: "respond", meaning: "react to something" },
    ],
    grammar: {
      point: "relative clauses with that / who",
      explanation: "We use that or who to add information about a noun. Who is for people; that can be for things or people.",
      examples: [
        "Dopamine is a chemical that is connected to pleasure.",
        "A song that you loved at sixteen can bring back a whole summer.",
        "People who have memory loss can sometimes still sing.",
      ],
    },
    questions: [
      {
        question: "What did the 2011 study find?",
        options: ["The brain released dopamine before and during the best moments", "Music makes people sleepy", "Only sad music changes the brain"],
        answer: 0,
      },
      {
        question: "Why can sad music sound sad to us?",
        options: [
          "Because it is always in English",
          "Because it sounds like a sad human voice: slow, quiet and low",
          "Because it is played on a guitar",
        ],
        answer: 1,
      },
      {
        question: "What does the article say about culture?",
        options: [
          "Everyone hears music in exactly the same way",
          "Only Western music has feelings",
          "Part of what we feel is learned from the music we grew up with",
        ],
        answer: 2,
      },
    ],
    think: "Which song brings back a strong memory for you? Describe the memory and why you think the song holds it.",
  },
  {
    id: "read-000009",
    title: "Stoicism: control what you can, accept what you can't",
    topic: "Philosophy",
    summary: "A slave and an emperor followed the same simple idea. Two thousand years later, it still helps people deal with stress.",
    blocks: [
      {
        type: "p",
        text: "You are late for an important meeting and the traffic isn't moving. You feel angry. You hit the steering wheel and check the time every ten seconds. Does any of this make the cars move faster? Of course not. About two thousand years ago, a group of thinkers called the Stoics noticed this and built a whole way of life around it.",
      },
      { type: "h", text: "A slave and an emperor" },
      {
        type: "p",
        text: "Stoicism started in ancient Greece and became popular in Rome. Two of its most famous teachers lived very different lives. Epictetus was born a slave. He later became free and taught philosophy. Marcus Aurelius was the emperor of Rome, one of the most powerful people in the world. He wrote a private diary of Stoic ideas to remind himself how to live. Today we know it as the book Meditations. A slave and an emperor found the same ideas useful. That tells us something.",
      },
      { type: "h", text: "The main idea: two lists" },
      {
        type: "p",
        text: "Epictetus taught that some things are up to us and some things are not. Up to us: our opinions, our choices, our efforts and how we react. Not up to us: the weather, other people's actions, our reputation and, often, the result. The Stoics believed most of our unhappiness comes from mixing up these two lists. We worry about things we can't control and forget to act on the things we can.",
      },
      {
        type: "p",
        text: "Go back to the traffic. The traffic is on the second list. But your reaction is on the first. You can call and say you will be late. You can use the time to prepare. You can choose not to ruin your whole morning with anger. The situation is the same, but your experience of it is very different.",
      },
      { type: "h", text: "Not the same as not caring" },
      {
        type: "p",
        text: "People sometimes think Stoics were cold people who felt nothing. That is not true. The Stoics valued kindness, justice and helping others. Marcus Aurelius had a busy and difficult job and he worked hard. The point is not to stop caring about results. It is to put your energy where it can make a difference and to stay calm about the rest.",
      },
      {
        type: "p",
        text: "These ideas are still alive today. Some modern therapists say that Stoic thinking influenced their methods, which help people notice and change unhelpful thoughts. Many athletes, soldiers and business leaders read Marcus Aurelius before difficult days.",
      },
      { type: "h", text: "A simple daily practice" },
      {
        type: "p",
        text: "You can try it today. When something upsets you, stop and ask: is this up to me? If yes, what is one small thing I can do? If no, can I let it go? It sounds easy, but it takes practice. That is exactly what the Stoics would say: wisdom is not something you read once. It is something you train every day.",
      },
    ],
    words: [
      { word: "ancient", meaning: "from a very long time ago" },
      { word: "emperor", meaning: "the ruler of an empire, like a king" },
      { word: "remind", meaning: "help someone remember something" },
      { word: "effort", meaning: "the work you put into trying to do something" },
      { word: "reputation", meaning: "what people think about you" },
      { word: "react", meaning: "do or feel something because of what happened" },
      { word: "ruin", meaning: "destroy; make something very bad" },
      { word: "justice", meaning: "fair treatment of people" },
    ],
    grammar: {
      point: "can / can't for ability and possibility",
      explanation: "We use can and can't + verb to talk about what is possible or what someone is able to do.",
      examples: ["We worry about things we can't control.", "You can use the time to prepare.", "Can I let it go?"],
    },
    questions: [
      {
        question: "Who were Epictetus and Marcus Aurelius?",
        options: ["Two Roman soldiers", "A former slave and an emperor who both taught Stoic ideas", "Two Greek kings"],
        answer: 1,
      },
      {
        question: "According to Epictetus, which of these is up to us?",
        options: ["The weather", "Other people's actions", "How we react"],
        answer: 2,
      },
      {
        question: "Is Stoicism about not caring?",
        options: ["No, it is about putting energy where it makes a difference", "Yes, Stoics felt nothing", "Yes, they only cared about money"],
        answer: 0,
      },
    ],
    think: "What is worrying you this week? Put it on two lists: what is up to you and what is not. What can you do today?",
  },
  {
    id: "read-000010",
    title: "Variables, loops and “if”: the three ideas behind every program",
    topic: "Programming",
    summary: "Apps can look very complicated, but almost every program is built from three simple ideas you already use in real life.",
    blocks: [
      {
        type: "p",
        text: "A computer game, a banking app and a website look completely different. Inside, they are built from the same small set of ideas. If you understand three of them, you understand the heart of programming: variables, loops and decisions.",
      },
      { type: "h", text: "Variables: boxes with labels" },
      {
        type: "p",
        text: "A variable is a place where a program keeps a piece of information. Imagine a box with a label on it. The label might say “score” and inside the box is the number zero. When you win a point, the program takes the number out, adds one and puts it back. The label stays the same, but what is inside can change. That is why it is called a variable: its value can vary.",
      },
      {
        type: "p",
        text: "Programs use thousands of these boxes. Your name, your password, the time, the items in your shopping cart: each one is stored in a variable. Choosing good labels is important. A box called “x” tells you nothing. A box called “itemsInCart” tells you exactly what is inside.",
      },
      { type: "h", text: "Loops: doing it again" },
      {
        type: "p",
        text: "Computers are fantastic at repeating things without getting bored. A loop is an instruction to do something again and again. “For each photo in the album, make it smaller.” “While the music is playing, move the lights.” If you have one photo or one million, the loop is the same few lines. Without loops, a programmer would need to write the same instruction one million times.",
      },
      {
        type: "p",
        text: "Loops need an ending, though. A loop that never stops is a common mistake. The program keeps going round and round and the app freezes. Every programmer has made this mistake at least once.",
      },
      { type: "h", text: "If: making decisions" },
      {
        type: "p",
        text: "The third idea is the decision, usually written with the word “if”. If the password is correct, open the account. If not, show an error. If the player's health is zero, the game is over. Decisions let a program react differently to different situations. Most of the time they are just yes-or-no questions, but put many of them together and a program can seem very smart.",
      },
      { type: "h", text: "Putting it together" },
      {
        type: "p",
        text: "Now combine all three. A program for a shop might say: for each item in the cart, if the item is on sale, take ten percent off the price, then add the price to a variable called “total”. That one sentence uses a loop, a decision and a variable. Big programs are made of many small pieces like this.",
      },
      {
        type: "p",
        text: "You already think this way. When you cook, you remember amounts, repeat steps and make decisions: if the soup is too thick, add water. Programming is not a strange new way of thinking. It is everyday thinking, written down very clearly.",
      },
    ],
    words: [
      { word: "variable", meaning: "a named place in a program that keeps a value which can change" },
      { word: "value", meaning: "here: the information inside a variable" },
      { word: "vary", meaning: "change; be different" },
      { word: "store", meaning: "keep something to use later" },
      { word: "repeat", meaning: "do something again" },
      { word: "freeze", meaning: "here: stop working or moving" },
      { word: "decision", meaning: "a choice you make" },
      { word: "combine", meaning: "put two or more things together" },
    ],
    grammar: {
      point: "imperatives for instructions",
      explanation: "We use the base verb, with no subject, to give instructions. Programs and recipes are full of them.",
      examples: ["Open the account.", "Take ten percent off the price.", "If the soup is too thick, add water."],
    },
    questions: [
      {
        question: "Why is a variable called a variable?",
        options: ["Because it has a long name", "Because its value can change", "Because it is very large"],
        answer: 1,
      },
      {
        question: "What happens with a loop that never stops?",
        options: ["The app freezes", "The app becomes faster", "The computer gets bored"],
        answer: 0,
      },
      {
        question: "Which part of the shop example is a decision?",
        options: ["For each item in the cart", "Add the price to the total", "If the item is on sale"],
        answer: 2,
      },
    ],
    think: "Describe an everyday task, like making tea, using a variable, a loop and an “if”.",
  },
];
