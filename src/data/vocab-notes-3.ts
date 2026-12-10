// More about the words of vocab-sets-2: what each one means exactly, and a few situations people use it in, each
// with an example. Keyed by the word as it is written in its set.

import type { VocabNote } from "./vocab-notes-1";

const note = (detail: string, ...uses: [string, string][]): VocabNote => ({ detail, uses });

export const VOCAB_NOTES_3: Record<string, VocabNote> = {
  // Travelling
  book: note(
    "Arrange to have a room, seat, table or ticket for a later time. As a noun, it's the thing you read.",
    ["A hotel", "I want to book a room for two nights."],
    ["A restaurant", "Let's book a table for Friday."],
  ),
  flight: note(
    "A trip by plane, or the plane that makes the trip.",
    ["Travel plans", "Our flight leaves at nine."],
    ["After a trip", "How was your flight? Long, but OK."],
  ),
  delay: note(
    "A time when something is late and you have to wait. Also a verb: the flight was delayed.",
    ["At the airport", "There was a delay of two hours."],
    ["Explaining", "Sorry for the delay. I'm on my way."],
  ),
  luggage: note(
    'All the bags and suitcases you take on a trip. It has no plural: "a lot of luggage", not "luggages".',
    ["At check-in", "How much luggage do you have?"],
    ["After a flight", "Where can I pick up my luggage?"],
  ),
  pack: note(
    'Put things in a bag or suitcase for a trip. "Unpack" is when you take them out.',
    ["Before a trip", "I always pack the night before."],
    ["Reminding someone", "Don't forget to pack your charger."],
  ),
  "set off": note(
    "Start a journey. Past: set off.",
    ["A road trip", "We set off early to avoid the traffic."],
    ["Plans", "What time should we set off tomorrow?"],
  ),
  journey: note(
    'The act of travelling from one place to another, often a long one. A "trip" includes the stay; a "journey" is the travel.',
    ["Talking about travel", "The journey takes four hours."],
    ["Asking a guest", "How was your journey?"],
  ),
  abroad: note(
    'In or to another country. No "to" before it: "go abroad", not "go to abroad".',
    ["Studying", "She wants to study abroad."],
    ["Holidays", "Have you ever been abroad?"],
  ),
  local: note(
    "From or in the place you are in, or the place near your home.",
    ["Travel tips", "Try the local food when you travel."],
    ["Your area", "I buy bread at the local bakery."],
  ),
  sightseeing: note(
    'Visiting the famous places of a city or country as a tourist. "Go sightseeing".',
    ["On holiday", "We went sightseeing in the old town."],
    ["Plans", "Do you want to go sightseeing tomorrow?"],
  ),
  souvenir: note(
    "Something you buy on a trip to remember the place or to give as a gift.",
    ["Shopping on holiday", "I bought a souvenir for my mum."],
    ["At home", "This cup is a souvenir from Japan."],
  ),
  "get lost": note(
    'Not know where you are or how to get somewhere. Careful: "Get lost!" to a person is a rude way to say "go away".',
    ["Warning a visitor", "It's easy to get lost in this city."],
    ["Telling a story", "We got lost on the way to the hotel."],
  ),

  // City life
  "traffic jam": note(
    "A long line of cars and bikes that can't move, or move very slowly.",
    ["Being late", "I was late because of a traffic jam."],
    ["Planning a trip", "Let's leave early to avoid the traffic jams."],
  ),
  crowded: note(
    "Full of people, with little space.",
    ["Travel", "The bus is always crowded at eight."],
    ["Places", "The beach was really crowded on Sunday."],
  ),
  noisy: note(
    'With a lot of loud sound. The opposite is "quiet".',
    ["Where you live", "My street is very noisy at night."],
    ["A café", "It's too noisy here. Let's go somewhere else."],
  ),
  pavement: note(
    'The path beside a road where people walk. Americans say "sidewalk".',
    ["Safety", "Please walk on the pavement."],
    ["City problems", "People park their motorbikes on the pavement."],
  ),
  "cross the road": note(
    "Go from one side of the road to the other.",
    ["Safety", "Look both ways before you cross the road."],
    ["Directions", "Cross the road, and the bank is on the left."],
  ),
  "public transport": note(
    'Buses, trains and the metro that everyone can use. No plural and no "a".',
    ["Getting to work", "I use public transport to go to work."],
    ["Describing a city", "The public transport here is cheap and fast."],
  ),
  "rush hour": note(
    "The busy time of day when most people travel to or from work.",
    ["Advice", "Avoid the metro in the rush hour."],
    ["Being late", "Sorry, I got stuck in the rush hour."],
  ),
  suburb: note(
    "An area where people live, outside the centre of a city.",
    ["Where you live", "We live in a quiet suburb."],
    ["Comparing", "Houses are cheaper in the suburbs."],
  ),
  neighbour: note(
    "A person who lives next to you or near you. American spelling: neighbor.",
    ["Describing people", "Our neighbour has two dogs."],
    ["Small talk", "Hi, I'm your new neighbour."],
  ),
  pollution: note(
    "Dirty or harmful air, water or land, often caused by cars and factories.",
    ["City problems", "Pollution is a big problem here."],
    ["Health", "Air pollution is bad for your lungs."],
  ),
  convenient: note(
    "Easy to use, near or at a good time for you.",
    ["Shops", "The shop is convenient because it's open all night."],
    ["Making plans", "Is three o'clock convenient for you?"],
  ),
  "take place": note(
    "Happen, usually for a planned event. A little formal.",
    ["Events", "The market will take place on Sunday."],
    ["In writing", "The meeting will take place in Room 2."],
  ),

  // Problems and solutions
  solve: note(
    "Find the answer to a problem or a puzzle.",
    ["Teamwork", "We can solve this together."],
    ["A puzzle", "Can you solve this maths problem?"],
  ),
  "deal with": note(
    "Do something about a problem or a task, or handle a difficult person.",
    ["At work", "I'll deal with it tomorrow."],
    ["Difficult people", "She's good at dealing with angry customers."],
  ),
  "go wrong": note(
    "Not happen as planned; have a problem.",
    ["Before a plan", "What can go wrong?"],
    ["After a problem", "Something went wrong with my phone."],
  ),
  "break down": note(
    'Stop working, for a car or machine. A person can also "break down" and start crying.',
    ["Cars", "Old cars often break down."],
    ["Being late", "Sorry, my motorbike broke down."],
  ),
  fix: note(
    "Repair something that is broken. It also means arrange a time or price.",
    ["Repairs", "Can you fix my bike?"],
    ["Plans", "Let's fix a date for the party."],
  ),
  complain: note(
    'Say that you are not happy with something. "Complain about" + the thing, "complain to" + a person.',
    ["At a hotel", "I want to complain about the noise."],
    ["Describing someone", "He complains about everything."],
  ),
  apologise: note(
    'Say sorry, often formally. "Apologise to" + a person "for" + the thing.',
    ["Advice", "You should apologise to her."],
    ["Formal", "We apologise for the delay."],
  ),
  explain: note(
    'Make something easy to understand. Say "explain it to me", not "explain me".',
    ["Teaching", "Let me explain the rules."],
    ["Asking", "Can you explain it to me again?"],
  ),
  suggest: note(
    'Give an idea for someone to think about. "Suggest" + -ing or + that: I suggest leaving early.',
    ["Making plans", "I suggest a different plan."],
    ["Giving advice", "I suggest taking a taxi. It's late."],
  ),
  avoid: note(
    'Stay away from something, or try not to do it. "Avoid" + -ing.',
    ["Habits", "I avoid driving at night."],
    ["Advice", "Avoid the centre at five. The traffic is terrible."],
  ),
  "manage to": note(
    'Succeed in doing something hard. "Manage to" + verb.',
    ["Asking how", "How did you manage to finish so fast?"],
    ["Telling a story", "We managed to catch the last train."],
  ),
  "on purpose": note(
    "Because you wanted to, not by accident.",
    ["Saying sorry", "Sorry, I didn't do it on purpose."],
    ["Explaining", "I left the door open on purpose. It's hot."],
  ),

  // Friends and family
  relative: note(
    "A person in your family, close or far.",
    ["Family", "I have a relative in Canada."],
    ["Holidays", "We visit our relatives at Tet."],
  ),
  cousin: note(
    "The child of your aunt or uncle. The same word for a boy or a girl.",
    ["Family", "My cousin lives in Hanoi."],
    ["Introducing someone", "This is my cousin, Linh."],
  ),
  "get married": note(
    'Become husband and wife. "Get married to" + a person (not "with").',
    ["News", "They will get married in May."],
    ["Asking", "When did you get married?"],
  ),
  single: note(
    'Not married and not in a relationship. A "single room" is for one person.',
    ["Describing someone", "He is single and lives alone."],
    ["At a hotel", "A single room, please."],
  ),
  "close friend": note(
    'A friend you know very well and trust. The "s" in "close" sounds like /s/.',
    ["Describing someone", "Mai is my close friend."],
    ["Sharing secrets", "I only told my close friends."],
  ),
  "in common": note(
    'Shared by two or more people: the same interests or ideas. "Have something in common".',
    ["A friendship", "We have a lot in common."],
    ["Small talk", "We both love cooking. That's something in common!"],
  ),
  "keep in touch": note(
    "Continue to talk or write to someone after you stop seeing them often.",
    ["Saying goodbye", "Let's keep in touch after the course."],
    ["Talking about friends", "I still keep in touch with my school friends."],
  ),
  argue: note(
    'Speak angrily with someone because you don\'t agree. "Argue about" a thing, "argue with" a person.',
    ["Family", "My brothers argue about everything."],
    ["Advice", "Don't argue with the referee."],
  ),
  "make up": note(
    'Become friends again after a fight. "Make up" also means invent a story.',
    ["After a fight", "They always make up after a fight."],
    ["Inventing", "He made up an excuse for being late."],
  ),
  trust: note(
    "Believe that someone is honest and will not hurt you.",
    ["Family", "I trust my sister with my secrets."],
    ["Doubt", "I don't trust online reviews."],
  ),
  miss: note(
    "Feel sad because someone or something is not with you. It also means not catch a bus or not hit a target.",
    ["Family", "I miss my family so much."],
    ["Being late", "I missed the bus by one minute."],
  ),
  invite: note(
    'Ask someone to come to an event or place. "Invite" + person + "to" + event.',
    ["Dinner", "I'd like to invite you to dinner."],
    ["A party", "Did you invite Nam to the party?"],
  ),

  // Thinking and deciding
  decide: note(
    'Choose after thinking. "Decide to" + verb.',
    ["Choosing food", "I can't decide what to eat."],
    ["Plans", "We decided to stay one more night."],
  ),
  "change my mind": note(
    "Make a different decision from before. Change the word for others: change your mind, change his mind.",
    ["Keeping options open", "I may change my mind later."],
    ["A new decision", "I changed my mind. I'll have tea, not coffee."],
  ),
  realise: note(
    "Suddenly understand or notice something.",
    ["Time", "Did you realise it was so late?"],
    ["A mistake", "I realised I left my keys at home."],
  ),
  wonder: note(
    'Ask yourself a question. "I wonder if..." is also a polite way to ask for something.',
    ["Thinking", "I wonder where he is."],
    ["A polite request", "I wonder if you could help me."],
  ),
  expect: note(
    'Think that something will probably happen. Different from "wait for" and "hope".',
    ["A party", "I expect a lot of people tonight."],
    ["Results", "The test was easier than I expected."],
  ),
  remind: note(
    'Help someone remember something. "Remind" + person + "to" + verb. Something can also "remind you of" another thing.',
    ["Asking for help", "Please remind me to call the bank."],
    ["Memories", "This song reminds me of my school days."],
  ),
  recognise: note(
    "Know who someone is or what something is because you saw or heard it before.",
    ["Meeting someone", "I didn't recognise you with short hair."],
    ["Voices", "I recognised her voice on the phone."],
  ),
  guess: note(
    'Give an answer when you are not sure. "I guess" in speech also means "I think".',
    ["A game", "Can you guess my age?"],
    ["Not sure", "I don't know. I'm just guessing."],
  ),
  "make sense": note(
    "Be easy to understand, or be a good idea.",
    ["Confusing instructions", "These instructions don't make sense."],
    ["Agreeing", "Taking the train makes sense. It's faster."],
  ),
  "think over": note(
    'Think about something carefully before you decide. "Think it over".',
    ["A job offer", "I need a day to think over your offer."],
    ["Advice", "Don't decide now. Think it over."],
  ),
  "be used to": note(
    'Know something well, so it isn\'t strange or hard any more. After it use a noun or -ing. Different from "used to" (past habit).',
    ["A new place", "You'll soon be used to the weather."],
    ["Habits", "I'm used to getting up early."],
  ),
  prefer: note(
    'Like one thing more than another. "Prefer A to B".',
    ["Drinks", "I prefer tea to coffee."],
    ["Choosing", "Do you prefer the beach or the mountains?"],
  ),

  // Describing things
  huge: note('Very, very big. Don\'t say "very huge".', ["Places", "They live in a huge house."], ["Amounts", "There was a huge queue at the bank."]),
  tiny: note('Very, very small. Don\'t say "very tiny".', ["Rooms", "The kitchen is tiny but clean."], ["Things", "Look at that tiny dog!"]),
  useful: note(
    'Helping you do or get something. "Useful for" + a thing.',
    ["Apps", "This app is really useful."],
    ["Advice", "Thanks, that's very useful information."],
  ),
  useless: note(
    "Not helping at all, or not working. Saying it about a person is rude.",
    ["Old things", "This old map is useless."],
    ["Complaining", "My umbrella is useless in this wind."],
  ),
  strange: note(
    'Not normal or usual, and a little hard to explain. A "stranger" is a person you don\'t know.',
    ["Noises", "I heard a strange noise."],
    ["Feelings", "It's strange. I feel like I know her."],
  ),
  amazing: note(
    "Very good and surprising. Common and enthusiastic in speech.",
    ["Views", "The view was amazing."],
    ["Praise", "You speak English so well. That's amazing!"],
  ),
  awful: note(
    'Very bad or unpleasant. "I feel awful" can mean ill or very sorry.',
    ["Weather", "The weather was awful last week."],
    ["Feeling sorry", "I feel awful about forgetting your birthday."],
  ),
  boring: note(
    'Not interesting. A boring thing makes you "bored".',
    ["Films", "The film was long and boring."],
    ["Work", "My job is a bit boring, but the people are nice."],
  ),
  comfortable: note(
    "Nice to sit on, wear or be in; also relaxed. Say it in three parts: COMF-ta-ble.",
    ["Furniture", "This chair is so comfortable."],
    ["Feelings", "I feel comfortable speaking English with you."],
  ),
  modern: note(
    'New in style, using the latest ideas. The opposite is "old-fashioned" or "traditional".',
    ["Buildings", "They work in a modern office."],
    ["Comparing", "I prefer old houses to modern ones."],
  ),
  ordinary: note(
    "Normal and not special.",
    ["Your day", "It was just an ordinary day."],
    ["People", "He's famous, but he lives like an ordinary person."],
  ),
  similar: note(
    'Almost the same, but not exactly. "Similar to" + a thing.',
    ["Comparing", "Our phones look similar."],
    ["Food", "This soup is similar to pho."],
  ),

  // Movement
  carry: note(
    "Hold something and take it with you from one place to another.",
    ["Asking for help", "Can you carry this box?"],
    ["Habits", "I always carry an umbrella in my bag."],
  ),
  push: note(
    'Move something away from you with your hands or body. The opposite is "pull".',
    ["Doors", "Push the door to open it."],
    ["A broken bike", "I had to push my bike home."],
  ),
  pull: note("Move something towards you.", ["Furniture", "Pull the chair closer."], ["Doors", "This door says pull, not push."]),
  drop: note(
    "Let something fall, often by accident. It also means take someone somewhere by car: drop you off.",
    ["Warning", "Be careful not to drop the plate."],
    ["A lift", "I'll drop you at the station."],
  ),
  throw: note(
    "Send something through the air with your hand. Past: threw.",
    ["Playing", "Throw me the ball!"],
    ["Rubbish", "Don't throw your rubbish on the street."],
  ),
  catch: note(
    "Take something that is moving, like a ball, or get on a bus or train in time. Past: caught.",
    ["Transport", "I ran to catch the bus."],
    ["Playing", "Catch! Nice one!"],
  ),
  jump: note(
    "Push yourself up into the air with your legs.",
    ["Animals", "My cat can jump onto the roof."],
    ["Surprise", "The loud noise made me jump."],
  ),
  climb: note(
    'Go up something using your hands and feet, or go up steps or a hill. The "b" is silent.',
    ["Plans", "We will climb the mountain tomorrow."],
    ["At home", "The baby is trying to climb the stairs."],
  ),
  "lie down": note(
    "Put your body flat, usually to rest. Past: lay down.",
    ["Feeling tired", "I want to lie down for a moment."],
    ["At the doctor's", "Please lie down on the bed."],
  ),
  "stand up": note(
    'Get up onto your feet from sitting or lying. "Stand up for" someone means defend them.',
    ["Politeness", "Please stand up when she comes in."],
    ["Exercise", "Stand up and stretch for a minute."],
  ),
  hold: note(
    'Have something in your hand or arms. On the phone, "Hold on" means wait.',
    ["Asking for help", "Hold my bag for a second, please."],
    ["Babies", "Can I hold the baby?"],
  ),
  reach: note(
    'Arrive at a place, or stretch your arm to touch something far away. No "to": reach the station.',
    ["Shelves", "I can't reach the top shelf."],
    ["Arriving", "We reached the hotel at midnight."],
  ),

  // Nature and weather
  storm: note(
    "Very bad weather with strong wind and heavy rain, sometimes thunder.",
    ["Weather news", "A big storm is coming."],
    ["Changing plans", "The flight was cancelled because of the storm."],
  ),
  cloudy: note(
    "With a lot of clouds, so you can't see much sun.",
    ["Weather", "It's cloudy, but it won't rain."],
    ["Describing a day", "It was a cloudy morning."],
  ),
  humid: note(
    "With warm, wet air that makes you feel hot and sticky.",
    ["Describing a place", "Summers here are hot and humid."],
    ["Feeling", "It's so humid today. My clothes are wet."],
  ),
  freezing: note(
    "Very, very cold. People often say it about the weather or a room.",
    ["Weather", "It's freezing outside."],
    ["Indoors", "Can you turn off the air conditioner? I'm freezing."],
  ),
  forecast: note(
    "What experts say the weather will be. Also used for other predictions.",
    ["Planning", "What's the forecast for tomorrow?"],
    ["Answering", "The forecast says rain in the afternoon."],
  ),
  flood: note(
    "A lot of water that covers land that is usually dry.",
    ["News", "The flood destroyed many houses."],
    ["Rainy season", "The streets flood every time it rains hard."],
  ),
  sunrise: note(
    "The time in the early morning when the sun comes up.",
    ["Travel", "We got up early to see the sunrise."],
    ["Habits", "I go running at sunrise."],
  ),
  sunset: note(
    "The time in the evening when the sun goes down.",
    ["Travel", "The sunset on the beach was beautiful."],
    ["Making plans", "Let's have dinner by the river at sunset."],
  ),
  forest: note("A large area full of trees.", ["Walking", "We walked through the forest."], ["Nature", "Many animals live in the forest."]),
  island: note(
    'Land with water all around it. The "s" is silent: EYE-land.',
    ["Travel", "We took a boat to the island."],
    ["Holidays", "Phu Quoc is a beautiful island."],
  ),
  countryside: note(
    "Land outside towns and cities, with fields, farms and nature.",
    ["Family", "My grandparents live in the countryside."],
    ["Weekend plans", "Let's go to the countryside for some fresh air."],
  ),
  environment: note(
    "The air, water and land around us, where people, animals and plants live.",
    ["Talking about problems", "Plastic is bad for the environment."],
    ["Work", "I want a job that helps the environment."],
  ),

  // Free time and media
  episode: note(
    "One part of a TV series or podcast.",
    ["TV", "I watched the last episode yesterday."],
    ["Recommending", "Watch the first episode. It's great."],
  ),
  series: note(
    'A TV show with many parts, or a group of books. "Series" is the same in the plural.',
    ["Recommending", "It's the best series of the year."],
    ["Habits", "I'm watching a Korean series on Netflix."],
  ),
  subtitles: note(
    "The words at the bottom of the screen that show what people say in a film.",
    ["Learning English", "I watch films with English subtitles."],
    ["Asking", "Can you turn on the subtitles?"],
  ),
  plot: note(
    "The story of a film, book or play: what happens.",
    ["Talking about a film", "The plot was hard to follow."],
    ["Recommending", "The plot is simple, but the acting is great."],
  ),
  character: note(
    "A person in a story. It also means what kind of person someone is.",
    ["Films and books", "My favourite character is the old man."],
    ["Describing someone", "She has a strong character."],
  ),
  audience: note(
    "The people who watch or listen to a show, film or talk.",
    ["A show", "The audience laughed a lot."],
    ["Speaking", "I get nervous in front of a big audience."],
  ),
  "take up": note(
    "Start a new hobby or activity. It also means use time or space.",
    ["Hobbies", "I'd like to take up painting."],
    ["Space", "This sofa takes up too much space."],
  ),
  hobby: note(
    "Something you enjoy doing in your free time, often regularly.",
    ["Small talk", "Taking photos is my hobby."],
    ["Asking", "Do you have any hobbies?"],
  ),
  "be into": note(
    'Like something a lot. Casual: "I\'m into jazz".',
    ["Past interests", "I used to be into video games."],
    ["Asking", "What kind of music are you into?"],
  ),
  "keen on": note(
    'Very interested in or liking something. British and a little old-fashioned. Often in the negative: "not keen on".',
    ["Hobbies", "She's keen on dancing."],
    ["Saying no softly", "I'm not very keen on spicy food."],
  ),
  band: note(
    "A group of people who play music together. Also a strip of material.",
    ["Music", "My brother plays in a band."],
    ["Favourites", "Who's your favourite band?"],
  ),
  concert: note("A live music show.", ["Plans", "We have tickets for the concert."], ["Telling a story", "The concert was amazing!"]),

  // Life changes
  "move out": note(
    'Leave the home where you live to live somewhere else. "Move in" is the opposite.',
    ["Growing up", "I want to move out of my parents' house."],
    ["Renting", "We have to move out by the end of the month."],
  ),
  "settle down": note(
    "Start a quiet life in one place, often with a family. It also means become calm.",
    ["Life plans", "He wants to settle down near the sea."],
    ["Calming a group", "OK, everyone, settle down."],
  ),
  graduate: note(
    'Finish university or school successfully. "Graduate from" + the school.',
    ["Plans", "I will graduate next summer."],
    ["Your past", "She graduated from Hanoi University in 2020."],
  ),
  retire: note(
    'Stop working because you are old enough. The noun is "retirement".',
    ["Family", "My dad will retire at sixty."],
    ["Plans", "I want to retire by the sea."],
  ),
  "raise children": note(
    'Look after children and teach them until they are adults. "Bring up" means the same.',
    ["Life", "It isn't easy to raise children in a big city."],
    ["Family", "My grandmother raised five children."],
  ),
  achieve: note(
    'Succeed in doing something after effort. The noun is "achievement".',
    ["Encouraging someone", "You can achieve anything with time."],
    ["Goals", "I achieved my goal of running ten kilometres."],
  ),
  goal: note(
    "Something you want to do and work towards. In football, it's also a point.",
    ["Learning", "My goal is to speak with confidence."],
    ["Asking", "What are your goals for this year?"],
  ),
  "dream of": note(
    'Want something very much, often for a long time. "Dream of" + noun or -ing.',
    ["Life plans", "I dream of having my own café."],
    ["Travel", "She dreams of visiting Japan."],
  ),
  opportunity: note(
    "A chance to do something good or useful.",
    ["A job", "This job is a great opportunity."],
    ["Learning", "Use every opportunity to speak English."],
  ),
  challenge: note(
    "Something new and difficult that tests your skills. Often positive.",
    ["Talking about the past", "Learning to drive was a challenge."],
    ["A new job", "I like a challenge."],
  ),
  support: note(
    "Help someone and show them you are on their side. It also means pay for someone's needs.",
    ["Friends", "My friends always support me."],
    ["Family", "She supports her parents with her salary."],
  ),
  succeed: note(
    'Do what you tried or wanted to do. "Succeed in" + -ing.',
    ["Encouraging someone", "If you keep going, you'll succeed."],
    ["Results", "He succeeded in passing the exam."],
  ),

  // Shopping and services
  "on sale": note(
    'At a lower price than usual for a short time. In some places it can also mean simply "for sale".',
    ["Shopping", "These shoes are on sale this week."],
    ["Telling a friend", "Everything in that shop is on sale!"],
  ),
  bargain: note(
    "Something good that you bought at a low price. Also a verb: bargain at the market.",
    ["Shopping", "This bag was a real bargain."],
    ["Markets", "You can bargain at the night market."],
  ),
  customer: note(
    "A person who buys something from a shop or company.",
    ["In a shop", "The customer wants her money back."],
    ["At work", "We have a lot of customers on Saturdays."],
  ),
  queue: note(
    'A line of people waiting for something. Also a verb: queue up. Americans say "line".',
    ["Waiting", "There was a long queue at the bank."],
    ["Asking", "Excuse me, is this the queue for tickets?"],
  ),
  deliver: note(
    "Take something to a person's home or office.",
    ["Food", "They deliver pizza until midnight."],
    ["Online shopping", "When will my order be delivered?"],
  ),
  receive: note(
    'Get something that someone sent or gave you. More formal than "get".',
    ["Messages", "Did you receive my message?"],
    ["Emails", "I received your email this morning."],
  ),
  return: note(
    "Take something back to the shop, or go back to a place.",
    ["Shopping", "I want to return these trousers."],
    ["Travel", "We return from holiday on Monday."],
  ),
  exchange: note(
    "Give something back and get another thing. Also used for money: exchange dollars.",
    ["Shopping", "Can I exchange this for a smaller one?"],
    ["Money", "Where can I exchange money?"],
  ),
  brand: note(
    "The name of a company that makes a product.",
    ["Asking", "What brand is your phone?"],
    ["Shopping", "I don't care about brands. I want good quality."],
  ),
  quality: note("How good something is.", ["Shopping", "The quality is excellent."], ["Complaining", "The price is high, but the quality is poor."]),
  fit: note(
    'Be the right size for someone. "These shoes fit me" is about size; "suit" is about how it looks.',
    ["Shopping", "These jeans don't fit me."],
    ["Trying on", "Does it fit? Yes, perfectly."],
  ),
  suit: note(
    "Look good on someone, or be right for someone. It's also a jacket and trousers that match.",
    ["Compliments", "That colour will suit you."],
    ["Plans", "Does Friday suit you?"],
  ),

  // Talking and listening
  mention: note("Say something briefly, without many details.", ["Asking", "Did he mention the party?"], ["Thanks", "Thanks! Don't mention it."]),
  discuss: note(
    'Talk about something in detail. No "about" after it: discuss the plan.',
    ["At work", "We need to discuss the plan."],
    ["Family", "Let's discuss it at dinner."],
  ),
  chat: note(
    "Talk in a friendly, relaxed way. Also messages online.",
    ["Friends", "We often chat after lunch."],
    ["Online", "Let's chat later on Zalo."],
  ),
  interrupt: note(
    "Start speaking while someone else is speaking, or stop an activity.",
    ["Politely", "Sorry to interrupt you."],
    ["Telling someone off", "Please don't interrupt me."],
  ),
  promise: note(
    "Say that you will really do something. Also a noun: keep a promise.",
    ["Being on time", "I promise I won't be late."],
    ["Trust", "You promised! Don't break your promise."],
  ),
  refuse: note(
    'Say firmly that you will not do or accept something. Stronger than "say no".',
    ["Help", "He may refuse to help."],
    ["Offers", "She refused the job offer."],
  ),
  admit: note(
    "Say that something is true, often something bad or embarrassing.",
    ["Mistakes", "I admit that I was wrong."],
    ["Feelings", "I have to admit, I was a bit scared."],
  ),
  "tell a lie": note(
    'Say something that isn\'t true. Use "tell", not "say": tell a lie, tell the truth.',
    ["Advice", "Never tell a lie to your doctor."],
    ["Children", "Don't tell lies, OK?"],
  ),
  joke: note(
    "Something funny you say to make people laugh. Also a verb: I'm joking.",
    ["Laughing", "That's a very old joke."],
    ["Explaining", "Don't worry, I'm only joking."],
  ),
  whisper: note(
    "Speak very quietly, using your breath, so others can't hear.",
    ["Quiet places", "Please whisper, the baby is asleep."],
    ["Secrets", "She whispered something in my ear."],
  ),
  shout: note(
    "Speak very loudly, often because you are angry or far away.",
    ["Arguing", "Don't shout, I can hear you."],
    ["Far away", "I shouted his name, but he didn't hear."],
  ),
  "speak up": note(
    "Speak more loudly. It also means say your opinion bravely.",
    ["A quiet voice", "Could you speak up, please?"],
    ["Opinions", "If you don't agree, speak up."],
  ),

  // How often, how much
  "hardly ever": note(
    "Almost never. It goes before the main verb: I hardly ever eat meat.",
    ["Habits", "I hardly ever eat meat."],
    ["Describing someone", "He hardly ever calls his mum."],
  ),
  "once in a while": note(
    "Sometimes, but not often.",
    ["Habits", "We go to the cinema once in a while."],
    ["Treats", "It's OK to eat cake once in a while."],
  ),
  "most of the time": note(
    "Usually; in most situations.",
    ["Habits", "Most of the time, I cook at home."],
    ["Describing someone", "He's friendly most of the time."],
  ),
  "plenty of": note(
    "A lot of, more than enough.",
    ["Time", "Don't worry, we have plenty of time."],
    ["Food", "There's plenty of food for everyone."],
  ),
  "a couple of": note(
    "Two, or a small number. Casual.",
    ["Time", "I'll be there in a couple of minutes."],
    ["Shopping", "Can I have a couple of bananas?"],
  ),
  almost: note("Not completely, but very nearly.", ["Getting ready", "I'm almost ready."], ["Time", "It's almost midnight."]),
  exactly: note(
    'Completely correct, no more and no less. Alone, "Exactly!" means "I agree completely".',
    ["Needs", "That's exactly what I need."],
    ["Agreeing", "So we should leave early? Exactly!"],
  ),
  "at all": note(
    'Makes a negative or question stronger: "not at all" means not even a little.',
    ["Not liking", "I don't like it at all."],
    ["Answering thanks", "Thank you! Not at all."],
  ),
  even: note(
    "Shows that something is surprising. It goes before the surprising part.",
    ["Easy things", "It's so easy that even a child can do it."],
    ["Surprise", "He didn't even say goodbye."],
  ),
  especially: note(
    "More than the others; for one thing in particular.",
    ["Likes", "I love fruit, especially mangoes."],
    ["Advice", "Be careful, especially at night."],
  ),
  quite: note(
    'Fairly; more than a little but not very. In British English, "quite good" can sound less positive than it looks.',
    ["Describing a test", "The test was quite difficult."],
    ["Describing a place", "The hotel was quite nice."],
  ),
  extremely: note(
    'Very, very. Stronger than "very" and a little formal.',
    ["Weather", "It was extremely hot in the bus."],
    ["Thanking someone", "I'm extremely grateful for your help."],
  ),

  // Useful everyday verbs
  happen: note(
    'Take place, often without a plan. "What happened?" asks about an event.',
    ["Stories", "What will happen next?"],
    ["Problems", "What happened to your arm?"],
  ),
  seem: note(
    'Look or feel like something, from what you can see. "Seem" + adjective or "seem to" + verb.',
    ["Describing someone", "You seem tired today."],
    ["First impressions", "He seems to be a nice guy."],
  ),
  become: note(
    'Start to be something. Past: became. In speech, "get" is common for feelings: get tired.',
    ["Jobs", "I want to become a nurse."],
    ["Changes", "The city became very popular with tourists."],
  ),
  allow: note(
    'Let someone do something; give permission. "Allow" + person + "to" + verb.',
    ["Rules", "They don't allow dogs here."],
    ["Permission", "My parents allowed me to go to the party."],
  ),
  "keep doing": note(
    'Continue doing something, again and again or without stopping. "Keep" + -ing.',
    ["Warning", "If you keep doing that, you'll get tired."],
    ["Encouraging", "Keep practising. You're getting better!"],
  ),
  "try out": note(
    "Use or test something to see if it's good.",
    ["New places", "I want to try out the new gym."],
    ["New things", "Let's try out that new app."],
  ),
  "end up": note(
    'Finally be in a place or situation, often without planning it. "End up" + -ing or a place.',
    ["Habits", "We often end up at the same café."],
    ["Telling a story", "We missed the bus and ended up walking home."],
  ),
  "turn into": note(
    "Change and become something different.",
    ["Weather", "Rain can turn into snow at night."],
    ["Changes", "The old factory turned into a museum."],
  ),
  "work out": note(
    "Do exercise to get fit, or find the answer to a problem.",
    ["The gym", "I work out at the gym on Mondays."],
    ["Problems", "Don't worry, we'll work it out."],
  ),
  "carry on": note(
    "Continue doing something, often after a stop.",
    ["Listening", "Please carry on with your story."],
    ["Encouraging", "Carry on, you're doing great."],
  ),
  "count on": note(
    "Be sure that someone will help you or that something will happen.",
    ["Offering help", "You can count on me."],
    ["Plans", "Don't count on good weather in April."],
  ),
  "care about": note(
    "Think that someone or something is important to you.",
    ["People", "I care about my friends."],
    ["Not caring", "I don't care about fashion."],
  ),
};
