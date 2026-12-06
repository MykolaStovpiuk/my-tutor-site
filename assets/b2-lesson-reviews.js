/* ==================================================================
   ПОВТОРЕННЯ УРОКІВ — SPEAKOUT B2 (3rd edition), уроки 1A–6D
   Додаються до загального списку LESSON_REVIEWS (assets/lesson-reviews.js).
   Уроки B2 1B і 3D лежать у assets/lesson-reviews.js.
   Назва уроку в кабінеті: «B2 Lesson 2A» → знайдеться B2 2A.
================================================================== */
LESSON_REVIEWS.push(
  {
    level: "B2", lesson: "1A", title: "B2 · 1A My ID",
    rules: [
      { title: "Present perfect simple — результат, кількість", text: "**have/has + V3**. Фокус на **результаті** або на тому, **скільки** разів/штук. Також зі станами (know, love, be).", examples: [
        "*We've had some really interesting replies.* (результат)",
        "*I've lived in lots of different places.* (скільки місць?)",
        "*I've known her since school.* (know — дієслово стану)" ] },
      { title: "Present perfect continuous — сама дія, тривалість", text: "**have/has been + V-ing**. Фокус на **процесі**, часто незавершеному; відповідає на **How long?** (for / since).", examples: [
        "*We've been interviewing people on the street.*",
        "*I've been living in the UK for over five years.*",
        "*You're out of breath! Have you been running?* (видимий результат дії)" ] },
      { title: "Порівняй", text: "Завершена дія → simple; незавершений процес → continuous.", examples: [
        "*I've learnt that hard work pays off.* (висновок, готово)",
        "*I've been learning Dutch, but it's really hard.* (ще вчу)",
        "❌ *I've been knowing him for years.* → ✅ *I've known him for years.*" ] },
      { title: "Суфікси прикметників", text: "Від іменників і дієслів: **-ed** (relaxed), **-ic** (optimistic), **-ous** (generous), **-able** (reliable), **-ful** (helpful), **-al** (practical).", examples: [
        "*rely → reliable*, *think → thoughtful*, *talent → talented*, *art → artistic*" ] }
    ],
    sections: [
      { title: "Граматика: simple чи continuous?", intro: "Обери правильну форму.", items: [
        { type:"choice", q:"I ___ three books this month.", options:["'ve read","'ve been reading"], answer:0, explain:"Скільки? → **simple**." },
        { type:"choice", q:"Sorry I'm late. ___ long?", options:["Have you waited","Have you been waiting"], answer:1, explain:"Тривала дія, How long → **continuous**." },
        { type:"choice", q:"We ___ each other since university.", options:["'ve known","'ve been knowing"], answer:0, explain:"**know** — дієслово стану." },
        { type:"choice", q:"Your hands are covered in paint! What ___?", options:["have you done","have you been doing"], answer:1, explain:"Видимий результат процесу → **continuous**." },
        { type:"choice", q:"She ___ for the same company for ten years and she still loves it.", options:["'s worked","'s been working"], answer:1, explain:"How long + досі триває → краще **continuous** (simple теж можливий з work/live)." },
        { type:"choice", q:"Oh no, I ___ my phone at home!", options:["'ve left","'ve been leaving"], answer:0, explain:"Завершена дія з результатом → **simple**." },
        { type:"choice", q:"How many countries ___ to?", options:["have you been","have you been going"], answer:0, explain:"How many? → **simple**." },
        { type:"choice", q:"I ___ Japanese for two years, but I still can't read much.", options:["'ve learnt","'ve been learning"], answer:1, explain:"Незавершений процес → **continuous**." }
      ]},
      { title: "Граматика: постав дієслово", intro: "Present perfect simple або continuous. Скорочення ('ve, 's) можна.", items: [
        { type:"gap", q:"I ___ (design) websites for over seven years.", hint:"design", answer:["have been designing","'ve been designing","ve been designing"], explain:"How long → **have been designing**." },
        { type:"gap", q:"She ___ (win) two awards for her work.", hint:"win", answer:["has won","'s won","s won"], explain:"Скільки? → **has won**." },
        { type:"gap", q:"How long ___ you ___ (live) here?", hint:"2 слова: have … ?", answer:["have been living","have lived"], explain:"**have you been living / have you lived** — обидва можливі." },
        { type:"gap", q:"I ___ (always / be) quite stubborn.", hint:"always be", answer:["have always been","'ve always been","ve always been"], explain:"Стан → **have always been**." },
        { type:"gap", q:"He looks exhausted — he ___ (work) all night.", hint:"work", answer:["has been working","'s been working","s been working"], explain:"Видимий результат → **has been working**." },
        { type:"gap", q:"I ___ (never / try) rock climbing.", hint:"never try", answer:["have never tried","'ve never tried","ve never tried"], explain:"Досвід → **have never tried**." }
      ]},
      { title: "Лексика: який він/вона?", intro: "Обери прикметник.", items: [
        { type:"choice", q:"Lena talks to everyone and makes friends easily. She's ___.", options:["outgoing","stubborn","curious"], answer:0, explain:"**outgoing**." },
        { type:"choice", q:"Tom never does what his teachers say. He's ___.", options:["rebellious","reliable","thoughtful"], answer:0, explain:"**rebellious**." },
        { type:"choice", q:"Once Dad decides something, nothing will change his mind. He's ___.", options:["stubborn","cheerful","ambitious"], answer:0, explain:"**stubborn**." },
        { type:"choice", q:"My cousin disagrees with everything I say. He's so ___.", options:["argumentative","adventurous","generous"], answer:0, explain:"**argumentative**." },
        { type:"choice", q:"Kate wants to try bungee jumping and dive with sharks. She's ___.", options:["adventurous","pessimistic","emotional"], answer:0, explain:"**adventurous**." },
        { type:"choice", q:"Mia wants to run her own company before she's 30. She's ___.", options:["ambitious","relaxed","likeable"], answer:0, explain:"**ambitious**." },
        { type:"choice", q:"My grandad asks questions about everything. He's very ___.", options:["curious","practical","grumpy"], answer:0, explain:"**curious**." }
      ]},
      { title: "Лексика: суфікси", intro: "Утвори прикметник від слова в дужках.", items: [
        { type:"gap", q:"Our old car is very ___. It has never broken down.", hint:"rely", answer:["reliable"], explain:"**reliable**." },
        { type:"gap", q:"Don't be so ___! I'm sure we'll find a solution.", hint:"pessimist", answer:["pessimistic"], explain:"**pessimistic**." },
        { type:"gap", q:"It was very ___ of you to bring me flowers.", hint:"thought", answer:["thoughtful"], explain:"**thoughtful**." },
        { type:"gap", q:"She's a very ___ singer.", hint:"talent", answer:["talented"], explain:"**talented**." },
        { type:"gap", q:"He gave half his salary to charity — he's incredibly ___.", hint:"generosity", answer:["generous"], explain:"**generous**." },
        { type:"gap", q:"After a week by the sea I felt calm and ___.", hint:"relax", answer:["relaxed"], explain:"**relaxed**." },
        { type:"gap", q:"We need an ___ teacher for this group.", hint:"experience", answer:["experienced"], explain:"**experienced**." },
        { type:"gap", q:"Is that a ___ plan? We only have two days.", hint:"real", answer:["realistic"], explain:"**realistic**." }
      ]},
      { title: "Письмо: фрази для блогу", intro: "Обери початок, що підходить.", items: [
        { type:"choice", q:"___ getting together with a big group of friends.", options:["I love nothing more than","I would say that","In my work, I'm very"], answer:0, explain:"**I love nothing more than** + -ing." },
        { type:"choice", q:"___ working late at night to get the job done.", options:["You will often find me","I would like to think","Recently I've taken up"], answer:0, explain:"**You will often find me** + -ing." },
        { type:"choice", q:"___ that I'm cheerful and friendly.", options:["I would like to think","I love nothing more","You will often find me"], answer:0, explain:"**I would like to think that …**" },
        { type:"choice", q:"Recently I've ___ skateboarding and I'm really enjoying it.", options:["taken up","taken on","taken off"], answer:0, explain:"**take up** — почати нове хобі." }
      ]}
    ],
    speaking: {
      intro: "Відповідай уголос 1–2 хвилини. Використовуй present perfect simple і continuous та прикметники характеру.",
      questions: [
        "How would you usually describe yourself to someone you've never met?",
        "What has shaped your personality the most: family, language, where you live or your experiences?",
        "Do you feel your personality changes when you speak a different language?",
        "What have you been doing recently that you're proud of?",
        "How long have you been learning English, and what has helped you most?",
        "Which family member are you most similar to? In what ways?",
        "Are you more ambitious or more relaxed about work and studies?",
        "What new hobby have you taken up recently — or would like to?"
      ],
      phrases: ["I would say that I'm …", "I would like to think that …", "In my personal life, …", "In my work, I'm very …", "I love nothing more than …", "You will often find me …", "Recently I've taken up …", "I've been … for … years", "I get that from my mum/dad."]
    }
  },
  {
    level: "B2", lesson: "1C", title: "B2 · 1C I'd much rather …",
    rules: [
      { title: "Вподобання та антипатії", text: "Після **I'm into / passionate about / keen on / a big fan of** — іменник або **-ing**.", examples: [
        "*I'm really into trying local food.*",
        "*I'm not keen on museums.*",
        "*What I love about Lagos is the street life.* / *The thing I like about … is …*" ] },
      { title: "Вибір між варіантами: I'd prefer / I'd rather", text: "**I'd prefer + to do**, але **I'd rather + do** (без to). Порівняння: **I'd rather do A than do B**, **I'd prefer to do A rather than do B**.", examples: [
        "*I'd prefer to go to a park.*",
        "*I'd rather go to the beach than go shopping.*",
        "❌ *I'd rather to go* → ✅ *I'd rather go*" ] },
      { title: "Компроміс", text: "**I'd be happy to …, but …** — погоджуємося частково.", examples: [
        "*I'd be happy to go to the museum, but maybe not for more than a couple of hours.*" ] },
      { title: "Прикметник + прийменник", text: "Запам'ятовуй разом: **fond of, terrified of, fed up of/with, nervous about, passionate about, keen on, thrilled by/with, into**.", examples: [
        "*I'm terrified of heights.* — *She's thrilled by the news.*" ] }
    ],
    sections: [
      { title: "Граматика: rather чи prefer?", intro: "Обери правильний варіант.", items: [
        { type:"choice", q:"I'd ___ stay at home tonight.", options:["rather","prefer"], answer:0, explain:"**I'd rather + інфінітив без to**." },
        { type:"choice", q:"I'd prefer ___ a taxi.", options:["to take","take"], answer:0, explain:"**I'd prefer to do**." },
        { type:"choice", q:"I'd much rather walk ___ take the bus.", options:["than","to","from"], answer:0, explain:"**rather A than B**." },
        { type:"choice", q:"I'd rather ___ to the market.", options:["go","to go","going"], answer:0, explain:"**rather go**." },
        { type:"choice", q:"___ I love about this city is the food.", options:["What","That","Which"], answer:0, explain:"**What I love about … is …**" },
        { type:"choice", q:"I'd be happy ___ there, but not all day.", options:["to go","going","go"], answer:0, explain:"**I'd be happy to do**." },
        { type:"choice", q:"I'm not a big ___ of shopping.", options:["fan","lover","keen"], answer:0, explain:"**a big fan of**." }
      ]},
      { title: "Лексика: прийменник після прикметника", intro: "Впиши прийменник.", items: [
        { type:"gap", q:"I'm terrified ___ the traffic in big cities.", hint:"1 слово", answer:["of"], explain:"**terrified of**." },
        { type:"gap", q:"She's really passionate ___ photography.", hint:"1 слово", answer:["about"], explain:"**passionate about**." },
        { type:"gap", q:"I'm not very keen ___ spicy food.", hint:"1 слово", answer:["on"], explain:"**keen on**." },
        { type:"gap", q:"We were thrilled ___ the view from the top.", hint:"1 слово", answer:["by","with"], explain:"**thrilled by / with**." },
        { type:"gap", q:"I'm fed up ___ queuing everywhere!", hint:"1 слово", answer:["of","with"], explain:"**fed up of / with**." },
        { type:"gap", q:"My grandad is very fond ___ old films.", hint:"1 слово", answer:["of"], explain:"**fond of**." },
        { type:"gap", q:"I always get nervous ___ flying.", hint:"1 слово", answer:["about"], explain:"**nervous about**." },
        { type:"gap", q:"My brother is really ___ surfing at the moment.", hint:"1 слово", answer:["into"], explain:"**be into**." }
      ]},
      { title: "Як висловити вподобання", intro: "Обери фразу, що підходить за змістом.", items: [
        { type:"choice", q:"A: Shall we go shopping? B: Hmm, ___ go to the park and wander about.", options:["I'd rather","I'm fed up of","I'm keen on"], answer:0, explain:"Інший варіант → **I'd rather**." },
        { type:"choice", q:"A: Do you want to see the museum? B: ___ go, but just for an hour.", options:["I'd be happy to","I'm terrified to","I'd rather not to"], answer:0, explain:"Компроміс → **I'd be happy to …, but …**" },
        { type:"choice", q:"___ really like doing on holiday is surfing.", options:["What I","The thing","I'd rather"], answer:0, explain:"**What I really like doing is …**" },
        { type:"choice", q:"A: Boat ride? B: No, thanks. I ___ water — I can't swim!", options:["'m terrified of","'m passionate about","'d prefer"], answer:0, explain:"**terrified of**." },
        { type:"choice", q:"The ___ I love about Lviv is its cafés.", options:["thing","what","fan"], answer:0, explain:"**The thing I love about … is …**" }
      ]},
      { title: "Виправ помилку", intro: "Обери правильне речення.", items: [
        { type:"choice", q:"Which is correct?", options:["I'd rather to stay here.","I'd rather stay here.","I'd rather staying here."], answer:1, explain:"**rather + do**." },
        { type:"choice", q:"Which is correct?", options:["I'd prefer going home now.","I'd prefer to go home now.","I'd prefer go home now."], answer:1, explain:"**I'd prefer to do** (для конкретної ситуації)." },
        { type:"choice", q:"Which is correct?", options:["I'm keen of jazz.","I'm keen on jazz.","I'm keen about jazz."], answer:1, explain:"**keen on**." },
        { type:"choice", q:"Which is correct?", options:["I'm really into to cook.","I'm really into cooking.","I'm really into cook."], answer:1, explain:"**into + -ing**." }
      ]}
    ],
    speaking: {
      intro: "Уяви, що ти з другом маєш вільний день у новому місті. Обговоріть варіанти й дійдіть згоди. Відповідай уголос.",
      questions: [
        "What are you really into at the moment?",
        "What kinds of activities are you not very keen on when you travel?",
        "Would you rather visit museums or wander around the streets? Why?",
        "What do you love about your city? What are you fed up of?",
        "Is there anything you're terrified of? How do you deal with it?",
        "Plan a perfect day in your town for a visitor. What would you recommend?",
        "Would you prefer to travel alone or with a group?",
        "When was the last time you were thrilled by something?"
      ],
      phrases: ["I'm really into … / I'm passionate about …", "I'm (not) keen on …", "I'm not a big fan of …", "What I love about … is …", "The thing I like about … is …", "I'd prefer to … because …", "I'd much rather … than …", "I'd be happy to …, but …"]
    }
  },
  {
    level: "B2", lesson: "1D", title: "B2 · 1D Personality",
    rules: [
      { title: "while / whereas / whilst — протиставлення", text: "Поєднують дві **контрастні** ідеї в одному реченні. **whilst** — більш формальне (британське). Можуть стояти на початку або в середині речення; ставимо кому.", examples: [
        "*I'm always well prepared, whereas my sister is very disorganised.*",
        "*While I enjoy going to parties, I don't enjoy talking to new people.*",
        "*Whilst I like routine, I'm happy to make last-minute changes.*" ] },
      { title: "Порівняй з but / although", text: "**whereas** порівнює дві різні речі/людей; **while / whilst** — і контраст, і «хоча». **but** — розмовне, стоїть лише в середині.", examples: [
        "*My brother loves maths, whereas I prefer languages.*",
        "*While it's a small town, it has great cafés.* (= although)" ] }
    ],
    sections: [
      { title: "Граматика: з'єднай ідеї", intro: "Обери слово, що підходить.", items: [
        { type:"choice", q:"___ I'm usually in a good mood, I sometimes get stressed easily.", options:["While","Despite","Because"], answer:0, explain:"Контраст на початку → **While**." },
        { type:"choice", q:"My dad is very calm, ___ my mum gets angry quickly.", options:["whereas","so","because"], answer:0, explain:"Порівняння двох людей → **whereas**." },
        { type:"choice", q:"___ I'm interested in people, I'm not good at listening to their problems.", options:["Whilst","Whereas I","As"], answer:0, explain:"**Whilst** — формальне «хоча»." },
        { type:"choice", q:"I like to follow a schedule, ___ I'm also happy to change plans.", options:["while","therefore","so that"], answer:0, explain:"**while** — контраст." },
        { type:"choice", q:"Introverts recharge alone, ___ extroverts get energy from people.", options:["whereas","although of","in spite"], answer:0, explain:"**whereas**." },
        { type:"choice", q:"Which word is the most formal?", options:["whilst","while","but"], answer:0, explain:"**whilst** — найформальніше." }
      ]},
      { title: "Граматика: з'єднай два речення", intro: "Впиши одне слово: while, whereas або whilst (усі можливі — обери будь-яке).", items: [
        { type:"gap", q:"I'm good at planning, ___ I'm not good at organising other people.", hint:"1 слово", answer:["whereas","while","whilst"], explain:"**whereas / while / whilst**." },
        { type:"gap", q:"___ I feel comfortable around people, I don't like being the centre of attention.", hint:"1 слово", answer:["while","whilst","whereas"], explain:"**While / Whilst / Whereas**." },
        { type:"gap", q:"She's very direct at work, ___ at home she's quite gentle.", hint:"1 слово", answer:["whereas","while","whilst"], explain:"Контраст двох ситуацій." }
      ]},
      { title: "Лексика: характер", intro: "Обери прикметник.", items: [
        { type:"choice", q:"Camille is really ___ — she's always laughing and full of life.", options:["bubbly","grumpy","committed"], answer:0, explain:"**bubbly**." },
        { type:"choice", q:"Ali is very ___ to his job — he takes it very seriously.", options:["committed","laid-back","welcoming"], answer:0, explain:"**committed to**." },
        { type:"choice", q:"I worry about everything. I'd love to be more ___.", options:["happy-go-lucky","argumentative","compassionate"], answer:0, explain:"**happy-go-lucky**." },
        { type:"choice", q:"Don't be so ___! Smile a bit!", options:["grumpy","enthusiastic","positive"], answer:0, explain:"**grumpy**." },
        { type:"choice", q:"Everyone was very ___ to the new club members.", options:["welcoming","stubborn","direct"], answer:0, explain:"**welcoming to**." },
        { type:"choice", q:"She's always ___ when I suggest something new.", options:["enthusiastic","grumpy","lacking"], answer:0, explain:"**enthusiastic**." },
        { type:"choice", q:"I'm a ___ person — I love meeting people.", options:["people","party","social"], answer:0, explain:"**a people person**." },
        { type:"choice", q:"A good nurse is kind and ___.", options:["compassionate","rebellious","grumpy"], answer:0, explain:"**compassionate** — співчутливий." }
      ]},
      { title: "Рекомендаційний лист", intro: "Впиши слово.", items: [
        { type:"gap", q:"I am writing to ___ Anna Kovalenko for the position of team leader.", hint:"1 слово", answer:["recommend"], explain:"**I am writing to recommend …**" },
        { type:"gap", q:"I have ___ her for the past eight years.", hint:"1 слово", answer:["known"], explain:"**I have known …**" },
        { type:"gap", q:"She has excellent communication ___.", hint:"1 слово", answer:["skills"], explain:"**communication skills**." },
        { type:"gap", q:"I recommend him without ___.", hint:"1 слово", answer:["hesitation"], explain:"**without hesitation**." }
      ]}
    ],
    speaking: {
      intro: "Опиши свій характер і як він змінюється в різних ситуаціях. Використовуй while / whereas / whilst.",
      questions: [
        "How would you describe your personality in three words?",
        "How does your personality change at work or school compared to with friends?",
        "Are you more of an introvert or an extrovert? Give examples.",
        "Which of your personality traits would you like to change?",
        "Describe a family member whose personality is very different from yours.",
        "Are you a people person? Why/Why not?",
        "When are you at your most positive — and when are you grumpy?",
        "What qualities do you look for in a friend?"
      ],
      phrases: ["I'd describe myself as …", "I'm a bit of a … / I'm quite …", "While I'm …, I can also be …", "At work I'm …, whereas with friends I'm …", "I try to make the best of …", "It depends on the situation.", "I'd say I'm more … than …", "I'm a people person."]
    }
  },
  {
    level: "B2", lesson: "2A", title: "B2 · 2A Real or virtual?",
    rules: [
      { title: "Наскільки ймовірно? Від «точно» до «навряд»", text: "**will definitely / be certain to / be bound to** — майже 100%; **be likely to / will probably** — ймовірно; **could / might / may** — можливо; **be unlikely to / probably won't** — навряд; **definitely won't** — точно ні.", examples: [
        "*VR is certain to become part of education.*",
        "*Prices are likely to fall.* / *We might not meet the deadline.*",
        "*Robots are unlikely to replace teachers.*" ] },
      { title: "be due to — за розкладом/планом", text: "**be due to + інфінітив** — подія запланована на певний час.", examples: [
        "*The new phone is due to be launched in May.*", "*The train is due to arrive at 6.*" ] },
      { title: "Порядок слів із probably / definitely", text: "У стверджувальному: **will probably / will definitely**; у заперечному: **probably won't / definitely won't**.", examples: [
        "*It will probably rain.* — *It probably won't rain.*", "❌ *It won't probably rain.*" ] }
    ],
    sections: [
      { title: "Граматика: обери форму", intro: "Зверни увагу на ступінь упевненості.", items: [
        { type:"choice", q:"The company is ___ to announce a new headset next week. It's in their calendar.", options:["due","bound","likely of"], answer:0, explain:"Заплановано → **due to**." },
        { type:"choice", q:"Don't worry, you're ___ to pass — you've studied so hard!", options:["certain","unlikely","due"], answer:0, explain:"Майже точно → **certain to**." },
        { type:"choice", q:"It's a long journey. We're ___ to get there before midnight.", options:["unlikely","certain","bound"], answer:0, explain:"Навряд → **unlikely to**." },
        { type:"choice", q:"VR ___ never fully replace real-life training.", options:["will probably","probably will not","is due"], answer:0, explain:"**will probably never** — порядок слів." },
        { type:"choice", q:"I'm not sure. We ___ meet them later, but it depends.", options:["might","are certain to","will definitely"], answer:0, explain:"Можливо → **might**." },
        { type:"choice", q:"It ___ be ready by Friday — the engineers say there are problems.", options:["probably won't","won't probably","is likely"], answer:0, explain:"**probably won't**." },
        { type:"choice", q:"Watch out! You're ___ to spill that coffee!", options:["going","due","unlikely"], answer:0, explain:"Очевидно з ситуації → **going to**." },
        { type:"choice", q:"Smart glasses ___ to become popular in the next ten years.", options:["are likely","are likely that","will likely to"], answer:0, explain:"**be likely to**." }
      ]},
      { title: "Граматика: впиши слово", intro: "Одне слово в кожен пропуск.", items: [
        { type:"gap", q:"Surgeons are ___ to practise on virtual patients in the future.", hint:"ймовірно", answer:["likely"], explain:"**likely to**." },
        { type:"gap", q:"The new model is ___ to arrive in shops in March.", hint:"за планом", answer:["due"], explain:"**due to**." },
        { type:"gap", q:"Remember to back up your files — your laptop is ___ to crash one day.", hint:"неминуче", answer:["bound","certain"], explain:"**bound to / certain to**." },
        { type:"gap", q:"It ___ not be easy, but let's try.", hint:"можливо", answer:["may","might"], explain:"**may / might not**." },
        { type:"gap", q:"Prices will ___ be higher next year. I'm 100% sure.", hint:"точно", answer:["definitely","certainly"], explain:"**will definitely**." }
      ]},
      { title: "Лексика: наука й технології", intro: "Обери слово.", items: [
        { type:"choice", q:"Doctors can now monitor patients ___, from another city.", options:["remotely","virtual","smart"], answer:0, explain:"**remotely**." },
        { type:"choice", q:"The ___ of the study surprised everyone.", options:["findings","predicts","researches"], answer:0, explain:"**findings**." },
        { type:"choice", q:"Computers can ___ data much faster than people.", options:["analyse","analysis","analytic"], answer:0, explain:"Дієслово → **analyse**." },
        { type:"choice", q:"Nobody can ___ the future exactly.", options:["predict","predictable","prediction"], answer:0, explain:"**predict**." },
        { type:"choice", q:"With ___ reality headsets you can walk on the Moon.", options:["virtual","remote","smart"], answer:0, explain:"**virtual reality**." },
        { type:"choice", q:"My ___ watch tracks my sleep.", options:["smart","virtual","remote"], answer:0, explain:"**smart watch**." }
      ]},
      { title: "Лексика: сім'ї слів", intro: "Утвори правильне слово від слова в дужках.", items: [
        { type:"gap", q:"She works as a ___ at the university.", hint:"research", answer:["researcher"], explain:"Людина → **researcher**." },
        { type:"gap", q:"The plot was so ___ — I knew the ending.", hint:"predict", answer:["predictable"], explain:"**predictable**." },
        { type:"gap", q:"The ___ of the data took months.", hint:"analyse", answer:["analysis"], explain:"Іменник → **analysis**." },
        { type:"gap", q:"Has this been ___ proven?", hint:"science", answer:["scientifically"], explain:"Прислівник → **scientifically**." },
        { type:"gap", q:"They live in a ___ part of Scotland.", hint:"remotely", answer:["remote"], explain:"Прикметник → **remote**." }
      ]}
    ],
    speaking: {
      intro: "Роби прогнози про майбутнє технологій. Показуй, наскільки ти впевнений.",
      questions: [
        "How do you think virtual reality will change education?",
        "Are robots likely to replace people in your job or future job?",
        "Which technology is bound to become popular in the next five years?",
        "Will people ever travel in VR instead of real life? Why/Why not?",
        "What gadget do you think will definitely disappear soon?",
        "Is social media likely to become more or less important?",
        "Would you have surgery from a doctor working remotely?",
        "What do you think your life will probably look like in 2040?"
      ],
      phrases: ["… is certain to / bound to …", "… is likely to …", "… could / might …", "… is unlikely to …", "… probably won't …", "I'd say there's a good chance that …", "I very much doubt that …", "It's hard to predict, but …"]
    }
  },
  {
    level: "B2", lesson: "2B", title: "B2 · 2B Closer to nature",
    rules: [
      { title: "Злічувані та незлічувані", text: "Зі **злічуваними** (plural): **a few, few, several, a handful of, a large number of, the majority of**. З **незлічуваними**: **a little, little, a good deal of, very little**. З обома: **plenty of, a lack of, no, the majority of**.", examples: [
        "*A few friends* / *a little time*",
        "*A good deal of my time is spent commuting.*", "*There's plenty of space / plenty of trees.*" ] },
      { title: "a few vs few, a little vs little", text: "**a few / a little** — небагато, але достатньо (позитивно). **few / little** — майже немає (негативно).", examples: [
        "*I have a little money — let's get a coffee.*", "*Very few people live here.*" ] },
      { title: "each / every + однина", text: "**each / every + іменник в однині**. **each** — кожен окремо (часто з двома).", examples: [
        "*Every student has a laptop.*", "*Each of the rooms has a view.*" ] },
      { title: "Есе «за і проти»: although / however / despite", text: "**Although + речення**; **However,** — нове речення, кома; **Despite + іменник / -ing**; **Despite the fact that + речення**.", examples: [
        "*Although it's crowded, people use it.*", "*Despite the noise, I love it.* / *Despite living far away, …*" ] }
    ],
    sections: [
      { title: "Граматика: квантифікатори", intro: "Обери правильний варіант.", items: [
        { type:"choice", q:"There are ___ trees in my street — only two or three.", options:["very few","very little","a good deal of"], answer:0, explain:"Злічувані, мало → **very few**." },
        { type:"choice", q:"I spend ___ time in nature — almost none.", options:["very little","very few","several"], answer:0, explain:"Незлічуване → **very little**." },
        { type:"choice", q:"___ people in my country now live in cities.", options:["The majority of","A little","Each"], answer:0, explain:"**The majority of**." },
        { type:"choice", q:"There's a ___ of green spaces in the city centre.", options:["lack","few","little"], answer:0, explain:"**a lack of**." },
        { type:"choice", q:"___ student in the class has a different opinion.", options:["Every","All","Several"], answer:0, explain:"**Every + однина**." },
        { type:"choice", q:"I grow a ___ of herbs on my balcony.", options:["handful","little","lack"], answer:0, explain:"**a handful of**." },
        { type:"choice", q:"Don't worry, we've got ___ of time.", options:["plenty","several","a few"], answer:0, explain:"**plenty of**." },
        { type:"choice", q:"There were ___ people on the beach, so it felt quiet.", options:["no","none","any"], answer:0, explain:"**no + іменник**." }
      ]},
      { title: "Граматика: впиши слово", intro: "Одне слово.", items: [
        { type:"gap", q:"Can I have a ___ milk in my tea, please?", hint:"трохи", answer:["little"], explain:"**a little** + незлічуване." },
        { type:"gap", q:"I've visited ___ national parks — maybe five or six.", hint:"кілька", answer:["several"], explain:"**several**." },
        { type:"gap", q:"People who live in the countryside are in a ___.", hint:"меншість", answer:["minority"], explain:"**in a minority**." },
        { type:"gap", q:"A good ___ of my free time is spent outdoors.", hint:"чимало", answer:["deal"], explain:"**a good deal of**." },
        { type:"gap", q:"Only a ___ of people came — about five.", hint:"жменька", answer:["handful","few"], explain:"**a handful of / a few**." }
      ]},
      { title: "Лексика: природа", intro: "Обери слово.", items: [
        { type:"choice", q:"There was nobody on the beach — it was completely ___.", options:["deserted","crowded","open"], answer:0, explain:"**deserted**." },
        { type:"choice", q:"We followed a narrow ___ through the forest.", options:["track","coastline","scenery"], answer:0, explain:"**track**." },
        { type:"choice", q:"The ___ in the Carpathians is breathtaking.", options:["scenery","sunlight","open space"], answer:0, explain:"**scenery**." },
        { type:"choice", q:"We had a picnic on the river ___.", options:["bank","side","coast"], answer:0, explain:"**river bank**." },
        { type:"choice", q:"Croatia has a beautiful rocky ___.", options:["coastline","woodland","track"], answer:0, explain:"**coastline**." },
        { type:"choice", q:"I woke up to the sound of ___.", options:["birdsong","sunlight","downtime"], answer:0, explain:"**birdsong**." },
        { type:"choice", q:"Being in nature helps me ___ and relax.", options:["switch off","switch on","turn up"], answer:0, explain:"**switch off**." }
      ]},
      { title: "Письмо: although, however, despite", intro: "Обери слово для есе.", items: [
        { type:"choice", q:"___ life in the city is exciting, it can be stressful.", options:["Although","However","Despite"], answer:0, explain:"**Although + речення**." },
        { type:"choice", q:"The countryside is peaceful. ___, there are few jobs.", options:["However","Although","Despite"], answer:0, explain:"**However,** на початку нового речення." },
        { type:"choice", q:"___ the pollution, many young people prefer cities.", options:["Despite","Although","However"], answer:0, explain:"**Despite + іменник**." },
        { type:"choice", q:"Despite ___ public transport is crowded, people still use it.", options:["the fact that","of","that"], answer:0, explain:"**Despite the fact that + речення**." },
        { type:"choice", q:"Despite ___ in a small village, she has a great career.", options:["living","live","she lives"], answer:0, explain:"**Despite + -ing**." }
      ]}
    ],
    speaking: {
      intro: "Обговори, як заохотити людей більше часу проводити на природі. Використовуй квантифікатори.",
      questions: [
        "How much time do you spend in nature each week?",
        "Where do you go when you want to switch off?",
        "Are there enough green spaces where you live?",
        "What are the pros and cons of living in the countryside?",
        "Describe your favourite natural place.",
        "Should schools teach more lessons outdoors? Why?",
        "What could your town do to encourage people to spend time outside?",
        "Would you rather live by the sea, in the mountains or in a forest?"
      ],
      phrases: ["The majority of people …", "Very few / Very little …", "There's a lack of …", "There's plenty of …", "Although …, …", "Despite the fact that …", "On the one hand … On the other hand …", "Let's move on to … / What about …?"]
    }
  },
  {
    level: "B2", lesson: "2C", title: "B2 · 2C Amazing lives!",
    rules: [
      { title: "Як робити припущення", text: "Коли не впевнені: **I'd guess / I'd imagine / I'd have thought / I reckon / I suppose / I get the impression that / I'm not 100 percent sure, but …**", examples: [
        "*I'd imagine it's very lonely in space.*", "*I get the impression that she loves a challenge.*" ] },
      { title: "Як показати впевненість", text: "Дуже впевнені: **She's clearly … / She's bound to … / I know for a fact that … / I'm fairly certain that …**. Точно ні: **There's no way (that) …**", examples: [
        "*She's bound to feel scared sometimes.*", "*There's no way I'd ever do that!*", "*He has clearly done this before.*" ] }
    ],
    sections: [
      { title: "Як робити припущення", intro: "Обери слово.", items: [
        { type:"choice", q:"There's no ___ I would ever sleep in a tent in the snow!", options:["way","chance of","sure"], answer:0, explain:"**There's no way …**" },
        { type:"choice", q:"She's ___ the kind of person who has to keep moving.", options:["clearly","bound","reckon"], answer:0, explain:"**clearly**." },
        { type:"choice", q:"She's ___ to feel scared sometimes.", options:["bound","clearly","certain of"], answer:0, explain:"**bound to**." },
        { type:"choice", q:"I get the ___ that he enjoys being famous.", options:["impression","idea of","feeling of"], answer:0, explain:"**I get the impression that …**" },
        { type:"choice", q:"I'd have ___ she misses her son.", options:["thought","think","thinking"], answer:0, explain:"**I'd have thought …**" },
        { type:"choice", q:"I know for a ___ that she wrote a book about it.", options:["fact","sure","truth"], answer:0, explain:"**I know for a fact that …**" },
        { type:"choice", q:"I ___ he's about forty.", options:["reckon","clearly","bound"], answer:0, explain:"**I reckon** — розм. «вважаю»." },
        { type:"choice", q:"I'm not 100 percent ___, but I think she's an astronaut.", options:["sure","certainly","clear"], answer:0, explain:"**I'm not 100 percent sure, but …**" }
      ]},
      { title: "Впиши слово", intro: "Одне слово.", items: [
        { type:"gap", q:"I'm fairly ___ that it's a dangerous job.", hint:"впевнений", answer:["certain","sure"], explain:"**fairly certain / sure**." },
        { type:"gap", q:"I'd ___ it's very cold up there.", hint:"уявляю", answer:["imagine","guess","say"], explain:"**I'd imagine / guess**." },
        { type:"gap", q:"I ___ it's quite well paid, but I'm not sure.", hint:"припускаю", answer:["suppose","guess","reckon","think"], explain:"**I suppose**." },
        { type:"gap", q:"He has ___ done this before — he's so calm.", hint:"очевидно", answer:["clearly","obviously"], explain:"**clearly**." }
      ]},
      { title: "Лексика: спосіб життя", intro: "Обери прикметник.", items: [
        { type:"choice", q:"Running 20 km every day must be ___.", options:["exhausting","modest","unique"], answer:0, explain:"**exhausting**." },
        { type:"choice", q:"Doing the same checks every day is so ___.", options:["tedious","rewarding","harsh"], answer:0, explain:"**tedious**." },
        { type:"choice", q:"Helping people is hard but very ___.", options:["rewarding","tedious","ordinary"], answer:0, explain:"**rewarding**." },
        { type:"choice", q:"Conditions in Antarctica are extremely ___.", options:["harsh","modest","ordinary"], answer:0, explain:"**harsh**." },
        { type:"choice", q:"He's won many awards but he's very ___ about it.", options:["modest","exhausting","unique"], answer:0, explain:"**modest**." },
        { type:"choice", q:"Living in space was a ___ experience — nobody else has done it.", options:["unique","ordinary","tedious"], answer:0, explain:"**unique**." },
        { type:"choice", q:"I don't want an ___ office job — I want adventure!", options:["ordinary","exhausting","harsh"], answer:0, explain:"**ordinary**." }
      ]}
    ],
    speaking: {
      intro: "Подивись на фото відомої людини або уяви незвичайне життя й зроби припущення. Відповідай уголос.",
      questions: [
        "Imagine an astronaut on a six-month mission. What do you think is the hardest part?",
        "What might a long-distance runner's daily life be like?",
        "Would you like an unusual life or an ordinary one? Why?",
        "Which job do you think is the most rewarding?",
        "What do you think your favourite celebrity is like in real life?",
        "Which jobs do you imagine are the most tedious?",
        "Would you spend a year living in a remote place? Why/Why not?",
        "Who has the most amazing life that you know of?"
      ],
      phrases: ["I'd guess / I'd imagine …", "I'd have thought …", "I reckon …", "I get the impression that …", "She's clearly …", "He's bound to …", "There's no way …", "I know for a fact that …"]
    }
  },
  {
    level: "B2", lesson: "2D", title: "B2 · 2D The time traveller",
    rules: [
      { title: "Сильні (extreme) прикметники", text: "Мають значення «дуже …»: **astonishing** (= very surprising), **magnificent** (= very good/beautiful), **enormous** (= very big), **terrifying**, **hilarious**, **fascinating**. З ними **не вживаємо very** — кажемо **absolutely / really / totally**.", examples: [
        "*The view was absolutely magnificent.*", "❌ *very magnificent* → ✅ *absolutely magnificent*",
        "**precious** — звичайний прикметник: *very precious*." ] },
      { title: "Послідовність ідей у розповіді", text: "**To start with, … / What else? / Another possibility would be to … / With that in mind, I'd … / And last but not least, …**", examples: [
        "*To start with, I'd go to Paris in the 1920s. With that in mind, I'd visit the cafés where artists met.*" ] }
    ],
    sections: [
      { title: "Лексика: сильні прикметники", intro: "Обери слово.", items: [
        { type:"choice", q:"Be careful with that ring — it's very ___.", options:["precious","magnificent","astonishing"], answer:0, explain:"**precious** можна з very." },
        { type:"choice", q:"The palace was absolutely ___ — over 1,000 rooms!", options:["enormous","big","large"], answer:0, explain:"З **absolutely** → сильний прикметник **enormous**." },
        { type:"choice", q:"The comedy was ___ — we cried with laughter.", options:["hilarious","funny","precious"], answer:0, explain:"**hilarious**." },
        { type:"choice", q:"Landing on the Moon was an ___ achievement.", options:["astonishing","ordinary","tedious"], answer:0, explain:"**astonishing**." },
        { type:"choice", q:"Van Gogh is one of the ___ painters in history.", options:["finest","mighty","precious"], answer:0, explain:"**finest** — найкращий." },
        { type:"choice", q:"The ___ River Dnipro flows through Kyiv.", options:["mighty","hilarious","fine"], answer:0, explain:"**mighty** — могутній." },
        { type:"choice", q:"Which is correct?", options:["The film was very terrifying.","The film was absolutely terrifying.","The film was absolutely scary much."], answer:1, explain:"Сильний прикметник + **absolutely**." }
      ]},
      { title: "Подорож у часі: фрази", intro: "Обери фразу.", items: [
        { type:"choice", q:"___, I'd go to ancient Egypt to see the pyramids being built.", options:["To start with","Last but not least","With that in mind"], answer:0, explain:"Перша ідея → **To start with**." },
        { type:"choice", q:"I love jazz. ___, I'd visit New York in the 1930s.", options:["With that in mind","To start with","What else"], answer:0, explain:"З огляду на сказане → **With that in mind**." },
        { type:"choice", q:"And ___, I'd meet Shakespeare.", options:["last but not least","first of all","what else"], answer:0, explain:"Остання ідея → **last but not least**." },
        { type:"choice", q:"Another possibility would be ___ Leonardo da Vinci.", options:["to meet","meet","meeting"], answer:0, explain:"**would be to do**." }
      ]},
      { title: "Впиши слово", intro: "Одне слово.", items: [
        { type:"gap", q:"If I could travel ___ in time, I'd go to the 1960s.", hint:"1 слово", answer:["back"], explain:"**travel back in time**." },
        { type:"gap", q:"The view from the top was absolutely ___.", hint:"чудовий", answer:["magnificent","incredible","amazing","astonishing","stunning"], explain:"Наприклад, **magnificent**." },
        { type:"gap", q:"Give your story an attention-___ title.", hint:"що привертає увагу", answer:["grabbing"], explain:"**attention-grabbing**." }
      ]}
    ],
    speaking: {
      intro: "Уяви, що можеш подорожувати в часі. Розкажи, куди б ти вирушив(-ла), кого зустрів(-ла) і що б робив(-ла).",
      questions: [
        "If you could travel back in time, which period would you choose and why?",
        "Which famous person from history would you like to meet? What would you ask them?",
        "Name a magnificent work of art and say why you like it.",
        "What is the most astonishing scientific achievement in your opinion?",
        "What is something precious in your country's history or culture?",
        "Would you prefer to travel to the past or the future?",
        "What would you take with you on a trip back in time?",
        "Is there an event in history you'd like to change?"
      ],
      phrases: ["To start with, …", "So, what would I do?", "With that in mind, I'd …", "What else?", "Another possibility would be to …", "And last but not least, I'd …", "It would be absolutely fascinating to …", "I'd love to see … with my own eyes."]
    }
  },
  {
    level: "B2", lesson: "3A", title: "B2 · 3A Festival",
    rules: [
      { title: "Займенники", text: "**who / that** — люди; **which / that** — речі; **whose** — чий; **where** — місце; **when** — час; **whom** — люди, формально, після прийменника.", examples: [
        "*The man who runs the festival is from Wales.*", "*I met a girl whose tent blew away.*", "*This is the field where we camped.*" ] },
      { title: "Визначальні (defining) — без ком", text: "Пояснюють, **про кого/що саме** йдеться. Можна **that**. Якщо займенник — **додаток**, його можна пропустити.", examples: [
        "*The bands that played on Friday were great.*", "*The band (that) we saw was great.*" ] },
      { title: "Невизначальні (non-defining) — з комами", text: "Додаткова інформація. **Коми обов'язкові**, **that не можна**, займенник **не пропускаємо**. **which** може стосуватися всього речення.", examples: [
        "*Glastonbury, which is in England, is huge.*", "*It rained all weekend, which meant the field was muddy.*", "❌ *Glastonbury, that is in England, …*" ] },
      { title: "Прийменник у відносному реченні", text: "Розмовно — в кінці; формально — на початку перед **which / whom**.", examples: [
        "*London is the city which I grew up in.* = *the city in which I grew up*", "*colleagues with whom I spend a lot of time*" ] }
    ],
    sections: [
      { title: "Граматика: обери займенник", intro: "Іноді підходять два — обери будь-який правильний.", items: [
        { type:"choice", q:"That's the stage ___ we saw our favourite band.", options:["where","which","who"], answer:0, explain:"Місце → **where**." },
        { type:"choice", q:"I met a girl ___ brother plays in the band.", options:["whose","who's","which"], answer:0, explain:"Чий → **whose**." },
        { type:"choice", q:"Summer is the season ___ most festivals take place.", options:["when","where","which"], answer:0, explain:"Час → **when**." },
        { type:"choice", q:"Burning Man, ___ takes place in Nevada, attracts huge crowds.", options:["which","that","where"], answer:0, explain:"Коми → **which**, не that." },
        { type:"choice", q:"Peter Gabriel, ___ founded WOMAD, is a rock musician.", options:["who","that","whose"], answer:0, explain:"Людина, коми → **who**." },
        { type:"choice", q:"She's the organiser to ___ I sent the email.", options:["whom","who","which"], answer:0, explain:"Після прийменника → **whom**." },
        { type:"choice", q:"It rained all day, ___ meant the field was muddy.", options:["which","that","what"], answer:0, explain:"Про все речення → **which**." }
      ]},
      { title: "Граматика: коми чи ні?", intro: "Визначальне чи невизначальне?", items: [
        { type:"choice", q:"Green Man which is held in Wales is an independent festival.", options:["Defining (no commas)","Non-defining (commas)"], answer:1, explain:"Green Man**,** which is held in Wales**,** …" },
        { type:"choice", q:"People who bring their own cups get a discount.", options:["Defining (no commas)","Non-defining (commas)"], answer:0, explain:"Які саме люди → без ком." },
        { type:"choice", q:"The festival where I met my best friend is in Poland.", options:["Defining (no commas)","Non-defining (commas)"], answer:0, explain:"Який саме фестиваль → без ком." },
        { type:"choice", q:"My sister who lives in Lviv loves jazz. (I have only one sister.)", options:["Defining (no commas)","Non-defining (commas)"], answer:1, explain:"Сестра одна → додаткова інформація, коми." }
      ]},
      { title: "Граматика: з'єднай речення", intro: "Напиши одне речення.", items: [
        { type:"gap", q:"This is the park. The festival takes place there. → This is the park ___.", hint:"where …", answer:["where the festival takes place"], explain:"**where the festival takes place**." },
        { type:"gap", q:"I met a singer. Her songs are very popular. → I met a singer ___.", hint:"whose …", answer:["whose songs are very popular"], explain:"**whose songs are very popular**." },
        { type:"gap", q:"We stayed at a campsite. It had hot showers. → We stayed at a campsite ___.", hint:"which/that …", answer:["which had hot showers","that had hot showers"], explain:"**which/that had hot showers**." },
        { type:"gap", q:"It rained all weekend. This meant the field was muddy. → It rained all weekend, ___ the field was muddy.", hint:"2 слова", answer:["which meant"], explain:"**, which meant …**" }
      ]},
      { title: "Лексика: фестивалі й довкілля", intro: "Обери слово.", items: [
        { type:"choice", q:"The festival's ___ includes three famous rock bands.", options:["line-up","venue","atmosphere"], answer:0, explain:"**line-up**." },
        { type:"choice", q:"Everyone was dancing — the ___ was amazing!", options:["atmosphere","act","venue"], answer:0, explain:"**atmosphere**." },
        { type:"choice", q:"Flying less reduces your carbon ___.", options:["footprint","emissions","power"], answer:0, explain:"**carbon footprint**." },
        { type:"choice", q:"Wind energy is ___ — it will never run out.", options:["renewable","recycling","single-use"], answer:0, explain:"**renewable**." },
        { type:"choice", q:"After the festival, volunteers took part in a big ___.", options:["clean-up","line-up","set-up"], answer:0, explain:"**clean-up**." },
        { type:"choice", q:"Panels on the stage roof produce ___ power.", options:["solar","carbon","natural"], answer:0, explain:"**solar power**." },
        { type:"choice", q:"We want the festival to be ___, so it doesn't harm the environment.", options:["sustainable","sustain","sustainability"], answer:0, explain:"**sustainable**." },
        { type:"choice", q:"Free entry for kids helps to ___ more families.", options:["attract","attend","organise"], answer:0, explain:"**attract**." }
      ]},
      { title: "Письмо: офіційні фрази", intro: "Обери офіційний варіант.", items: [
        { type:"choice", q:"Informal: Hi! → Formal:", options:["Dear Ms Draper,","Hey Ms Draper!","Hello dear,"], answer:0, explain:"**Dear Ms …,**" },
        { type:"choice", q:"Informal: If you need to know anything else … → Formal:", options:["If you require any further information, …","If you wanna know more, …","Any questions?"], answer:0, explain:"**If you require any further information**." },
        { type:"choice", q:"Informal: Can't wait to hear back! → Formal:", options:["We look forward to hearing your response.","Write back soon!","Answer quickly please."], answer:0, explain:"**We look forward to hearing …**" },
        { type:"choice", q:"Informal: You can be sure that … → Formal:", options:["We would like to assure you that …","Trust us, …","Don't worry, …"], answer:0, explain:"**We would like to assure you that …**" },
        { type:"choice", q:"Informal: Bye! → Formal:", options:["Kind regards,","See ya,","Cheers,"], answer:0, explain:"**Kind regards,**" }
      ]}
    ],
    speaking: {
      intro: "Сплануйте разом екологічний фестиваль. Пропонуйте, погоджуйтеся й не погоджуйтеся ввічливо. Використовуйте відносні речення.",
      questions: [
        "Would you prefer a big, famous festival or a small local one? Why?",
        "What makes a good festival atmosphere?",
        "Should festivals ban single-use plastic completely?",
        "How can festival-goers reduce their carbon footprint?",
        "Plan a festival: agree on the name, venue, dates and three acts.",
        "What eco-friendly ideas would you include at your festival?",
        "Describe a festival or event you have been to. Use at least two relative clauses.",
        "Should local authorities allow festivals in city parks?"
      ],
      phrases: ["One idea we could consider is …", "How about / What about …?", "Why don't we …?", "What does everybody think about …?", "Are you all happy with …?", "I see your point, but …", "I'm not sure about that.", "Is everyone agreed that …?", "Anything to add?"]
    }
  },
  {
    level: "B2", lesson: "3B", title: "B2 · 3B Performers",
    rules: [
      { title: "Cleft sentences з What", text: "Щоб підкреслити частину речення: **What + підмет + дієслово + is/was + …**", examples: [
        "*I like acting in public.* → ***What I like most is** acting in public.*",
        "*You need to practise.* → ***What you need to do is** (to) practise.*",
        "*Deep breaths work for me.* → ***What works for me is** taking deep breaths.*" ] },
      { title: "Cleft sentences з It", text: "**It is/was + підкреслена частина + that/who + решта**.", examples: [
        "*It's music that I'm studying, not theatre.*", "*It was the low salary that put me off.*", "*It was my grandmother who taught me.*" ] },
      { title: "The thing / The person / The place …", text: "**The thing (that) … is …**, **The person who … was …**", examples: [
        "*The thing I'm nervous about is my exam.*", "*The person who taught me was my grandmother.*" ] }
    ],
    sections: [
      { title: "Граматика: cleft sentences", intro: "Обери правильний варіант.", items: [
        { type:"choice", q:"___ I love about the theatre is the atmosphere.", options:["What","That","Which"], answer:0, explain:"**What I love … is …**" },
        { type:"choice", q:"___ was the audience that made me nervous.", options:["It","What","There"], answer:0, explain:"**It was … that …**" },
        { type:"choice", q:"What you need to do ___ practise every day.", options:["is","does","it"], answer:0, explain:"**What … is (to) do**." },
        { type:"choice", q:"It was my teacher ___ encouraged me to sing.", options:["who","what","which she"], answer:0, explain:"Людина → **who/that**." },
        { type:"choice", q:"The thing ___ scares me most is forgetting my lines.", options:["that","what","who"], answer:0, explain:"**The thing that …**" },
        { type:"choice", q:"What works for me ___ taking deep breaths.", options:["is","are","it is"], answer:0, explain:"**What works for me is …**" }
      ]},
      { title: "Граматика: перепиши з наголосом", intro: "Впиши пропущені слова.", items: [
        { type:"gap", q:"I love improvising. → What ___ is improvising.", hint:"2 слова", answer:["i love"], explain:"**What I love is …**" },
        { type:"gap", q:"The noise annoyed me. → What annoyed me ___ the noise.", hint:"1 слово", answer:["was"], explain:"Минулий час → **was**." },
        { type:"gap", q:"Anna won the prize. → It ___ Anna who won the prize.", hint:"1 слово", answer:["was"], explain:"**It was … who …**" },
        { type:"gap", q:"I'm studying music, not drama. → ___ music that I'm studying.", hint:"2 слова", answer:["it's","it is"], explain:"**It's music that …**" }
      ]},
      { title: "Лексика: фразові дієслова (виступ)", intro: "Обери дієслово.", items: [
        { type:"choice", q:"I forgot my lines, but I just ___ and nobody noticed.", options:["carried on","put up with","ended up"], answer:0, explain:"**carry on** — продовжувати." },
        { type:"choice", q:"She ___ a brilliant idea for the show.", options:["came up with","lived up to","messed up"], answer:0, explain:"**come up with**." },
        { type:"choice", q:"I was so nervous that I ___ the first song.", options:["messed up","came across","carried on"], answer:0, explain:"**mess up**." },
        { type:"choice", q:"The concert didn't ___ the hype.", options:["live up to","put up with","come up with"], answer:0, explain:"**live up to** — виправдати очікування." },
        { type:"choice", q:"Actors have to ___ long hours and low pay.", options:["put up with","put off","end up"], answer:0, explain:"**put up with** — терпіти." },
        { type:"choice", q:"Stage fright ___ performing for years.", options:["put me off","put me up","came me across"], answer:0, explain:"**put someone off**." },
        { type:"choice", q:"He studied law but ___ becoming an actor.", options:["ended up","came up","lived up"], answer:0, explain:"**end up + -ing**." }
      ]},
      { title: "Лексика: фразові дієслова (спілкування)", intro: "Впиши одне слово.", items: [
        { type:"gap", q:"Could you speak ___? We can't hear you at the back.", hint:"1 слово", answer:["up"], explain:"**speak up**." },
        { type:"gap", q:"She comes ___ as very confident on stage.", hint:"1 слово", answer:["across"], explain:"**come across as**." },
        { type:"gap", q:"Let's move ___ to the next topic.", hint:"1 слово", answer:["on"], explain:"**move on to**." },
        { type:"gap", q:"I'd like to bring ___ an important point.", hint:"1 слово", answer:["up"], explain:"**bring up** a topic." },
        { type:"gap", q:"Use simple words to get your message ___.", hint:"1 слово", answer:["across"], explain:"**get your message across**." },
        { type:"gap", q:"Can we come ___ to that question later?", hint:"1 слово", answer:["back"], explain:"**come back to**." }
      ]}
    ],
    speaking: {
      intro: "Потренуйся говорити публічно: виступи 1–2 хвилини на одну тему. Використовуй cleft sentences.",
      questions: [
        "Have you ever performed in front of people? How did it feel?",
        "What do you find hardest about speaking in public?",
        "What works for you when you feel nervous?",
        "Has a show or concert ever not lived up to your expectations?",
        "Who is the best performer you have ever seen live?",
        "What advice would you give someone with stage fright?",
        "What is it that makes a speaker interesting to listen to?",
        "Would you like a job where you perform? Why/Why not?"
      ],
      phrases: ["What I love about … is …", "What I find difficult is …", "What works for me is …", "What you need to do is …", "It was … that …", "The thing that … is …", "I'd like to bring up …", "Let's move on to …"]
    }
  },
  {
    level: "B2", lesson: "3C", title: "B2 · 3C Binge-watch",
    rules: [
      { title: "Нечітка мова (vague language)", text: "У розмові ми часто не точні — і це природно. **sort of / kind of** — «ніби»; **-ish** — «приблизно» (four-ish, young-ish); **about / around** — з числами; **and stuff / and that kind of thing / or something / something like that** — щоб не перелічувати; **what's her name / what's it called** — коли забули ім'я.", examples: [
        "*It's set around the 1950s.*", "*It's like a murder mystery or something.*", "*Let's meet at four-ish.*", "*I loved the costumes and stuff.*" ] }
    ],
    sections: [
      { title: "Нечітка мова", intro: "Обери слово.", items: [
        { type:"choice", q:"It's a ___ of thriller, but also funny.", options:["sort","stuff","thing"], answer:0, explain:"**a sort of**." },
        { type:"choice", q:"There are about ten seasons, something ___ that.", options:["like","as","of"], answer:0, explain:"**something like that**." },
        { type:"choice", q:"I loved the music, the costumes and ___.", options:["stuff","something","sort of"], answer:0, explain:"**and stuff**." },
        { type:"choice", q:"Let's meet at six-___.", options:["ish","like","about"], answer:0, explain:"**six-ish** — приблизно о шостій." },
        { type:"choice", q:"It's based on a book by, um, ___ name?", options:["what's her","who's her","what her"], answer:0, explain:"**what's her name**." },
        { type:"choice", q:"It's set ___ the 1950s.", options:["around","ish","sort of"], answer:0, explain:"З датами → **around / about**." },
        { type:"choice", q:"The ending was a ___ strange.", options:["bit","kind","stuff"], answer:0, explain:"**a bit**." },
        { type:"choice", q:"It's a crime drama or ___.", options:["something","stuff","kind"], answer:0, explain:"**or something**." }
      ]},
      { title: "Лексика: кіно й серіали", intro: "Обери слово.", items: [
        { type:"choice", q:"I watched all eight episodes in one night — I ___ the whole season!", options:["binge-watched","subtitled","spoiled"], answer:0, explain:"**binge-watch**." },
        { type:"choice", q:"Don't tell me the ending! No ___!", options:["spoilers","plot twists","cliffhangers"], answer:0, explain:"**spoiler**." },
        { type:"choice", q:"The episode ended on a ___ — I had to watch the next one.", options:["cliffhanger","soundtrack","cast"], answer:0, explain:"**cliffhanger**." },
        { type:"choice", q:"The film is ___ on a true story.", options:["based","set","made"], answer:0, explain:"**based on**." },
        { type:"choice", q:"The series is ___ in California.", options:["set","based","made"], answer:0, explain:"**set in**." },
        { type:"choice", q:"The ___ is amazing — Nicole Kidman, Reese Witherspoon …", options:["cast","crew","plot"], answer:0, explain:"**cast** — акторський склад." },
        { type:"choice", q:"I didn't expect that — what a ___!", options:["plot twist","season","streaming"], answer:0, explain:"**plot twist**." },
        { type:"choice", q:"I watch English series with ___ to help me understand.", options:["subtitles","soundtracks","episodes"], answer:0, explain:"**subtitles**." }
      ]},
      { title: "Впиши слово", intro: "Одне слово.", items: [
        { type:"gap", q:"It's ___ of a comedy, but quite sad too.", hint:"1 слово", answer:["kind","sort"], explain:"**kind of / sort of**." },
        { type:"gap", q:"There's romance, action and that kind of ___.", hint:"1 слово", answer:["thing"], explain:"**and that kind of thing**." },
        { type:"gap", q:"The main character is young-___, maybe twenty-five.", hint:"суфікс", answer:["ish"], explain:"**young-ish**." },
        { type:"gap", q:"It's a ___ drama — I couldn't stop watching.", hint:"захопливий", answer:["gripping"], explain:"**gripping**." }
      ]}
    ],
    speaking: {
      intro: "Опиши свій улюблений фільм чи серіал, не розкриваючи кінця. Використовуй нечітку мову природно.",
      questions: [
        "What's the last series you binge-watched? What was it about?",
        "Where and when is your favourite film or series set?",
        "What makes a series 'binge-worthy'?",
        "Do you prefer films or series? Why?",
        "Do you watch things in English? With or without subtitles?",
        "Which series had the best plot twist you've ever seen?",
        "Is binge-watching good or bad for us?",
        "Describe a character you love — without saying their name."
      ],
      phrases: ["It's set in … around …", "It's based on …", "It's sort of a … / kind of …", "It's like a … or something.", "… and that kind of thing / and stuff", "The acting is …", "What I loved was …", "No spoilers, but …"]
    }
  },
  {
    level: "B2", lesson: "4A", title: "B2 · 4A Making changes",
    rules: [
      { title: "Future continuous — дія в процесі в майбутньому", text: "**will be + V-ing**. Дія **триватиме** в певний момент майбутнього. Також — ввічливо питати про плани.", examples: [
        "*This time next year, I'll be living in Lviv.*", "*At 8 p.m. I'll be sleeping.*", "*Will you be using the car tonight?*" ] },
      { title: "Future perfect — дія завершиться до моменту", text: "**will have + V3**. Дія **буде завершена до** певного часу. Часто з **by (then / the end of / next year)**.", examples: [
        "*By next June, I'll have finished my degree.*", "*I hope we'll have cut down on junk food by then.*", "*The shop won't have opened by 8.*" ] },
      { title: "Порівняй", text: "Процес у момент → continuous; результат до моменту → perfect.", examples: [
        "*In five years I'll be working abroad.* (процес)", "*In five years I'll have saved enough to buy a flat.* (результат)" ] }
    ],
    sections: [
      { title: "Граматика: continuous чи perfect?", intro: "Обери форму.", items: [
        { type:"choice", q:"Don't call at midnight — I'll ___.", options:["be sleeping","have slept"], answer:0, explain:"Процес у момент → **be sleeping**." },
        { type:"choice", q:"By the end of the course, I ___ ten kilos.", options:["'ll have lost","'ll be losing"], answer:0, explain:"До моменту, результат → **'ll have lost**." },
        { type:"choice", q:"This time tomorrow, we ___ on a beach in Greece.", options:["'ll be lying","'ll have lain"], answer:0, explain:"Процес → **'ll be lying**." },
        { type:"choice", q:"By 2030, scientists ___ a cure, I hope.", options:["will have found","will be finding"], answer:0, explain:"Результат до дати → **will have found**." },
        { type:"choice", q:"___ the car tonight? I'd like to borrow it.", options:["Will you be using","Will you have used"], answer:0, explain:"Ввічливе питання про плани → **Will you be using**." },
        { type:"choice", q:"The film ___ by the time we get there.", options:["will have started","will be starting"], answer:0, explain:"Завершиться до моменту → **will have started**." },
        { type:"choice", q:"In ten years, I ___ in the same house.", options:["won't be living","won't have lived"], answer:0, explain:"Процес → **won't be living**." },
        { type:"choice", q:"Call me at 6 — I ___ work by then.", options:["'ll have finished","'ll be finishing"], answer:0, explain:"**by then** → perfect." }
      ]},
      { title: "Граматика: впиши дієслово", intro: "Використай will be + -ing або will have + V3. Скорочення ('ll) можна.", items: [
        { type:"gap", q:"By next summer, I ___ (graduate) from university.", hint:"graduate", answer:["will have graduated","'ll have graduated","ll have graduated"], explain:"**will have graduated**." },
        { type:"gap", q:"Don't worry, I ___ (wait) for you at the station.", hint:"wait", answer:["will be waiting","'ll be waiting","ll be waiting"], explain:"**will be waiting**." },
        { type:"gap", q:"When you next see me, I ___ (start) working out.", hint:"start", answer:["will have started","'ll have started","ll have started"], explain:"**will have started**." },
        { type:"gap", q:"This time next week, I ___ (travel) around France.", hint:"travel", answer:["will be travelling","'ll be travelling","ll be travelling","will be traveling"], explain:"**will be travelling**." },
        { type:"gap", q:"By the time you arrive, we ___ (eat) everything!", hint:"eat", answer:["will have eaten","'ll have eaten","ll have eaten"], explain:"**will have eaten**." }
      ]},
      { title: "Лексика: здоровий спосіб життя", intro: "Обери слово.", items: [
        { type:"choice", q:"I sit at a desk all day — I do a ___ job.", options:["sedentary","regular","mental"], answer:0, explain:"**sedentary job**." },
        { type:"choice", q:"I'm trying to ___ down on coffee.", options:["cut","stay","keep"], answer:0, explain:"**cut down on**." },
        { type:"choice", q:"Swimming helps me ___ in shape.", options:["stay","vary","expand"], answer:0, explain:"**stay in shape**." },
        { type:"choice", q:"Travel is a great way to ___ your horizons.", options:["expand","transform","vary"], answer:0, explain:"**expand your horizons**." },
        { type:"choice", q:"Doing crosswords helps older people keep ___ active.", options:["mentally","mental","mind"], answer:0, explain:"**keep mentally active**." },
        { type:"choice", q:"Eat different foods to ___ your diet.", options:["vary","cut","keep"], answer:0, explain:"**vary your diet**." }
      ]},
      { title: "Лексика: хвороби й лікування", intro: "Обери слово.", items: [
        { type:"choice", q:"I ate some bad fish and got food ___.", options:["poisoning","allergy","asthma"], answer:0, explain:"**food poisoning**." },
        { type:"choice", q:"I've been working too much and feel ___.", options:["run-down","first aid","vaccine"], answer:0, explain:"**run-down**." },
        { type:"choice", q:"He can't run fast because he has ___.", options:["asthma","antibiotics","medication"], answer:0, explain:"**asthma**." },
        { type:"choice", q:"Everyone should learn basic ___ aid.", options:["first","quick","main"], answer:0, explain:"**first aid**." },
        { type:"choice", q:"The doctor prescribed ___ for my infection.", options:["antibiotics","allergies","asthma"], answer:0, explain:"**antibiotics**." }
      ]}
    ],
    speaking: {
      intro: "Розкажи, яким буде твоє життя через п'ять років. Використовуй future continuous і future perfect.",
      questions: [
        "Where will you be living in five years' time?",
        "What will you have achieved by the end of this year?",
        "What will you be doing this time next week?",
        "What healthy change would you like to make to your lifestyle?",
        "What do you need to cut down on?",
        "How do you stay in shape and keep mentally active?",
        "Have you ever transformed your lifestyle? What happened?",
        "By the time you're sixty, what will you have done?"
      ],
      phrases: ["This time next year, I'll be …", "By then, I'll have …", "In five years' time, I hope I'll …", "I'm trying to cut down on …", "I'd like to transform my …", "To stay in shape, I …", "I don't think I'll have … by then.", "Hopefully, …"]
    }
  },
  {
    level: "B2", lesson: "4B", title: "B2 · 4B Sleep",
    rules: [
      { title: "Пасив для загальних думок", text: "**It + is/was/has been + thought / believed / said / reported / expected / suggested / considered + that …** — коли не важливо, хто так думає (новини, наукові тексти).", examples: [
        "*It is thought that most people need eight hours' sleep.*", "*It was believed that cheese caused nightmares.*", "*It has been suggested that screens affect our sleep.*" ] },
      { title: "Час дієслова", text: "Зараз → **is thought**; раніше → **was believed**; новина/дослідження до цього часу → **has been reported**.", examples: [
        "*In Ancient Egypt it was believed that …*", "*Last week it was reported that children …*" ] },
      { title: "Стаття: додаємо аргументи", text: "**What is more, / Furthermore, / Besides (this), / Additionally, / Apart from …, / Not only … but also …**", examples: [
        "*Not only do they drink more caffeine, but they also spend hours on screens.*" ] }
    ],
    sections: [
      { title: "Граматика: пасив", intro: "Обери правильну форму.", items: [
        { type:"choice", q:"It ___ that most adults need seven to nine hours' sleep.", options:["is thought","thinks","is thinking"], answer:0, explain:"**It is thought that …**" },
        { type:"choice", q:"In the 1800s, it ___ that people slept in two parts.", options:["was believed","is believed","believed"], answer:0, explain:"Минуле → **was believed**." },
        { type:"choice", q:"It ___ recently that 30% of adults suffer from insomnia.", options:["has been reported","has reported","reports"], answer:0, explain:"**has been reported**." },
        { type:"choice", q:"It ___ that sleep problems will increase in the future.", options:["is expected","expects","is expecting"], answer:0, explain:"**is expected**." },
        { type:"choice", q:"It ___ that a hot drink helps you sleep.", options:["is often said","often says","often said"], answer:0, explain:"**is often said**." },
        { type:"choice", q:"___ is believed that dreams help us process emotions.", options:["It","There","They"], answer:0, explain:"**It is believed …**" }
      ]},
      { title: "Граматика: перепиши", intro: "Впиши 3 слова: It + is/was/has been + V3.", items: [
        { type:"gap", q:"People think that naps improve memory. → ___ that naps improve memory.", hint:"3 слова", answer:["it is thought","it's thought"], explain:"**It is thought**." },
        { type:"gap", q:"People believed that the Earth was flat. → ___ that the Earth was flat.", hint:"3 слова", answer:["it was believed"], explain:"**It was believed**." },
        { type:"gap", q:"Experts expect that more people will work from home. → ___ that more people will work from home.", hint:"3 слова", answer:["it is expected","it's expected"], explain:"**It is expected**." },
        { type:"gap", q:"Scientists have suggested that screens affect sleep. → ___ suggested that screens affect sleep.", hint:"3 слова", answer:["it has been","it's been"], explain:"**It has been suggested**." }
      ]},
      { title: "Лексика: сон", intro: "Обери слово.", items: [
        { type:"choice", q:"I'm a ___ sleeper — even a fire alarm doesn't wake me.", options:["heavy","light","deep"], answer:0, explain:"**heavy sleeper**." },
        { type:"choice", q:"My alarm didn't go off and I ___.", options:["overslept","dropped off","had a nap"], answer:0, explain:"**oversleep**." },
        { type:"choice", q:"On Sundays I love to have a ___.", options:["lie-in","nightmare","snore"], answer:0, explain:"**have a lie-in**." },
        { type:"choice", q:"I was so tired that I ___ in front of the TV.", options:["dropped off","overslept","kept awake"], answer:0, explain:"**drop off**." },
        { type:"choice", q:"My partner ___ so loudly that I can't sleep.", options:["snores","naps","dreams off"], answer:0, explain:"**snore**." },
        { type:"choice", q:"Strong coffee in the evening keeps me ___.", options:["awake","asleep","sleepy"], answer:0, explain:"**keep someone awake**." },
        { type:"choice", q:"He can't sleep at night — he's an ___.", options:["insomniac","exhausted","oversleeper"], answer:0, explain:"**insomniac**." },
        { type:"choice", q:"I had a terrible ___ about falling from a building.", options:["nightmare","nap","lie-in"], answer:0, explain:"**nightmare**." }
      ]},
      { title: "Письмо: додаємо аргументи", intro: "Обери слово.", items: [
        { type:"choice", q:"Lack of sleep affects your mood. What is ___, it makes you ill.", options:["more","else","then"], answer:0, explain:"**What is more,**" },
        { type:"choice", q:"___ from heart problems, poor sleep can cause accidents.", options:["Apart","Besides of","Furthermore"], answer:0, explain:"**Apart from …**" },
        { type:"choice", q:"Not only do teenagers drink more caffeine, ___ they also use phones late.", options:["but","and","so"], answer:0, explain:"**Not only … but also …**" },
        { type:"choice", q:"Many people sleep badly. ___, they are more likely to have health problems.", options:["Furthermore","Although","Despite"], answer:0, explain:"**Furthermore,**" }
      ]}
    ],
    speaking: {
      intro: "Обговори твердження про сон. Погоджуйся чи ні та пояснюй чому.",
      questions: [
        "Are you a heavy sleeper or a light sleeper?",
        "How many hours do you usually sleep? Is it enough?",
        "Do you ever have naps during the day?",
        "What keeps you awake at night?",
        "Do you remember your dreams? Tell me about a strange one.",
        "It is thought that screens before bed are bad for us. Do you agree?",
        "What advice would you give an insomniac?",
        "Is sleep a waste of time? Why/Why not?"
      ],
      phrases: ["It is often said that …", "It is thought / believed that …", "I'm a heavy / light sleeper.", "I usually drop off …", "What keeps me awake is …", "What is more, …", "Apart from …", "In my experience, …"]
    }
  },
  {
    level: "B2", lesson: "4C", title: "B2 · 4C Keep moving",
    rules: [
      { title: "Згода", text: "**I couldn't agree more. / Absolutely. / That makes sense. / I completely agree.**", examples: [ "*I couldn't agree more — sport is essential.*" ] },
      { title: "Часткова згода", text: "**I agree up to a point, but … / That's a fair point, but … / I see your point, but … / I suppose so, although …**", examples: [ "*I see your point, but not everyone can afford a gym.*" ] },
      { title: "Незгода й власна думка", text: "**I'm afraid I disagree. / I completely disagree. / On the other hand, … / As far as I'm concerned, … / From my perspective, … / In my opinion, …**", examples: [ "*As far as I'm concerned, boxing is too dangerous.*" ] }
    ],
    sections: [
      { title: "Згода й незгода", intro: "Обери фразу.", items: [
        { type:"choice", q:"A: Kids should do sport every day. B: I couldn't agree ___!", options:["more","less","much"], answer:0, explain:"**I couldn't agree more** — повна згода." },
        { type:"choice", q:"I agree with you up to a ___, but it's not that simple.", options:["point","moment","place"], answer:0, explain:"**up to a point**." },
        { type:"choice", q:"That's a ___ point, but who will pay for it?", options:["fair","fine","right"], answer:0, explain:"**a fair point**." },
        { type:"choice", q:"As far as I'm ___, gyms should be free.", options:["concerned","concerning","concern"], answer:0, explain:"**As far as I'm concerned**." },
        { type:"choice", q:"Running is great. On the other ___, it's hard on your knees.", options:["hand","side","way"], answer:0, explain:"**On the other hand**." },
        { type:"choice", q:"A: Swimming is the best exercise. B: I ___ so, but not everyone can swim.", options:["suppose","agree","see"], answer:0, explain:"**I suppose so**." },
        { type:"choice", q:"I see your ___, but I still think it's too dangerous.", options:["point","view of","idea"], answer:0, explain:"**I see your point**." },
        { type:"choice", q:"From my ___, team sports are better than going to the gym.", options:["perspective","concern","point"], answer:0, explain:"**From my perspective**." }
      ]},
      { title: "Лексика: фізичні вправи", intro: "Обери слово.", items: [
        { type:"choice", q:"Yoga improves your ___ — you can touch your toes.", options:["flexibility","stamina","strength"], answer:0, explain:"**flexibility**." },
        { type:"choice", q:"Marathon runners need a lot of ___.", options:["stamina","flexibility","incentive"], answer:0, explain:"**stamina** — витривалість." },
        { type:"choice", q:"Lifting weights builds ___.", options:["strength","flexibility","habit"], answer:0, explain:"**strength**." },
        { type:"choice", q:"Swimming is ___ — it's gentle on your joints.", options:["low-impact","high-impact","vigorous"], answer:0, explain:"**low-impact**." },
        { type:"choice", q:"Running fast uphill is ___ exercise.", options:["vigorous","moderate","low"], answer:0, explain:"**vigorous**." }
      ]},
      { title: "Лексика: мотивація", intro: "Впиши слово.", items: [
        { type:"gap", q:"Free sports kit can be a good ___ for teenagers to join a club.", hint:"стимул", answer:["incentive"], explain:"**incentive**." },
        { type:"gap", q:"Training at 6 a.m. every day takes a lot of ___.", hint:"дисципліна", answer:["discipline"], explain:"**discipline**." },
        { type:"gap", q:"Football teaches children ___.", hint:"командна робота", answer:["teamwork"], explain:"**teamwork**." },
        { type:"gap", q:"After a month, going to the gym became a ___.", hint:"звичка", answer:["habit"], explain:"**habit**." },
        { type:"gap", q:"My coach gave me lots of ___ when I wanted to quit.", hint:"підтримка", answer:["encouragement"], explain:"**encouragement**." },
        { type:"gap", q:"Climbing a mountain was a real ___ for me.", hint:"виклик", answer:["challenge"], explain:"**challenge**." },
        { type:"gap", q:"Winning the race gave her a lot of ___.", hint:"впевненість", answer:["confidence"], explain:"**confidence**." }
      ]}
    ],
    speaking: {
      intro: "Проведи коротку дискусію: висловлюй думку, погоджуйся частково або не погоджуйся.",
      questions: [
        "All children should do sport at school at least once a day. Do you agree?",
        "Some sports, like boxing and rugby, are too dangerous and should be banned.",
        "It's the government's duty to provide free gyms for everyone.",
        "What motivates you to exercise? What stops you?",
        "Is it better to exercise alone or in a team?",
        "Which is more important: strength, stamina or flexibility?",
        "Do professional athletes earn too much money?",
        "How can people make exercise a daily habit?"
      ],
      phrases: ["I couldn't agree more.", "That's a fair point, but …", "I see your point, but …", "I agree up to a point.", "On the other hand, …", "As far as I'm concerned, …", "From my perspective, …", "I'm afraid I completely disagree."]
    }
  },
  {
    level: "B2", lesson: "4D", title: "B2 · 4D Ancient traditions",
    rules: [
      { title: "Тоді й тепер", text: "**used to / would + інфінітив** — минулі звички; **Traditionally / In the old days** vs **Nowadays / These days**; **whereas** для контрасту.", examples: [
        "*People would repair things when they broke.*", "*Nowadays we buy new things, whereas in the past we fixed them.*" ] },
      { title: "Причина й наслідок", text: "Причина: **Because …, / Due to + іменник**. Наслідок: **, resulting in … / , which has led to … / As a result, … / Because of this, …**", examples: [
        "*Due to better education, young people have higher ambitions.*", "*People work long hours, which has led to poorer diets.*" ] }
    ],
    sections: [
      { title: "Лексика: фрази про час", intro: "Обери фразу.", items: [
        { type:"choice", q:"Hurry up! Time is ___ out.", options:["running","going","coming"], answer:0, explain:"**time is running out**." },
        { type:"choice", q:"We got to the station just ___ time to catch the train.", options:["in","on","at"], answer:0, explain:"**just in time** — якраз вчасно (впритул)." },
        { type:"choice", q:"Many ancient traditions are now under ___.", options:["threat","danger","risk of"], answer:0, explain:"**under threat**." },
        { type:"choice", q:"We have a small window of ___ to fix the problem.", options:["opportunity","chance","time"], answer:0, explain:"**window of opportunity**." },
        { type:"choice", q:"The storm finally ended — and not a moment too ___.", options:["soon","late","early"], answer:0, explain:"**not a moment too soon**." },
        { type:"choice", q:"We've finished here. It's time to move ___.", options:["on","off","up"], answer:0, explain:"**move on**." }
      ]},
      { title: "Письмо: причина й наслідок", intro: "Обери слово.", items: [
        { type:"choice", q:"___ improvements in education, people have higher ambitions.", options:["Due to","Because","As a result"], answer:0, explain:"**Due to + іменник**." },
        { type:"choice", q:"People work long hours, which has ___ to poorer diets.", options:["led","resulted","caused"], answer:0, explain:"**which has led to**." },
        { type:"choice", q:"Cities have grown, ___ in more job opportunities.", options:["resulting","leading","due"], answer:0, explain:"**resulting in**." },
        { type:"choice", q:"Fast food is easy to get in cities. As a ___, people cook less.", options:["result","effect","cause"], answer:0, explain:"**As a result,**" },
        { type:"choice", q:"___ cities have grown, they offer more work.", options:["Because","Due to","Resulting"], answer:0, explain:"**Because + речення**." }
      ]},
      { title: "Тоді й тепер: впиши слово", intro: "Одне слово.", items: [
        { type:"gap", q:"In the old days, people ___ make their own bread.", hint:"звичка в минулому", answer:["would","used"], explain:"**would / used to**." },
        { type:"gap", q:"___, most people shop in supermarkets.", hint:"нині", answer:["nowadays"], explain:"**Nowadays**." },
        { type:"gap", q:"We buy ready meals, ___ our grandparents cooked everything.", hint:"тоді як", answer:["whereas","while"], explain:"**whereas**." },
        { type:"gap", q:"My family tries to ___ old traditions at Christmas.", hint:"зберігати", answer:["preserve","keep"], explain:"**preserve**." }
      ]}
    ],
    speaking: {
      intro: "Порівняй традиційний і сучасний спосіб життя у твоїй родині чи місті.",
      questions: [
        "What traditions does your family preserve?",
        "How has life changed between your grandparents' generation and yours?",
        "Which old traditions are under threat in your country? Why?",
        "Is our modern-day lifestyle better or worse than in the past?",
        "What would your grandparents do that people don't do nowadays?",
        "Which traditions do you think the next generation will keep?",
        "What do you think is the biggest change caused by technology?",
        "Is there a tradition you would like to bring back?"
      ],
      phrases: ["I would say that my lifestyle is different from …", "Nowadays …, whereas in the past …", "Traditionally / In the old days, …", "They used to / would …", "We still have …, but it's …", "These days, it seems like …", "Our modern-day lifestyle is much more … than …", "Due to …, … / As a result, …"]
    }
  },
  {
    level: "B2", lesson: "5A", title: "B2 · 5A First day!",
    rules: [
      { title: "Past simple — головні події історії", text: "Послідовні події в минулому.", examples: [ "*I arrived, parked the car and went inside.*" ] },
      { title: "Past perfect simple — що сталося ДО", text: "**had + V3** — дія завершилася **раніше** за іншу минулу подію.", examples: [
        "*By the time I noticed him, I'd already met thirty people.*", "*I'd only passed my test the year before.*" ] },
      { title: "Past perfect continuous — що тривало ДО", text: "**had been + V-ing** — дія **тривала** якийсь час до моменту в минулому (часто з for/since).", examples: [
        "*I'd been trying to get a place for ages, so I was excited.*", "*I'd been making small talk for hours and was exhausted.*" ] },
      { title: "Порівняй", text: "Кількість/результат → simple; тривалість/процес → continuous. Дієслова стану — лише simple.", examples: [
        "*She'd written three emails.* — *She'd been writing emails all morning.*", "❌ *I'd been knowing him* → ✅ *I'd known him*" ] }
    ],
    sections: [
      { title: "Граматика: обери форму", intro: "Past simple, past perfect simple чи continuous?", items: [
        { type:"choice", q:"When I got to the office, the meeting ___.", options:["had already started","already started","had been starting"], answer:0, explain:"Сталося до мого приходу → **had already started**." },
        { type:"choice", q:"She was tired because she ___ all night.", options:["had been working","has worked","worked"], answer:0, explain:"Тривала дія до моменту → **had been working**." },
        { type:"choice", q:"I ___ the boss before, so I didn't recognise him.", options:["had never met","had never been meeting","never meet"], answer:0, explain:"Досвід до моменту → **had never met**." },
        { type:"choice", q:"We ___ for an hour when the manager finally arrived.", options:["had been waiting","waited","have waited"], answer:0, explain:"Тривалість до події → **had been waiting**." },
        { type:"choice", q:"By the time I noticed the mistake, I ___ the email to everyone.", options:["had sent","had been sending","have sent"], answer:0, explain:"Завершена дія → **had sent**." },
        { type:"choice", q:"Her eyes were red — she ___.", options:["had been crying","had cried","cried"], answer:0, explain:"Видимий результат тривалої дії → **had been crying**." },
        { type:"choice", q:"I ___ him for years before we worked together.", options:["had known","had been knowing","knew"], answer:0, explain:"**know** — дієслово стану." },
        { type:"choice", q:"I opened the door and ___ a strange room.", options:["saw","had seen","had been seeing"], answer:0, explain:"Послідовні події → **past simple**." }
      ]},
      { title: "Граматика: впиши дієслово", intro: "Past perfect simple або continuous. Скорочення ('d) можна.", items: [
        { type:"gap", q:"I ___ (never / visit) London before my interview.", hint:"never visit", answer:["had never visited","'d never visited","d never visited"], explain:"**had never visited**." },
        { type:"gap", q:"It ___ (snow) all night, so the roads were dangerous.", hint:"snow", answer:["had been snowing","'d been snowing","d been snowing"], explain:"**had been snowing**." },
        { type:"gap", q:"I recognised the film because I ___ (already / see) it.", hint:"already see", answer:["had already seen","'d already seen","d already seen"], explain:"**had already seen**." },
        { type:"gap", q:"He was out of breath because he ___ (run).", hint:"run", answer:["had been running","'d been running","d been running"], explain:"**had been running**." },
        { type:"gap", q:"I felt nervous because I ___ (not / drive) a company car before.", hint:"not drive", answer:["hadn't driven","had not driven"], explain:"**hadn't driven**." }
      ]},
      { title: "Лексика: вирази часу", intro: "Обери вираз.", items: [
        { type:"choice", q:"I'd been looking for a job for ___ — almost a year!", options:["ages","no time","a point"], answer:0, explain:"**for ages**." },
        { type:"choice", q:"She learnt the new software in ___ time.", options:["no","a","some"], answer:0, explain:"**in no time** — дуже швидко." },
        { type:"choice", q:"___ the time I got there, everyone had left.", options:["By","Up","In"], answer:0, explain:"**By the time**." },
        { type:"choice", q:"Up to that ___, everything had gone well.", options:["point","moment of","time of"], answer:0, explain:"**Up to that point**." },
        { type:"choice", q:"I'd been working there for a ___ before I met the CEO.", options:["while","time","ages"], answer:0, explain:"**for a while**." }
      ]},
      { title: "Лексика: вирази з історій", intro: "Обери вираз.", items: [
        { type:"choice", q:"I didn't recognise my famous boss! I wanted the earth to ___ me up.", options:["swallow","eat","take"], answer:0, explain:"**wanted the earth to swallow me up**." },
        { type:"choice", q:"I had some time to ___ before the meeting, so I explored.", options:["kill","spend on","lose"], answer:0, explain:"**time to kill**." },
        { type:"choice", q:"I let curiosity get the ___ of me and opened the door.", options:["better","best","most"], answer:0, explain:"**curiosity got the better of me**." },
        { type:"choice", q:"I decided to take a ___ inside the room.", options:["peek","look at","see"], answer:0, explain:"**take a peek**." },
        { type:"choice", q:"I'd been making small ___ for hours and was exhausted.", options:["talk","chat","conversation"], answer:0, explain:"**small talk**." },
        { type:"choice", q:"I apologised, but he just laughed it ___.", options:["off","out","up"], answer:0, explain:"**laugh it off**." }
      ]}
    ],
    speaking: {
      intro: "Розкажи історію про свій перший день на роботі, в школі чи університеті. Використовуй past perfect.",
      questions: [
        "Tell me about your first day at a new job or school. How did you feel?",
        "Had you prepared for it? What had you been worried about?",
        "Have you ever had an embarrassing moment with someone important?",
        "What's the best way to make a good first impression?",
        "Do you find small talk easy or difficult?",
        "What had you expected before you started your current job or course? Was it true?",
        "Tell a story about a time when everything went wrong.",
        "What advice would you give someone on their first day at work?"
      ],
      phrases: ["I'd been looking forward to it for ages.", "By the time I arrived, …", "I'd never … before.", "Up to that point, …", "I was so embarrassed I wanted the earth to swallow me up.", "I had some time to kill, so …", "In the end, …", "Luckily, he just laughed it off."]
    }
  },
  {
    level: "B2", lesson: "5B", title: "B2 · 5B Change of plan",
    rules: [
      { title: "Плани, які не здійснилися", text: "**was/were going to + V** · **was meant to / was supposed to + V** · **was hoping to / was planning to + V** · **was thinking of / was planning on / was considering + V-ing**", examples: [
        "*I was going to study law, but I chose art.*", "*We were supposed to meet at six, but she forgot.*", "*I was thinking of retraining as a nurse.*" ] },
      { title: "Увага на форму після дієслова", text: "**supposed / meant / hoping / going + to do**, але **thinking of / planning on / considering + -ing**. **was planning to do** = **was planning on doing**.", examples: [
        "❌ *I was considering to resign.* → ✅ *I was considering resigning.*", "❌ *We were supposed to meeting.* → ✅ *supposed to meet*" ] }
    ],
    sections: [
      { title: "Граматика: обери форму", intro: "Інфінітив чи -ing?", items: [
        { type:"choice", q:"I was thinking of ___ a gym, but it's too expensive.", options:["joining","to join","join"], answer:0, explain:"**thinking of + -ing**." },
        { type:"choice", q:"We were supposed ___ at six, but she was late.", options:["to meet","meeting","meet"], answer:0, explain:"**supposed to + V**." },
        { type:"choice", q:"She was considering ___ her job.", options:["leaving","to leave","leave"], answer:0, explain:"**considering + -ing**." },
        { type:"choice", q:"I was planning ___ in, but my friends called.", options:["on staying","on stay","staying"], answer:0, explain:"**planning on + -ing** (або planning to stay)." },
        { type:"choice", q:"I was meant ___ my email this morning, but I forgot.", options:["to check","checking","check"], answer:0, explain:"**meant to + V**." },
        { type:"choice", q:"We were hoping ___ him at the party.", options:["to see","seeing","see"], answer:0, explain:"**hoping to + V**." },
        { type:"choice", q:"I ___ study medicine, but I changed my mind.", options:["was going to","was thinking of","was considering"], answer:0, explain:"**was going to + V**." }
      ]},
      { title: "Граматика: впиши слово", intro: "Одне слово.", items: [
        { type:"gap", q:"I was ___ to call you yesterday, but I didn't have time.", hint:"мав (за планом)", answer:["meant","supposed","going"], explain:"**meant / supposed / going to**." },
        { type:"gap", q:"She was thinking ___ retraining as a teacher.", hint:"1 слово", answer:["of","about"], explain:"**thinking of / about + -ing**." },
        { type:"gap", q:"They were planning ___ moving abroad.", hint:"1 слово", answer:["on"], explain:"**planning on + -ing**." },
        { type:"gap", q:"I wasn't ___ to enjoy the course, but I loved it!", hint:"очікував", answer:["expecting"], explain:"**wasn't expecting to …**" }
      ]},
      { title: "Лексика: робота й кар'єра", intro: "Обери слово.", items: [
        { type:"choice", q:"I ___ out as a waiter and now I own the restaurant.", options:["started","set","switched"], answer:0, explain:"**start out**." },
        { type:"choice", q:"She ___ up her own business at 25.", options:["set","started","took"], answer:0, explain:"**set up**." },
        { type:"choice", q:"He decided to ___ as a nurse after ten years in banking.", options:["retrain","reinvent","advance"], answer:0, explain:"**retrain as**." },
        { type:"choice", q:"Someone who starts their own company is an ___.", options:["entrepreneur","accountant","employee"], answer:0, explain:"**entrepreneur**." },
        { type:"choice", q:"I work ___ — just three days a week.", options:["part-time","full-time","overtime"], answer:0, explain:"**part-time**." },
        { type:"choice", q:"It's never too late to ___ careers.", options:["switch","set","start out"], answer:0, explain:"**switch careers**." },
        { type:"choice", q:"New skills will help you ___ your career.", options:["advance","retrain","reinvent"], answer:0, explain:"**advance your career**." }
      ]},
      { title: "Лексика: сфери роботи", intro: "Впиши сферу.", items: [
        { type:"gap", q:"Farmers work in ___.", hint:"сільське господарство", answer:["agriculture"], explain:"**agriculture**." },
        { type:"gap", q:"Builders work in ___.", hint:"будівництво", answer:["construction"], explain:"**construction**." },
        { type:"gap", q:"She writes for a newspaper — she works in ___.", hint:"журналістика", answer:["journalism"], explain:"**journalism**." },
        { type:"gap", q:"He helps companies solve problems — he works in ___.", hint:"консалтинг", answer:["consultancy","consulting"], explain:"**consultancy**." },
        { type:"gap", q:"She edits books — she works in ___.", hint:"видавництво", answer:["publishing"], explain:"**publishing**." }
      ]}
    ],
    speaking: {
      intro: "Поговори про кар'єрні плани — ті, що змінилися, і ті, що попереду.",
      questions: [
        "What did you want to be when you were a child? What happened to that plan?",
        "Have you ever changed your plans at the last minute? Why?",
        "Would you like a portfolio career with several part-time jobs?",
        "Would you ever retrain for a completely different job?",
        "What are the pros and cons of being an entrepreneur?",
        "Which area of work would you never choose? Why?",
        "Tell me about something you were going to do last year but didn't.",
        "Is it better to stay in one job or to switch often?"
      ],
      phrases: ["I was going to …, but …", "I was supposed to …", "I was thinking of …-ing", "I was planning on …-ing", "I was hoping to …", "In the end, I decided to …", "I started out as …", "I'd love to retrain as …"]
    }
  },
  {
    level: "B2", lesson: "5C", title: "B2 · 5C You're on mute!",
    rules: [
      { title: "Як описати проблему", text: "**I can't get the … to work / working.** · **There's something wrong with …** · **It keeps + -ing.** · **Every time I …, it …** · **The … isn't working.** · **There seems to be a problem with …**", examples: [
        "*I can't get the camera to work.*", "*It keeps freezing.*", "*Every time I share my screen, it crashes.*" ] },
      { title: "Як запропонувати рішення", text: "**Have you tried + -ing?** · **It might be worth + -ing.** · **It sometimes helps if you + V.** · **Maybe you could + V.** · **Why don't you try + -ing?** · **It's worth a try.**", examples: [
        "*Have you tried restarting it?*", "*It might be worth checking your connection.*", "*It sometimes helps if you close other apps.*" ] }
    ],
    sections: [
      { title: "Проблеми й рішення", intro: "Обери слово.", items: [
        { type:"choice", q:"I can't get the microphone ___.", options:["to work","work","worked"], answer:0, explain:"**can't get … to work / working**." },
        { type:"choice", q:"My screen keeps ___.", options:["freezing","to freeze","freeze"], answer:0, explain:"**keep + -ing**." },
        { type:"choice", q:"Have you tried ___ it off and on again?", options:["turning","to turn","turn"], answer:0, explain:"**Have you tried + -ing?**" },
        { type:"choice", q:"It might be ___ checking your Wi-Fi.", options:["worth","good","helpful"], answer:0, explain:"**It might be worth + -ing**." },
        { type:"choice", q:"It sometimes helps if you ___ closer to the router.", options:["move","moving","to move"], answer:0, explain:"**helps if you + V**." },
        { type:"choice", q:"There ___ to be a problem with the sound.", options:["seems","looks","is"], answer:0, explain:"**There seems to be …**" },
        { type:"choice", q:"___ time I try to join, it crashes.", options:["Every","All","Each of"], answer:0, explain:"**Every time I …**" },
        { type:"choice", q:"Why don't you try ___ your phone instead?", options:["using","to use","use"], answer:0, explain:"**try + -ing** — спробувати як варіант." }
      ]},
      { title: "Лексика: відеодзвінки", intro: "Обери слово.", items: [
        { type:"choice", q:"We can't hear you — you're on ___!", options:["mute","echo","delay"], answer:0, explain:"**on mute**." },
        { type:"choice", q:"Your picture isn't moving — it's ___.", options:["frozen","muted","delayed"], answer:0, explain:"**frozen**." },
        { type:"choice", q:"I can hear myself twice — there's an ___.", options:["echo","delay","volume"], answer:0, explain:"**echo**." },
        { type:"choice", q:"Your voice arrives a second late — there's a ___.", options:["delay","echo","link"], answer:0, explain:"**delay**." },
        { type:"choice", q:"I'll put the document in the chat ___.", options:["box","room","window"], answer:0, explain:"**chat box**." },
        { type:"choice", q:"I can't ___ — it says I'm waiting for the host.", options:["get in","get on","get up"], answer:0, explain:"**get in**." },
        { type:"choice", q:"Please ___ yourself so we can hear you.", options:["unmute","mute","freeze"], answer:0, explain:"**unmute**." },
        { type:"choice", q:"Could you turn up the ___? It's very quiet.", options:["volume","echo","host"], answer:0, explain:"**volume**." }
      ]},
      { title: "Впиши слово", intro: "Одне слово.", items: [
        { type:"gap", q:"There's something ___ with my camera.", hint:"1 слово", answer:["wrong"], explain:"**There's something wrong with …**" },
        { type:"gap", q:"Let me ___ my screen so you can see the slides.", hint:"1 слово", answer:["share"], explain:"**share my screen**." },
        { type:"gap", q:"Did you get the ___ for the meeting?", hint:"посилання", answer:["link"], explain:"**link**." },
        { type:"gap", q:"It's worth a ___.", hint:"1 слово", answer:["try"], explain:"**worth a try**." }
      ]}
    ],
    speaking: {
      intro: "Розіграй діалог: у тебе проблема з відеодзвінком або гаджетом, а співрозмовник пропонує рішення.",
      questions: [
        "What problems do you often have with video calls?",
        "Describe a time when technology went wrong at an important moment.",
        "What do you do when your internet connection keeps dropping?",
        "Do you prefer online meetings or face-to-face ones? Why?",
        "What are the rules of good video call behaviour?",
        "Your friend's laptop keeps crashing. Give them advice.",
        "Your microphone isn't working in an online lesson. Explain the problem.",
        "Have you ever said something embarrassing when you thought you were on mute?"
      ],
      phrases: ["I can't get … to work.", "There's something wrong with …", "It keeps …-ing.", "Every time I …, it …", "Have you tried …-ing?", "It might be worth …-ing.", "It sometimes helps if you …", "Maybe you could … / It's worth a try."]
    }
  },
  {
    level: "B2", lesson: "5D", title: "B2 · 5D Are you a team player?",
    rules: [
      { title: ", which … — коментар до всього речення", text: "Невизначальне відносне речення з **which** може оцінювати **всю попередню ситуацію**. Завжди з комою. Часто: **, which was …/, which is …/, which drives me crazy / , which I found …**", examples: [
        "*My old team never did the work until the last minute, which was incredibly frustrating.*", "*We had a group lunch, which was really fun.*", "*He offered everyone a promotion except Dennis, which seemed unfair.*" ] },
      { title: "Не плутай з what і that", text: "Для коментаря до всього речення — тільки **, which**. ❌ *, what was fun* ❌ *, that was fun*", examples: [ "✅ *It rained all day, which was annoying.*" ] }
    ],
    sections: [
      { title: "Граматика: коментар з which", intro: "Обери правильний варіант.", items: [
        { type:"choice", q:"We finished the project early, ___ was a nice surprise.", options:["which","what","that"], answer:0, explain:"Коментар → **, which**." },
        { type:"choice", q:"He's always late, which ___ me crazy.", options:["drives","drive","is driving it"], answer:0, explain:"**which drives me crazy**." },
        { type:"choice", q:"My boss understood, which I didn't ___.", options:["expect","expected it","expecting"], answer:0, explain:"**which I didn't expect**." },
        { type:"choice", q:"We worked online, ___ really difficult because of the time differences.", options:["which was","what was","that was"], answer:0, explain:"**, which was …**" },
        { type:"choice", q:"Which sentence is correct?", options:["I passed the exam, which is a relief.","I passed the exam which, is a relief.","I passed the exam, what is a relief."], answer:0, explain:"Кома перед **which**." }
      ]},
      { title: "Граматика: допиши коментар", intro: "Напиши 2 слова: which + дієслово.", items: [
        { type:"gap", q:"We had pizza together on Fridays, ___ really fun.", hint:"2 слова", answer:["which was"], explain:"**which was**." },
        { type:"gap", q:"My colleague takes my food from the fridge, ___ me crazy.", hint:"2 слова", answer:["which drives"], explain:"**which drives me crazy**." },
        { type:"gap", q:"The worst part of the job is over, ___ quite a relief.", hint:"2 слова", answer:["which is"], explain:"**which is quite a relief**." }
      ]},
      { title: "Лексика: робота в команді", intro: "Обери слово.", items: [
        { type:"choice", q:"I like to ___ ideas off other people.", options:["bounce","throw","share"], answer:0, explain:"**bounce ideas off**." },
        { type:"choice", q:"I'm self-employed, so working alone ___ me.", options:["suits","fits","matches"], answer:0, explain:"**suits me**." },
        { type:"choice", q:"I'm a bit of a ___ — everything has to be just right.", options:["perfectionist","team player","entrepreneur"], answer:0, explain:"**perfectionist**." },
        { type:"choice", q:"In a good team, people support ___ other.", options:["each","one","every"], answer:0, explain:"**support each other**." },
        { type:"choice", q:"My new team gets straight ___ to work.", options:["down","up","on"], answer:0, explain:"**get straight down to work**." },
        { type:"choice", q:"My old team would leave everything until the last ___.", options:["minute","moment","second time"], answer:0, explain:"**until the last minute**." }
      ]}
    ],
    speaking: {
      intro: "Обговори: краще працювати самому чи в команді? Наводь приклади з власного досвіду й коментуй їх з which.",
      questions: [
        "Do you prefer working alone or in a team? Why?",
        "Are you a team player? Give an example.",
        "Describe a good experience of working in a team.",
        "Describe a bad experience of working in a group.",
        "What makes a good team leader?",
        "Are you a bit of a perfectionist? Is that good or bad in a team?",
        "What kind of people do you find hard to work with?",
        "Should schools give more group projects? Why/Why not?"
      ],
      phrases: ["I'm definitely a team player.", "Working alone suits me because …", "I like to bounce ideas off …", "We supported each other, which …", "…, which was incredibly frustrating.", "…, which was really fun.", "I'm a bit of a perfectionist.", "On the plus side, … On the downside, …"]
    }
  },
  {
    level: "B2", lesson: "6A", title: "B2 · 6A Pay attention!",
    rules: [
      { title: "Обов'язок і необхідність", text: "**need to + V** (активно), **need to be + V3** або **need + -ing** (пасивне значення: щось треба зробити).", examples: [
        "*I need to focus.*", "*This essay needs to be rewritten.* = *This essay needs rewriting.*" ] },
      { title: "Дозвіл", text: "**be allowed to + V** · **be permitted to + V** (формально) · **let + sb + V** (без to) · **allow / permit + sb + to + V**", examples: [
        "*We weren't allowed to use phones.*", "*My boss let me leave early.*", "*The school allows students to bring laptops.*" ] },
      { title: "Заборона", text: "**not be allowed to / not be permitted to / be forbidden (to + V / from -ing) / forbid sb to + V / mustn't**", examples: [
        "*Phones are forbidden in the exam room.*", "*Visitors are not permitted to take photos.*" ] },
      { title: "Префікси", text: "**re-** — знову (rewrite); **sub-** — під/нижче (subheading); **mis-** — неправильно (misread); **un- / im-** — не (unrealistic, impatient); **dis-** — протилежна дія (disappear).", examples: [ "*misunderstand, retrain, sub-zero, dishonest, impractical*" ] }
    ],
    sections: [
      { title: "Граматика: обери форму", intro: "Необхідність, заборона чи дозвіл?", items: [
        { type:"choice", q:"My parents ___ me stay up late at weekends.", options:["let","allowed","permitted"], answer:0, explain:"**let + sb + V** без to." },
        { type:"choice", q:"Students ___ to use calculators in the exam.", options:["aren't allowed","don't let","aren't let"], answer:0, explain:"**aren't allowed to**." },
        { type:"choice", q:"This report needs ___ before Friday.", options:["to be checked","to check","be checked"], answer:0, explain:"Пасив → **needs to be checked**." },
        { type:"choice", q:"The car needs ___.", options:["washing","to wash","washed"], answer:0, explain:"**need + -ing** = треба помити." },
        { type:"choice", q:"Smoking is ___ in all public buildings.", options:["forbidden","not let","not allowing"], answer:0, explain:"**is forbidden**." },
        { type:"choice", q:"The company ___ employees to work from home on Fridays.", options:["allows","lets","is allowed"], answer:0, explain:"**allow + sb + to**." },
        { type:"choice", q:"When I was a child, I ___ go out after dark.", options:["wasn't allowed to","didn't let","wasn't let to"], answer:0, explain:"**wasn't allowed to**." },
        { type:"choice", q:"Visitors are not ___ to take photos inside.", options:["permitted","let","forbid"], answer:0, explain:"**not permitted to**." }
      ]},
      { title: "Граматика: впиши слово", intro: "Одне слово.", items: [
        { type:"gap", q:"Our teacher didn't ___ us leave until we finished.", hint:"дозволити", answer:["let"], explain:"**let**." },
        { type:"gap", q:"This text needs to be ___ — it's full of mistakes.", hint:"rewrite (V3)", answer:["rewritten"], explain:"**needs to be rewritten**." },
        { type:"gap", q:"Children are ___ to play football in the courtyard.", hint:"заборонено", answer:["forbidden"], explain:"**forbidden to**." },
        { type:"gap", q:"Are we ___ to bring food into the library?", hint:"мати дозвіл", answer:["allowed","permitted"], explain:"**allowed / permitted to**." }
      ]},
      { title: "Лексика: префікси", intro: "Утвори слово з префіксом.", items: [
        { type:"gap", q:"Sorry, I ___ the question. Can you repeat it?", hint:"misunderstand (минулий)", answer:["misunderstood"], explain:"**misunderstood**." },
        { type:"gap", q:"That plan is completely ___ — we only have a week.", hint:"realistic", answer:["unrealistic"], explain:"**un-** → **unrealistic**." },
        { type:"gap", q:"Don't be so ___ — the bus will come soon.", hint:"patient", answer:["impatient"], explain:"**im-** → **impatient**." },
        { type:"gap", q:"It's ___ to copy someone else's work.", hint:"honest", answer:["dishonest"], explain:"**dis-** → **dishonest**." },
        { type:"gap", q:"I had to ___ my CV three times.", hint:"write again", answer:["rewrite"], explain:"**re-** → **rewrite**." },
        { type:"gap", q:"Temperatures were ___ all week — minus ten!", hint:"below zero", answer:["sub-zero","subzero"], explain:"**sub-zero**." },
        { type:"gap", q:"I ___ the time and missed the train.", hint:"read wrongly (минулий)", answer:["misread"], explain:"**misread**." },
        { type:"gap", q:"White carpets are ___ in a house with dogs.", hint:"practical", answer:["impractical"], explain:"**impractical**." }
      ]},
      { title: "Лексика: увага", intro: "Обери слово.", items: [
        { type:"choice", q:"Turn off your ___ so your phone doesn't keep beeping.", options:["notifications","triggers","distractions"], answer:0, explain:"**notifications**." },
        { type:"choice", q:"I always do the easy jobs first — it's a kind of ___.", options:["procrastination","concentration","motivation"], answer:0, explain:"**procrastination**." },
        { type:"choice", q:"It's hard to ___ and do everything well.", options:["multitask","focus","trigger"], answer:0, explain:"**multitask**." },
        { type:"choice", q:"Boredom is a common ___ for checking social media.", options:["trigger","notification","control"], answer:0, explain:"**trigger**." }
      ]}
    ],
    speaking: {
      intro: "Обговори, як уникати відволікань і бути продуктивним.",
      questions: [
        "What distracts you most when you study or work?",
        "How often do you check your phone? What triggers it?",
        "What rules did you have to follow at school? What weren't you allowed to do?",
        "Should phones be forbidden in classrooms?",
        "What jobs at home need doing at the moment?",
        "Are you good at multitasking?",
        "What do you do when you procrastinate?",
        "What tips would you give someone who can't concentrate?"
      ],
      phrases: ["My biggest distraction is …", "We weren't allowed to …", "Our teachers let us …", "… needs doing / needs to be done.", "I think phones should be …", "One thing that helps me focus is …", "I tend to put off …", "It's impossible to …"]
    }
  },
  {
    level: "B2", lesson: "6B", title: "B2 · 6B Quiet",
    rules: [
      { title: "Непрямі накази, прохання, поради", text: "**tell / ask / order / advise / remind / warn + sb + (not) to + V**", examples: [
        "*'Get back to your desk!'* → *She told me to get back to my desk.*", "*'Could you open the door?'* → *She asked me to open the door.*", "*'Don't work at the weekend.'* → *She advised me not to work at the weekend.*" ] },
      { title: "Інші дієслова непрямої мови", text: "**+ -ing**: deny, regret, admit, suggest · **+ prep + -ing**: apologise for, accuse sb of, insist on · **+ to + V**: refuse, threaten, offer, agree, promise · **+ that**: claim, admit, emphasise, doubt, insist", examples: [
        "*He denied breaking the vase.*", "*She apologised for waking me.*", "*They accused him of lying.*", "*Her manager threatened to sack her.*" ] }
    ],
    sections: [
      { title: "Граматика: перетвори в непряму мову", intro: "Обери правильний варіант.", items: [
        { type:"choice", q:"'Please stop talking.' → She asked me ___ talking.", options:["to stop","stop","stopping"], answer:0, explain:"**asked sb to + V**." },
        { type:"choice", q:"'Don't call him.' → She advised me ___ him.", options:["not to call","to not calling","don't call"], answer:0, explain:"**advised sb not to + V**." },
        { type:"choice", q:"'Wait here!' → The officer ___ me to wait.", options:["ordered","said","suggested"], answer:0, explain:"**ordered sb to**." },
        { type:"choice", q:"'I didn't break it!' → He denied ___ it.", options:["breaking","to break","that break"], answer:0, explain:"**deny + -ing**." },
        { type:"choice", q:"'Sorry I woke you.' → She apologised ___ me.", options:["for waking","to wake","waking"], answer:0, explain:"**apologise for + -ing**." },
        { type:"choice", q:"'You lied!' → They accused him ___.", options:["of lying","to lie","for lying"], answer:0, explain:"**accuse sb of + -ing**." },
        { type:"choice", q:"'I'll sack you!' → Her manager threatened ___ her.", options:["to sack","sacking","of sacking"], answer:0, explain:"**threaten to + V**." },
        { type:"choice", q:"'Don't forget to bring your passport.' → He reminded me ___ my passport.", options:["to bring","bringing","of bringing"], answer:0, explain:"**remind sb to + V**." }
      ]},
      { title: "Граматика: впиши", intro: "Напиши 2–3 слова.", items: [
        { type:"gap", q:"'Go home early.' → The doctor told him ___ early.", hint:"2 слова", answer:["to go home"], explain:"**told him to go home**." },
        { type:"gap", q:"'Arrive by nine.' → She advised her ___ by nine.", hint:"2 слова", answer:["to arrive"], explain:"**advised her to arrive**." },
        { type:"gap", q:"'I wasted so much time.' → I regret ___ so much time.", hint:"1 слово", answer:["wasting"], explain:"**regret + -ing**." },
        { type:"gap", q:"'You can't work from home.' → She refused ___ me work from home.", hint:"2 слова", answer:["to let"], explain:"**refused to let**." }
      ]},
      { title: "Лексика: дієслова непрямої мови", intro: "Обери дієслово.", items: [
        { type:"choice", q:"'Yes, OK, it was me who ate the cake.' → He ___ eating the cake.", options:["admitted","denied","threatened"], answer:0, explain:"**admit**." },
        { type:"choice", q:"'Why don't we work in the café?' → She ___ working in the café.", options:["suggested","insisted","claimed"], answer:0, explain:"**suggest + -ing**." },
        { type:"choice", q:"'I'm the best player in the team.' → He ___ to be the best player.", options:["claimed","apologised","reminded"], answer:0, explain:"**claim**." },
        { type:"choice", q:"'Practice is REALLY important.' → She ___ the importance of practice.", options:["emphasised","denied","doubted"], answer:0, explain:"**emphasise**." },
        { type:"choice", q:"'I'm not sure he'll come.' → She ___ that he would come.", options:["doubted","insisted","admitted"], answer:0, explain:"**doubt**." },
        { type:"choice", q:"'I'll pay — no, really, I'll pay!' → He ___ on paying.", options:["insisted","suggested","refused"], answer:0, explain:"**insist on + -ing**." }
      ]},
      { title: "Лексика: інтроверти", intro: "Обери слово.", items: [
        { type:"choice", q:"Introverts often need time alone to ___.", options:["recharge","remind","refuse"], answer:0, explain:"**recharge**." },
        { type:"choice", q:"There are no walls in our office — it's ___.", options:["open-plan","team-building","public"], answer:0, explain:"**open-plan office**." },
        { type:"choice", q:"Being quiet doesn't always mean being ___.", options:["shy","loud","outgoing"], answer:0, explain:"**shy**." },
        { type:"choice", q:"Someone who loves parties and talking is an ___.", options:["extrovert","introvert","insomniac"], answer:0, explain:"**extrovert**." }
      ]}
    ],
    speaking: {
      intro: "Поговори про інтровертів і екстравертів. Перекажи, що тобі колись казали або радили, — в непрямій мові.",
      questions: [
        "Are you more of an introvert or an extrovert?",
        "Do you prefer working in an open-plan office or a quiet room?",
        "What do you think of team-building activities?",
        "What's the best advice anyone has ever given you? Report it.",
        "Has a teacher or boss ever told you to do something you didn't want to do?",
        "Have you ever apologised for something you didn't do?",
        "Do schools and workplaces favour extroverts? Why?",
        "How do you recharge after a busy day?"
      ],
      phrases: ["I'd say I'm quite introverted / extroverted.", "My teacher once told me to …", "My parents always advised me not to …", "She asked me to …", "He insisted on …-ing.", "I regret …-ing.", "I need time alone to recharge.", "It depends on the situation."]
    }
  },
  {
    level: "B2", lesson: "6C", title: "B2 · 6C Here's my advice",
    rules: [
      { title: "Як попросити поради", text: "**Can I ask your advice about …? · What would you advise me to do? · What would you recommend? · If you were me, what would you do? · Do you think I should …?**", examples: [ "*What would you advise me to do?*" ] },
      { title: "Як порадити тактовно", text: "Пом'якшуємо: **Have you considered + -ing? · It might be a good idea to … · You ought to … · If I were you, I'd … · I might be wrong, but … · Don't take this the wrong way, but … · Don't get me wrong, but … · To be honest, …**", examples: [
        "*Don't take this the wrong way, but you spend a lot on clothes.*", "*Have you considered getting some guitar lessons?*", "*If I were you, I'd stay at university.*" ] }
    ],
    sections: [
      { title: "Порада: обери слово", intro: "Обери правильний варіант.", items: [
        { type:"choice", q:"Have you considered ___ to him?", options:["writing","to write","write"], answer:0, explain:"**considered + -ing**." },
        { type:"choice", q:"If I ___ you, I'd talk to your manager.", options:["were","am","would be"], answer:0, explain:"**If I were you**." },
        { type:"choice", q:"Don't take this the wrong ___, but you're always late.", options:["way","idea","side"], answer:0, explain:"**Don't take this the wrong way, but …**" },
        { type:"choice", q:"You ___ to listen to your parents.", options:["ought","should","might"], answer:0, explain:"**ought to**." },
        { type:"choice", q:"It might be a good ___ to save some money.", options:["idea","advice","point"], answer:0, explain:"**a good idea to**." },
        { type:"choice", q:"What would you ___ me to do?", options:["advise","advice","recommend me"], answer:0, explain:"Дієслово → **advise**." },
        { type:"choice", q:"To be ___, I don't think it's a good plan.", options:["honest","true","sincere of"], answer:0, explain:"**To be honest**." },
        { type:"choice", q:"Can I ask your ___ about something?", options:["advice","advise","advices"], answer:0, explain:"Іменник → **advice** (незлічуване)." }
      ]},
      { title: "Лексика: get і take", intro: "Обери дієслово.", items: [
        { type:"choice", q:"Don't ___ it personally — he's rude to everyone.", options:["take","get","make"], answer:0, explain:"**take it personally**." },
        { type:"choice", q:"I'd love to ___ involved in the charity project.", options:["get","take","make"], answer:0, explain:"**get involved**." },
        { type:"choice", q:"Go to the cinema — it'll ___ your mind off the exam.", options:["take","get","put"], answer:0, explain:"**take your mind off**." },
        { type:"choice", q:"I can't ___ through to my son — he never listens.", options:["get","take","go"], answer:0, explain:"**get through to**." },
        { type:"choice", q:"Talk to me. It's good to ___ things off your chest.", options:["get","take","put"], answer:0, explain:"**get something off your chest**." },
        { type:"choice", q:"I didn't reply, but he still didn't ___ the message.", options:["get","take","have"], answer:0, explain:"**get the message**." },
        { type:"choice", q:"He never ___ advice from anyone.", options:["takes","gets","makes"], answer:0, explain:"**take advice**." }
      ]},
      { title: "Впиши слово", intro: "Одне слово.", items: [
        { type:"gap", q:"Don't get me ___, but I think you need more practice.", hint:"1 слово", answer:["wrong"], explain:"**Don't get me wrong, but …**" },
        { type:"gap", q:"I ___ be wrong, but I think it's too expensive.", hint:"можливо", answer:["might","may","could"], explain:"**I might be wrong, but …**" },
        { type:"gap", q:"What would you ___ in my situation?", hint:"рекомендувати", answer:["recommend","do"], explain:"**recommend**." },
        { type:"gap", q:"Take your ___ — there's no rush.", hint:"1 слово", answer:["time"], explain:"**take your time**." }
      ]}
    ],
    speaking: {
      intro: "Розіграй ситуацію: друг просить поради. Порадь тактовно, не ображаючи.",
      questions: [
        "Your friend wants to quit university to play in a band, but isn't very good. What do you say?",
        "Your friend needs a new car but spends all their money on clothes. Advise them.",
        "A colleague is always late for meetings. How would you tell them?",
        "Who do you usually ask for advice? Why?",
        "What's the worst advice you've ever been given?",
        "Do you find it easy to take advice?",
        "Is it better to be honest or kind when giving advice?",
        "What helps you take your mind off stress?"
      ],
      phrases: ["Can I ask your advice about …?", "What would you advise me to do?", "Have you considered …-ing?", "It might be a good idea to …", "If I were you, I'd …", "Don't take this the wrong way, but …", "I might be wrong, but …", "To be honest, …"]
    }
  },
  {
    level: "B2", lesson: "6D", title: "B2 · 6D Would I lie to you?",
    rules: [
      { title: "Фрази, щоб виграти час", text: "Коли треба подумати або не хочеш відповідати одразу: **Let me think. · That's a good / interesting question. · That's a good point. · I'll have to think about this. · I'm just trying to remember. · That's a difficult question for me to answer.**", examples: [
        "*A: When did it happen? B: Let me think … I'm just trying to remember. It was 2011.*" ] }
    ],
    sections: [
      { title: "Фрази-заповнювачі", intro: "Обери фразу.", items: [
        { type:"choice", q:"A: What year was it? B: Hmm, I'm just trying to ___.", options:["remember","think","answer"], answer:0, explain:"**I'm just trying to remember.**" },
        { type:"choice", q:"That's a ___ question for me to answer.", options:["difficult","hard to","difficulty"], answer:0, explain:"**That's a difficult question for me to answer.**" },
        { type:"choice", q:"Let me ___.", options:["think","thinking","to think"], answer:0, explain:"**Let me think.**" },
        { type:"choice", q:"I'll have to ___ about this.", options:["think","thinking","thought"], answer:0, explain:"**I'll have to think about this.**" },
        { type:"choice", q:"A: Why didn't you tell anyone? B: That's an ___ question!", options:["interesting","interested","interest"], answer:0, explain:"**That's an interesting question.**" },
        { type:"choice", q:"Why do people use these phrases?", options:["to gain time while thinking","to end the conversation","to show they're angry"], answer:0, explain:"Щоб **виграти час**, поки думаєш." }
      ]},
      { title: "Лексика: правда чи брехня", intro: "Обери слово.", items: [
        { type:"choice", q:"Her story was so ___ that everybody believed it.", options:["convincing","suspicious","true"], answer:0, explain:"**convincing**." },
        { type:"choice", q:"Did that really happen, or did you ___ it up?", options:["make","do","take"], answer:0, explain:"**make up**." },
        { type:"choice", q:"He was smiling too much — his face gave him ___.", options:["away","up","off"], answer:0, explain:"**give someone away**." },
        { type:"choice", q:"I think she's telling the ___.", options:["truth","true","lie"], answer:0, explain:"**tell the truth**." },
        { type:"choice", q:"Something about his answer sounds ___.", options:["suspicious","convinced","honest"], answer:0, explain:"**suspicious**." }
      ]},
      { title: "Впиши слово", intro: "Одне слово.", items: [
        { type:"gap", q:"Would I ___ to you?", hint:"брехати", answer:["lie"], explain:"**lie to someone**." },
        { type:"gap", q:"That's a good ___. I hadn't thought of that.", hint:"1 слово", answer:["point"], explain:"**That's a good point.**" },
        { type:"gap", q:"One ___ on the show told a story about Pelé.", hint:"учасник шоу", answer:["panellist","panelist"], explain:"**panellist**." }
      ]}
    ],
    speaking: {
      intro: "Зіграй у «Would I lie to you?»: розкажи історію (правдиву чи вигадану). Співрозмовник ставить питання й вгадує. Коли треба подумати — використовуй фрази-заповнювачі.",
      questions: [
        "Tell a story about meeting someone famous — true or false?",
        "Tell a story about the strangest thing you have ever eaten.",
        "Tell a story about a time you got lost.",
        "Tell a story about an unusual talent or hobby you have.",
        "Tell a story about the most embarrassing moment of your life.",
        "Are you good at telling when someone is lying? How?",
        "Is it ever OK to lie? When?",
        "What gives people away when they're lying?"
      ],
      phrases: ["Let me think.", "That's a good question.", "That's an interesting question.", "I'll have to think about this.", "I'm just trying to remember.", "That's a difficult question for me to answer.", "That sounds a bit suspicious …", "I think you're telling the truth / making it up."]
    }
  }
);
