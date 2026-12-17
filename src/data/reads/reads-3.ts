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
        text: "You take a photo on your phone, lose the phone and buy a new one. Your photos are still there. Your emails, documents and music follow you from device to device. We say they are “in the cloud”. The word makes it sound soft, light and somewhere above us. The reality is much more solid.",
      },
      { type: "h", text: "Buildings full of computers" },
      {
        type: "p",
        text: "The cloud is made of data centres: enormous buildings, sometimes as big as several football pitches, filled with rows and rows of computers called servers. They run all day and night. They need huge amounts of electricity, plus powerful cooling systems, because thousands of computers in one room get very hot. Some companies build data centres in cold countries or near rivers and the sea to help cool them.",
      },
      {
        type: "p",
        text: "When you save a photo “to the cloud”, your phone sends it over the internet to one of these buildings. Usually, copies are saved in several places, so that if one computer breaks, or even one whole building has a problem, your photo is not lost.",
      },
      { type: "h", text: "Renting instead of owning" },
      {
        type: "p",
        text: "The cloud changed how companies work too. In the past, a company that wanted a website had to buy its own servers, put them in a room and pay people to look after them. If the website suddenly became popular, the servers couldn't handle it. Today, most companies rent computing power from big cloud providers, like Amazon, Microsoft and Google and pay only for what they use. If ten times more customers arrive, they can rent ten times more power in minutes.",
      },
      {
        type: "p",
        text: "This is a bit like electricity. A hundred years ago, some factories had their own power stations. Today, almost everyone just plugs into the grid and pays the bill. Cloud computing made computers into something you can plug into in the same way.",
      },
      { type: "h", text: "Someone else's computer" },
      {
        type: "p",
        text: "Programmers have a famous joke: “There is no cloud. It's just someone else's computer.” The joke contains an important truth. When your data is in the cloud, you are trusting someone else to keep it safe and private and not to lose it. Usually they do a very good job, often better than we could at home. But a company can change its prices, close your account or have a technical failure. When a large cloud provider has problems, thousands of websites and apps can stop working at the same time.",
      },
      {
        type: "p",
        text: "There is also the environment to think about. Data centres use a significant share of the world's electricity and AI is making that number grow quickly. Many companies are trying to use more renewable energy, but the cloud is not as light as its name.",
      },
      {
        type: "p",
        text: "None of this means we should stop using it. The cloud is useful and convenient. It just helps to remember what it really is: real machines, in real buildings, owned by real companies.",
      },
    ],
    words: [
      { word: "data centre", meaning: "a building full of computers that store and process data" },
      { word: "server", meaning: "a computer that provides data or services to other computers" },
      { word: "cooling", meaning: "making something colder" },
      { word: "rent", meaning: "pay to use something that belongs to someone else" },
      { word: "provider", meaning: "a company that supplies a service" },
      { word: "grid", meaning: "the network that brings electricity to buildings" },
      { word: "significant", meaning: "large or important enough to notice" },
      { word: "renewable energy", meaning: "energy from sources that don't run out, like sun and wind" },
    ],
    grammar: {
      point: "used to and had to for the past",
      explanation: "We use had to for things that were necessary in the past. Used to is for past habits or states that are not true now.",
      examples: [
        "A company had to buy its own servers.",
        "Some factories used to have their own power stations.",
        "I used to keep all my photos on a hard drive.",
      ],
    },
    questions: [
      {
        question: "What is the cloud made of?",
        options: ["Data centres full of servers", "Satellites in the sky", "Water vapour"],
        answer: 0,
      },
      {
        question: "Why do companies rent cloud computing?",
        options: ["It is always free", "They can pay only for what they use and grow quickly", "It doesn't need electricity"],
        answer: 1,
      },
      {
        question: "What is the truth behind the joke “It's just someone else's computer”?",
        options: ["The cloud is fake", "Clouds are made of computers", "You are trusting another company with your data"],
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
        text: "Put on a song with a strong beat and watch the people around you. Someone taps a finger. Someone nods their head. A small child starts bouncing. Most of them didn't decide to move. Their bodies just joined in. This ability seems so normal that we rarely think about it. But it is actually quite special.",
      },
      { type: "h", text: "Finding the beat" },
      {
        type: "p",
        text: "To tap along to music, your brain has to do something clever. It doesn't just react to each sound. If it did, you would always be a little late. Instead, it predicts when the next beat will come and prepares your body to move at exactly that moment. Scientists call this beat synchronisation. Brain scans show that when we listen to rhythmic music, even sitting completely still, areas of the brain that control movement become active. Listening and moving are closely connected.",
      },
      { type: "h", text: "A rare talent in nature" },
      {
        type: "p",
        text: "For a long time, scientists thought only humans could move to a beat. Our closest relatives, chimpanzees, show very little of this ability. Then, in 2009, researchers studied a cockatoo called Snowball, who had become famous online for dancing to pop songs. When they changed the speed of the music, Snowball changed his dancing to match it. Since then, a few other animals, like some parrots and a sea lion, have shown similar skills.",
      },
      {
        type: "p",
        text: "Interestingly, many of these animals are also good at copying sounds. One theory is that the brain connections needed for learning new sounds, like learning to speak, also help with moving to a beat. Humans are champions at both.",
      },
      { type: "h", text: "Why rhythm matters to us" },
      {
        type: "p",
        text: "Why would humans develop this skill? One popular idea is that rhythm helps groups work together. Think of people rowing a boat, soldiers marching or workers singing while they pull a heavy rope. A shared beat helps everyone move at the same time. Studies suggest that people who move in time together, even just tapping, later feel more connected and are more likely to help each other.",
      },
      {
        type: "p",
        text: "Rhythm also helps memory and learning. Children learn songs and rhymes long before they can read. Many people still use a little song to remember the alphabet or the days of the week. Some therapists even use rhythm to help people walk again after an illness, because a regular beat gives the body something to follow.",
      },
      {
        type: "p",
        text: "So the next time your foot starts tapping on its own, don't stop it. Your brain is doing a complex job of prediction and your body is joining in one of the oldest group activities humans have: moving together to the same beat.",
      },
    ],
    words: [
      { word: "tap", meaning: "hit something gently and quickly" },
      { word: "nod", meaning: "move your head up and down" },
      { word: "bounce", meaning: "move up and down like a ball" },
      { word: "beat", meaning: "the regular rhythm in music" },
      { word: "synchronisation", meaning: "making things happen at exactly the same time" },
      { word: "match", meaning: "be the same as something" },
      { word: "row", meaning: "move a boat through water using long poles called oars" },
      { word: "complex", meaning: "with many parts; difficult" },
    ],
    grammar: {
      point: "the present perfect for experiences up to now",
      explanation: "We use have / has + past participle for things that happened at some time before now, when the exact time is not important.",
      examples: ["A few other animals have shown similar skills.", "Snowball had become famous online.", "Have you ever danced in public?"],
    },
    questions: [
      {
        question: "Why don't we tap late if the brain is involved?",
        options: ["Because the brain predicts the next beat", "Because music is always slow", "Because we only tap after the song ends"],
        answer: 0,
      },
      {
        question: "What was special about Snowball the cockatoo?",
        options: ["He could sing pop songs", "He changed his dancing when the music changed speed", "He was the first animal to play drums"],
        answer: 1,
      },
      {
        question: "According to one popular idea, why did humans develop rhythm?",
        options: ["To sleep better", "To scare animals", "To help groups move and work together"],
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
        text: "Ask people what they want most in life and many will say: to be happy. But what does that mean? A nice meal? Lots of money? A day with no problems? More than 2,300 years ago, the Greek philosopher Aristotle thought very carefully about this question. His answer is still one of the most interesting ever given.",
      },
      { type: "h", text: "Not a feeling, but a way of living" },
      {
        type: "p",
        text: "Aristotle agreed that everyone wants happiness. The Greek word he used was eudaimonia. It is often translated as “happiness”, but a better translation might be “flourishing” or “living well”. For Aristotle, it was not a good feeling that comes and goes. It was the quality of a whole life. He wrote that one swallow, a kind of bird, does not make a summer. In the same way, one good day does not make a happy life.",
      },
      {
        type: "p",
        text: "So what makes a life flourish? Aristotle asked what is special about humans. Plants grow. Animals feel. Humans can think and choose. So a good human life, he said, is one where we use those abilities well: thinking clearly and acting well, again and again, over many years.",
      },
      { type: "h", text: "Virtues are habits" },
      {
        type: "p",
        text: "Acting well means having virtues: good qualities like courage, honesty, generosity and patience. Aristotle had an important idea about them. We are not born with virtues and we don't get them by reading about them. We build them by practice, like a skill. You become brave by doing brave things and generous by giving. At first it is hard. With practice, it becomes part of who you are.",
      },
      {
        type: "p",
        text: "He also said that a virtue is usually a middle point between two extremes. Courage is between being a coward and being reckless. Generosity is between being mean with money and throwing it away. Finding the middle is not about rules. It takes judgement, which also grows with experience.",
      },
      { type: "h", text: "We can't flourish alone" },
      {
        type: "p",
        text: "Aristotle believed humans are social animals. A good life needs good friends. He wrote a lot about friendship and said the best kind is not based on usefulness or fun, but on caring about each other's good. He also admitted that luck matters. Health, enough money and a safe community make flourishing much easier. Happiness is not completely in our hands.",
      },
      {
        type: "p",
        text: "Modern psychology often agrees with him. Researchers find that close relationships, meaningful work and growing skills make people more satisfied with life than money or pleasure alone. Aristotle's message is both demanding and hopeful. You can't simply buy happiness or find it in one moment. But you can build it, slowly, through the person you choose to become every day.",
      },
    ],
    words: [
      { word: "flourish", meaning: "grow and develop well" },
      { word: "translate", meaning: "change words into another language" },
      { word: "virtue", meaning: "a good quality in a person's character" },
      { word: "generosity", meaning: "being happy to give to others" },
      { word: "extreme", meaning: "very far from the middle; too much or too little" },
      { word: "coward", meaning: "a person who is not brave" },
      { word: "reckless", meaning: "not thinking about danger" },
      { word: "judgement", meaning: "the ability to make good decisions" },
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
        options: ["By practising them until they become habits", "We are born with them", "By reading books about them"],
        answer: 0,
      },
      {
        question: "Where is courage, in Aristotle's idea of the middle point?",
        options: ["Above recklessness", "The same as cowardice", "Between being a coward and being reckless"],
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
        text: "A football player has scored hundreds of penalties in training. Then, in the final of a big tournament, with the whole country watching, the ball goes wide. A tennis player who serves perfectly all season suddenly can't get the ball in. We call this choking: performing badly because of pressure. And it doesn't only happen in sport. It happens in exams, job interviews and presentations.",
      },
      { type: "h", text: "Why pressure makes us worse" },
      {
        type: "p",
        text: "One explanation comes from research by the psychologist Sian Beilock. When we learn a skill well, like riding a bike or hitting a ball, it becomes automatic. We don't need to think about each movement. Under pressure, we often start paying attention to every detail. “Keep my elbow straight. Look at the ball. Not too hard.” This sounds helpful, but it actually interrupts the automatic system. It is like thinking about every step while walking down stairs. You are more likely to fall.",
      },
      {
        type: "p",
        text: "Worry also takes up space in our working memory, the part of the mind we use to hold information and solve problems. If half of it is busy with “What if I fail?”, there is less left for the task itself.",
      },
      { type: "h", text: "What athletes do about it" },
      {
        type: "p",
        text: "Top athletes use several tools. The first is routine. Watch a basketball player before a free throw or a tennis player before a serve. They often do the same things every time: bounce the ball three times, breathe out, look at the target. A routine keeps the mind busy with familiar steps and stops it from wandering into worry.",
      },
      {
        type: "p",
        text: "The second is breathing. Slow breathing, especially long breaths out, calms the body's stress system. Many athletes practise it on purpose, not only in difficult moments.",
      },
      {
        type: "p",
        text: "The third is focusing on the process, not the result. Instead of thinking “I must win this point”, they think about the next small action they can control. This is very close to the old Stoic idea of focusing on what is up to you.",
      },
      { type: "h", text: "Nervous or excited?" },
      {
        type: "p",
        text: "Here is a surprising trick. A study by Alison Wood Brooks at Harvard asked people to give a speech or sing in front of others. Some were told to say “I am calm”. Others were told to say “I am excited”. The “excited” group performed better. Nervousness and excitement feel almost the same in the body: fast heart, energy, butterflies. Trying to calm down fights against the body. Calling the feeling excitement uses it instead.",
      },
      {
        type: "p",
        text: "Pressure never disappears completely, not even for champions. The difference is that they expect it, practise for it and have a plan. You can do the same before your next exam or interview: build a short routine, breathe out slowly, focus on the next step and tell yourself you are excited.",
      },
    ],
    words: [
      { word: "penalty", meaning: "here: a free shot at goal in football" },
      { word: "tournament", meaning: "a competition with many teams or players" },
      { word: "choke", meaning: "here: do badly because of pressure" },
      { word: "automatic", meaning: "done without thinking" },
      { word: "interrupt", meaning: "stop something for a short time" },
      { word: "routine", meaning: "a fixed series of actions you do regularly" },
      { word: "wander", meaning: "here: move away from what you should think about" },
      { word: "butterflies", meaning: "here: a nervous feeling in your stomach" },
    ],
    grammar: {
      point: "instead of + -ing",
      explanation: "We use instead of + verb-ing to say that one action replaces another.",
      examples: [
        "Instead of thinking about winning, they think about the next action.",
        "Calling the feeling excitement uses it instead of fighting it.",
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
        options: ["People who said “I am calm” did best", "Nobody felt nervous", "People who said “I am excited” performed better"],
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
        text: "Every programmer has done it. You find a way to solve a problem in one short, smart line instead of ten ordinary ones. It feels great. You feel clever. Then, six months later, you open the file to fix a bug, read your smart line and have no idea what it does. The person who wrote it was you and even you can't understand it.",
      },
      { type: "h", text: "Code is read more than it is written" },
      {
        type: "p",
        text: "A program is written once, but it is read many times: when it is checked by teammates, when someone fixes a bug, when someone adds a new feature, when a new person joins the team. Experienced programmers often say that code is read much more often than it is written. So the most important reader of your code is not the computer. The computer will understand anything, if it is correct. The important reader is the human who comes next.",
      },
      {
        type: "p",
        text: "Brian Kernighan, one of the pioneers of the C programming language, said something many programmers love: debugging is twice as hard as writing the code in the first place, so if you write code as cleverly as you can, you are not smart enough to debug it. It is a joke, but it is also good advice.",
      },
      { type: "h", text: "What simple code looks like" },
      {
        type: "p",
        text: "Simple doesn't mean short. Simple code is code that is easy to understand. A few habits help. Use clear names. A variable called “d” could mean anything. A variable called “daysUntilDelivery” explains itself. Keep each function small and give it one job. A function called “sendEmail” should send an email, not also update the database and print a report.",
      },
      {
        type: "p",
        text: "Avoid surprises. If a function called “getPrice” also changes the price, someone will be very confused one day. Write the obvious solution first. If it turns out to be too slow, make it faster later, when you know exactly which part is the problem. Many programmers waste time making code fast in places where speed doesn't matter.",
      },
      { type: "h", text: "Why it is hard" },
      {
        type: "p",
        text: "If simple code is better, why doesn't everyone write it? Partly because it takes more thinking, not less. The first solution that comes to mind is often messy. Making it simple means understanding the problem deeply enough to see its clean shape. As the French writer Blaise Pascal once wrote at the end of a long letter, he would have written a shorter one if he had had more time.",
      },
      {
        type: "p",
        text: "This idea is useful outside programming too. A clear email, a simple explanation or an easy-to-follow plan is usually harder to create than a complicated one. But it saves everyone time later. Clever impresses people for a moment. Clear helps them every day.",
      },
    ],
    words: [
      { word: "ordinary", meaning: "normal; not special" },
      { word: "feature", meaning: "here: a part or function of an app" },
      { word: "pioneer", meaning: "one of the first people to do something" },
      { word: "function", meaning: "here: a named piece of code that does one job" },
      { word: "obvious", meaning: "easy to see or understand" },
      { word: "messy", meaning: "untidy; not organised" },
      { word: "waste", meaning: "use something badly, without a good result" },
      { word: "impress", meaning: "make people admire you" },
    ],
    grammar: {
      point: "the third conditional (if + had + past participle, would have + past participle)",
      explanation: "We use the third conditional to imagine a different past, which can't be changed now.",
      examples: [
        "He would have written a shorter letter if he had had more time.",
        "If I had used clear names, I would have found the bug faster.",
        "If we had tested it, the app wouldn't have crashed.",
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
        text: "In 2018, a self-driving test car hit and killed a woman who was crossing a road at night in Arizona, in the United States. It was one of the first deaths caused by a self-driving car. A safety driver was sitting inside but was looking at a phone. The car's software had detected the person on the road but did not correctly decide what it was seeing or that it needed to stop.",
      },
      {
        type: "p",
        text: "So who was responsible? The safety driver who wasn't watching? The company that built the software? The engineers who decided how it should react? The managers who turned off some safety features? In the end, the driver was charged in court. Many people felt that this answer was too simple.",
      },
      { type: "h", text: "The responsibility gap" },
      {
        type: "p",
        text: "Philosophers call this problem the responsibility gap. Normally, when something goes wrong, we look for a person who made a choice they shouldn't have. But AI systems learn from data. Nobody writes every decision directly. The developers didn't choose that mistake. The user didn't understand how the system worked. The company followed the law as it was. Everyone did something, but nobody seems fully responsible. The gap is the space between the harm and anyone we can clearly blame.",
      },
      { type: "h", text: "Different possible answers" },
      {
        type: "p",
        text: "One answer is to make the company responsible, like we do with other products. If a car's brakes are badly made and someone gets hurt, the car company must pay, even if no single engineer meant to do harm. Supporters say this encourages companies to test carefully. Critics worry it could slow down useful inventions.",
      },
      {
        type: "p",
        text: "Another answer is to keep a human “in the loop”: a person must check and approve important decisions, like a doctor checking an AI's diagnosis. But the Arizona case shows a problem. When a machine is right 99 percent of the time, people stop paying attention. The human becomes responsible without really being in control.",
      },
      {
        type: "p",
        text: "Governments are starting to write new rules. The European Union's AI Act, for example, sorts AI systems by risk. Systems used for things like hiring, medicine or the police must meet stricter rules about testing, records and human oversight. Other countries are taking different approaches.",
      },
      { type: "h", text: "Why this matters to everyone" },
      {
        type: "p",
        text: "AI already helps decide who gets a loan, which job applications are read and what medical results mean. When it gets something wrong, real people are affected. If nobody is responsible, nobody has a strong reason to fix the problem.",
      },
      {
        type: "p",
        text: "There is no perfect answer yet. But one principle is gaining support: a machine can't be responsible, because it can't be punished, feel regret or make things right. Responsibility must stay with humans. The hard part is deciding which humans and making sure they have real power to prevent harm, not just the blame when it happens.",
      },
    ],
    words: [
      { word: "detect", meaning: "notice or find something" },
      { word: "charge", meaning: "here: officially accuse someone of a crime" },
      { word: "gap", meaning: "an empty space between two things" },
      { word: "blame", meaning: "say that someone is responsible for something bad" },
      { word: "approve", meaning: "officially agree to something" },
      { word: "diagnosis", meaning: "a doctor's decision about what illness someone has" },
      { word: "oversight", meaning: "watching and checking that something is done correctly" },
      { word: "regret", meaning: "a feeling of being sorry about something you did" },
    ],
    grammar: {
      point: "must and have to for obligation",
      explanation: "We use must and have to + verb when something is necessary or required by a rule.",
      examples: ["A person must check and approve important decisions.", "The car company must pay.", "Responsibility has to stay with humans."],
    },
    questions: [
      {
        question: "What is the responsibility gap?",
        options: ["The space between the harm and anyone we can clearly blame", "A gap in a road", "A missing part of the software"],
        answer: 0,
      },
      {
        question: "What problem does keeping a human “in the loop” have?",
        options: ["Humans are too expensive", "People stop paying attention when a machine is usually right", "Humans can't use computers"],
        answer: 1,
      },
      {
        question: "Why, according to the article, can a machine not be responsible?",
        options: ["It is too fast", "It is too expensive", "It can't be punished, feel regret or make things right"],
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
        text: "A bowl of pho in Hanoi. A plate of spaghetti in Rome. Ramen in a small shop in Tokyo. Very different meals, but they share something simple: long strips of dough cooked in water. Noodles are one of the most popular foods on Earth. Where did they come from and why do so many cultures love them?",
      },
      { type: "h", text: "The oldest bowl of noodles" },
      {
        type: "p",
        text: "In 2005, archaeologists working at a site called Lajia in north-west China found something amazing. Under the ground, inside an upside-down bowl, there were thin yellow noodles about 4,000 years old. They were made from millet, a grain that grew well in that region. A flood had buried the village and the bowl had protected the noodles. They are among the oldest noodles ever found.",
      },
      {
        type: "p",
        text: "There is a popular story that the Italian traveller Marco Polo brought noodles from China to Italy in the thirteenth century. It is almost certainly a myth. Italians and other people around the Mediterranean were already eating forms of pasta before his journey. It seems that different cultures developed noodles on their own, more than once.",
      },
      { type: "h", text: "Why noodles make sense" },
      {
        type: "p",
        text: "The reason is practical. Grains like wheat, rice and millet were the main foods for many early farming societies. But grain is hard and dry. You can boil it, or you can grind it into flour, mix it with water and shape it. Noodles are one of the best shapes. They cook quickly, which saves fuel. They can be dried and stored for months. They are cheap, filling and easy to share. And because they have a mild taste, they go well with almost anything: soup, sauce, vegetables, meat or fish.",
      },
      { type: "h", text: "Noodles travel" },
      {
        type: "p",
        text: "Noodles also move with people. Ramen came to Japan with Chinese cooks and became popular there in the early twentieth century. After the Second World War, when food was scarce, cheap wheat noodles became very important and in 1958 Momofuku Ando invented instant ramen. Today, people eat over a hundred billion packets of instant noodles every year.",
      },
      {
        type: "p",
        text: "Pho appeared in northern Vietnam in the early twentieth century, probably around Hanoi and Nam Dinh. Historians still discuss its exact origins. Some see influences from Chinese cooking, others from the French, who were in Vietnam at the time and ate a lot of beef. Most agree that it is a Vietnamese creation that grew out of a time of contact between cultures.",
      },
      {
        type: "p",
        text: "Maybe that is why noodles feel so comforting. They are simple, warm and shared and they carry the history of the places they come from. When you eat a bowl of noodles, you are tasting thousands of years of farming, travel and invention.",
      },
    ],
    words: [
      { word: "strip", meaning: "a long, narrow piece of something" },
      { word: "dough", meaning: "a mix of flour and water used to make bread or noodles" },
      { word: "archaeologist", meaning: "a scientist who studies old objects to learn about the past" },
      { word: "bury", meaning: "put something under the ground" },
      { word: "myth", meaning: "a story many people believe that is not true" },
      { word: "grind", meaning: "crush something into very small pieces or powder" },
      { word: "filling", meaning: "making you feel full" },
      { word: "origin", meaning: "where something comes from" },
    ],
    grammar: {
      point: "the past simple passive (was / were + past participle)",
      explanation: "We use the past passive to say what happened to something in the past.",
      examples: ["The noodles were made from millet.", "The village was buried by a flood.", "Instant ramen was invented in 1958."],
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
    think: "What is your favourite noodle dish? What do you know about where it comes from and what would you like to find out?",
  },
  {
    id: "read-000028",
    title: "Freedom of speech: where are the limits?",
    topic: "Politics",
    summary: "Most people agree that free speech matters. The hard part is deciding what, if anything, should not be allowed.",
    blocks: [
      {
        type: "p",
        text: "Almost everyone supports freedom of speech, at least for opinions they agree with. The real test comes with words we find wrong, offensive or dangerous. Should people be free to say them? Different countries give different answers and the question has become even harder in the age of social media.",
      },
      { type: "h", text: "Why free speech matters" },
      {
        type: "p",
        text: "In 1859, the English philosopher John Stuart Mill wrote a famous book called On Liberty. He gave several reasons for protecting free expression. If an unpopular opinion is right, silencing it means we lose the truth. If it is partly right, we lose that part. And even if it is completely wrong, hearing it and answering it helps us understand why we believe what we believe. An idea that is never challenged, Mill said, becomes a dead habit instead of a living belief.",
      },
      {
        type: "p",
        text: "There is also a practical reason. Free speech lets citizens criticise their leaders. Without it, a government can hide its mistakes and punish people who point them out. This is why controlling speech is often one of the first steps leaders take when they want more power.",
      },
      { type: "h", text: "Where many countries draw lines" },
      {
        type: "p",
        text: "Even so, almost no country allows all speech. Mill himself argued that the only good reason to limit someone's freedom is to prevent harm to others. Many legal systems use similar ideas. For example, it is usually illegal to threaten to hurt someone, to lie in a way that cheats people out of money or to tell false stories that damage someone's reputation. Many countries also ban speech that directly encourages violence.",
      },
      {
        type: "p",
        text: "Beyond that, countries differ a lot. The United States protects even very offensive speech, as long as it doesn't directly cause immediate harm. Germany, because of its history, bans some forms of Nazi propaganda. Other countries have laws against insulting religions or leaders, which critics say are often used to silence opposition.",
      },
      { type: "h", text: "Platforms and the new public square" },
      {
        type: "p",
        text: "Social media adds a new problem. Much public discussion now happens on platforms owned by private companies. Usually, these companies are not the government, so they can make their own rules about what people can post. Some people say they remove too much and act like censors. Others say they remove too little and let hate and false information spread. Both sides have a point, which is why the debate is so difficult.",
      },
      {
        type: "p",
        text: "Perhaps the most useful question is not “Is this speech good or bad?” but “Who decides and how?” Clear rules, made openly and applied equally, are easier to trust than secret decisions. And whatever the law says, free speech also depends on us: on our willingness to listen to people we disagree with and to answer bad ideas with better ones.",
      },
    ],
    words: [
      { word: "offensive", meaning: "rude or insulting; making people upset" },
      { word: "expression", meaning: "here: saying or showing what you think" },
      { word: "silence", meaning: "here: stop someone from speaking" },
      { word: "challenge", meaning: "here: question whether something is true" },
      { word: "threaten", meaning: "say you will hurt someone" },
      { word: "ban", meaning: "officially not allow something" },
      { word: "propaganda", meaning: "information used to make people think a certain way, often false" },
      { word: "censor", meaning: "a person who decides what others can say or see" },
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
        question: "Which kind of speech is illegal in many countries?",
        options: ["Criticising the weather", "Threatening to hurt someone", "Disagreeing with a friend"],
        answer: 1,
      },
      {
        question: "What question does the article suggest is most useful?",
        options: ["Is this speech popular?", "Is this speech long?", "Who decides and how?"],
        answer: 2,
      },
    ],
    think:
      "Where would you draw the line on free speech? Give one example of speech you think should be allowed even if it offends people and one that should not.",
  },
  {
    id: "read-000029",
    title: "How a song gets stuck in your head",
    topic: "Music",
    summary: "Almost everyone has had a song playing in their head for hours. Scientists call it an earworm and they have learned a lot about it.",
    blocks: [
      {
        type: "p",
        text: "You hear ten seconds of a song in a shop. Three hours later, it is still playing in your head, again and again. You don't even like it. This experience is so common that it has a name: an earworm, from the German word Ohrwurm, which means “ear worm”. Surveys suggest that the great majority of people get earworms at least once a week.",
      },
      { type: "h", text: "What makes a song sticky?" },
      {
        type: "p",
        text: "In 2016, researchers in the United Kingdom, led by the music psychologist Kelly Jakubowski, compared songs that people often reported as earworms with similar songs that weren't. The earworms tended to have a few things in common. They were usually quite fast. Their melodies had a shape that was easy to follow, with notes that mostly go up and down in a common pattern. But they also had something unusual, like a surprising jump or a repeated note, that made them stand out.",
      },
      {
        type: "p",
        text: "Repetition matters too. Many popular songs repeat the same short phrase many times. The more you hear something, the easier it is for your brain to replay it. Songs you have heard recently, or very often, are the most likely to get stuck.",
      },
      { type: "h", text: "Why the brain does it" },
      {
        type: "p",
        text: "Usually, we only remember a small part of the song, the chorus or one line. One idea is that the brain treats this unfinished piece like an unfinished task. Psychologists have found that people remember interrupted tasks better than finished ones. A loop of eight seconds keeps playing, as if the brain is trying to complete it.",
      },
      {
        type: "p",
        text: "Earworms also appear when the mind is not very busy: walking, showering or doing simple chores. When we are bored, the brain fills the silence. Stress and tiredness can make them more frequent. Some people get them more than others and people who spend more time with music usually get more.",
      },
      { type: "h", text: "How to get rid of one" },
      {
        type: "p",
        text: "There are several tricks that may help. One is to listen to the whole song from start to finish, so the brain feels it is complete. Another is to give your mind a task that is just difficult enough, like a puzzle or a few pages of a book. Too easy and the song comes back. Too hard and your mind wanders. A study at the University of Reading found that chewing gum also helped, maybe because it uses the same muscles we use for quiet singing.",
      },
      {
        type: "p",
        text: "Earworms can be annoying, but they show something remarkable. Your brain can store a song and play it back perfectly, with the right speed and even the singer's voice, with no headphones at all. It is a small reminder of how much music lives inside us.",
      },
    ],
    words: [
      { word: "stuck", meaning: "unable to move or get out" },
      { word: "survey", meaning: "a set of questions asked to many people" },
      { word: "majority", meaning: "most of the people in a group" },
      { word: "melody", meaning: "the main tune of a song" },
      { word: "stand out", meaning: "be easy to notice because it is different" },
      { word: "replay", meaning: "play again" },
      { word: "chore", meaning: "a small, boring job at home, like washing dishes" },
      { word: "remarkable", meaning: "unusual and surprising in a good way" },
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
        options: ["A German word meaning “ear worm”", "A famous song", "A medical name for an illness"],
        answer: 0,
      },
      {
        question: "What did the 2016 study find about earworms?",
        options: ["They are always slow and sad", "They are usually fast, easy to follow but with something unusual", "They have no chorus"],
        answer: 1,
      },
      {
        question: "Which is a trick that may help stop an earworm?",
        options: ["Hear only the first second of the song", "Sit in a silent room doing nothing", "Listen to the whole song to the end"],
        answer: 2,
      },
    ],
    think: "Which song gets stuck in your head most often? Using the article, explain why you think it is so sticky.",
  },
  {
    id: "read-000030",
    title: "Moneyball: how data changed sport",
    topic: "Sports",
    summary: "A baseball team with little money used numbers to compete with the rich teams. Their idea spread to almost every sport.",
    blocks: [
      {
        type: "p",
        text: "In 2002, the Oakland Athletics, a baseball team in the United States, had a problem. Their budget for players was about a third of the budget of the richest teams, like the New York Yankees. They couldn't buy the best-known stars. Their general manager, Billy Beane, decided that if they couldn't spend more, they had to think differently.",
      },
      { type: "h", text: "Finding what others missed" },
      {
        type: "p",
        text: "For a long time, baseball scouts chose players mainly by watching them and trusting their experience. They liked players who looked strong and athletic and who had impressive traditional statistics. Beane and his team used a different approach. They studied the data carefully to find out which skills actually helped a team win games.",
      },
      {
        type: "p",
        text: "One of their findings was simple. Getting on base, by any method, was extremely valuable, because a player on base can score. A statistic called on-base percentage measured this well. But at the time, teams didn't value it much, so players who were good at getting on base were often cheap. Some of them looked slow or unusual, or had been ignored for years. Oakland signed them.",
      },
      {
        type: "p",
        text: "The results surprised everyone. In 2002, Oakland won twenty games in a row, at the time an American League record and reached the playoffs. The journalist Michael Lewis wrote a book about it called Moneyball, which later became a film with Brad Pitt.",
      },
      { type: "h", text: "The idea spreads" },
      {
        type: "p",
        text: "Soon, almost every baseball team hired data analysts. Other sports followed. In basketball, analysts showed that three-point shots, though harder, were worth more on average than many two-point shots taken from further away. Teams started taking many more threes and the game changed. In football, clubs use a measure called expected goals, which estimates how likely each shot is to score, to judge players and tactics more fairly than goals alone.",
      },
      { type: "h", text: "What data can't see" },
      {
        type: "p",
        text: "Data didn't make Oakland champions. They still lost in the playoffs and once other teams copied their methods, their advantage disappeared. Data is also only as good as what it measures. Leadership, team spirit and how a player handles pressure are hard to put into numbers. Some fans also feel that sport has become too similar: if everyone follows the same numbers, every team starts playing the same way.",
      },
      {
        type: "p",
        text: "Still, the Moneyball story teaches a lesson far beyond sport. Many decisions in business, medicine and daily life are made by habit and instinct. Asking “What does the evidence actually show?” can reveal value that others miss. The best results often come from combining both: numbers to challenge our assumptions and human judgement to understand what the numbers leave out.",
      },
    ],
    words: [
      { word: "budget", meaning: "the amount of money you have to spend" },
      { word: "scout", meaning: "here: a person whose job is to find good players" },
      { word: "statistic", meaning: "a number that describes facts, like goals per game" },
      { word: "approach", meaning: "a way of dealing with something" },
      { word: "in a row", meaning: "one after another, without a break" },
      { word: "estimate", meaning: "guess a number or amount carefully" },
      { word: "advantage", meaning: "something that helps you do better than others" },
      { word: "instinct", meaning: "a natural feeling that tells you what to do" },
    ],
    grammar: {
      point: "though / although for contrast",
      explanation: "We use though or although to connect two ideas that seem surprising together.",
      examples: [
        "Three-point shots, though harder, were worth more on average.",
        "Although they had little money, they reached the playoffs.",
        "Although the data was useful, it couldn't measure team spirit.",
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
        options: ["They were all very old", "Teams didn't value that skill much at the time", "They didn't want to play"],
        answer: 1,
      },
      {
        question: "What is the article's final lesson?",
        options: ["Only numbers matter", "Only instinct matters", "Combine data with human judgement"],
        answer: 2,
      },
    ],
    think: "Think of a decision in your life you usually make by habit. What data or evidence could help you make it better?",
  },
];
