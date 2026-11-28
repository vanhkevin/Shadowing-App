// Quick answers: everyday questions to answer out loud, fast, about yourself. One set per video topic (TOPICS in
// curated.ts), so a course day asks about what its video talked about. Each question has a short model answer at
// A2-B1. The questions and answers are narrated with Kokoro like the daily stories (scripts/story-audio).
import { TOPICS } from "./curated";

export interface QuickQuestion {
  question: string;
  answer: string;
  // The answer with the stressed syllables in capitals (see src/lib/stress.ts); otherwise the same text.
  stress: string;
}

export interface QuickTopic {
  // The video topic it belongs to, as in TOPICS.
  topic: (typeof TOPICS)[number];
  slug: string;
  questions: QuickQuestion[];
}

export const QUICK_TOPICS: QuickTopic[] = [
  {
    topic: "Talking About Yourself",
    slug: "yourself",
    questions: [
      { question: "What's your name, and where are you from?", answer: "My name is Lan, and I'm from Da Nang, in the middle of Vietnam.", stress: "My NAME is LAN, and I'm from Da NANG, in the MIDdle of VietNAM." },
      { question: "What do you do?", answer: "I work in an office. I'm an accountant, so I work with numbers all day.", stress: "I WORK in an OFfice. I'm an acCOUNTant, so I WORK with NUMbers all DAY." },
      { question: "How old were you when you started learning English?", answer: "I started at school when I was about ten, but I only really started speaking last year.", stress: "I STARTed at SCHOOL when I was aBOUT TEN, but I ONly REALly STARTed SPEAKing LAST YEAR." },
      { question: "What do you like doing in your free time?", answer: "I like watching films and going for walks. On weekends I sometimes go swimming.", stress: "I LIKE WATCHing FILMS and GOing for WALKS. On WEEKends I SOMEtimes go SWIMming." },
      { question: "Are you a morning person or a night person?", answer: "I'm a night person. I find it hard to get up early, but I'm full of energy at night.", stress: "I'm a NIGHT person. I FIND it HARD to get UP EARly, but I'm FULL of ENergy at NIGHT." },
      { question: "What's something you're good at?", answer: "I'm good at cooking. My friends always ask me to make spring rolls.", stress: "I'm GOOD at COOKing. My FRIENDS ALways ASK me to make SPRING ROLLS." },
      { question: "Why are you learning English?", answer: "I want to use it at work, and I'd love to travel and talk to people from other countries.", stress: "I WANT to USE it at WORK, and I'd LOVE to TRAVel and TALK to PEOple from OTHer COUNtries." },
      { question: "How would your friends describe you?", answer: "They would say I'm friendly and a bit quiet, but funny when you know me.", stress: "They would SAY I'm FRIENDly and a bit QUIet, but FUNny when you KNOW me." },
      { question: "What's one thing you want to do this year?", answer: "I want to speak English with confidence, and I'd like to visit Japan.", stress: "I WANT to SPEAK ENGlish with CONfidence, and I'd LIKE to VISit JaPAN." },
      { question: "Tell me about a typical weekend for you.", answer: "On Saturday I clean the house and see my friends. On Sunday I relax and visit my parents.", stress: "On SATurday I CLEAN the HOUSE and SEE my FRIENDS. On SUNday I reLAX and VISit my PARents." },
    ],
  },
  {
    topic: "Family & Friends",
    slug: "family-and-friends",
    questions: [
      { question: "How many people are there in your family?", answer: "There are four of us: my parents, my younger brother and me.", stress: "There are FOUR of us: my PARents, my YOUNGer BROTHer and ME." },
      { question: "Who are you closest to in your family?", answer: "I'm closest to my mum. I tell her everything.", stress: "I'm CLOSest to my MUM. I TELL her EVerything." },
      { question: "Do you live with your family?", answer: "Yes, I still live with my parents. It's cheaper, and I like having dinner together.", stress: "YES, I STILL LIVE with my PARents. It's CHEAPer, and I LIKE HAVing DINner toGETHer." },
      { question: "What does your best friend do?", answer: "My best friend is a nurse. She works long hours at a hospital.", stress: "My BEST FRIEND is a NURSE. She WORKS LONG HOURS at a HOSpital." },
      { question: "How did you meet your best friend?", answer: "We met at university. We were in the same class and sat next to each other.", stress: "We MET at uniVERsity. We were in the SAME CLASS and SAT NEXT to each OTHer." },
      { question: "What do you usually do with your friends?", answer: "We usually go out for coffee or dinner, and sometimes we go to the cinema.", stress: "We USually go OUT for COFfee or DINner, and SOMEtimes we go to the CINema." },
      { question: "Do you have any brothers or sisters?", answer: "I have one younger brother. He's twenty and he's still at university.", stress: "I have ONE YOUNGer BROTHer. He's TWENty and he's STILL at uniVERsity." },
      { question: "Who do you look like in your family?", answer: "People say I look like my dad. We have the same eyes and smile.", stress: "PEOple SAY I LOOK like my DAD. We have the SAME EYES and SMILE." },
      { question: "When does your whole family get together?", answer: "We all get together at Tet, and sometimes for birthdays.", stress: "We ALL get toGETHer at TET, and SOMEtimes for BIRTHdays." },
      { question: "What's a good thing about having friends from different places?", answer: "You learn new things. My friend from Hanoi taught me a lot about northern food.", stress: "You LEARN NEW THINGS. My FRIEND from HaNOI TAUGHT me a LOT about NORTHern FOOD." },
    ],
  },
  {
    topic: "Home & Routine",
    slug: "home-and-routine",
    questions: [
      { question: "What time do you usually get up?", answer: "I usually get up at about half past six, but on weekends I sleep until eight.", stress: "I USually get UP at aBOUT HALF past SIX, but on WEEKends I SLEEP unTIL EIGHT." },
      { question: "What's the first thing you do in the morning?", answer: "The first thing I do is check my phone. Then I have a shower and make coffee.", stress: "The FIRST THING I DO is CHECK my PHONE. THEN I have a SHOWer and MAKE COFfee." },
      { question: "What do you usually have for breakfast?", answer: "I usually have bread and an egg, or a bowl of pho if I have time.", stress: "I USually have BREAD and an EGG, or a BOWL of PHO if I have TIME." },
      { question: "How do you get to work or school?", answer: "I go by motorbike. It takes about twenty minutes.", stress: "I GO by MOtorbike. It TAKES aBOUT TWENty MINutes." },
      { question: "What do you do after work?", answer: "After work I go to the gym or cook dinner, and then I watch something on TV.", stress: "After WORK I go to the GYM or COOK DINner, and THEN I WATCH SOMEthing on TV." },
      { question: "Describe your home.", answer: "I live in a small flat with two bedrooms. It's quite old, but it's bright and quiet.", stress: "I LIVE in a SMALL FLAT with TWO BEDrooms. It's QUITE OLD, but it's BRIGHT and QUIet." },
      { question: "What's your favourite room at home, and why?", answer: "My favourite room is my bedroom, because it's quiet and I can read there.", stress: "My FAvourite ROOM is my BEDroom, beCAUSE it's QUIet and I can READ there." },
      { question: "Which housework do you hate?", answer: "I hate ironing. It takes so long, and the clothes always look the same afterwards.", stress: "I HATE IRoning. It TAKES so LONG, and the CLOTHES ALways LOOK the SAME AFterwards." },
      { question: "What time do you go to bed?", answer: "I go to bed at around eleven, but I often read for a bit first.", stress: "I go to BED at aROUND eLEVen, but I OFten READ for a BIT FIRST." },
      { question: "What did you do yesterday evening?", answer: "Yesterday evening I cooked dinner, called my sister and watched a film.", stress: "YESterday EVEning I COOKED DINner, CALLED my SISter and WATCHED a FILM." },
    ],
  },
  {
    topic: "Food & Drink",
    slug: "food-and-drink",
    questions: [
      { question: "What's your favourite food?", answer: "My favourite food is bun cha. I love the grilled pork and the sauce.", stress: "My FAvourite FOOD is BUN CHA. I LOVE the GRILLED PORK and the SAUCE." },
      { question: "Do you like cooking?", answer: "Yes, I do. I cook most evenings, but only simple things.", stress: "YES, I DO. I COOK MOST EVEnings, but ONly SIMple THINGS." },
      { question: "What did you have for lunch today?", answer: "I had rice with chicken and some vegetables from a place near my office.", stress: "I HAD RICE with CHICKen and some VEGetables from a PLACE NEAR my OFfice." },
      { question: "How do you take your coffee?", answer: "I take it with condensed milk and lots of ice, the Vietnamese way.", stress: "I TAKE it with conDENSED MILK and LOTS of ICE, the VietnaMESE WAY." },
      { question: "Is there any food you don't like?", answer: "I don't like very spicy food. It hurts my stomach.", stress: "I DON'T LIKE VERy SPIcy FOOD. It HURTS my STOMach." },
      { question: "Do you prefer eating at home or eating out?", answer: "I prefer eating at home. It's cheaper and healthier, but eating out is nice on weekends.", stress: "I preFER EATing at HOME. It's CHEAPer and HEALthier, but EATing OUT is NICE on WEEKends." },
      { question: "What's a good dish from your hometown?", answer: "In my hometown we have mi Quang. It's a noodle dish with a little broth.", stress: "In my HOMEtown we have mi QUANG. It's a NOOdle DISH with a LITtle BROTH." },
      { question: "What do you usually order at a restaurant?", answer: "I usually order fish or a salad, and a fresh juice.", stress: "I USually ORder FISH or a SALad, and a FRESH JUICE." },
      { question: "Do you eat breakfast every day?", answer: "Not every day. When I'm in a hurry, I just have a coffee.", stress: "NOT EVery DAY. When I'm in a HURry, I just have a COFfee." },
      { question: "What would you cook for a friend from another country?", answer: "I would cook spring rolls, because they're easy to share and everyone likes them.", stress: "I would COOK SPRING ROLLS, beCAUSE they're EAsy to SHARE and EVeryone LIKES them." },
    ],
  },
  {
    topic: "Shopping & Services",
    slug: "shopping-and-services",
    questions: [
      { question: "Do you like shopping?", answer: "Not really. I only go shopping when I need something.", stress: "NOT REALly. I ONly go SHOPping when I NEED SOMEthing." },
      { question: "Do you prefer shopping online or in shops?", answer: "I prefer shopping online. It's faster, and I can compare prices.", stress: "I preFER SHOPping onLINE. It's FASTer, and I can comPARE PRICes." },
      { question: "What was the last thing you bought?", answer: "The last thing I bought was a pair of running shoes.", stress: "The LAST THING I BOUGHT was a PAIR of RUNning SHOES." },
      { question: "Where do you buy your food?", answer: "I buy most of my food at the market near my house, and some at the supermarket.", stress: "I BUY MOST of my FOOD at the MARket NEAR my HOUSE, and SOME at the SUpermarket." },
      { question: "Have you ever returned something to a shop?", answer: "Yes, once. I bought a shirt, but it was too small, so I changed it for a bigger one.", stress: "YES, ONCE. I BOUGHT a SHIRT, but it was TOO SMALL, so I CHANGED it for a BIGger one." },
      { question: "How often do you get your hair cut?", answer: "I get it cut about once a month, at a small place on my street.", stress: "I get it CUT aBOUT ONCE a MONTH, at a SMALL PLACE on my STREET." },
      { question: "What do you say when something is too expensive?", answer: "I ask if they can give me a better price. Sometimes it works.", stress: "I ASK if they can GIVE me a BETter PRICE. SOMEtimes it WORKS." },
      { question: "What's a shop you really like?", answer: "I like a small bookshop in the city centre. It's quiet and the staff are friendly.", stress: "I LIKE a SMALL BOOKshop in the CIty CENtre. It's QUIet and the STAFF are FRIENDly." },
      { question: "Do you compare prices before you buy?", answer: "Yes, always, especially for expensive things like phones.", stress: "YES, ALways, esPEcially for exPENsive THINGS like PHONES." },
      { question: "What would you like to buy next?", answer: "I'd like to buy a new laptop. Mine is very slow now.", stress: "I'd LIKE to BUY a NEW LAPtop. MINE is VERy SLOW NOW." },
    ],
  },
  {
    topic: "Getting Around",
    slug: "getting-around",
    questions: [
      { question: "How do you usually get around your city?", answer: "I usually get around by motorbike. It's the fastest way here.", stress: "I USually get aROUND by MOtorbike. It's the FASTest WAY HERE." },
      { question: "Is public transport good where you live?", answer: "It's getting better. There are more buses now, but they can be slow.", stress: "It's GETting BETter. There are MORE BUSes now, but they can be SLOW." },
      { question: "How long does it take you to get to work?", answer: "It takes me about thirty minutes, or longer when the traffic is bad.", stress: "It TAKES me aBOUT THIRty MINutes, or LONGer when the TRAFfic is BAD." },
      { question: "Can you drive a car?", answer: "No, I can't, but I'd like to learn next year.", stress: "NO, I CAN'T, but I'd LIKE to LEARN NEXT YEAR." },
      { question: "How would you tell someone the way to your home?", answer: "Go straight down the main road, turn left at the market, and it's the third house on the right.", stress: "GO STRAIGHT DOWN the MAIN ROAD, TURN LEFT at the MARket, and it's the THIRD HOUSE on the RIGHT." },
      { question: "Have you ever got lost?", answer: "Yes, in a new city last year. I asked a shop owner and she showed me the way.", stress: "YES, in a NEW CIty LAST YEAR. I ASKED a SHOP owner and she SHOWED me the WAY." },
      { question: "What's the traffic like in your city?", answer: "It's very busy in the morning and evening. Everyone is in a hurry.", stress: "It's VERy BUSy in the MORNing and EVEning. EVeryone is in a HURry." },
      { question: "Do you prefer taxis or buses?", answer: "I prefer buses because they're cheap, but I take a taxi when it rains.", stress: "I preFER BUSes beCAUSE they're CHEAP, but I TAKE a TAXi when it RAINS." },
      { question: "Do you walk much every day?", answer: "Not much. I walk to the coffee shop and back, and that's about it.", stress: "NOT MUCH. I WALK to the COFfee shop and BACK, and THAT'S aBOUT it." },
      { question: "What's the best way to travel around your country?", answer: "I think the train is the best way. It's slow, but you see a lot.", stress: "I THINK the TRAIN is the BEST WAY. It's SLOW, but you SEE a LOT." },
    ],
  },
  {
    topic: "Health",
    slug: "health",
    questions: [
      { question: "What do you do to stay healthy?", answer: "I try to walk every day, and I don't eat much sugar.", stress: "I TRY to WALK EVery DAY, and I DON'T EAT MUCH SUGar." },
      { question: "How do you feel today?", answer: "I feel fine, thanks, just a bit tired because I slept late.", stress: "I FEEL FINE, THANKS, just a bit TIRED beCAUSE I SLEPT LATE." },
      { question: "When were you last ill?", answer: "I had a bad cold last month. I stayed at home for two days.", stress: "I had a BAD COLD LAST MONTH. I STAYED at HOME for TWO DAYS." },
      { question: "What do you do when you have a headache?", answer: "I drink some water and lie down for a while. If it doesn't stop, I take something.", stress: "I DRINK some WAter and LIE DOWN for a WHILE. If it DOESN'T STOP, I TAKE SOMEthing." },
      { question: "How many hours do you sleep?", answer: "I sleep about seven hours, but I'd like to sleep more.", stress: "I SLEEP aBOUT SEVen HOURS, but I'd LIKE to SLEEP MORE." },
      { question: "Do you do any sport?", answer: "Yes, I play badminton with my friends twice a week.", stress: "YES, I PLAY BADminton with my FRIENDS TWICE a WEEK." },
      { question: "How do you relax when you're stressed?", answer: "I listen to music or go for a walk. It helps me think clearly.", stress: "I LISten to MUsic or GO for a WALK. It HELPS me THINK CLEARly." },
      { question: "When did you last see a doctor?", answer: "I saw a doctor in the spring for a check-up. Everything was fine.", stress: "I SAW a DOCtor in the SPRING for a CHECK-up. EVerything was FINE." },
      { question: "Is there something unhealthy you'd like to stop doing?", answer: "I'd like to stop using my phone in bed. I sleep badly because of it.", stress: "I'd LIKE to STOP USing my PHONE in BED. I SLEEP BADly beCAUSE of it." },
      { question: "What advice would you give a friend with a cold?", answer: "Drink lots of warm water, eat some soup and get plenty of rest.", stress: "DRINK LOTS of WARM WAter, EAT some SOUP and get PLENty of REST." },
    ],
  },
  {
    topic: "Free Time",
    slug: "free-time",
    questions: [
      { question: "What do you do to relax?", answer: "I watch videos, read or go for a coffee with a friend.", stress: "I WATCH VIDeos, READ or GO for a COFfee with a FRIEND." },
      { question: "Do you have a hobby?", answer: "Yes, I like taking photos, especially of old buildings.", stress: "YES, I LIKE TAKing PHOtos, esPEcially of OLD BUILDings." },
      { question: "What kind of music do you like?", answer: "I like pop music and some old Vietnamese songs my parents listen to.", stress: "I LIKE POP MUsic and some OLD VietnaMESE SONGS my PARents LISten to." },
      { question: "What's a good film you've seen recently?", answer: "I saw a funny film about a family on holiday. I laughed a lot.", stress: "I SAW a FUNny FILM about a FAMily on HOLiday. I LAUGHED a LOT." },
      { question: "What did you do last weekend?", answer: "Last weekend I went to the beach with my friends and we had seafood.", stress: "LAST WEEKend I WENT to the BEACH with my FRIENDS and we had SEAfood." },
      { question: "Do you prefer staying in or going out?", answer: "I prefer staying in during the week and going out on weekends.", stress: "I preFER STAYing IN during the WEEK and GOing OUT on WEEKends." },
      { question: "How much time do you spend on your phone?", answer: "Too much! Probably three or four hours a day.", stress: "TOO MUCH! PROBably THREE or FOUR HOURS a DAY." },
      { question: "Is there a new hobby you'd like to try?", answer: "I'd like to try playing the guitar. It looks fun.", stress: "I'd LIKE to TRY PLAYing the guiTAR. It LOOKS FUN." },
      { question: "What do you like reading?", answer: "I like short stories and articles about travel.", stress: "I LIKE SHORT STOries and ARticles about TRAVel." },
      { question: "What are you going to do this weekend?", answer: "I'm going to visit my grandparents and help them in the garden.", stress: "I'm GOing to VISit my GRANDparents and HELP them in the GARden." },
    ],
  },
  {
    topic: "Weather & Outdoors",
    slug: "weather-and-outdoors",
    questions: [
      { question: "What's the weather like today?", answer: "It's hot and sunny today, but it might rain this afternoon.", stress: "It's HOT and SUNny toDAY, but it might RAIN this afterNOON." },
      { question: "What's your favourite season?", answer: "I like autumn best. It's cool and the sky is clear.", stress: "I LIKE AUtumn BEST. It's COOL and the SKY is CLEAR." },
      { question: "What do you do on a rainy day?", answer: "I stay at home, drink tea and watch a film.", stress: "I STAY at HOME, DRINK TEA and WATCH a FILM." },
      { question: "Do you like hot or cold weather?", answer: "I prefer cool weather. When it's too hot, I feel tired.", stress: "I preFER COOL WEATHer. When it's TOO HOT, I FEEL TIRED." },
      { question: "What's the weather like in your hometown?", answer: "It's warm most of the year, with a rainy season in autumn.", stress: "It's WARM MOST of the YEAR, with a RAIny SEAson in AUtumn." },
      { question: "Do you spend much time outside?", answer: "Not as much as I'd like. I'm inside at work all day.", stress: "NOT as MUCH as I'd LIKE. I'm inSIDE at WORK ALL DAY." },
      { question: "Where do you like going for a walk?", answer: "I like walking by the river in the evening, when it's cooler.", stress: "I LIKE WALKing by the RIVer in the EVEning, when it's COOLer." },
      { question: "Have you ever seen snow?", answer: "No, never. I'd love to see it one day.", stress: "NO, NEVer. I'd LOVE to SEE it ONE DAY." },
      { question: "What do you wear when it's very hot?", answer: "I wear light clothes, a hat and sunglasses.", stress: "I WEAR LIGHT CLOTHES, a HAT and SUNglasses." },
      { question: "What do you like doing at the beach?", answer: "I like swimming in the morning and eating seafood in the evening.", stress: "I LIKE SWIMming in the MORNing and EATing SEAfood in the EVEning." },
    ],
  },
  {
    topic: "Work",
    slug: "work",
    questions: [
      { question: "What's your job?", answer: "I'm a sales assistant in a phone shop.", stress: "I'm a SALES asSIStant in a PHONE shop." },
      { question: "What do you like about your job?", answer: "I like talking to customers, and my colleagues are very nice.", stress: "I LIKE TALKing to CUStomers, and my COLleagues are VERy NICE." },
      { question: "What don't you like about your job?", answer: "Sometimes I have to work late, and that's tiring.", stress: "SOMEtimes I HAVE to WORK LATE, and THAT'S TIRing." },
      { question: "What time do you start and finish work?", answer: "I start at eight and finish at five, with an hour for lunch.", stress: "I START at EIGHT and FINish at FIVE, with an HOUR for LUNCH." },
      { question: "What did you do at work yesterday?", answer: "Yesterday I had two meetings and answered a lot of emails.", stress: "YESterday I had TWO MEETings and ANswered a LOT of EMails." },
      { question: "Do you work from home sometimes?", answer: "Yes, on Fridays. I like it because I don't have to travel.", stress: "YES, on FRIdays. I LIKE it beCAUSE I DON'T HAVE to TRAVel." },
      { question: "What job did you want when you were a child?", answer: "I wanted to be a pilot. I loved planes.", stress: "I WANTed to be a PIlot. I LOVED PLANES." },
      { question: "Do you use English at work?", answer: "A little. I write emails in English and sometimes talk to foreign customers.", stress: "A LITtle. I WRITE EMails in ENGlish and SOMEtimes TALK to FOReign CUStomers." },
      { question: "What would be your dream job?", answer: "My dream job would be a travel writer. I could see the world and get paid for it.", stress: "My DREAM JOB would be a TRAVel WRITer. I could SEE the WORLD and get PAID for it." },
      { question: "How do you introduce yourself at a meeting?", answer: "Hi, I'm Minh. I work in the marketing team, and I look after our social media.", stress: "HI, I'm MINH. I WORK in the MARketing TEAM, and I look AFter our SOcial MEdia." },
    ],
  },
  {
    topic: "Travel",
    slug: "travel",
    questions: [
      { question: "Where did you go on your last holiday?", answer: "I went to Hoi An with my family. We walked around the old town every evening.", stress: "I WENT to Hoi AN with my FAMily. We WALKED aROUND the OLD TOWN EVery EVEning." },
      { question: "Do you prefer the beach or the mountains?", answer: "I prefer the mountains. It's cooler and quieter.", stress: "I preFER the MOUNtains. It's COOLer and QUIeter." },
      { question: "Where would you like to travel next?", answer: "I'd like to go to Korea. I want to see Seoul and try the food.", stress: "I'd LIKE to GO to KoREa. I WANT to SEE SEOUL and TRY the FOOD." },
      { question: "What do you always pack?", answer: "I always pack my phone charger, a jacket and some medicine.", stress: "I ALways PACK my PHONE CHARGer, a JACKet and some MEDicine." },
      { question: "Have you ever been abroad?", answer: "Yes, once. I went to Thailand two years ago.", stress: "YES, ONCE. I WENT to THAIland TWO YEARS aGO." },
      { question: "Do you like travelling alone or with others?", answer: "I like travelling with friends. It's more fun to share things.", stress: "I LIKE TRAVelling with FRIENDS. It's MORE FUN to SHARE THINGS." },
      { question: "What's the best place you've ever visited?", answer: "The best place was Ha Long Bay. The view from the boat was amazing.", stress: "The BEST PLACE was Ha LONG BAY. The VIEW from the BOAT was aMAZing." },
      { question: "How do you plan a trip?", answer: "I look for cheap flights first, then I find a hotel near the centre.", stress: "I LOOK for CHEAP FLIGHTS FIRST, then I FIND a hoTEL NEAR the CENtre." },
      { question: "What do you do if you get lost in a new city?", answer: "I look at the map on my phone, or I ask someone at a shop.", stress: "I LOOK at the MAP on my PHONE, or I ASK SOMEone at a SHOP." },
      { question: "What would you tell a visitor to see in your country?", answer: "Go to the north for the mountains and to the centre for the old towns and beaches.", stress: "GO to the NORTH for the MOUNtains and to the CENtre for the OLD TOWNS and BEACHes." },
    ],
  },
  {
    topic: "Everyday Words",
    slug: "everyday",
    questions: [
      { question: "How's your day going?", answer: "Pretty good, thanks. It's been busy, but I'm nearly done.", stress: "PREtty GOOD, THANKS. It's been BUSy, but I'm NEARly DONE." },
      { question: "What are you doing later today?", answer: "Later I'm going to meet a friend for dinner.", stress: "LATer I'm GOing to MEET a FRIEND for DINner." },
      { question: "What's the best thing that happened to you this week?", answer: "I finished a big project at work, and my boss was happy with it.", stress: "I FINished a BIG PROject at WORK, and my BOSS was HAPpy with it." },
      { question: "What's something that made you laugh recently?", answer: "My little nephew tried to speak English and said everything was delicious.", stress: "My LITtle NEPHew TRIED to SPEAK ENGlish and SAID EVerything was deLIcious." },
      { question: "What's on your mind today?", answer: "I'm thinking about my weekend. I want to go somewhere new.", stress: "I'm THINKing about my WEEKend. I WANT to go SOMEwhere NEW." },
      { question: "Can you describe the room you're in now?", answer: "I'm in my bedroom. There's a bed, a desk and a window with a small plant.", stress: "I'm in my BEDroom. There's a BED, a DESK and a WINdow with a SMALL PLANT." },
      { question: "What did you do this morning?", answer: "This morning I had breakfast, went to work and answered some messages.", stress: "This MORNing I had BREAKfast, WENT to WORK and ANswered some MESsages." },
      { question: "What's something you can't live without?", answer: "I can't live without coffee. I need it every morning.", stress: "I CAN'T LIVE withOUT COFfee. I NEED it EVery MORNing." },
      { question: "How do you say thank you when someone helps you?", answer: "Thank you so much, that's really kind of you.", stress: "THANK you so MUCH, THAT'S REALly KIND of you." },
      { question: "What's a small thing that makes you happy?", answer: "A good cup of coffee on a quiet morning makes me happy.", stress: "A GOOD CUP of COFfee on a QUIet MORNing MAKES me HAPpy." },
    ],
  },
];

