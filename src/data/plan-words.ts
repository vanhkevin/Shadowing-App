// The words of the 30-day plan: what each means, an everyday example and how it is mostly used.
export interface WordNote {
  example: string;
  // Common ways to use it.
  uses: string[];
}

export interface VideoWord extends WordNote {
  word: string;
  meaning: string;
}

const note = (example: string, ...uses: string[]): WordNote => ({ example, uses });
const phrase = (word: string, meaning: string, example: string, ...uses: string[]): VideoWord => ({ word, meaning, example, uses });

// For the words of the reads of days 1 to 30, whose meanings are in reads.ts.
export const READ_WORD_NOTES: Record<string, WordNote> = {
  // Day 1
  jury: note("The jury listened for three days and then decided.", "a member of the jury", "on a jury"),
  modest: note("Mai won the prize but was very modest about it.", "modest about something", "a modest person"),
  oracle: note("In old stories, people travel far to ask the oracle a question.", "ask the oracle"),
  "fall apart": note("My old shoes are falling apart.", "start to fall apart", "a plan falls apart"),
  conclusion: note("I came to the conclusion that I need more sleep.", "come to a conclusion", "in conclusion"),
  rate: note("I rate this film eight out of ten.", "rate something out of ten", "rate it highly"),
  // Day 2
  memorise: note("I can't memorise long phone numbers.", "memorise a list", "memorise the words"),
  method: note("This is a good method for learning new words.", "a method for doing something", "a new method"),
  adjust: note("Can you adjust the chair? It's too low.", "adjust the volume", "adjust to a new place"),
  pattern: note("I see a pattern: I always eat more when I'm tired.", "see a pattern", "a weather pattern"),
  assume: note("I assumed the shop was open, but it was closed.", "assume that ...", "let's assume"),
  warning: note("The dog bit him without any warning.", "a warning sign", "without warning"),
  // Day 3
  recipe: note("My grandmother gave me this soup recipe.", "follow a recipe", "a recipe for soup"),
  alphabetical: note("The names are in alphabetical order.", "in alphabetical order"),
  "in the worst case": note("In the worst case, we miss the bus and walk home.", "in the worst case, we ..."),
  "cut in half": note("Cut the apple in half and share it.", "cut something in half"),
  "grow (growth)": note("The business is growing fast this year.", "grow fast", "the growth of a city"),
  organise: note("I organise my desk every Friday.", "organise a party", "organise your notes"),
  // Day 4
  organ: note("The heart is a very important organ.", "an organ of the body"),
  ancestor: note("My ancestors were farmers.", "a common ancestor", "my ancestors came from ..."),
  digestion: note("A short walk after dinner helps digestion.", "good for your digestion"),
  raw: note("I don't eat raw fish.", "raw fish", "raw vegetables"),
  jaw: note("My jaw hurts when I eat hard food.", "your lower jaw", "a broken jaw"),
  ignore: note("I ignore calls from numbers I don't know.", "ignore someone", "ignore the problem"),
  // Day 5
  plank: note("He put a plank over the water and walked across.", "a wooden plank"),
  original: note("The original song is better than the new one.", "the original version", "an original idea"),
  identity: note("Food is part of our family's identity.", "a sense of identity", "prove your identity"),
  officer: note("The officer told the soldiers to wait.", "an army officer", "a senior officer"),
  overlap: note("My two meetings overlap, so I can't go to both.", "overlap with something"),
  thread: note("I need some black thread to fix my shirt.", "a needle and thread"),
  // Day 6
  astronomer: note("The astronomer found a new planet.", "a famous astronomer"),
  eclipse: note("We watched the eclipse from the roof.", "a solar eclipse", "a lunar eclipse"),
  cycle: note("I want to break the cycle of work and no sleep.", "the cycle of the seasons", "break the cycle"),
  probability: note("There's a high probability of rain today.", "a high probability of rain"),
  "cause and effect": note("Good science looks for cause and effect.", "a link of cause and effect"),
  standard: note("The food here is of a high standard.", "a high standard", "up to standard"),
  // Day 7
  packet: note("A photo is sent as many small packets.", "a packet of data", "a packet of crisps"),
  router: note("The internet is slow, so I turned the router off and on.", "restart the router"),
  complicated: note("This game is too complicated for me.", "too complicated", "a complicated story"),
  layer: note("The cake has three layers.", "a layer of snow", "a thin layer"),
  civilisation: note("We learned about the first civilisations at school.", "an ancient civilisation"),
  leak: note("The bottle leaked and my bag got wet.", "a pipe leaks", "leak water"),
  // Day 8
  expectation: note("The hotel was better than my expectations.", "have high expectations", "meet expectations"),
  chorus: note("I only know the chorus of this song.", "sing the chorus"),
  delay: note("Snow delayed our flight by two hours.", "delay a flight", "delay a decision"),
  anticipation: note("The children waited with anticipation for the show.", "wait with anticipation"),
  composer: note("Mozart is my favourite composer.", "a film composer"),
  peak: note("Traffic is at its peak at six o'clock.", "at its peak", "peak hours"),
  // Day 9
  respected: note("She's a respected doctor in our town.", "a respected teacher", "highly respected"),
  judgement: note("I trust your judgement, so you choose.", "trust someone's judgement", "make a judgement"),
  reputation: note("This restaurant has a good reputation.", "have a good reputation", "a reputation for quality"),
  obey: note("My dog never obeys me.", "obey the rules", "obey an order"),
  disturbed: note("I felt disturbed by the news.", "disturbed by something"),
  therapy: note("Music is my therapy after a hard week.", "physical therapy", "go to therapy"),
  // Day 10
  prove: note("Can you prove that you were at home?", "prove that ...", "prove someone wrong"),
  sequence: note("Press the buttons in the right sequence.", "in sequence", "a sequence of numbers"),
  otherwise: note("Take a coat, otherwise you'll be cold.", "do it now, otherwise ..."),
  variable: note("In this program, the variable holds your score.", "set a variable"),
  harmful: note("Too much sun is harmful to your skin.", "harmful to your health", "a harmful habit"),
  variety: note("The market sells a variety of fruit.", "a variety of things", "add some variety"),
  // Day 11
  ruler: note("The country had the same ruler for forty years.", "a strong ruler"),
  violence: note("There's too much violence in that film.", "stop the violence", "an act of violence"),
  peacefully: note("The baby is sleeping peacefully.", "end peacefully", "live peacefully"),
  defeat: note("Our team smiled even after the defeat.", "accept defeat", "a big defeat"),
  process: note("Learning a language is a slow process.", "a long process", "the process of learning"),
  permanent: note("I'm looking for a permanent job.", "a permanent job", "permanent damage"),
  // Day 12
  invent: note("He invented a story about why he was late.", "invent an excuse", "invent a story"),
  fine: note("They fined him for parking here.", "be fined for something", "pay a fine"),
  fluent: note("She's fluent in three languages.", "fluent in English", "a fluent speaker"),
  confident: note("I feel more confident when I prepare.", "feel confident", "confident about something"),
  penalty: note("The penalty for being late is ten dollars.", "a penalty for something", "pay a penalty"),
  draft: note("This is only the first draft of my email.", "a first draft", "write a draft"),
  // Day 13
  runaway: note("The police stopped a runaway truck.", "a runaway train", "a runaway success"),
  lever: note("Pull the lever to open the door.", "pull a lever"),
  harm: note("A little rain does no harm.", "do harm", "cause harm"),
  "means to an end": note("This job is just a means to an end.", "only a means to an end"),
  identical: note("The two bags look identical.", "identical twins", "identical to something"),
  scarce: note("Water is scarce here in the summer.", "scarce food", "jobs are scarce"),
  // Day 14
  alarm: note("The fire alarm went off at midnight.", "set the alarm", "a fire alarm"),
  link: note("There's a link between sleep and health.", "a link between two things", "a weak link"),
  attacker: note("The attacker tried to guess her password.", "stop an attacker"),
  pretend: note("The kids pretend to be asleep.", "pretend to be ...", "pretend that ..."),
  colleague: note("I have lunch with my colleagues.", "a colleague from work", "a new colleague"),
  guideline: note("Follow the guidelines when you write the report.", "follow the guidelines", "safety guidelines"),
  // Day 15
  "on purpose": note("Sorry! I didn't do it on purpose.", "do something on purpose"),
  voluntary: note("The extra class is voluntary, so you can stay home.", "voluntary work"),
  obstacle: note("Money is the biggest obstacle for us.", "an obstacle to something", "get past an obstacle"),
  overcome: note("She overcame her fear of water.", "overcome a fear", "overcome a problem"),
  glory: note("The old players still talk about their days of glory.", "win glory"),
  belong: note("I feel that I belong in this team.", "belong to a group", "a place where you belong"),
  // Day 16
  moth: note("A moth flew around the lamp all night.", "a moth near the light"),
  logbook: note("The driver writes every trip in a logbook.", "keep a logbook"),
  "at random": note("I picked a book at random and loved it.", "choose at random", "pick at random"),
  observe: note("I like to sit in a café and observe people.", "observe someone", "observe that ..."),
  hypothesis: note("My hypothesis is that the cable is broken.", "test a hypothesis"),
  evidence: note("There's no evidence that he took the money.", "evidence that ...", "a piece of evidence"),
  // Day 17
  prisoner: note("The prisoner wrote a letter home every week.", "a prisoner of war"),
  chained: note("My bike is chained to the fence.", "chained to something"),
  shadow: note("The cat is afraid of its own shadow.", "in the shadow of something", "a long shadow"),
  familiar: note("Your face looks familiar. Have we met?", "look familiar", "familiar with something"),
  blinded: note("I was blinded by the car's lights.", "blinded by the light"),
  hint: note("She hinted that she wanted a new phone.", "hint at something", "hint that ..."),
  // Day 18
  crave: note("I crave chocolate after lunch.", "crave sugar", "crave attention"),
  scarcity: note("The scarcity of houses makes them expensive.", "a scarcity of water"),
  survival: note("Fire was important for human survival.", "a fight for survival"),
  generation: note("My parents' generation wrote letters.", "the younger generation", "from generation to generation"),
  trait: note("Kindness is my favourite trait in a person.", "a personality trait", "a family trait"),
  willpower: note("I don't have the willpower to stop eating chips.", "have the willpower to ..."),
  // Day 19
  vague: note("His answer was vague, so I asked again.", "a vague idea", "a vague answer"),
  reliably: note("This old car starts reliably every morning.", "work reliably"),
  deny: note("He denied that he broke the window.", "deny that ...", "deny it"),
  "thought experiment": note("Try this thought experiment: you can never use money again.", "a famous thought experiment"),
  symbol: note("The heart is a symbol of love.", "a symbol of peace"),
  convinced: note("I'm convinced that we took the wrong road.", "convinced that ...", "I'm not convinced"),
  // Day 20
  brake: note("Press the brake slowly on a wet road.", "hit the brakes", "a brake pedal"),
  limit: note("I have a limit of one coffee a day.", "a speed limit", "a time limit"),
  divide: note("Let's divide the work between us.", "divide into groups", "divide by two"),
  ambition: note("My ambition is to open a small café.", "have an ambition to ...", "full of ambition"),
  counteract: note("I drink water to counteract the salty food.", "counteract the effects of something"),
  selfish: note("It's selfish to eat the last cake without asking.", "a selfish person", "it's selfish to ..."),
  // Day 21
  chief: note("The chief reason I moved was my job.", "the chief reason", "the chief engineer"),
  traffic: note("Our website gets more traffic on Mondays.", "web traffic", "a lot of traffic"),
  gently: note("Close the door gently. The baby is asleep.", "speak gently", "touch it gently"),
  reliability: note("People love this car for its reliability.", "known for its reliability"),
  disaster: note("My first dinner party was a disaster.", "a natural disaster", "a total disaster"),
  absorb: note("A good plan can absorb a few surprises.", "absorb a shock", "absorb the cost"),
  // Day 22
  curious: note("I'm curious about how bread is made.", "curious about something", "a curious child"),
  tempo: note("This song has a fast tempo.", "a slow tempo", "at a fast tempo"),
  vocal: note("She does vocal exercises before she sings.", "vocal exercises"),
  tap: note("He taps his foot when he hears music.", "tap your foot", "tap the screen"),
  participant: note("Every participant got a T-shirt.", "a participant in a study"),
  ancient: note("We visited an ancient temple.", "ancient history", "an ancient city"),
  // Day 23
  "for the sake of": note("They stayed calm for the sake of the children.", "for the sake of peace"),
  flourish: note("My plants flourish near the window.", "help something flourish"),
  swallow: note("A swallow made its nest under our roof.", "a swallow's nest"),
  virtue: note("Being patient is a virtue.", "patience is a virtue"),
  generosity: note("Thank you for your generosity.", "an act of generosity"),
  reckless: note("Driving that fast is reckless.", "a reckless driver", "a reckless decision"),
  // Day 24
  choke: note("Our team choked in the last five minutes.", "choke under pressure"),
  passage: note("Read this passage and answer the questions.", "a passage from a book"),
  automatic: note("After a month, the new habit became automatic.", "an automatic door", "become automatic"),
  conscious: note("I'm conscious of my accent when I speak.", "conscious of something", "a conscious choice"),
  anxious: note("I get anxious before exams.", "anxious about something", "feel anxious"),
  label: note('I don\'t like the label "lazy".', "put a label on someone"),
  // Day 25
  construct: note("They're constructing a new bridge.", "construct a building"),
  deficiency: note("The test showed a deficiency in the design.", "a vitamin deficiency"),
  tangled: note("My headphones are always tangled.", "tangled hair", "get tangled"),
  dare: note("I didn't dare to ask the price.", "dare to do something", "how dare you"),
  essential: note("Sleep is essential for good health.", "essential for something", "it's essential to ..."),
  accidental: note("The fire was accidental.", "an accidental meeting"),
  // Day 26
  pedestrian: note("Drivers must stop for pedestrians.", "a pedestrian street"),
  detect: note("The alarm detects smoke.", "detect a problem", "detect smoke"),
  blame: note("Don't blame me! I wasn't even there.", "blame someone for something", "take the blame"),
  punish: note("My parents never punished us for bad marks.", "punish someone for something"),
  oversight: note("The project needs more oversight.", "under the oversight of someone"),
  tempting: note("That cake looks very tempting.", "a tempting offer", "it's tempting to ..."),
  // Day 27
  barrel: note("They keep the wine in a barrel.", "a wooden barrel"),
  microbe: note("Your hands are full of microbes, so wash them.", "a harmful microbe"),
  yeast: note("Bread needs yeast to rise.", "add the yeast"),
  sour: note("This milk has gone sour.", "a sour taste", "go sour"),
  pottery: note("I made this cup in a pottery class.", "a pottery class", "a piece of pottery"),
  trace: note("There was a trace of chocolate on his face.", "a trace of something", "without a trace"),
  // Day 28
  ban: note("Our school banned phones in class.", "ban something", "ban smoking"),
  offensive: note("Some people found the joke offensive.", "offensive to someone", "offensive language"),
  principle: note("I never lie. It's a matter of principle.", "a basic principle", "a matter of principle"),
  silence: note("They tried to silence her, but she kept speaking.", "silence someone"),
  dogma: note("She questions every dogma she hears.", "religious dogma"),
  settle: note("Let's settle this now: who is paying?", "settle an argument", "settle a question"),
  // Day 29
  loop: note("The café plays the same song on a loop.", "on a loop"),
  illusion: note("The mirror gives the illusion of a bigger room.", "the illusion of something", "an optical illusion"),
  "focus on": note("Turn off the TV and focus on your homework.", "focus on one thing", "hard to focus on"),
  exposure: note("Daily exposure to English helps a lot.", "exposure to something"),
  syllable: note('The word "banana" has three syllables.', "the first syllable"),
  interval: note("The bus comes at ten-minute intervals.", "at regular intervals"),
  // Day 30
  reward: note("I reward myself with coffee after a run.", "reward someone for something", "reward yourself with something"),
  measure: note("Money isn't a good measure of happiness.", "a measure of success"),
  cease: note("The noise ceased at midnight.", "cease to exist"),
  corrupt: note("Too much power can corrupt people.", "corrupt someone", "corrupt young people"),
  afford: note("I can't afford a new car.", "can't afford it", "afford to do something"),
  underrated: note("This little café is so underrated.", "an underrated film", "very underrated"),
};

