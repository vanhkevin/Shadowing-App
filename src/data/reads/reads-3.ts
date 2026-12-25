import type { DailyRead } from "./types";

// Days 21–30.
export const READS_3: DailyRead[] = [
  {
    id: "read-000021",
    title: "Everything fails: designing for failure",
    topic: "IT",
    summary: "The big internet companies don't try to stop all failures. They expect them and build systems that keep working anyway.",
    blocks: [
      {
        type: "p",
        text: "Werner Vogels, the chief technology officer of Amazon, likes to repeat one sentence: “Everything fails, all the time.” Hard drives break, cables are cut, power goes out and people make mistakes. In a system with millions of parts, something is always broken somewhere.",
      },
      { type: "h", text: "From preventing to expecting" },
      {
        type: "p",
        text: "The old way of thinking was to make every part perfect. The new way accepts that parts will fail and asks a different question: when this part fails, what happens to the whole? Good systems keep copies of data in different places, send traffic around broken servers and slow down gently instead of crashing completely.",
      },
      {
        type: "p",
        text: "Google's engineers go even further. In their book on site reliability, they write that 100 percent is the wrong reliability target for almost everything. Users can't tell the difference between 99.99 and 100 percent, but the cost of chasing the last tiny bit is huge. It is better to agree on an acceptable amount of failure and spend the rest of the effort on new features.",
      },
      { type: "h", text: "Breaking things on purpose" },
      {
        type: "p",
        text: "Netflix made this idea famous with a tool called Chaos Monkey. It randomly turns off servers during working hours, while engineers are ready to respond. If a system can't survive a random failure on a normal Tuesday, it is better to find out then than at midnight on a holiday.",
      },
      {
        type: "p",
        text: "In 1998, the doctor and safety researcher Richard Cook wrote a short paper called “How Complex Systems Fail”. One of its key points: complex systems are always running with some problems and disasters usually need several small failures to line up. The lesson goes beyond computers. A strong life, team or business is not one where nothing goes wrong. It is one that can absorb things going wrong.",
      },
    ],
    words: [
      { word: "chief", meaning: "the most important or highest in rank" },
      { word: "traffic", meaning: "here: data moving through a network" },
      { word: "gently", meaning: "softly; not suddenly" },
      { word: "reliability", meaning: "how much you can trust something to work" },
      { word: "disaster", meaning: "a very bad event that causes great damage" },
      { word: "absorb", meaning: "take in a shock or problem without being destroyed" },
    ],
    grammar: {
      point: "instead of + -ing",
      explanation: "We use instead of + verb-ing to say that one action replaces another.",
      examples: [
        "Good systems slow down gently instead of crashing completely.",
        "Test your backup instead of hoping it works.",
        "We walked instead of taking the bus.",
      ],
    },
    questions: [
      {
        question: "What question does the new way of thinking ask?",
        options: [
          "How can we make sure that no part ever fails?",
          "What happens to the whole when this part fails?",
          "Which engineer made the mistake this time?",
        ],
        answer: 1,
      },
      {
        question: "What does Chaos Monkey do?",
        options: ["It finds bugs in code", "It turns off servers at random", "It turns servers on again after they fail"],
        answer: 1,
      },
      {
        question: "According to Richard Cook, what do disasters usually need?",
        options: ["One very big mistake by one person", "Several small failures at the same time", "A system that is too old to repair"],
        answer: 1,
      },
    ],
    think: "What is one thing in your life that would cause big problems if it failed tomorrow? Do you have a backup?",
    apply:
      "Do a small “chaos test” this week: imagine your phone is lost today. Could you still log in to your email and bank? If not, set up a backup method now, while nothing is wrong.",
    sources: [
      { title: "Google SRE Book: Embracing Risk", href: "https://sre.google/sre-book/embracing-risk/" },
      { title: "Richard Cook (1998), How Complex Systems Fail", href: "https://how.complexsystems.fail/" },
      { title: "Chaos engineering (overview)", href: "https://en.wikipedia.org/wiki/Chaos_engineering" },
    ],
  },
  {
    id: "read-000022",
    title: "Rhythm and the social brain",
    topic: "Music",
    summary: "A dancing parrot surprised scientists. Moving together to a beat may be one of the oldest ways humans build trust.",
    blocks: [
      {
        type: "p",
        text: "In 2007, a video of a white cockatoo named Snowball dancing to a pop song spread around the internet. Scientists were curious. Could the bird really follow the beat, or was it copying a person nearby?",
      },
      { type: "img", text: "A sulphur-crested cockatoo, the same kind of bird as Snowball." },
      { type: "h", text: "A rare ability" },
      {
        type: "p",
        text: "In 2009, the neuroscientist Aniruddh Patel and his team tested Snowball. They played the same song at different speeds, with no person dancing in the room. Snowball changed its movements to match the new tempo much of the time. This was important because very few animals can do this. Even our close relatives, chimpanzees, don't naturally move to a beat. The ability seems to be linked to vocal learning: animals that learn new sounds by copying, like humans and parrots.",
      },
      { type: "h", text: "Moving together, feeling together" },
      {
        type: "p",
        text: "For humans, rhythm is deeply social. In 2009, the psychologists Michael Hove and Jane Risen asked people to tap their fingers to a beat while a researcher tapped next to them. When the two people tapped in time with each other, participants later said they liked the researcher more than when the tapping was out of time.",
      },
      {
        type: "p",
        text: "This may explain why moving together appears in so many cultures: soldiers march, workers sing while they pull ropes, crowds clap and fans sing in stadiums. Acting in time with others makes the line between “me” and “us” softer.",
      },
      {
        type: "p",
        text: "We often think of music as entertainment. But rhythm may be an ancient tool for turning separate people into a group. When you clap along at a concert, you are taking part in something very old.",
      },
    ],
    words: [
      { word: "curious", meaning: "wanting to know or learn about something" },
      { word: "tempo", meaning: "the speed of a piece of music" },
      { word: "vocal", meaning: "connected with the voice" },
      { word: "tap", meaning: "hit something lightly again and again" },
      { word: "participant", meaning: "a person who takes part in something" },
      { word: "ancient", meaning: "very old; from a long time ago" },
    ],
    grammar: {
      point: "in time / out of time",
      explanation: "We use in time with to say that actions happen together to the same beat and out of time when they don't.",
      examples: ["The two people tapped in time with each other.", "The drummer was out of time.", "We clapped in time with the music."],
    },
    questions: [
      {
        question: "Why was Snowball's ability important to scientists?",
        options: [
          "Most birds can dance better than chimpanzees",
          "Snowball had learned by copying a dancer in the room",
          "Very few animals can move to match a beat",
        ],
        answer: 2,
      },
      {
        question: "What did Hove and Risen find?",
        options: [
          "Tapping out of time made people laugh and relax",
          "People liked the researcher more when tapping alone",
          "Tapping in time made people like the researcher more",
        ],
        answer: 2,
      },
      {
        question: "Which ability seems linked to moving to a beat?",
        options: ["Living together in large groups", "Being able to run or fly fast", "Learning new sounds by copying"],
        answer: 2,
      },
    ],
    think: "When have you moved or sung together with a group? How did you feel about the people around you?",
    apply:
      "Next time you're in a group that feels tense or distant, try something rhythmic together: clapping, walking side by side or singing one song. Notice whether the mood changes.",
    sources: [
      {
        title: "Patel et al. (2009), Experimental evidence for synchronization to a musical beat in a nonhuman animal",
        href: "https://doi.org/10.1016/j.cub.2009.03.038",
      },
      {
        title: "Hove & Risen (2009), It's all in the timing: interpersonal synchrony increases affiliation",
        href: "https://doi.org/10.1521/soco.2009.27.6.949",
      },
      { title: "Snowball (cockatoo)", href: "https://en.wikipedia.org/wiki/Snowball_(cockatoo)" },
    ],
  },
  {
    id: "read-000023",
    title: "Aristotle: happiness is something you do",
    topic: "Philosophy",
    summary: "For Aristotle, happiness was not a feeling you find. It was a way of living you practise, like a skill.",
    blocks: [
      {
        type: "p",
        text: "Ask people what they want most in life and many will say “to be happy”. Aristotle, who lived in Athens in the fourth century BC, agreed that happiness is the final goal. Everything else, like money or fame, we want for the sake of something else. Happiness we want for itself. But his idea of happiness was very different from ours.",
      },
      { type: "img", text: "Plato and Aristotle in the middle of Raphael's painting The School of Athens." },
      { type: "h", text: "Living well, not feeling good" },
      {
        type: "p",
        text: "The Greek word Aristotle used was eudaimonia. It is often translated as “happiness”, but it means something closer to “living well” or “flourishing”. It is not a mood that comes and goes. It is an activity: using your best human abilities well, over a whole life. As Aristotle said, one swallow does not make a summer and one good day does not make a happy life.",
      },
      { type: "h", text: "Virtues are habits" },
      {
        type: "p",
        text: "How do we live well? By developing virtues, good qualities of character like courage, honesty and generosity. And how do we develop them? Aristotle's answer is simple and practical: by doing. We become just by doing just acts and brave by doing brave acts, just as people become builders by building and musicians by playing.",
      },
      {
        type: "p",
        text: "He also said that a virtue is usually a middle point between two extremes. Courage sits between being a coward and being reckless. Generosity sits between being mean and wasting everything. Finding the middle is not a rule you can learn from a book. It takes practice and good judgement.",
      },
      {
        type: "p",
        text: "This idea is both demanding and hopeful. It means you can't wait to feel brave before acting bravely. But it also means character is not fixed. Every small action is practice for the person you are becoming.",
      },
    ],
    words: [
      { word: "for the sake of", meaning: "in order to get or help something" },
      { word: "flourish", meaning: "grow and develop well" },
      { word: "swallow", meaning: "a small bird that arrives in summer" },
      { word: "virtue", meaning: "a good quality in a person's character" },
      { word: "generosity", meaning: "being happy to give to others" },
      { word: "reckless", meaning: "doing dangerous things without thinking" },
    ],
    grammar: {
      point: "by + -ing for the way to do something",
      explanation: "We use by + verb-ing to say how something is done or achieved.",
      examples: ["We become just by doing just acts.", "People become builders by building.", "You improve your English by using it every day."],
    },
    questions: [
      {
        question: "What does eudaimonia mean, according to the article?",
        options: ["Living well over a whole life", "A happy mood", "Having enough money and fame for a whole life"],
        answer: 0,
      },
      {
        question: "How do we develop virtues, according to Aristotle?",
        options: ["By doing good acts again and again", "By reading what wise people wrote about them", "By waiting until we feel ready to act"],
        answer: 0,
      },
      {
        question: "What does courage sit between, in Aristotle's view?",
        options: ["Being a coward and being reckless", "Being honest and being dishonest", "Being mean and wasting everything"],
        answer: 0,
      },
    ],
    think: "Which virtue would you like to have more of? What small act could you practise this week?",
    apply:
      "Choose one virtue, like patience or courage. Each day this week, do one small act of it, even if you don't feel it yet. At the end of the week, notice if it feels a little more natural.",
    sources: [
      { title: "Aristotle, Nicomachean Ethics (Project Gutenberg)", href: "https://www.gutenberg.org/ebooks/8438" },
      { title: "Stanford Encyclopedia of Philosophy: Aristotle's Ethics", href: "https://plato.stanford.edu/entries/aristotle-ethics/" },
      { title: "Eudaimonia", href: "https://en.wikipedia.org/wiki/Eudaimonia" },
    ],
  },
  {
    id: "read-000024",
    title: "Why experts choke under pressure",
    topic: "Sports",
    summary: "Sometimes the best players fail at the most important moment. Research suggests that thinking too much about a skill can break it.",
    blocks: [
      {
        type: "p",
        text: "A professional player misses an easy penalty in a final. A pianist who has practised for years forgets a simple passage on stage. We call it “choking”. It can happen even to very skilled people and at exactly the moment when they care most.",
      },
      { type: "h", text: "When attention gets in the way" },
      {
        type: "p",
        text: "When we learn a skill, we think about each step: where the feet go, how to hold the club. With practice, the skill becomes automatic and moves out of conscious control. Experts don't think about the steps any more. They just do it.",
      },
      {
        type: "p",
        text: "In 2001, the psychologists Sian Beilock and Thomas Carr tested this with golf. They trained beginners until they could putt well, then put them under pressure. People who had practised in the usual way often got worse. The explanation: pressure makes us watch each step again and that attention interrupts the automatic skill. Some coaches call it “paralysis by analysis”. But one group was protected. They had practised in front of a camera, so they were already used to being watched.",
      },
      { type: "h", text: "Calm down or get excited?" },
      {
        type: "p",
        text: "So what helps? Most people tell themselves to calm down. In 2014, Alison Wood Brooks at Harvard tested another idea. Before singing karaoke, giving a speech or doing a maths test, some people said “I am anxious” or “I am calm”, while others said “I am excited”. The “excited” group performed better. Anxiety and excitement feel similar in the body: fast heart, high energy. It is easier to change the label than to stop the feeling.",
      },
      {
        type: "p",
        text: "The lessons work far beyond sport. Practise until the skill is automatic. Sometimes practise with other people watching. Under pressure, focus on the goal, not the steps. And when your heart races before a big moment, try telling yourself it is excitement, not fear.",
      },
    ],
    words: [
      { word: "choke", meaning: "here: fail because of pressure at an important moment" },
      { word: "passage", meaning: "a short part of a piece of music or writing" },
      { word: "automatic", meaning: "done without thinking" },
      { word: "conscious", meaning: "aware of what you are doing" },
      { word: "anxious", meaning: "worried and nervous" },
      { word: "label", meaning: "a word or name used to describe something" },
    ],
    grammar: {
      point: "not … any more for changes",
      explanation: "We use not … any more to say that something was true before but is not true now.",
      examples: [
        "Experts don't think about the steps any more.",
        "I don't feel nervous on stage any more.",
        "My brother doesn't play tennis any more.",
      ],
    },
    questions: [
      {
        question: "Why does pressure hurt skilled people, according to Beilock and Carr?",
        options: [
          "They forget how they learned the skill at first",
          "They start to watch each step of the skill again",
          "They stop caring about the result of the game",
        ],
        answer: 1,
      },
      {
        question: "What did Brooks find in 2014?",
        options: [
          "Those who said “I am calm” did better",
          "Those who said “I am excited” did better",
          "What people said to themselves made no difference",
        ],
        answer: 1,
      },
      {
        question: "Why does relabelling anxiety as excitement work?",
        options: [
          "Excitement makes the heart beat more slowly",
          "The two feelings are similar in the body",
          "Anxiety disappears when we stop thinking about it",
        ],
        answer: 1,
      },
    ],
    think: "When did you last feel nervous before something important? What did you tell yourself?",
    apply:
      "Before your next stressful moment, like an interview or a presentation, say out loud: “I am excited.” Then focus on one simple goal, such as “speak slowly”, instead of every detail.",
    sources: [
      {
        title: "Beilock & Carr (2001), On the fragility of skilled performance: what governs choking under pressure?",
        href: "https://doi.org/10.1037/0096-3445.130.4.701",
      },
      { title: "Brooks (2014), Get excited: reappraising pre-performance anxiety as excitement", href: "https://doi.org/10.1037/a0035325" },
      { title: "Choking under pressure", href: "https://en.wikipedia.org/wiki/Choking_under_pressure" },
    ],
  },
  {
    id: "read-000025",
    title: "Complexity is the real enemy",
    topic: "Programming",
    summary: "Most software doesn't fail because programmers are lazy. It fails because it becomes too complicated for anyone to understand.",
    blocks: [
      {
        type: "p",
        text: "In 1980, the British computer scientist Tony Hoare received the Turing Award, the highest prize in computing. In his speech he said: “There are two ways of constructing a software design: One way is to make it so simple that there are obviously no deficiencies and the other way is to make it so complicated that there are no obvious deficiencies.”",
      },
      { type: "h", text: "Simple is not the same as easy" },
      {
        type: "p",
        text: "In 2011, the programmer Rich Hickey gave a popular talk called “Simple Made Easy”. He pointed out that people often confuse two words. Easy means close at hand, familiar, quick to start. Simple means not tangled: each part does one thing and doesn't depend on everything else. Copying a big library into a project is easy. It may not be simple. Over time, easy choices can create a tangled system that nobody dares to change.",
      },
      { type: "h", text: "Two kinds of complexity" },
      {
        type: "p",
        text: "In 1986, Fred Brooks wrote a famous essay called “No Silver Bullet”. He separated essential complexity, which comes from the problem itself, from accidental complexity, which we add with our tools and choices. Tax rules are essentially complex. A program that needs five steps to change a button colour has accidental complexity. We can't remove the first kind, but we can fight the second.",
      },
      {
        type: "p",
        text: "Why does it matter so much? Because people have limited attention. A system you can hold in your head, you can fix. A system you can't hold in your head, you can only hope about. Every unnecessary part is one more place for bugs to hide.",
      },
      {
        type: "p",
        text: "The same is true of plans, rules and even daily routines. Before adding something, it is worth asking: is this essential or accidental? Often the best improvement is to remove something.",
      },
    ],
    words: [
      { word: "construct", meaning: "build or make" },
      { word: "deficiency", meaning: "a weakness or fault" },
      { word: "tangled", meaning: "twisted together in a messy way" },
      { word: "dare", meaning: "be brave enough to do something" },
      { word: "essential", meaning: "necessary; part of the basic nature of something" },
      { word: "accidental", meaning: "not planned; happening by chance" },
    ],
    grammar: {
      point: "so + adjective + that",
      explanation: "We use so + adjective + that to show a result.",
      examples: [
        "Make it so simple that there are obviously no deficiencies.",
        "The code was so tangled that nobody wanted to change it.",
        "The talk was so clear that everyone understood it.",
      ],
    },
    questions: [
      {
        question: "What is the difference between simple and easy, according to Rich Hickey?",
        options: [
          "Easy means not tangled; simple means familiar",
          "Easy and simple are two words for the same idea",
          "Easy means familiar; simple means not tangled",
        ],
        answer: 2,
      },
      {
        question: "What is accidental complexity?",
        options: [
          "Complexity that comes from the problem itself",
          "Complexity that appears after a computer breaks",
          "Complexity we add with our tools and choices",
        ],
        answer: 2,
      },
      {
        question: "Why does complexity matter so much, according to the article?",
        options: [
          "Complicated programs always cost more to buy",
          "Users like programs with fewer buttons",
          "People can only fix what they can understand",
        ],
        answer: 2,
      },
    ],
    think: "Is there something in your life, like a process, a schedule or a tool, that has become more complicated than it needs to be?",
    apply:
      "Look at one thing you manage: a folder, a weekly plan or a piece of code. Remove one part you don't really need. Then check if anything is worse. Usually, nothing is.",
    sources: [
      { title: "Hoare (1981), The emperor's old clothes (Turing Award lecture)", href: "https://doi.org/10.1145/358549.358561" },
      { title: "Rich Hickey (2011), Simple Made Easy (video)", href: "https://www.youtube.com/watch?v=SxdOUGdseq4" },
      { title: "Fred Brooks (1986), No Silver Bullet (overview)", href: "https://en.wikipedia.org/wiki/No_Silver_Bullet" },
    ],
  },
  {
    id: "read-000026",
    title: "Who is responsible when machines decide?",
    topic: "AI",
    summary: "When a self-driving car or an AI system causes harm, who is to blame? Our old ideas of responsibility don't fit easily.",
    blocks: [
      {
        type: "p",
        text: "In March 2018, a self-driving test car hit and killed a pedestrian who was crossing a road in Tempe, Arizona. A safety driver was in the car but was not watching the road. The software had detected the pedestrian but did not recognise them correctly in time. Who was responsible: the safety driver, the company, the programmers or the machine?",
      },
      { type: "h", text: "The responsibility gap" },
      {
        type: "p",
        text: "In 2004, the philosopher Andreas Matthias described what he called the “responsibility gap”. Traditionally, we blame people who control what happens and can predict the results. But machines that learn from data behave in ways their makers can't fully predict. The programmers didn't write every decision. The users didn't make the decision. The machine can't be punished. Responsibility seems to fall into a gap between them.",
      },
      {
        type: "p",
        text: "In the Arizona case, the courts focused on the safety driver, who later accepted a criminal charge. But many people felt this didn't tell the whole story. The design of the system, the company's safety rules and the decision to test on public roads all played a part.",
      },
      { type: "h", text: "Closing the gap" },
      {
        type: "p",
        text: "Lawmakers are trying to close this gap. The European Union's AI Act, adopted in 2024, sorts AI systems by risk. High-risk systems, for example those used in hiring, medicine or transport, must keep records, be tested and allow meaningful human oversight. The idea is simple: someone must always be answerable.",
      },
      {
        type: "p",
        text: "The deeper question is about all of us. As we hand more decisions to machines, it becomes tempting to say “the computer decided”. But a computer is a tool that people choose to use, design and trust. Responsibility doesn't disappear. It moves and we must decide where it lands.",
      },
    ],
    words: [
      { word: "pedestrian", meaning: "a person walking in the street" },
      { word: "detect", meaning: "notice or find something" },
      { word: "blame", meaning: "say that someone is responsible for something bad" },
      { word: "punish", meaning: "make someone suffer for doing something wrong" },
      { word: "oversight", meaning: "watching something to check it is done correctly" },
      { word: "tempting", meaning: "attractive, though perhaps not a good idea" },
    ],
    grammar: {
      point: "the passive (be + past participle)",
      explanation: "We use the passive when the action is more important than who does it.",
      examples: ["High-risk systems must be tested.", "The pedestrian was not recognised in time.", "The AI Act was adopted in 2024."],
    },
    questions: [
      {
        question: "What is the “responsibility gap”?",
        options: [
          "Nobody is clearly to blame when a learning machine fails",
          "The time between testing a car and selling it to drivers",
          "The difference between what people and machines can learn",
        ],
        answer: 0,
      },
      {
        question: "What does the EU AI Act require for high-risk systems?",
        options: ["Records, testing and human oversight", "A full ban in hiring and medicine", "A promise that they never make mistakes"],
        answer: 0,
      },
      {
        question: "What is the article's final point?",
        options: [
          "Responsibility moves, but it doesn't disappear",
          "Machines should be punished like people are",
          "The programmer is always the one to blame",
        ],
        answer: 0,
      },
    ],
    think: "If an AI tool gave you bad advice and you followed it, who would be responsible: you, the company or the tool?",
    apply:
      "Before you use an AI tool for an important decision, finish this sentence: “If this goes wrong, the person responsible is …”. If the answer is you, check the result as if you wrote it yourself.",
    sources: [
      { title: "Matthias (2004), The responsibility gap", href: "https://doi.org/10.1007/s10676-004-3422-1" },
      { title: "Death of Elaine Herzberg (the 2018 Tempe case)", href: "https://en.wikipedia.org/wiki/Death_of_Elaine_Herzberg" },
      { title: "EU Artificial Intelligence Act (EUR-Lex)", href: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj" },
      { title: "Stanford Encyclopedia of Philosophy: Ethics of AI and Robotics", href: "https://plato.stanford.edu/entries/ethics-ai/" },
    ],
  },
  {
    id: "read-000027",
    title: "Fermentation: humanity's oldest technology",
    topic: "Cooking",
    summary:
      "Fish sauce, kimchi, yogurt and bread all depend on tiny living helpers. People used them for thousands of years before anyone could see them.",
    blocks: [
      {
        type: "p",
        text: "Put anchovies and salt in a big barrel, close it and wait for a year. The result is nước mắm, Vietnamese fish sauce. Wait a few days with cabbage, chilli and salt and you get kimchi. Add a spoon of yogurt to warm milk and the next morning you have more yogurt. All of these are fermentation.",
      },
      { type: "h", text: "Tiny workers" },
      {
        type: "p",
        text: "Fermentation happens when microbes, like bacteria and yeast, eat sugars and turn them into other things: acid, alcohol or gas. Acid makes yogurt and kimchi sour. Alcohol turns grape juice into wine. Gas makes bread rise. At the same time, the acid, salt or alcohol makes the food hard for dangerous microbes to live in. Before fridges, this was one of the best ways to keep food safe for months.",
      },
      {
        type: "p",
        text: "People have fermented food for a very long time. In 2004, scientists studying pottery from Jiahu, a village site in China, found traces of a fermented drink made from rice, honey and fruit about 9,000 years ago. Ancient Romans loved garum, a fish sauce very similar to Vietnamese and Thai fish sauces today.",
      },
      { type: "img", text: "Jars of kimchi. Fermentation makes cabbage sour and keeps it good for months." },
      { type: "h", text: "Using what you can't see" },
      {
        type: "p",
        text: "The strangest part of this story is that for thousands of years, nobody knew what was happening. People simply learned what worked by trying, failing and passing recipes down. Only in the 1850s and 1860s did the French scientist Louis Pasteur show that living microbes cause fermentation.",
      },
      {
        type: "p",
        text: "This is a good reminder about knowledge. You can use something well long before you understand it, through careful practice and shared experience. Traditional recipes are a kind of science written in the language of the kitchen.",
      },
    ],
    words: [
      { word: "barrel", meaning: "a large round container, often made of wood" },
      { word: "microbe", meaning: "a living thing too small to see without a microscope" },
      { word: "yeast", meaning: "a microbe used to make bread rise and to make beer" },
      { word: "sour", meaning: "having a sharp taste like lemon" },
      { word: "pottery", meaning: "pots and dishes made from clay" },
      { word: "trace", meaning: "a very small amount of something left behind" },
    ],
    grammar: {
      point: "only + time + did + subject (inversion)",
      explanation: "When a sentence begins with only + a time phrase, we put did (or another auxiliary) before the subject.",
      examples: [
        "Only in the 1860s did Pasteur show that microbes cause fermentation.",
        "Only then did I understand the recipe.",
        "Only after a year is the fish sauce ready.",
      ],
    },
    questions: [
      {
        question: "What do microbes do during fermentation?",
        options: [
          "They turn salt into sugar and warm water",
          "They turn sugars into acid, alcohol or gas",
          "They stop all other living things from entering",
        ],
        answer: 1,
      },
      {
        question: "Why was fermentation useful before fridges?",
        options: ["It made food cheaper", "It kept food safe for months", "It made food ready to eat faster"],
        answer: 1,
      },
      {
        question: "What did Louis Pasteur show?",
        options: ["Salt alone causes fermentation", "Living microbes cause fermentation", "Heat is needed to start fermentation"],
        answer: 1,
      },
    ],
    think: "Which fermented foods do you eat? Did someone in your family teach you how to make one?",
    apply:
      "Try a simple ferment at home: mix shredded cabbage with 2 percent of its weight in salt, press it into a clean jar until it is covered by its own liquid and taste it every day for a week. Watch how it changes.",
    sources: [
      { title: "Fermentation in food processing (overview)", href: "https://en.wikipedia.org/wiki/Fermentation_in_food_processing" },
      {
        title: "McGovern et al. (2004), Fermented beverages of pre- and proto-historic China (PNAS)",
        href: "https://doi.org/10.1073/pnas.0407921102",
      },
      { title: "Fish sauce: history and types", href: "https://en.wikipedia.org/wiki/Fish_sauce" },
    ],
  },
  {
    id: "read-000028",
    title: "Free speech and the harm principle",
    topic: "Politics",
    summary:
      "Why should we let people say things we think are wrong? John Stuart Mill gave answers in 1859 that are still at the centre of the debate.",
    blocks: [
      {
        type: "p",
        text: "Every society argues about what people should be allowed to say. Should false ideas be banned? Offensive jokes? Angry protests? In 1859, the English philosopher John Stuart Mill wrote a short book, On Liberty, that still shapes these arguments.",
      },
      { type: "h", text: "The harm principle" },
      {
        type: "p",
        text: "Mill's central idea is called the harm principle. The only good reason for a society to limit a person's freedom against their will is to prevent harm to others. Not to protect them from themselves and not because their ideas are unpopular. Only to prevent harm to others.",
      },
      { type: "h", text: "Why even wrong ideas should be heard" },
      {
        type: "p",
        text: "Mill gave three reasons to protect speech we disagree with. First, the silenced opinion might be true. Every generation has been sure about things that later turned out false. Second, even a mostly wrong opinion often contains part of the truth. Third, even if an opinion is completely false, arguing against it keeps our own beliefs alive. A truth that is never challenged becomes, in Mill's words, a dead dogma: repeated, but not understood.",
      },
      { type: "h", text: "Where the line is" },
      {
        type: "p",
        text: "Mill was not saying that all speech is always fine. He gave an example. Writing in a newspaper that corn dealers starve the poor is acceptable opinion. Shouting the same words to an angry crowd standing outside a corn dealer's house is different. There, words become a direct push to violence.",
      },
      {
        type: "p",
        text: "Modern debates about social media, hate speech and false information are mostly arguments about where exactly that line should be. Mill doesn't settle them. But he gives us a useful habit: before silencing an idea, ask whether it truly harms others or only offends us and whether we can answer it with better arguments instead.",
      },
    ],
    words: [
      { word: "ban", meaning: "officially forbid something" },
      { word: "offensive", meaning: "rude or likely to upset people" },
      { word: "principle", meaning: "a basic rule or belief" },
      { word: "silence", meaning: "stop someone from speaking" },
      { word: "dogma", meaning: "a belief that people accept without question" },
      { word: "settle", meaning: "end an argument by deciding something" },
    ],
    grammar: {
      point: "should be allowed to + verb",
      explanation: "We use should be allowed to + verb to talk about what people have permission to do.",
      examples: [
        "What should people be allowed to say?",
        "Students should be allowed to ask any question.",
        "Should children be allowed to use phones at school?",
      ],
    },
    questions: [
      {
        question: "What is the harm principle?",
        options: [
          "We should limit freedom to protect people from themselves",
          "We should limit freedom when most people dislike an idea",
          "We should limit freedom only to prevent harm to others",
        ],
        answer: 2,
      },
      {
        question: "Why did Mill think we should hear even false opinions?",
        options: [
          "Hearing them teaches us to be polite to everyone",
          "False opinions are usually more popular than true ones",
          "Arguing against them keeps our own beliefs alive",
        ],
        answer: 2,
      },
      {
        question: "In Mill's corn dealer example, what makes the speech unacceptable?",
        options: [
          "It says that corn dealers starve the poor",
          "It is printed in a newspaper that many people read",
          "It is shouted to an angry crowd at the dealer's house",
        ],
        answer: 2,
      },
    ],
    think: "Is there an opinion you find so wrong that you think it should not be allowed? Does it harm others or only offend you?",
    apply:
      "Find the strongest version of an argument you disagree with, written by someone who believes it. Try to explain it fairly in two sentences. You don't have to agree, but you will understand your own view better.",
    sources: [
      { title: "John Stuart Mill, On Liberty (Project Gutenberg)", href: "https://www.gutenberg.org/ebooks/34901" },
      { title: "Stanford Encyclopedia of Philosophy: Freedom of Speech", href: "https://plato.stanford.edu/entries/freedom-speech/" },
      { title: "Harm principle", href: "https://en.wikipedia.org/wiki/Harm_principle" },
    ],
  },
  {
    id: "read-000029",
    title: "Why repetition is pleasure",
    topic: "Music",
    summary:
      "Repeat a spoken phrase enough times and it starts to sound like singing. Repetition is how the brain turns sound into music and new things into old friends.",
    blocks: [
      {
        type: "p",
        text: "In 1995, the psychologist Diana Deutsch was checking a recording of her own voice. One phrase, “sometimes behave so strangely”, was playing on a loop. After a few repetitions, she noticed something strange: the words were no longer speech. They sounded like a song. When she played the whole sentence again, the phrase still sang. She called it the speech-to-song illusion.",
      },
      { type: "h", text: "What repetition does" },
      {
        type: "p",
        text: "When we hear something once, the brain focuses on meaning. When it repeats, attention moves to the sound itself: the rise and fall, the rhythm. Repetition seems to tell the brain “this is music”. That may be why almost all music in the world repeats: choruses, beats, short patterns that return.",
      },
      {
        type: "p",
        text: "There is another effect too. In 1968, the psychologist Robert Zajonc showed that people tend to like things more simply because they have seen or heard them before. He called it the mere exposure effect. A song that sounded strange the first time often becomes a favourite by the fifth.",
      },
      { type: "h", text: "Repetition and learning" },
      {
        type: "p",
        text: "Repetition is also how memory works. In 1885, the German psychologist Hermann Ebbinghaus tested his own memory with lists of nonsense syllables. He found that we forget quickly, but also that time between repetitions helps. For him, 38 repetitions spread over three days worked as well as 68 repetitions on one day. This is called the spacing effect. In 1932, the British psychologist Cecil Mace added a useful idea: repeat at growing intervals, after one day, two days, four days and then eight days.",
      },
      {
        type: "p",
        text: "This is good news for anyone learning a language. When you repeat a sentence again and again in shadowing practice, it starts to feel like a song: you notice its rhythm and melody, not just its words. And spaced over days, the repetition turns a strange sentence into one you own.",
      },
    ],
    words: [
      { word: "loop", meaning: "a recording that plays again and again" },
      { word: "illusion", meaning: "something that seems real but is not" },
      { word: "focus on", meaning: "give all your attention to" },
      { word: "exposure", meaning: "the experience of seeing or hearing something" },
      { word: "syllable", meaning: "a part of a word with one vowel sound" },
      { word: "interval", meaning: "the time between two events" },
    ],
    grammar: {
      point: "no longer",
      explanation: "We use no longer to say that something was true before but is not true now. It usually goes before the main verb or after be.",
      examples: ["The words were no longer speech.", "The song no longer sounds strange to me.", "I no longer need subtitles for this video."],
    },
    questions: [
      {
        question: "What is the speech-to-song illusion?",
        options: [
          "A repeated phrase starts to sound like singing",
          "A song sounds like speech when it is too slow",
          "A singer hears a voice that isn't really there",
        ],
        answer: 0,
      },
      {
        question: "What is the mere exposure effect?",
        options: [
          "We like things more after meeting them before",
          "We like new things more than familiar ones",
          "We like songs only when we understand the words",
        ],
        answer: 0,
      },
      {
        question: "What did Ebbinghaus find about memory?",
        options: [
          "Practice spread over days needs fewer repetitions",
          "Practice on one day needs fewer repetitions",
          "Lists of nonsense words are never forgotten",
        ],
        answer: 0,
      },
    ],
    think: "Is there a song you disliked at first but love now? What changed?",
    apply:
      "Pick one sentence from a video you like. Repeat it ten times today until it sounds like a song. Repeat it again tomorrow, in three days and in a week. Notice how easily it comes back.",
    sources: [
      { title: "The speech-to-song illusion (Diana Deutsch)", href: "https://en.wikipedia.org/wiki/Speech-to-song_illusion" },
      { title: "The mere-exposure effect", href: "https://en.wikipedia.org/wiki/Mere-exposure_effect" },
      { title: "Ebbinghaus (1885), Memory, chapter 8 (free English text)", href: "https://psychclassics.yorku.ca/Ebbinghaus/memory8.htm" },
      { title: "Spaced repetition, including Mace's idea from 1932", href: "https://en.wikipedia.org/wiki/Spaced_repetition" },
      { title: "The spacing effect", href: "https://en.wikipedia.org/wiki/Spacing_effect" },
    ],
  },
  {
    id: "read-000030",
    title: "Measure what matters: Goodhart's law",
    topic: "Sports",
    summary: "Numbers help us improve, until we start chasing the numbers instead of the goal. One baseball team showed how to choose better ones.",
    blocks: [
      {
        type: "p",
        text: "A school is judged by its test scores, so teachers spend months teaching the test. A call centre rewards short calls, so workers hang up on difficult customers. The numbers go up. The real goal, learning or happy customers, goes down.",
      },
      { type: "h", text: "When a measure becomes a target" },
      {
        type: "p",
        text: "In 1975, the British economist Charles Goodhart noticed this pattern in economic policy. The anthropologist Marilyn Strathern later put it in the form most people know: “When a measure becomes a target, it ceases to be a good measure.” A number is useful because it reflects something real. Once people are rewarded for the number itself, they find ways to move it without moving the real thing.",
      },
      {
        type: "p",
        text: "The social scientist Donald Campbell described the same danger: the more a number is used to make important social decisions, the more pressure there is to corrupt it.",
      },
      { type: "h", text: "Choosing a better number" },
      {
        type: "p",
        text: "Sport shows that numbers can also be used well. In 2002, the Oakland Athletics, a baseball team with very little money, couldn't afford star players. Their general manager, Billy Beane, noticed that teams paid huge amounts for flashy statistics like batting average. But games are won by scoring runs and runs come from getting on base, however you do it. By valuing on-base percentage, the team found cheap, underrated players and won far more games than its budget suggested. The story became the book Moneyball.",
      },
      {
        type: "p",
        text: "The lesson is not to stop measuring. It is to keep asking what the number is for. Use several measures, not one. Check them against the real goal often. And when a number improves suspiciously fast, look at what people are actually doing to move it.",
      },
    ],
    words: [
      { word: "reward", meaning: "give something good to someone for what they did" },
      { word: "measure", meaning: "a way of judging the size or quality of something" },
      { word: "cease", meaning: "stop" },
      { word: "corrupt", meaning: "make something dishonest or bad" },
      { word: "afford", meaning: "have enough money to pay for something" },
      { word: "underrated", meaning: "better than people think" },
    ],
    grammar: {
      point: "once + present for “as soon as”",
      explanation: "We use once + present simple to mean “from the moment that”.",
      examples: [
        "Once people are rewarded for the number, they find ways to move it.",
        "Once you understand the goal, choose the measure.",
        "Once the test becomes the target, teaching changes.",
      ],
    },
    questions: [
      {
        question: "What does Goodhart's law say?",
        options: [
          "A target is useful only when everyone can reach it",
          "A measure stops being good when it becomes a target",
          "A number is always better than an opinion",
        ],
        answer: 1,
      },
      {
        question: "What did the Oakland Athletics value that other teams ignored?",
        options: ["Batting average and speed", "On-base percentage", "The names of star players"],
        answer: 1,
      },
      {
        question: "What does the article advise?",
        options: ["Choose one number and never change it", "Ask what the number is for and use several", "Stop using numbers to judge people's work"],
        answer: 1,
      },
    ],
    think: "Which number do you check often, like steps, likes, grades or salary? Is it still connected to the goal you care about?",
    apply:
      "Pick one number you track. Write the real goal next to it. Then ask: how could I improve this number without improving the goal? If it's easy, add a second measure that would catch it.",
    sources: [
      { title: "Goodhart's law", href: "https://en.wikipedia.org/wiki/Goodhart%27s_law" },
      { title: "Campbell's law", href: "https://en.wikipedia.org/wiki/Campbell%27s_law" },
      { title: "Moneyball (book by Michael Lewis)", href: "https://en.wikipedia.org/wiki/Moneyball" },
    ],
  },
];