export const QUICK_SESSION_SIZE = 8;

// One shown with each model answer: the sounds and rhythm Vietnamese speakers most often need to work on.
export const SPEAKING_TIPS = [
  "Say the last sound of each word: the s in \"friends\", the t in \"want\". Vietnamese words often drop it, English words need it.",
  "Join a final consonant to the next vowel: \"good at\" sounds like \"goo-dat\", \"work in\" like \"wor-kin\".",
  "Small words are quick and weak: \"to\" sounds like \"tuh\", \"and\" like \"n\", \"of\" like \"uh\".",
  "Let your voice go down at the end of a statement. Going up sounds like a question.",
  "English has a beat: make the stressed syllables long and loud, and say the rest quickly.",
  "Say a group of words in one breath and pause at the comma, not after every word.",
  "Past -ed has three sounds: \"worked\" ends in t, \"played\" in d, \"wanted\" in id.",
  "For \"th\", put your tongue between your teeth: \"think\", \"the\". It isn't t or d.",
];

export function getQuickTopic(slug: string): QuickTopic | undefined {
  return QUICK_TOPICS.find((t) => t.slug === slug);
}

export function getQuickTopicFor(topic: string | undefined): QuickTopic {
  return QUICK_TOPICS.find((t) => t.topic === topic) ?? QUICK_TOPICS[0];
}

// What is narrated, question then answer, one line each: line 2i is question i, 2i+1 its answer.
export function getQuickNarrationId(topic: QuickTopic): string {
  return `quick-${topic.slug}`;
}

export function getQuickNarration(topic: QuickTopic): string[] {
  return topic.questions.flatMap((q) => [q.question, q.answer]);
}
