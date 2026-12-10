// More about the words of vocab-sets-1: what each one means exactly, and a few situations people use it in, each
// with an example. Keyed by the word as it is written in its set.

import type { VocabNote } from "./vocab-notes-1";

const note = (detail: string, ...uses: [string, string][]): VocabNote => ({ detail, uses });

export const VOCAB_NOTES_2: Record<string, VocabNote> = {
  // Phrasal verbs at home
  "wake up": note(
    'Stop sleeping and open your eyes. You can also wake someone up. "Get up" is when you leave the bed.',
    ["Your morning", "I wake up at six, but I get up at half past."],
    ["Asking someone to help", "Can you wake me up at seven?"],
  ),
  "turn on": note(
    'Make a machine, light or tap start working. The opposite is "turn off".',
    ["At home", "Can you turn on the light, please?"],
    ["Using a device", "Turn on the TV. The match is starting."],
  ),
  "turn off": note(
    "Make a machine, light or tap stop working.",
    ["Leaving home", "Don't forget to turn off the stove."],
    ["Saving power", "Turn off your computer before you go home."],
  ),
  "put on": note(
    'Start wearing clothes, shoes, glasses or make-up. "Wear" is when you already have it on.',
    ["Getting dressed", "It's cold, so put on a coat."],
    ["Before going out", "Wait, I need to put on my shoes."],
  ),
  "take off": note(
    'Remove clothes or shoes from your body. A plane also "takes off" when it leaves the ground.',
    ["Arriving at a home", "Please take off your shoes at the door."],
    ["At the airport", "Our plane takes off at nine."],
  ),
  "pick up": note(
    "Lift something from the floor or a table. It also means collect someone in a car or on a bike.",
    ["Tidying", "Please pick up your clothes."],
    ["Collecting someone", "I'll pick you up at the station at six."],
  ),
  "put away": note(
    "Put something back in its usual place, like a cupboard or drawer.",
    ["After dinner", "I put away the dishes after dinner."],
    ["Tidying up", "Put away your toys, please."],
  ),
  "throw away": note(
    "Put something you don't need in the bin.",
    ["Cleaning", "You can throw away that old box."],
    ["Food", "Don't throw away the rice. We can eat it tomorrow."],
  ),
  "tidy up": note(
    "Make a place neat by putting things where they belong.",
    ["Housework", "We tidy up the living room every Sunday."],
    ["Before guests come", "Let's tidy up. Our friends are coming at six."],
  ),
  "run out of": note(
    "Use all of something, so you have none left.",
    ["Shopping", "We often run out of milk."],
    ["Other things", "My phone has run out of battery."],
  ),
  "look after": note(
    "Take care of a person, animal or thing, so they are safe and well.",
    ["Family", "I look after my little sister on Fridays."],
    ["Pets", "Can you look after my cat this weekend?"],
  ),
  "stay in": note(
    "Stay at home, not go out, especially in the evening.",
    ["Bad weather", "It's raining, so let's stay in tonight."],
    ["Feeling tired", "I'm tired. I think I'll stay in and watch a film."],
  ),

  // Phrasal verbs with people
  "get on with": note(
    'Have a friendly relationship with someone. "Get on well with" makes it stronger.',
    ["Neighbours", "I get on with all my neighbours."],
    ["At work", "Do you get on well with your boss?"],
  ),
  "grow up": note(
    "Change from a child into an adult. Also used for the place where you spent your childhood.",
    ["Asking about someone's past", "Where did you grow up?"],
    ["Talking about the future", "I want to be a doctor when I grow up."],
  ),
  "hang out": note(
    "Spend free time with friends, doing nothing special. Casual.",
    ["With friends", "We hang out at the café after class."],
    ["Making plans", "Do you want to hang out this weekend?"],
  ),
  "meet up": note(
    'Meet someone by plan, often friends. "Meet up with" + a person.',
    ["Making plans", "Let's meet up this weekend."],
    ["Talking about friends", "I met up with some old classmates last night."],
  ),
  "break up": note(
    'End a romantic relationship. "Break up with" + a person.',
    ["Talking about a couple", "They decided to break up last month."],
    ["Personal news", "I broke up with my boyfriend."],
  ),
  "find out": note(
    "Learn a fact or some news you didn't know, often by asking or looking.",
    ["Looking for information", "Can you find out what time the shop opens?"],
    ["Surprising news", "I found out that she's leaving the company."],
  ),
  "give up": note(
    'Stop trying because something is hard. "Give up" + -ing also means stop a habit.',
    ["Encouraging someone", "It's hard, but don't give up."],
    ["Stopping a habit", "I gave up eating sugar last year."],
  ),
  "come back": note(
    "Return to the place where you are now, or where you were before.",
    ["Asking about a trip", "When will you come back?"],
    ["Leaving for a short time", "I'm going to the shop. I'll come back in ten minutes."],
  ),
  "look forward to": note(
    'Feel happy about something that will happen. After "to" use a noun or -ing: look forward to seeing you.',
    ["Ending an email", "I look forward to hearing from you."],
    ["Talking to friends", "I'm really looking forward to the holiday."],
  ),
  "calm down": note(
    'Become less angry, worried or excited. Saying "Calm down!" to an angry person can make them angrier.',
    ["Helping someone", "Take a deep breath and calm down."],
    ["Talking about yourself", "I need a few minutes to calm down."],
  ),
  "turn up": note(
    "Arrive or appear, often late or when people don't expect it. It also means make a sound louder.",
    ["Someone doesn't come", "He didn't turn up for the meeting."],
    ["Volume", "Can you turn up the music?"],
  ),
  "let down": note(
    "Make someone sad because you didn't do what you promised or what they hoped.",
    ["A promise", "I won't let down my team."],
    ["Feeling sad", "I felt let down when he forgot my birthday."],
  ),

  // Words that join ideas
  however: note(
    'Adds an idea that is different or surprising. It usually starts a new sentence and has a comma after it. A little formal; in speech people often say "but".',
    ["Writing", "It's a small flat. However, it's very bright."],
    ["An email", "The price is good. However, we need it by Friday."],
  ),
  although: note(
    'Even though something is true, the other part is also true. Don\'t use "but" in the same sentence.',
    ["Describing a choice", "I went for a walk although it was raining."],
    ["At the start", "Although he's young, he's a great manager."],
  ),
  "because of": note(
    'Gives the reason. After it use a noun: because of the rain. After "because" use a sentence: because it rained.',
    ["Changing plans", "We stayed at home because of the rain."],
    ["Being late", "I was late because of the traffic."],
  ),
  "so that": note(
    'Says the purpose: why you do something. Often followed by "can" or "will".',
    ["Asking for help", "Speak slowly so that I can understand."],
    ["Explaining a plan", "I left early so that I wouldn't miss the bus."],
  ),
  "as soon as": note(
    "Right after something happens. Use the present tense for the future: as soon as you arrive.",
    ["Asking someone to call", "Call me as soon as you arrive."],
    ["Telling a story", "As soon as I got home, I went to bed."],
  ),
  "instead of": note(
    "In the place of another thing. After it use a noun or -ing.",
    ["Choices", "I drink tea instead of coffee."],
    ["Habits", "Let's walk instead of taking a taxi."],
  ),
  "for example": note(
    'Gives one example of what you just said. In writing, people also write "e.g.".',
    ["Explaining", "I like fruit, for example, mangoes."],
    ["Giving reasons", "There's a lot to do here. For example, you can visit the old town."],
  ),
  "in fact": note(
    "Adds a true and often surprising detail, or corrects what someone thinks.",
    ["Adding a detail", "I know him well. In fact, he's my cousin."],
    ["Correcting someone", "It wasn't expensive. In fact, it was very cheap."],
  ),
  "at least": note(
    'Not less than a number. It also means "one good thing is..." when something is bad.',
    ["Advice", "You should sleep at least seven hours."],
    ["A positive point", "We lost the game, but at least we had fun."],
  ),
  "apart from": note(
    "Except for: everything but this one thing.",
    ["Food you like", "I like all vegetables apart from onions."],
    ["Describing a trip", "Apart from the rain, the holiday was perfect."],
  ),
  "by the way": note(
    "Introduces a new topic or something you just remembered. Casual, used in speech and messages.",
    ["Changing the topic", "By the way, did you call Nam?"],
    ["In a message", "By the way, the meeting is now at three."],
  ),
  "in the end": note(
    'Finally, after a long time or many changes. Different from "at the end" (of a film, of the street).',
    ["Telling a story", "We waited an hour, but in the end we took a taxi."],
    ["A decision", "In the end, I chose the blue one."],
  ),

  // Giving your opinion
  "in my opinion": note(
    'Introduces what you think, not a fact. Don\'t add "I think" after it.',
    ["Comparing things", "In my opinion, the book is better than the film."],
    ["In a discussion", "In my opinion, we need more time."],
  ),
  "I agree": note(
    'I think the same as you. "I agree with" + a person; "I agree" alone needs no "am".',
    ["In a chat", "I agree with you about that."],
    ["In a meeting", "I agree. Let's start next week."],
  ),
  "I disagree": note(
    'I think something different. It can sound strong; "I\'m not sure I agree" is softer.',
    ["Giving your view", "I disagree. I think it's a good plan."],
    ["Politely", "Sorry, but I disagree with that."],
  ),
  "it depends": note(
    'The answer changes with the situation. Often followed by "on" + the thing.',
    ["A hard question", "Do I like parties? Well, it depends."],
    ["Giving the reason", "It depends on the weather."],
  ),
  "to be honest": note(
    "Introduces what you really think, often something the other person may not like to hear.",
    ["Giving a true opinion", "To be honest, I didn't like the film."],
    ["Saying no softly", "To be honest, I'm too tired to go out."],
  ),
  "I'm not sure": note(
    "I don't know exactly. A polite way to say \"I don't know\" or to disagree softly.",
    ["Answering a question", "I'm not sure what time it starts."],
    ["Soft disagreement", "I'm not sure that's a good idea."],
  ),
  "I guess": note(
    "I think so, but I'm not certain. Casual and common in speech.",
    ["Guessing", "I guess she's still at work."],
    ["Agreeing without energy", "Should we go? Yeah, I guess so."],
  ),
  "you're right": note(
    "What you said is true. A friendly way to agree.",
    ["Agreeing", "Yes, you're right about the price."],
    ["Accepting a mistake", "You're right. I forgot to lock the door."],
  ),
  "that's true": note(
    'I agree that what you said is correct. Often followed by "but" to add another idea.',
    ["Agreeing", "That's true, it's cheaper online."],
    ["Agreeing, then adding", "That's true, but the shop is closer."],
  ),
  "I suppose": note(
    "I think it's probably true, or I agree but without much excitement.",
    ["Deciding", "I suppose we should leave now."],
    ["Agreeing slowly", "Can I use your car? I suppose so."],
  ),
  definitely: note(
    "For sure, with no doubt. It goes before the main verb: I'll definitely come.",
    ["Making a promise", "I'll definitely come to your party."],
    ["Strong yes", "Do you want to go again? Definitely!"],
  ),
  probably: note(
    "Very likely, but not 100%. It goes before the main verb: it will probably rain.",
    ["Talking about the weather", "It will probably rain this afternoon."],
    ["Guessing", "She's probably at home now."],
  ),

  // How people are
  friendly: note(
    'Kind and easy to talk to. It\'s an adjective, not an adverb: "in a friendly way", not "friendlily".',
    ["Describing someone", "My new boss is very friendly."],
    ["Describing a place", "The people here are really friendly."],
  ),
  shy: note(
    "Nervous and quiet with people you don't know.",
    ["Your childhood", "I was shy when I was a child."],
    ["Describing someone", "Don't be shy. Come and say hello."],
  ),
  confident: note(
    'Sure that you can do something well. "Confident about" or "confident in".',
    ["Describing someone", "She looks confident when she speaks English."],
    ["Before a test", "I feel confident about the exam."],
  ),
  honest: note(
    'Telling the truth and not cheating. The "h" is silent: "an honest man".',
    ["Describing someone", "He is an honest man."],
    ["Asking for the truth", "Be honest. Do you like my haircut?"],
  ),
  lazy: note(
    "Not wanting to work or make an effort. Saying it about someone else can sound rude.",
    ["About yourself", "I feel lazy on Sunday mornings."],
    ["Joking with a friend", "Get up, lazy! It's ten o'clock."],
  ),
  "hard-working": note(
    "Working a lot and with effort. A positive word, good for job interviews.",
    ["Describing family", "My parents are very hard-working."],
    ["In an interview", "I'm hard-working and I learn fast."],
  ),
  patient: note(
    'Able to wait or deal with problems without getting angry. A "patient" is also a person a doctor treats.',
    ["Describing a teacher", "A good teacher is patient."],
    ["Asking someone to wait", "Please be patient. The doctor will see you soon."],
  ),
  rude: note(
    "Not polite; it makes people feel bad or angry.",
    ["Manners", "It's rude to talk with your mouth full."],
    ["Describing someone", "The waiter was really rude to us."],
  ),
  polite: note(
    'Having good manners, like saying "please" and "thank you". The opposite is "rude" or "impolite".',
    ["Describing service", "The staff were very polite."],
    ["Teaching children", "Be polite and say thank you."],
  ),
  generous: note(
    "Happy to give money, time or help to others.",
    ["Describing family", "My uncle is generous with his time."],
    ["Thanking someone", "That's very generous of you. Thank you!"],
  ),
  reliable: note(
    "You can trust them to do what they promise. Things can be reliable too, like a car.",
    ["Describing someone", "You can trust Lan. She's reliable."],
    ["Describing a thing", "This bus company is cheap and reliable."],
  ),
  selfish: note(
    "Thinking only about yourself, not about others. A strong, negative word.",
    ["Telling someone off", "Don't be selfish. Share it with us."],
    ["Describing someone", "It was selfish of him to take the last piece."],
  ),

  // Feelings
  proud: note(
    'Happy about something good you or someone close to you did. "Proud of" + a person or thing.',
    ["Family", "My mum is proud of me."],
    ["Your work", "I'm proud of this project."],
  ),
  embarrassed: note(
    'Feeling silly or shy because of something in front of other people. Different from "ashamed", which is about doing something wrong.',
    ["A small mistake", "I was embarrassed when I forgot her name."],
    ["Falling in public", "I fell on the stairs. I was so embarrassed!"],
  ),
  disappointed: note(
    'Sad because something was not as good as you hoped. "Disappointed with" or "disappointed in".',
    ["A meal", "We were disappointed with the food."],
    ["Results", "I was disappointed when I didn't get the job."],
  ),
  lonely: note(
    'Sad because you are alone or have no friends near. "Alone" just means without others, not sad.',
    ["A new city", "I felt lonely in my first week here."],
    ["Living alone", "My grandma gets lonely, so I call her every day."],
  ),
  jealous: note(
    "Unhappy because someone has something you want, or worried that you'll lose someone's love. \"Jealous of\".",
    ["Brothers and sisters", "He is jealous of his brother."],
    ["Joking", "You're going to Paris? I'm so jealous!"],
  ),
  relaxed: note(
    'Calm and not worried. A "relaxing" thing makes you feel "relaxed".',
    ["After exercise", "I feel relaxed after a swim."],
    ["Describing a place", "The atmosphere here is very relaxed."],
  ),
  stressed: note(
    'Worried and tense because of too much work or too many problems. "Stressed about" + a thing.',
    ["Before an exam", "I'm stressed about my exam."],
    ["At work", "I'm so stressed this week. I have three deadlines."],
  ),
  surprised: note(
    'Feeling that something was not expected. A "surprising" thing makes you "surprised".',
    ["Meeting someone", "I was surprised to see her."],
    ["Good news", "I was surprised that the test was so easy."],
  ),
  annoyed: note(
    'A little angry. Something "annoying" makes you "annoyed".',
    ["Being late", "She was annoyed because I was late."],
    ["Noise", "I get annoyed when people talk in the cinema."],
  ),
  grateful: note(
    'Wanting to thank someone because they helped you. More formal and deeper than "thankful".',
    ["Thanking someone", "I'm grateful for your help."],
    ["In an email", "I would be grateful if you could reply soon."],
  ),
  upset: note(
    "Sad, worried or angry because something bad happened.",
    ["After bad news", "He was upset after the phone call."],
    ["Asking a friend", "Are you upset? What happened?"],
  ),
  confused: note(
    'Not able to understand something or think clearly. Something "confusing" makes you "confused".',
    ["In class", "I'm confused. Can you explain it again?"],
    ["Directions", "The signs were confusing, so we got lost."],
  ),

  // Money
  afford: note(
    'Have enough money for something. Usually with "can" or "can\'t".',
    ["Shopping", "I can't afford a new phone."],
    ["Plans", "We can afford a holiday this year."],
  ),
  "save up": note(
    'Keep money for some time so you can buy something later. "Save up for" + the thing.',
    ["Your plans", "I'm saving up for a new laptop."],
    ["Habits", "I save up a little every month."],
  ),
  borrow: note(
    "Take something from someone and give it back later. You borrow FROM someone; they lend TO you.",
    ["Asking a friend", "Can I borrow your pen?"],
    ["Money", "I borrowed some money from my brother."],
  ),
  lend: note(
    "Give something to someone who will give it back later. Past: lent.",
    ["Asking for help", "Could you lend me some money?"],
    ["Helping a friend", "I lent my bike to Nam."],
  ),
  spend: note(
    'Use money to buy things, or use time doing something. "Spend" + money + "on" + thing.',
    ["Money", "I spend too much on coffee."],
    ["Time", "I spend two hours a day on my phone."],
  ),
  waste: note(
    "Use money, time or food badly, or for nothing useful.",
    ["Money", "Don't waste your money on that."],
    ["Time", "We wasted an hour in the traffic."],
  ),
  salary: note(
    "The money you get for your job, usually every month. People don't often ask about it; it can feel personal.",
    ["Work", "My salary comes on the first day of the month."],
    ["A job offer", "The salary is good, but the hours are long."],
  ),
  discount: note(
    'A lower price than usual. "Get a discount" or "give a discount".',
    ["Shopping", "Students get a discount of ten percent."],
    ["Asking for one", "Can you give me a discount if I buy two?"],
  ),
  cash: note(
    "Money as notes and coins, not a card. It has no plural.",
    ["Paying", "They only take cash here."],
    ["At an ATM", "I need to get some cash."],
  ),
  "bank account": note(
    "Your money kept at a bank, with a number.",
    ["Opening one", "I opened a bank account last week."],
    ["Getting paid", "Please send the money to my bank account."],
  ),
  worth: note(
    'Having a value, in money or in how useful it is. "Worth" + -ing means it\'s a good idea.',
    ["Value", "This old watch is worth a lot."],
    ["Advice", "The museum is worth visiting."],
  ),
  owe: note(
    'Have to pay or give back money to someone. Also "I owe you one" = I need to help you back.',
    ["Money", "I owe you five dollars."],
    ["Thanking someone", "Thanks for your help. I owe you one!"],
  ),

  // Work and careers
  "apply for": note(
    "Formally ask for a job, a place at a school or a visa, usually in writing or online.",
    ["Looking for work", "I want to apply for that job."],
    ["Other things", "I applied for a visa last month."],
  ),
  interview: note(
    "A meeting where someone asks you questions, for a job or for news.",
    ["Looking for work", "I have an interview on Monday."],
    ["Wishing luck", "Good luck with your interview!"],
  ),
  experience: note(
    'What you know from doing something before (no plural). "An experience" is one event that happened to you.',
    ["In a job interview", "I have two years of experience in sales."],
    ["Something that happened", "The trip was a great experience."],
  ),
  colleague: note(
    'A person you work with, usually at the same level. More formal than "workmate".',
    ["At work", "My colleague sits next to me."],
    ["Introducing someone", "This is Lan, a colleague from the sales team."],
  ),
  boss: note(
    'The person who manages you at work. "Manager" is more formal.',
    ["At work", "My boss is on holiday this week."],
    ["Asking for a day off", "I need to ask my boss first."],
  ),
  quit: note(
    'Leave a job or stop doing something. Past: quit. Casual; "resign" is more formal for a job.',
    ["Leaving a job", "She decided to quit her job."],
    ["Stopping a habit", "He quit smoking two years ago."],
  ),
  hire: note(
    "Give someone a job. In British English it also means pay to use something for a short time.",
    ["A company", "They want to hire three new people."],
    ["Renting", "We hired a car for the weekend."],
  ),
  promotion: note(
    'A move to a better job, with more money, in the same company. "Get a promotion".',
    ["Good news", "He got a promotion last year."],
    ["Congratulating someone", "Congratulations on your promotion!"],
  ),
  overtime: note(
    "Extra hours of work after your normal time, often for extra pay.",
    ["Talking about work", "I worked overtime on Friday."],
    ["Pay", "Do you get paid for overtime?"],
  ),
  "full-time": note(
    "For all the hours of a normal working week, about 40.",
    ["Talking about your job", "I have a full-time job."],
    ["Studying", "She's a full-time student."],
  ),
  "part-time": note(
    "For only some hours or days of the week.",
    ["Students", "Many students work part-time."],
    ["Looking for work", "I'm looking for a part-time job in a café."],
  ),
  "day off": note(
    'A day when you don\'t go to work. "Take a day off" when you ask for one.',
    ["Plans", "I have a day off tomorrow."],
    ["Asking your boss", "Can I take a day off on Friday?"],
  ),

  // Studying
  improve: note(
    "Become better, or make something better.",
    ["Learning goals", "I want to improve my listening."],
    ["Results", "Your English has improved a lot!"],
  ),
  practise: note(
    "Do something again and again to get better. British spelling: practise (verb), practice (noun).",
    ["Learning", "I practise speaking every day."],
    ["Sport or music", "She practises the piano for an hour after school."],
  ),
  revise: note(
    'Study things again before a test. In American English, people say "review".',
    ["Before an exam", "I need to revise for the exam."],
    ["Making plans", "Let's revise together at the library."],
  ),
  pass: note(
    'Be successful in a test or exam. Don\'t confuse it with "take" a test, which means do it.',
    ["Before a test", "I hope I pass the test."],
    ["Good news", "I passed my driving test!"],
  ),
  fail: note(
    "Not be successful in a test or in trying something.",
    ["Encouraging someone", "Don't worry if you fail the first time."],
    ["Results", "He failed his maths exam, so he has to take it again."],
  ),
  "take notes": note(
    "Write down the important points while you listen or read.",
    ["In class", "I take notes when I watch a lesson."],
    ["In a meeting", "Can someone take notes, please?"],
  ),
  "look up": note(
    'Find information in a dictionary, a book or online. You can say "look it up".',
    ["New words", "I look up new words on my phone."],
    ["Not knowing something", "I don't know the date. Let me look it up."],
  ),
  memorise: note(
    "Learn something so well that you remember it exactly.",
    ["Studying", "It's hard to memorise long lists."],
    ["Before a speech", "I memorised the first two sentences."],
  ),
  "make progress": note(
    'Get better step by step. Use "make", not "do".',
    ["Learning", "You make progress when you study a little every day."],
    ["Encouraging someone", "You're making great progress!"],
  ),
  "make mistakes": note(
    'Do or say something wrong. Use "make", not "do": make a mistake.',
    ["Learning", "It's normal to make mistakes."],
    ["Saying sorry", "Sorry, I made a mistake with your order."],
  ),
  fluent: note(
    'Able to speak a language easily and well, without stopping a lot. "Fluent in" + language.',
    ["Talking about languages", "She's fluent in three languages."],
    ["Learning goals", "I want to be fluent in English in two years."],
  ),
  pronounce: note(
    'Say a word with the right sounds. The noun is "pronunciation" (no "o" in the middle).',
    ["Asking for help", "How do you pronounce this word?"],
    ["Correcting yourself", "Sorry, I can't pronounce his name."],
  ),

  // Phones and the internet
  charge: note(
    "Put electricity into a phone or laptop battery. It also means ask a price for something.",
    ["Low battery", "I need to charge my phone."],
    ["Prices", "They charge 50,000 for a coffee there!"],
  ),
  battery: note(
    'The part that gives power to a phone, laptop or car. A "dead" battery has no power.',
    ["Phone problems", "My battery is almost dead."],
    ["Buying a phone", "This phone has a great battery."],
  ),
  screen: note(
    "The flat part of a phone, TV or computer where you see pictures and words.",
    ["A broken phone", "The screen is broken."],
    ["Habits", "I spend too much time looking at screens."],
  ),
  download: note(
    'Copy a file, app or music from the internet onto your phone or computer. The opposite is "upload".',
    ["Apps", "You can download the app for free."],
    ["Files", "I downloaded the form and filled it in."],
  ),
  "log in": note(
    'Enter your name and password to use a website or app. "Log out" is when you leave.',
    ["A problem", "I can't log in to my account."],
    ["Instructions", "Log in with your email address."],
  ),
  password: note(
    "Secret letters and numbers that open an account, a phone or Wi-Fi.",
    ["Forgetting it", "I forgot my password again."],
    ["Asking for Wi-Fi", "What's the Wi-Fi password?"],
  ),
  scroll: note(
    "Move up or down on a screen to see more.",
    ["Using a phone", "Scroll down to see the photos."],
    ["Habits", "I scroll on my phone for hours before bed."],
  ),
  delete: note(
    "Remove words, a file or a photo from a phone or computer.",
    ["Saving space", "I want to delete some old photos."],
    ["A mistake", "Oh no, I deleted the email by mistake!"],
  ),
  share: note(
    "Let others see, use or have part of something: a link, a photo, food, a flat.",
    ["Online", "Can you share the link with me?"],
    ["With people", "I share a flat with two friends."],
  ),
  connection: note(
    "A link to the internet or a phone network. Also a link between people or things.",
    ["Slow internet", "The connection is slow today."],
    ["On a video call", "Sorry, my connection is bad. I'll call you back."],
  ),
  online: note(
    "On the internet. It can come before a noun (online shop) or after a verb (buy online).",
    ["Shopping", "I buy most of my clothes online."],
    ["Status", "Is Nam online? I sent him a message."],
  ),
  device: note(
    "A machine or tool with a special job, like a phone, tablet or laptop. A little formal.",
    ["On a plane", "Please turn off every device during the flight."],
    ["At home", "How many devices do you have at home?"],
  ),

  // Time and plans
  "on time": note(
    'At the right time, not late. "In time" means early enough for something.',
    ["Travel", "The train arrived on time."],
    ["Work", "Please be on time for the meeting."],
  ),
  "in advance": note(
    "Before something happens, so you are ready.",
    ["Booking", "Book the tickets in advance."],
    ["Thanking someone", "Thanks in advance for your help."],
  ),
  "so far": note(
    "From the start until now. Often used with the present perfect.",
    ["Progress", "So far, I've learned a hundred words."],
    ["A new job", "How's the new job? So far, so good!"],
  ),
  "from now on": note(
    "Starting now and always in the future. Used for promises and new rules.",
    ["A promise", "From now on, I'll get up early."],
    ["A new rule", "From now on, the meeting is on Mondays."],
  ),
  "sooner or later": note(
    "At some time in the future, for sure, but we don't know when.",
    ["Advice", "Sooner or later, you'll have to tell her."],
    ["Patience", "Sooner or later, he'll find the answer."],
  ),
  "these days": note(
    "Now, in this period, as different from the past.",
    ["Talking about your life", "I'm very busy these days."],
    ["Comparing", "These days, everyone has a smartphone."],
  ),
  "put off": note(
    'Decide to do something later than planned. "Put off" + -ing.',
    ["Homework", "Don't put off your homework."],
    ["Plans", "We put off the trip until next month."],
  ),
  schedule: note(
    "A plan that shows when things will happen. Also a verb: schedule a meeting.",
    ["A busy week", "My schedule is full this week."],
    ["At work", "Let's schedule a meeting for Thursday."],
  ),
  "look for": note(
    'Try to find something or someone. "Find" is the moment you see it.',
    ["Losing things", "I have to look for my keys every morning."],
    ["A job", "I'm looking for a new job."],
  ),
  "supposed to": note(
    'Should, because of a plan, a rule or what people expect. "Be supposed to" + verb.',
    ["Rules", "You're supposed to wear a uniform."],
    ["Plans", "The bus is supposed to come at eight, but it's late."],
  ),
  "in a hurry": note(
    "Needing to do things quickly because you don't have much time.",
    ["Saying sorry", "Sorry, I'm in a hurry. Can we talk later?"],
    ["Describing someone", "She left in a hurry and forgot her bag."],
  ),
  "on the way": note(
    'While you are going to a place. "On the way home" has no "to".',
    ["Errands", "I'll buy bread on the way home."],
    ["Arriving soon", "I'm on the way. See you in ten minutes!"],
  ),

  // Food and cooking
  boil: note(
    "Cook food in very hot water, or make water very hot until it bubbles.",
    ["Cooking", "Boil the eggs for eight minutes."],
    ["Making tea", "Can you boil some water?"],
  ),
  fry: note(
    "Cook food in hot oil in a pan. Fried food is cooked this way.",
    ["Cooking", "I fry the fish in a little oil."],
    ["Ordering", "Can I have fried rice, please?"],
  ),
  bake: note(
    "Cook food like bread or cake in an oven.",
    ["Hobbies", "My sister loves to bake bread."],
    ["A birthday", "I baked a cake for Mum's birthday."],
  ),
  chop: note(
    "Cut food into small pieces with a knife.",
    ["Cooking", "Chop the onions, please."],
    ["A recipe", "Chop the garlic and add it to the pan."],
  ),
  spicy: note(
    'With a hot taste from chilli or pepper. Different from "hot", which can also mean the temperature.',
    ["Ordering", "Not too spicy, please."],
    ["Describing food", "This soup is too spicy for me."],
  ),
  salty: note(
    "With a lot of salt, or too much salt.",
    ["Describing food", "The chips are very salty."],
    ["Complaining politely", "The soup is a bit salty."],
  ),
  delicious: note(
    'Very good to eat or drink. It\'s already strong, so don\'t say "very delicious"; say "really delicious" or just "delicious".',
    ["Praising food", "Your noodles are delicious."],
    ["Describing a restaurant", "The food there is delicious."],
  ),
  recipe: note(
    "Instructions that tell you how to make a dish.",
    ["Asking a friend", "Can you send me the recipe?"],
    ["Cooking", "I found a great recipe for banana bread."],
  ),
  ingredient: note(
    "One of the foods you use to make a dish.",
    ["A recipe", "Garlic is the main ingredient."],
    ["Shopping", "I need to buy the ingredients for dinner."],
  ),
  leftovers: note(
    "Food that was not eaten at a meal and is kept for later.",
    ["The next day", "We had leftovers for lunch."],
    ["After a party", "Do you want to take some leftovers home?"],
  ),
  fresh: note(
    "New and not old, frozen or from a can. Fresh air is clean, cool air.",
    ["Shopping", "I buy fresh fish at the market."],
    ["Outside", "Let's go out and get some fresh air."],
  ),
  full: note(
    "Not hungry any more because you ate enough. It also means with no space left.",
    ["After a meal", "No more, thanks. I'm full."],
    ["A busy place", "The bus was full, so we waited."],
  ),

  // Health and habits
  healthy: note(
    'Good for your body, or well and strong. The opposite is "unhealthy".',
    ["Food", "I try to eat healthy food."],
    ["Describing someone", "My grandma is 90, but she's very healthy."],
  ),
  exercise: note(
    'Move your body to stay strong and well. As a noun: "do exercise" or "get exercise".',
    ["Habits", "I exercise three times a week."],
    ["Advice", "You should get more exercise."],
  ),
  "lose weight": note(
    'Become thinner. The opposite is "put on weight". Talking about someone else\'s weight can be rude.',
    ["Goals", "He wants to lose weight this year."],
    ["Advice from a doctor", "Walking every day can help you lose weight."],
  ),
  "get better": note(
    "Become well after being ill, or improve at something.",
    ["Someone is ill", "I hope you get better soon."],
    ["Improving", "My English is getting better."],
  ),
  "catch a cold": note(
    "Become ill with a cold. Past: caught a cold.",
    ["Advice", "Wear a hat or you'll catch a cold."],
    ["Explaining", "I caught a cold on the plane."],
  ),
  hurt: note(
    'Feel pain, or cause pain. Past: hurt. "My back hurts" or "I hurt my back".',
    ["Describing pain", "My back and legs hurt."],
    ["An accident", "I hurt my hand when I fell."],
  ),
  "tired of": note(
    'Bored with something and not wanting it any more. "Tired of" + noun or -ing.',
    ["Food", "I'm tired of eating rice every day."],
    ["Complaining", "I'm tired of waiting. Let's go."],
  ),
  habit: note(
    "Something you do often, often without thinking. Good or bad.",
    ["Good habits", "Reading before bed is a good habit."],
    ["Bad habits", "Biting my nails is a bad habit."],
  ),
  "give up smoking": note(
    'Stop smoking for good. "Give up" + -ing works for other habits too.',
    ["Family", "My dad wants to give up smoking."],
    ["Success", "She gave up smoking five years ago."],
  ),
  "cut down on": note(
    "Have or do less of something, without stopping completely.",
    ["Health", "I should cut down on sugar."],
    ["Money", "We need to cut down on eating out."],
  ),
  "stay up late": note(
    "Go to bed later than usual, on purpose.",
    ["Habits", "I often stay up late to watch films."],
    ["The next day", "I stayed up late, so I'm tired today."],
  ),
  "fall asleep": note(
    "Start to sleep. Past: fell asleep. Often used when it happens without planning.",
    ["At night", "I fall asleep quickly when it rains."],
    ["By accident", "I fell asleep on the sofa."],
  ),
};
