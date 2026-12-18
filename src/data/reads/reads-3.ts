import type { DailyRead } from "./types";

// Days 21–30.
export const READS_3: DailyRead[] = [
  {
    id: "read-000021",
    title: "What is “the cloud”? Someone else's computer",
    topic: "IT",
    summary: "Your photos and messages live “in the cloud”. But the cloud is not in the sky. It is in huge buildings full of computers.",
    blocks: [
      {
        type: "p",
        text: "You lose your phone and buy a new one. Your photos, emails and music are still there. We say they are “in the cloud”. The word sounds soft and light, but the reality is much more solid.",
      },
      { type: "h", text: "Buildings full of computers" },
      {
        type: "p",
        text: "The cloud is made of data centres: huge buildings filled with rows of computers called servers. They run day and night. They need a lot of electricity and powerful cooling, because thousands of computers in one room get very hot. When you save a photo to the cloud, your phone sends it to one of these buildings. Usually copies are saved in several places, so one broken machine doesn't lose your photo.",
      },
      {
        type: "p",
        text: "Companies use the cloud too. In the past, a company had to buy its own servers. Today most rent computing power from big providers and pay only for what they use, a bit like paying for electricity.",
      },
      { type: "h", text: "Someone else's computer" },
      {
        type: "p",
        text: "Programmers have a joke: “There is no cloud. It's just someone else's computer.” The joke contains a truth. You are trusting a company to keep your data safe. Usually it does a good job. But when a big provider has problems, thousands of apps can stop at the same time.",
      },
      {
        type: "p",
        text: "Data centres also use a large share of the world's electricity and AI is making that grow. The cloud is useful. Just remember what it really is: real machines in real buildings.",
      },
    ],
    words: [
      { word: "data centre", meaning: "a building full of computers that store and process data" },
      { word: "server", meaning: "a computer that provides data or services to other computers" },
      { word: "cooling", meaning: "making something colder" },
      { word: "rent", meaning: "pay to use something that belongs to someone else" },
      { word: "provider", meaning: "a company that supplies a service" },
      { word: "share", meaning: "here: a part of a total amount" },
    ],
    grammar: {
      point: "had to for past obligation",
      explanation: "We use had to + verb for things that were necessary in the past.",
      examples: [
        "In the past, a company had to buy its own servers.",
        "We had to wait an hour for the train.",
        "I had to reset my password yesterday.",
      ],
    },
    questions: [
      {
        question: "What is the cloud made of?",
        options: ["Data centres full of servers", "Satellites in the sky", "Water vapour"],
        answer: 0,
      },
      {
        question: "Why do companies rent computing power?",
        options: ["It is always free", "They pay only for what they use", "It doesn't need electricity"],
        answer: 1,
      },
      {
        question: "What is the truth behind the joke “It's just someone else's computer”?",
        options: ["The cloud is fake", "Clouds are made of water", "You are trusting another company with your data"],
        answer: 2,
      },
    ],
    think: "What would you lose if your cloud account disappeared tomorrow? Is there anything you should keep a second copy of?",
  },
  {
    id: "read-000022",
    title: "Rhythm: why we can't stop tapping our feet",
    topic: "Music",
    summary: "You hear a beat and your foot starts moving before you decide anything. Few animals can do this. Why can we?",
    blocks: [
      {
        type: "p",
        text: "Put on a song with a strong beat and watch the people around you. Someone taps a finger. Someone nods. A small child starts bouncing. Most of them didn't decide to move. Their bodies just joined in.",
      },
      { type: "h", text: "Finding the beat" },
      {
        type: "p",
        text: "To tap along, your brain does something clever. It doesn't just react to each sound, or you would always be a little late. It predicts when the next beat will come and prepares your body for that moment. Brain scans show that parts of the brain that control movement become active when we listen to rhythm, even when we sit still.",
      },
      { type: "h", text: "A rare talent" },
      {
        type: "p",
        text: "For a long time, scientists thought only humans could move to a beat. Then, in 2009, researchers studied Snowball, a cockatoo who had become famous online for dancing. When they changed the speed of the music, Snowball changed his dancing to match it.",
      },
      { type: "img", text: "A sulphur-crested cockatoo, the same kind of bird as Snowball." },
      {
        type: "p",
        text: "Why did humans develop rhythm? One idea is that it helps groups work together. Think of people rowing a boat or singing while they pull a rope. Studies suggest that people who move in time together feel more connected afterwards. So when your foot starts tapping, let it. You are joining one of the oldest group activities humans have.",
      },
    ],
    words: [
      { word: "tap", meaning: "hit something gently and quickly" },
      { word: "nod", meaning: "move your head up and down" },
      { word: "beat", meaning: "the regular rhythm in music" },
      { word: "react", meaning: "do something because something has happened" },
      { word: "match", meaning: "be the same as something" },
      { word: "row", meaning: "move a boat through water using long poles called oars" },
    ],
    grammar: {
      point: "the past perfect for an earlier past",
      explanation: "We use had + past participle for something that happened before another past moment.",
      examples: [
        "Snowball had become famous online before the study.",
        "By the time the song ended, everyone had started dancing.",
        "I had heard the song before, so I knew the words.",
      ],
    },
    questions: [
      {
        question: "Why aren't we late when we tap along to music?",
        options: ["The brain predicts the next beat", "Music is always slow", "We only tap after the song ends"],
        answer: 0,
      },
      {
        question: "What was special about Snowball?",
        options: ["He could sing pop songs", "He changed his dancing when the music changed speed", "He played the drums"],
        answer: 1,
      },
      {
        question: "According to one idea, why did humans develop rhythm?",
        options: ["To sleep better", "To scare animals", "To help groups work together"],
        answer: 2,
      },
    ],
    think: "When do you move to music without thinking? How do you feel when you do something in rhythm with other people?",
  },
  {
    id: "read-000023",
    title: "Is happiness the goal of life? Aristotle's answer",
    topic: "Philosophy",
    summary: "For Aristotle, happiness was not a feeling you have on a good day. It was something you build over a whole life.",
    blocks: [
      {
        type: "p",
        text: "Ask people what they want most in life and many will say: to be happy. More than 2,300 years ago, the Greek philosopher Aristotle thought carefully about what that means. His answer is still one of the most interesting ever given.",
      },
      { type: "h", text: "A way of living" },
      {
        type: "p",
        text: "Aristotle's word was eudaimonia. It is often translated as “happiness”, but “flourishing” or “living well” is closer. For him, it was not a feeling that comes and goes. It was the quality of a whole life. He wrote that one swallow, a kind of bird, does not make a summer. In the same way, one good day does not make a happy life.",
      },
      { type: "img", text: "Plato and Aristotle in the middle of Raphael's painting The School of Athens." },
      { type: "h", text: "Virtues are habits" },
      {
        type: "p",
        text: "A good life, Aristotle said, needs virtues: qualities like courage, honesty and patience. We are not born with them. We build them by practice, like a skill. You become brave by doing brave things. At first it is hard. With time, it becomes part of who you are.",
      },
      {
        type: "p",
        text: "He also believed we can't flourish alone. A good life needs good friends, people who care about each other's good. Modern psychology often agrees: close relationships and meaningful work make people more satisfied than money alone. You can't buy happiness, Aristotle would say, but you can build it, one day at a time.",
      },
    ],
    words: [
      { word: "flourish", meaning: "grow and develop well" },
      { word: "translate", meaning: "change words into another language" },
      { word: "quality", meaning: "here: how good or bad something is" },
      { word: "virtue", meaning: "a good quality in a person's character" },
      { word: "patience", meaning: "being able to wait calmly" },
      { word: "satisfied", meaning: "pleased because you have what you need" },
    ],
    grammar: {
      point: "by + -ing for how something is done",
      explanation: "We use by + verb-ing to say how something happens or how someone does something.",
      examples: ["You become brave by doing brave things.", "We build virtues by practising them.", "I improved my English by reading every day."],
    },
    questions: [
      {
        question: "What did Aristotle mean by eudaimonia?",
        options: ["A good feeling after a meal", "Flourishing over a whole life", "Having a lot of money"],
        answer: 1,
      },
      {
        question: "How do we get virtues, according to Aristotle?",
        options: ["By practising them until they become habits", "We are born with them", "By reading about them"],
        answer: 0,
      },
      {
        question: "What does a good life need, besides virtues?",
        options: ["A big house", "Fame", "Good friends"],
        answer: 2,
      },
    ],
    think: "Which virtue would you most like to build? What is one small action you can practise this week?",
  },
  {
    id: "read-000024",
    title: "The mental game: what athletes know about pressure",
    topic: "Sports",
    summary: "Top athletes are not people who feel no pressure. They are people who have learned what to do with it.",
    blocks: [
      {
        type: "p",
        text: "A football player has scored hundreds of penalties in training. Then, in a big final, the ball goes wide. A tennis player who serves perfectly all season suddenly can't get the ball in. We call this choking: doing badly because of pressure. It happens in exams and job interviews too.",
      },
      { type: "h", text: "Why pressure makes us worse" },
      {
        type: "p",
        text: "The psychologist Sian Beilock studied this. When we know a skill well, it becomes automatic. Under pressure, we start thinking about every small movement. That breaks the automatic system, like thinking about every step while walking downstairs. Worry also fills our working memory, so less is left for the task.",
      },
      { type: "h", text: "What athletes do" },
      {
        type: "p",
        text: "Top athletes use simple tools. The first is a routine: bounce the ball three times, breathe out, look at the target. It keeps the mind busy with familiar steps. The second is slow breathing, which calms the body. The third is focusing on the next action, not the final result.",
      },
      {
        type: "p",
        text: "There is also a surprising trick. In a study at Harvard, people who said “I am excited” before singing or speaking in public did better than people who said “I am calm”. Nervousness and excitement feel almost the same in the body. Calling it excitement uses the energy instead of fighting it. Try it before your next exam.",
      },
    ],
    words: [
      { word: "penalty", meaning: "here: a free shot at goal in football" },
      { word: "choke", meaning: "here: do badly because of pressure" },
      { word: "automatic", meaning: "done without thinking" },
      { word: "routine", meaning: "a fixed series of actions you do regularly" },
      { word: "familiar", meaning: "known well" },
      { word: "nervousness", meaning: "a worried feeling before something important" },
    ],
    grammar: {
      point: "instead of + -ing",
      explanation: "We use instead of + verb-ing to say that one action replaces another.",
      examples: [
        "Calling it excitement uses the energy instead of fighting it.",
        "Instead of thinking about winning, think about the next action.",
        "Instead of watching TV, I went for a walk.",
      ],
    },
    questions: [
      {
        question: "Why can pressure make a skilled player worse?",
        options: ["They start thinking about every movement", "They forget the rules", "They get tired faster"],
        answer: 0,
      },
      {
        question: "What does a routine do?",
        options: ["Makes the game longer", "Keeps the mind busy with familiar steps", "Confuses the other player"],
        answer: 1,
      },
      {
        question: "What did the Harvard study find?",
        options: ["Saying “I am calm” worked best", "Nobody felt nervous", "Saying “I am excited” helped people do better"],
        answer: 2,
      },
    ],
    think: "When do you feel the most pressure? Write a short routine of two or three steps you could use next time.",
  },
  {
    id: "read-000025",
    title: "Why simple code beats clever code",
    topic: "Programming",
    summary: "Clever code feels good to write. Simple code is what the next person, maybe you in six months, will thank you for.",
    blocks: [
      {
        type: "p",
        text: "Every programmer has done it. You solve a problem in one short, smart line instead of ten ordinary ones. You feel clever. Six months later, you open the file to fix a bug, read your smart line and have no idea what it does.",
      },
      { type: "h", text: "Code is read more than it is written" },
      {
        type: "p",
        text: "A program is written once but read many times: when teammates check it, when someone fixes a bug, when a new person joins. So the most important reader of your code is not the computer. It is the human who comes next.",
      },
      {
        type: "p",
        text: "Brian Kernighan, a pioneer of the C language, made a famous joke: debugging is twice as hard as writing code, so if you write code as cleverly as you can, you are not smart enough to debug it.",
      },
      { type: "h", text: "What simple looks like" },
      {
        type: "p",
        text: "Simple doesn't mean short. It means easy to understand. Use clear names: “daysUntilDelivery” explains itself, “d” doesn't. Give each function one job. Avoid surprises: a function called “getPrice” shouldn't change the price.",
      },
      {
        type: "p",
        text: "Simple code is hard because it needs more thinking, not less. The first solution is often messy. Making it clean means understanding the problem deeply. The same is true for emails and explanations. Clever impresses people for a moment. Clear helps them every day.",
      },
    ],
    words: [
      { word: "ordinary", meaning: "normal; not special" },
      { word: "teammate", meaning: "a person in the same team as you" },
      { word: "pioneer", meaning: "one of the first people to do something" },
      { word: "function", meaning: "here: a named piece of code that does one job" },
      { word: "messy", meaning: "untidy; not organised" },
      { word: "impress", meaning: "make people admire you" },
    ],
    grammar: {
      point: "as + adjective / adverb + as",
      explanation: "We use as … as to compare two things that are equal, or with “twice” to say how many times more.",
      examples: [
        "Debugging is twice as hard as writing code.",
        "If you write code as cleverly as you can, you can't debug it.",
        "This version is as fast as the old one.",
      ],
    },
    questions: [
      {
        question: "Who is the most important reader of your code, according to the article?",
        options: ["The computer", "The next human who reads it", "Your manager"],
        answer: 1,
      },
      {
        question: "What does “simple” mean here?",
        options: ["Easy to understand", "As short as possible", "Written very quickly"],
        answer: 0,
      },
      {
        question: "Why is simple code hard to write?",
        options: ["Computers don't like it", "It is always slower", "It needs a deep understanding of the problem"],
        answer: 2,
      },
    ],
    think: "Think of something you explained recently, in code or in life. How could you make it simpler for the next person?",
  },
  {
    id: "read-000026",
    title: "Who is responsible when AI makes a mistake?",
    topic: "AI",
    summary: "When a person makes a mistake, we know who to blame. When an AI makes one, the answer is much less clear.",
    blocks: [
      {
        type: "p",
        text: "In 2018, a self-driving test car in Arizona hit and killed a person who was crossing the road at night. A safety driver was inside but was looking at a phone. The software had seen the person but didn't decide to stop in time.",
      },
      { type: "h", text: "The responsibility gap" },
      {
        type: "p",
        text: "So who was responsible? The safety driver? The company? The engineers? In the end, the driver was charged in court, but many people felt this answer was too simple.",
      },
      {
        type: "p",
        text: "Philosophers call this the responsibility gap. AI systems learn from data, so nobody writes every decision directly. The developers didn't choose the mistake. The user didn't fully understand the system. Everyone did something, but nobody seems fully responsible.",
      },
      { type: "h", text: "Possible answers" },
      {
        type: "p",
        text: "One answer is to make the company pay, as with other products. If a car's brakes fail, the car company is responsible. Another answer is to keep a human “in the loop” to approve important decisions. But when a machine is right 99 percent of the time, people stop paying attention.",
      },
      {
        type: "p",
        text: "Governments are writing new rules. The European Union's AI Act, for example, sets stricter rules for AI used in hiring, medicine and policing. One idea is gaining support: a machine can't be responsible, because it can't be punished or feel regret. Responsibility must stay with humans.",
      },
    ],
    words: [
      { word: "blame", meaning: "say that someone is responsible for something bad" },
      { word: "charge", meaning: "here: officially accuse someone of a crime" },
      { word: "gap", meaning: "an empty space between two things" },
      { word: "approve", meaning: "officially agree to something" },
      { word: "strict", meaning: "with rules that must be obeyed" },
      { word: "regret", meaning: "a feeling of being sorry about something you did" },
    ],
    grammar: {
      point: "must for strong obligation",
      explanation: "We use must + verb when something is necessary or required.",
      examples: ["Responsibility must stay with humans.", "Drivers must watch the road.", "You must check important decisions yourself."],
    },
    questions: [
      {
        question: "What is the responsibility gap?",
        options: ["Nobody seems fully responsible for an AI mistake", "A gap in a road", "A missing part of the software"],
        answer: 0,
      },
      {
        question: "What is the problem with keeping a human “in the loop”?",
        options: ["Humans are too expensive", "People stop paying attention when a machine is usually right", "Humans can't use computers"],
        answer: 1,
      },
      {
        question: "Why, according to the article, can a machine not be responsible?",
        options: ["It is too fast", "It is too expensive", "It can't be punished or feel regret"],
        answer: 2,
      },
    ],
    think: "If an AI doctor made a wrong diagnosis, who do you think should be responsible? Explain your reason.",
  },
  {
    id: "read-000027",
    title: "Pho, ramen, pasta: why every culture has noodles",
    topic: "Cooking",
    summary: "From Hanoi to Tokyo to Rome, people love long strips of dough. The history of noodles is a story of grain, travel and comfort.",
    blocks: [
      {
        type: "p",
        text: "A bowl of pho in Hanoi. A plate of spaghetti in Rome. Ramen in a small shop in Tokyo. Very different meals, but they share something simple: long strips of dough cooked in water.",
      },
      { type: "h", text: "The oldest noodles" },
      {
        type: "p",
        text: "In 2005, archaeologists in north-west China found an upside-down bowl at a site called Lajia. Under it were thin yellow noodles about 4,000 years old, made from a grain called millet. There is a popular story that Marco Polo brought noodles from China to Italy. It is almost certainly a myth. Different cultures seem to have invented noodles on their own.",
      },
      { type: "h", text: "Why noodles make sense" },
      {
        type: "p",
        text: "The reason is practical. Grains were the main food for early farmers, but grain is hard and dry. Grind it into flour, add water and shape it. Noodles cook quickly, which saves fuel. They can be dried and stored for months. They are cheap and go with almost anything.",
      },
      { type: "img", text: "Ramen came to Japan with Chinese cooks and became popular in the 20th century." },
      {
        type: "p",
        text: "Noodles also travel with people. Ramen came to Japan from China. Pho appeared in northern Vietnam in the early twentieth century, at a time of contact between cultures. When you eat a bowl of noodles, you are tasting thousands of years of farming, travel and invention.",
      },
    ],
    words: [
      { word: "strip", meaning: "a long, narrow piece of something" },
      { word: "dough", meaning: "a mix of flour and water used to make bread or noodles" },
      { word: "archaeologist", meaning: "a scientist who studies old objects to learn about the past" },
      { word: "myth", meaning: "a story many people believe that is not true" },
      { word: "grind", meaning: "crush something into very small pieces or powder" },
      { word: "store", meaning: "keep something to use later" },
    ],
    grammar: {
      point: "the past simple passive (was / were + past participle)",
      explanation: "We use the past passive to say what happened to something in the past.",
      examples: ["The noodles were made from millet.", "The bowl was found in 2005.", "Instant ramen was invented in Japan."],
    },
    questions: [
      {
        question: "What did archaeologists find at Lajia?",
        options: ["Noodles about 4,000 years old", "Marco Polo's diary", "The first pizza"],
        answer: 0,
      },
      {
        question: "What does the article say about the Marco Polo story?",
        options: ["It is completely true", "It is almost certainly a myth", "It happened in Japan"],
        answer: 1,
      },
      {
        question: "Which is NOT a reason given for why noodles make sense?",
        options: ["They cook quickly", "They can be stored for months", "They always taste very strong"],
        answer: 2,
      },
    ],
    think: "What is your favourite noodle dish? What do you know about where it comes from?",
  },
  {
    id: "read-000028",
    title: "Freedom of speech: where are the limits?",
    topic: "Politics",
    summary: "Most people agree that free speech matters. The hard part is deciding what, if anything, should not be allowed.",
    blocks: [
      {
        type: "p",
        text: "Almost everyone supports freedom of speech, at least for opinions they agree with. The real test comes with words we find wrong or offensive. Should people be free to say them?",
      },
      { type: "h", text: "Why free speech matters" },
      {
        type: "p",
        text: "In 1859, the English philosopher John Stuart Mill wrote a book called On Liberty. He said that if an unpopular opinion is right, silencing it means we lose the truth. Even if it is wrong, answering it helps us understand why we believe what we believe.",
      },
      {
        type: "p",
        text: "There is also a practical reason. Free speech lets citizens criticise their leaders. Without it, a government can hide its mistakes.",
      },
      { type: "h", text: "Where lines are drawn" },
      {
        type: "p",
        text: "Still, almost no country allows all speech. Mill argued that the only good reason to limit freedom is to prevent harm to others. So threats, fraud and lies that damage someone's reputation are usually illegal. Beyond that, countries differ a lot. The United States protects even very offensive speech, as long as it doesn't directly cause immediate harm. Germany bans some Nazi propaganda because of its history.",
      },
      {
        type: "p",
        text: "Social media adds a new problem: private companies now make many of the rules. Perhaps the most useful question is not “Is this speech good or bad?” but “Who decides and how?” And free speech also depends on us: on listening to people we disagree with.",
      },
    ],
    words: [
      { word: "offensive", meaning: "rude or insulting; making people upset" },
      { word: "silence", meaning: "here: stop someone from speaking" },
      { word: "criticise", meaning: "say what is wrong with someone or something" },
      { word: "threat", meaning: "saying you will hurt someone" },
      { word: "reputation", meaning: "what people think about someone" },
      { word: "ban", meaning: "officially not allow something" },
    ],
    grammar: {
      point: "as long as for conditions",
      explanation: "We use as long as to mean “only if”.",
      examples: [
        "The US protects offensive speech, as long as it doesn't directly cause immediate harm.",
        "You can borrow my bike as long as you bring it back today.",
        "Speak freely as long as you respect others.",
      ],
    },
    questions: [
      {
        question: "Why did Mill say we should hear even wrong opinions?",
        options: ["Answering them helps us understand our own beliefs", "Wrong opinions are always funny", "The law says so"],
        answer: 0,
      },
      {
        question: "Which kind of speech is usually illegal?",
        options: ["Criticising the weather", "Threats", "Disagreeing with a friend"],
        answer: 1,
      },
      {
        question: "What question does the article suggest is most useful?",
        options: ["Is this speech popular?", "Is this speech long?", "Who decides and how?"],
        answer: 2,
      },
    ],
    think:
      "Where would you draw the line on free speech? Give one example of speech that should be allowed even if it offends people and one that should not.",
  },
  {
    id: "read-000029",
    title: "How a song gets stuck in your head",
    topic: "Music",
    summary: "Almost everyone has had a song playing in their head for hours. Scientists call it an earworm.",
    blocks: [
      {
        type: "p",
        text: "You hear ten seconds of a song in a shop. Three hours later, it is still playing in your head. You don't even like it. This is called an earworm, from the German word Ohrwurm. Most people get one at least once a week.",
      },
      { type: "h", text: "What makes a song sticky?" },
      {
        type: "p",
        text: "In 2016, researchers in the UK led by Kelly Jakubowski compared songs that often get stuck with similar songs that don't. The earworms were usually quite fast, with a melody that is easy to follow. But they also had something unusual, like a surprising jump, that made them stand out. Repetition matters too. The more you hear a song, the easier it is for your brain to replay it.",
      },
      {
        type: "p",
        text: "Usually we only remember a small part, like the chorus. One idea is that the brain treats it like an unfinished task and keeps trying to complete it. Earworms also come when the mind isn't busy: walking, showering or washing dishes.",
      },
      { type: "h", text: "How to get rid of one" },
      {
        type: "p",
        text: "Try listening to the whole song to the end. Or give your mind a task that is just difficult enough, like a puzzle. Too easy and the song comes back. A study at the University of Reading found that chewing gum can also help.",
      },
      {
        type: "p",
        text: "Earworms can be annoying, but they show something amazing: your brain can play a song perfectly, with no headphones at all.",
      },
    ],
    words: [
      { word: "stuck", meaning: "unable to move or get out" },
      { word: "melody", meaning: "the main tune of a song" },
      { word: "stand out", meaning: "be easy to notice because it is different" },
      { word: "repetition", meaning: "doing or hearing something again and again" },
      { word: "replay", meaning: "play again" },
      { word: "get rid of", meaning: "make something go away" },
    ],
    grammar: {
      point: "too + adjective / adjective + enough",
      explanation: "Too means more than is good. Enough means as much as is needed. Enough comes after the adjective.",
      examples: [
        "Give your mind a task that is just difficult enough.",
        "Too easy and the song comes back.",
        "The text was too long to read in one evening.",
      ],
    },
    questions: [
      {
        question: "Where does the word earworm come from?",
        options: ["A German word", "A famous song", "A medical name"],
        answer: 0,
      },
      {
        question: "What did the 2016 study find about earworms?",
        options: ["They are always slow and sad", "They are easy to follow but have something unusual", "They have no chorus"],
        answer: 1,
      },
      {
        question: "Which is a trick that may help stop an earworm?",
        options: ["Hear only the first second", "Sit in a silent room doing nothing", "Listen to the whole song to the end"],
        answer: 2,
      },
    ],
    think: "Which song gets stuck in your head most often? Using the article, explain why it might be so sticky.",
  },
  {
    id: "read-000030",
    title: "Moneyball: how data changed sport",
    topic: "Sports",
    summary: "A baseball team with little money used numbers to compete with the rich teams. Their idea spread to almost every sport.",
    blocks: [
      {
        type: "p",
        text: "In 2002, the Oakland Athletics, an American baseball team, had a problem. They had about a third of the money of the richest teams. They couldn't buy the big stars. Their general manager, Billy Beane, decided to think differently.",
      },
      { type: "h", text: "Finding what others missed" },
      {
        type: "p",
        text: "For a long time, scouts chose players mainly by watching them and trusting their experience. Beane's team studied the data instead, to find which skills really helped win games. One finding was simple: getting on base, by any method, was very valuable. Other teams didn't value it much, so players with this skill were cheap. Oakland signed them.",
      },
      {
        type: "p",
        text: "That season, Oakland won twenty games in a row, a record in its league at the time and reached the playoffs. The journalist Michael Lewis wrote a book about it, Moneyball, which later became a film.",
      },
      { type: "h", text: "The idea spreads" },
      {
        type: "p",
        text: "Soon almost every team hired data analysts. In basketball, data showed that three-point shots were worth more on average than many long two-point shots, so teams took more of them. Football clubs use “expected goals” to judge how good each chance was.",
      },
      {
        type: "p",
        text: "Data has limits. Team spirit and calm under pressure are hard to measure. But the lesson goes beyond sport: asking “What does the evidence show?” can reveal value others miss. The best results often come from data and human judgement together.",
      },
    ],
    words: [
      { word: "general manager", meaning: "the person who runs a sports team's business" },
      { word: "scout", meaning: "here: a person whose job is to find good players" },
      { word: "in a row", meaning: "one after another, without a break" },
      { word: "analyst", meaning: "a person who studies data to find useful information" },
      { word: "measure", meaning: "find the size or amount of something" },
      { word: "judgement", meaning: "the ability to make good decisions" },
    ],
    grammar: {
      point: "used to and the past simple",
      explanation: "We use used to for past habits that are not true now and the past simple for finished events.",
      examples: [
        "Scouts used to choose players mainly by watching them.",
        "Oakland won twenty games in a row.",
        "Teams didn't value that skill much at the time.",
      ],
    },
    questions: [
      {
        question: "What was Oakland's problem in 2002?",
        options: ["They had much less money than the richest teams", "They had no stadium", "Their players were too famous"],
        answer: 0,
      },
      {
        question: "Why were players good at getting on base cheap?",
        options: ["They were all very old", "Other teams didn't value that skill much", "They didn't want to play"],
        answer: 1,
      },
      {
        question: "What is the article's final lesson?",
        options: ["Only numbers matter", "Only instinct matters", "Combine data with human judgement"],
        answer: 2,
      },
    ],
    think: "Think of a decision you usually make by habit. What data or evidence could help you make it better?",
  },
];
