// More about the picture words of the vocabulary path (vocab-situations-1 and -2): what each one means exactly, and a
// few situations people use it in, each with an example. Keyed by the phrase as it is written in its topic.

export interface VocabNote {
  detail: string;
  uses: [when: string, example: string][];
}

const note = (detail: string, ...uses: [string, string][]): VocabNote => ({ detail, uses });

export const VOCAB_NOTES_1: Record<string, VocabNote> = {
  // A normal day
  "get up": note(
    'Leave your bed and start your day. "Wake up" is when your eyes open; "get up" is when you stand up.',
    ["Talking about your morning routine", "I get up at six and make coffee."],
    ["Telling someone to leave bed", "Get up! You're going to be late!"],
  ),
  "have breakfast": note(
    'Eat your first meal of the day. English says "have breakfast", not "eat the breakfast".',
    ["Your daily routine", "I have breakfast at home before work."],
    ["Making plans", "Let's have breakfast at the café tomorrow."],
  ),
  "go to work": note(
    'Travel from home to your job. No "the" before "work": "go to work", not "go to the work".',
    ["How you travel", "I go to work by motorbike."],
    ["When you leave", "I go to work at half past seven."],
  ),
  "start work": note(
    'The time your working day begins. Use "finish work" for the end of the day.',
    ["Talking about your hours", "I start work at eight and finish at five."],
    ["Explaining why you can't meet", "Sorry, I start work early tomorrow."],
  ),
  watch: note(
    'Look at something that moves or changes for some time: TV, a film, a video, a game. For a photo or a picture, say "look at".',
    ["Free time", "I watch videos on my phone before bed."],
    ["Sport", "Do you want to watch the football tonight?"],
  ),
  "go to bed": note(
    'Get into bed to sleep at night. "Go to sleep" is the moment you start sleeping.',
    ["Your evening routine", "I usually go to bed at eleven."],
    ["Feeling tired", "I'm so tired. I'm going to bed."],
  ),

  // Talking about your day
  "How was your day?": note(
    "A friendly question about everything that happened to someone today. People ask it in the evening, to family, a partner, a flatmate or a close friend.",
    ["Someone gets home from work", "Hey, you're back! How was your day?"],
    ["Calling your mum in the evening", "Hi Mum. How was your day?"],
    ["Meeting a friend after class", "How was your day? Did the test go OK?"],
  ),
  "It was great": note(
    "A happy answer: your day, trip or event was very good. Add one detail so the other person can ask more.",
    ["Someone asks about your day", "It was great! We finished the project."],
    ["Someone asks about your holiday", "It was great, thanks. The beach was beautiful."],
  ),
  "It was a long day": note(
    "Your day felt long because you did a lot or it was hard. It also tells people you are tired and want to rest.",
    ["Getting home late", "It was a long day. I just want to sit down."],
    ["Saying no to plans", "Sorry, it was a long day. Can we go out tomorrow?"],
  ),
  "I was so busy": note(
    "You had lots of things to do and almost no free time. People also use it to say sorry for not answering.",
    ["Talking about your day", "I was so busy today. I didn't even have lunch."],
    ["Saying sorry for a late reply", "Sorry I didn't text back. I was so busy."],
  ),
  "I went to the gym": note(
    'You did exercise at a sports club. The past form of "go" is "went".',
    ["Talking about your evening", "I went to the gym after work."],
    ["Explaining why you are tired", "I went to the gym this morning, so my legs hurt."],
  ),
  "I had lunch with a friend": note(
    'You ate your midday meal together with a friend. "Have lunch" is the usual way to say "eat lunch".',
    ["Telling someone about your day", "I had lunch with a friend near the office."],
    ["Saying where you were", "Sorry I missed your call. I had lunch with a friend."],
  ),
  "Nothing special": note(
    "Nothing interesting or different happened. It's a short, normal answer, not a sad one.",
    ["Someone asks what you did", "What did you do today? Nothing special. I stayed home."],
    ["Someone asks about your plans", "Are you doing anything tonight? Nothing special."],
  ),
  "I'm so tired": note(
    'You feel you have no energy and need rest or sleep. "So" makes it stronger.',
    ["After a long day", "I'm so tired. I'm going to bed early."],
    ["Saying no to plans", "I'm so tired. Can we stay in tonight?"],
  ),
  "What did you do?": note(
    "Ask about someone's activities in the past: last night, at the weekend, on holiday. Add a time at the end.",
    ["Asking about the evening", "What did you do last night?"],
    ["Asking about the weekend", "What did you do at the weekend? Anything fun?"],
  ),
  "That sounds fun": note(
    "You think what the other person did or will do is enjoyable. It shows interest and keeps the chat going.",
    ["A friend tells you about a party", "A party on a boat? That sounds fun!"],
    ["A friend tells you a plan", "You're going camping? That sounds fun."],
  ),
  "Not too bad": note(
    "It was OK: not great, but not bad. Many people say it about their day or how they are.",
    ["Someone asks about your day", "How was work? Not too bad, thanks."],
    ["Someone asks how you are", "How are you? Not too bad. A bit tired."],
  ),
  "I didn't do much": note(
    "You had a quiet, relaxed time and did nothing special. It's a normal answer, not a sad one.",
    ["Someone asks about your weekend", "I didn't do much. I just watched TV."],
    ["Someone asks about your evening", "I didn't do much last night. I went to bed early."],
  ),
  "Guess what?": note(
    'Say this before you share surprising or exciting news. The other person usually answers "What?".',
    ["Big news", "Guess what? I'm getting married!"],
    ["Fun news", "Guess what? I saw a famous singer at the airport!"],
  ),
  "I got a new job": note(
    'You have just found new work. "Got" here means "received" or "found".',
    ["Sharing good news", "Guess what? I got a new job at a bank!"],
    ["Explaining a change", "I got a new job, so I'm moving to Da Nang."],
  ),
  "Oh no! What happened?": note(
    "Show you feel sorry when someone has a problem, and ask them to tell the story.",
    ["A friend had a bad day", "You lost your phone? Oh no! What happened?"],
    ["A friend looks upset", "Oh no! What happened? Are you OK?"],
  ),
  "Good for you!": note(
    "You are happy about something good someone did or decided. Say it with a warm voice; in a flat voice it can sound like you don't care.",
    ["A friend passed a test", "You passed your driving test? Good for you!"],
    ["A friend made a healthy choice", "You stopped drinking coffee? Good for you!"],
  ),

  // At home
  kitchen: note(
    "The room in a home where people cook, and often eat.",
    ["Saying where someone is", "Dad is in the kitchen, making dinner."],
    ["Describing your home", "My flat has a small kitchen."],
  ),
  balcony: note(
    "A small open space outside a flat or an upper room, with a wall or fence around it.",
    ["Describing your home", "We have a balcony with a view of the river."],
    ["Free time", "I like drinking coffee on the balcony."],
  ),
  sofa: note(
    'A long, soft seat for two or more people, usually in the living room. Some people say "couch".',
    ["Relaxing", "I'm lying on the sofa, watching TV."],
    ["A guest staying over", "You can sleep on the sofa tonight."],
  ),
  cook: note(
    'Make food hot and ready to eat. "Cook" is also a person who cooks.',
    ["Talking about who cooks", "My dad cooks dinner on Sundays."],
    ["Talking about skills", "Can you cook? I can only make eggs."],
  ),
  clean: note(
    'Make something not dirty, for example with water or a cloth. It can also mean "not dirty".',
    ["Housework", "I clean the bathroom every Saturday."],
    ["Describing a place", "The hotel room was very clean."],
  ),
  homework: note(
    'Work from school or a class that students do at home. You "do" homework, and it has no plural.',
    ["After school", "I have to do my homework before dinner."],
    ["Talking about school", "Our teacher gives us a lot of homework."],
  ),

  // At a café
  "A table for two": note(
    "Ask for a table for two people when you arrive at a café or restaurant. Change the number: a table for four.",
    ["Arriving with a friend", "Hi, a table for two, please."],
    ["Booking by phone", "Can I book a table for two at seven?"],
  ),
  "Can I see the menu?": note(
    'Ask for the list of food and drinks with prices. In some places you can also say "Can we have the menu?".',
    ["You sit down in a café", "Excuse me, can I see the menu, please?"],
    ["You want something else later", "Can I see the menu again? I want dessert."],
  ),
  "I'd like a latte": note(
    '"I\'d like" (I would like) is the polite way to order. Change the drink or food after it.',
    ["Ordering a drink", "I'd like a latte, please."],
    ["Ordering food", "I'd like the chicken salad, please."],
  ),
  "For here": note(
    "Your answer when you will eat or drink in the café, not take it with you.",
    ["The waiter asks where you'll drink it", "For here, please."],
    ["Ordering at the counter", "One cappuccino, for here."],
  ),
  "To take away": note(
    'You will take your food or drink with you and have it somewhere else. Americans often say "to go".',
    ["Ordering coffee on the way to work", "A black coffee to take away, please."],
    ["Ordering food to eat at home", "Two pizzas to take away, please."],
  ),
  "With no sugar": note(
    'You want your drink plain, without sugar. You can also say "without sugar" or "no sugar, please".',
    ["Ordering coffee", "A black coffee with no sugar, please."],
    ["Ordering tea", "Green tea, with no sugar."],
  ),
  "Is this seat free?": note(
    'Ask a stranger if you can sit in the empty chair near them. If it\'s free, they will say "Yes, go ahead."',
    ["A busy café", "Excuse me, is this seat free?"],
    ["On a train", "Sorry, is this seat free?"],
  ),
  "Can I have the bill?": note(
    'Ask for the paper that shows how much you must pay at the end of a meal. Americans say "check".',
    ["You finished eating", "Excuse me, can I have the bill, please?"],
    ["Paying for a group", "Can we have the bill, please? We'll pay together."],
  ),
  "Can I pay by card?": note(
    'Ask if the shop or café takes bank cards. If not, they will say "Cash only".',
    ["You have no cash", "Can I pay by card?"],
    ["At a market stall", "Sorry, can I pay by card, or cash only?"],
  ),
  "Keep the change": note(
    "You don't want the extra money back. It's a small gift, like a tip, for the driver or waiter.",
    ["Paying a taxi", "Here's 100,000. Keep the change."],
    ["Paying in a café", "Thanks, that was lovely. Keep the change."],
  ),
  "What can I get you?": note(
    'A waiter or barista asks what you want to order. Answer with "I\'d like..." or "Can I have...".',
    ["At the counter", "Hi! What can I get you? A latte, please."],
    ["At your table", "What can I get you to drink?"],
  ),
  "For here or to take away?": note(
    'The staff ask if you will stay in the café or take your order with you. Answer "For here" or "To take away".',
    ["Ordering coffee", "For here or to take away? To take away, please."],
    ["Ordering food", "Two sandwiches. For here or to take away?"],
  ),
  "What size?": note(
    "The staff ask how big you want your drink: small, medium or large.",
    ["Ordering a drink", "A latte. What size? Medium, please."],
    ["Buying popcorn", "What size? The large one, please."],
  ),
  "Anything else?": note(
    'The staff ask if you want to order more. Answer "That\'s all, thanks" or add something.',
    ["After you order", "Anything else? No, that's all, thanks."],
    ["In a shop", "Anything else for you today?"],
  ),
  "Here you are": note(
    'Said when you give something to someone: food, money, a ticket. The other person says "Thank you".',
    ["The waiter brings your drink", "Here you are. One iced coffee."],
    ["You give your ticket to a guard", "Here you are."],
  ),
  "That's forty-five thousand": note(
    '"That\'s" + a price tells you how much to pay. Listen for the number.',
    ["At a café", "Two coffees. That's forty-five thousand."],
    ["At a shop", "That's two hundred thousand, please."],
  ),

  // At the market
  market: note(
    "A place with many small shops or tables, often outside, where people sell food, clothes and other things.",
    ["Shopping for food", "I buy fresh vegetables at the market."],
    ["Visiting a city", "The night market is fun for tourists."],
  ),
  eggs: note(
    "Chickens lay them. You can fry, boil or bake them.",
    ["Shopping", "Can I have ten eggs, please?"],
    ["Breakfast", "I had two fried eggs for breakfast."],
  ),
  tomatoes: note(
    'Red, round vegetables that people use in salads and sauces. One is a "tomato".',
    ["Shopping", "Half a kilo of tomatoes, please."],
    ["Cooking", "Cut the tomatoes and put them in the soup."],
  ),
  rice: note(
    'Small white or brown grains that you cook and eat. It has no plural: "some rice", not "rices".',
    ["Meals", "We eat rice with almost every meal."],
    ["Shopping", "We need a bag of rice."],
  ),
  mango: note(
    "A sweet fruit, yellow or orange inside, with a big seed in the middle.",
    ["Buying fruit", "How much are the mangoes?"],
    ["Food you like", "Mango is my favourite fruit."],
  ),
  "a kilo": note(
    "One thousand grams. People buy fruit, vegetables and meat by the kilo.",
    ["At the market", "A kilo of oranges, please."],
    ["Asking the price", "How much is it for a kilo?"],
  ),

  // In a shop
  "I'm just looking": note(
    "You don't need help now; you only want to look around. It's polite and normal to say.",
    ["A shop assistant offers help", "Can I help you? No, thanks. I'm just looking."],
    ["At a market stall", "Thanks, I'm just looking for now."],
  ),
  "I'm looking for a jacket": note(
    '"I\'m looking for" + a thing tells the assistant what you want to find.',
    ["In a clothes shop", "Excuse me, I'm looking for a jacket."],
    ["In a bookshop", "I'm looking for an English dictionary."],
  ),
  "How much is it?": note(
    'Ask the price of one thing. For more than one, say "How much are they?".',
    ["There is no price tag", "I like this bag. How much is it?"],
    ["At the market", "How much are these mangoes?"],
  ),
  "Can I try it on?": note(
    "Ask to put clothes or shoes on before you buy them, to see if they fit.",
    ["You like a shirt", "This shirt is nice. Can I try it on?"],
    ["Shoes", "Can I try these on in a size 40?"],
  ),
  "Do you have it in a bigger size?": note(
    "Ask for the same thing, but bigger. Change the word: smaller size, another colour.",
    ["The shoes are too small", "Do you have them in a bigger size?"],
    ["You want another colour", "Do you have it in blue?"],
  ),
  "It's too expensive": note(
    'The price is more than you want to pay. "Too" means more than is OK.',
    ["Saying no in a shop", "I like it, but it's too expensive."],
    ["Talking about a city", "Living in the centre is too expensive."],
  ),
  "Do you have anything cheaper?": note(
    "Ask for something similar that costs less money.",
    ["The price is high", "That's a lot. Do you have anything cheaper?"],
    ["Booking a room", "Do you have anything cheaper for tonight?"],
  ),
  "I'll take it": note(
    "You decide to buy it. Shop assistants are happy to hear this!",
    ["Buying clothes", "It fits well. I'll take it."],
    ["Renting a flat", "The flat is perfect. I'll take it."],
  ),
  "Can I get a bag?": note(
    "Ask for a bag to carry what you bought. Some shops charge a little money for it.",
    ["At the checkout", "Can I get a bag, please?"],
    ["Many things to carry", "Can I get two bags? It's a lot."],
  ),
  "Can I get a refund?": note(
    "Ask to get your money back for something broken or wrong. Bring your receipt.",
    ["Something is broken", "This case is broken. Can I get a refund?"],
    ["The wrong size", "These don't fit. Can I get a refund or change them?"],
  ),
  "Can I help you?": note(
    'A shop assistant offers help. Answer with what you want, or "I\'m just looking, thanks".',
    ["You walk into a shop", "Can I help you? Yes, I'm looking for a jacket."],
    ["At an information desk", "Hello, can I help you?"],
  ),
  "What size are you?": note(
    "The assistant asks your clothes or shoe size, so they can bring the right one.",
    ["Trying on a jacket", "What size are you? Medium, I think."],
    ["Buying shoes", "What size are you? A 39."],
  ),
  "The changing room is over there": note(
    "The assistant shows you the small room where you can try clothes on.",
    ["You want to try a shirt", "Of course. The changing room is over there."],
    ["You ask where to go", "The changing rooms are at the back, on the left."],
  ),
  "How does it fit?": note(
    'The assistant asks if the clothes are the right size. Answer "It fits well" or "It\'s a bit small".',
    ["Coming out of the changing room", "How does it fit? It's a bit big."],
    ["Trying shoes", "How do they fit? They're perfect."],
  ),
  "Cash or card?": note(
    "The cashier asks how you will pay: with paper money or with a bank card.",
    ["At the counter", "That's 600,000. Cash or card? Card, please."],
    ["In a taxi", "Cash or card? Cash."],
  ),
  "Would you like a receipt?": note(
    "The cashier offers the paper that shows what you bought and paid. Keep it if you may need a refund.",
    ["After you pay", "Would you like a receipt? Yes, please."],
    ["At a café", "Would you like a receipt? No, thanks."],
  ),

  // Asking the way
  "Where is the station?": note(
    'Ask how to find a place. Start with "Excuse me" to be polite. Change the place: the bank, the museum.',
    ["You are lost", "Excuse me, where is the station?"],
    ["In a big building", "Excuse me, where are the toilets?"],
  ),
  "Is it far from here?": note(
    "Ask if a place is a long way away, so you know if you can walk.",
    ["Getting directions", "The museum? Is it far from here?"],
    ["Choosing a hotel", "Is the beach far from here?"],
  ),
  "Go straight on": note(
    "Keep going the same way; don't turn.",
    ["Giving directions", "Go straight on for two hundred metres."],
    ["In a car", "Go straight on at the roundabout."],
  ),
  "Turn left": note(
    "Go to the left. Say where: at the corner, at the lights, into Hoa Binh Street.",
    ["Giving directions", "Turn left at the corner."],
    ["In a taxi", "Can you turn left here, please?"],
  ),
  "Turn right at the traffic lights": note(
    'Go right where the red, yellow and green lights are. "At" tells the place to turn.',
    ["Giving directions", "Turn right at the traffic lights, and it's there."],
    ["Explaining a route", "Go straight on, then turn right at the second traffic lights."],
  ),
  "It's on the corner": note(
    'It\'s where two streets meet. Say "on the corner of" + the streets for more detail.',
    ["Saying where a place is", "The café? It's on the corner."],
    ["More exactly", "It's on the corner of Le Loi and Nguyen Hue."],
  ),
  "It's next to the bank": note(
    "It's right beside the bank, with nothing between them.",
    ["Saying where a shop is", "The pharmacy is next to the bank."],
    ["Meeting a friend", "I'm waiting next to the bank."],
  ),
  "It's opposite the park": note(
    "It's on the other side of the road, facing the park.",
    ["Saying where a hotel is", "The hotel is opposite the park."],
    ["Describing your home", "I live opposite a school, so it's noisy in the morning."],
  ),
  "It takes about five minutes": note(
    '"It takes" + time says how long a trip or job is. "About" means not exactly.',
    ["Walking somewhere", "It takes about five minutes on foot."],
    ["Your trip to work", "It takes about half an hour by bus."],
  ),
  "Could you say that again?": note(
    "Ask someone politely to repeat what they said because you didn't hear or understand.",
    ["Directions are too fast", "Sorry, could you say that again?"],
    ["On the phone", "Could you say that again? The line is bad."],
  ),
  "Are you lost?": note(
    "Someone kind thinks you don't know where you are and offers help.",
    ["You are looking at a map", "Are you lost? Can I help?"],
    ["Answering", "Are you lost? Yes, I'm looking for the station."],
  ),
  "It's that way": note(
    "Said while pointing in a direction with a hand.",
    ["Asking for a place", "The bank? It's that way."],
    ["At the airport", "Gate 12? It's that way, on the right."],
  ),
  "Take the second left": note(
    'Turn left at the second street, not the first one. "Take" here means "go into".',
    ["Giving directions", "Go straight on and take the second left."],
    ["Similar", "Take the first right after the bridge."],
  ),
  "It's at the end of the street": note(
    "It's where the street finishes.",
    ["Saying where a place is", "The post office? It's at the end of the street."],
    ["Describing a house", "Our house is the blue one at the end of the street."],
  ),
  "You can't miss it": note(
    "It's very easy to see and find. People say it after giving directions.",
    ["A big building", "It's a big red building. You can't miss it."],
    ["A sign", "There's a huge sign outside. You can't miss it."],
  ),
  "Where are you going?": note(
    "Someone asks about the place you want to reach, often to help you.",
    ["Someone offers help", "Can I help? Where are you going?"],
    ["A friend meets you in the street", "Hi! Where are you going?"],
  ),

  // A story: late for coffee
  "bus stop": note(
    "The place at the side of the road where you wait for a bus.",
    ["Meeting someone", "Let's meet at the bus stop near the school."],
    ["Being late", "I ran to the bus stop, but the bus left."],
  ),
  umbrella: note(
    "You hold it over your head to stay dry in the rain.",
    ["Before you go out", "Take an umbrella. It's going to rain."],
    ["Getting wet", "I forgot my umbrella and got wet."],
  ),
  wallet: note(
    "A small, flat case for money and cards, usually kept in a pocket or bag.",
    ["Losing it", "I can't find my wallet!"],
    ["Paying", "Wait, my wallet is in my bag."],
  ),
  late: note(
    'After the right or usual time. The opposite is "early" or "on time".',
    ["Saying sorry", "Sorry I'm late. The traffic was terrible."],
    ["Talking about time", "It's late. Let's go home."],
  ),
  order: note(
    "Ask for food or drink in a café or restaurant, or ask a shop to send you something.",
    ["In a restaurant", "Are you ready to order?"],
    ["Online", "I ordered a new phone online."],
  ),
  pay: note(
    'Give money for something. Say "pay for" + the thing: pay for the tickets.',
    ["In a café", "Let me pay for the coffee."],
    ["Bills", "I pay the rent at the start of the month."],
  ),

  // Getting around
  "Can you take me to the airport?": note(
    "Tell a taxi driver where you want to go. Change the place: the station, this address.",
    ["Getting in a taxi", "Can you take me to the airport, please?"],
    ["Showing an address", "Can you take me to this address?"],
  ),
  "How much is it to the city centre?": note(
    "Ask the price of a trip before it starts, so there are no surprises.",
    ["Before a taxi ride", "How much is it to the city centre?"],
    ["A motorbike taxi", "How much is it to the old town?"],
  ),
  "Can you slow down, please?": note(
    "Politely ask a driver to go less fast because you feel unsafe.",
    ["A fast taxi", "Can you slow down, please? I'm a bit scared."],
    ["Someone talks fast", "Sorry, can you slow down? I can't follow."],
  ),
  "Please stop here": note(
    "Tell the driver where you want to get out.",
    ["You see your hotel", "That's my hotel. Please stop here."],
    ["Busy street", "Please stop here, next to the bank."],
  ),
  "Which bus goes to the beach?": note(
    'Ask which bus number takes you to a place. "Which" asks you to choose from a few.',
    ["At a bus stop", "Excuse me, which bus goes to the beach?"],
    ["At a station", "Which train goes to Hanoi?"],
  ),
  "Does this bus go to the market?": note(
    "Check if the bus in front of you goes to your place before you get on.",
    ["A bus arrives", "Excuse me, does this bus go to the market?"],
    ["On a train", "Does this train stop in Hue?"],
  ),
  "A ticket to Hue, please": note(
    "Ask for a ticket to a place at a ticket office. Add a number for more: two tickets to Hue.",
    ["At the train station", "A ticket to Hue, please."],
    ["At the bus station", "Two tickets to Da Lat, please."],
  ),
  "When is the next bus?": note(
    "Ask what time the following bus comes, for example after you miss one.",
    ["You missed the bus", "Oh no. When is the next bus?"],
    ["At a ticket office", "When is the next train to Hanoi?"],
  ),
  "Where do I get off?": note(
    'Ask which stop is yours. "Get off" means leave a bus, train or plane.',
    ["On the bus", "I'm going to the museum. Where do I get off?"],
    ["Asking the driver", "Can you tell me where to get off for the zoo?"],
  ),
  "Is this seat taken?": note(
    'Ask if someone is already using the empty seat. If not, they will say "No, go ahead".',
    ["On a full bus", "Excuse me, is this seat taken?"],
    ["In a café", "Is this seat taken? Can I sit here?"],
  ),
  "Where to?": note(
    "A short way for a taxi driver to ask where you want to go.",
    ["Getting into a taxi", "Good morning! Where to? The airport, please."],
    ["A motorbike taxi", "Where to? The night market."],
  ),
  "Fasten your seatbelt": note(
    "Put on your seatbelt for safety. You hear it in cars and on planes.",
    ["In a car", "Please fasten your seatbelt."],
    ["On a plane", "Please fasten your seatbelts. We are landing soon."],
  ),
  "One-way or return?": note(
    "The ticket seller asks if you need a ticket to go only, or to go and come back.",
    ["Buying a train ticket", "One-way or return? Return, please."],
    ["Buying a bus ticket", "A ticket to Hue. One-way or return?"],
  ),
  "It's every fifteen minutes": note(
    'A bus or train comes again after fifteen minutes. "Every" + time says how often.',
    ["Asking how often the bus comes", "Don't worry. It's every fifteen minutes."],
    ["At night", "After ten, it's every half hour."],
  ),
  "It's the next stop": note(
    "You need to get off at the stop that comes next.",
    ["Asking where to get off", "The museum? It's the next stop."],
    ["On the train", "Hue? It's the next stop after this one."],
  ),
  "We're here": note(
    "We have arrived at the place. Drivers often say it, then the price.",
    ["In a taxi", "OK, we're here. That's 200,000."],
    ["Arriving with friends", "We're here! Let's find a table."],
  ),

  // My neighbourhood
  flat: note(
    'A home with all its rooms on one floor of a bigger building. Americans say "apartment".',
    ["Describing your home", "I live in a small flat on the fifth floor."],
    ["Looking for a home", "We're looking for a flat with two bedrooms."],
  ),
  neighbourhood: note(
    "The area around your home and the people who live there.",
    ["Describing where you live", "It's a quiet neighbourhood with lots of trees."],
    ["Asking for tips", "Is there a good café in the neighbourhood?"],
  ),
  corner: note(
    "The place where two streets meet, or where two walls meet in a room.",
    ["Saying where a shop is", "The bakery on the corner is great."],
    ["In a room", "Put the plant in the corner."],
  ),
  busy: note(
    "A place with lots of people or things happening. A busy person has lots to do.",
    ["Describing a place", "The market is very busy on Sundays."],
    ["Describing yourself", "I'm busy this week. Let's meet next week."],
  ),
  quiet: note(
    "With little noise. A quiet person doesn't talk much.",
    ["Describing a place", "The park is quieter than the street."],
    ["Asking for a room", "Can I have a quiet room, please?"],
  ),
  expensive: note(
    'It costs a lot of money. The opposite is "cheap".',
    ["Talking about prices", "The coffee there is expensive."],
    ["Comparing", "Living in the city is more expensive than in the country."],
  ),

  // Making plans
  "Are you free on Saturday?": note(
    "Ask if someone has time on a day, before you invite them. Change the day or time.",
    ["Planning the weekend", "Are you free on Saturday? Let's go out."],
    ["At work", "Are you free at three? I have a question."],
  ),
  "Do you want to see a film?": note(
    'A friendly way to invite someone to the cinema. "Do you want to" + a verb is a casual invitation.',
    ["Inviting a friend", "There's a new film out. Do you want to see a film?"],
    ["Other plans", "Do you want to get a coffee after class?"],
  ),
  "How about Sunday?": note(
    'Suggest another day or idea. "How about" + a day, a place or -ing.',
    ["Your friend is busy", "Saturday is bad? How about Sunday?"],
    ["Choosing food", "How about pizza tonight?"],
  ),
  "Sounds good": note(
    "You like the idea. It's a short, friendly way to agree.",
    ["Agreeing to a plan", "Pizza after the film? Sounds good!"],
    ["Agreeing to a time", "Seven o'clock? Sounds good."],
  ),
  "What time shall we meet?": note(
    'Ask when you will meet. "Shall we" asks for the other person\'s idea.',
    ["Making plans", "OK, Sunday. What time shall we meet?"],
    ["Similar", "Where shall we go after work?"],
  ),
  "Let's meet at seven": note(
    'Suggest a time to meet. "Let\'s" + a verb suggests doing something together.',
    ["Choosing a time", "The film starts at 7:30. Let's meet at seven."],
    ["Choosing a place", "Let's meet outside the cinema."],
  ),
  "Where shall we meet?": note(
    "Ask which place you will meet at.",
    ["Making plans", "Great. Where shall we meet?"],
    ["Answering", "Where shall we meet? At the café on the corner."],
  ),
  "I'm afraid I can't": note(
    "A polite, soft way to say no to an invitation or request. Give a short reason after it.",
    ["Saying no to plans", "I'm afraid I can't. I have to work."],
    ["Saying no at work", "I'm afraid I can't finish it today."],
  ),
  "Maybe next time": note(
    'Not this time, but you would like to another time. It makes a "no" sound kind.',
    ["You can't go", "Sorry I can't come. Maybe next time!"],
    ["Ending a chat", "No time for coffee today. Maybe next time."],
  ),
  "See you then": note(
    "Goodbye, until the time you agreed to meet.",
    ["After making plans", "Seven o'clock at the cinema. See you then!"],
    ["At work", "The meeting is at ten. See you then."],
  ),
  "Let me check": note(
    "I need to look at something first, like a calendar or a list, before I answer.",
    ["Someone invites you", "Saturday? Let me check."],
    ["A customer asks a question", "Do we have it in blue? Let me check."],
  ),
  "I'm busy on Saturday": note(
    "You already have plans on that day, so you can't come.",
    ["Saying no to an invite", "Sorry, I'm busy on Saturday."],
    ["Offering another day", "I'm busy on Saturday, but Sunday is fine."],
  ),
  "What do you want to do?": note(
    "Ask for the other person's idea for plans.",
    ["Planning the weekend", "Sunday is fine. What do you want to do?"],
    ["Bored at home", "I'm bored. What do you want to do?"],
  ),
  "Shall we get something to eat?": note(
    'Suggest having food together. "Get something to eat" is a relaxed way to say "eat".',
    ["After a film", "Shall we get something to eat?"],
    ["After work", "I'm hungry. Shall we get something to eat?"],
  ),
  "I'll text you": note(
    'I\'ll send you a message on your phone. "Text" is also a verb.',
    ["Before meeting", "I'll text you when I leave home."],
    ["Ending a chat", "I'll text you the address later."],
  ),
  "Don't be late!": note(
    "Please come on time. Friends say it as a friendly reminder.",
    ["After making plans", "See you at seven. Don't be late!"],
    ["Before an exam", "The exam starts at eight. Don't be late!"],
  ),

  // On the phone
  "Hello, this is Mai": note(
    'On the phone, say "This is" + your name, not "I am".',
    ["Calling a friend's home", "Hello, this is Mai. Is Lan there?"],
    ["Calling a business", "Hello, this is Mai Tran from Green Travel."],
  ),
  "Can I speak to Nam, please?": note(
    "Ask for the person you want when someone else answers the phone.",
    ["Calling an office", "Hi. Can I speak to Nam, please?"],
    ["Calling a home", "Can I speak to your mum, please?"],
  ),
  "I'm calling about the meeting": note(
    'Say why you are calling. "I\'m calling about" + the topic.',
    ["A work call", "Hi, I'm calling about the meeting on Friday."],
    ["Calling a shop", "I'm calling about my order. It hasn't arrived."],
  ),
  "Sorry, I can't hear you": note(
    "The line is bad or there is too much noise. Ask the person to speak louder or call again.",
    ["A noisy place", "Sorry, I can't hear you. It's very noisy here."],
    ["A bad line", "Sorry, I can't hear you. Can I call you back?"],
  ),
  "Could you speak more slowly?": note(
    'Politely ask someone to talk less fast. "Could you" is softer than "Can you".',
    ["On the phone", "Sorry, could you speak more slowly?"],
    ["With a teacher", "Could you speak more slowly, please? I'm still learning."],
  ),
  "Can I leave a message?": note(
    "Ask the person who answers to give your words to someone who is not there.",
    ["The person is out", "Oh, he's out? Can I leave a message?"],
    ["Calling an office", "Can I leave a message for Ms Hoa?"],
  ),
  "Could you ask him to call me back?": note(
    'Ask for someone to phone you later. "Call back" means phone again.',
    ["The person is busy", "Could you ask him to call me back?"],
    ["Leaving your number", "Could you ask her to call me back on this number?"],
  ),
  "My number is 0912 345 678": note(
    "Give your phone number. Say the numbers one by one, in small groups.",
    ["Someone asks your number", "Sure. My number is 0912 345 678."],
    ["Leaving a message", "Please call me back. My number is 0912 345 678."],
  ),
  "I'll call you later": note(
    "I'll phone you again soon, when I have time.",
    ["You are busy now", "I'm in a meeting. I'll call you later."],
    ["Ending a call", "OK, I'll call you later. Bye!"],
  ),
  "Talk to you soon": note(
    "A friendly goodbye on the phone or in a message, when you will talk again.",
    ["Ending a call", "OK, bye! Talk to you soon."],
    ["Ending a message", "Thanks for the news. Talk to you soon!"],
  ),
  "Who's calling, please?": note(
    'The person who answers asks your name. Answer "This is" + your name.',
    ["Calling an office", "Who's calling, please? This is Mai Tran."],
    ["Calling a home", "Who's calling, please?"],
  ),
  "Hold on a moment": note(
    'Please wait a short time on the phone. "Hold on" means wait.',
    ["They look for someone", "Hold on a moment. I'll get him."],
    ["They check something", "Hold on a moment. Let me check."],
  ),
  "He's not here at the moment": note(
    'He is out now, but he will come back later. "At the moment" means now.',
    ["Calling an office", "Sorry, he's not here at the moment."],
    ["Calling a home", "She's not here at the moment. Can I take a message?"],
  ),
  "Can I take a message?": note(
    "The person offers to write down your words for someone who is not there.",
    ["The person is out", "He's out. Can I take a message?"],
    ["Answering", "Can I take a message? Yes, please ask him to call me."],
  ),
  "I'll put you through": note(
    "The receptionist will connect your call to another person.",
    ["Calling a company", "Mr Nam? One moment, I'll put you through."],
    ["Calling a hotel", "Room 305? I'll put you through."],
  ),
  "You've got the wrong number": note(
    'You called the wrong person by mistake. Say "Sorry" and hang up.',
    ["A mistake", "There's no Lan here. You've got the wrong number."],
    ["Answering", "Oh, sorry. I've got the wrong number."],
  ),

  // Meeting people
  "How's it going?": note(
    'A relaxed way to say "How are you?" to friends and people you know. Answer in a few words.',
    ["Meeting a friend", "Hey Nam! How's it going?"],
    ["At work", "How's it going? Good, thanks. Busy!"],
  ),
  "Not bad, thanks": note(
    'I\'m OK. A short, normal answer to "How are you?". Ask back after it.',
    ["Someone asks how you are", "Not bad, thanks. And you?"],
    ["Someone asks about work", "How's work? Not bad, thanks."],
  ),
  "Nice to meet you": note(
    'Say it when you meet someone for the first time, often after your name. The answer is "Nice to meet you too".',
    ["A friend introduces someone", "Hi, I'm Mai. Nice to meet you."],
    ["A new colleague", "Nice to meet you, Ben. Welcome to the team."],
  ),
  "Where are you from?": note(
    "Ask which country or city someone comes from. A common first question with new people.",
    ["Meeting a tourist", "Your English is great. Where are you from?"],
    ["Answering", "Where are you from? I'm from Hanoi."],
  ),
  "What do you do?": note(
    'Ask about someone\'s job, not what they are doing now. Answer "I\'m a nurse" or "I work in a bank".',
    ["Meeting someone new", "So, what do you do?"],
    ["Answering", "What do you do? I'm a teacher."],
  ),
  "How long have you been here?": note(
    "Ask how much time someone has lived or stayed in a place, from the past until now.",
    ["Meeting a foreigner", "How long have you been here in Vietnam?"],
    ["Answering", "How long have you been here? About six months."],
  ),
  "Do you like it here?": note(
    "Ask if someone enjoys the place they live or visit.",
    ["Meeting a visitor", "Six months! Do you like it here?"],
    ["A new colleague", "Do you like it here so far?"],
  ),
  "It's lovely weather today": note(
    'An easy way to start a chat with anyone. Add "isn\'t it?" to invite them to agree.',
    ["Waiting somewhere", "It's lovely weather today, isn't it?"],
    ["Meeting a neighbour", "Morning! Lovely weather today."],
  ),
  "Me too": note(
    'I do or feel the same. Use it after a positive sentence. After a negative one, say "Me neither".',
    ["Sharing likes", "I love pho. Me too!"],
    ["Feeling the same", "I'm hungry. Me too."],
  ),
  "It was nice talking to you": note(
    "A polite, friendly way to end a chat, especially with someone you just met.",
    ["Ending a chat", "I have to go. It was nice talking to you."],
    ["After meeting someone at a party", "It was nice talking to you, Ben. See you around."],
  ),
  "How are you doing?": note(
    'A friendly "How are you?". People answer in a few words and ask back.',
    ["Meeting someone you know", "Hi Mai! How are you doing?"],
    ["Answering", "How are you doing? Pretty good, thanks."],
  ),
  "Have we met before?": note(
    "Someone thinks they know your face but isn't sure where from.",
    ["At a party", "Your face looks familiar. Have we met before?"],
    ["Answering", "Have we met before? Yes, at Lan's birthday!"],
  ),
  "I'm from Australia": note(
    '"I\'m from" + a country or city says where you come from.',
    ["Answering a question", "I'm from Australia, from Sydney."],
    ["Introducing yourself", "Hi, I'm Ben. I'm from Australia."],
  ),
  "I teach English": note(
    'Say your job with a verb: "I teach English", "I work in a hotel".',
    ["Talking about your job", "I teach English at a language school."],
    ["Similar", "I work in marketing."],
  ),
  "Same here": note(
    "Me too: I feel or do the same. Casual and friendly.",
    ["Feeling the same", "I'm so tired today. Same here!"],
    ["Sharing a plan", "I'm staying home this weekend. Same here."],
  ),
  "Take care": note(
    'A warm goodbye, like "look after yourself". Friends and family say it.',
    ["Saying goodbye", "Bye, Mai. Take care!"],
    ["When someone is ill", "Get well soon. Take care."],
  ),

  // A story: my first cooking class
  class: note(
    "A group of people learning together, or the time when they learn.",
    ["Talking about learning", "I have an English class on Monday evening."],
    ["Joining something new", "It's my first cooking class."],
  ),
  apron: note(
    "A piece of cloth you wear over your clothes to keep them clean when you cook.",
    ["In a kitchen", "Put on your apron before you start."],
    ["Describing someone", "The chef was wearing a white apron."],
  ),
  nurse: note(
    "A person whose job is to look after ill or hurt people, usually in a hospital.",
    ["Talking about jobs", "My sister is a nurse."],
    ["At a hospital", "The nurse will take your temperature."],
  ),
  company: note(
    "A business where people work to make or sell something.",
    ["Talking about work", "I work for a small travel company."],
    ["Explaining a move", "My company sent me to Singapore."],
  ),
  move: note(
    "Go to live in a new place. It also means change position.",
    ["A new home", "We moved to Hanoi in May."],
    ["Asking for help", "Can you help me move the sofa?"],
  ),
  "spring rolls": note(
    "Rice paper rolled around meat, prawns or vegetables. They can be fried or fresh.",
    ["Cooking", "We're making spring rolls for the party."],
    ["Ordering food", "Can we have some fried spring rolls?"],
  ),

  // Feelings and weather
  "I'm so happy": note(
    'You feel very good about something. "So" makes the feeling stronger.',
    ["Good news", "I passed my exam! I'm so happy!"],
    ["For someone else", "I'm so happy for you!"],
  ),
  "I'm a bit nervous": note(
    'You feel a little worried about something that will happen soon. "A bit" makes it softer.',
    ["Before an interview", "I have an interview tomorrow. I'm a bit nervous."],
    ["Before a trip", "It's my first flight. I'm a bit nervous."],
  ),
  "I'm bored": note(
    "Nothing is interesting and you don't know what to do. Don't say \"I'm boring\": that means you make others bored!",
    ["A rainy day", "It's raining, and I'm bored."],
    ["A long meeting", "This meeting is so long. I'm bored."],
  ),
  "I'm really excited": note(
    "You feel very happy and can't wait for something in the future.",
    ["Before a trip", "We're going to Japan next week. I'm really excited!"],
    ["A new job", "I start my new job on Monday. I'm really excited."],
  ),
  "I'm worried about my exam": note(
    '"I\'m worried about" + a thing says what makes you feel bad and nervous.',
    ["Before an exam", "I'm worried about my exam tomorrow."],
    ["Other worries", "I'm worried about my dad. He's ill."],
  ),
  "Don't worry": note(
    "Said to help someone feel better or calm. Often followed by a reason.",
    ["A friend is nervous", "Don't worry. You'll be fine."],
    ["Someone says sorry", "I broke your cup. Don't worry, it's OK."],
  ),
  "What's the weather like?": note(
    'Ask how the weather is: sunny, rainy, hot, cold. "Like" here is not about loving something.',
    ["Calling a friend", "What's the weather like in Hanoi today?"],
    ["Before a trip", "What's the weather like in Da Lat in December?"],
  ),
  "It's really hot today": note(
    'The temperature is very high. "Really" makes it stronger.',
    ["Talking about the weather", "It's really hot today. Let's stay inside."],
    ["Starting a chat", "It's really hot today, isn't it?"],
  ),
  "It's raining": note(
    'Rain is falling now. Use "It rains" only for habits: "It rains a lot in May."',
    ["Looking outside", "Take a coat. It's raining."],
    ["Changing plans", "It's raining, so let's watch a film."],
  ),
  "It's cold today": note(
    "The temperature is low today, so you need warm clothes.",
    ["Getting dressed", "Wear a jacket. It's cold today."],
    ["Starting a chat", "It's cold today, isn't it?"],
  ),
  "You look tired": note(
    "Your face shows you need rest. Friends say it to show they care.",
    ["A friend at work", "Are you OK? You look tired."],
    ["Answering", "You look tired. Yes, I didn't sleep well."],
  ),
  "What's wrong?": note(
    "Ask what the problem is when someone looks sad or upset.",
    ["A friend looks sad", "You look sad. What's wrong?"],
    ["Something doesn't work", "What's wrong with the computer?"],
  ),
  "I know how you feel": note(
    "I understand you because I had the same feeling. It helps someone feel less alone.",
    ["A friend is nervous", "I was nervous too. I know how you feel."],
    ["A friend misses home", "I know how you feel. I missed my family a lot."],
  ),
  "Cheer up!": note(
    "Try to feel happier. Friends say it to someone who is sad about something small.",
    ["A friend is sad", "Cheer up! It's not so bad."],
    ["After a lost game", "Cheer up! You'll win next time."],
  ),
  "It's going to rain": note(
    "Rain will come soon; you can see it in the sky.",
    ["Dark clouds", "Look at those clouds. It's going to rain."],
    ["Changing plans", "It's going to rain. Let's eat inside."],
  ),
  "Take an umbrella": note(
    'Bring an umbrella with you. "Take" means carry it when you go.',
    ["Before leaving home", "It's going to rain. Take an umbrella!"],
    ["Packing for a trip", "Take an umbrella. It rains a lot there."],
  ),

  // A story: a trip to Da Lat
  "night bus": note(
    "A bus that travels at night, often with beds, so you sleep on the way.",
    ["Planning a trip", "We're going to take the night bus to Da Lat."],
    ["Saving money", "The night bus is cheaper than a hotel."],
  ),
  rent: note(
    "Pay money to use something for a short time, like a bike, a car or a flat.",
    ["On holiday", "Let's rent bikes and ride around the lake."],
    ["Your home", "I rent a small flat near my office."],
  ),
  lake: note(
    "A large area of water with land all around it.",
    ["Free time", "We walked around the lake after dinner."],
    ["Describing a city", "Hanoi has lots of beautiful lakes."],
  ),
  flowers: note(
    "The colourful part of a plant. People give them as gifts.",
    ["Describing a place", "Da Lat has lots of flowers."],
    ["A gift", "I bought some flowers for my mum."],
  ),
  "warm jacket": note(
    "A thick coat that keeps you warm when it's cold.",
    ["Packing for a trip", "Bring a warm jacket. It's cold at night."],
    ["Getting dressed", "Wear your warm jacket. It's freezing."],
  ),
  suitcase: note(
    "A big case with a handle, for your clothes when you travel.",
    ["Packing", "My suitcase is ready."],
    ["At the airport", "My suitcase is too heavy."],
  ),

  // At a hotel
  "I have a reservation": note(
    "You booked a room or table before. Say your name after it.",
    ["Arriving at a hotel", "Hi, I have a reservation. My name is Ben Smith."],
    ["Arriving at a restaurant", "I have a reservation for two at eight."],
  ),
  "Do you have a room for tonight?": note(
    "Ask for a room without booking before.",
    ["Arriving without a booking", "Hello. Do you have a room for tonight?"],
    ["More people", "Do you have a room for three people?"],
  ),
  "Is breakfast included?": note(
    "Ask if breakfast is part of the price, or if you pay extra.",
    ["Booking a room", "Three nights, please. Is breakfast included?"],
    ["Similar", "Is Wi-Fi included in the price?"],
  ),
  "What time is breakfast?": note(
    "Ask when you can eat breakfast at the hotel.",
    ["At check-in", "What time is breakfast?"],
    ["Similar", "What time is check-out?"],
  ),
  "What's the Wi-Fi password?": note(
    "Ask for the code to use the internet.",
    ["In a hotel", "Sorry, what's the Wi-Fi password?"],
    ["In a café", "Excuse me, what's the Wi-Fi password?"],
  ),
  "The air conditioner doesn't work": note(
    "The machine that cools the room is broken. \"Doesn't work\" means it's broken.",
    ["A hot room", "Excuse me, the air conditioner doesn't work."],
    ["Other problems", "The shower doesn't work. Can someone help?"],
  ),
  "Could I have an extra towel?": note(
    'Politely ask for one more. "Extra" means more than usual.',
    ["In a hotel", "Could I have an extra towel, please?"],
    ["Other things", "Could I have an extra pillow?"],
  ),
  "Can I leave my bag here?": note(
    "Ask a hotel or shop to keep your bag safe for a while.",
    ["After check-out", "My bus is at six. Can I leave my bag here?"],
    ["Before check-in", "I'm early. Can I leave my bag here until two?"],
  ),
  "I'd like to check out": note(
    "You want to leave the hotel, give back the key and pay.",
    ["The last morning", "Good morning. I'd like to check out."],
    ["Asking about time", "What time do I need to check out?"],
  ),
  "Could you call a taxi for me?": note(
    "Ask the hotel to get you a taxi.",
    ["Going to the airport", "Could you call a taxi for me?"],
    ["Giving a time", "Could you call a taxi for me at six?"],
  ),
  "Can I see your passport?": note(
    'The receptionist needs your ID at check-in. Give it with "Here you are".',
    ["At check-in", "Welcome. Can I see your passport, please?"],
    ["At the airport", "Can I see your passport and ticket?"],
  ),
  "How many nights?": note(
    "The receptionist asks how long you will stay.",
    ["Booking a room", "A double room. How many nights? Three, please."],
    ["On the phone", "How many nights would you like?"],
  ),
  "Here's your key card": note(
    "The receptionist gives you the card that opens your room.",
    ["At check-in", "Here's your key card. Room 305."],
    ["Two people", "Here are your key cards."],
  ),
  "Your room is on the third floor": note(
    'The receptionist tells you which floor your room is on. "On the" + floor.',
    ["At check-in", "Your room is on the third floor. The lift is on the left."],
    ["In an office", "The meeting room is on the second floor."],
  ),
  "Breakfast is from six to ten": note(
    '"From" + start time "to" + end time says when something happens.',
    ["At check-in", "Breakfast is from six to ten in the restaurant."],
    ["Opening hours", "The pool is open from eight to eight."],
  ),
  "Enjoy your stay": note(
    "Have a nice time here. Hotel staff say it at the end of check-in.",
    ["At a hotel", "That's everything. Enjoy your stay!"],
    ["Answering", "Enjoy your stay! Thank you."],
  ),
  "check in": note(
    'Tell a hotel or airport that you have arrived and get your room or seat. "Check out" is when you leave.',
    ["At a hotel", "Can I check in, please?"],
    ["At the airport", "We need to check in two hours before the flight."],
  ),
  passport: note(
    "A small book with your photo that you need to travel to other countries.",
    ["At the airport", "Don't forget your passport!"],
    ["At a hotel", "Could I see your passport, please?"],
  ),
  "room card": note(
    "A plastic card that opens your hotel room, like a key.",
    ["At the hotel", "You have to show your room card at breakfast."],
    ["A problem", "My room card doesn't work."],
  ),
  heavy: note(
    'Hard to carry because it weighs a lot. The opposite is "light".',
    ["Travelling", "My bag is really heavy."],
    ["Offering help", "That box looks heavy. Can I help?"],
  ),
  breakfast: note(
    "The first meal of the day, in the morning.",
    ["At a hotel", "Breakfast is from six to nine."],
    ["Your routine", "I don't usually eat breakfast. I just have coffee."],
  ),
  recommend: note(
    'Say something is good, so someone tries it. Ask "Could you recommend...?" for tips.',
    ["At a hotel", "Could you recommend a restaurant near here?"],
    ["Giving a tip", "I recommend the fish. It's very fresh."],
  ),

  // Experiences
  travel: note(
    "Go to other places or countries, usually far away.",
    ["Talking about hobbies", "I love to travel. I've been to ten countries."],
    ["Talking about work", "I travel a lot for my job."],
  ),
  snow: note(
    "Soft white ice that falls from the sky when it's very cold. It's also a verb: it's snowing.",
    ["Experiences", "Have you ever seen snow?"],
    ["Weather", "It snows a lot in Japan in winter."],
  ),
  swim: note(
    "Move through water using your arms and legs. Past: swam; done: swum.",
    ["Experiences", "He has swum in the sea many times."],
    ["Free time", "I swim at the pool every morning."],
  ),
  plane: note(
    "It flies people and things from one place to another.",
    ["Experiences", "Have you ever been on a plane?"],
    ["Travel", "The plane leaves at nine."],
  ),
  pizza: note(
    "A flat Italian bread with tomato, cheese and other food on top.",
    ["Experiences", "I've made pizza at home."],
    ["Making plans", "Let's order a pizza tonight."],
  ),
  books: note(
    'Things you read, with pages and a cover. One is a "book".',
    ["Hobbies", "Nam has read three hundred books."],
    ["Shopping", "I bought two books about cooking."],
  ),

  // At the doctor's
  "I'd like to make an appointment": note(
    "Book a time to see a doctor, dentist or hairdresser.",
    ["Calling a clinic", "Hello, I'd like to make an appointment for tomorrow."],
    ["Calling a hairdresser", "I'd like to make an appointment for a haircut."],
  ),
  "I don't feel well": note(
    "You feel ill, but you may not know what is wrong. A soft, common way to say it.",
    ["Telling your family", "I don't feel well today."],
    ["Calling work", "I'm sorry, I don't feel well. I can't come in."],
  ),
  "I have a headache": note(
    'Your head hurts. English uses "have" for many pains: a headache, a stomachache.',
    ["At work", "I have a headache and I can't think."],
    ["At the doctor's", "I have a headache every morning."],
  ),
  "I have a sore throat": note(
    "Your throat hurts when you swallow or speak. It often comes with a cold.",
    ["At the doctor's", "I have a sore throat. It hurts when I eat."],
    ["Explaining your voice", "Sorry, I have a sore throat, so I can't sing."],
  ),
  "I have a fever": note(
    "Your body is hotter than normal because you are ill.",
    ["At the doctor's", "I think I have a fever."],
    ["Calling work", "I have a fever, so I'm staying home."],
  ),
  "It hurts here": note(
    "Said while you point to where the pain is.",
    ["At the doctor's", "My stomach. It hurts here."],
    ["After a fall", "My leg hurts here, near the knee."],
  ),
  "Since yesterday": note(
    'It started yesterday and it\'s still going on now. Use "since" + a starting time.',
    ["At the doctor's", "I've had it since yesterday."],
    ["Other times", "I've lived here since 2020."],
  ),
  "I'm allergic to nuts": note(
    "Nuts make you ill. \"I'm allergic to\" + a thing. Important to say at the doctor's and in restaurants.",
    ["At the doctor's", "I'm allergic to nuts."],
    ["Ordering food", "Is there peanut in this? I'm allergic to nuts."],
  ),
  "Do I need medicine?": note(
    "Ask the doctor if you have to take pills, or if rest is enough.",
    ["At the doctor's", "Do I need medicine, or just rest?"],
    ["At the pharmacy", "Do I need a doctor's note for this medicine?"],
  ),
  "How often should I take it?": note(
    "Ask how many times you need to take medicine.",
    ["At the doctor's", "Thank you. How often should I take it?"],
    ["At the pharmacy", "How often should I take these pills?"],
  ),
  "What's the matter?": note(
    "What's wrong? A doctor asks it, and friends ask it when you look upset.",
    ["At the doctor's", "Please sit down. What's the matter?"],
    ["A friend looks sad", "What's the matter? Are you OK?"],
  ),
  "How long have you had it?": note(
    'The doctor asks when the problem started. Answer with "since" or "for".',
    ["At the doctor's", "A sore throat? How long have you had it?"],
    ["Answering", "How long have you had it? For three days."],
  ),
  "Let me have a look": note(
    "I want to look at it closely. Doctors say it, and so do people fixing things.",
    ["At the doctor's", "Open your mouth, please. Let me have a look."],
    ["A broken phone", "Your phone doesn't work? Let me have a look."],
  ),
  "Take this twice a day": note(
    'Use the medicine two times every day. "Once" is one time, "three times" is three.',
    ["The doctor gives medicine", "Here's some medicine. Take this twice a day."],
    ["More detail", "Take one pill twice a day, after meals."],
  ),
  "You should rest": note(
    '"You should" + a verb is advice: this is a good idea for you.',
    ["At the doctor's", "It's just a cold. You should rest."],
    ["A tired friend", "You look tired. You should rest."],
  ),
  "Drink lots of water": note(
    "Drink much more water than usual, especially when you are ill or it's hot.",
    ["At the doctor's", "Stay in bed and drink lots of water."],
    ["Hot weather", "It's 38 degrees. Drink lots of water."],
  ),
  headache: note("A pain in your head.", ["Feeling ill", "I have a headache."], ["Explaining", "The noise gave me a headache."]),
  "sore throat": note(
    "Your throat hurts when you speak or eat.",
    ["Feeling ill", "He has a sore throat, so he can't talk."],
    ["Advice", "Warm tea helps a sore throat."],
  ),
  fever: note(
    "Your body is too hot because you are ill.",
    ["Advice", "If you have a fever, see a doctor."],
    ["Feeling ill", "My son has a fever, so he's not at school."],
  ),
  rest: note(
    "Stop and relax so your body gets better. It's also a noun: take a rest.",
    ["When you are ill", "You should rest for a few days."],
    ["After work", "I need a rest. Let's sit down."],
  ),
  medicine: note(
    "Something you take, like pills, to get better when you are ill.",
    ["Advice", "Take this medicine after lunch."],
    ["At the pharmacy", "Do you have any medicine for a cough?"],
  ),
  doctor: note(
    'A person who helps you when you are ill. "Go to the doctor\'s" means go to their office.',
    ["Advice", "You should see a doctor."],
    ["Making plans", "I'm going to the doctor's this afternoon."],
  ),

  // At work
  "Do you have a minute?": note(
    "Politely ask if someone has a little time to talk now.",
    ["Talking to your boss", "Hi. Do you have a minute?"],
    ["Answering", "Do you have a minute? Sure, what's up?"],
  ),
  "I'm working on the report": note(
    '"I\'m working on" + a task says what you are busy doing now.',
    ["Your boss asks", "I'm working on the report right now."],
    ["Explaining you're busy", "Sorry, I'm working on the slides for tomorrow."],
  ),
  "Could you help me with this?": note(
    "Politely ask someone to help you with a task.",
    ["At work", "Sorry, could you help me with this?"],
    ["At home", "Could you help me with these bags?"],
  ),
  "When is the deadline?": note(
    "Ask for the last day or time you can finish work.",
    ["Getting a task", "When is the deadline for this?"],
    ["Answering", "The deadline is Friday at five."],
  ),
  "I'll finish it today": note(
    "A promise: the work will be done today.",
    ["Your boss asks", "Don't worry. I'll finish it today."],
    ["Similar", "I'll finish it by Friday."],
  ),
  "I'm running late": note(
    "I will arrive later than planned. Say it before you arrive, often by phone.",
    ["Traffic", "Sorry, I'm running late. There's a lot of traffic."],
    ["Texting a friend", "I'm running late. Ten more minutes!"],
  ),
  "I'll send you an email": note(
    "I'll write to you by email. Say what you'll send: the details, the file.",
    ["After a meeting", "I'll send you an email with the details."],
    ["Similar", "I'll send you the file this afternoon."],
  ),
  "Can we talk about it later?": note(
    "Politely ask to talk another time because now is not good.",
    ["You are busy", "I'm busy now. Can we talk about it later?"],
    ["A hard topic", "Can we talk about it later, at home?"],
  ),
  "I have a meeting at ten": note(
    "You are busy at that time because of a meeting.",
    ["Saying you are busy", "Sorry, I have a meeting at ten."],
    ["Planning", "I have a meeting at ten, but I'm free after eleven."],
  ),
  "Good job!": note(
    "You did well. Say it to praise someone's work.",
    ["After a presentation", "Great presentation. Good job!"],
    ["With children", "You cleaned your room? Good job!"],
  ),
  "How's the report going?": note(
    'Ask how much progress someone has made. "How\'s ... going?" works for any task.',
    ["Your boss checks", "Hi Nam. How's the report going?"],
    ["A friend asks", "How's the new job going?"],
  ),
  "Can you send it to me?": note(
    "Ask someone to give you a file or information by email or message.",
    ["At work", "When it's ready, can you send it to me?"],
    ["With a friend", "Nice photos! Can you send them to me?"],
  ),
  "The meeting is cancelled": note(
    'The meeting won\'t happen. "Cancelled" means stopped before it started.',
    ["At work", "Good news: the meeting is cancelled."],
    ["Other plans", "The flight is cancelled because of the storm."],
  ),
  "Let's take a break": note(
    "Let's stop working and rest for a short time.",
    ["A long meeting", "We've worked for three hours. Let's take a break."],
    ["Studying", "Let's take a break and get a coffee."],
  ),
  "Thanks for your help": note(
    'Thank someone for helping you. Answer: "No problem" or "You\'re welcome".',
    ["At work", "That's perfect. Thanks for your help!"],
    ["After directions", "Thanks for your help. Have a nice day."],
  ),
  "Welcome to the team": note(
    "Said to a new colleague on their first day.",
    ["A new job", "You must be Lan. Welcome to the team!"],
    ["Answering", "Welcome to the team! Thanks, I'm happy to be here."],
  ),
};
