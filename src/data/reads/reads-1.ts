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
        text: "Small children ask “why” all the time. Then we grow up and most of us stop. About 2,400 years ago, in the Greek city of Athens, one man never stopped. His name was Socrates.",
      },
      { type: "h", text: "A man with questions, not answers" },
      {
        type: "p",
        text: "Socrates didn't write any books. We know about him from his students, especially Plato. He spent his days in the market, talking to anyone. He would ask a simple question, like “What is courage?” Someone would give a confident answer. Then Socrates would ask another question and another, until the person saw that their answer didn't really work.",
      },
      {
        type: "p",
        text: "This way of thinking is now called the Socratic method. The goal is not to win. The goal is to find the weak points in an idea, so we can build a better one.",
      },
      { type: "h", text: "Why it still matters" },
      {
        type: "p",
        text: "Socrates believed that the wisest person is the one who knows how little they know. If you think you already know the answer, you stop looking. Not everyone liked this. Powerful people in Athens felt embarrassed and in 399 BC Socrates was sentenced to death.",
      },
      {
        type: "p",
        text: "But his idea lived on. Good teachers, doctors, scientists and programmers all use it. They don't just accept an answer. They ask “Why?” and “How do we know?” The next time you are sure about something, try asking yourself one more question.",
      },
    ],
    words: [
      { word: "confident", meaning: "sure that you are right" },
      { word: "courage", meaning: "being brave when something is difficult or dangerous" },
      { word: "method", meaning: "a way of doing something" },
      { word: "weak point", meaning: "a part that is not strong or does not work well" },
      { word: "embarrassed", meaning: "feeling silly or uncomfortable in front of others" },
      { word: "sentence (to death)", meaning: "officially give someone a punishment in court" },
    ],
    grammar: {
      point: "would for past habits",
      explanation: "We can use would + verb to talk about things someone did again and again in the past.",
      examples: ["He would ask a simple question.", "Then Socrates would ask another question.", "When I was a child, I would ask “why” all day."],
    },
    questions: [
      {
        question: "How do we know about Socrates' ideas?",
        options: ["From the books he wrote", "From his students, especially Plato", "From his letters to the court"],
        answer: 1,
      },
      {
        question: "What is the goal of the Socratic method?",
        options: ["To find the weak points in an idea", "To win every argument", "To give people the right answer quickly"],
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
    summary: "People talk about AI every day. But what is it and how does a machine “learn”?",
    blocks: [
      {
        type: "p",
        text: "AI means artificial intelligence: computers doing tasks that usually need human thinking, like understanding speech, recognising faces or translating text. But how does a machine do that?",
      },
      { type: "h", text: "Rules or examples?" },
      {
        type: "p",
        text: "Imagine you want a computer to recognise cats in photos. You could try to write rules: “A cat has two ears, whiskers and a tail.” But some cats are hiding, some are lying down and some photos are dark. You would never finish writing rules.",
      },
      {
        type: "p",
        text: "Modern AI does something different. Instead of rules, we show it examples: millions of photos, each labelled “cat” or “not cat”. The program guesses, checks if it was right and adjusts itself a tiny bit. After millions of guesses, it gets very good. This is called machine learning.",
      },
      { type: "h", text: "Clever, but narrow" },
      {
        type: "p",
        text: "AI can be amazing at one task. A program can beat the world champion at chess. But that same program can't make a cup of tea or understand a joke. Most AI today is narrow: it is good only at the job it was trained for.",
      },
      {
        type: "p",
        text: "AI also learns from data made by people, so it can learn our mistakes too. If the examples are unfair, the results can be unfair. That is why it matters who chooses the examples and how they are checked.",
      },
    ],
    words: [
      { word: "artificial", meaning: "made by people, not natural" },
      { word: "recognise", meaning: "know what something is when you see or hear it" },
      { word: "label", meaning: "give something a name that says what it is" },
      { word: "adjust", meaning: "change something a little to make it better" },
      { word: "narrow", meaning: "here: limited to one small area" },
      { word: "unfair", meaning: "not treating people in an equal or right way" },
    ],
    grammar: {
      point: "can / can't for ability",
      explanation: "We use can + verb to say someone or something is able to do something and can't when it is not able to.",
      examples: ["A program can beat the world champion at chess.", "That same program can't make a cup of tea.", "AI can be amazing at one task."],
    },
    questions: [
      {
        question: "Why is it hard to teach a computer about cats with rules?",
        options: ["Computers don't like cats", "Photos are too different, so you would never finish writing rules", "Rules are too expensive"],
        answer: 1,
      },
      {
        question: "What does machine learning use instead of rules?",
        options: ["A lot of examples", "A human in the room", "Only one perfect photo"],
        answer: 0,
      },
      {
        question: "What does the article mean when it says AI is narrow?",
        options: ["It is very small", "It only works at night", "It is good only at the job it was trained for"],
        answer: 2,
      },
    ],
    think: "Which AI tools do you use in your life? What are they good at and what can't they do?",
  },
  {
    id: "read-000003",
    title: "What is an algorithm? A recipe for computers",
    topic: "Programming",
    summary: "The word sounds difficult, but you use algorithms every day, even when you cook.",
    blocks: [
      {
        type: "p",
        text: "People say “the algorithm” chose a video for you or changed the price of a ticket. The word sounds mysterious, but the idea is simple. An algorithm is a list of steps to solve a problem.",
      },
      { type: "h", text: "Just like a recipe" },
      {
        type: "p",
        text: "A recipe is a good example. Boil water. Add the pasta. Wait ten minutes. Drain the water. Each step is clear, the order matters and at the end you have a result. A computer algorithm works the same way, but every step must be very exact, because computers do exactly what they are told, nothing more.",
      },
      {
        type: "p",
        text: "The word itself comes from the name of al-Khwarizmi, a Persian mathematician who worked in Baghdad more than 1,000 years ago. His books explained step-by-step methods for doing calculations.",
      },
      { type: "h", text: "Some ways are faster" },
      {
        type: "p",
        text: "There is usually more than one algorithm for the same problem. Imagine finding a name in a paper phone book with a million names. You could read every name from the start. Or you could open the book in the middle, see if the name comes before or after, throw away half and repeat. The second way finds any name in about twenty steps.",
      },
      {
        type: "p",
        text: "Choosing a smart algorithm can turn a job that takes hours into one that takes a second. That is a big part of what programmers do: not only telling the computer what to do, but finding the best way to do it.",
      },
    ],
    words: [
      { word: "mysterious", meaning: "strange and difficult to understand" },
      { word: "recipe", meaning: "instructions for cooking a dish" },
      { word: "drain", meaning: "let water flow away from something" },
      { word: "exact", meaning: "completely correct, with every detail" },
      { word: "calculation", meaning: "using numbers to find an answer" },
      { word: "repeat", meaning: "do something again" },
    ],
    grammar: {
      point: "the imperative for instructions",
      explanation: "We use the base form of the verb, with no subject, to give instructions or steps.",
      examples: ["Boil water.", "Add the pasta.", "Wait ten minutes."],
    },
    questions: [
      {
        question: "What is an algorithm?",
        options: ["A list of steps to solve a problem", "A type of computer", "A secret code"],
        answer: 0,
      },
      {
        question: "Where does the word “algorithm” come from?",
        options: ["A Greek god", "A famous recipe book", "The name of a Persian mathematician"],
        answer: 2,
      },
      {
        question: "Why is the second way of finding a name better?",
        options: ["It uses less paper", "It finds any name in about twenty steps", "It reads every name carefully"],
        answer: 1,
      },
    ],
    think: "Write the algorithm for something you do every morning, step by step. Is any step unclear?",
  },
  {
    id: "read-000004",
    title: "Why cooking made us human",
    topic: "Cooking",
    summary: "Some scientists believe that learning to cook changed our bodies and helped our brains grow.",
    blocks: [
      {
        type: "p",
        text: "We usually think of cooking as a skill or a hobby. But some scientists believe it did something much bigger. It may be one of the reasons we became human.",
      },
      { type: "h", text: "Energy for a big brain" },
      {
        type: "p",
        text: "Our brain is very hungry. It is only about 2 percent of our body weight, but it uses about 20 percent of our energy. So how did our ancestors get enough energy to grow such a big brain?",
      },
      {
        type: "p",
        text: "The scientist Richard Wrangham has an answer: fire. When food is cooked, it becomes softer and easier to digest. Our bodies can take more energy from it with less work. Chimpanzees spend around five or six hours a day just chewing. Cooking gave our ancestors that time back, plus extra energy for the brain.",
      },
      { type: "h", text: "Fire brought people together" },
      {
        type: "p",
        text: "There is good evidence that humans used fire about one million years ago, in a cave in South Africa. Fire did more than cook food. It gave light and heat. It kept animals away. People sat around it in the evening, shared food and talked.",
      },
      {
        type: "p",
        text: "Some researchers think these evenings helped language and friendship grow. Even today, sharing a meal is one of the most important things people do together. When you cook dinner for friends, you are doing something very old and very human.",
      },
    ],
    words: [
      { word: "ancestor", meaning: "a person in your family who lived long before you" },
      { word: "digest", meaning: "change food in your body so it can be used" },
      { word: "chew", meaning: "break food with your teeth" },
      { word: "evidence", meaning: "facts that show something is true" },
      { word: "share", meaning: "have or use something together with others" },
      { word: "researcher", meaning: "a person who studies something to discover new facts" },
    ],
    grammar: {
      point: "comparatives with -er and more",
      explanation: "We add -er to short adjectives (softer, easier) and use more before longer ones to compare things.",
      examples: [
        "When food is cooked, it becomes softer and easier to digest.",
        "Our bodies can take more energy from it.",
        "Cooked food is more useful than raw food.",
      ],
    },
    questions: [
      {
        question: "How much of our energy does the brain use?",
        options: ["About 2 percent", "About 50 percent", "About 20 percent"],
        answer: 2,
      },
      {
        question: "Why does cooked food give us more energy?",
        options: ["It is softer and easier to digest", "It has more water", "It tastes better"],
        answer: 0,
      },
      {
        question: "What else did fire do for early humans?",
        options: ["It made them sleep all day", "It gave light and heat and brought people together", "It helped them fly"],
        answer: 1,
      },
    ],
    think: "What is a meal that brings your family or friends together? Why is it special?",
  },
  {
    id: "read-000005",
    title: "The ship of Theseus: are you the same person you were ten years ago?",
    topic: "Philosophy",
    summary: "If you replace every part of a ship, is it still the same ship? This old puzzle is really about you.",
    blocks: [
      {
        type: "p",
        text: "In ancient Greece, there was a famous ship that belonged to the hero Theseus. The people of Athens kept it for hundreds of years. When a piece of wood became old, they replaced it with a new one. After many years, every piece of wood had been changed.",
      },
      { type: "h", text: "Same ship or new ship?" },
      {
        type: "p",
        text: "So here is the question: is it still the ship of Theseus? Not one piece is original. But it was never destroyed. It just changed slowly.",
      },
      {
        type: "p",
        text: "Later, the English philosopher Thomas Hobbes made the puzzle harder. Imagine someone kept all the old pieces and built a second ship from them. Now there are two ships. Which one is the real ship of Theseus?",
      },
      { type: "h", text: "The puzzle is about you" },
      {
        type: "p",
        text: "Many of the cells in your body are replaced over the years. Your opinions, friends and hobbies change too. You are not the same as you were at five years old. Yet you still say “I” about that child.",
      },
      {
        type: "p",
        text: "Some philosophers say what makes you “you” is your memory: you remember being that child. Others say it is the story that connects your life. There is no single answer, but the question is useful. If you can change so much and still be you, then you can also change in the future. Who you are is not fixed.",
      },
    ],
    words: [
      { word: "ancient", meaning: "from a very long time ago" },
      { word: "replace", meaning: "put something new in the place of something old" },
      { word: "original", meaning: "the first one, not a copy or a new part" },
      { word: "puzzle", meaning: "a question or problem that is hard to answer" },
      { word: "connect", meaning: "join two or more things together" },
      { word: "fixed", meaning: "not able to change" },
    ],
    grammar: {
      point: "the past perfect (had + past participle)",
      explanation: "We use the past perfect for something that happened before another moment in the past.",
      examples: [
        "After many years, every piece of wood had been changed.",
        "By the time Hobbes wrote about it, the puzzle had existed for centuries.",
        "When I visited my old school, it had changed a lot.",
      ],
    },
    questions: [
      {
        question: "What happened to the ship of Theseus over the years?",
        options: ["It sank", "Every piece of wood was slowly replaced", "It was sold to another city"],
        answer: 1,
      },
      {
        question: "How did Thomas Hobbes make the puzzle harder?",
        options: ["He imagined a second ship built from the old pieces", "He burned the ship", "He said the ship never existed"],
        answer: 0,
      },
      {
        question: "What does the article say is useful about the question?",
        options: ["It proves memory is not important", "It shows we never change", "It shows we can also change in the future"],
        answer: 2,
      },
    ],
    think: "How are you different from the person you were five years ago? What has stayed the same?",
  },
  {
    id: "read-000006",
    title: "How does ChatGPT write? It guesses the next word",
    topic: "AI",
    summary: "Chatbots seem to think. In fact, they do one simple thing again and again: guess the next word.",
    blocks: [
      {
        type: "p",
        text: "When you ask a chatbot like ChatGPT a question, the answer appears word by word. It looks like the machine is thinking. But the basic idea behind it is surprisingly simple. It guesses the next word.",
      },
      { type: "h", text: "A game of guessing" },
      {
        type: "p",
        text: "Try this: “I drink a cup of …” You probably thought “coffee” or “tea”. You guessed the next word because you have read and heard millions of sentences. A chatbot does the same. During training, it read a huge amount of text from books and websites. From that, it learned which words usually follow other words.",
      },
      {
        type: "p",
        text: "When it answers you, it picks a likely next word, adds it to the text and then guesses the next word again. It repeats this hundreds of times. Usually it doesn't pick the most likely word every time. A little randomness makes the answers sound more natural.",
      },
      { type: "h", text: "Fluent is not the same as true" },
      {
        type: "p",
        text: "Because it learned from so much text, a chatbot can write emails, explain grammar and even write code. But it is predicting words that sound right, not checking facts. That is why it can sometimes give an answer that sounds perfect but is wrong.",
      },
      {
        type: "p",
        text: "So use chatbots like a smart assistant, not like a teacher who is always right. Ask them to explain, give examples or check your writing, but check important facts yourself.",
      },
    ],
    words: [
      { word: "appear", meaning: "start to be seen" },
      { word: "guess", meaning: "give an answer without being sure" },
      { word: "follow", meaning: "here: come after" },
      { word: "likely", meaning: "probably true or probably going to happen" },
      { word: "fluent", meaning: "speaking or writing easily and smoothly" },
      { word: "predict", meaning: "say what will happen before it happens" },
    ],
    grammar: {
      point: "adverbs of frequency (usually, sometimes, always)",
      explanation: "Adverbs of frequency say how often something happens. They usually go before the main verb but after be.",
      examples: [
        "It learned which words usually follow other words.",
        "It can sometimes give an answer that sounds perfect but is wrong.",
        "No teacher is always right.",
      ],
    },
    questions: [
      {
        question: "What is the basic thing a chatbot does?",
        options: ["It searches the internet for every answer", "It guesses the next word", "It asks a human"],
        answer: 1,
      },
      {
        question: "Why doesn't it always pick the most likely word?",
        options: ["A little randomness makes answers sound more natural", "It doesn't know which word is likely", "It wants to make mistakes"],
        answer: 0,
      },
      {
        question: "How does the article suggest you use chatbots?",
        options: ["Never use them", "Believe everything they say", "Like a smart assistant, but check important facts"],
        answer: 2,
      },
    ],
    think: "When did a chatbot help you? Was there a time it was wrong? How did you notice?",
  },
  {
    id: "read-000007",
    title: "How the internet works: packets, roads and addresses",
    topic: "IT",
    summary: "A message to a friend on the other side of the world arrives in less than a second. How?",
    blocks: [
      {
        type: "p",
        text: "You send a photo to a friend in another country and it arrives almost immediately. It feels like magic, but the internet works a lot like a postal system, only much faster.",
      },
      { type: "h", text: "Small packets" },
      {
        type: "p",
        text: "First, your photo is cut into many small pieces called packets. Each packet has a label with the address it comes from, the address it is going to and its number in the order. These addresses are called IP addresses. Every device on the internet has one.",
      },
      {
        type: "p",
        text: "Then the packets travel through cables, under streets and even under the oceans. Along the way, special computers called routers read each label and send the packet one step closer, like a postal worker at a crossroads. Different packets can take different roads.",
      },
      { type: "h", text: "Putting it back together" },
      {
        type: "p",
        text: "When the packets arrive, your friend's phone uses their numbers to put them back in the right order. If one is missing, it asks for that packet again. Only then does the photo appear.",
      },
      {
        type: "p",
        text: "One more thing: you never type IP addresses, which are long numbers. You type names like “wikipedia.org”. A system called DNS works like a phone book. It turns the name into the right number. All of this happens in a fraction of a second, every time you open a page.",
      },
    ],
    words: [
      { word: "immediately", meaning: "now, without waiting" },
      { word: "packet", meaning: "here: a small piece of data sent over a network" },
      { word: "device", meaning: "a machine like a phone, laptop or tablet" },
      { word: "cable", meaning: "a thick wire that carries electricity or data" },
      { word: "crossroads", meaning: "a place where two roads cross" },
      { word: "fraction", meaning: "a small part of something" },
    ],
    grammar: {
      point: "the present simple passive (is / are + past participle)",
      explanation: "We use the passive when the action is more important than who does it.",
      examples: [
        "Your photo is cut into many small pieces.",
        "These addresses are called IP addresses.",
        "The packets are put back in the right order.",
      ],
    },
    questions: [
      {
        question: "What happens to a photo before it travels?",
        options: ["It is cut into small packets", "It is printed", "It is made smaller and blurry"],
        answer: 0,
      },
      {
        question: "What do routers do?",
        options: ["They take photos", "They read each label and send the packet closer", "They store all the websites"],
        answer: 1,
      },
      {
        question: "What does DNS do?",
        options: ["It cuts photos into packets", "It cleans the cables", "It turns a name like “wikipedia.org” into a number"],
        answer: 2,
      },
    ],
    think: "Explain how the internet works to a child, in three sentences, using the postal system idea.",
  },
  {
    id: "read-000008",
    title: "Why does music make us feel things?",
    topic: "Music",
    summary: "A few notes can make you cry or want to dance. Scientists are starting to understand why.",
    blocks: [
      {
        type: "p",
        text: "Music is only sound: vibrations in the air. Yet a song can bring back a memory, make you feel brave or give you chills down your back. Why does sound have so much power over us?",
      },
      { type: "h", text: "The brain loves to predict" },
      {
        type: "p",
        text: "Our brains are always trying to guess what comes next. In music, we expect a certain note, a beat or a return to the chorus. When the music gives us what we expect, it feels good. When it surprises us at just the right moment, it can feel even better.",
      },
      {
        type: "p",
        text: "In a 2011 study at McGill University in Canada, scientists found that the brain releases dopamine, a chemical connected with pleasure, during people's favourite moments in music. It even releases some just before those moments, while we are waiting for them.",
      },
      { type: "h", text: "Memory and other people" },
      {
        type: "p",
        text: "Music is also closely linked with memory. A song from your teenage years can take you back there in seconds. That is why the music we heard when we were young often stays our favourite for life.",
      },
      {
        type: "p",
        text: "Finally, music is social. People have sung together at weddings, funerals and festivals in every culture we know. Singing or dancing with others can make us feel close to them. So when a song makes you feel something, it is your brain, your memories and thousands of years of human history all working together.",
      },
    ],
    words: [
      { word: "vibration", meaning: "a quick movement backwards and forwards" },
      { word: "chills", meaning: "a cold feeling on your skin when you feel strong emotion" },
      { word: "expect", meaning: "think that something will happen" },
      { word: "release", meaning: "let something go out" },
      { word: "pleasure", meaning: "a feeling of happiness or enjoyment" },
      { word: "funeral", meaning: "a ceremony after someone dies" },
    ],
    grammar: {
      point: "when + present simple for general truths",
      explanation: "We use when + present simple to say what always or usually happens in a situation.",
      examples: [
        "When the music gives us what we expect, it feels good.",
        "When it surprises us at the right moment, it can feel even better.",
        "When I hear this song, I think of my school.",
      ],
    },
    questions: [
      {
        question: "What does the brain try to do when we listen to music?",
        options: ["Forget the song", "Guess what comes next", "Count the notes"],
        answer: 1,
      },
      {
        question: "What did the 2011 McGill study find?",
        options: ["The brain releases dopamine during favourite moments", "Music makes people sleepy", "Only musicians feel emotion"],
        answer: 0,
      },
      {
        question: "Why does music from our teenage years stay special?",
        options: ["It is always better music", "It is shorter", "Music is closely linked with memory"],
        answer: 2,
      },
    ],
    think: "Which song always brings back a memory for you? Describe the memory.",
  },
  {
    id: "read-000009",
    title: "Stoicism: control what you can, accept what you can't",
    topic: "Philosophy",
    summary: "A 2,000-year-old philosophy is popular again. Its main idea fits in one sentence.",
    blocks: [
      {
        type: "p",
        text: "Your train is late. It rains on your holiday. Someone is rude to you. We get angry about these things every day. About 2,000 years ago, a group of philosophers called the Stoics had a simple idea to help.",
      },
      { type: "h", text: "Two kinds of things" },
      {
        type: "p",
        text: "The teacher Epictetus, who was born a slave, said that some things are up to us and some are not. Our own choices, efforts and reactions are up to us. The weather, other people's opinions and the past are not.",
      },
      {
        type: "p",
        text: "The Stoics said we suffer when we try to control things we can't control. The train will not come faster because you are angry. But you can decide what to do while you wait. You could read, call a friend or simply breathe.",
      },
      { type: "h", text: "An emperor's notebook" },
      {
        type: "p",
        text: "One of the most famous Stoics was Marcus Aurelius, a Roman emperor. Even with all his power, he couldn't control wars or illness. He wrote private notes to himself to stay calm and fair. Today we know them as the book Meditations.",
      },
      {
        type: "p",
        text: "Stoicism doesn't mean having no feelings. It means not letting them decide everything. Next time something goes wrong, ask: “Is this up to me?” If it is, act. If it isn't, let it go and put your energy where it can help.",
      },
    ],
    words: [
      { word: "rude", meaning: "not polite" },
      { word: "effort", meaning: "the energy you use to do something" },
      { word: "reaction", meaning: "what you do or feel because of something" },
      { word: "suffer", meaning: "feel pain or sadness" },
      { word: "emperor", meaning: "the ruler of an empire" },
      { word: "calm", meaning: "relaxed and not angry or worried" },
    ],
    grammar: {
      point: "first conditional (if + present, will / imperative)",
      explanation: "We use if + present simple for a real possible situation, then will or an instruction for the result.",
      examples: ["If it is up to you, act.", "If it isn't, let it go.", "If you get angry, the train will not come faster."],
    },
    questions: [
      {
        question: "Which of these is up to us, according to Epictetus?",
        options: ["The weather", "Other people's opinions", "Our own reactions"],
        answer: 2,
      },
      {
        question: "Who was Marcus Aurelius?",
        options: ["A Roman emperor who wrote Meditations", "A Greek slave", "A modern psychologist"],
        answer: 0,
      },
      {
        question: "What does Stoicism NOT mean?",
        options: ["Letting go of things you can't control", "Having no feelings", "Acting on things that are up to you"],
        answer: 1,
      },
    ],
    think: "Think of something that worried you this week. Which part was up to you and which part wasn't?",
  },
  {
    id: "read-000010",
    title: "Variables, loops and “if”: the three ideas behind every program",
    topic: "Programming",
    summary: "Apps can look complicated, but most code is built from three simple ideas.",
    blocks: [
      {
        type: "p",
        text: "A game, a banking app and a website look very different. But inside, almost every program uses the same three basic ideas. Once you understand them, code becomes much less scary.",
      },
      { type: "h", text: "Boxes, repeating and choosing" },
      {
        type: "p",
        text: "The first idea is a variable. A variable is like a box with a name on it. You can put a value inside, like a number or a word and change it later. A game might have a variable called “score” that starts at 0 and grows every time you win a point.",
      },
      {
        type: "p",
        text: "The second idea is a loop. A loop tells the computer to repeat something. Instead of writing “send an email” a thousand times, you write it once and say “do this for every customer”. Computers never get bored, so loops are where they shine.",
      },
      {
        type: "p",
        text: "The third idea is “if”, a condition. It lets the program make a choice. If the password is correct, open the account. If not, show an error. Every decision an app makes is built from conditions like this.",
      },
      { type: "h", text: "Simple parts, big results" },
      {
        type: "p",
        text: "With just these three ideas, you can build surprisingly complex things. A to-do app stores tasks in variables, uses a loop to show each one and uses “if” to cross out the finished ones. Learning to program is mostly learning to combine these simple parts in smart ways.",
      },
    ],
    words: [
      { word: "scary", meaning: "making you feel afraid" },
      { word: "value", meaning: "here: a number, word or other piece of data" },
      { word: "customer", meaning: "a person who buys something" },
      { word: "shine", meaning: "here: be very good at something" },
      { word: "condition", meaning: "here: a rule that must be true for something to happen" },
      { word: "combine", meaning: "put two or more things together" },
    ],
    grammar: {
      point: "every + singular noun",
      explanation: "Every means all members of a group, one by one. It is followed by a singular noun and a singular verb.",
      examples: [
        "Almost every program uses the same three ideas.",
        "Do this for every customer.",
        "Every decision an app makes is built from conditions.",
      ],
    },
    questions: [
      {
        question: "What is a variable like?",
        options: ["A box with a name on it", "A road", "A clock"],
        answer: 0,
      },
      {
        question: "Why are loops useful?",
        options: ["They make code longer", "They let the computer repeat something without writing it many times", "They stop the program"],
        answer: 1,
      },
      {
        question: "What does an “if” condition let a program do?",
        options: ["Store a number", "Draw a picture", "Make a choice"],
        answer: 2,
      },
    ],
    think: "Describe an app you use with these three ideas. What might its variables, loops and conditions be?",
  },
];
