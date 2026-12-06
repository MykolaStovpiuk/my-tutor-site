/* ==================================================================
   ПОВТОРЕННЯ УРОКІВ — SPEAKOUT B2 (3rd edition), уроки 1A–8D
   Додаються до загального списку LESSON_REVIEWS (assets/lesson-reviews.js).
   Уроки B2 1B і 3D лежать у assets/lesson-reviews.js.
   Назва уроку в кабінеті: «B2 Lesson 2A» → знайдеться B2 2A.
================================================================== */
LESSON_REVIEWS.push(
  {
    level: "B2",
    lesson: "1A",
    title: "B2 · 1A My ID",
    rules: [
      { title: "Present perfect simple — результат, кількість", text: "**have/has + V3**. Фокус на **результаті** або на тому, **скільки** разів/штук. Також зі станами (know, love, be).", examples: ["*We've had some really interesting replies.* (результат)", "*I've lived in lots of different places.* (скільки місць?)", "*I've known her since school.* (know — дієслово стану)"] },
      { title: "Present perfect continuous — сама дія, тривалість", text: "**have/has been + V-ing**. Фокус на **процесі**, часто незавершеному; відповідає на **How long?** (for / since).", examples: ["*We've been interviewing people on the street.*", "*I've been living in the UK for over five years.*", "*You're out of breath! Have you been running?* (видимий результат дії)"] },
      { title: "Порівняй", text: "Завершена дія → simple; незавершений процес → continuous.", examples: ["*I've learnt that hard work pays off.* (висновок, готово)", "*I've been learning Dutch, but it's really hard.* (ще вчу)", "❌ *I've been knowing him for years.* → ✅ *I've known him for years.*"] },
      { title: "Суфікси прикметників", text: "Від іменників і дієслів: **-ed** (relaxed), **-ic** (optimistic), **-ous** (generous), **-able** (reliable), **-ful** (helpful), **-al** (practical).", examples: ["*rely → reliable*, *think → thoughtful*, *talent → talented*, *art → artistic*"] }
    ],
    sections: [
      {
        title: "Граматика: simple чи continuous?",
        intro: "Обери правильну форму.",
        items: [
          { type: "choice", q: "I ___ three books this month.", options: ["'ve read", "'ve been reading"], answer: 0, explain: "Скільки? → **simple**." },
          { type: "choice", q: "Sorry I'm late. ___ long?", options: ["Have you been waiting", "Have you waited"], answer: 0, explain: "Тривала дія, How long → **continuous**." },
          { type: "choice", q: "We ___ each other since university.", options: ["'ve been knowing", "'ve known"], answer: 1, explain: "**know** — дієслово стану." },
          { type: "choice", q: "Your hands are covered in paint! What ___?", options: ["have you been doing", "have you done"], answer: 0, explain: "Видимий результат процесу → **continuous**." },
          { type: "choice", q: "She ___ for the same company for ten years and she still loves it.", options: ["'s worked", "'s been working"], answer: 1, explain: "How long + досі триває → краще **continuous** (simple теж можливий з work/live)." },
          { type: "choice", q: "Oh no, I ___ my phone at home!", options: ["'ve left", "'ve been leaving"], answer: 0, explain: "Завершена дія з результатом → **simple**." },
          { type: "choice", q: "How many countries ___ to?", options: ["have you been", "have you been going"], answer: 0, explain: "How many? → **simple**." },
          { type: "choice", q: "I ___ Japanese for two years, but I still can't read much.", options: ["'ve been learning", "'ve learnt"], answer: 0, explain: "Незавершений процес → **continuous**." }
        ]
      },
      {
        title: "Граматика: постав дієслово",
        intro: "Present perfect simple або continuous. Скорочення ('ve, 's) можна.",
        items: [
          { type: "gap", q: "I ___ (design) websites for over seven years.", hint: "design", answer: ["have been designing", "'ve been designing", "ve been designing"], explain: "How long → **have been designing**." },
          { type: "gap", q: "She ___ (win) two awards for her work.", hint: "win", answer: ["has won", "'s won", "s won"], explain: "Скільки? → **has won**." },
          { type: "gap", q: "How long ___ you ___ (live) here?", hint: "2 слова: have … ?", answer: ["have been living", "have lived"], explain: "**have you been living / have you lived** — обидва можливі." },
          { type: "gap", q: "I ___ (always / be) quite stubborn.", hint: "always be", answer: ["have always been", "'ve always been", "ve always been"], explain: "Стан → **have always been**." },
          { type: "gap", q: "He looks exhausted — he ___ (work) all night.", hint: "work", answer: ["has been working", "'s been working", "s been working"], explain: "Видимий результат → **has been working**." },
          { type: "gap", q: "I ___ (never / try) rock climbing.", hint: "never try", answer: ["have never tried", "'ve never tried", "ve never tried"], explain: "Досвід → **have never tried**." }
        ]
      },
      {
        title: "Лексика: який він/вона?",
        intro: "Обери прикметник.",
        items: [
          { type: "choice", q: "Lena talks to everyone and makes friends easily. She's ___.", options: ["curious", "stubborn", "outgoing"], answer: 2, explain: "**outgoing**." },
          { type: "choice", q: "Tom never does what his teachers say. He's ___.", options: ["reliable", "rebellious", "thoughtful"], answer: 1, explain: "**rebellious**." },
          { type: "choice", q: "Once Dad decides something, nothing will change his mind. He's ___.", options: ["ambitious", "cheerful", "stubborn"], answer: 2, explain: "**stubborn**." },
          { type: "choice", q: "My cousin disagrees with everything I say. He's so ___.", options: ["generous", "argumentative", "adventurous"], answer: 1, explain: "**argumentative**." },
          { type: "choice", q: "Kate wants to try bungee jumping and dive with sharks. She's ___.", options: ["pessimistic", "emotional", "adventurous"], answer: 2, explain: "**adventurous**." },
          { type: "choice", q: "Mia wants to run her own company before she's 30. She's ___.", options: ["likeable", "relaxed", "ambitious"], answer: 2, explain: "**ambitious**." },
          { type: "choice", q: "My grandad asks questions about everything. He's very ___.", options: ["curious", "grumpy", "practical"], answer: 0, explain: "**curious**." }
        ]
      },
      {
        title: "Лексика: суфікси",
        intro: "Утвори прикметник від слова в дужках.",
        items: [
          { type: "gap", q: "Our old car is very ___. It has never broken down.", hint: "rely", answer: ["reliable"], explain: "**reliable**." },
          { type: "gap", q: "Don't be so ___! I'm sure we'll find a solution.", hint: "pessimist", answer: ["pessimistic"], explain: "**pessimistic**." },
          { type: "gap", q: "It was very ___ of you to bring me flowers.", hint: "thought", answer: ["thoughtful"], explain: "**thoughtful**." },
          { type: "gap", q: "She's a very ___ singer.", hint: "talent", answer: ["talented"], explain: "**talented**." },
          { type: "gap", q: "He gave half his salary to charity — he's incredibly ___.", hint: "generosity", answer: ["generous"], explain: "**generous**." },
          { type: "gap", q: "After a week by the sea I felt calm and ___.", hint: "relax", answer: ["relaxed"], explain: "**relaxed**." },
          { type: "gap", q: "We need an ___ teacher for this group.", hint: "experience", answer: ["experienced"], explain: "**experienced**." },
          { type: "gap", q: "Is that a ___ plan? We only have two days.", hint: "real", answer: ["realistic"], explain: "**realistic**." }
        ]
      },
      {
        title: "Письмо: фрази для блогу",
        intro: "Обери початок, що підходить.",
        items: [
          { type: "choice", q: "___ getting together with a big group of friends.", options: ["I love nothing more than", "I would say that", "In my work, I'm very"], answer: 0, explain: "**I love nothing more than** + -ing." },
          { type: "choice", q: "___ working late at night to get the job done.", options: ["Recently I've taken up", "You will often find me", "I would like to think"], answer: 1, explain: "**You will often find me** + -ing." },
          { type: "choice", q: "___ that I'm cheerful and friendly.", options: ["You will often find me", "I would like to think", "I love nothing more"], answer: 1, explain: "**I would like to think that …**" },
          { type: "choice", q: "Recently I've ___ skateboarding and I'm really enjoying it.", options: ["taken up", "taken on", "taken off"], answer: 0, explain: "**take up** — почати нове хобі." }
        ]
      }
    ],
    speaking: { intro: "Відповідай уголос 1–2 хвилини. Використовуй present perfect simple і continuous та прикметники характеру.", questions: ["How would you usually describe yourself to someone you've never met?", "What has shaped your personality the most: family, language, where you live or your experiences?", "Do you feel your personality changes when you speak a different language?", "What have you been doing recently that you're proud of?", "How long have you been learning English, and what has helped you most?", "Which family member are you most similar to? In what ways?", "Are you more ambitious or more relaxed about work and studies?", "What new hobby have you taken up recently — or would like to?"], phrases: ["I would say that I'm …", "I would like to think that …", "In my personal life, …", "In my work, I'm very …", "I love nothing more than …", "You will often find me …", "Recently I've taken up …", "I've been … for … years", "I get that from my mum/dad."] }
  },
  {
    level: "B2",
    lesson: "1C",
    title: "B2 · 1C I'd much rather …",
    rules: [
      { title: "Вподобання та антипатії", text: "Після **I'm into / passionate about / keen on / a big fan of** — іменник або **-ing**.", examples: ["*I'm really into trying local food.*", "*I'm not keen on museums.*", "*What I love about Lagos is the street life.* / *The thing I like about … is …*"] },
      { title: "Вибір між варіантами: I'd prefer / I'd rather", text: "**I'd prefer + to do**, але **I'd rather + do** (без to). Порівняння: **I'd rather do A than do B**, **I'd prefer to do A rather than do B**.", examples: ["*I'd prefer to go to a park.*", "*I'd rather go to the beach than go shopping.*", "❌ *I'd rather to go* → ✅ *I'd rather go*"] },
      { title: "Компроміс", text: "**I'd be happy to …, but …** — погоджуємося частково.", examples: ["*I'd be happy to go to the museum, but maybe not for more than a couple of hours.*"] },
      { title: "Прикметник + прийменник", text: "Запам'ятовуй разом: **fond of, terrified of, fed up of/with, nervous about, passionate about, keen on, thrilled by/with, into**.", examples: ["*I'm terrified of heights.* — *She's thrilled by the news.*"] }
    ],
    sections: [
      {
        title: "Граматика: rather чи prefer?",
        intro: "Обери правильний варіант.",
        items: [
          { type: "choice", q: "I'd ___ stay at home tonight.", options: ["rather", "prefer"], answer: 0, explain: "**I'd rather + інфінітив без to**." },
          { type: "choice", q: "I'd prefer ___ a taxi.", options: ["take", "to take"], answer: 1, explain: "**I'd prefer to do**." },
          { type: "choice", q: "I'd much rather walk ___ take the bus.", options: ["from", "than", "to"], answer: 1, explain: "**rather A than B**." },
          { type: "choice", q: "I'd rather ___ to the market.", options: ["going", "to go", "go"], answer: 2, explain: "**rather go**." },
          { type: "choice", q: "___ I love about this city is the food.", options: ["What", "That", "Which"], answer: 0, explain: "**What I love about … is …**" },
          { type: "choice", q: "I'd be happy ___ there, but not all day.", options: ["to go", "go", "going"], answer: 0, explain: "**I'd be happy to do**." },
          { type: "choice", q: "I'm not a big ___ of shopping.", options: ["fan", "lover", "keen"], answer: 0, explain: "**a big fan of**." }
        ]
      },
      {
        title: "Лексика: прийменник після прикметника",
        intro: "Впиши прийменник.",
        items: [
          { type: "gap", q: "I'm terrified ___ the traffic in big cities.", hint: "1 слово", answer: ["of"], explain: "**terrified of**." },
          { type: "gap", q: "She's really passionate ___ photography.", hint: "1 слово", answer: ["about"], explain: "**passionate about**." },
          { type: "gap", q: "I'm not very keen ___ spicy food.", hint: "1 слово", answer: ["on"], explain: "**keen on**." },
          { type: "gap", q: "We were thrilled ___ the view from the top.", hint: "1 слово", answer: ["by", "with"], explain: "**thrilled by / with**." },
          { type: "gap", q: "I'm fed up ___ queuing everywhere!", hint: "1 слово", answer: ["of", "with"], explain: "**fed up of / with**." },
          { type: "gap", q: "My grandad is very fond ___ old films.", hint: "1 слово", answer: ["of"], explain: "**fond of**." },
          { type: "gap", q: "I always get nervous ___ flying.", hint: "1 слово", answer: ["about"], explain: "**nervous about**." },
          { type: "gap", q: "My brother is really ___ surfing at the moment.", hint: "1 слово", answer: ["into"], explain: "**be into**." }
        ]
      },
      {
        title: "Як висловити вподобання",
        intro: "Обери фразу, що підходить за змістом.",
        items: [
          { type: "choice", q: "A: Shall we go shopping? B: Hmm, ___ go to the park and wander about.", options: ["I'd rather", "I'm fed up of", "I'm keen on"], answer: 0, explain: "Інший варіант → **I'd rather**." },
          { type: "choice", q: "A: Do you want to see the museum? B: ___ go, but just for an hour.", options: ["I'd rather not to", "I'm terrified to", "I'd be happy to"], answer: 2, explain: "Компроміс → **I'd be happy to …, but …**" },
          { type: "choice", q: "___ really like doing on holiday is surfing.", options: ["The thing", "What I", "I'd rather"], answer: 1, explain: "**What I really like doing is …**" },
          { type: "choice", q: "A: Boat ride? B: No, thanks. I ___ water — I can't swim!", options: ["'m passionate about", "'m terrified of", "'d prefer"], answer: 1, explain: "**terrified of**." },
          { type: "choice", q: "The ___ I love about Lviv is its cafés.", options: ["thing", "fan", "what"], answer: 0, explain: "**The thing I love about … is …**" }
        ]
      },
      {
        title: "Виправ помилку",
        intro: "Обери правильне речення.",
        items: [
          { type: "choice", q: "Which is correct?", options: ["I'd rather to stay here.", "I'd rather staying here.", "I'd rather stay here."], answer: 2, explain: "**rather + do**." },
          { type: "choice", q: "Which is correct?", options: ["I'd prefer to go home now.", "I'd prefer go home now.", "I'd prefer going home now."], answer: 0, explain: "**I'd prefer to do** (для конкретної ситуації)." },
          { type: "choice", q: "Which is correct?", options: ["I'm keen on jazz.", "I'm keen about jazz.", "I'm keen of jazz."], answer: 0, explain: "**keen on**." },
          { type: "choice", q: "Which is correct?", options: ["I'm really into cooking.", "I'm really into cook.", "I'm really into to cook."], answer: 0, explain: "**into + -ing**." }
        ]
      }
    ],
    speaking: { intro: "Уяви, що ти з другом маєш вільний день у новому місті. Обговоріть варіанти й дійдіть згоди. Відповідай уголос.", questions: ["What are you really into at the moment?", "What kinds of activities are you not very keen on when you travel?", "Would you rather visit museums or wander around the streets? Why?", "What do you love about your city? What are you fed up of?", "Is there anything you're terrified of? How do you deal with it?", "Plan a perfect day in your town for a visitor. What would you recommend?", "Would you prefer to travel alone or with a group?", "When was the last time you were thrilled by something?"], phrases: ["I'm really into … / I'm passionate about …", "I'm (not) keen on …", "I'm not a big fan of …", "What I love about … is …", "The thing I like about … is …", "I'd prefer to … because …", "I'd much rather … than …", "I'd be happy to …, but …"] }
  },
  {
    level: "B2",
    lesson: "1D",
    title: "B2 · 1D Personality",
    rules: [
      { title: "while / whereas / whilst — протиставлення", text: "Поєднують дві **контрастні** ідеї в одному реченні. **whilst** — більш формальне (британське). Можуть стояти на початку або в середині речення; ставимо кому.", examples: ["*I'm always well prepared, whereas my sister is very disorganised.*", "*While I enjoy going to parties, I don't enjoy talking to new people.*", "*Whilst I like routine, I'm happy to make last-minute changes.*"] },
      { title: "Порівняй з but / although", text: "**whereas** порівнює дві різні речі/людей; **while / whilst** — і контраст, і «хоча». **but** — розмовне, стоїть лише в середині.", examples: ["*My brother loves maths, whereas I prefer languages.*", "*While it's a small town, it has great cafés.* (= although)"] }
    ],
    sections: [
      {
        title: "Граматика: з'єднай ідеї",
        intro: "Обери слово, що підходить.",
        items: [
          { type: "choice", q: "___ I'm usually in a good mood, I sometimes get stressed easily.", options: ["While", "Because", "Despite"], answer: 0, explain: "Контраст на початку → **While**." },
          { type: "choice", q: "My dad is very calm, ___ my mum gets angry quickly.", options: ["so", "whereas", "because"], answer: 1, explain: "Порівняння двох людей → **whereas**." },
          { type: "choice", q: "___ I'm interested in people, I'm not good at listening to their problems.", options: ["Whilst", "Whereas I", "As"], answer: 0, explain: "**Whilst** — формальне «хоча»." },
          { type: "choice", q: "I like to follow a schedule, ___ I'm also happy to change plans.", options: ["so that", "while", "therefore"], answer: 1, explain: "**while** — контраст." },
          { type: "choice", q: "Introverts recharge alone, ___ extroverts get energy from people.", options: ["although of", "in spite", "whereas"], answer: 2, explain: "**whereas**." },
          { type: "choice", q: "Which word is the most formal?", options: ["while", "but", "whilst"], answer: 2, explain: "**whilst** — найформальніше." }
        ]
      },
      {
        title: "Граматика: з'єднай два речення",
        intro: "Впиши одне слово: while, whereas або whilst (усі можливі — обери будь-яке).",
        items: [
          { type: "gap", q: "I'm good at planning, ___ I'm not good at organising other people.", hint: "1 слово", answer: ["whereas", "while", "whilst"], explain: "**whereas / while / whilst**." },
          { type: "gap", q: "___ I feel comfortable around people, I don't like being the centre of attention.", hint: "1 слово", answer: ["while", "whilst", "whereas"], explain: "**While / Whilst / Whereas**." },
          { type: "gap", q: "She's very direct at work, ___ at home she's quite gentle.", hint: "1 слово", answer: ["whereas", "while", "whilst"], explain: "Контраст двох ситуацій." }
        ]
      },
      {
        title: "Лексика: характер",
        intro: "Обери прикметник.",
        items: [
          { type: "choice", q: "Camille is really ___ — she's always laughing and full of life.", options: ["grumpy", "committed", "bubbly"], answer: 2, explain: "**bubbly**." },
          { type: "choice", q: "Ali is very ___ to his job — he takes it very seriously.", options: ["committed", "laid-back", "welcoming"], answer: 0, explain: "**committed to**." },
          { type: "choice", q: "I worry about everything. I'd love to be more ___.", options: ["happy-go-lucky", "argumentative", "compassionate"], answer: 0, explain: "**happy-go-lucky**." },
          { type: "choice", q: "Don't be so ___! Smile a bit!", options: ["grumpy", "enthusiastic", "positive"], answer: 0, explain: "**grumpy**." },
          { type: "choice", q: "Everyone was very ___ to the new club members.", options: ["direct", "welcoming", "stubborn"], answer: 1, explain: "**welcoming to**." },
          { type: "choice", q: "She's always ___ when I suggest something new.", options: ["grumpy", "lacking", "enthusiastic"], answer: 2, explain: "**enthusiastic**." },
          { type: "choice", q: "I'm a ___ person — I love meeting people.", options: ["party", "social", "people"], answer: 2, explain: "**a people person**." },
          { type: "choice", q: "A good nurse is kind and ___.", options: ["rebellious", "compassionate", "grumpy"], answer: 1, explain: "**compassionate** — співчутливий." }
        ]
      },
      {
        title: "Рекомендаційний лист",
        intro: "Впиши слово.",
        items: [
          { type: "gap", q: "I am writing to ___ Anna Kovalenko for the position of team leader.", hint: "1 слово", answer: ["recommend"], explain: "**I am writing to recommend …**" },
          { type: "gap", q: "I have ___ her for the past eight years.", hint: "1 слово", answer: ["known"], explain: "**I have known …**" },
          { type: "gap", q: "She has excellent communication ___.", hint: "1 слово", answer: ["skills"], explain: "**communication skills**." },
          { type: "gap", q: "I recommend him without ___.", hint: "1 слово", answer: ["hesitation"], explain: "**without hesitation**." }
        ]
      }
    ],
    speaking: { intro: "Опиши свій характер і як він змінюється в різних ситуаціях. Використовуй while / whereas / whilst.", questions: ["How would you describe your personality in three words?", "How does your personality change at work or school compared to with friends?", "Are you more of an introvert or an extrovert? Give examples.", "Which of your personality traits would you like to change?", "Describe a family member whose personality is very different from yours.", "Are you a people person? Why/Why not?", "When are you at your most positive — and when are you grumpy?", "What qualities do you look for in a friend?"], phrases: ["I'd describe myself as …", "I'm a bit of a … / I'm quite …", "While I'm …, I can also be …", "At work I'm …, whereas with friends I'm …", "I try to make the best of …", "It depends on the situation.", "I'd say I'm more … than …", "I'm a people person."] }
  },
  {
    level: "B2",
    lesson: "2A",
    title: "B2 · 2A Real or virtual?",
    rules: [
      { title: "Наскільки ймовірно? Від «точно» до «навряд»", text: "**will definitely / be certain to / be bound to** — майже 100%; **be likely to / will probably** — ймовірно; **could / might / may** — можливо; **be unlikely to / probably won't** — навряд; **definitely won't** — точно ні.", examples: ["*VR is certain to become part of education.*", "*Prices are likely to fall.* / *We might not meet the deadline.*", "*Robots are unlikely to replace teachers.*"] },
      { title: "be due to — за розкладом/планом", text: "**be due to + інфінітив** — подія запланована на певний час.", examples: ["*The new phone is due to be launched in May.*", "*The train is due to arrive at 6.*"] },
      { title: "Порядок слів із probably / definitely", text: "У стверджувальному: **will probably / will definitely**; у заперечному: **probably won't / definitely won't**.", examples: ["*It will probably rain.* — *It probably won't rain.*", "❌ *It won't probably rain.*"] }
    ],
    sections: [
      {
        title: "Граматика: обери форму",
        intro: "Зверни увагу на ступінь упевненості.",
        items: [
          { type: "choice", q: "The company is ___ to announce a new headset next week. It's in their calendar.", options: ["due", "likely of", "bound"], answer: 0, explain: "Заплановано → **due to**." },
          { type: "choice", q: "Don't worry, you're ___ to pass — you've studied so hard!", options: ["certain", "due", "unlikely"], answer: 0, explain: "Майже точно → **certain to**." },
          { type: "choice", q: "It's a long journey. We're ___ to get there before midnight.", options: ["unlikely", "certain", "bound"], answer: 0, explain: "Навряд → **unlikely to**." },
          { type: "choice", q: "VR ___ never fully replace real-life training.", options: ["is due", "will probably", "probably will not"], answer: 1, explain: "**will probably never** — порядок слів." },
          { type: "choice", q: "I'm not sure. We ___ meet them later, but it depends.", options: ["might", "will definitely", "are certain to"], answer: 0, explain: "Можливо → **might**." },
          { type: "choice", q: "It ___ be ready by Friday — the engineers say there are problems.", options: ["won't probably", "is likely", "probably won't"], answer: 2, explain: "**probably won't**." },
          { type: "choice", q: "Watch out! You're ___ to spill that coffee!", options: ["due", "going", "unlikely"], answer: 1, explain: "Очевидно з ситуації → **going to**." },
          { type: "choice", q: "Smart glasses ___ to become popular in the next ten years.", options: ["will likely to", "are likely", "are likely that"], answer: 1, explain: "**be likely to**." }
        ]
      },
      {
        title: "Граматика: впиши слово",
        intro: "Одне слово в кожен пропуск.",
        items: [
          { type: "gap", q: "Surgeons are ___ to practise on virtual patients in the future.", hint: "ймовірно", answer: ["likely"], explain: "**likely to**." },
          { type: "gap", q: "The new model is ___ to arrive in shops in March.", hint: "за планом", answer: ["due"], explain: "**due to**." },
          { type: "gap", q: "Remember to back up your files — your laptop is ___ to crash one day.", hint: "неминуче", answer: ["bound", "certain"], explain: "**bound to / certain to**." },
          { type: "gap", q: "It ___ not be easy, but let's try.", hint: "можливо", answer: ["may", "might"], explain: "**may / might not**." },
          { type: "gap", q: "Prices will ___ be higher next year. I'm 100% sure.", hint: "точно", answer: ["definitely", "certainly"], explain: "**will definitely**." }
        ]
      },
      {
        title: "Лексика: наука й технології",
        intro: "Обери слово.",
        items: [
          { type: "choice", q: "Doctors can now monitor patients ___, from another city.", options: ["smart", "remotely", "virtual"], answer: 1, explain: "**remotely**." },
          { type: "choice", q: "The ___ of the study surprised everyone.", options: ["researches", "findings", "predicts"], answer: 1, explain: "**findings**." },
          { type: "choice", q: "Computers can ___ data much faster than people.", options: ["analysis", "analyse", "analytic"], answer: 1, explain: "Дієслово → **analyse**." },
          { type: "choice", q: "Nobody can ___ the future exactly.", options: ["predict", "predictable", "prediction"], answer: 0, explain: "**predict**." },
          { type: "choice", q: "With ___ reality headsets you can walk on the Moon.", options: ["smart", "remote", "virtual"], answer: 2, explain: "**virtual reality**." },
          { type: "choice", q: "My ___ watch tracks my sleep.", options: ["smart", "virtual", "remote"], answer: 0, explain: "**smart watch**." }
        ]
      },
      {
        title: "Лексика: сім'ї слів",
        intro: "Утвори правильне слово від слова в дужках.",
        items: [
          { type: "gap", q: "She works as a ___ at the university.", hint: "research", answer: ["researcher"], explain: "Людина → **researcher**." },
          { type: "gap", q: "The plot was so ___ — I knew the ending.", hint: "predict", answer: ["predictable"], explain: "**predictable**." },
          { type: "gap", q: "The ___ of the data took months.", hint: "analyse", answer: ["analysis"], explain: "Іменник → **analysis**." },
          { type: "gap", q: "Has this been ___ proven?", hint: "science", answer: ["scientifically"], explain: "Прислівник → **scientifically**." },
          { type: "gap", q: "They live in a ___ part of Scotland.", hint: "remotely", answer: ["remote"], explain: "Прикметник → **remote**." }
        ]
      }
    ],
    speaking: { intro: "Роби прогнози про майбутнє технологій. Показуй, наскільки ти впевнений.", questions: ["How do you think virtual reality will change education?", "Are robots likely to replace people in your job or future job?", "Which technology is bound to become popular in the next five years?", "Will people ever travel in VR instead of real life? Why/Why not?", "What gadget do you think will definitely disappear soon?", "Is social media likely to become more or less important?", "Would you have surgery from a doctor working remotely?", "What do you think your life will probably look like in 2040?"], phrases: ["… is certain to / bound to …", "… is likely to …", "… could / might …", "… is unlikely to …", "… probably won't …", "I'd say there's a good chance that …", "I very much doubt that …", "It's hard to predict, but …"] }
  },
  {
    level: "B2",
    lesson: "2B",
    title: "B2 · 2B Closer to nature",
    rules: [
      { title: "Злічувані та незлічувані", text: "Зі **злічуваними** (plural): **a few, few, several, a handful of, a large number of, the majority of**. З **незлічуваними**: **a little, little, a good deal of, very little**. З обома: **plenty of, a lack of, no, the majority of**.", examples: ["*A few friends* / *a little time*", "*A good deal of my time is spent commuting.*", "*There's plenty of space / plenty of trees.*"] },
      { title: "a few vs few, a little vs little", text: "**a few / a little** — небагато, але достатньо (позитивно). **few / little** — майже немає (негативно).", examples: ["*I have a little money — let's get a coffee.*", "*Very few people live here.*"] },
      { title: "each / every + однина", text: "**each / every + іменник в однині**. **each** — кожен окремо (часто з двома).", examples: ["*Every student has a laptop.*", "*Each of the rooms has a view.*"] },
      { title: "Есе «за і проти»: although / however / despite", text: "**Although + речення**; **However,** — нове речення, кома; **Despite + іменник / -ing**; **Despite the fact that + речення**.", examples: ["*Although it's crowded, people use it.*", "*Despite the noise, I love it.* / *Despite living far away, …*"] }
    ],
    sections: [
      {
        title: "Граматика: квантифікатори",
        intro: "Обери правильний варіант.",
        items: [
          { type: "choice", q: "There are ___ trees in my street — only two or three.", options: ["very little", "a good deal of", "very few"], answer: 2, explain: "Злічувані, мало → **very few**." },
          { type: "choice", q: "I spend ___ time in nature — almost none.", options: ["several", "very few", "very little"], answer: 2, explain: "Незлічуване → **very little**." },
          { type: "choice", q: "___ people in my country now live in cities.", options: ["A little", "The majority of", "Each"], answer: 1, explain: "**The majority of**." },
          { type: "choice", q: "There's a ___ of green spaces in the city centre.", options: ["few", "lack", "little"], answer: 1, explain: "**a lack of**." },
          { type: "choice", q: "___ student in the class has a different opinion.", options: ["Every", "All", "Several"], answer: 0, explain: "**Every + однина**." },
          { type: "choice", q: "I grow a ___ of herbs on my balcony.", options: ["lack", "handful", "little"], answer: 1, explain: "**a handful of**." },
          { type: "choice", q: "Don't worry, we've got ___ of time.", options: ["plenty", "a few", "several"], answer: 0, explain: "**plenty of**." },
          { type: "choice", q: "There were ___ people on the beach, so it felt quiet.", options: ["none", "any", "no"], answer: 2, explain: "**no + іменник**." }
        ]
      },
      {
        title: "Граматика: впиши слово",
        intro: "Одне слово.",
        items: [
          { type: "gap", q: "Can I have a ___ milk in my tea, please?", hint: "трохи", answer: ["little"], explain: "**a little** + незлічуване." },
          { type: "gap", q: "I've visited ___ national parks — maybe five or six.", hint: "кілька", answer: ["several"], explain: "**several**." },
          { type: "gap", q: "People who live in the countryside are in a ___.", hint: "меншість", answer: ["minority"], explain: "**in a minority**." },
          { type: "gap", q: "A good ___ of my free time is spent outdoors.", hint: "чимало", answer: ["deal"], explain: "**a good deal of**." },
          { type: "gap", q: "Only a ___ of people came — about five.", hint: "жменька", answer: ["handful", "few"], explain: "**a handful of / a few**." }
        ]
      },
      {
        title: "Лексика: природа",
        intro: "Обери слово.",
        items: [
          { type: "choice", q: "There was nobody on the beach — it was completely ___.", options: ["open", "deserted", "crowded"], answer: 1, explain: "**deserted**." },
          { type: "choice", q: "We followed a narrow ___ through the forest.", options: ["track", "coastline", "scenery"], answer: 0, explain: "**track**." },
          { type: "choice", q: "The ___ in the Carpathians is breathtaking.", options: ["scenery", "sunlight", "open space"], answer: 0, explain: "**scenery**." },
          { type: "choice", q: "We had a picnic on the river ___.", options: ["side", "coast", "bank"], answer: 2, explain: "**river bank**." },
          { type: "choice", q: "Croatia has a beautiful rocky ___.", options: ["track", "coastline", "woodland"], answer: 1, explain: "**coastline**." },
          { type: "choice", q: "I woke up to the sound of ___.", options: ["birdsong", "sunlight", "downtime"], answer: 0, explain: "**birdsong**." },
          { type: "choice", q: "Being in nature helps me ___ and relax.", options: ["switch off", "switch on", "turn up"], answer: 0, explain: "**switch off**." }
        ]
      },
      {
        title: "Письмо: although, however, despite",
        intro: "Обери слово для есе.",
        items: [
          { type: "choice", q: "___ life in the city is exciting, it can be stressful.", options: ["Despite", "However", "Although"], answer: 2, explain: "**Although + речення**." },
          { type: "choice", q: "The countryside is peaceful. ___, there are few jobs.", options: ["However", "Although", "Despite"], answer: 0, explain: "**However,** на початку нового речення." },
          { type: "choice", q: "___ the pollution, many young people prefer cities.", options: ["However", "Although", "Despite"], answer: 2, explain: "**Despite + іменник**." },
          { type: "choice", q: "Despite ___ public transport is crowded, people still use it.", options: ["of", "that", "the fact that"], answer: 2, explain: "**Despite the fact that + речення**." },
          { type: "choice", q: "Despite ___ in a small village, she has a great career.", options: ["she lives", "living", "live"], answer: 1, explain: "**Despite + -ing**." }
        ]
      }
    ],
    speaking: { intro: "Обговори, як заохотити людей більше часу проводити на природі. Використовуй квантифікатори.", questions: ["How much time do you spend in nature each week?", "Where do you go when you want to switch off?", "Are there enough green spaces where you live?", "What are the pros and cons of living in the countryside?", "Describe your favourite natural place.", "Should schools teach more lessons outdoors? Why?", "What could your town do to encourage people to spend time outside?", "Would you rather live by the sea, in the mountains or in a forest?"], phrases: ["The majority of people …", "Very few / Very little …", "There's a lack of …", "There's plenty of …", "Although …, …", "Despite the fact that …", "On the one hand … On the other hand …", "Let's move on to … / What about …?"] }
  },
  {
    level: "B2",
    lesson: "2C",
    title: "B2 · 2C Amazing lives!",
    rules: [
      { title: "Як робити припущення", text: "Коли не впевнені: **I'd guess / I'd imagine / I'd have thought / I reckon / I suppose / I get the impression that / I'm not 100 percent sure, but …**", examples: ["*I'd imagine it's very lonely in space.*", "*I get the impression that she loves a challenge.*"] },
      { title: "Як показати впевненість", text: "Дуже впевнені: **She's clearly … / She's bound to … / I know for a fact that … / I'm fairly certain that …**. Точно ні: **There's no way (that) …**", examples: ["*She's bound to feel scared sometimes.*", "*There's no way I'd ever do that!*", "*He has clearly done this before.*"] }
    ],
    sections: [
      {
        title: "Як робити припущення",
        intro: "Обери слово.",
        items: [
          { type: "choice", q: "There's no ___ I would ever sleep in a tent in the snow!", options: ["way", "sure", "chance of"], answer: 0, explain: "**There's no way …**" },
          { type: "choice", q: "She's ___ the kind of person who has to keep moving.", options: ["clearly", "reckon", "bound"], answer: 0, explain: "**clearly**." },
          { type: "choice", q: "She's ___ to feel scared sometimes.", options: ["bound", "clearly", "certain of"], answer: 0, explain: "**bound to**." },
          { type: "choice", q: "I get the ___ that he enjoys being famous.", options: ["feeling of", "idea of", "impression"], answer: 2, explain: "**I get the impression that …**" },
          { type: "choice", q: "I'd have ___ she misses her son.", options: ["thinking", "thought", "think"], answer: 1, explain: "**I'd have thought …**" },
          { type: "choice", q: "I know for a ___ that she wrote a book about it.", options: ["truth", "fact", "sure"], answer: 1, explain: "**I know for a fact that …**" },
          { type: "choice", q: "I ___ he's about forty.", options: ["clearly", "reckon", "bound"], answer: 1, explain: "**I reckon** — розм. «вважаю»." },
          { type: "choice", q: "I'm not 100 percent ___, but I think she's an astronaut.", options: ["clear", "certainly", "sure"], answer: 2, explain: "**I'm not 100 percent sure, but …**" }
        ]
      },
      {
        title: "Впиши слово",
        intro: "Одне слово.",
        items: [
          { type: "gap", q: "I'm fairly ___ that it's a dangerous job.", hint: "впевнений", answer: ["certain", "sure"], explain: "**fairly certain / sure**." },
          { type: "gap", q: "I'd ___ it's very cold up there.", hint: "уявляю", answer: ["imagine", "guess", "say"], explain: "**I'd imagine / guess**." },
          { type: "gap", q: "I ___ it's quite well paid, but I'm not sure.", hint: "припускаю", answer: ["suppose", "guess", "reckon", "think"], explain: "**I suppose**." },
          { type: "gap", q: "He has ___ done this before — he's so calm.", hint: "очевидно", answer: ["clearly", "obviously"], explain: "**clearly**." }
        ]
      },
      {
        title: "Лексика: спосіб життя",
        intro: "Обери прикметник.",
        items: [
          { type: "choice", q: "Running 20 km every day must be ___.", options: ["modest", "unique", "exhausting"], answer: 2, explain: "**exhausting**." },
          { type: "choice", q: "Doing the same checks every day is so ___.", options: ["harsh", "rewarding", "tedious"], answer: 2, explain: "**tedious**." },
          { type: "choice", q: "Helping people is hard but very ___.", options: ["rewarding", "tedious", "ordinary"], answer: 0, explain: "**rewarding**." },
          { type: "choice", q: "Conditions in Antarctica are extremely ___.", options: ["ordinary", "harsh", "modest"], answer: 1, explain: "**harsh**." },
          { type: "choice", q: "He's won many awards but he's very ___ about it.", options: ["unique", "exhausting", "modest"], answer: 2, explain: "**modest**." },
          { type: "choice", q: "Living in space was a ___ experience — nobody else has done it.", options: ["tedious", "ordinary", "unique"], answer: 2, explain: "**unique**." },
          { type: "choice", q: "I don't want an ___ office job — I want adventure!", options: ["ordinary", "harsh", "exhausting"], answer: 0, explain: "**ordinary**." }
        ]
      }
    ],
    speaking: { intro: "Подивись на фото відомої людини або уяви незвичайне життя й зроби припущення. Відповідай уголос.", questions: ["Imagine an astronaut on a six-month mission. What do you think is the hardest part?", "What might a long-distance runner's daily life be like?", "Would you like an unusual life or an ordinary one? Why?", "Which job do you think is the most rewarding?", "What do you think your favourite celebrity is like in real life?", "Which jobs do you imagine are the most tedious?", "Would you spend a year living in a remote place? Why/Why not?", "Who has the most amazing life that you know of?"], phrases: ["I'd guess / I'd imagine …", "I'd have thought …", "I reckon …", "I get the impression that …", "She's clearly …", "He's bound to …", "There's no way …", "I know for a fact that …"] }
  },
  {
    level: "B2",
    lesson: "2D",
    title: "B2 · 2D The time traveller",
    rules: [
      { title: "Сильні (extreme) прикметники", text: "Мають значення «дуже …»: **astonishing** (= very surprising), **magnificent** (= very good/beautiful), **enormous** (= very big), **terrifying**, **hilarious**, **fascinating**. З ними **не вживаємо very** — кажемо **absolutely / really / totally**.", examples: ["*The view was absolutely magnificent.*", "❌ *very magnificent* → ✅ *absolutely magnificent*", "**precious** — звичайний прикметник: *very precious*."] },
      { title: "Послідовність ідей у розповіді", text: "**To start with, … / What else? / Another possibility would be to … / With that in mind, I'd … / And last but not least, …**", examples: ["*To start with, I'd go to Paris in the 1920s. With that in mind, I'd visit the cafés where artists met.*"] }
    ],
    sections: [
      {
        title: "Лексика: сильні прикметники",
        intro: "Обери слово.",
        items: [
          { type: "choice", q: "Be careful with that ring — it's very ___.", options: ["magnificent", "precious", "astonishing"], answer: 1, explain: "**precious** можна з very." },
          { type: "choice", q: "The palace was absolutely ___ — over 1,000 rooms!", options: ["big", "enormous", "large"], answer: 1, explain: "З **absolutely** → сильний прикметник **enormous**." },
          { type: "choice", q: "The comedy was ___ — we cried with laughter.", options: ["funny", "hilarious", "precious"], answer: 1, explain: "**hilarious**." },
          { type: "choice", q: "Landing on the Moon was an ___ achievement.", options: ["astonishing", "ordinary", "tedious"], answer: 0, explain: "**astonishing**." },
          { type: "choice", q: "Van Gogh is one of the ___ painters in history.", options: ["mighty", "finest", "precious"], answer: 1, explain: "**finest** — найкращий." },
          { type: "choice", q: "The ___ River Dnipro flows through Kyiv.", options: ["mighty", "hilarious", "fine"], answer: 0, explain: "**mighty** — могутній." },
          { type: "choice", q: "Which is correct?", options: ["The film was very terrifying.", "The film was absolutely terrifying.", "The film was absolutely scary much."], answer: 1, explain: "Сильний прикметник + **absolutely**." }
        ]
      },
      {
        title: "Подорож у часі: фрази",
        intro: "Обери фразу.",
        items: [
          { type: "choice", q: "___, I'd go to ancient Egypt to see the pyramids being built.", options: ["With that in mind", "To start with", "Last but not least"], answer: 1, explain: "Перша ідея → **To start with**." },
          { type: "choice", q: "I love jazz. ___, I'd visit New York in the 1930s.", options: ["What else", "With that in mind", "To start with"], answer: 1, explain: "З огляду на сказане → **With that in mind**." },
          { type: "choice", q: "And ___, I'd meet Shakespeare.", options: ["last but not least", "first of all", "what else"], answer: 0, explain: "Остання ідея → **last but not least**." },
          { type: "choice", q: "Another possibility would be ___ Leonardo da Vinci.", options: ["meeting", "meet", "to meet"], answer: 2, explain: "**would be to do**." }
        ]
      },
      {
        title: "Впиши слово",
        intro: "Одне слово.",
        items: [
          { type: "gap", q: "If I could travel ___ in time, I'd go to the 1960s.", hint: "1 слово", answer: ["back"], explain: "**travel back in time**." },
          { type: "gap", q: "The view from the top was absolutely ___.", hint: "чудовий", answer: ["magnificent", "incredible", "amazing", "astonishing", "stunning"], explain: "Наприклад, **magnificent**." },
          { type: "gap", q: "Give your story an attention-___ title.", hint: "що привертає увагу", answer: ["grabbing"], explain: "**attention-grabbing**." }
        ]
      }
    ],
    speaking: { intro: "Уяви, що можеш подорожувати в часі. Розкажи, куди б ти вирушив(-ла), кого зустрів(-ла) і що б робив(-ла).", questions: ["If you could travel back in time, which period would you choose and why?", "Which famous person from history would you like to meet? What would you ask them?", "Name a magnificent work of art and say why you like it.", "What is the most astonishing scientific achievement in your opinion?", "What is something precious in your country's history or culture?", "Would you prefer to travel to the past or the future?", "What would you take with you on a trip back in time?", "Is there an event in history you'd like to change?"], phrases: ["To start with, …", "So, what would I do?", "With that in mind, I'd …", "What else?", "Another possibility would be to …", "And last but not least, I'd …", "It would be absolutely fascinating to …", "I'd love to see … with my own eyes."] }
  },
  {
    level: "B2",
    lesson: "3A",
    title: "B2 · 3A Festival",
    rules: [
      { title: "Займенники", text: "**who / that** — люди; **which / that** — речі; **whose** — чий; **where** — місце; **when** — час; **whom** — люди, формально, після прийменника.", examples: ["*The man who runs the festival is from Wales.*", "*I met a girl whose tent blew away.*", "*This is the field where we camped.*"] },
      { title: "Визначальні (defining) — без ком", text: "Пояснюють, **про кого/що саме** йдеться. Можна **that**. Якщо займенник — **додаток**, його можна пропустити.", examples: ["*The bands that played on Friday were great.*", "*The band (that) we saw was great.*"] },
      { title: "Невизначальні (non-defining) — з комами", text: "Додаткова інформація. **Коми обов'язкові**, **that не можна**, займенник **не пропускаємо**. **which** може стосуватися всього речення.", examples: ["*Glastonbury, which is in England, is huge.*", "*It rained all weekend, which meant the field was muddy.*", "❌ *Glastonbury, that is in England, …*"] },
      { title: "Прийменник у відносному реченні", text: "Розмовно — в кінці; формально — на початку перед **which / whom**.", examples: ["*London is the city which I grew up in.* = *the city in which I grew up*", "*colleagues with whom I spend a lot of time*"] }
    ],
    sections: [
      {
        title: "Граматика: обери займенник",
        intro: "Іноді підходять два — обери будь-який правильний.",
        items: [
          { type: "choice", q: "That's the stage ___ we saw our favourite band.", options: ["which", "where", "who"], answer: 1, explain: "Місце → **where**." },
          { type: "choice", q: "I met a girl ___ brother plays in the band.", options: ["which", "who's", "whose"], answer: 2, explain: "Чий → **whose**." },
          { type: "choice", q: "Summer is the season ___ most festivals take place.", options: ["where", "which", "when"], answer: 2, explain: "Час → **when**." },
          { type: "choice", q: "Burning Man, ___ takes place in Nevada, attracts huge crowds.", options: ["that", "where", "which"], answer: 2, explain: "Коми → **which**, не that." },
          { type: "choice", q: "Peter Gabriel, ___ founded WOMAD, is a rock musician.", options: ["who", "whose", "that"], answer: 0, explain: "Людина, коми → **who**." },
          { type: "choice", q: "She's the organiser to ___ I sent the email.", options: ["who", "which", "whom"], answer: 2, explain: "Після прийменника → **whom**." },
          { type: "choice", q: "It rained all day, ___ meant the field was muddy.", options: ["that", "which", "what"], answer: 1, explain: "Про все речення → **which**." }
        ]
      },
      {
        title: "Граматика: коми чи ні?",
        intro: "Визначальне чи невизначальне?",
        items: [
          { type: "choice", q: "Green Man which is held in Wales is an independent festival.", options: ["Non-defining (commas)", "Defining (no commas)"], answer: 0, explain: "Green Man**,** which is held in Wales**,** …" },
          { type: "choice", q: "People who bring their own cups get a discount.", options: ["Defining (no commas)", "Non-defining (commas)"], answer: 0, explain: "Які саме люди → без ком." },
          { type: "choice", q: "The festival where I met my best friend is in Poland.", options: ["Non-defining (commas)", "Defining (no commas)"], answer: 1, explain: "Який саме фестиваль → без ком." },
          { type: "choice", q: "My sister who lives in Lviv loves jazz. (I have only one sister.)", options: ["Defining (no commas)", "Non-defining (commas)"], answer: 1, explain: "Сестра одна → додаткова інформація, коми." }
        ]
      },
      {
        title: "Граматика: з'єднай речення",
        intro: "Напиши одне речення.",
        items: [
          { type: "gap", q: "This is the park. The festival takes place there. → This is the park ___.", hint: "where …", answer: ["where the festival takes place"], explain: "**where the festival takes place**." },
          { type: "gap", q: "I met a singer. Her songs are very popular. → I met a singer ___.", hint: "whose …", answer: ["whose songs are very popular"], explain: "**whose songs are very popular**." },
          { type: "gap", q: "We stayed at a campsite. It had hot showers. → We stayed at a campsite ___.", hint: "which/that …", answer: ["which had hot showers", "that had hot showers"], explain: "**which/that had hot showers**." },
          { type: "gap", q: "It rained all weekend. This meant the field was muddy. → It rained all weekend, ___ the field was muddy.", hint: "2 слова", answer: ["which meant"], explain: "**, which meant …**" }
        ]
      },
      {
        title: "Лексика: фестивалі й довкілля",
        intro: "Обери слово.",
        items: [
          { type: "choice", q: "The festival's ___ includes three famous rock bands.", options: ["line-up", "atmosphere", "venue"], answer: 0, explain: "**line-up**." },
          { type: "choice", q: "Everyone was dancing — the ___ was amazing!", options: ["venue", "atmosphere", "act"], answer: 1, explain: "**atmosphere**." },
          { type: "choice", q: "Flying less reduces your carbon ___.", options: ["power", "emissions", "footprint"], answer: 2, explain: "**carbon footprint**." },
          { type: "choice", q: "Wind energy is ___ — it will never run out.", options: ["single-use", "recycling", "renewable"], answer: 2, explain: "**renewable**." },
          { type: "choice", q: "After the festival, volunteers took part in a big ___.", options: ["set-up", "clean-up", "line-up"], answer: 1, explain: "**clean-up**." },
          { type: "choice", q: "Panels on the stage roof produce ___ power.", options: ["natural", "solar", "carbon"], answer: 1, explain: "**solar power**." },
          { type: "choice", q: "We want the festival to be ___, so it doesn't harm the environment.", options: ["sustainability", "sustainable", "sustain"], answer: 1, explain: "**sustainable**." },
          { type: "choice", q: "Free entry for kids helps to ___ more families.", options: ["organise", "attend", "attract"], answer: 2, explain: "**attract**." }
        ]
      },
      {
        title: "Письмо: офіційні фрази",
        intro: "Обери офіційний варіант.",
        items: [
          { type: "choice", q: "Informal: Hi! → Formal:", options: ["Hello dear,", "Dear Ms Draper,", "Hey Ms Draper!"], answer: 1, explain: "**Dear Ms …,**" },
          { type: "choice", q: "Informal: If you need to know anything else … → Formal:", options: ["Any questions?", "If you wanna know more, …", "If you require any further information, …"], answer: 2, explain: "**If you require any further information**." },
          { type: "choice", q: "Informal: Can't wait to hear back! → Formal:", options: ["Write back soon!", "We look forward to hearing your response.", "Answer quickly please."], answer: 1, explain: "**We look forward to hearing …**" },
          { type: "choice", q: "Informal: You can be sure that … → Formal:", options: ["Trust us, …", "We would like to assure you that …", "Don't worry, …"], answer: 1, explain: "**We would like to assure you that …**" },
          { type: "choice", q: "Informal: Bye! → Formal:", options: ["Kind regards,", "See ya,", "Cheers,"], answer: 0, explain: "**Kind regards,**" }
        ]
      }
    ],
    speaking: { intro: "Сплануйте разом екологічний фестиваль. Пропонуйте, погоджуйтеся й не погоджуйтеся ввічливо. Використовуйте відносні речення.", questions: ["Would you prefer a big, famous festival or a small local one? Why?", "What makes a good festival atmosphere?", "Should festivals ban single-use plastic completely?", "How can festival-goers reduce their carbon footprint?", "Plan a festival: agree on the name, venue, dates and three acts.", "What eco-friendly ideas would you include at your festival?", "Describe a festival or event you have been to. Use at least two relative clauses.", "Should local authorities allow festivals in city parks?"], phrases: ["One idea we could consider is …", "How about / What about …?", "Why don't we …?", "What does everybody think about …?", "Are you all happy with …?", "I see your point, but …", "I'm not sure about that.", "Is everyone agreed that …?", "Anything to add?"] }
  },
  {
    level: "B2",
    lesson: "3B",
    title: "B2 · 3B Performers",
    rules: [
      { title: "Cleft sentences з What", text: "Щоб підкреслити частину речення: **What + підмет + дієслово + is/was + …**", examples: ["*I like acting in public.* → ***What I like most is** acting in public.*", "*You need to practise.* → ***What you need to do is** (to) practise.*", "*Deep breaths work for me.* → ***What works for me is** taking deep breaths.*"] },
      { title: "Cleft sentences з It", text: "**It is/was + підкреслена частина + that/who + решта**.", examples: ["*It's music that I'm studying, not theatre.*", "*It was the low salary that put me off.*", "*It was my grandmother who taught me.*"] },
      { title: "The thing / The person / The place …", text: "**The thing (that) … is …**, **The person who … was …**", examples: ["*The thing I'm nervous about is my exam.*", "*The person who taught me was my grandmother.*"] }
    ],
    sections: [
      {
        title: "Граматика: cleft sentences",
        intro: "Обери правильний варіант.",
        items: [
          { type: "choice", q: "___ I love about the theatre is the atmosphere.", options: ["That", "Which", "What"], answer: 2, explain: "**What I love … is …**" },
          { type: "choice", q: "___ was the audience that made me nervous.", options: ["There", "It", "What"], answer: 1, explain: "**It was … that …**" },
          { type: "choice", q: "What you need to do ___ practise every day.", options: ["it", "does", "is"], answer: 2, explain: "**What … is (to) do**." },
          { type: "choice", q: "It was my teacher ___ encouraged me to sing.", options: ["who", "what", "which she"], answer: 0, explain: "Людина → **who/that**." },
          { type: "choice", q: "The thing ___ scares me most is forgetting my lines.", options: ["that", "what", "who"], answer: 0, explain: "**The thing that …**" },
          { type: "choice", q: "What works for me ___ taking deep breaths.", options: ["it is", "are", "is"], answer: 2, explain: "**What works for me is …**" }
        ]
      },
      {
        title: "Граматика: перепиши з наголосом",
        intro: "Впиши пропущені слова.",
        items: [
          { type: "gap", q: "I love improvising. → What ___ is improvising.", hint: "2 слова", answer: ["i love"], explain: "**What I love is …**" },
          { type: "gap", q: "The noise annoyed me. → What annoyed me ___ the noise.", hint: "1 слово", answer: ["was"], explain: "Минулий час → **was**." },
          { type: "gap", q: "Anna won the prize. → It ___ Anna who won the prize.", hint: "1 слово", answer: ["was"], explain: "**It was … who …**" },
          { type: "gap", q: "I'm studying music, not drama. → ___ music that I'm studying.", hint: "2 слова", answer: ["it's", "it is"], explain: "**It's music that …**" }
        ]
      },
      {
        title: "Лексика: фразові дієслова (виступ)",
        intro: "Обери дієслово.",
        items: [
          { type: "choice", q: "I forgot my lines, but I just ___ and nobody noticed.", options: ["ended up", "put up with", "carried on"], answer: 2, explain: "**carry on** — продовжувати." },
          { type: "choice", q: "She ___ a brilliant idea for the show.", options: ["messed up", "lived up to", "came up with"], answer: 2, explain: "**come up with**." },
          { type: "choice", q: "I was so nervous that I ___ the first song.", options: ["carried on", "messed up", "came across"], answer: 1, explain: "**mess up**." },
          { type: "choice", q: "The concert didn't ___ the hype.", options: ["live up to", "put up with", "come up with"], answer: 0, explain: "**live up to** — виправдати очікування." },
          { type: "choice", q: "Actors have to ___ long hours and low pay.", options: ["put off", "end up", "put up with"], answer: 2, explain: "**put up with** — терпіти." },
          { type: "choice", q: "Stage fright ___ performing for years.", options: ["came me across", "put me up", "put me off"], answer: 2, explain: "**put someone off**." },
          { type: "choice", q: "He studied law but ___ becoming an actor.", options: ["came up", "ended up", "lived up"], answer: 1, explain: "**end up + -ing**." }
        ]
      },
      {
        title: "Лексика: фразові дієслова (спілкування)",
        intro: "Впиши одне слово.",
        items: [
          { type: "gap", q: "Could you speak ___? We can't hear you at the back.", hint: "1 слово", answer: ["up"], explain: "**speak up**." },
          { type: "gap", q: "She comes ___ as very confident on stage.", hint: "1 слово", answer: ["across"], explain: "**come across as**." },
          { type: "gap", q: "Let's move ___ to the next topic.", hint: "1 слово", answer: ["on"], explain: "**move on to**." },
          { type: "gap", q: "I'd like to bring ___ an important point.", hint: "1 слово", answer: ["up"], explain: "**bring up** a topic." },
          { type: "gap", q: "Use simple words to get your message ___.", hint: "1 слово", answer: ["across"], explain: "**get your message across**." },
          { type: "gap", q: "Can we come ___ to that question later?", hint: "1 слово", answer: ["back"], explain: "**come back to**." }
        ]
      }
    ],
    speaking: { intro: "Потренуйся говорити публічно: виступи 1–2 хвилини на одну тему. Використовуй cleft sentences.", questions: ["Have you ever performed in front of people? How did it feel?", "What do you find hardest about speaking in public?", "What works for you when you feel nervous?", "Has a show or concert ever not lived up to your expectations?", "Who is the best performer you have ever seen live?", "What advice would you give someone with stage fright?", "What is it that makes a speaker interesting to listen to?", "Would you like a job where you perform? Why/Why not?"], phrases: ["What I love about … is …", "What I find difficult is …", "What works for me is …", "What you need to do is …", "It was … that …", "The thing that … is …", "I'd like to bring up …", "Let's move on to …"] }
  },
  {
    level: "B2",
    lesson: "3C",
    title: "B2 · 3C Binge-watch",
    rules: [
      { title: "Нечітка мова (vague language)", text: "У розмові ми часто не точні — і це природно. **sort of / kind of** — «ніби»; **-ish** — «приблизно» (four-ish, young-ish); **about / around** — з числами; **and stuff / and that kind of thing / or something / something like that** — щоб не перелічувати; **what's her name / what's it called** — коли забули ім'я.", examples: ["*It's set around the 1950s.*", "*It's like a murder mystery or something.*", "*Let's meet at four-ish.*", "*I loved the costumes and stuff.*"] }
    ],
    sections: [
      {
        title: "Нечітка мова",
        intro: "Обери слово.",
        items: [
          { type: "choice", q: "It's a ___ of thriller, but also funny.", options: ["sort", "thing", "stuff"], answer: 0, explain: "**a sort of**." },
          { type: "choice", q: "There are about ten seasons, something ___ that.", options: ["like", "of", "as"], answer: 0, explain: "**something like that**." },
          { type: "choice", q: "I loved the music, the costumes and ___.", options: ["stuff", "sort of", "something"], answer: 0, explain: "**and stuff**." },
          { type: "choice", q: "Let's meet at six-___.", options: ["about", "like", "ish"], answer: 2, explain: "**six-ish** — приблизно о шостій." },
          { type: "choice", q: "It's based on a book by, um, ___ name?", options: ["what's her", "what her", "who's her"], answer: 0, explain: "**what's her name**." },
          { type: "choice", q: "It's set ___ the 1950s.", options: ["around", "sort of", "ish"], answer: 0, explain: "З датами → **around / about**." },
          { type: "choice", q: "The ending was a ___ strange.", options: ["kind", "bit", "stuff"], answer: 1, explain: "**a bit**." },
          { type: "choice", q: "It's a crime drama or ___.", options: ["stuff", "something", "kind"], answer: 1, explain: "**or something**." }
        ]
      },
      {
        title: "Лексика: кіно й серіали",
        intro: "Обери слово.",
        items: [
          { type: "choice", q: "I watched all eight episodes in one night — I ___ the whole season!", options: ["spoiled", "binge-watched", "subtitled"], answer: 1, explain: "**binge-watch**." },
          { type: "choice", q: "Don't tell me the ending! No ___!", options: ["plot twists", "cliffhangers", "spoilers"], answer: 2, explain: "**spoiler**." },
          { type: "choice", q: "The episode ended on a ___ — I had to watch the next one.", options: ["cliffhanger", "soundtrack", "cast"], answer: 0, explain: "**cliffhanger**." },
          { type: "choice", q: "The film is ___ on a true story.", options: ["based", "set", "made"], answer: 0, explain: "**based on**." },
          { type: "choice", q: "The series is ___ in California.", options: ["made", "set", "based"], answer: 1, explain: "**set in**." },
          { type: "choice", q: "The ___ is amazing — Nicole Kidman, Reese Witherspoon …", options: ["crew", "cast", "plot"], answer: 1, explain: "**cast** — акторський склад." },
          { type: "choice", q: "I didn't expect that — what a ___!", options: ["streaming", "plot twist", "season"], answer: 1, explain: "**plot twist**." },
          { type: "choice", q: "I watch English series with ___ to help me understand.", options: ["subtitles", "episodes", "soundtracks"], answer: 0, explain: "**subtitles**." }
        ]
      },
      {
        title: "Впиши слово",
        intro: "Одне слово.",
        items: [
          { type: "gap", q: "It's ___ of a comedy, but quite sad too.", hint: "1 слово", answer: ["kind", "sort"], explain: "**kind of / sort of**." },
          { type: "gap", q: "There's romance, action and that kind of ___.", hint: "1 слово", answer: ["thing"], explain: "**and that kind of thing**." },
          { type: "gap", q: "The main character is young-___, maybe twenty-five.", hint: "суфікс", answer: ["ish"], explain: "**young-ish**." },
          { type: "gap", q: "It's a ___ drama — I couldn't stop watching.", hint: "захопливий", answer: ["gripping"], explain: "**gripping**." }
        ]
      }
    ],
    speaking: { intro: "Опиши свій улюблений фільм чи серіал, не розкриваючи кінця. Використовуй нечітку мову природно.", questions: ["What's the last series you binge-watched? What was it about?", "Where and when is your favourite film or series set?", "What makes a series 'binge-worthy'?", "Do you prefer films or series? Why?", "Do you watch things in English? With or without subtitles?", "Which series had the best plot twist you've ever seen?", "Is binge-watching good or bad for us?", "Describe a character you love — without saying their name."], phrases: ["It's set in … around …", "It's based on …", "It's sort of a … / kind of …", "It's like a … or something.", "… and that kind of thing / and stuff", "The acting is …", "What I loved was …", "No spoilers, but …"] }
  },
  {
    level: "B2",
    lesson: "4A",
    title: "B2 · 4A Making changes",
    rules: [
      { title: "Future continuous — дія в процесі в майбутньому", text: "**will be + V-ing**. Дія **триватиме** в певний момент майбутнього. Також — ввічливо питати про плани.", examples: ["*This time next year, I'll be living in Lviv.*", "*At 8 p.m. I'll be sleeping.*", "*Will you be using the car tonight?*"] },
      { title: "Future perfect — дія завершиться до моменту", text: "**will have + V3**. Дія **буде завершена до** певного часу. Часто з **by (then / the end of / next year)**.", examples: ["*By next June, I'll have finished my degree.*", "*I hope we'll have cut down on junk food by then.*", "*The shop won't have opened by 8.*"] },
      { title: "Порівняй", text: "Процес у момент → continuous; результат до моменту → perfect.", examples: ["*In five years I'll be working abroad.* (процес)", "*In five years I'll have saved enough to buy a flat.* (результат)"] }
    ],
    sections: [
      {
        title: "Граматика: continuous чи perfect?",
        intro: "Обери форму.",
        items: [
          { type: "choice", q: "Don't call at midnight — I'll ___.", options: ["have slept", "be sleeping"], answer: 1, explain: "Процес у момент → **be sleeping**." },
          { type: "choice", q: "By the end of the course, I ___ ten kilos.", options: ["'ll have lost", "'ll be losing"], answer: 0, explain: "До моменту, результат → **'ll have lost**." },
          { type: "choice", q: "This time tomorrow, we ___ on a beach in Greece.", options: ["'ll have lain", "'ll be lying"], answer: 1, explain: "Процес → **'ll be lying**." },
          { type: "choice", q: "By 2030, scientists ___ a cure, I hope.", options: ["will be finding", "will have found"], answer: 1, explain: "Результат до дати → **will have found**." },
          { type: "choice", q: "___ the car tonight? I'd like to borrow it.", options: ["Will you be using", "Will you have used"], answer: 0, explain: "Ввічливе питання про плани → **Will you be using**." },
          { type: "choice", q: "The film ___ by the time we get there.", options: ["will have started", "will be starting"], answer: 0, explain: "Завершиться до моменту → **will have started**." },
          { type: "choice", q: "In ten years, I ___ in the same house.", options: ["won't be living", "won't have lived"], answer: 0, explain: "Процес → **won't be living**." },
          { type: "choice", q: "Call me at 6 — I ___ work by then.", options: ["'ll have finished", "'ll be finishing"], answer: 0, explain: "**by then** → perfect." }
        ]
      },
      {
        title: "Граматика: впиши дієслово",
        intro: "Використай will be + -ing або will have + V3. Скорочення ('ll) можна.",
        items: [
          { type: "gap", q: "By next summer, I ___ (graduate) from university.", hint: "graduate", answer: ["will have graduated", "'ll have graduated", "ll have graduated"], explain: "**will have graduated**." },
          { type: "gap", q: "Don't worry, I ___ (wait) for you at the station.", hint: "wait", answer: ["will be waiting", "'ll be waiting", "ll be waiting"], explain: "**will be waiting**." },
          { type: "gap", q: "When you next see me, I ___ (start) working out.", hint: "start", answer: ["will have started", "'ll have started", "ll have started"], explain: "**will have started**." },
          { type: "gap", q: "This time next week, I ___ (travel) around France.", hint: "travel", answer: ["will be travelling", "'ll be travelling", "ll be travelling", "will be traveling"], explain: "**will be travelling**." },
          { type: "gap", q: "By the time you arrive, we ___ (eat) everything!", hint: "eat", answer: ["will have eaten", "'ll have eaten", "ll have eaten"], explain: "**will have eaten**." }
        ]
      },
      {
        title: "Лексика: здоровий спосіб життя",
        intro: "Обери слово.",
        items: [
          { type: "choice", q: "I sit at a desk all day — I do a ___ job.", options: ["regular", "mental", "sedentary"], answer: 2, explain: "**sedentary job**." },
          { type: "choice", q: "I'm trying to ___ down on coffee.", options: ["keep", "cut", "stay"], answer: 1, explain: "**cut down on**." },
          { type: "choice", q: "Swimming helps me ___ in shape.", options: ["vary", "stay", "expand"], answer: 1, explain: "**stay in shape**." },
          { type: "choice", q: "Travel is a great way to ___ your horizons.", options: ["expand", "vary", "transform"], answer: 0, explain: "**expand your horizons**." },
          { type: "choice", q: "Doing crosswords helps older people keep ___ active.", options: ["mind", "mental", "mentally"], answer: 2, explain: "**keep mentally active**." },
          { type: "choice", q: "Eat different foods to ___ your diet.", options: ["vary", "keep", "cut"], answer: 0, explain: "**vary your diet**." }
        ]
      },
      {
        title: "Лексика: хвороби й лікування",
        intro: "Обери слово.",
        items: [
          { type: "choice", q: "I ate some bad fish and got food ___.", options: ["poisoning", "asthma", "allergy"], answer: 0, explain: "**food poisoning**." },
          { type: "choice", q: "I've been working too much and feel ___.", options: ["vaccine", "first aid", "run-down"], answer: 2, explain: "**run-down**." },
          { type: "choice", q: "He can't run fast because he has ___.", options: ["medication", "asthma", "antibiotics"], answer: 1, explain: "**asthma**." },
          { type: "choice", q: "Everyone should learn basic ___ aid.", options: ["first", "main", "quick"], answer: 0, explain: "**first aid**." },
          { type: "choice", q: "The doctor prescribed ___ for my infection.", options: ["allergies", "asthma", "antibiotics"], answer: 2, explain: "**antibiotics**." }
        ]
      }
    ],
    speaking: { intro: "Розкажи, яким буде твоє життя через п'ять років. Використовуй future continuous і future perfect.", questions: ["Where will you be living in five years' time?", "What will you have achieved by the end of this year?", "What will you be doing this time next week?", "What healthy change would you like to make to your lifestyle?", "What do you need to cut down on?", "How do you stay in shape and keep mentally active?", "Have you ever transformed your lifestyle? What happened?", "By the time you're sixty, what will you have done?"], phrases: ["This time next year, I'll be …", "By then, I'll have …", "In five years' time, I hope I'll …", "I'm trying to cut down on …", "I'd like to transform my …", "To stay in shape, I …", "I don't think I'll have … by then.", "Hopefully, …"] }
  },
  {
    level: "B2",
    lesson: "4B",
    title: "B2 · 4B Sleep",
    rules: [
      { title: "Пасив для загальних думок", text: "**It + is/was/has been + thought / believed / said / reported / expected / suggested / considered + that …** — коли не важливо, хто так думає (новини, наукові тексти).", examples: ["*It is thought that most people need eight hours' sleep.*", "*It was believed that cheese caused nightmares.*", "*It has been suggested that screens affect our sleep.*"] },
      { title: "Час дієслова", text: "Зараз → **is thought**; раніше → **was believed**; новина/дослідження до цього часу → **has been reported**.", examples: ["*In Ancient Egypt it was believed that …*", "*Last week it was reported that children …*"] },
      { title: "Стаття: додаємо аргументи", text: "**What is more, / Furthermore, / Besides (this), / Additionally, / Apart from …, / Not only … but also …**", examples: ["*Not only do they drink more caffeine, but they also spend hours on screens.*"] }
    ],
    sections: [
      {
        title: "Граматика: пасив",
        intro: "Обери правильну форму.",
        items: [
          { type: "choice", q: "It ___ that most adults need seven to nine hours' sleep.", options: ["is thought", "is thinking", "thinks"], answer: 0, explain: "**It is thought that …**" },
          { type: "choice", q: "In the 1800s, it ___ that people slept in two parts.", options: ["believed", "is believed", "was believed"], answer: 2, explain: "Минуле → **was believed**." },
          { type: "choice", q: "It ___ recently that 30% of adults suffer from insomnia.", options: ["reports", "has been reported", "has reported"], answer: 1, explain: "**has been reported**." },
          { type: "choice", q: "It ___ that sleep problems will increase in the future.", options: ["expects", "is expecting", "is expected"], answer: 2, explain: "**is expected**." },
          { type: "choice", q: "It ___ that a hot drink helps you sleep.", options: ["is often said", "often said", "often says"], answer: 0, explain: "**is often said**." },
          { type: "choice", q: "___ is believed that dreams help us process emotions.", options: ["It", "They", "There"], answer: 0, explain: "**It is believed …**" }
        ]
      },
      {
        title: "Граматика: перепиши",
        intro: "Впиши 3 слова: It + is/was/has been + V3.",
        items: [
          { type: "gap", q: "People think that naps improve memory. → ___ that naps improve memory.", hint: "3 слова", answer: ["it is thought", "it's thought"], explain: "**It is thought**." },
          { type: "gap", q: "People believed that the Earth was flat. → ___ that the Earth was flat.", hint: "3 слова", answer: ["it was believed"], explain: "**It was believed**." },
          { type: "gap", q: "Experts expect that more people will work from home. → ___ that more people will work from home.", hint: "3 слова", answer: ["it is expected", "it's expected"], explain: "**It is expected**." },
          { type: "gap", q: "Scientists have suggested that screens affect sleep. → ___ suggested that screens affect sleep.", hint: "3 слова", answer: ["it has been", "it's been"], explain: "**It has been suggested**." }
        ]
      },
      {
        title: "Лексика: сон",
        intro: "Обери слово.",
        items: [
          { type: "choice", q: "I'm a ___ sleeper — even a fire alarm doesn't wake me.", options: ["deep", "heavy", "light"], answer: 1, explain: "**heavy sleeper**." },
          { type: "choice", q: "My alarm didn't go off and I ___.", options: ["overslept", "had a nap", "dropped off"], answer: 0, explain: "**oversleep**." },
          { type: "choice", q: "On Sundays I love to have a ___.", options: ["lie-in", "snore", "nightmare"], answer: 0, explain: "**have a lie-in**." },
          { type: "choice", q: "I was so tired that I ___ in front of the TV.", options: ["dropped off", "kept awake", "overslept"], answer: 0, explain: "**drop off**." },
          { type: "choice", q: "My partner ___ so loudly that I can't sleep.", options: ["snores", "dreams off", "naps"], answer: 0, explain: "**snore**." },
          { type: "choice", q: "Strong coffee in the evening keeps me ___.", options: ["awake", "asleep", "sleepy"], answer: 0, explain: "**keep someone awake**." },
          { type: "choice", q: "He can't sleep at night — he's an ___.", options: ["exhausted", "insomniac", "oversleeper"], answer: 1, explain: "**insomniac**." },
          { type: "choice", q: "I had a terrible ___ about falling from a building.", options: ["nightmare", "lie-in", "nap"], answer: 0, explain: "**nightmare**." }
        ]
      },
      {
        title: "Письмо: додаємо аргументи",
        intro: "Обери слово.",
        items: [
          { type: "choice", q: "Lack of sleep affects your mood. What is ___, it makes you ill.", options: ["else", "then", "more"], answer: 2, explain: "**What is more,**" },
          { type: "choice", q: "___ from heart problems, poor sleep can cause accidents.", options: ["Furthermore", "Apart", "Besides of"], answer: 1, explain: "**Apart from …**" },
          { type: "choice", q: "Not only do teenagers drink more caffeine, ___ they also use phones late.", options: ["and", "so", "but"], answer: 2, explain: "**Not only … but also …**" },
          { type: "choice", q: "Many people sleep badly. ___, they are more likely to have health problems.", options: ["Although", "Furthermore", "Despite"], answer: 1, explain: "**Furthermore,**" }
        ]
      }
    ],
    speaking: { intro: "Обговори твердження про сон. Погоджуйся чи ні та пояснюй чому.", questions: ["Are you a heavy sleeper or a light sleeper?", "How many hours do you usually sleep? Is it enough?", "Do you ever have naps during the day?", "What keeps you awake at night?", "Do you remember your dreams? Tell me about a strange one.", "It is thought that screens before bed are bad for us. Do you agree?", "What advice would you give an insomniac?", "Is sleep a waste of time? Why/Why not?"], phrases: ["It is often said that …", "It is thought / believed that …", "I'm a heavy / light sleeper.", "I usually drop off …", "What keeps me awake is …", "What is more, …", "Apart from …", "In my experience, …"] }
  },
  {
    level: "B2",
    lesson: "4C",
    title: "B2 · 4C Keep moving",
    rules: [
      { title: "Згода", text: "**I couldn't agree more. / Absolutely. / That makes sense. / I completely agree.**", examples: ["*I couldn't agree more — sport is essential.*"] },
      { title: "Часткова згода", text: "**I agree up to a point, but … / That's a fair point, but … / I see your point, but … / I suppose so, although …**", examples: ["*I see your point, but not everyone can afford a gym.*"] },
      { title: "Незгода й власна думка", text: "**I'm afraid I disagree. / I completely disagree. / On the other hand, … / As far as I'm concerned, … / From my perspective, … / In my opinion, …**", examples: ["*As far as I'm concerned, boxing is too dangerous.*"] }
    ],
    sections: [
      {
        title: "Згода й незгода",
        intro: "Обери фразу.",
        items: [
          { type: "choice", q: "A: Kids should do sport every day. B: I couldn't agree ___!", options: ["more", "much", "less"], answer: 0, explain: "**I couldn't agree more** — повна згода." },
          { type: "choice", q: "I agree with you up to a ___, but it's not that simple.", options: ["point", "moment", "place"], answer: 0, explain: "**up to a point**." },
          { type: "choice", q: "That's a ___ point, but who will pay for it?", options: ["right", "fine", "fair"], answer: 2, explain: "**a fair point**." },
          { type: "choice", q: "As far as I'm ___, gyms should be free.", options: ["concern", "concerning", "concerned"], answer: 2, explain: "**As far as I'm concerned**." },
          { type: "choice", q: "Running is great. On the other ___, it's hard on your knees.", options: ["side", "hand", "way"], answer: 1, explain: "**On the other hand**." },
          { type: "choice", q: "A: Swimming is the best exercise. B: I ___ so, but not everyone can swim.", options: ["suppose", "agree", "see"], answer: 0, explain: "**I suppose so**." },
          { type: "choice", q: "I see your ___, but I still think it's too dangerous.", options: ["point", "idea", "view of"], answer: 0, explain: "**I see your point**." },
          { type: "choice", q: "From my ___, team sports are better than going to the gym.", options: ["perspective", "concern", "point"], answer: 0, explain: "**From my perspective**." }
        ]
      },
      {
        title: "Лексика: фізичні вправи",
        intro: "Обери слово.",
        items: [
          { type: "choice", q: "Yoga improves your ___ — you can touch your toes.", options: ["stamina", "flexibility", "strength"], answer: 1, explain: "**flexibility**." },
          { type: "choice", q: "Marathon runners need a lot of ___.", options: ["stamina", "incentive", "flexibility"], answer: 0, explain: "**stamina** — витривалість." },
          { type: "choice", q: "Lifting weights builds ___.", options: ["flexibility", "strength", "habit"], answer: 1, explain: "**strength**." },
          { type: "choice", q: "Swimming is ___ — it's gentle on your joints.", options: ["vigorous", "high-impact", "low-impact"], answer: 2, explain: "**low-impact**." },
          { type: "choice", q: "Running fast uphill is ___ exercise.", options: ["moderate", "low", "vigorous"], answer: 2, explain: "**vigorous**." }
        ]
      },
      {
        title: "Лексика: мотивація",
        intro: "Впиши слово.",
        items: [
          { type: "gap", q: "Free sports kit can be a good ___ for teenagers to join a club.", hint: "стимул", answer: ["incentive"], explain: "**incentive**." },
          { type: "gap", q: "Training at 6 a.m. every day takes a lot of ___.", hint: "дисципліна", answer: ["discipline"], explain: "**discipline**." },
          { type: "gap", q: "Football teaches children ___.", hint: "командна робота", answer: ["teamwork"], explain: "**teamwork**." },
          { type: "gap", q: "After a month, going to the gym became a ___.", hint: "звичка", answer: ["habit"], explain: "**habit**." },
          { type: "gap", q: "My coach gave me lots of ___ when I wanted to quit.", hint: "підтримка", answer: ["encouragement"], explain: "**encouragement**." },
          { type: "gap", q: "Climbing a mountain was a real ___ for me.", hint: "виклик", answer: ["challenge"], explain: "**challenge**." },
          { type: "gap", q: "Winning the race gave her a lot of ___.", hint: "впевненість", answer: ["confidence"], explain: "**confidence**." }
        ]
      }
    ],
    speaking: { intro: "Проведи коротку дискусію: висловлюй думку, погоджуйся частково або не погоджуйся.", questions: ["All children should do sport at school at least once a day. Do you agree?", "Some sports, like boxing and rugby, are too dangerous and should be banned.", "It's the government's duty to provide free gyms for everyone.", "What motivates you to exercise? What stops you?", "Is it better to exercise alone or in a team?", "Which is more important: strength, stamina or flexibility?", "Do professional athletes earn too much money?", "How can people make exercise a daily habit?"], phrases: ["I couldn't agree more.", "That's a fair point, but …", "I see your point, but …", "I agree up to a point.", "On the other hand, …", "As far as I'm concerned, …", "From my perspective, …", "I'm afraid I completely disagree."] }
  },
  {
    level: "B2",
    lesson: "4D",
    title: "B2 · 4D Ancient traditions",
    rules: [
      { title: "Тоді й тепер", text: "**used to / would + інфінітив** — минулі звички; **Traditionally / In the old days** vs **Nowadays / These days**; **whereas** для контрасту.", examples: ["*People would repair things when they broke.*", "*Nowadays we buy new things, whereas in the past we fixed them.*"] },
      { title: "Причина й наслідок", text: "Причина: **Because …, / Due to + іменник**. Наслідок: **, resulting in … / , which has led to … / As a result, … / Because of this, …**", examples: ["*Due to better education, young people have higher ambitions.*", "*People work long hours, which has led to poorer diets.*"] }
    ],
    sections: [
      {
        title: "Лексика: фрази про час",
        intro: "Обери фразу.",
        items: [
          { type: "choice", q: "Hurry up! Time is ___ out.", options: ["going", "running", "coming"], answer: 1, explain: "**time is running out**." },
          { type: "choice", q: "We got to the station just ___ time to catch the train.", options: ["at", "in", "on"], answer: 1, explain: "**just in time** — якраз вчасно (впритул)." },
          { type: "choice", q: "Many ancient traditions are now under ___.", options: ["risk of", "danger", "threat"], answer: 2, explain: "**under threat**." },
          { type: "choice", q: "We have a small window of ___ to fix the problem.", options: ["opportunity", "time", "chance"], answer: 0, explain: "**window of opportunity**." },
          { type: "choice", q: "The storm finally ended — and not a moment too ___.", options: ["late", "soon", "early"], answer: 1, explain: "**not a moment too soon**." },
          { type: "choice", q: "We've finished here. It's time to move ___.", options: ["off", "up", "on"], answer: 2, explain: "**move on**." }
        ]
      },
      {
        title: "Письмо: причина й наслідок",
        intro: "Обери слово.",
        items: [
          { type: "choice", q: "___ improvements in education, people have higher ambitions.", options: ["Due to", "As a result", "Because"], answer: 0, explain: "**Due to + іменник**." },
          { type: "choice", q: "People work long hours, which has ___ to poorer diets.", options: ["resulted", "led", "caused"], answer: 1, explain: "**which has led to**." },
          { type: "choice", q: "Cities have grown, ___ in more job opportunities.", options: ["due", "resulting", "leading"], answer: 1, explain: "**resulting in**." },
          { type: "choice", q: "Fast food is easy to get in cities. As a ___, people cook less.", options: ["effect", "cause", "result"], answer: 2, explain: "**As a result,**" },
          { type: "choice", q: "___ cities have grown, they offer more work.", options: ["Due to", "Because", "Resulting"], answer: 1, explain: "**Because + речення**." }
        ]
      },
      {
        title: "Тоді й тепер: впиши слово",
        intro: "Одне слово.",
        items: [
          { type: "gap", q: "In the old days, people ___ make their own bread.", hint: "звичка в минулому", answer: ["would", "used"], explain: "**would / used to**." },
          { type: "gap", q: "___, most people shop in supermarkets.", hint: "нині", answer: ["nowadays"], explain: "**Nowadays**." },
          { type: "gap", q: "We buy ready meals, ___ our grandparents cooked everything.", hint: "тоді як", answer: ["whereas", "while"], explain: "**whereas**." },
          { type: "gap", q: "My family tries to ___ old traditions at Christmas.", hint: "зберігати", answer: ["preserve", "keep"], explain: "**preserve**." }
        ]
      }
    ],
    speaking: { intro: "Порівняй традиційний і сучасний спосіб життя у твоїй родині чи місті.", questions: ["What traditions does your family preserve?", "How has life changed between your grandparents' generation and yours?", "Which old traditions are under threat in your country? Why?", "Is our modern-day lifestyle better or worse than in the past?", "What would your grandparents do that people don't do nowadays?", "Which traditions do you think the next generation will keep?", "What do you think is the biggest change caused by technology?", "Is there a tradition you would like to bring back?"], phrases: ["I would say that my lifestyle is different from …", "Nowadays …, whereas in the past …", "Traditionally / In the old days, …", "They used to / would …", "We still have …, but it's …", "These days, it seems like …", "Our modern-day lifestyle is much more … than …", "Due to …, … / As a result, …"] }
  },
  {
    level: "B2",
    lesson: "5A",
    title: "B2 · 5A First day!",
    rules: [
      { title: "Past simple — головні події історії", text: "Послідовні події в минулому.", examples: ["*I arrived, parked the car and went inside.*"] },
      { title: "Past perfect simple — що сталося ДО", text: "**had + V3** — дія завершилася **раніше** за іншу минулу подію.", examples: ["*By the time I noticed him, I'd already met thirty people.*", "*I'd only passed my test the year before.*"] },
      { title: "Past perfect continuous — що тривало ДО", text: "**had been + V-ing** — дія **тривала** якийсь час до моменту в минулому (часто з for/since).", examples: ["*I'd been trying to get a place for ages, so I was excited.*", "*I'd been making small talk for hours and was exhausted.*"] },
      { title: "Порівняй", text: "Кількість/результат → simple; тривалість/процес → continuous. Дієслова стану — лише simple.", examples: ["*She'd written three emails.* — *She'd been writing emails all morning.*", "❌ *I'd been knowing him* → ✅ *I'd known him*"] }
    ],
    sections: [
      {
        title: "Граматика: обери форму",
        intro: "Past simple, past perfect simple чи continuous?",
        items: [
          { type: "choice", q: "When I got to the office, the meeting ___.", options: ["had already started", "already started", "had been starting"], answer: 0, explain: "Сталося до мого приходу → **had already started**." },
          { type: "choice", q: "She was tired because she ___ all night.", options: ["worked", "has worked", "had been working"], answer: 2, explain: "Тривала дія до моменту → **had been working**." },
          { type: "choice", q: "I ___ the boss before, so I didn't recognise him.", options: ["had never met", "never meet", "had never been meeting"], answer: 0, explain: "Досвід до моменту → **had never met**." },
          { type: "choice", q: "We ___ for an hour when the manager finally arrived.", options: ["had been waiting", "have waited", "waited"], answer: 0, explain: "Тривалість до події → **had been waiting**." },
          { type: "choice", q: "By the time I noticed the mistake, I ___ the email to everyone.", options: ["had been sending", "had sent", "have sent"], answer: 1, explain: "Завершена дія → **had sent**." },
          { type: "choice", q: "Her eyes were red — she ___.", options: ["had been crying", "cried", "had cried"], answer: 0, explain: "Видимий результат тривалої дії → **had been crying**." },
          { type: "choice", q: "I ___ him for years before we worked together.", options: ["had known", "knew", "had been knowing"], answer: 0, explain: "**know** — дієслово стану." },
          { type: "choice", q: "I opened the door and ___ a strange room.", options: ["had been seeing", "had seen", "saw"], answer: 2, explain: "Послідовні події → **past simple**." }
        ]
      },
      {
        title: "Граматика: впиши дієслово",
        intro: "Past perfect simple або continuous. Скорочення ('d) можна.",
        items: [
          { type: "gap", q: "I ___ (never / visit) London before my interview.", hint: "never visit", answer: ["had never visited", "'d never visited", "d never visited"], explain: "**had never visited**." },
          { type: "gap", q: "It ___ (snow) all night, so the roads were dangerous.", hint: "snow", answer: ["had been snowing", "'d been snowing", "d been snowing"], explain: "**had been snowing**." },
          { type: "gap", q: "I recognised the film because I ___ (already / see) it.", hint: "already see", answer: ["had already seen", "'d already seen", "d already seen"], explain: "**had already seen**." },
          { type: "gap", q: "He was out of breath because he ___ (run).", hint: "run", answer: ["had been running", "'d been running", "d been running"], explain: "**had been running**." },
          { type: "gap", q: "I felt nervous because I ___ (not / drive) a company car before.", hint: "not drive", answer: ["hadn't driven", "had not driven"], explain: "**hadn't driven**." }
        ]
      },
      {
        title: "Лексика: вирази часу",
        intro: "Обери вираз.",
        items: [
          { type: "choice", q: "I'd been looking for a job for ___ — almost a year!", options: ["ages", "a point", "no time"], answer: 0, explain: "**for ages**." },
          { type: "choice", q: "She learnt the new software in ___ time.", options: ["a", "some", "no"], answer: 2, explain: "**in no time** — дуже швидко." },
          { type: "choice", q: "___ the time I got there, everyone had left.", options: ["By", "Up", "In"], answer: 0, explain: "**By the time**." },
          { type: "choice", q: "Up to that ___, everything had gone well.", options: ["time of", "point", "moment of"], answer: 1, explain: "**Up to that point**." },
          { type: "choice", q: "I'd been working there for a ___ before I met the CEO.", options: ["time", "ages", "while"], answer: 2, explain: "**for a while**." }
        ]
      },
      {
        title: "Лексика: вирази з історій",
        intro: "Обери вираз.",
        items: [
          { type: "choice", q: "I didn't recognise my famous boss! I wanted the earth to ___ me up.", options: ["take", "eat", "swallow"], answer: 2, explain: "**wanted the earth to swallow me up**." },
          { type: "choice", q: "I had some time to ___ before the meeting, so I explored.", options: ["lose", "spend on", "kill"], answer: 2, explain: "**time to kill**." },
          { type: "choice", q: "I let curiosity get the ___ of me and opened the door.", options: ["better", "most", "best"], answer: 0, explain: "**curiosity got the better of me**." },
          { type: "choice", q: "I decided to take a ___ inside the room.", options: ["peek", "see", "look at"], answer: 0, explain: "**take a peek**." },
          { type: "choice", q: "I'd been making small ___ for hours and was exhausted.", options: ["talk", "chat", "conversation"], answer: 0, explain: "**small talk**." },
          { type: "choice", q: "I apologised, but he just laughed it ___.", options: ["up", "off", "out"], answer: 1, explain: "**laugh it off**." }
        ]
      }
    ],
    speaking: { intro: "Розкажи історію про свій перший день на роботі, в школі чи університеті. Використовуй past perfect.", questions: ["Tell me about your first day at a new job or school. How did you feel?", "Had you prepared for it? What had you been worried about?", "Have you ever had an embarrassing moment with someone important?", "What's the best way to make a good first impression?", "Do you find small talk easy or difficult?", "What had you expected before you started your current job or course? Was it true?", "Tell a story about a time when everything went wrong.", "What advice would you give someone on their first day at work?"], phrases: ["I'd been looking forward to it for ages.", "By the time I arrived, …", "I'd never … before.", "Up to that point, …", "I was so embarrassed I wanted the earth to swallow me up.", "I had some time to kill, so …", "In the end, …", "Luckily, he just laughed it off."] }
  },
  {
    level: "B2",
    lesson: "5B",
    title: "B2 · 5B Change of plan",
    rules: [
      { title: "Плани, які не здійснилися", text: "**was/were going to + V** · **was meant to / was supposed to + V** · **was hoping to / was planning to + V** · **was thinking of / was planning on / was considering + V-ing**", examples: ["*I was going to study law, but I chose art.*", "*We were supposed to meet at six, but she forgot.*", "*I was thinking of retraining as a nurse.*"] },
      { title: "Увага на форму після дієслова", text: "**supposed / meant / hoping / going + to do**, але **thinking of / planning on / considering + -ing**. **was planning to do** = **was planning on doing**.", examples: ["❌ *I was considering to resign.* → ✅ *I was considering resigning.*", "❌ *We were supposed to meeting.* → ✅ *supposed to meet*"] }
    ],
    sections: [
      {
        title: "Граматика: обери форму",
        intro: "Інфінітив чи -ing?",
        items: [
          { type: "choice", q: "I was thinking of ___ a gym, but it's too expensive.", options: ["join", "to join", "joining"], answer: 2, explain: "**thinking of + -ing**." },
          { type: "choice", q: "We were supposed ___ at six, but she was late.", options: ["meet", "to meet", "meeting"], answer: 1, explain: "**supposed to + V**." },
          { type: "choice", q: "She was considering ___ her job.", options: ["leaving", "leave", "to leave"], answer: 0, explain: "**considering + -ing**." },
          { type: "choice", q: "I was planning ___ in, but my friends called.", options: ["on staying", "staying", "on stay"], answer: 0, explain: "**planning on + -ing** (або planning to stay)." },
          { type: "choice", q: "I was meant ___ my email this morning, but I forgot.", options: ["check", "to check", "checking"], answer: 1, explain: "**meant to + V**." },
          { type: "choice", q: "We were hoping ___ him at the party.", options: ["see", "seeing", "to see"], answer: 2, explain: "**hoping to + V**." },
          { type: "choice", q: "I ___ study medicine, but I changed my mind.", options: ["was going to", "was thinking of", "was considering"], answer: 0, explain: "**was going to + V**." }
        ]
      },
      {
        title: "Граматика: впиши слово",
        intro: "Одне слово.",
        items: [
          { type: "gap", q: "I was ___ to call you yesterday, but I didn't have time.", hint: "мав (за планом)", answer: ["meant", "supposed", "going"], explain: "**meant / supposed / going to**." },
          { type: "gap", q: "She was thinking ___ retraining as a teacher.", hint: "1 слово", answer: ["of", "about"], explain: "**thinking of / about + -ing**." },
          { type: "gap", q: "They were planning ___ moving abroad.", hint: "1 слово", answer: ["on"], explain: "**planning on + -ing**." },
          { type: "gap", q: "I wasn't ___ to enjoy the course, but I loved it!", hint: "очікував", answer: ["expecting"], explain: "**wasn't expecting to …**" }
        ]
      },
      {
        title: "Лексика: робота й кар'єра",
        intro: "Обери слово.",
        items: [
          { type: "choice", q: "I ___ out as a waiter and now I own the restaurant.", options: ["switched", "set", "started"], answer: 2, explain: "**start out**." },
          { type: "choice", q: "She ___ up her own business at 25.", options: ["started", "set", "took"], answer: 1, explain: "**set up**." },
          { type: "choice", q: "He decided to ___ as a nurse after ten years in banking.", options: ["reinvent", "advance", "retrain"], answer: 2, explain: "**retrain as**." },
          { type: "choice", q: "Someone who starts their own company is an ___.", options: ["accountant", "entrepreneur", "employee"], answer: 1, explain: "**entrepreneur**." },
          { type: "choice", q: "I work ___ — just three days a week.", options: ["part-time", "overtime", "full-time"], answer: 0, explain: "**part-time**." },
          { type: "choice", q: "It's never too late to ___ careers.", options: ["set", "start out", "switch"], answer: 2, explain: "**switch careers**." },
          { type: "choice", q: "New skills will help you ___ your career.", options: ["advance", "retrain", "reinvent"], answer: 0, explain: "**advance your career**." }
        ]
      },
      {
        title: "Лексика: сфери роботи",
        intro: "Впиши сферу.",
        items: [
          { type: "gap", q: "Farmers work in ___.", hint: "сільське господарство", answer: ["agriculture"], explain: "**agriculture**." },
          { type: "gap", q: "Builders work in ___.", hint: "будівництво", answer: ["construction"], explain: "**construction**." },
          { type: "gap", q: "She writes for a newspaper — she works in ___.", hint: "журналістика", answer: ["journalism"], explain: "**journalism**." },
          { type: "gap", q: "He helps companies solve problems — he works in ___.", hint: "консалтинг", answer: ["consultancy", "consulting"], explain: "**consultancy**." },
          { type: "gap", q: "She edits books — she works in ___.", hint: "видавництво", answer: ["publishing"], explain: "**publishing**." }
        ]
      }
    ],
    speaking: { intro: "Поговори про кар'єрні плани — ті, що змінилися, і ті, що попереду.", questions: ["What did you want to be when you were a child? What happened to that plan?", "Have you ever changed your plans at the last minute? Why?", "Would you like a portfolio career with several part-time jobs?", "Would you ever retrain for a completely different job?", "What are the pros and cons of being an entrepreneur?", "Which area of work would you never choose? Why?", "Tell me about something you were going to do last year but didn't.", "Is it better to stay in one job or to switch often?"], phrases: ["I was going to …, but …", "I was supposed to …", "I was thinking of …-ing", "I was planning on …-ing", "I was hoping to …", "In the end, I decided to …", "I started out as …", "I'd love to retrain as …"] }
  },
  {
    level: "B2",
    lesson: "5C",
    title: "B2 · 5C You're on mute!",
    rules: [
      { title: "Як описати проблему", text: "**I can't get the … to work / working.** · **There's something wrong with …** · **It keeps + -ing.** · **Every time I …, it …** · **The … isn't working.** · **There seems to be a problem with …**", examples: ["*I can't get the camera to work.*", "*It keeps freezing.*", "*Every time I share my screen, it crashes.*"] },
      { title: "Як запропонувати рішення", text: "**Have you tried + -ing?** · **It might be worth + -ing.** · **It sometimes helps if you + V.** · **Maybe you could + V.** · **Why don't you try + -ing?** · **It's worth a try.**", examples: ["*Have you tried restarting it?*", "*It might be worth checking your connection.*", "*It sometimes helps if you close other apps.*"] }
    ],
    sections: [
      {
        title: "Проблеми й рішення",
        intro: "Обери слово.",
        items: [
          { type: "choice", q: "I can't get the microphone ___.", options: ["work", "to work", "worked"], answer: 1, explain: "**can't get … to work / working**." },
          { type: "choice", q: "My screen keeps ___.", options: ["freezing", "to freeze", "freeze"], answer: 0, explain: "**keep + -ing**." },
          { type: "choice", q: "Have you tried ___ it off and on again?", options: ["to turn", "turning", "turn"], answer: 1, explain: "**Have you tried + -ing?**" },
          { type: "choice", q: "It might be ___ checking your Wi-Fi.", options: ["worth", "helpful", "good"], answer: 0, explain: "**It might be worth + -ing**." },
          { type: "choice", q: "It sometimes helps if you ___ closer to the router.", options: ["moving", "move", "to move"], answer: 1, explain: "**helps if you + V**." },
          { type: "choice", q: "There ___ to be a problem with the sound.", options: ["looks", "is", "seems"], answer: 2, explain: "**There seems to be …**" },
          { type: "choice", q: "___ time I try to join, it crashes.", options: ["Every", "Each of", "All"], answer: 0, explain: "**Every time I …**" },
          { type: "choice", q: "Why don't you try ___ your phone instead?", options: ["to use", "use", "using"], answer: 2, explain: "**try + -ing** — спробувати як варіант." }
        ]
      },
      {
        title: "Лексика: відеодзвінки",
        intro: "Обери слово.",
        items: [
          { type: "choice", q: "We can't hear you — you're on ___!", options: ["echo", "delay", "mute"], answer: 2, explain: "**on mute**." },
          { type: "choice", q: "Your picture isn't moving — it's ___.", options: ["muted", "frozen", "delayed"], answer: 1, explain: "**frozen**." },
          { type: "choice", q: "I can hear myself twice — there's an ___.", options: ["echo", "delay", "volume"], answer: 0, explain: "**echo**." },
          { type: "choice", q: "Your voice arrives a second late — there's a ___.", options: ["link", "delay", "echo"], answer: 1, explain: "**delay**." },
          { type: "choice", q: "I'll put the document in the chat ___.", options: ["room", "box", "window"], answer: 1, explain: "**chat box**." },
          { type: "choice", q: "I can't ___ — it says I'm waiting for the host.", options: ["get in", "get up", "get on"], answer: 0, explain: "**get in**." },
          { type: "choice", q: "Please ___ yourself so we can hear you.", options: ["mute", "unmute", "freeze"], answer: 1, explain: "**unmute**." },
          { type: "choice", q: "Could you turn up the ___? It's very quiet.", options: ["echo", "volume", "host"], answer: 1, explain: "**volume**." }
        ]
      },
      {
        title: "Впиши слово",
        intro: "Одне слово.",
        items: [
          { type: "gap", q: "There's something ___ with my camera.", hint: "1 слово", answer: ["wrong"], explain: "**There's something wrong with …**" },
          { type: "gap", q: "Let me ___ my screen so you can see the slides.", hint: "1 слово", answer: ["share"], explain: "**share my screen**." },
          { type: "gap", q: "Did you get the ___ for the meeting?", hint: "посилання", answer: ["link"], explain: "**link**." },
          { type: "gap", q: "It's worth a ___.", hint: "1 слово", answer: ["try"], explain: "**worth a try**." }
        ]
      }
    ],
    speaking: { intro: "Розіграй діалог: у тебе проблема з відеодзвінком або гаджетом, а співрозмовник пропонує рішення.", questions: ["What problems do you often have with video calls?", "Describe a time when technology went wrong at an important moment.", "What do you do when your internet connection keeps dropping?", "Do you prefer online meetings or face-to-face ones? Why?", "What are the rules of good video call behaviour?", "Your friend's laptop keeps crashing. Give them advice.", "Your microphone isn't working in an online lesson. Explain the problem.", "Have you ever said something embarrassing when you thought you were on mute?"], phrases: ["I can't get … to work.", "There's something wrong with …", "It keeps …-ing.", "Every time I …, it …", "Have you tried …-ing?", "It might be worth …-ing.", "It sometimes helps if you …", "Maybe you could … / It's worth a try."] }
  },
  {
    level: "B2",
    lesson: "5D",
    title: "B2 · 5D Are you a team player?",
    rules: [
      { title: ", which … — коментар до всього речення", text: "Невизначальне відносне речення з **which** може оцінювати **всю попередню ситуацію**. Завжди з комою. Часто: **, which was …/, which is …/, which drives me crazy / , which I found …**", examples: ["*My old team never did the work until the last minute, which was incredibly frustrating.*", "*We had a group lunch, which was really fun.*", "*He offered everyone a promotion except Dennis, which seemed unfair.*"] },
      { title: "Не плутай з what і that", text: "Для коментаря до всього речення — тільки **, which**. ❌ *, what was fun* ❌ *, that was fun*", examples: ["✅ *It rained all day, which was annoying.*"] }
    ],
    sections: [
      {
        title: "Граматика: коментар з which",
        intro: "Обери правильний варіант.",
        items: [
          { type: "choice", q: "We finished the project early, ___ was a nice surprise.", options: ["that", "what", "which"], answer: 2, explain: "Коментар → **, which**." },
          { type: "choice", q: "He's always late, which ___ me crazy.", options: ["drive", "is driving it", "drives"], answer: 2, explain: "**which drives me crazy**." },
          { type: "choice", q: "My boss understood, which I didn't ___.", options: ["expect", "expecting", "expected it"], answer: 0, explain: "**which I didn't expect**." },
          { type: "choice", q: "We worked online, ___ really difficult because of the time differences.", options: ["what was", "that was", "which was"], answer: 2, explain: "**, which was …**" },
          { type: "choice", q: "Which sentence is correct?", options: ["I passed the exam, which is a relief.", "I passed the exam, what is a relief.", "I passed the exam which, is a relief."], answer: 0, explain: "Кома перед **which**." }
        ]
      },
      {
        title: "Граматика: допиши коментар",
        intro: "Напиши 2 слова: which + дієслово.",
        items: [
          { type: "gap", q: "We had pizza together on Fridays, ___ really fun.", hint: "2 слова", answer: ["which was"], explain: "**which was**." },
          { type: "gap", q: "My colleague takes my food from the fridge, ___ me crazy.", hint: "2 слова", answer: ["which drives"], explain: "**which drives me crazy**." },
          { type: "gap", q: "The worst part of the job is over, ___ quite a relief.", hint: "2 слова", answer: ["which is"], explain: "**which is quite a relief**." }
        ]
      },
      {
        title: "Лексика: робота в команді",
        intro: "Обери слово.",
        items: [
          { type: "choice", q: "I like to ___ ideas off other people.", options: ["throw", "share", "bounce"], answer: 2, explain: "**bounce ideas off**." },
          { type: "choice", q: "I'm self-employed, so working alone ___ me.", options: ["suits", "fits", "matches"], answer: 0, explain: "**suits me**." },
          { type: "choice", q: "I'm a bit of a ___ — everything has to be just right.", options: ["team player", "entrepreneur", "perfectionist"], answer: 2, explain: "**perfectionist**." },
          { type: "choice", q: "In a good team, people support ___ other.", options: ["one", "each", "every"], answer: 1, explain: "**support each other**." },
          { type: "choice", q: "My new team gets straight ___ to work.", options: ["down", "up", "on"], answer: 0, explain: "**get straight down to work**." },
          { type: "choice", q: "My old team would leave everything until the last ___.", options: ["second time", "moment", "minute"], answer: 2, explain: "**until the last minute**." }
        ]
      }
    ],
    speaking: { intro: "Обговори: краще працювати самому чи в команді? Наводь приклади з власного досвіду й коментуй їх з which.", questions: ["Do you prefer working alone or in a team? Why?", "Are you a team player? Give an example.", "Describe a good experience of working in a team.", "Describe a bad experience of working in a group.", "What makes a good team leader?", "Are you a bit of a perfectionist? Is that good or bad in a team?", "What kind of people do you find hard to work with?", "Should schools give more group projects? Why/Why not?"], phrases: ["I'm definitely a team player.", "Working alone suits me because …", "I like to bounce ideas off …", "We supported each other, which …", "…, which was incredibly frustrating.", "…, which was really fun.", "I'm a bit of a perfectionist.", "On the plus side, … On the downside, …"] }
  },
  {
    level: "B2",
    lesson: "6A",
    title: "B2 · 6A Pay attention!",
    rules: [
      { title: "Обов'язок і необхідність", text: "**need to + V** (активно), **need to be + V3** або **need + -ing** (пасивне значення: щось треба зробити).", examples: ["*I need to focus.*", "*This essay needs to be rewritten.* = *This essay needs rewriting.*"] },
      { title: "Дозвіл", text: "**be allowed to + V** · **be permitted to + V** (формально) · **let + sb + V** (без to) · **allow / permit + sb + to + V**", examples: ["*We weren't allowed to use phones.*", "*My boss let me leave early.*", "*The school allows students to bring laptops.*"] },
      { title: "Заборона", text: "**not be allowed to / not be permitted to / be forbidden (to + V / from -ing) / forbid sb to + V / mustn't**", examples: ["*Phones are forbidden in the exam room.*", "*Visitors are not permitted to take photos.*"] },
      { title: "Префікси", text: "**re-** — знову (rewrite); **sub-** — під/нижче (subheading); **mis-** — неправильно (misread); **un- / im-** — не (unrealistic, impatient); **dis-** — протилежна дія (disappear).", examples: ["*misunderstand, retrain, sub-zero, dishonest, impractical*"] }
    ],
    sections: [
      {
        title: "Граматика: обери форму",
        intro: "Необхідність, заборона чи дозвіл?",
        items: [
          { type: "choice", q: "My parents ___ me stay up late at weekends.", options: ["allowed", "permitted", "let"], answer: 2, explain: "**let + sb + V** без to." },
          { type: "choice", q: "Students ___ to use calculators in the exam.", options: ["aren't allowed", "aren't let", "don't let"], answer: 0, explain: "**aren't allowed to**." },
          { type: "choice", q: "This report needs ___ before Friday.", options: ["be checked", "to be checked", "to check"], answer: 1, explain: "Пасив → **needs to be checked**." },
          { type: "choice", q: "The car needs ___.", options: ["washing", "washed", "to wash"], answer: 0, explain: "**need + -ing** = треба помити." },
          { type: "choice", q: "Smoking is ___ in all public buildings.", options: ["not let", "forbidden", "not allowing"], answer: 1, explain: "**is forbidden**." },
          { type: "choice", q: "The company ___ employees to work from home on Fridays.", options: ["lets", "is allowed", "allows"], answer: 2, explain: "**allow + sb + to**." },
          { type: "choice", q: "When I was a child, I ___ go out after dark.", options: ["wasn't allowed to", "wasn't let to", "didn't let"], answer: 0, explain: "**wasn't allowed to**." },
          { type: "choice", q: "Visitors are not ___ to take photos inside.", options: ["let", "forbid", "permitted"], answer: 2, explain: "**not permitted to**." }
        ]
      },
      {
        title: "Граматика: впиши слово",
        intro: "Одне слово.",
        items: [
          { type: "gap", q: "Our teacher didn't ___ us leave until we finished.", hint: "дозволити", answer: ["let"], explain: "**let**." },
          { type: "gap", q: "This text needs to be ___ — it's full of mistakes.", hint: "rewrite (V3)", answer: ["rewritten"], explain: "**needs to be rewritten**." },
          { type: "gap", q: "Children are ___ to play football in the courtyard.", hint: "заборонено", answer: ["forbidden"], explain: "**forbidden to**." },
          { type: "gap", q: "Are we ___ to bring food into the library?", hint: "мати дозвіл", answer: ["allowed", "permitted"], explain: "**allowed / permitted to**." }
        ]
      },
      {
        title: "Лексика: префікси",
        intro: "Утвори слово з префіксом.",
        items: [
          { type: "gap", q: "Sorry, I ___ the question. Can you repeat it?", hint: "misunderstand (минулий)", answer: ["misunderstood"], explain: "**misunderstood**." },
          { type: "gap", q: "That plan is completely ___ — we only have a week.", hint: "realistic", answer: ["unrealistic"], explain: "**un-** → **unrealistic**." },
          { type: "gap", q: "Don't be so ___ — the bus will come soon.", hint: "patient", answer: ["impatient"], explain: "**im-** → **impatient**." },
          { type: "gap", q: "It's ___ to copy someone else's work.", hint: "honest", answer: ["dishonest"], explain: "**dis-** → **dishonest**." },
          { type: "gap", q: "I had to ___ my CV three times.", hint: "write again", answer: ["rewrite"], explain: "**re-** → **rewrite**." },
          { type: "gap", q: "Temperatures were ___ all week — minus ten!", hint: "below zero", answer: ["sub-zero", "subzero"], explain: "**sub-zero**." },
          { type: "gap", q: "I ___ the time and missed the train.", hint: "read wrongly (минулий)", answer: ["misread"], explain: "**misread**." },
          { type: "gap", q: "White carpets are ___ in a house with dogs.", hint: "practical", answer: ["impractical"], explain: "**impractical**." }
        ]
      },
      {
        title: "Лексика: увага",
        intro: "Обери слово.",
        items: [
          { type: "choice", q: "Turn off your ___ so your phone doesn't keep beeping.", options: ["notifications", "distractions", "triggers"], answer: 0, explain: "**notifications**." },
          { type: "choice", q: "I always do the easy jobs first — it's a kind of ___.", options: ["procrastination", "concentration", "motivation"], answer: 0, explain: "**procrastination**." },
          { type: "choice", q: "It's hard to ___ and do everything well.", options: ["focus", "multitask", "trigger"], answer: 1, explain: "**multitask**." },
          { type: "choice", q: "Boredom is a common ___ for checking social media.", options: ["control", "trigger", "notification"], answer: 1, explain: "**trigger**." }
        ]
      }
    ],
    speaking: { intro: "Обговори, як уникати відволікань і бути продуктивним.", questions: ["What distracts you most when you study or work?", "How often do you check your phone? What triggers it?", "What rules did you have to follow at school? What weren't you allowed to do?", "Should phones be forbidden in classrooms?", "What jobs at home need doing at the moment?", "Are you good at multitasking?", "What do you do when you procrastinate?", "What tips would you give someone who can't concentrate?"], phrases: ["My biggest distraction is …", "We weren't allowed to …", "Our teachers let us …", "… needs doing / needs to be done.", "I think phones should be …", "One thing that helps me focus is …", "I tend to put off …", "It's impossible to …"] }
  },
  {
    level: "B2",
    lesson: "6B",
    title: "B2 · 6B Quiet",
    rules: [
      { title: "Непрямі накази, прохання, поради", text: "**tell / ask / order / advise / remind / warn + sb + (not) to + V**", examples: ["*'Get back to your desk!'* → *She told me to get back to my desk.*", "*'Could you open the door?'* → *She asked me to open the door.*", "*'Don't work at the weekend.'* → *She advised me not to work at the weekend.*"] },
      { title: "Інші дієслова непрямої мови", text: "**+ -ing**: deny, regret, admit, suggest · **+ prep + -ing**: apologise for, accuse sb of, insist on · **+ to + V**: refuse, threaten, offer, agree, promise · **+ that**: claim, admit, emphasise, doubt, insist", examples: ["*He denied breaking the vase.*", "*She apologised for waking me.*", "*They accused him of lying.*", "*Her manager threatened to sack her.*"] }
    ],
    sections: [
      {
        title: "Граматика: перетвори в непряму мову",
        intro: "Обери правильний варіант.",
        items: [
          { type: "choice", q: "'Please stop talking.' → She asked me ___ talking.", options: ["to stop", "stop", "stopping"], answer: 0, explain: "**asked sb to + V**." },
          { type: "choice", q: "'Don't call him.' → She advised me ___ him.", options: ["don't call", "not to call", "to not calling"], answer: 1, explain: "**advised sb not to + V**." },
          { type: "choice", q: "'Wait here!' → The officer ___ me to wait.", options: ["said", "ordered", "suggested"], answer: 1, explain: "**ordered sb to**." },
          { type: "choice", q: "'I didn't break it!' → He denied ___ it.", options: ["that break", "breaking", "to break"], answer: 1, explain: "**deny + -ing**." },
          { type: "choice", q: "'Sorry I woke you.' → She apologised ___ me.", options: ["to wake", "waking", "for waking"], answer: 2, explain: "**apologise for + -ing**." },
          { type: "choice", q: "'You lied!' → They accused him ___.", options: ["to lie", "of lying", "for lying"], answer: 1, explain: "**accuse sb of + -ing**." },
          { type: "choice", q: "'I'll sack you!' → Her manager threatened ___ her.", options: ["to sack", "of sacking", "sacking"], answer: 0, explain: "**threaten to + V**." },
          { type: "choice", q: "'Don't forget to bring your passport.' → He reminded me ___ my passport.", options: ["to bring", "of bringing", "bringing"], answer: 0, explain: "**remind sb to + V**." }
        ]
      },
      {
        title: "Граматика: впиши",
        intro: "Напиши 2–3 слова.",
        items: [
          { type: "gap", q: "'Go home early.' → The doctor told him ___ early.", hint: "2 слова", answer: ["to go home"], explain: "**told him to go home**." },
          { type: "gap", q: "'Arrive by nine.' → She advised her ___ by nine.", hint: "2 слова", answer: ["to arrive"], explain: "**advised her to arrive**." },
          { type: "gap", q: "'I wasted so much time.' → I regret ___ so much time.", hint: "1 слово", answer: ["wasting"], explain: "**regret + -ing**." },
          { type: "gap", q: "'You can't work from home.' → She refused ___ me work from home.", hint: "2 слова", answer: ["to let"], explain: "**refused to let**." }
        ]
      },
      {
        title: "Лексика: дієслова непрямої мови",
        intro: "Обери дієслово.",
        items: [
          { type: "choice", q: "'Yes, OK, it was me who ate the cake.' → He ___ eating the cake.", options: ["threatened", "admitted", "denied"], answer: 1, explain: "**admit**." },
          { type: "choice", q: "'Why don't we work in the café?' → She ___ working in the café.", options: ["insisted", "suggested", "claimed"], answer: 1, explain: "**suggest + -ing**." },
          { type: "choice", q: "'I'm the best player in the team.' → He ___ to be the best player.", options: ["apologised", "reminded", "claimed"], answer: 2, explain: "**claim**." },
          { type: "choice", q: "'Practice is REALLY important.' → She ___ the importance of practice.", options: ["emphasised", "doubted", "denied"], answer: 0, explain: "**emphasise**." },
          { type: "choice", q: "'I'm not sure he'll come.' → She ___ that he would come.", options: ["admitted", "doubted", "insisted"], answer: 1, explain: "**doubt**." },
          { type: "choice", q: "'I'll pay — no, really, I'll pay!' → He ___ on paying.", options: ["refused", "suggested", "insisted"], answer: 2, explain: "**insist on + -ing**." }
        ]
      },
      {
        title: "Лексика: інтроверти",
        intro: "Обери слово.",
        items: [
          { type: "choice", q: "Introverts often need time alone to ___.", options: ["recharge", "remind", "refuse"], answer: 0, explain: "**recharge**." },
          { type: "choice", q: "There are no walls in our office — it's ___.", options: ["open-plan", "team-building", "public"], answer: 0, explain: "**open-plan office**." },
          { type: "choice", q: "Being quiet doesn't always mean being ___.", options: ["loud", "outgoing", "shy"], answer: 2, explain: "**shy**." },
          { type: "choice", q: "Someone who loves parties and talking is an ___.", options: ["extrovert", "insomniac", "introvert"], answer: 0, explain: "**extrovert**." }
        ]
      }
    ],
    speaking: { intro: "Поговори про інтровертів і екстравертів. Перекажи, що тобі колись казали або радили, — в непрямій мові.", questions: ["Are you more of an introvert or an extrovert?", "Do you prefer working in an open-plan office or a quiet room?", "What do you think of team-building activities?", "What's the best advice anyone has ever given you? Report it.", "Has a teacher or boss ever told you to do something you didn't want to do?", "Have you ever apologised for something you didn't do?", "Do schools and workplaces favour extroverts? Why?", "How do you recharge after a busy day?"], phrases: ["I'd say I'm quite introverted / extroverted.", "My teacher once told me to …", "My parents always advised me not to …", "She asked me to …", "He insisted on …-ing.", "I regret …-ing.", "I need time alone to recharge.", "It depends on the situation."] }
  },
  {
    level: "B2",
    lesson: "6C",
    title: "B2 · 6C Here's my advice",
    rules: [
      { title: "Як попросити поради", text: "**Can I ask your advice about …? · What would you advise me to do? · What would you recommend? · If you were me, what would you do? · Do you think I should …?**", examples: ["*What would you advise me to do?*"] },
      { title: "Як порадити тактовно", text: "Пом'якшуємо: **Have you considered + -ing? · It might be a good idea to … · You ought to … · If I were you, I'd … · I might be wrong, but … · Don't take this the wrong way, but … · Don't get me wrong, but … · To be honest, …**", examples: ["*Don't take this the wrong way, but you spend a lot on clothes.*", "*Have you considered getting some guitar lessons?*", "*If I were you, I'd stay at university.*"] }
    ],
    sections: [
      {
        title: "Порада: обери слово",
        intro: "Обери правильний варіант.",
        items: [
          { type: "choice", q: "Have you considered ___ to him?", options: ["writing", "to write", "write"], answer: 0, explain: "**considered + -ing**." },
          { type: "choice", q: "If I ___ you, I'd talk to your manager.", options: ["am", "would be", "were"], answer: 2, explain: "**If I were you**." },
          { type: "choice", q: "Don't take this the wrong ___, but you're always late.", options: ["way", "side", "idea"], answer: 0, explain: "**Don't take this the wrong way, but …**" },
          { type: "choice", q: "You ___ to listen to your parents.", options: ["should", "ought", "might"], answer: 1, explain: "**ought to**." },
          { type: "choice", q: "It might be a good ___ to save some money.", options: ["idea", "point", "advice"], answer: 0, explain: "**a good idea to**." },
          { type: "choice", q: "What would you ___ me to do?", options: ["advise", "recommend me", "advice"], answer: 0, explain: "Дієслово → **advise**." },
          { type: "choice", q: "To be ___, I don't think it's a good plan.", options: ["honest", "true", "sincere of"], answer: 0, explain: "**To be honest**." },
          { type: "choice", q: "Can I ask your ___ about something?", options: ["advice", "advices", "advise"], answer: 0, explain: "Іменник → **advice** (незлічуване)." }
        ]
      },
      {
        title: "Лексика: get і take",
        intro: "Обери дієслово.",
        items: [
          { type: "choice", q: "Don't ___ it personally — he's rude to everyone.", options: ["take", "make", "get"], answer: 0, explain: "**take it personally**." },
          { type: "choice", q: "I'd love to ___ involved in the charity project.", options: ["make", "take", "get"], answer: 2, explain: "**get involved**." },
          { type: "choice", q: "Go to the cinema — it'll ___ your mind off the exam.", options: ["put", "get", "take"], answer: 2, explain: "**take your mind off**." },
          { type: "choice", q: "I can't ___ through to my son — he never listens.", options: ["get", "go", "take"], answer: 0, explain: "**get through to**." },
          { type: "choice", q: "Talk to me. It's good to ___ things off your chest.", options: ["take", "put", "get"], answer: 2, explain: "**get something off your chest**." },
          { type: "choice", q: "I didn't reply, but he still didn't ___ the message.", options: ["get", "take", "have"], answer: 0, explain: "**get the message**." },
          { type: "choice", q: "He never ___ advice from anyone.", options: ["gets", "makes", "takes"], answer: 2, explain: "**take advice**." }
        ]
      },
      {
        title: "Впиши слово",
        intro: "Одне слово.",
        items: [
          { type: "gap", q: "Don't get me ___, but I think you need more practice.", hint: "1 слово", answer: ["wrong"], explain: "**Don't get me wrong, but …**" },
          { type: "gap", q: "I ___ be wrong, but I think it's too expensive.", hint: "можливо", answer: ["might", "may", "could"], explain: "**I might be wrong, but …**" },
          { type: "gap", q: "What would you ___ in my situation?", hint: "рекомендувати", answer: ["recommend", "do"], explain: "**recommend**." },
          { type: "gap", q: "Take your ___ — there's no rush.", hint: "1 слово", answer: ["time"], explain: "**take your time**." }
        ]
      }
    ],
    speaking: { intro: "Розіграй ситуацію: друг просить поради. Порадь тактовно, не ображаючи.", questions: ["Your friend wants to quit university to play in a band, but isn't very good. What do you say?", "Your friend needs a new car but spends all their money on clothes. Advise them.", "A colleague is always late for meetings. How would you tell them?", "Who do you usually ask for advice? Why?", "What's the worst advice you've ever been given?", "Do you find it easy to take advice?", "Is it better to be honest or kind when giving advice?", "What helps you take your mind off stress?"], phrases: ["Can I ask your advice about …?", "What would you advise me to do?", "Have you considered …-ing?", "It might be a good idea to …", "If I were you, I'd …", "Don't take this the wrong way, but …", "I might be wrong, but …", "To be honest, …"] }
  },
  {
    level: "B2",
    lesson: "6D",
    title: "B2 · 6D Would I lie to you?",
    rules: [
      { title: "Фрази, щоб виграти час", text: "Коли треба подумати або не хочеш відповідати одразу: **Let me think. · That's a good / interesting question. · That's a good point. · I'll have to think about this. · I'm just trying to remember. · That's a difficult question for me to answer.**", examples: ["*A: When did it happen? B: Let me think … I'm just trying to remember. It was 2011.*"] }
    ],
    sections: [
      {
        title: "Фрази-заповнювачі",
        intro: "Обери фразу.",
        items: [
          { type: "choice", q: "A: What year was it? B: Hmm, I'm just trying to ___.", options: ["remember", "think", "answer"], answer: 0, explain: "**I'm just trying to remember.**" },
          { type: "choice", q: "That's a ___ question for me to answer.", options: ["difficulty", "difficult", "hard to"], answer: 1, explain: "**That's a difficult question for me to answer.**" },
          { type: "choice", q: "Let me ___.", options: ["think", "to think", "thinking"], answer: 0, explain: "**Let me think.**" },
          { type: "choice", q: "I'll have to ___ about this.", options: ["think", "thinking", "thought"], answer: 0, explain: "**I'll have to think about this.**" },
          { type: "choice", q: "A: Why didn't you tell anyone? B: That's an ___ question!", options: ["interest", "interesting", "interested"], answer: 1, explain: "**That's an interesting question.**" },
          { type: "choice", q: "Why do people use these phrases?", options: ["to show they're angry", "to end the conversation", "to gain time while thinking"], answer: 2, explain: "Щоб **виграти час**, поки думаєш." }
        ]
      },
      {
        title: "Лексика: правда чи брехня",
        intro: "Обери слово.",
        items: [
          { type: "choice", q: "Her story was so ___ that everybody believed it.", options: ["suspicious", "true", "convincing"], answer: 2, explain: "**convincing**." },
          { type: "choice", q: "Did that really happen, or did you ___ it up?", options: ["make", "do", "take"], answer: 0, explain: "**make up**." },
          { type: "choice", q: "He was smiling too much — his face gave him ___.", options: ["away", "up", "off"], answer: 0, explain: "**give someone away**." },
          { type: "choice", q: "I think she's telling the ___.", options: ["truth", "lie", "true"], answer: 0, explain: "**tell the truth**." },
          { type: "choice", q: "Something about his answer sounds ___.", options: ["honest", "convinced", "suspicious"], answer: 2, explain: "**suspicious**." }
        ]
      },
      {
        title: "Впиши слово",
        intro: "Одне слово.",
        items: [
          { type: "gap", q: "Would I ___ to you?", hint: "брехати", answer: ["lie"], explain: "**lie to someone**." },
          { type: "gap", q: "That's a good ___. I hadn't thought of that.", hint: "1 слово", answer: ["point"], explain: "**That's a good point.**" },
          { type: "gap", q: "One ___ on the show told a story about Pelé.", hint: "учасник шоу", answer: ["panellist", "panelist"], explain: "**panellist**." }
        ]
      }
    ],
    speaking: { intro: "Зіграй у «Would I lie to you?»: розкажи історію (правдиву чи вигадану). Співрозмовник ставить питання й вгадує. Коли треба подумати — використовуй фрази-заповнювачі.", questions: ["Tell a story about meeting someone famous — true or false?", "Tell a story about the strangest thing you have ever eaten.", "Tell a story about a time you got lost.", "Tell a story about an unusual talent or hobby you have.", "Tell a story about the most embarrassing moment of your life.", "Are you good at telling when someone is lying? How?", "Is it ever OK to lie? When?", "What gives people away when they're lying?"], phrases: ["Let me think.", "That's a good question.", "That's an interesting question.", "I'll have to think about this.", "I'm just trying to remember.", "That's a difficult question for me to answer.", "That sounds a bit suspicious …", "I think you're telling the truth / making it up."] }
  },
  {
    level: "B2",
    lesson: "7A",
    title: "B2 · 7A An unexpected passion",
    rules: [
      { title: "Здогадки про минуле", text: "**must have + V3** — майже впевнені, що так було. **might / could / may have + V3** — можливо. **can't / couldn't have + V3** — майже впевнені, що ні.", examples: ["*It must have been strange for his family.*", "*He might have had the talent since he was a child.*", "*It can't have been easy for his neighbours!*"] },
      { title: "Пасив", text: "**modal + have been + V3**", examples: ["*His brain could have been affected by the lightning.*"] },
      { title: "Складні прикметники", text: "Через дефіс. Числівник + іменник **в однині**: *a ten-year-old boy* (❌ *ten years old boy*). Також: *time-consuming, life-changing, second-hand, world-famous, widely respected*.", examples: ["*a two-hour film*, *a five-star hotel*"] }
    ],
    sections: [
      {
        title: "Граматика: must, might чи can't have?",
        intro: "Обери модальне дієслово.",
        items: [
          { type: "choice", q: "She's soaking wet. She ___ been caught in the rain.", options: ["must have", "might not have", "can't have"], answer: 0, explain: "Майже впевнені → **must have**." },
          { type: "choice", q: "He ___ seen me — he walked straight past without saying hello.", options: ["must have", "should have", "can't have"], answer: 2, explain: "Майже впевнені, що ні → **can't have**." },
          { type: "choice", q: "I'm not sure where she is. She ___ gone home early.", options: ["can't have", "might have", "must have"], answer: 1, explain: "Можливо → **might have**." },
          { type: "choice", q: "It ___ been easy learning the piano while working full time.", options: ["must", "mustn't have", "can't have"], answer: 2, explain: "**can't have been easy**." },
          { type: "choice", q: "The window is broken. Someone ___ thrown a ball at it.", options: ["couldn't", "can't have", "could have"], answer: 2, explain: "Можливо → **could have**." },
          { type: "choice", q: "His brain might have been ___ by the lightning strike.", options: ["affected", "affecting", "affect"], answer: 0, explain: "Пасив → **have been affected**." },
          { type: "choice", q: "They ___ forgotten about the party — they're never late.", options: ["must have", "can't", "might not to have"], answer: 0, explain: "Впевнені → **must have**." }
        ]
      },
      {
        title: "Граматика: впиши",
        intro: "Напиши 2–3 слова: модальне + have + V3.",
        items: [
          { type: "gap", q: "I'm sure it was scary for his wife. → It ___ scary for his wife.", hint: "3 слова", answer: ["must have been"], explain: "**must have been**." },
          { type: "gap", q: "Perhaps he heard the song on the radio. → He ___ the song on the radio.", hint: "3 слова", answer: ["might have heard", "could have heard", "may have heard"], explain: "**might / could / may have heard**." },
          { type: "gap", q: "I'm sure she didn't know. → She ___ known.", hint: "2 слова", answer: ["can't have", "couldn't have"], explain: "**can't / couldn't have known**." }
        ]
      },
      {
        title: "Лексика: складні прикметники",
        intro: "Обери прикметник.",
        items: [
          { type: "choice", q: "He bought a ___ piano from a friend.", options: ["life-changing", "world-famous", "second-hand"], answer: 2, explain: "**second-hand**." },
          { type: "choice", q: "Learning an instrument is very ___ — it takes hours every day.", options: ["widely respected", "time-consuming", "long-lasting"], answer: 1, explain: "**time-consuming**." },
          { type: "choice", q: "Moving abroad was a ___ experience.", options: ["second-hand", "time-consuming", "life-changing"], answer: 2, explain: "**life-changing**." },
          { type: "choice", q: "Which is correct?", options: ["a ten-years-old boy", "a ten-year-old boy", "a ten years old boy"], answer: 1, explain: "Іменник в однині: **ten-year-old**." },
          { type: "choice", q: "The accident had ___ effects on his health.", options: ["hard-working", "long-lasting", "all-consuming"], answer: 1, explain: "**long-lasting**." },
          { type: "choice", q: "Music became his ___ passion — he thought about nothing else.", options: ["all-consuming", "second-hand", "widely"], answer: 0, explain: "**all-consuming**." }
        ]
      },
      {
        title: "Лексика: випадок і удача",
        intro: "Обери вираз.",
        items: [
          { type: "choice", q: "The news came like a bolt from the ___.", options: ["sun", "blue", "sky"], answer: 1, explain: "**a bolt from the blue**." },
          { type: "choice", q: "I found my dream job by ___ — I saw an ad on a bus.", options: ["fluke of", "chance", "luckily"], answer: 1, explain: "**by chance**." },
          { type: "choice", q: "Getting that ticket was a real stroke of ___.", options: ["luck", "lucky", "chance"], answer: 0, explain: "**a stroke of luck**." },
          { type: "choice", q: "We have the same birthday? What a ___!", options: ["accident", "chance", "coincidence"], answer: 2, explain: "**coincidence**." },
          { type: "choice", q: "His life changed in an ___.", options: ["accident", "instant", "chance"], answer: 1, explain: "**in an instant**." }
        ]
      }
    ],
    speaking: { intro: "Розкажи про захоплення, яке з'явилося несподівано. Роби припущення про чужі історії з must/might/can't have.", questions: ["What are your passions? How did you become interested in them?", "Have you ever suddenly developed an interest in something new?", "If you could suddenly develop any skill, what would it be?", "Tell me about a chance event that changed your life.", "Your friend didn't come to your party and didn't call. What might have happened?", "A famous singer cancelled a concert at the last minute. Speculate why.", "What was the most life-changing decision you've made?", "Do you believe in luck or in hard work?"], phrases: ["It must have been …", "He might / could have …", "She can't have …", "It came like a bolt from the blue.", "By chance, …", "It was a real stroke of luck.", "It was a life-changing experience.", "In an instant, everything changed."] }
  },
  {
    level: "B2",
    lesson: "7B",
    title: "B2 · 7B I wish!",
    rules: [
      { title: "Жаль про минуле", text: "**I wish / If only + past perfect (had + V3)** — шкодуємо про те, що сталося чи не сталося. **should(n't) have + V3** — критика себе чи інших.", examples: ["*I wish I'd stayed with the band.*", "*If only I'd kept going with it.*", "*I should have gone to the trial.*", "*I shouldn't have left my first job.*"] },
      { title: "Бажання про теперішнє", text: "**I wish / If only + past simple** — хотілося б, щоб зараз було інакше. **I wish I could …** — про вміння.", examples: ["*I wish I lived by the sea.*", "*I wish I could speak Italian.*"] },
      { title: "Не плутай", text: "Минуле → **had + V3**; теперішнє → **past simple**. **If only** — емоційніше за **I wish**.", examples: ["*I wish I knew the answer.* (зараз)", "*I wish I'd known the answer.* (тоді)"] }
    ],
    sections: [
      {
        title: "Граматика: обери форму",
        intro: "Теперішнє чи минуле?",
        items: [
          { type: "choice", q: "I didn't go to university. Now I wish I ___.", options: ["had gone", "went", "would go"], answer: 0, explain: "Жаль про минуле → **had gone**." },
          { type: "choice", q: "I wish I ___ the guitar. It looks so fun!", options: ["could play", "had played", "can play"], answer: 0, explain: "Уміння зараз → **could play**." },
          { type: "choice", q: "If only I ___ so much money on that course!", options: ["hadn't spent", "didn't spend", "wouldn't spend"], answer: 0, explain: "Минуле → **hadn't spent**." },
          { type: "choice", q: "You ___ told me about the party! I would have come.", options: ["must have", "should have", "wish"], answer: 1, explain: "Критика → **should have**." },
          { type: "choice", q: "I wish I ___ in a bigger flat. Ours is tiny.", options: ["lived", "live", "had lived"], answer: 0, explain: "Зараз → **lived**." },
          { type: "choice", q: "I shouldn't ___ so much cake last night.", options: ["eat", "have eaten", "had eaten"], answer: 1, explain: "**shouldn't have + V3**." },
          { type: "choice", q: "I wish I ___ the job offer. It was a great opportunity.", options: ["accepted", "would accept", "had accepted"], answer: 2, explain: "Минуле → **had accepted**." }
        ]
      },
      {
        title: "Граматика: впиши дієслово",
        intro: "Використай had + V3 або should have + V3.",
        items: [
          { type: "gap", q: "I wish I ___ (stay) in touch with my school friends.", hint: "stay", answer: ["had stayed", "'d stayed", "d stayed"], explain: "**had stayed**." },
          { type: "gap", q: "If only I ___ (not / leave) my first job!", hint: "not leave", answer: ["hadn't left", "had not left"], explain: "**hadn't left**." },
          { type: "gap", q: "I ___ (should / learn) languages earlier.", hint: "should learn", answer: ["should have learnt", "should have learned", "should've learnt", "should've learned"], explain: "**should have learnt**." },
          { type: "gap", q: "I wish I ___ (know) how difficult it was going to be.", hint: "know", answer: ["had known", "'d known", "d known"], explain: "**had known**." }
        ]
      },
      {
        title: "Лексика: ідіоми",
        intro: "Обери ідіому.",
        items: [
          { type: "choice", q: "The tickets sold out in ten minutes. I ___.", options: ["went back to the drawing board", "missed the boat", "was a piece of cake"], answer: 1, explain: "**miss the boat** — упустити шанс." },
          { type: "choice", q: "Losing my job was a blessing in ___ — now I have my own business.", options: ["hiding", "secret", "disguise"], answer: 2, explain: "**a blessing in disguise**." },
          { type: "choice", q: "I thought teaching would be a ___ of cake. How wrong I was!", options: ["bit", "piece", "slice"], answer: 1, explain: "**a piece of cake**." },
          { type: "choice", q: "The investors rejected our idea, so it's back to the drawing ___.", options: ["paper", "table", "board"], answer: 2, explain: "**back to the drawing board**." },
          { type: "choice", q: "Football? No, it's just not my cup of ___.", options: ["cake", "tea", "coffee"], answer: 1, explain: "**not my cup of tea**." },
          { type: "choice", q: "I moved to the city, but now I miss the countryside. The grass is always ___ on the other side.", options: ["better", "nicer", "greener"], answer: 2, explain: "**the grass is always greener …**" }
        ]
      }
    ],
    speaking: { intro: "Поговори про свої жалкування — великі й маленькі. Використовуй I wish, If only, should have та ідіоми.", questions: ["Is there anything you wish you had done differently at school?", "What's something you should have done last year but didn't?", "Have you ever missed the boat with an opportunity?", "Tell me about something that turned out to be a blessing in disguise.", "What's something people think is fun, but isn't your cup of tea?", "Have you ever thought the grass was greener on the other side?", "What skill do you wish you had right now?", "Is it useful to have regrets? Why/Why not?"], phrases: ["I wish I'd …", "If only I hadn't …", "I should have …", "I shouldn't have …", "I wish I could …", "It turned out to be a blessing in disguise.", "I missed the boat.", "It's just not my cup of tea."] }
  },
  {
    level: "B2",
    lesson: "7C",
    title: "B2 · 7C Let me explain",
    rules: [
      { title: "Етапи по порядку", text: "**To begin with, … · The next step is to … · Once you've done that, … · After that, … · The final stage involves + -ing …**", examples: ["*To begin with, you'll want to get your ingredients together.*"] },
      { title: "Обов'язкове й необов'язкове", text: "Необхідно: **It's essential that you … / Make sure you …**. За бажанням: **I would recommend + -ing · If you want, you can … · This is optional.**", examples: ["*It's essential that you stir it.*", "*I would recommend using olive oil.*"] },
      { title: "Попередження", text: "**Be careful not to + V · Avoid + -ing · Make sure you don't …**", examples: ["*Be careful not to overcook them.*", "*Avoid taking it out too early.*"] }
    ],
    sections: [
      {
        title: "Як описати процес",
        intro: "Обери слово.",
        items: [
          { type: "choice", q: "To ___ with, you'll need flour, eggs and milk.", options: ["start off", "first", "begin"], answer: 2, explain: "**To begin with**." },
          { type: "choice", q: "The next ___ is to make the sauce.", options: ["point", "step", "stage of"], answer: 1, explain: "**The next step is …**" },
          { type: "choice", q: "Once you've ___ that, add the cheese.", options: ["done", "made", "did"], answer: 0, explain: "**Once you've done that**." },
          { type: "choice", q: "I would recommend ___ fresh tomatoes.", options: ["using", "use", "to use"], answer: 0, explain: "**recommend + -ing**." },
          { type: "choice", q: "Be careful not ___ it.", options: ["burning", "burn", "to burn"], answer: 2, explain: "**Be careful not to + V**." },
          { type: "choice", q: "Avoid ___ the oven door too early.", options: ["open", "opening", "to open"], answer: 1, explain: "**Avoid + -ing**." },
          { type: "choice", q: "The final stage ___ baking the dish for 40 minutes.", options: ["is involve", "involves to", "involves"], answer: 2, explain: "**The final stage involves + -ing**." },
          { type: "choice", q: "Adding herbs is ___ — you don't have to.", options: ["essential", "careful", "optional"], answer: 2, explain: "**optional**." }
        ]
      },
      {
        title: "Лексика: фразові дієслова",
        intro: "Обери дієслово.",
        items: [
          { type: "choice", q: "Don't ___ any important details.", options: ["go over", "slow down", "leave out"], answer: 2, explain: "**leave out**." },
          { type: "choice", q: "Let's ___ the basics again before we start.", options: ["go over", "leave out", "get across"], answer: 0, explain: "**go over**." },
          { type: "choice", q: "___ the process into smaller stages.", options: ["Break down", "Figure out", "Go into"], answer: 0, explain: "**break down**." },
          { type: "choice", q: "I won't ___ all the details now.", options: ["go over", "go into", "get across"], answer: 1, explain: "**go into** details." },
          { type: "choice", q: "Use a diagram to get the information ___.", options: ["through", "out", "across"], answer: 2, explain: "**get across**." },
          { type: "choice", q: "I couldn't ___ how the app works, so I asked my son.", options: ["leave out", "figure out", "break down"], answer: 1, explain: "**figure out**." },
          { type: "choice", q: "You're speaking too fast — please ___.", options: ["go over", "break down", "slow down"], answer: 2, explain: "**slow down**." },
          { type: "choice", q: "Let's talk the plan ___ before the meeting.", options: ["across", "into", "through"], answer: 2, explain: "**talk something through**." }
        ]
      },
      {
        title: "Впиши слово",
        intro: "Одне слово.",
        items: [
          { type: "gap", q: "It's ___ that you stir it, so it stays smooth.", hint: "обов'язково", answer: ["essential", "important", "vital"], explain: "**It's essential that …**" },
          { type: "gap", q: "If you ___, you can add my secret ingredient.", hint: "1 слово", answer: ["want", "like", "wish"], explain: "**If you want, …**" },
          { type: "gap", q: "Be ___ not to add too much salt.", hint: "обережний", answer: ["careful"], explain: "**Be careful not to …**" }
        ]
      }
    ],
    speaking: { intro: "Поясни співрозмовнику, як щось зробити: приготувати страву, полагодити річ, спланувати подорож. Розбий процес на етапи.", questions: ["Explain how to make your favourite dish.", "Explain how you make tea or coffee — exactly the way you like it.", "Explain how to use an app you use every day.", "Explain how to plan a trip abroad.", "Explain a task you do in your job or studies.", "What is the most difficult thing you've ever had to explain to someone?", "Who is good at explaining things in your life? Why?", "Do you prefer learning from videos, books or people?"], phrases: ["To begin with, you'll want to …", "The next step is to …", "Once you've done that, …", "I would recommend …-ing", "It's essential that you …", "If you want, you can …", "Be careful not to …", "The final stage involves …"] }
  },
  {
    level: "B2",
    lesson: "7D",
    title: "B2 · 7D Hard work or talent?",
    rules: [
      { title: "Протиставлення (adverbials of concession)", text: "**However, / Nevertheless, / Even so, / Having said that, / That said,** — на початку нового речення, з комою. **though** — часто в кінці речення. **On the one hand, … On the other hand, …** — дві сторони.", examples: ["*I think hard work is more important. However, you need some natural talent.*", "*Talent is great, though hard work matters more.*", "*On the one hand, talent is fundamental. On the other hand, it's not enough.*"] },
      { title: "Порівняй з although", text: "**although** з'єднує дві частини одного речення; **however** починає нове речення.", examples: ["*Although she's talented, she's lazy.* = *She's talented. However, she's lazy.*"] }
    ],
    sections: [
      {
        title: "Граматика: протиставлення",
        intro: "Обери слово.",
        items: [
          { type: "choice", q: "He trained every day. ___, he didn't win.", options: ["Although", "Even so", "Because"], answer: 1, explain: "Нове речення → **Even so,**" },
          { type: "choice", q: "Talent is great, ___ hard work is more important.", options: ["however", "nevertheless", "though"], answer: 2, explain: "У середині речення → **though**." },
          { type: "choice", q: "On the one hand, talent helps. On the ___ hand, it's not enough.", options: ["another", "second", "other"], answer: 2, explain: "**on the other hand**." },
          { type: "choice", q: "It was very difficult. ___, she finished the race.", options: ["Despite", "Nevertheless", "Although"], answer: 1, explain: "**Nevertheless,**" },
          { type: "choice", q: "I love singing. Having ___ that, I'm not very good at it.", options: ["spoken", "told", "said"], answer: 2, explain: "**Having said that,**" },
          { type: "choice", q: "___ she's talented, she doesn't practise.", options: ["However", "Although", "Even so"], answer: 1, explain: "Одне речення → **Although**." }
        ]
      },
      {
        title: "Лексика: талант і праця",
        intro: "Обери слово.",
        items: [
          { type: "choice", q: "You can't get ___ on talent alone.", options: ["long", "far", "away"], answer: 1, explain: "**get far**." },
          { type: "choice", q: "If you put enough hard work ___, you'll succeed.", options: ["out", "on", "in"], answer: 2, explain: "**put the hard work in**." },
          { type: "choice", q: "Talent is necessary if you want to ___ at something.", options: ["good", "excel", "succeed in"], answer: 1, explain: "**excel at**." },
          { type: "choice", q: "Cooking ___ in my blood — my whole family are chefs.", options: ["goes", "lives", "runs"], answer: 2, explain: "**runs in my blood**." },
          { type: "choice", q: "Having that ___ will take you a lot further.", options: ["drove", "driving", "drive"], answer: 2, explain: "**drive** — внутрішня мотивація." },
          { type: "choice", q: "You do need some natural ___.", options: ["ability", "abilities of", "able"], answer: 0, explain: "**natural ability**." }
        ]
      },
      {
        title: "Впиши слово",
        intro: "Одне слово.",
        items: [
          { type: "gap", q: "You've got to work hard to get ___ in life.", hint: "кудись", answer: ["anywhere"], explain: "**get anywhere**." },
          { type: "gap", q: "She's a ___ pianist — she started playing at three.", hint: "обдарований", answer: ["gifted", "talented"], explain: "**gifted**." },
          { type: "gap", q: "It's expensive. That ___, it's worth every penny.", hint: "1 слово", answer: ["said"], explain: "**That said,**" }
        ]
      }
    ],
    speaking: { intro: "Обговори, що важливіше — талант чи наполеглива праця. Наводь аргументи з обох боків.", questions: ["What are you good at? Is it talent or practice?", "Which is more important: talent or hard work?", "Which talents run in your family?", "What do you have to work really hard at?", "Name three talents you wish you had and say why.", "Can anyone become an expert with 10,000 hours of practice?", "Are there any negative sides to being very talented?", "Who do you know who succeeded through hard work alone?"], phrases: ["On the one hand, … On the other hand, …", "However, …", "…, though …", "Even so, …", "Having said that, …", "You can't get far on talent alone.", "If you put the hard work in, …", "It runs in my blood."] }
  },
  {
    level: "B2",
    lesson: "8A",
    title: "B2 · 8A A new way of living",
    rules: [
      { title: "Дієприслівникові звороти (participle clauses)", text: "Скорочують речення, коли підмет той самий. **V-ing …,** — дії одночасно або причина. **Having + V3 …,** — одна дія **завершилась раніше** за іншу. Пасив: **V3 …,** (Watched on CCTV, …).", examples: ["*Moving into co-living, many people find a ready-made community.* (= When they move …)", "*Having decided to move to a city, young people look for somewhere to live.* (= After they have decided …)", "*Watched on CCTV, residents are contacted if they break the rules.*"] },
      { title: "Увага: той самий підмет", text: "Підмет звороту має збігатися з підметом головного речення.", examples: ["❌ *Walking home, the rain started.* → ✅ *Walking home, I got caught in the rain.*"] },
      { title: "Сполучення з go / have / make", text: "**go** wrong / according to plan / hand in hand · **have** a go / in common / the opportunity · **make** a point of / sense of / a difference", examples: ["*Things don't always go according to plan.*"] }
    ],
    sections: [
      {
        title: "Граматика: participle clauses",
        intro: "Обери правильний варіант.",
        items: [
          { type: "choice", q: "___ to London, I found it hard to make friends.", options: ["Moved", "Having moved", "Have moved"], answer: 1, explain: "Дія раніше → **Having moved**." },
          { type: "choice", q: "___ in a shared house, she never feels lonely.", options: ["Lived", "Having live", "Living"], answer: 2, explain: "Одночасно/причина → **Living**." },
          { type: "choice", q: "___ my application, I waited for a reply.", options: ["Sending", "Sent", "Having sent"], answer: 2, explain: "Спершу відправив → **Having sent**." },
          { type: "choice", q: "___ on CCTV, residents feel controlled.", options: ["Watched", "Having watching", "Watching"], answer: 0, explain: "Пасив → **Watched**." },
          { type: "choice", q: "___ the same interests, the residents get on well.", options: ["Sharing", "Shared", "Having share"], answer: 0, explain: "Причина → **Sharing**." },
          { type: "choice", q: "Which sentence is correct?", options: ["Walking to work, I saw an accident.", "Walking to work, an accident happened.", "Walked to work, I saw an accident."], answer: 0, explain: "Той самий підмет (I)." }
        ]
      },
      {
        title: "Граматика: перепиши",
        intro: "Впиши 2 слова.",
        items: [
          { type: "gap", q: "After I had finished university, I moved to Kyiv. → ___ university, I moved to Kyiv.", hint: "2 слова", answer: ["having finished"], explain: "**Having finished**." },
          { type: "gap", q: "Because she lives alone, she feels lonely. → ___ alone, she feels lonely.", hint: "1 слово", answer: ["living"], explain: "**Living**." },
          { type: "gap", q: "After he had seen the advert, he applied. → ___ the advert, he applied.", hint: "2 слова", answer: ["having seen"], explain: "**Having seen**." }
        ]
      },
      {
        title: "Лексика: go, have чи make?",
        intro: "Обери дієслово.",
        items: [
          { type: "choice", q: "Things don't always ___ according to plan.", options: ["go", "make", "have"], answer: 0, explain: "**go according to plan**." },
          { type: "choice", q: "Why don't you ___ a go at surfing?", options: ["make", "have", "go"], answer: 1, explain: "**have a go at**." },
          { type: "choice", q: "Volunteers really ___ a difference.", options: ["have", "make", "go"], answer: 1, explain: "**make a difference**." },
          { type: "choice", q: "We ___ a lot in common.", options: ["make", "have", "go"], answer: 1, explain: "**have in common**." },
          { type: "choice", q: "I ___ a point of calling my grandma every week.", options: ["have", "go", "make"], answer: 2, explain: "**make a point of**." },
          { type: "choice", q: "Something always ___ wrong when I cook for guests!", options: ["makes", "goes", "has"], answer: 1, explain: "**go wrong**." },
          { type: "choice", q: "I can't ___ sense of these instructions.", options: ["go", "have", "make"], answer: 2, explain: "**make sense of**." }
        ]
      },
      {
        title: "Лексика: житло",
        intro: "Обери слово.",
        items: [
          { type: "choice", q: "The room is so small and ___ — there's no space for a desk.", options: ["spacious", "cramped", "communal"], answer: 1, explain: "**cramped**." },
          { type: "choice", q: "Young people can't find ___ housing in big cities.", options: ["private", "cramped", "affordable"], answer: 2, explain: "**affordable**." },
          { type: "choice", q: "In co-living, you share ___ spaces like the kitchen.", options: ["privacy", "communal", "spacious"], answer: 1, explain: "**communal**." },
          { type: "choice", q: "Shared houses don't offer much ___.", options: ["private", "privacy", "facilities"], answer: 1, explain: "**privacy**." },
          { type: "choice", q: "It's a great place to meet ___ people.", options: ["ready-made", "like-minded", "cosy"], answer: 1, explain: "**like-minded**." }
        ]
      },
      {
        title: "Письмо: лист-заявка",
        intro: "Обери офіційний варіант.",
        items: [
          { type: "choice", q: "Informal: Get in touch soon. → Formal:", options: ["Write back ASAP!", "Speak soon!", "I look forward to hearing from you."], answer: 2, explain: "**I look forward to hearing from you.**" },
          { type: "choice", q: "Informal: I can meet whenever you want. → Formal:", options: ["I can be available for interview at your convenience.", "Call me any time!", "Whenever's good for me."], answer: 0, explain: "**at your convenience**." },
          { type: "choice", q: "Informal: Best wishes, → Formal (you know the name):", options: ["Cheers,", "Yours sincerely,", "Love,"], answer: 1, explain: "**Yours sincerely,**" },
          { type: "choice", q: "Informal: I can give you any other info you need. → Formal:", options: ["I would be happy to provide any further information you require.", "Ask me anything.", "Just text me."], answer: 0, explain: "**provide any further information you require**." }
        ]
      }
    ],
    speaking: { intro: "Обговори різні способи жити разом. Проси інших пояснити думку: «Can you go into a bit more detail?»", questions: ["What are the pros and cons of living with other people?", "Would you like to live in a co-living space? Why/Why not?", "Do you feel part of a community where you live?", "What can go wrong in shared accommodation?", "What do you have in common with the people you live with?", "If you could live anywhere in any kind of home, what would you choose?", "How does where you live affect your life?", "Is privacy or community more important to you?"], phrases: ["Having lived in …, I …", "Living with …, you …", "The main advantage is …", "The downside is …", "Can you go into a bit more detail?", "Can you give us an example?", "What makes you say that?", "We have a lot in common."] }
  },
  {
    level: "B2",
    lesson: "8B",
    title: "B2 · 8B If the world …",
    rules: [
      { title: "Нагадування: умовні речення", text: "**Zero**: If + present, present (завжди правда). **First**: If + present, will (реальне майбутнє). **Second**: If + past, would (уявне зараз). **Third**: If + had V3, would have V3 (уявне минуле).", examples: ["*If a language has no speakers, it dies.*", "*If their language dies, part of their culture will die too.*", "*If we all spoke the same language, it would be easier.*", "*If there hadn't been an effort, Cornish would have disappeared.*"] },
      { title: "Сполучники замість if", text: "**unless** = if … not · **as long as / provided (that) / on condition that** = тільки якщо · **even if** = навіть якщо. Після них — **теперішній час**, не will.", examples: ["*Unless things change, 3,000 languages could disappear.*", "*As long as we record these languages, they'll survive.*", "❌ *Unless we will act* → ✅ *Unless we act*"] }
    ],
    sections: [
      {
        title: "Граматика: сполучники",
        intro: "Обери сполучник.",
        items: [
          { type: "choice", q: "___ we make an effort, many languages will die.", options: ["Unless", "As long as", "Provided"], answer: 0, explain: "= If we don't → **Unless**." },
          { type: "choice", q: "___ people speak the language, it will survive.", options: ["As long as", "Unless", "Even if"], answer: 0, explain: "Тільки якщо → **As long as**." },
          { type: "choice", q: "___ we try very hard, it might be too late.", options: ["Even if", "Unless", "Provided that"], answer: 0, explain: "Навіть якщо → **Even if**." },
          { type: "choice", q: "You can borrow my car ___ that you bring it back tomorrow.", options: ["unless", "even if", "provided"], answer: 2, explain: "**provided that**." },
          { type: "choice", q: "Unless there ___ more jobs, unemployment won't fall.", options: ["won't be", "are", "will be"], answer: 1, explain: "Після unless — **present**." },
          { type: "choice", q: "If everyone ___ the same, there would be no poverty.", options: ["earns", "earned", "would earn"], answer: 1, explain: "Second conditional → **past**." },
          { type: "choice", q: "If money hadn't been invented, life ___ very different.", options: ["would be being", "will be", "would have been"], answer: 2, explain: "Third conditional → **would have been** (або mixed: would be)." }
        ]
      },
      {
        title: "Граматика: впиши слово",
        intro: "Одне слово.",
        items: [
          { type: "gap", q: "Living standards won't improve ___ we build cheaper housing.", hint: "якщо не", answer: ["unless"], explain: "**unless**." },
          { type: "gap", q: "Poverty will decrease as ___ as education is available to everyone.", hint: "1 слово", answer: ["long"], explain: "**as long as**." },
          { type: "gap", q: "I'd help, even ___ it took all weekend.", hint: "1 слово", answer: ["if"], explain: "**even if**." },
          { type: "gap", q: "What ___ everyone lived to 150?", hint: "1 слово", answer: ["if"], explain: "**What if …?**" }
        ]
      },
      {
        title: "Лексика: світові проблеми",
        intro: "Обери слово.",
        items: [
          { type: "choice", q: "The ability to read and write is called ___.", options: ["justice", "literacy", "housing"], answer: 1, explain: "**literacy**." },
          { type: "choice", q: "The number of people without a job is ___.", options: ["poverty", "unemployment", "homelessness"], answer: 1, explain: "**unemployment**." },
          { type: "choice", q: "Rising temperatures around the world are caused by global ___.", options: ["warming", "heating", "climate"], answer: 0, explain: "**global warming**." },
          { type: "choice", q: "The city is ___ — 38,000 people per square mile!", options: ["homeless", "endangered", "overcrowded"], answer: 2, explain: "**overcrowded**." },
          { type: "choice", q: "The project aims to tackle ___ by helping rough sleepers.", options: ["homelessness", "literacy", "justice"], answer: 0, explain: "**homelessness**." },
          { type: "choice", q: "Basque is one of Europe's ___ languages.", options: ["overcrowded", "civil", "endangered"], answer: 2, explain: "**endangered languages**." },
          { type: "choice", q: "People are still fighting for civil ___.", options: ["rights", "freedoms of", "justice"], answer: 0, explain: "**civil rights**." },
          { type: "choice", q: "Millions of people live in ___ on less than $2 a day.", options: ["poverty", "poor", "housing"], answer: 0, explain: "**poverty**." }
        ]
      }
    ],
    speaking: { intro: "Проведи «уявний експеримент»: обери кілька «What if …?» і обговори наслідки. Використовуй unless, as long as, provided that.", questions: ["What world issues worry you most? Why?", "What if everyone spoke the same language?", "What if all work was done by robots?", "What if housing was free?", "What if cars were banned in cities?", "What if money hadn't been invented?", "Is it important to save endangered languages? Why?", "Which world problem could we solve in the next 20 years, provided that we work together?"], phrases: ["Unless …, …", "As long as …, …", "Provided that …, …", "Even if …, …", "If everyone …, there would …", "This would lead to …", "I think the biggest issue is …", "That's true, but …"] }
  },
  {
    level: "B2",
    lesson: "8C",
    title: "B2 · 8C Online communities",
    rules: [
      { title: "Структура аргументу", text: "1) **Твердження (claim)**: I'd like to start off by saying … / The first point I'd like to make is … / One thing we can be sure of is … 2) **Докази й приклади (evidence)**: This is true for three main reasons. Firstly, … / A good example of this is … / For instance, … / The evidence suggests that … 3) **Наслідок (impact)**: As a result, … / The obvious impact of this is … / This would lead to …", examples: ["*I'd like to start off by saying that I completely agree. This is true for three main reasons. Firstly, …*"] },
      { title: "Прийменникові фрази", text: "**by far** (підсилює порівняння) · **on the whole** (загалом) · **at least** (щонайменше) · **out of control** · **in order to** (мета) · **in fact** (підсилює/контраст) · **at the same time**", examples: ["*It's by far the best way to meet people.*"] }
    ],
    sections: [
      {
        title: "Прийменникові фрази",
        intro: "Обери фразу.",
        items: [
          { type: "choice", q: "This is ___ the most important factor.", options: ["in fact", "on the whole", "by far"], answer: 2, explain: "Підсилення найвищого ступеня → **by far**." },
          { type: "choice", q: "___, people are kind online, but there are exceptions.", options: ["By far", "On the whole", "Out of control"], answer: 1, explain: "Загалом → **On the whole**." },
          { type: "choice", q: "Can you name ___ six of your neighbours?", options: ["in fact", "at least", "by far"], answer: 1, explain: "Щонайменше → **at least**." },
          { type: "choice", q: "The protest got out of ___.", options: ["hand", "control", "order"], answer: 1, explain: "**out of control**." },
          { type: "choice", q: "They met ___ order to clean up the streets.", options: ["for", "in", "on"], answer: 1, explain: "**in order to**." },
          { type: "choice", q: "I thought it would be hard. In ___, it was easy.", options: ["the whole", "order", "fact"], answer: 2, explain: "**In fact**." },
          { type: "choice", q: "Social media connects us. At the same ___, it can make us lonely.", options: ["time", "moment", "hand"], answer: 0, explain: "**At the same time**." }
        ]
      },
      {
        title: "Як побудувати аргумент",
        intro: "Обери фразу.",
        items: [
          { type: "choice", q: "I'd like to start ___ by saying that I completely disagree.", options: ["off", "up", "on"], answer: 0, explain: "**start off by saying**." },
          { type: "choice", q: "This is true for three main ___. Firstly, …", options: ["causes of", "points of", "reasons"], answer: 2, explain: "**three main reasons**." },
          { type: "choice", q: "A good ___ of this is my running club.", options: ["case of", "example", "instance"], answer: 1, explain: "**A good example of this is …**" },
          { type: "choice", q: "The obvious ___ of this is to broaden our understanding.", options: ["impact", "effect on", "result of"], answer: 0, explain: "**The obvious impact of this is …**" },
          { type: "choice", q: "The evidence ___ that online friends are important.", options: ["suggests", "says to", "tells"], answer: 0, explain: "**The evidence suggests that …**" },
          { type: "choice", q: "As far as I can ___, online communities are useful.", options: ["say", "think", "see"], answer: 2, explain: "**As far as I can see**." },
          { type: "choice", q: "Which phrase introduces an example?", options: ["This would lead to", "For instance,", "As a result,"], answer: 1, explain: "**For instance**." }
        ]
      },
      {
        title: "Впиши слово",
        intro: "Одне слово.",
        items: [
          { type: "gap", q: "Meeting people from other cultures can ___ our understanding.", hint: "розширити", answer: ["broaden", "widen"], explain: "**broaden our understanding**." },
          { type: "gap", q: "I ___ with people all over the world online.", hint: "спілкуватися", answer: ["connect"], explain: "**connect with**." },
          { type: "gap", q: "As a ___, I still have a good social life.", hint: "1 слово", answer: ["result"], explain: "**As a result**." }
        ]
      }
    ],
    speaking: { intro: "Проведи дебати: обери тему, сформулюй твердження, наведи докази й поясни наслідки.", questions: ["Online communities are the best way to connect with people like you.", "Social media has killed the art of conversation.", "The online world makes us only mix with people who share our world view.", "Online education is better than being in a physical classroom.", "Social media is the best way to make friends.", "The internet encourages us to spend too much time alone.", "Which online communities do you belong to?", "Do you know your neighbours? Can social media help?"], phrases: ["I'd like to start off by saying …", "The first point I'd like to make is …", "This is true for three main reasons. Firstly, …", "A good example of this is …", "For instance, …", "The evidence suggests that …", "As a result, … / The obvious impact of this is …", "As far as I can see, …"] }
  },
  {
    level: "B2",
    lesson: "8D",
    title: "B2 · 8D Second shot",
    rules: [
      { title: "Фрази з get", text: "**get out of** (вибратися з) · **get your life back together** · **get your confidence back** · **get to the other side** (подолати) · **get to where I am now** · **get back on track** · **have got somewhere to live** · **have got a big heart**", examples: ["*The café helps homeless people get their lives back on track.*", "*He helped me get to where I am now.*"] },
      { title: "Презентація проєкту", text: "Проблема: **A huge problem is … / One of the biggest problems is … / According to our research, …**. Рішення: **One solution to the problem could be … / The purpose of … is to … / The project is run by …**. Додати: **On top of this, / In addition to this, / At the same time, …**", examples: ["*One of the biggest problems in our town is loneliness. One solution could be …*"] }
    ],
    sections: [
      {
        title: "Лексика: фрази з get",
        intro: "Обери слово.",
        items: [
          { type: "choice", q: "It's easy to fall into homelessness and hard to get ___ of it.", options: ["off", "out", "away"], answer: 1, explain: "**get out of**." },
          { type: "choice", q: "The training helps people get their confidence ___.", options: ["over", "up", "back"], answer: 2, explain: "**get your confidence back**." },
          { type: "choice", q: "He's young, but he's got a big ___.", options: ["soul", "heart", "mind"], answer: 1, explain: "**have got a big heart**." },
          { type: "choice", q: "Julius helped me get to ___ I am now.", options: ["where", "which", "what"], answer: 0, explain: "**get to where I am now**." },
          { type: "choice", q: "I never thought I'd get to the other ___.", options: ["end", "way", "side"], answer: 2, explain: "**get to the other side**." },
          { type: "choice", q: "The café helps people get their lives back ___ track.", options: ["at", "in", "on"], answer: 2, explain: "**back on track**." },
          { type: "choice", q: "I'm getting my life back ___ step by step.", options: ["together", "along", "around"], answer: 0, explain: "**get your life back together**." }
        ]
      },
      {
        title: "Презентація проєкту",
        intro: "Обери фразу.",
        items: [
          { type: "choice", q: "One of the ___ problems in our city is homelessness.", options: ["big", "biggest", "bigger"], answer: 1, explain: "**One of the biggest problems**." },
          { type: "choice", q: "According to our ___, 200 people sleep on the streets.", options: ["researches", "research", "search"], answer: 1, explain: "**According to our research**." },
          { type: "choice", q: "One ___ to the problem could be a free café.", options: ["answer of", "solution", "solving"], answer: 1, explain: "**One solution to the problem could be …**" },
          { type: "choice", q: "The project is ___ by local volunteers.", options: ["made", "run", "done"], answer: 1, explain: "**is run by**." },
          { type: "choice", q: "The ___ of the food bank is to help families in need.", options: ["reason", "purpose", "target of"], answer: 1, explain: "**The purpose of … is to …**" },
          { type: "choice", q: "Rent is high. On ___ of this, food prices are rising.", options: ["front", "side", "top"], answer: 2, explain: "**On top of this**." }
        ]
      },
      {
        title: "Впиши слово",
        intro: "Одне слово.",
        items: [
          { type: "gap", q: "With the pay it ___ scheme, you buy a coffee for someone in need.", hint: "1 слово", answer: ["forward"], explain: "**pay it forward**." },
          { type: "gap", q: "Julius works with one ___ at a time.", hint: "стажер", answer: ["trainee"], explain: "**trainee**." },
          { type: "gap", q: "We want to help people in ___.", hint: "1 слово", answer: ["need"], explain: "**people in need**." },
          { type: "gap", q: "Every charity needs a clear mission ___.", hint: "1 слово", answer: ["statement"], explain: "**mission statement**." }
        ]
      }
    ],
    speaking: { intro: "Сплануй і презентуй проєкт, який допоможе людям у твоєму місті.", questions: ["What situations can lead to people becoming homeless?", "What kinds of things could help homeless people back into society?", "What do you think of the 'pay it forward' idea?", "Plan a project to help people in need: what problem does it solve?", "Who will run your project and what do you need to make it happen?", "Have you ever volunteered? What did you do?", "Who has helped you get to where you are now?", "Do you believe everyone deserves a second chance?"], phrases: ["One of the biggest problems is …", "According to our research, …", "On top of this, …", "One solution to the problem could be …", "The purpose of our project is to …", "The project is run by …", "It helps people get their lives back on track.", "We'd need … to make it happen."] }
  }
);
