/**
 * "You look delicious!" — English Grammar Question Bank (CEFR A2–B1)
 *
 * Adding a new category key to QUESTION_BANK automatically makes it
 * appear on index.html without modifying index.html or game.js.
 */

const QUESTION_BANK = {
    "Present Perfect vs Past Simple vs Present Simple": [
        {
            question: "Our camel ___ across the desert every summer.",
            options: ["walk", "walks", "walked", "has walked"],
            correctIndex: 1,
            explanation: "We use the present simple for habits and regular routines."
        },
        {
            question: "I ___ my hat in the sand yesterday afternoon.",
            options: ["lose", "have lost", "lost", "am losing"],
            correctIndex: 2,
            explanation: "We use the past simple for a finished action at a specific time in the past ('yesterday afternoon')."
        },
        {
            question: "___ you ever ridden a camel before?",
            options: ["Did", "Do", "Have", "Are"],
            correctIndex: 2,
            explanation: "We use the present perfect with 'ever' to ask about life experiences."
        },
        {
            question: "She ___ three giant carrots so far today.",
            options: ["ate", "eats", "has eaten", "was eating"],
            correctIndex: 2,
            explanation: "We use the present perfect for actions in an unfinished time period ('so far today')."
        },
        {
            question: "The explorers ___ at the oasis two hours ago.",
            options: ["have arrived", "arrive", "arrived", "has arrived"],
            correctIndex: 2,
            explanation: "'Two hours ago' refers to a specific finished time in the past, so we use the past simple."
        },
        {
            question: "My brother usually ___ a compass when he travels.",
            options: ["carries", "carried", "has carried", "carry"],
            correctIndex: 0,
            explanation: "Frequency adverbs like 'usually' indicate a routine, requiring the present simple."
        },
        {
            question: "We ___ that giant rabbit since Monday.",
            options: ["didn't see", "haven't seen", "don't see", "hasn't seen"],
            correctIndex: 1,
            explanation: "We use the present perfect with 'since' to describe a state continuing up to the present."
        },
        {
            question: "Where ___ you buy those shiny sunglasses?",
            options: ["have", "do", "did", "has"],
            correctIndex: 2,
            explanation: "We use the past simple to ask about a specific completed action in the past."
        },
        {
            question: "Water ___ at 100 degrees Celsius, even in the desert.",
            options: ["boils", "boiled", "has boiled", "is boil"],
            correctIndex: 0,
            explanation: "Scientific facts and general truths use the present simple."
        },
        {
            question: "He ___ already packed his backpack for the race.",
            options: ["have", "did", "has", "does"],
            correctIndex: 2,
            explanation: "We use the present perfect ('has already packed') for a completed action with a present result."
        },
        {
            question: "They ___ play football on Fridays; they prefer camel racing.",
            options: ["didn't", "don't", "haven't", "doesn't"],
            correctIndex: 1,
            explanation: "We use the present simple negative ('don't') for general habits and preferences."
        },
        {
            question: "Last week, our English teacher ___ us a funny story about a rabbit.",
            options: ["tells", "has told", "told", "tell"],
            correctIndex: 2,
            explanation: "'Last week' is a finished past time expression, so we use the past simple."
        },
        {
            question: "___ your camel like apples or carrots?",
            options: ["Do", "Does", "Did", "Has"],
            correctIndex: 1,
            explanation: "In the present simple, third-person singular subjects ('your camel') use 'Does'."
        },
        {
            question: "I ___ finished my homework yet, so I can't join the race.",
            options: ["didn't", "don't", "haven't", "hasn't"],
            correctIndex: 2,
            explanation: "'Yet' in negative sentences is used with the present perfect."
        },
        {
            question: "When ___ the desert adventure start yesterday?",
            options: ["does", "has", "did", "is"],
            correctIndex: 2,
            explanation: "'Yesterday' requires the past simple auxiliary 'did'."
        },
        {
            question: "Sarah ___ in Madrid for five years and she still loves it.",
            options: ["lived", "lives", "has lived", "live"],
            correctIndex: 2,
            explanation: "We use the present perfect with 'for' for situations that started in the past and continue now."
        },
        {
            question: "The rabbit never ___ when it is hungry.",
            options: ["sleep", "sleeps", "slept", "has slept"],
            correctIndex: 1,
            explanation: "'Never' describes a general habit here, so we use the present simple ('sleeps')."
        },
        {
            question: "We ___ a strange map in the old library in 2024.",
            options: ["find", "have found", "found", "finds"],
            correctIndex: 2,
            explanation: "Specific years in the past ('in 2024') require the past simple."
        },
        {
            question: "___ Sam ever visited the Sahara?",
            options: ["Has", "Have", "Did", "Does"],
            correctIndex: 0,
            explanation: "Third-person singular ('Sam') in the present perfect uses 'Has'."
        },
        {
            question: "Look! Someone ___ just left a giant footprint in the sand.",
            options: ["have", "has", "did", "is"],
            correctIndex: 1,
            explanation: "'Just' signals a very recent past action with a present result, using the present perfect."
        },
        {
            question: "My friends ___ at the finish line ten minutes ago.",
            options: ["arrive", "have arrived", "arrived", "arrives"],
            correctIndex: 2,
            explanation: "'Ten minutes ago' requires the past simple."
        },
        {
            question: "I ___ sushi only once in my life.",
            options: ["try", "have tried", "am trying", "tries"],
            correctIndex: 1,
            explanation: "Life experiences without a specific past date use the present perfect."
        },
        {
            question: "What time ___ the school bus leave every morning?",
            options: ["do", "does", "did", "has"],
            correctIndex: 1,
            explanation: "Scheduled daily routines use the present simple."
        },
        {
            question: "We ___ any water left because the camel drank it all.",
            options: ["haven't", "didn't have", "don't have", "hasn't"],
            correctIndex: 2,
            explanation: "'Don't have' is the correct present simple negative form for possession."
        },
        {
            question: "She ___ her bike to school yesterday because it was sunny.",
            options: ["rides", "has ridden", "rode", "ride"],
            correctIndex: 2,
            explanation: "'Yesterday' signals a completed past action: 'rode'."
        },
        {
            question: "How long ___ you known your best friend?",
            options: ["did", "do", "have", "are"],
            correctIndex: 2,
            explanation: "'How long' for a state continuing to the present uses the present perfect."
        },
        {
            question: "They ___ their tent before the wind blew it away last night.",
            options: ["build", "built", "have built", "builds"],
            correctIndex: 1,
            explanation: "'Last night' refers to a finished time in the past, requiring the past simple."
        },
        {
            question: "I ___ not understand this grammar rule. Can you repeat it?",
            options: ["am", "do", "did", "have"],
            correctIndex: 1,
            explanation: "Stative verbs like 'understand' in the present take the present simple auxiliary 'do'."
        },
        {
            question: "He ___ already been to London three times.",
            options: ["have", "has", "did", "was"],
            correctIndex: 1,
            explanation: "Life experiences up to the present use the present perfect ('has been')."
        },
        {
            question: "The sun ___ in the east and sets in the west.",
            options: ["rise", "rises", "rose", "has risen"],
            correctIndex: 1,
            explanation: "Natural laws and permanent facts use the present simple."
        }
    ],

    "Past Perfect vs Past Simple": [
        {
            question: "When we arrived, the rabbit ___ already eaten the sandwich.",
            options: ["has", "had", "was", "did"],
            correctIndex: 1,
            explanation: "We use the past perfect ('had eaten') for an action completed before another past action."
        },
        {
            question: "She ___ her map before she left the tent.",
            options: ["checked", "had checked", "has checked", "checks"],
            correctIndex: 1,
            explanation: "Checking the map happened earlier than leaving the tent, so we use the past perfect."
        },
        {
            question: "After the explorers ___ the water, they felt much better.",
            options: ["drank", "have drunk", "had drunk", "drink"],
            correctIndex: 2,
            explanation: "The drinking happened before feeling better, so the past perfect makes the order clear."
        },
        {
            question: "The race ___ already started when Tim reached the desert.",
            options: ["had", "has", "was", "did"],
            correctIndex: 0,
            explanation: "We use 'had' + past participle for an action finished before another past event."
        },
        {
            question: "By the time I woke up, my camel ___ away.",
            options: ["ran", "has run", "had run", "runs"],
            correctIndex: 2,
            explanation: "'By the time' + past simple is commonly paired with the past perfect."
        },
        {
            question: "He was tired because he ___ all night.",
            options: ["walks", "had walked", "has walked", "walk"],
            correctIndex: 1,
            explanation: "The walking happened before he felt tired, explaining his past state."
        },
        {
            question: "I didn't recognize the rabbit because it ___ a hat.",
            options: ["puts on", "has put on", "had put on", "putted on"],
            correctIndex: 2,
            explanation: "Putting on the hat happened prior to the moment of not recognizing it."
        },
        {
            question: "___ you ever seen a giant rabbit before that day?",
            options: ["Have", "Had", "Did", "Were"],
            correctIndex: 1,
            explanation: "Experiences before a specific point in the past ('before that day') use the past perfect."
        },
        {
            question: "When I got to school, I realized I ___ my English book at home.",
            options: ["left", "have left", "had left", "leave"],
            correctIndex: 2,
            explanation: "Leaving the book happened before arriving at school and realizing it."
        },
        {
            question: "They ___ the tent and then cooked dinner.",
            options: ["had put up", "put up", "have put up", "puts up"],
            correctIndex: 1,
            explanation: "When events are listed in chronological order with 'and then', we use the past simple."
        },
        {
            question: "The oasis was empty; everyone ___ home.",
            options: ["has gone", "had gone", "goes", "was go"],
            correctIndex: 1,
            explanation: "Everyone left before the oasis was observed to be empty."
        },
        {
            question: "She ___ hungry because she had eaten a huge breakfast.",
            options: ["wasn't", "hadn't", "didn't", "isn't"],
            correctIndex: 0,
            explanation: "The state in the past ('wasn't hungry') uses the past simple."
        },
        {
            question: "Before I ___ to Spain, I had never tried paella.",
            options: ["had moved", "moved", "have moved", "move"],
            correctIndex: 1,
            explanation: "The later event after 'before' takes the past simple ('moved')."
        },
        {
            question: "We ___ for two hours when we finally spotted the finish line.",
            options: ["walked", "had walked", "have walked", "walk"],
            correctIndex: 1,
            explanation: "The duration completed before spotting the finish line uses the past perfect."
        },
        {
            question: "The camel refused to move because it ___ too many carrots.",
            options: ["eats", "has eaten", "had eaten", "eat"],
            correctIndex: 2,
            explanation: "Eating too many carrots happened before the camel refused to move."
        },
        {
            question: "After he ___ his homework, he played video games.",
            options: ["had finished", "finishes", "has finished", "finish"],
            correctIndex: 0,
            explanation: "'After' introduces the earlier completed action, using the past perfect."
        },
        {
            question: "I ___ the movie before, so I knew the ending.",
            options: ["saw", "had seen", "have seen", "see"],
            correctIndex: 1,
            explanation: "Seeing the movie happened before knowing the ending in the past."
        },
        {
            question: "When the teacher entered, the students ___ already sat down.",
            options: ["have", "had", "did", "were"],
            correctIndex: 1,
            explanation: "'Had already sat' shows the action was complete before the teacher entered."
        },
        {
            question: "He couldn't buy the compass because he ___ his wallet.",
            options: ["forgets", "has forgotten", "had forgotten", "forget"],
            correctIndex: 2,
            explanation: "Forgetting the wallet happened before trying to buy the compass."
        },
        {
            question: "By 5 PM yesterday, the storm ___ completely stopped.",
            options: ["has", "had", "was", "did"],
            correctIndex: 1,
            explanation: "'By' + a past time expression requires the past perfect."
        },
        {
            question: "They laughed when they heard what the rabbit ___.",
            options: ["does", "has done", "had done", "do"],
            correctIndex: 2,
            explanation: "The rabbit's action happened before they heard about it and laughed."
        },
        {
            question: "I ___ never flown in a plane until last summer.",
            options: ["have", "had", "did", "was"],
            correctIndex: 1,
            explanation: "An experience (or lack of it) up to a past point ('until last summer') uses the past perfect."
        },
        {
            question: "She was very happy because she ___ the race.",
            options: ["wins", "has won", "had won", "win"],
            correctIndex: 2,
            explanation: "Winning the race happened before she felt happy about it."
        },
        {
            question: "Once the wind ___ down, we continued our journey.",
            options: ["had died", "dies", "has died", "die"],
            correctIndex: 0,
            explanation: "The wind died down first, so we use the past perfect."
        },
        {
            question: "When we arrived at the station, the train ___ already left.",
            options: ["has", "did", "had", "was"],
            correctIndex: 2,
            explanation: "The train left before our arrival in the past."
        },
        {
            question: "He told me he ___ a ghost in the desert.",
            options: ["sees", "has seen", "had seen", "see"],
            correctIndex: 2,
            explanation: "In reported speech, past simple often shifts back to the past perfect."
        },
        {
            question: "We ___ all the snacks before the rabbit caught up to us.",
            options: ["eat", "had eaten", "have eaten", "eats"],
            correctIndex: 1,
            explanation: "Eating the snacks happened before the rabbit caught up."
        },
        {
            question: "Before she ___ the camel, she checked the saddle.",
            options: ["mounted", "had mounted", "has mounted", "mounts"],
            correctIndex: 0,
            explanation: "Mounting the camel is the second action, so it uses the past simple."
        },
        {
            question: "The explorers found a treasure box that someone ___ centuries earlier.",
            options: ["buries", "has buried", "had buried", "bury"],
            correctIndex: 2,
            explanation: "Burying the box happened centuries before they found it."
        },
        {
            question: "I ___ just closed my eyes when my alarm rang.",
            options: ["have", "had", "did", "was"],
            correctIndex: 1,
            explanation: "Closing the eyes happened just before the alarm rang in the past."
        }
    ]
};