// Four words or phrases said in each video. By video, not by day: a learner can be on another video than the plan's.
export const VIDEO_WORDS: Record<string, VideoWord[]> = {
  // Bob: How to Describe Yourself
  ovl9kM46r10: [
    phrase("afraid of", "feeling fear about something", "I'm afraid of heights, so I never look down.", "afraid of heights", "afraid of dogs"),
    phrase(
      "grow up",
      "live somewhere as a child, until you are an adult",
      "I grew up in a small town by the sea.",
      "grow up in a small town",
      "when I grow up",
    ),
    phrase(
      "middle child",
      "a child with both older and younger brothers or sisters",
      "I'm the middle child, so I'm good at sharing.",
      "I'm the middle child",
    ),
    phrase("prefer", "like one thing more than another", "I prefer tea to coffee.", "prefer tea to coffee", "I'd prefer to ..."),
  ],
  // Bob: English Greetings
  amxeGGNwwzE: [
    phrase(
      "how's it going",
      "a friendly way to ask how someone is",
      "Hey, how's it going? I haven't seen you all week.",
      "hey, how's it going?",
      "how's it going at work?",
    ),
    phrase("what's up", "an informal way to ask what someone is doing", "Hi! What's up? Are you busy?", "hey, what's up?", "what's up with you?"),
    phrase("not much", "nothing special is happening", "Not much. I'm just making dinner.", "not much, you?", "not much is happening"),
    phrase("pretty good", "quite good, in informal English", "The food was pretty good.", "I'm pretty good", "pretty good at something"),
  ],
  // Bob: How to Order Food at a Restaurant
  uUMPULuwdLI: [
    phrase(
      "I'll have",
      "what you say to choose your food or drink",
      "I'll have the chicken soup, please.",
      "I'll have the soup",
      "I'll have the same",
    ),
    phrase(
      "could I get",
      "a polite way to ask for something in a shop or café",
      "Could I get two coffees, please?",
      "could I get a coffee?",
      "could I get the bill?",
    ),
    phrase("for here", "to eat inside, not to take away", "A coffee for here, please.", "for here or to go?"),
    phrase("order", "ask for food or drink in a restaurant", "Can we order now? I'm hungry.", "order a pizza", "order for someone"),
  ],
  // Bob: Gifts and a trip to a jewelry store
  "8Ed5fcX_Yws": [
    phrase(
      "pay attention",
      "listen or watch carefully",
      "Pay attention when friends say what they like.",
      "pay attention to someone",
      "pay close attention",
    ),
    phrase("figure out", "find the answer after thinking", "I can't figure out what to buy for my dad.", "figure out a problem", "figure it out"),
    phrase("wrap", "cover a gift with paper", "I wrap every gift in blue paper.", "wrap a gift", "wrap it up"),
    phrase("occasion", "a special time or event", "I keep this dress for special occasions.", "a special occasion", "on several occasions"),
  ],
  // Bob: Common Small Talk Questions
  jciRPDMJ_ao: [
    phrase("awful", "very bad", "The traffic was awful this morning.", "feel awful", "awful weather"),
    phrase("gorgeous", "very beautiful", "The weather is gorgeous today.", "a gorgeous day", "you look gorgeous"),
    phrase("disappointing", "not as good as you hoped", "The end of the film was disappointing.", "a disappointing film", "a bit disappointing"),
    phrase("miserable", "very unhappy, or very unpleasant", "The weather was cold, wet and miserable.", "feel miserable", "miserable weather"),
  ],
  // Bob: English You Will Hear at a Restaurant
  fx4Db7QD8yU: [
    phrase("ready to order", "sure about what you want to eat", "Give us a minute. We're not ready to order yet.", "are you ready to order?"),
    phrase("enjoy your meal", "what you say to someone who is starting to eat", "Here's your soup. Enjoy your meal!", "here you go, enjoy your meal"),
    phrase("bill", "the paper that says how much you must pay", "Could we have the bill, please?", "pay the bill", "split the bill"),
    phrase("in your party", "in your group, at a restaurant", "How many people are in your party?", "how many in your party?", "a party of four"),
  ],
  // Bob: Daily Routine
  ecF1y2bI2T4: [
    phrase(
      "snooze",
      "the button that lets you sleep a few minutes more",
      "I press snooze three times every morning.",
      "press snooze",
      "hit the snooze button",
    ),
    phrase("make the bed", "put the sheets and pillows in order", "I always make the bed before breakfast.", "make the bed in the morning"),
    phrase("get dressed", "put on your clothes", "I get dressed in five minutes.", "get dressed for work", "get dressed quickly"),
    phrase("get out of bed", "leave your bed after waking up", "It's hard to get out of bed on cold days.", "get out of bed early"),
  ],
  // Bob: Small Talk for Fridays and Mondays
  "cZcwcRgKK-o": [
    phrase("catch a game", "watch a sports match", "We're going to catch a game on Saturday.", "catch a game on TV"),
    phrase("did you hear about", "a way to start talking about some news", "Did you hear about the new café?", "did you hear about the storm?"),
    phrase("any plans", "a short way to ask what someone will do", "Any plans for the weekend?", "any plans for tonight?", "any big plans?"),
    phrase(
      "how was your",
      "the start of a question about something that is over",
      "How was your weekend?",
      "how was your day?",
      "how was your trip?",
    ),
  ],
  // Bob: At a Hotel
  MYX7RVOf3Yc: [
    phrase(
      "check in",
      "say you have arrived at a hotel and get your key",
      "We can check in after two o'clock.",
      "check in at a hotel",
      "check in online",
    ),
    phrase(
      "complimentary",
      "free, given to guests as something extra",
      "Breakfast is complimentary at this hotel.",
      "a complimentary breakfast",
      "complimentary coffee",
    ),
    phrase(
      "vending machine",
      "a machine that sells snacks and drinks",
      "I got some water from the vending machine.",
      "a drink from the vending machine",
    ),
    phrase(
      "front desk",
      "the place in a hotel where guests get help",
      "Ask at the front desk for a map.",
      "at the front desk",
      "call the front desk",
    ),
  ],
  // Bob: Canadian Snacks
  NDwGlzf2B9s: [
    phrase("in a pinch", "when there is nothing better", "Crackers will do for dinner in a pinch.", "it will do in a pinch"),
    phrase("cup of tea", "something you like, mostly used with not", "Very sweet snacks are not my cup of tea.", "it's not my cup of tea"),
    phrase("flavour", "the taste of a food or drink", "My favourite flavour is vanilla.", "a strong flavour", "my favourite flavour"),
    phrase("crunchy", "hard and making a noise when you bite it", "I like my cookies crunchy.", "crunchy chips", "a crunchy apple"),
  ],
  // Bob: How and When to Talk to Strangers
  zsYrrKKmMZ0: [
    phrase("excuse me", "polite words to get someone's attention", "Excuse me, is this seat free?", "excuse me, where is ...?"),
    phrase("in line", "standing with others and waiting for your turn", "We talked while we waited in line.", "wait in line", "stand in line"),
    phrase("stranger", "a person you don't know", "A stranger helped me with my bags.", "a complete stranger", "talk to strangers"),
    phrase(
      "directions",
      "words that tell you how to get to a place",
      "I asked a police officer for directions.",
      "ask for directions",
      "give someone directions",
    ),
  ],
  // Bob: At the Airport
  "43xsHPFMMOU": [
    phrase(
      "drop off",
      "take someone to a place and leave them there",
      "My brother will drop me off at the airport.",
      "drop someone off",
      "drop off a bag",
    ),
    phrase("pick up", "go and get someone from a place", "Can you pick me up at six?", "pick someone up", "pick up the kids"),
    phrase("boarding pass", "the card you need to get on a plane", "I have my boarding pass on my phone.", "show your boarding pass"),
    phrase("line up", "stand one behind another and wait", "We had to line up for an hour.", "line up for something", "line up here"),
  ],
  // Bob: At the Shopping Mall
  HQUW4T0w2zY: [
    phrase("go shopping", "visit shops to buy things", "I go shopping with my sister once a month.", "go shopping for clothes"),
    phrase("grab", "get something quickly", "Let's grab some lunch first.", "grab a coffee", "grab a seat"),
    phrase("food court", "the part of a mall with many places to eat", "We met at the food court at noon.", "eat at the food court"),
    phrase("clothing store", "a shop that sells clothes", "She works in a clothing store.", "at a clothing store"),
  ],
  // Bob: 14 Ways to Answer "How's it going?"
  bOQZkKqtUXU: [
    phrase("can't complain", "things are fine", "Work is busy, but I can't complain.", "I can't complain"),
    phrase("same old, same old", "nothing has changed", "How's work? Oh, same old, same old.", "oh, same old, same old"),
    phrase(
      "one thing after another",
      "many problems, each soon after the last",
      "Today was just one thing after another.",
      "it's one thing after another",
    ),
    phrase("could be worse", "things are not great but not too bad", "How's work? Could be worse.", "it could be worse"),
  ],
  // Bob: How to Describe Being Sick
  cs5US0Tpi1A: [
    phrase("under the weather", "a little sick", "I feel a bit under the weather today.", "feel under the weather"),
    phrase("sick day", "a day off work because you are ill", "I took a sick day on Monday.", "take a sick day"),
    phrase("take it easy", "rest and not do much", "The doctor told me to take it easy.", "take it easy for a few days"),
    phrase("fever", "a body temperature that is too high", "He has a fever, so he's staying home.", "have a fever", "a high fever"),
  ],
  // Bob: Describing Location and Motion
  _UwT0tC5JTk: [
    phrase("next to", "beside", "There's a small park next to my house.", "sit next to someone", "right next to"),
    phrase("upside down", "with the top part at the bottom", "You're holding the map upside down.", "hold it upside down", "turn it upside down"),
    phrase(
      "in front of",
      "before something, not behind it",
      "A big tree stands in front of our window.",
      "in front of the house",
      "right in front of you",
    ),
    phrase("between", "with one thing on each side", "The bank is between the café and the park.", "between two things", "between you and me"),
  ],
  // Bob: What Are You Up To?
  "4O8GbPwwSzg": [
    phrase("these days", "now, in this part of your life", "I'm really busy these days.", "I'm busy these days", "what do you do these days?"),
    phrase("lately", "in the last few days or weeks", "I've been cooking a lot lately.", "I've been tired lately", "have you seen her lately?"),
    phrase("up to", "doing, in a question about what someone does", "What are you up to tonight?", "what are you up to?", "not up to much"),
    phrase("right now", "at this moment", "I can't talk right now.", "I'm busy right now", "do it right now"),
  ],
  // Bob: Clothing and How People Dress
  Do9ikN_NqtE: [
    phrase(
      "overdressed",
      "wearing clothes that are too smart for the place",
      "I wore a suit and felt overdressed.",
      "feel overdressed",
      "overdressed for a party",
    ),
    phrase("comfy", "comfortable, in an informal way", "I change into comfy clothes after work.", "comfy shoes", "a comfy chair"),
    phrase("layers", "clothes worn one over another", "Wear layers, because it gets cold at night.", "wear layers", "a few warm layers"),
    phrase("dress code", "rules about what you must wear", "What's the dress code for the party?", "a strict dress code", "follow the dress code"),
  ],
  // Bob: At the Gym
  "8vuzfcVel6I": [
    phrase("in shape", "healthy and fit", "I run to stay in shape.", "get in shape", "stay in shape"),
    phrase("warm up", "do light exercise before the hard part", "I warm up for five minutes first.", "warm up before a run"),
    phrase("work out", "do exercise to get fit", "I work out twice a week.", "work out at the gym", "work out at home"),
    phrase(
      "stretch",
      "make your arms or legs long to loosen the muscles",
      "I stretch for five minutes every morning.",
      "stretch your legs",
      "stretch before a run",
    ),
  ],
  // Bob: Talking About Towns and Cities
  KLnH1HHzaho: [
    phrase(
      "busy street",
      "a street with a lot of traffic",
      "I live on a busy street, so I close the windows.",
      "live on a busy street",
      "cross a busy street",
    ),
    phrase("green space", "an area with grass and trees", "My city needs more green space.", "a lot of green space"),
    phrase(
      "parking lot",
      "a place where people leave their cars",
      "The parking lot is full on Saturdays.",
      "a full parking lot",
      "in the parking lot",
    ),
    phrase(
      "close-knit community",
      "a place where people know and help each other",
      "I grew up in a close-knit community.",
      "a small, close-knit community",
      "a close-knit family",
    ),
  ],
  // Bob: Job Interview Questions
  "-AOQl94ZYn8": [
    phrase("strength", "something you are good at", "My biggest strength is staying calm.", "my biggest strength", "strengths and weaknesses"),
    phrase("weakness", "something you are not good at", "My weakness is that I say yes to everything.", "my main weakness", "a weakness for sweets"),
    phrase("motivate", "make someone want to work hard", "Good teammates motivate me.", "motivate someone to do something", "feel motivated"),
    phrase("on time", "not late", "The bus is never on time.", "be on time", "arrive on time"),
  ],
  // Bob: At a Movie Theatre
  MqvCqskYor8: [
    phrase("see a movie", "watch a film, mostly in a movie theatre", "Let's see a movie on Friday.", "go to see a movie"),
    phrase("horror", "films made to scare you", "I can't sleep after a horror movie.", "a horror movie", "a horror story"),
    phrase("snack bar", "a place that sells small things to eat and drink", "I always stop at the snack bar first.", "at the snack bar"),
    phrase("buy a ticket", "pay so you can go in or travel", "We can buy a ticket at the door.", "buy a ticket for a show", "buy a ticket online"),
  ],
  // Bob: Talking About a Long Weekend
  DW_G5c7zXhM: [
    phrase(
      "long weekend",
      "a weekend with one extra day off",
      "We went to the beach on the long weekend.",
      "over the long weekend",
      "have a long weekend",
    ),
    phrase("day off", "a day when you don't work", "Friday is my day off.", "have a day off", "take a day off"),
    phrase("personal day", "a day off you take for your own reasons", "I took a personal day to move house.", "take a personal day"),
    phrase("relax", "rest and stop working or worrying", "I just want to relax this weekend.", "relax at home", "time to relax"),
  ],
  // Bob: Phone Phrases
  u40ZKHC98k0: [
    phrase("cutting out", "when the sound on a call stops and starts", "You're cutting out. Can you say that again?", "you're cutting out"),
    phrase("bad connection", "a call or internet link that doesn't work well", "Sorry, we have a bad connection.", "we have a bad connection"),
    phrase("gotta go", "have to leave, in very informal English", "I gotta go. Talk to you later!", "sorry, I gotta go"),
    phrase("hang up", "end a phone call", "Don't hang up! I have one more question.", "hang up on someone", "hang up the phone"),
  ],
  // Bob: A Beautiful Spring Day
  rodSOxxpvcE: [
    phrase(
      "look forward to",
      "feel happy about something that will happen",
      "I look forward to the summer holidays.",
      "look forward to the weekend",
      "look forward to seeing you",
    ),
    phrase("clean up", "make a place tidy", "We clean up the garden every spring.", "clean up the kitchen", "clean up after dinner"),
    phrase("puddle", "a small pool of water after rain", "My dog jumps into every puddle.", "step in a puddle", "jump over a puddle"),
    phrase("sunshine", "light and warmth from the sun", "Let's sit outside and enjoy the sunshine.", "enjoy the sunshine", "in the sunshine"),
  ],
  // Bob: Ways to Say Thank You
  "D4Oi6OJSK-k": [
    phrase("thanks a lot", "a warm way to say thank you", "Thanks a lot for your help.", "thanks a lot for your help"),
    phrase("grateful", "feeling thankful", "I'm grateful for my family.", "grateful for something", "grateful to someone"),
    phrase("thanks a bunch", "a friendly, informal thank you", "Thanks a bunch for the ride!", "thanks a bunch for coming"),
    phrase("thanks a million", "a very warm, informal thank you", "You saved my day. Thanks a million!", "thanks a million for ..."),
  ],
  // Bob: How to Describe Places
  SmSRH7kpdYA: [
    phrase("around the corner", "very near", "There's a bakery just around the corner.", "just around the corner"),
    phrase("off the beaten path", "in a place where few people go", "We found a beach off the beaten path.", "a place off the beaten path"),
    phrase("middle of nowhere", "a place far from any town", "The hotel was in the middle of nowhere.", "in the middle of nowhere"),
    phrase("tucked away", "in a quiet place that is hard to see", "The café is tucked away behind the church.", "tucked away in a corner"),
  ],
  // Bob: 12 Phrases to Use at Work
  VvK6aZ61oxQ: [
    phrase("back at it", "working again after a break", "The holiday is over, so I'm back at it.", "I'm back at it", "back at it again"),
    phrase("get down to business", "start the real work", "Let's have a coffee, then get down to business.", "let's get down to business"),
    phrase("go the extra mile", "do more than people expect", "Our teacher always goes the extra mile.", "go the extra mile for someone"),
    phrase(
      "make headway",
      "move forward with something difficult",
      "I'm finally making headway with my report.",
      "make headway on something",
      "make some headway",
    ),
  ],
  // Bob: Ways to Wish Someone Well
  puIjSYTsDwo: [
    phrase(
      "all the best",
      "a kind way to wish someone success",
      "All the best with your new job!",
      "all the best with something",
      "wish someone all the best",
    ),
    phrase("good luck", "I hope things go well for you", "Good luck with your exam tomorrow.", "good luck with something", "good luck!"),
    phrase("thinking of you", "kind words for a friend in a hard time", "I'll be thinking of you on Monday.", "we're thinking of you"),
    phrase("best of luck", "a kind way to say good luck", "Best of luck with the interview!", "best of luck with something"),
  ],
  // Bob: Ways to Ask for Help
  J2t1Ncy6Yg0: [
    phrase("give me a hand", "help me", "Can you give me a hand with this box?", "give me a hand with something", "give someone a hand"),
    phrase("could use", "would be happy to have", "I could use a little help here.", "I could use a break", "I could use some help"),
    phrase("able to", "can do something", "Would you be able to help me move?", "be able to do something", "are you able to come?"),
    phrase("stuck", "not able to move or go on", "I'm stuck. Can you explain this question?", "stuck in traffic", "get stuck"),
  ],
  // VOA, day 1
  "voa-3113733": [
    phrase(
      "new to",
      "having just come to a place or started something",
      "I'm new to this city, so I get lost a lot.",
      "new to the job",
      "new to the area",
    ),
    phrase("roommate", "a person who shares a room or home with you", "My roommate cooks and I clean.", "live with a roommate"),
    phrase("nice to meet you", "what you say when you meet someone the first time", "Hi, I'm Ben. Nice to meet you!", "nice to meet you too"),
    phrase(
      "where are you from",
      "a question about someone's home town or country",
      "Where are you from? I love your accent.",
      "where are you from originally?",
    ),
  ],
  // VOA, day 2
  "voa-3355849": [
    phrase(
      "all over the world",
      "in or from every part of the world",
      "People all over the world drink tea.",
      "from all over the world",
      "travel all over the world",
    ),
    phrase(
      "monument",
      "a building or statue that helps people remember someone",
      "The monument is in the middle of the park.",
      "a famous monument",
      "visit a monument",
    ),
    phrase("tourist", "a person who visits a place for fun", "The old town is full of tourists.", "a tourist map", "a busy tourist area"),
    phrase("look at", "turn your eyes to something to see it", "Look at that beautiful sky!", "look at the view", "look at me"),
  ],
  // VOA, day 3
  "voa-3301733": [
    phrase("make jokes", "say funny things", "My uncle makes jokes about everything.", "make jokes about something"),
    phrase("make people laugh", "do or say something funny for others", "She's good at making people laugh.", "make someone laugh"),
    phrase("family tree", "a drawing that shows the people in a family", "We made a family tree for my grandfather.", "draw a family tree"),
    phrase("cousin", "the child of your aunt or uncle", "My cousin and I are the same age.", "a first cousin", "visit my cousins"),
  ],
  // VOA, day 4
  "voa-3355785": [
    phrase("as usual", "in the way that happens most of the time", "The bus was late, as usual.", "busy as usual", "as usual, I ..."),
    phrase("errand", "a short trip to do or buy something", "I have a few errands to do after work.", "do errands", "run an errand"),
    phrase("see a movie", "watch a film, mostly in a movie theater", "Let's see a movie on Friday.", "go to see a movie"),
    phrase("how about you", "a way to ask someone the same question", "I'm fine, thanks. How about you?", "I like it. How about you?"),
  ],
  // VOA, day 5
  "voa-3406732": [
    phrase("come with me", "go somewhere together with me", "Can you come with me to the doctor?", "do you want to come with me?"),
    phrase("take a test", "answer questions that show what you know", "I have to take a test on Monday.", "take a driving test", "pass a test"),
    phrase("perform", "sing, dance or act for other people", "My daughter will perform at the school party.", "perform a song", "perform on stage"),
    phrase("sound like", "seem, from what you hear", "That sounds like fun!", "sounds like a plan", "you sound like your mom"),
  ],
  // VOA, day 6
  "voa-3357748": [
    phrase("take out", "remove something from a place", "Take out your books, please.", "take out the trash", "take out some money"),
    phrase("fact", "something that is true", "It's a fact that we need sleep.", "in fact", "a fun fact"),
    phrase(
      "feelings",
      "what you feel inside, like love or anger",
      "I don't like to talk about my feelings.",
      "show your feelings",
      "hurt someone's feelings",
    ),
    phrase("sure thing", "a friendly way to say yes", "Can you help me? Sure thing!", "sure thing, boss"),
  ],
  // VOA, day 7
  "voa-3413753": [
    phrase("food truck", "a truck that sells hot food on the street", "We had tacos from a food truck.", "eat at a food truck"),
    phrase("out of", "with none left", "We're out of milk again.", "run out of time", "out of bread"),
    phrase(
      "go on a trip",
      "travel somewhere and come back",
      "We're going on a trip to the mountains.",
      "go on a trip to ...",
      "go on a business trip",
    ),
    phrase(
      "around the world",
      "to or in many countries",
      "She wants to sail around the world.",
      "travel around the world",
      "people around the world",
    ),
  ],
  // VOA, day 8
  "voa-3723588": [
    phrase("borrow", "take something and give it back later", "Can I borrow your pen for a minute?", "borrow from someone", "borrow money"),
    phrase("lend", "give something to someone for a short time", "Could you lend me an umbrella?", "lend someone something"),
    phrase("return", "give or take something back", "I must return this book by Friday.", "return something to someone", "return a book"),
    phrase("sharp", "able to cut easily", "Be careful, that knife is sharp.", "a sharp knife", "sharp scissors"),
  ],
  // VOA, day 9
  "voa-3522798": [
    phrase(
      "right place",
      "the correct or best place for something",
      "You want good coffee? You came to the right place.",
      "come to the right place",
      "in the right place",
    ),
    phrase("this way", "in this direction", "Come this way, please.", "walk this way", "is it this way?"),
    phrase("see you later", "goodbye, when you'll meet again soon", "I have to go. See you later!", "see you later today"),
    phrase("full of surprises", "often doing things people don't expect", "My grandmother is full of surprises.", "you're full of surprises"),
  ],
  // VOA, day 10
  "voa-3323771": [
    phrase("how about", "used to suggest something", "How about pizza tonight?", "how about Friday?", "how about going out?"),
    phrase("casual", "relaxed, not formal", "We can wear casual clothes at work.", "casual clothes", "a casual chat"),
    phrase("right size", "not too big and not too small", "These shoes aren't the right size.", "just the right size", "find the right size"),
    phrase("match", "look good together", "Your bag matches your shoes.", "match something", "match your shoes"),
  ],
  // VOA, day 11
  "voa-3571922": [
    phrase("ingredient", "one of the foods used to make a dish", "The main ingredient is rice.", "fresh ingredients", "the main ingredient"),
    phrase("shopping list", "a list of things you need to buy", "Eggs are on the shopping list.", "write a shopping list", "on the shopping list"),
    phrase("guest", "a person you invite to your home or party", "We have six guests for dinner tonight.", "a hotel guest", "invite guests"),
    phrase("too much", "more than you need or want", "I ate too much at lunch.", "too much time", "cost too much"),
  ],
  // VOA, day 12
  "voa-3737352": [
    phrase("how can I help", "what you say to offer help", "You look worried. How can I help?", "how can I help you?"),
    phrase(
      "pull yourself together",
      "become calm again after being upset",
      "Stop crying and pull yourself together.",
      "try to pull yourself together",
    ),
    phrase("out of gas", "with no fuel left in the car", "We were out of gas in the middle of the night.", "run out of gas"),
    phrase("fix", "make something work again", "Can you fix my bike?", "fix a car", "fix a problem"),
  ],
  // VOA, day 13
  "voa-3225958": [
    phrase("work out", "do exercise to get fit", "I work out twice a week.", "work out at the gym", "work out at home"),
    phrase("across from", "on the other side of the street or room", "The school is across from the park.", "right across from the bank"),
    phrase("next to", "beside", "There's a small park next to my house.", "sit next to someone", "right next to"),
    phrase("that way", "in that direction", "The station is that way.", "go that way", "look that way"),
  ],
  // VOA, day 14
  "voa-3285228": [
    phrase("turn right", "change direction to the right side", "Turn right at the traffic lights.", "turn right at the corner", "then turn right"),
    phrase("go straight", "continue without turning", "Go straight for five minutes.", "go straight ahead", "just go straight"),
    phrase("see you soon", "goodbye, when you'll meet again in a short time", "I'm on my way. See you soon!", "see you soon, bye"),
    phrase("exit", "leave a building or a station", "Exit the building through the back door.", "exit the station", "exit through the back door"),
  ],
  // VOA, day 15
  "voa-3293986": [
    phrase("on the corner", "where two streets meet", "There's a café on the corner.", "on the corner of the street"),
    phrase("behind", "at the back of something", "The car park is behind the hotel.", "right behind you", "stand behind someone"),
    phrase("near here", "not far from this place", "Is there a bank near here?", "somewhere near here"),
    phrase("far from", "a long way away from", "My office is far from home.", "not far from here", "far from perfect"),
  ],
  // VOA, day 16
  "voa-3960391": [
    phrase("budget", "the money you plan to spend", "We have a small budget for this trip.", "on a budget", "a budget cut"),
    phrase("update", "add new information to something", "I need to update my phone.", "update a list", "update your phone"),
    phrase("give out", "give something to many people", "The teacher gave out the books.", "give out free food"),
    phrase(
      "assignment",
      "a piece of work someone gives you",
      "My first assignment was to write a short story.",
      "a homework assignment",
      "a new assignment",
    ),
  ],
  // VOA, day 17
  "voa-4027340": [
    phrase("take turns", "do something one after another", "We take turns to cook dinner.", "take turns doing something"),
    phrase("point of view", "a way of thinking about something", "Try to see it from her point of view.", "from my point of view"),
    phrase("promise", "say that you will surely do something", "I promise I'll call you tonight.", "promise to do something", "promise that ..."),
    phrase("by the time", "when something happens, or before it", "By the time I got home, dinner was cold.", "by the time you read this"),
  ],
  // VOA, day 18
  "voa-3960471": [
    phrase("team up", "work together with someone", "Let's team up for this project.", "team up with someone"),
    phrase("throw away", "put something in the trash", "Don't throw away that box.", "throw something away"),
    phrase(
      "find out",
      "get information about something",
      "I need to find out when the shop opens.",
      "find out about something",
      "find out the truth",
    ),
    phrase("be yourself", "act in your natural way", "Don't be nervous. Just be yourself.", "just be yourself"),
  ],
  // VOA, day 19
  "voa-3647264": [
    phrase("suddenly", "quickly, when you don't expect it", "Suddenly, all the lights went out.", "stop suddenly", "then suddenly"),
    phrase("yell", "shout very loudly", "You don't have to yell. I can hear you.", "yell at someone", "yell for help"),
    phrase("run after", "run to try to catch someone", "I ran after the bus but missed it.", "run after someone"),
    phrase("get on", "go onto a bus, train or plane", "We got on the wrong train.", "get on the bus", "get on a plane"),
  ],
  // VOA, day 20
  "voa-4034187": [
    phrase("run away", "leave a place fast to escape", "My cat ran away when it saw the dog.", "run away from something"),
    phrase("see your point", "understand what someone means", "I see your point, but I don't agree.", "I see your point"),
    phrase("back and forth", "one way and then the other, many times", "He walked back and forth in the room.", "go back and forth"),
    phrase("have fun", "enjoy yourself", "Did you have fun at the party?", "have fun with friends", "have fun!"),
  ],
  // VOA, day 21
  "voa-4064553": [
    phrase(
      "go through",
      "move from one side of something to the other",
      "The road goes through a small town.",
      "go through a door",
      "go through a tunnel",
    ),
    phrase("along the river", "next to the river, following it", "We walked along the river after dinner.", "a walk along the river"),
    phrase("fun fact", "a small, interesting piece of information", "Fun fact: honey never goes bad.", "here's a fun fact"),
    phrase("on the left", "on the left side", "My house is the second one on the left.", "the first door on the left"),
  ],
  // VOA, day 22
  "voa-4035571": [
    phrase("have a seat", "a polite way to say sit down", "Please have a seat. She'll be here soon.", "come in and have a seat"),
    phrase("on fire", "burning", "Help! The kitchen is on fire!", "catch fire", "set something on fire"),
    phrase(
      "romantic",
      "full of love, or good for two people in love",
      "They had a romantic dinner by the sea.",
      "a romantic movie",
      "a romantic dinner",
    ),
    phrase("cozy", "warm, small and comfortable", "Our living room is small but cozy.", "a cozy room", "feel cozy"),
  ],
  // VOA, day 23
  "voa-4079037": [
    phrase("I wish", "used to say you want something that isn't true", "I wish I had more time.", "I wish I could", "I wish you were here"),
    phrase("one day", "at some time in the future", "One day I want to live by the sea.", "maybe one day", "one day soon"),
    phrase("check out", "look at something because it is interesting", "Let's check out the new bookshop.", "check it out", "check out a place"),
    phrase("go back", "return to a place", "I have to go back to work now.", "go back home", "go back to sleep"),
  ],
  // VOA, day 24
  "voa-4064769": [
    phrase(
      "take a tour",
      "visit a place with someone who shows it to you",
      "We took a tour of the old city.",
      "take a tour of a museum",
      "a guided tour",
    ),
    phrase("gotta run", "have to leave quickly, in very informal English", "It's late. Gotta run!", "I've gotta run"),
    phrase("on your left", "on the left side of you", "The bank is on your left.", "coming up on your left"),
    phrase("preposition", "a small word like in, on or under", "I always forget which preposition to use.", "use the right preposition"),
  ],
  // VOA, day 25
  "voa-4102755": [
    phrase("blizzard", "a snowstorm with strong wind", "The blizzard closed all the roads.", "a big blizzard", "in a blizzard"),
    phrase(
      "weather forecast",
      "a report about the weather in the next days",
      "The weather forecast says it will rain.",
      "check the weather forecast",
    ),
    phrase("in real time", "at the same moment as it happens", "You can follow the bus in real time.", "see it in real time"),
    phrase("wait for", "stay until someone or something comes", "I waited for you for an hour.", "wait for the bus", "wait for me"),
  ],
  // VOA, day 26
  "voa-4074883": [
    phrase("responsibility", "something you must take care of", "A baby is a big responsibility.", "a big responsibility", "take responsibility for"),
    phrase("spend time with", "be together with someone", "I spend time with my parents on Sundays.", "spend more time with someone"),
    phrase("parade", "people walking through the streets to celebrate", "We watched the parade from our window.", "a street parade"),
    phrase("contest", "a game or event that people try to win", "She won a singing contest.", "win a contest", "enter a contest"),
  ],
  // VOA, day 27
  "voa-3312239": [
    phrase("unusual", "different from what is normal", "It's unusual to see snow here.", "an unusual name", "something unusual"),
    phrase("feel bored", "have nothing interesting to do", "I feel bored on rainy days.", "feel bored at work"),
    phrase("look for", "try to find", "I'm looking for my keys.", "look for a job", "look for something new"),
    phrase("birthday party", "a party for the day someone was born", "Are you coming to my birthday party?", "have a birthday party"),
  ],
  // VOA, day 28
  "voa-4139015": [
    phrase("stay calm", "not get angry, worried or excited", "Stay calm and speak slowly.", "try to stay calm"),
    phrase("get over", "feel well or happy again after something bad", "It took me a week to get over that cold.", "get over a fear", "get over it"),
    phrase("fear", "the bad feeling when you think you are in danger", "I have a fear of flying.", "a fear of heights", "full of fear"),
    phrase("backyard", "the land behind a house", "The kids are playing in the backyard.", "in the backyard"),
  ],
  // VOA, day 29
  "voa-4145716": [
    phrase("busy as a bee", "very busy", "Mom is busy as a bee before the holidays.", "as busy as a bee"),
    phrase("local", "from the area near you", "We buy local fruit at the market.", "local food", "a local shop"),
    phrase("plant", "put something in the ground to grow", "I planted some tomatoes last week.", "plant a tree", "plant some flowers"),
    phrase("honey", "the sweet food that bees make", "I put honey in my tea.", "a jar of honey"),
  ],
  // VOA, day 30
  "voa-4159000": [
    phrase("made for each other", "perfect as a couple", "Those two are made for each other.", "we were made for each other"),
    phrase("so do I", "used to say that you do the same", "You love coffee? So do I!", "so do I", "so does he"),
    phrase("either", "used after not, to say that something is also untrue", "I can't swim either.", "me either", "I don't either"),
    phrase("have in common", "share the same interests or ideas", "We have a lot in common.", "have nothing in common"),
  ],
  // English Sponge, day 1
  "4SLlF4clbYI": [
    phrase(
      "take care of",
      "give someone or something the help it needs",
      "I take care of my little brother.",
      "take care of yourself",
      "take care of a pet",
    ),
    phrase("close to", "near", "I live close to my office.", "close to the sea", "close to my family"),
    phrase("far away", "a long distance from here", "My best friend lives far away.", "far away from home"),
    phrase(
      "spend time",
      "use time doing something or being with someone",
      "I like to spend time outside.",
      "spend time with family",
      "spend time reading",
    ),
  ],
  // English Sponge, day 2
  VjVFUs5y3WQ: [
    phrase("keep warm", "stay warm when it is cold", "I wear two sweaters to keep warm.", "try to keep warm"),
    phrase("give back", "do something good for people who helped you", "I teach for free to give back to my town.", "give back to the community"),
    phrase("share", "have or use something with someone else", "I share a room with my sister.", "share a room", "share your food"),
    phrase("get to know", "learn more about someone or something", "I'd like to get to know my neighbours.", "get to know each other"),
  ],
  // English Sponge, day 3
  "d-Q5ua6czFs": [
    phrase("stay late", "not leave until after the usual time", "I had to stay late at work.", "stay late at the office"),
    phrase("go dancing", "go out to dance", "We go dancing on Fridays.", "go dancing with friends"),
    phrase("hard work", "a lot of effort", "Thank you for all your hard work.", "it's hard work", "hard work pays off"),
    phrase("surprise", "something you don't expect", "The party was a surprise for my dad.", "a nice surprise", "what a surprise"),
  ],
  // English Sponge, day 4
  BTo8wSy_QCI: [
    phrase("wake up", "stop sleeping", "I wake up at six every day.", "wake up early", "wake someone up"),
    phrase("have a shower", "wash your body under falling water", "I have a shower before breakfast.", "have a hot shower"),
    phrase("leave work", "go away from your job at the end of the day", "I leave work at five.", "leave work early"),
    phrase("go to bed", "get into bed to sleep", "I went to bed late last night.", "go to bed early", "time to go to bed"),
  ],
  // English Sponge, day 5
  gpxky5lT7jA: [
    phrase("turn on", "make a machine or light start", "Can you turn on the fan?", "turn on the light", "turn it on"),
    phrase("turn off", "make a machine or light stop", "Turn off the TV, please.", "turn off your phone", "turn it off"),
    phrase("get ready", "do what you need to do before something", "I get ready for bed at ten.", "get ready for work"),
    phrase("yawn", "open your mouth wide because you are tired", "I yawned all through the meeting.", "start to yawn", "yawn all day"),
  ],
  // English Sponge, day 6
  FEs2WL3SUGk: [
    phrase("next week", "in the week after this one", "I start my new job next week.", "early next week", "see you next week"),
    phrase("might", "used when something is possible but not sure", "I might stay home tonight.", "I might be late", "it might rain"),
    phrase("have to", "must", "I have to work on Saturday.", "I have to go", "you don't have to"),
    phrase("walk the dog", "take a dog outside for a walk", "I walk the dog before breakfast.", "walk the dog in the park"),
  ],
  // English Sponge, day 7
  oiNjevJGadM: [
    phrase("order", "ask for food or drink in a café or restaurant", "Are you ready to order?", "order a drink", "order some food"),
    phrase("pay the bill", "give the money for a meal or service", "Let me pay the bill this time.", "pay the phone bill"),
    phrase("waiter", "a person who brings food in a restaurant", "The waiter forgot our drinks.", "call the waiter", "ask the waiter"),
    phrase("coffee shop", "a place that sells coffee and small meals", "We met at a coffee shop near the station.", "a small coffee shop"),
  ],
  // English Sponge, day 8
  t0CzY96Bsl0: [
    phrase("wipe", "clean something with a cloth", "I'll wipe the table after dinner.", "wipe your hands", "wipe the table"),
    phrase("collect", "bring things together", "Can you collect all the cups?", "collect the plates", "collect stamps"),
    phrase("pour", "make a drink go into a cup or glass", "Could you pour me some tea?", "pour some milk", "pour the water"),
    phrase("pot of tea", "tea made in a pot, enough for a few cups", "Shall we get a pot of tea?", "make a pot of tea"),
  ],
  // English Sponge, day 9
  ApEKUU5OT4w: [
    phrase("watch out", "be careful, there is danger", "Watch out! There's a car coming.", "watch out for something"),
    phrase("have a nice day", "friendly words when you say goodbye", "Thanks for coming. Have a nice day!", "have a nice day at work"),
    phrase("slice", "a thin, flat piece of food", "I'd like a slice of pizza, please.", "a slice of bread", "a slice of cake"),
    phrase("sidewalk", "the path for people beside a road, in American English", "Don't ride your bike on the sidewalk.", "walk on the sidewalk"),
  ],
  // English Sponge, day 10
  yfoMWzJjGGg: [
    phrase("in total", "when everything is added together", "It cost thirty dollars in total.", "ten people in total"),
    phrase("groceries", "food and other things you buy for the home", "I buy groceries on Saturdays.", "buy groceries", "a bag of groceries"),
    phrase("till", "the place in a shop where you pay", "There was a long line at the till.", "pay at the till"),
    phrase("cheaper", "costing less money", "It's cheaper to cook at home.", "much cheaper", "cheaper than ..."),
  ],
  // English Sponge, day 11
  "4EnHaDLE-cc": [
    phrase("get a haircut", "have someone cut your hair", "I need to get a haircut before the wedding.", "get a new haircut"),
    phrase("rinse", "wash something with clean water", "Rinse the glass before you use it.", "rinse your hair", "rinse out the soap"),
    phrase("brush off", "remove small things with a brush or your hand", "She brushed off the snow from her coat.", "brush off the dust"),
    phrase("mirror", "glass that you can see yourself in", "I looked in the mirror and laughed.", "look in the mirror"),
  ],
  // English Sponge, day 12
  "0aX-xbTLBxo": [
    phrase("pick out", "choose", "Help me pick out a gift for Dad.", "pick out a shirt"),
    phrase("try on", "put on clothes to see if they fit", "Can I try on this jacket?", "try it on", "try on some shoes"),
    phrase("suit", "look good on someone", "That colour really suits you.", "it suits you", "suit someone"),
    phrase("over the moon", "extremely happy", "She was over the moon about the baby.", "over the moon about something"),
  ],
  // English Sponge, day 13
  SefOJ2iEcUM: [
    phrase("follow", "go along a road, or go after someone", "Follow this road to the end.", "follow me", "follow the signs"),
    phrase("intersection", "a place where roads cross", "Turn left at the next intersection.", "a busy intersection"),
    phrase("go back", "return to a place", "Let's go back to the hotel.", "go back home", "go back to work"),
    phrase("turn left", "change direction to the left side", "Turn left after the bank.", "turn left at the corner"),
  ],
  // English Sponge, day 14
  nfIMJbm_obw: [
    phrase("take a left", "turn left, in informal English", "Take a left at the lights.", "take a right", "take a left here"),
    phrase("traffic lights", "the red, yellow and green lights on a road", "Stop at the traffic lights.", "at the traffic lights"),
    phrase("go straight", "continue without turning", "Go straight until you see the park.", "go straight ahead", "just go straight"),
    phrase("in luck", "having good luck", "You're in luck: there's one ticket left.", "you're in luck"),
  ],
  // English Sponge, day 15
  "I5LtS-u21ag": [
    phrase("queue", "a line of people who are waiting", "There's a long queue outside the shop.", "join the queue", "wait in a queue"),
    phrase("platform", "the place where you get on a train", "Our train leaves from platform two.", "on the platform"),
    phrase("get off", "leave a bus, train or plane", "We get off at the next stop.", "get off the bus", "get off the train"),
    phrase("ticket", "a card or paper you buy to travel or go in", "I bought my ticket online.", "a train ticket", "a ticket to London"),
  ],
  // English Sponge, day 16
  QQK7rgM3Mhk: [
    phrase("run away", "leave a place fast to escape", "The dog might run away.", "run away from something"),
    phrase("bark", "make the sound a dog makes", "Their dog barks all night.", "bark at someone", "bark loudly"),
    phrase("feed", "give food to a person or animal", "I feed the cat twice a day.", "feed the dog", "feed a baby"),
    phrase("lead", "a long strap for walking a dog, in British English", "Keep your dog on a lead in the park.", "on a lead"),
  ],
  // English Sponge, day 17
  LqSJ09k7wdA: [
    phrase(
      "background",
      "the part of a picture behind the main thing",
      "Who is that in the background?",
      "in the background",
      "in the background of a photo",
    ),
    phrase("take a photo", "make a picture with a camera or phone", "Could you take a photo of us?", "take a photo of something"),
    phrase("closely", "with a lot of attention", "Look closely and you'll see a bird.", "look closely", "watch closely"),
    phrase("rainbow", "the colours you see in the sky after rain", "We saw a rainbow over the sea.", "see a rainbow"),
  ],
  // English Sponge, day 18
  yKKTJZuSvkI: [
    phrase(
      "go through",
      "move from one side of something to the other",
      "You have to go through the gate.",
      "go through a door",
      "go through a tunnel",
    ),
    phrase("middle of", "the centre of something", "There's a tree in the middle of the field.", "in the middle of the night"),
    phrase("made of", "used to say what something is built from", "The table is made of wood.", "made of glass", "what's it made of?"),
    phrase("field", "an open area of land with grass or plants", "The horses run in the field.", "a football field", "in the field"),
  ],
  // English Sponge, day 19
  aIs3Zuf5Nnw: [
    phrase("off you go", "used to tell someone they can leave or start", "You have your bag? Off you go!", "OK, off you go"),
    phrase("depressed", "very sad for a long time", "He felt depressed after he lost his job.", "feel depressed", "depressed about something"),
    phrase("tug", "pull something hard", "The child tugged my sleeve.", "tug at something"),
    phrase("go on", "continue, or start doing something", "Go on, tell me what happened next.", "go on with something"),
  ],
  // English Sponge, day 20
  RfhJAi7XLYg: [
    phrase("plug", "the part that joins a machine to electricity", "I pulled the plug out of the wall.", "plug something in", "pull the plug"),
    phrase("drain", "flow away, when water leaves a sink or bath", "The water drains slowly from this sink.", "let the water drain"),
    phrase("heat up", "make something hot, or become hot", "I'll heat up the soup.", "heat up quickly", "heat something up"),
    phrase("freezer", "a very cold box for keeping food", "There's ice cream in the freezer.", "in the freezer"),
  ],
  // English Sponge, day 21
  "rPuBSls1N-k": [
    phrase("peel", "take the skin off fruit or vegetables", "Peel the potatoes first.", "peel an orange", "peel a carrot"),
    phrase("chop", "cut food into pieces", "Chop the onions into small pieces.", "chop vegetables", "chop it up"),
    phrase("stir", "move a spoon around in food or drink", "Stir the soup every few minutes.", "stir in the sugar"),
    phrase("mash", "press food until it is soft", "I mash the potatoes with butter.", "mashed potatoes"),
  ],
  // English Sponge, day 22
  "-2SYjttlv8I": [
    phrase("bus stop", "the place where a bus picks people up", "I'll meet you at the bus stop.", "at the bus stop"),
    phrase("high street", "the main shopping street, in British English", "There are many cafés on the high street.", "on the high street"),
    phrase("in the shade", "out of the sun", "It's hot. Let's sit in the shade.", "walk in the shade", "stay in the shade"),
    phrase("fix", "make something work again", "I need to fix my bag.", "fix a car", "fix a problem"),
  ],
  // English Sponge, day 23
  rw3jJEg6AxY: [
    phrase("pick up", "take something from the floor with your hand", "Can you pick up that ball?", "pick it up", "pick up the phone"),
    phrase("drop", "let something fall", "Don't drop the glass!", "drop something on the floor"),
    phrase("bring back", "return with something", "Please bring back my umbrella.", "bring something back", "bring back memories"),
    phrase("ahead of", "in front of", "There were ten people ahead of me.", "walk ahead of someone", "ahead of time"),
  ],
  // English Sponge, day 24
  "7tQMyLTcF_I": [
    phrase("go to the gym", "visit a place to do exercise", "I go to the gym after work.", "go to the gym twice a week"),
    phrase("lift weights", "pick up heavy things to get strong", "He lifts weights three times a week.", "lift heavy weights"),
    phrase("by yourself", "alone, without other people", "Do you like to eat by yourself?", "do it by yourself", "all by yourself"),
    phrase("cardio", "exercise that makes your heart work hard", "Running is good cardio.", "do cardio", "a cardio workout"),
  ],
  // English Sponge, day 25
  "0BLczS0yqXg": [
    phrase("sneeze", "push air out of your nose suddenly", "Flowers make me sneeze.", "start to sneeze", "sneeze into your arm"),
    phrase("runny nose", "a nose with water coming out of it", "I have a runny nose and a sore throat.", "have a runny nose"),
    phrase("medicine", "something you take when you are sick", "Did you take your medicine?", "take medicine", "cough medicine"),
    phrase("cough", "push air out of your throat with a noise", "She coughed all night.", "cough a lot", "cough loudly"),
  ],
  // English Sponge, day 26
  aX0K2fLmAM0: [
    phrase("spend time together", "be with each other and do things", "We spend time together on Sundays.", "spend more time together"),
    phrase(
      "careful what you wish for",
      "a warning that getting what you want may not be good",
      "You want more work? Be careful what you wish for!",
      "be careful what you wish for",
    ),
    phrase("alone", "without other people", "I like being alone in the morning.", "home alone", "leave me alone"),
    phrase("too busy", "with too many things to do", "I'm too busy to cook tonight.", "too busy to do something"),
  ],
  // English Sponge, day 27
  Y7U1AjrZFdE: [
    phrase("focus on", "give all your attention to", "This year I want to focus on my health.", "focus on one thing", "hard to focus on"),
    phrase("get together", "meet with friends or family", "We get together every New Year.", "get together with friends"),
    phrase("go skiing", "travel on snow on two long boards", "We go skiing every winter.", "go skiing in the mountains"),
    phrase("celebrate", "do something fun on a special day", "How do you celebrate your birthday?", "celebrate a birthday", "something to celebrate"),
  ],
  // English Sponge, day 28
  iysQEBpK9VM: [
    phrase("take a picture", "make a photo", "Let me take a picture of you two.", "take a picture of something"),
    phrase("dig", "make a hole in the ground", "The dog is digging in the garden.", "dig a hole", "dig in the sand"),
    phrase("splash", "make water fly around", "The kids splashed in the pool.", "splash in the water", "splash someone"),
    phrase("arrive", "get to a place", "We arrived at the beach at noon.", "arrive at the station", "arrive late"),
  ],
  // English Sponge, day 29
  "-XzbITWcY1I": [
    phrase("head off", "leave to go somewhere", "It's late, so we should head off.", "head off to work"),
    phrase("good mood", "a happy feeling", "Everyone was in a good mood at the party.", "in a good mood", "a bad mood"),
    phrase("blow out", "make a flame stop with your breath", "Make a wish and blow out the candles.", "blow out a candle"),
    phrase("say goodbye", "use words or a wave when you leave", "I forgot to say goodbye to her.", "say goodbye to someone"),
  ],
  // English Sponge, day 30
  FD1a6XqSdXo: [
    phrase("cross", "go from one side to the other", "Be careful when you cross the street.", "cross the road", "cross a bridge"),
    phrase("fine", "money you pay for breaking a rule", "I got a fine for parking here.", "pay a fine", "get a fine"),
    phrase("sign", "a board with words or pictures that give information", "The sign says no swimming.", "a road sign", "read the sign"),
    phrase("government", "the people who control a country", "The government wants to build more houses.", "the local government"),
  ],
};
