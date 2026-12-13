/* ==================================================================
   ПОВТОРЕННЯ МАТЕРІАЛУ УРОКІВ
   Коли урок у кабінеті учня позначений як пройдений і його назва
   збігається з набором тут (наприклад «B2 Lesson 1B»), в учня на
   картці уроку з'являється кнопка «Повторити урок».
   Рівень береться з назви уроку, а якщо його там немає — з рівня учня.

   Формат:
   {
     level, lesson, title,
     rules:    [{ title, text, examples: [...] }]      — коротка теорія
     sections: [{ title, intro, items: [...] }]        — вправи
     speaking: { intro, questions: [...], phrases: [...] }
   }
   Типи вправ:
   • { type:'choice', q:'... ___ ...', options:[...], answer:0, explain:'...' }
     answer — номер правильного варіанта (з 0).
   • { type:'gap', q:'... ___ ...', hint:'(verb)', answer:['to visit'], explain:'...' }
     answer — усі прийнятні відповіді.
   У текстах **так** виділяється жирним.
================================================================== */
const LESSON_REVIEWS = [
  {
    level: 'B2',
    lesson: '1B',
    title: 'B2 · 1B Memory',
    rules: [
      {
        title: 'Дієслова зі зміною значення: to do чи doing',
        text: 'Після **remember, forget, stop, try** можна вжити і to-інфінітив, і -ing, але значення різне.',
        examples: [
          '**remember to do** — не забути щось зробити: *Remember to lock the door.*',
          '**remember doing** — пам\'ятати, що вже робив: *I remember going to school for the first time.*',
          '**forget to do** — забути зробити: *I forgot to feed the dog!*',
          '**never forget doing** — ніколи не забути пережите: *I\'ll never forget singing on TV.*',
          '**stop to do** — зупинитися, щоб зробити інше: *I stopped to call my mum.*',
          '**stop doing** — припинити, більше не робити: *I stopped watching TV two years ago.*',
          '**try to do** — намагатися (буває, що не виходить): *I tried to fix the roof.*',
          '**try doing** — спробувати як варіант, чи спрацює: *Try drinking green tea.*'
        ]
      },
      {
        title: 'To-інфінітив після be',
        text: 'Коли говоримо про план, мету чи ідею: **is / was + to do**.',
        examples: [
          '*My idea is **to build** an app.*',
          '*The plan is **to meet** Max outside the venue.*'
        ]
      },
      {
        title: 'To-інфінітив для мети (навіщо?)',
        text: 'Щоб сказати, навіщо щось робимо: **to do**. Формальніше: **so as (not) to do**.',
        examples: [
          '*You should practise every day **to get** better.*',
          '***To remember** a list, imagine a building.*',
          '*She ran to school **so as not to be** late.*'
        ]
      },
      {
        title: '-ing після прийменника',
        text: 'Після прийменників (**by, about, of, for, before, after, without, forward to**…) — завжди -ing, а не інфінітив.',
        examples: [
          '*I passed my exams **by working** hard.*',
          '*I\'m looking forward **to having** a bowl of soup.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: обери правильну форму',
        intro: 'Зверни увагу на значення: це спогад, план, мета чи спроба?',
        items: [
          { type:'choice', q:'I\'ll never forget ___ the sea for the first time.', options:['to see','seeing'], answer:1, explain:'Спогад про те, що вже було → **forget doing**.' },
          { type:'choice', q:'Please remember ___ the lights before you go to bed.', options:['to switch off','switching off'], answer:0, explain:'Не забути зробити в майбутньому → **remember to do**.' },
          { type:'choice', q:'We stopped ___ a coffee on the way to the airport.', options:['to have','having'], answer:0, explain:'Зупинились, щоб зробити щось інше → **stop to do**.' },
          { type:'choice', q:'My laptop froze, so I tried ___ it off and on again.', options:['to switch','switching'], answer:1, explain:'Спробував як варіант, чи допоможе → **try doing**.' },
          { type:'choice', q:'I tried ___ the box, but it was too heavy.', options:['to lift','lifting'], answer:0, explain:'Намагався, але не вийшло → **try to do**.' },
          { type:'choice', q:'He stopped ___ fast food a year ago and feels much better.', options:['to eat','eating'], answer:1, explain:'Припинив, більше не робить → **stop doing**.' },
          { type:'choice', q:'Oh no, I forgot ___ Mum back! She called three times.', options:['to call','calling'], answer:0, explain:'Не зробив, бо забув → **forget to do**.' },
          { type:'choice', q:'The aim of this exercise is ___ your memory.', options:['to test','testing'], answer:0, explain:'Мета після **be** → to-інфінітив.' },
          { type:'choice', q:'She wrote everything down so as ___ any details.', options:['not to forget','to not forget','not forgetting'], answer:0, explain:'Правильний порядок: **so as not to** do.' },
          { type:'choice', q:'You can improve your vocabulary by ___ a little every day.', options:['to read','reading','read'], answer:1, explain:'Після прийменника **by** → -ing.' }
        ]
      },
      {
        title: 'Граматика: постав дієслово в правильну форму',
        intro: 'Напиши to-інфінітив або -ing форму дієслова в дужках.',
        items: [
          { type:'gap', q:'I remember ___ off my bike when I was six.', hint:'fall', answer:['falling'], explain:'Спогад про минуле → **remember doing**.' },
          { type:'gap', q:'___ long lists, some people imagine a big building.', hint:'remember', answer:['to remember'], explain:'Мета (навіщо?) → to-інфінітив.' },
          { type:'gap', q:'Can\'t sleep? Try ___ a cup of warm milk.', hint:'drink', answer:['drinking'], explain:'Порада спробувати як варіант → **try doing**.' },
          { type:'gap', q:'My plan this summer is ___ all my childhood places.', hint:'visit', answer:['to visit'], explain:'План після **be** → to-інфінітив.' },
          { type:'gap', q:'Don\'t forget ___ your notebook tomorrow!', hint:'bring', answer:['to bring'], explain:'Не забути зробити → **forget to do**.' },
          { type:'gap', q:'I was tired and looking forward to ___ a big bowl of soup.', hint:'have', answer:['having'], explain:'**to** тут прийменник (look forward to) → -ing.' },
          { type:'gap', q:'I turned back early so as ___ home before dark.', hint:'be', answer:['to be'], explain:'**so as to** + інфінітив без -ing.' }
        ]
      },
      {
        title: 'Лексика: сполучення та ідіоми',
        intro: 'Обери слово, яке утворює правильне сполучення.',
        items: [
          { type:'choice', q:'Wait, don\'t tell me — her name is on the ___ of my tongue!', options:['tip','end','top'], answer:0, explain:'**on the tip of my tongue** — крутиться на язиці.' },
          { type:'choice', q:'Sorry I didn\'t call you — it completely ___ my mind.', options:['slipped','ran','fell'], answer:0, explain:'**it slipped my mind** — вилетіло з голови.' },
          { type:'choice', q:'Does the name Jill Price ___ a bell?', options:['ring','sound','play'], answer:0, explain:'**ring a bell** — здаватися знайомим.' },
          { type:'choice', q:'Can you ___ my memory? When is the test?', options:['refresh','remind','repeat'], answer:0, explain:'**refresh my memory** — нагадати мені.' },
          { type:'choice', q:'I tell him every day, but it goes in one ear and ___ the other.', options:['out','off','through'], answer:0, explain:'**in one ear and out the other** — в одне вухо влетіло, в інше вилетіло.' },
          { type:'choice', q:'I was sure we turned left here — my memory is playing ___ on me.', options:['tricks','jokes','games'], answer:0, explain:'**my memory is playing tricks on me** — пам\'ять мене підводить.' },
          { type:'choice', q:'This song always ___ back memories of my first summer job.', options:['brings','takes','gets'], answer:0, explain:'**bring back memories** — навівати спогади.' },
          { type:'choice', q:'Actors need to learn their lines by ___.', options:['heart','memory','mind'], answer:0, explain:'**learn by heart** — вивчити напам\'ять.' },
          { type:'choice', q:'My ___ memory is terrible — I can\'t remember what I had for breakfast!', options:['short-term','long-term','childhood'], answer:0, explain:'Те, що було кілька хвилин чи годин тому → **short-term memory**.' },
          { type:'choice', q:'People with HSAM have almost ___ recall of their lives.', options:['perfect','full','whole'], answer:0, explain:'Сталий вираз → **perfect recall**.' }
        ]
      },
      {
        title: 'Лексика: впиши слово',
        intro: 'Одне слово в кожен пропуск.',
        items: [
          { type:'gap', q:'I\'m terrible with names — I just don\'t have a good ___ for them.', hint:'1 слово', answer:['memory'], explain:'**have a good memory (for sth)**.' },
          { type:'gap', q:'Nima Veiseh can remember every ___ of his teenage years.', hint:'1 слово', answer:['detail'], explain:'**remember every detail**.' },
          { type:'gap', q:'Our earliest ___ memories are often very powerful.', hint:'1 слово', answer:['childhood'], explain:'**childhood memories** — дитячі спогади.' },
          { type:'gap', q:'Research shows our memories may not be as ___ as we think.', hint:'надійні', answer:['reliable'], explain:'**reliable** — надійний.' },
          { type:'gap', q:'If we can\'t remember small details, we fill in the ___ ourselves.', hint:'1 слово', answer:['gaps'], explain:'**fill in the gaps** — заповнювати прогалини.' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос, 1–2 хвилини на питання. Намагайся вжити фрази нижче.',
      questions: [
        'Which is better — your short-term memory or your long-term memory? Give an example.',
        'Are you good or bad at learning things by heart? What did you have to learn by heart at school?',
        'Is there a song, smell or place that brings back memories for you? Describe it.',
        'What do you do to remember things — notes, apps, songs, visualisation? What else would you like to try?',
        'Tell a short story from your childhood: when, where, who was there, what happened? Add funny or unusual details.',
        'Do you trust your memory? Has your family ever remembered the same event differently?'
      ],
      phrases: [
        'I clearly remember …ing …',
        'It brings back memories of …',
        'It totally slipped my mind.',
        'It\'s on the tip of my tongue …',
        'My memory may be playing tricks on me, but …',
        'I\'ve tried …ing, and it really works.'
      ]
    }
  },
  {
    level: 'B1',
    lesson: '3D',
    title: 'B1 · 3D What matters most?',
    rules: [
      {
        title: 'Що таке фразове дієслово',
        text: 'Дієслово + частка (**up, off, on, away, down, after**…). Значення часто нове, не таке, як у самого дієслова.',
        examples: [
          '*I **get up** at 6.15.* — встаю з ліжка',
          '*My car **broke down**.* — зламалася',
          'Без об\'єкта: *I **go out** at night. My alarm **goes off** at 7. The plane **takes off** in ten minutes.*'
        ]
      },
      {
        title: 'Можна розділити',
        text: 'Об\'єкт може стояти **після частки** або **між дієсловом і часткою**.',
        examples: [
          '*I **put on** my coat.* = *I **put** my coat **on**.*',
          '*We **picked up** our rubbish.* = *We **picked** our rubbish **up**.*',
          'Так само: **throw away, switch on/off, write down, shut down, look up, try on, take off, put away**'
        ]
      },
      {
        title: 'Не можна розділити',
        text: 'Дієслово і частка завжди разом.',
        examples: [
          '*I **look after** my children.* — НЕ *I look my children after.*',
          '*We **got on** the bus.* — НЕ *We got the bus on.*',
          'Так само: **come across, stick with, log onto, break into, look out for**'
        ]
      },
      {
        title: 'Займенник — посередині',
        text: 'Якщо об\'єкт — займенник (**it, them, her, me**…), у розділюваних дієсловах він завжди стоїть між дієсловом і часткою.',
        examples: [
          '*I\'ll **throw it away**.* — НЕ *I\'ll throw away it.*',
          '*She **picked it up**.* — НЕ *She picked up it.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: обери правильний варіант',
        intro: 'Розділяється дієслово чи ні? Де стоїть займенник?',
        items: [
          { type:'choice', q:'Grandma is ill, so I ___ this week.', options:['look after her','look her after'], answer:0, explain:'**look after** не розділяється.' },
          { type:'choice', q:'Here\'s your jacket. ___!', options:['Put on it','Put it on'], answer:1, explain:'Займенник — посередині: **put it on**.' },
          { type:'choice', q:'We ___ outside the cinema.', options:['got on the bus','got the bus on'], answer:0, explain:'**get on** (транспорт) не розділяється.' },
          { type:'choice', q:'I ___ in an old box last night.', options:['came across these photos','came these photos across'], answer:0, explain:'**come across** = випадково знайти; не розділяється.' },
          { type:'choice', q:'I don\'t know this word. I\'ll ___.', options:['look up it','look it up'], answer:1, explain:'**look it up** — займенник між дієсловом і часткою.' },
          { type:'choice', q:'Which sentence is NOT correct?', options:['Switch the TV off.','Switch off the TV.','Switch off it.'], answer:2, explain:'З займенником тільки **switch it off**.' },
          { type:'choice', q:'Someone ___ last week, but they didn\'t take anything.', options:['broke our house into','broke into our house'], answer:1, explain:'**break into** не розділяється.' },
          { type:'choice', q:'These shoes are too small. Can I ___ in a bigger size?', options:['try them on','try on them'], answer:0, explain:'**try them on**.' },
          { type:'choice', q:'I\'m enjoying my guitar lessons, so I\'m going to ___.', options:['stick them with','stick with them'], answer:1, explain:'**stick with** не розділяється.' },
          { type:'choice', q:'The plane will ___ in thirty minutes.', options:['take off','take on'], answer:0, explain:'Літак злітає — **take off**.' }
        ]
      },
      {
        title: 'Граматика: напиши з займенником',
        intro: 'Напиши фразове дієслово з дужок разом із займенником (it / them / her). Зверни увагу на час.',
        items: [
          { type:'gap', q:'These old magazines are useless. Let\'s ___.', hint:'(throw away)', answer:['throw them away'], explain:'**throw them away**.' },
          { type:'gap', q:'This is my new number. Please ___.', hint:'(write down)', answer:['write it down'], explain:'**write it down**.' },
          { type:'gap', q:'The music is too loud. Can you ___?', hint:'(switch off)', answer:['switch it off','turn it off'], explain:'**switch it off**.' },
          { type:'gap', q:'I saw some money on the floor, so I ___.', hint:'(pick up, past)', answer:['picked it up'], explain:'**picked it up** — минулий час.' },
          { type:'gap', q:'Your toys are everywhere! ___ now, please.', hint:'(put away)', answer:['put them away','Put them away'], explain:'**Put them away**.' },
          { type:'gap', q:'Mrs Garcia asked me to take her cat and ___ while she\'s away.', hint:'(look after)', answer:['look after it','look after her','look after him'], explain:'**look after it** — не розділяється, займенник іде після.' }
        ]
      },
      {
        title: 'Повторення уроку: що сказали люди',
        intro: 'BBC Street Interviews, life coach Gavin та коментар Alex.',
        items: [
          { type:'choice', q:'Lotte: "I\'m more interested ___ current events."', options:['in','about','on'], answer:0, explain:'**interested in**.' },
          { type:'choice', q:'Mon Zer: "I don\'t care ___ new trends that much."', options:['for','about','of'], answer:1, explain:'**care about**.' },
          { type:'choice', q:'Gerard: "I\'m not really ___ brands at all."', options:['in','into','on'], answer:1, explain:'**be into** = захоплюватися.' },
          { type:'choice', q:'Lily: "Other people\'s opinions are not very ___."', options:['important','interesting','interested'], answer:0, explain:'Для Lily думки інших не дуже важливі.' },
          { type:'choice', q:'"It\'s important to look ___ for each other."', options:['after','out','up'], answer:1, explain:'**look out for** = підтримувати, оберігати.' },
          { type:'choice', q:'Gavin: when we learn, we have the things we need to make ___.', options:['no mistakes','the right choices'], answer:1, explain:'**make the right choices**.' },
          { type:'choice', q:'Gavin: friends make us feel ___ relaxed.', options:['more','less'], answer:0, explain:'Друзі допомагають розслабитися.' },
          { type:'choice', q:'Gavin: when we\'re very tired, we get ___ more often.', options:['annoyed','jealous'], answer:0, explain:'**annoyed** — роздратований.' },
          { type:'choice', q:'Alex: "Some dishes take two hours or more, but it\'s ___ it!"', options:['worth','value','good'], answer:0, explain:'**it\'s worth it** — воно того варте.' },
          { type:'choice', q:'Alex: "I\'m not really ___ shopping in big supermarkets."', options:['into','in','about'], answer:0, explain:'**I\'m not really into …**' }
        ]
      },
      {
        title: 'Лексика: впиши слово',
        intro: 'Одне слово в кожен пропуск.',
        items: [
          { type:'gap', q:'I need a good ___ between my work and my free time.', hint:'рівновага', answer:['balance'], explain:'**a balance between A and B**.' },
          { type:'gap', q:'I plan every hour of my day. ___ is really important to me.', hint:'порядок', answer:['structure','Structure'], explain:'**structure**.' },
          { type:'gap', q:'Music always changes my ___.', hint:'настрій', answer:['mood'], explain:'**change your mood**.' },
          { type:'gap', q:'My dog gives me a ___ to get out of bed.', hint:'причина', answer:['reason'], explain:'**a reason to get out of bed**.' },
          { type:'gap', q:'I love to ___ with new dishes.', hint:'експериментувати', answer:['experiment'], explain:'**experiment with**.' },
          { type:'gap', q:'I try to buy ___ ingredients from the farms near where I live.', hint:'місцеві', answer:['local'], explain:'**local ingredients**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос, 1–2 хвилини на питання. Вживай фрази нижче і фразові дієслова з уроку.',
      questions: [
        'What three things or activities are most important in your life? Why?',
        'What three things are NOT important to you? Why not?',
        'Is it important for you to follow trends or buy brands? Why / why not?',
        'How do you keep a balance between work or study and free time?',
        'What song do you put on when you need a good mood?',
        'Do you need structure in your day, or do you prefer to be spontaneous?',
        'Who looks out for you? Who do you look after?',
        'Tell me about a hobby you started and stuck with. When did you first become interested in it?',
        'What is a good reason to get out of bed in the morning?',
        'What would you never throw away? Why?'
      ],
      phrases: [
        'The things that are important in my life are …',
        'Spending time with … is important.',
        'It\'s important to look after …',
        'I\'m not interested in … at all.',
        'I don\'t care about … that much.',
        'I\'m not really into …',
        '… means a lot to me. / I couldn\'t live without …'
      ]
    }
  }
  ,
  {
    level: 'B1+',
    lesson: '1A',
    title: 'B1+ · 1A The story of me',
    rules: [
      {
        title: 'Narrative tenses: як розповідати історію в минулому',
        text: 'У розповіді поєднуємо три часи: **past simple** — головні події, **past continuous** — фон і тимчасові ситуації, **past perfect** — те, що сталося ще раніше.',
        examples: [
          '*It was a cold day and the wind **was blowing**. Josh **was walking** home when he **heard** a crash.*'
        ]
      },
      {
        title: 'Past simple — головні події',
        text: 'Події, що йдуть одна за одною: **V2 / -ed**.',
        examples: [
          '*She **woke up** early, **made** coffee and **went** for a walk.*',
          '*Suddenly, I **realised** I didn\'t have my keys.*'
        ]
      },
      {
        title: 'Past continuous — фон і тимчасові ситуації',
        text: '**was / were + -ing**: що відбувалося в той момент, погода, атмосфера, тимчасове життя. Часто з **while** і **when**.',
        examples: [
          '*The sun **was shining** and people **were sitting** in the park.*',
          '*I got this ring when I **was living** in Italy.* (тимчасово)',
          '*I **was cooking** when the phone **rang**.* (довга дія + коротка)'
        ]
      },
      {
        title: 'Past perfect — раніше за інші події',
        text: '**had + V3**: дія сталася ДО іншої дії в минулому. Часто з **already, just, never … before**.',
        examples: [
          '*When we got to the station, the train **had already left**.*',
          '*I bought a new jacket to replace the one I**\'d lost**.*',
          '*I **had never ridden** a bike that far before.*'
        ]
      },
      {
        title: 'Оголошення: note form',
        text: 'В оголошеннях прибираємо **артиклі, займенники, допоміжні дієслова** і зайві слова — лишаємо головне.',
        examples: [
          '*It is in very good condition.* → **Very good condition.**',
          '*This bike was bought this year but it was never used.* → **Bought this year but never used.**',
          '*The price includes two chairs.* → **Price includes two chairs.**'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: обери правильний час',
        intro: 'Подумай: головна подія, фон чи щось, що сталося раніше?',
        items: [
          { type:'choice', q:'It ___ heavily, so we decided to stay at home.', options:['rained','was raining','had rained'], answer:1, explain:'Фон, погода → **past continuous**.' },
          { type:'choice', q:'When I opened the fridge, I saw that someone ___ all the cheese.', options:['ate','was eating','had eaten'], answer:2, explain:'З\'їли ще до того, як я відкрив → **past perfect**.' },
          { type:'choice', q:'I ___ my old friend Dan while I was waiting for the bus.', options:['met','was meeting','had met'], answer:0, explain:'Коротка подія на фоні довгої → **past simple**.' },
          { type:'choice', q:'At that time, my sister ___ in Warsaw for a few months.', options:['lived','was living','had lived'], answer:1, explain:'Тимчасова ситуація → **past continuous**.' },
          { type:'choice', q:'She was nervous because she ___ on a plane before.', options:['never flew','was never flying','had never flown'], answer:2, explain:'Досвід до моменту в минулому → **had never + V3**.' },
          { type:'choice', q:'We got to the cinema late. The film ___ .', options:['already started','had already started','was already starting'], answer:1, explain:'Почався раніше, ніж ми прийшли → **past perfect**.' },
          { type:'choice', q:'He picked up the guitar, ___ down and started to play.', options:['sat','was sitting','had sat'], answer:0, explain:'Послідовність головних подій → **past simple**.' },
          { type:'choice', q:'I ___ for my phone for ten minutes when I realised it was in my hand!', options:['looked','had looked','was looking'], answer:2, explain:'Довга дія, яку перервало «усвідомив» → **past continuous**.' },
          { type:'choice', q:'Tim bought these boots while he ___ around New Zealand.', options:['travelled','was travelling','had travelled'], answer:1, explain:'Тимчасова ситуація (подорож) → **past continuous**.' },
          { type:'choice', q:'I recognised the man immediately. I ___ him on TV the day before.', options:['saw','was seeing','had seen'], answer:2, explain:'Бачив раніше, ніж упізнав → **past perfect**.' }
        ]
      },
      {
        title: 'Граматика: знайди правильну форму',
        intro: 'Напиши дієслово в дужках у past simple, past continuous або past perfect.',
        items: [
          { type:'gap', q:'While we ___ dinner, the lights suddenly went out.', hint:'have', answer:['were having'], explain:'Фон, перерваний подією → **were having**.' },
          { type:'gap', q:'When I got home, I realised I ___ my bag on the train.', hint:'leave', answer:['had left','\'d left'], explain:'Залишив раніше, ніж помітив → **had left**.' },
          { type:'gap', q:'Last summer, I ___ a cheap guitar at a street market.', hint:'buy', answer:['bought'], explain:'Завершена подія → **past simple**.' },
          { type:'gap', q:'The streets were wet because it ___ all night.', hint:'rain', answer:['had rained','had been raining','\'d rained'], explain:'Дощ ішов раніше → **had rained**.' },
          { type:'gap', q:'I ___ about my exam when my teacher called with the results.', hint:'think', answer:['was thinking'], explain:'Процес у момент дзвінка → **was thinking**.' },
          { type:'gap', q:'My grandma gave me a silver ring that ___ to her mother.', hint:'belong', answer:['had belonged','belonged'], explain:'Належав ще до того → **had belonged** (можна й belonged).' },
          { type:'gap', q:'We ___ snow before our trip to Norway.', hint:'never / see', answer:['had never seen','\'d never seen'], explain:'Досвід до моменту в минулому → **had never seen**.' },
          { type:'gap', q:'Suddenly, the dog ___ out of the house and ran after a cat.', hint:'jump', answer:['jumped'], explain:'Головна подія → **past simple**.' }
        ]
      },
      {
        title: 'Історія: доповни розповідь',
        intro: 'Одна історія — вісім дієслів. Обери правильну форму.',
        items: [
          { type:'choice', q:'It was a sunny afternoon and I ___ in the park with my dog.', options:['walked','was walking','had walked'], answer:1, explain:'Фон історії → **past continuous**.' },
          { type:'choice', q:'Suddenly, I ___ something shiny in the grass.', options:['noticed','was noticing','had noticed'], answer:0, explain:'Головна подія → **past simple**.' },
          { type:'choice', q:'It was an old gold watch. Somebody ___ it.', options:['lost','was losing','had lost'], answer:2, explain:'Загубили раніше → **past perfect**.' },
          { type:'choice', q:'On the back, somebody ___ the words "To Anna, 1975".', options:['wrote','had written','was writing'], answer:1, explain:'Написали задовго до того → **had written**.' },
          { type:'choice', q:'I ___ the watch to the police station near the park.', options:['took','was taking','had taken'], answer:0, explain:'Наступна подія → **past simple**.' },
          { type:'choice', q:'A week later, an old lady ___ me.', options:['called','was calling','had called'], answer:0, explain:'Подія → **past simple**.' },
          { type:'choice', q:'She explained that her husband ___ it to her on their wedding day.', options:['gave','had given','was giving'], answer:1, explain:'Подарував значно раніше → **had given**.' },
          { type:'choice', q:'She ___ when she thanked me — it was very special to her.', options:['cried','was crying','had cried'], answer:1, explain:'Що відбувалось у той момент → **was crying**.' }
        ]
      },
      {
        title: 'Лексика: описуємо речі',
        intro: 'Обери слово, яке найкраще підходить.',
        items: [
          { type:'choice', q:'This old bag ___ to my grandfather.', options:['belonged','inherited','owned'], answer:0, explain:'**belong to** — належати.' },
          { type:'choice', q:'When my aunt died, I ___ her piano.', options:['belonged','inherited','reminded'], answer:1, explain:'**inherit** — успадкувати.' },
          { type:'choice', q:'It\'s just a cheap ring. It isn\'t ___ a lot.', options:['worth','valuable','special'], answer:0, explain:'**not worth a lot** — небагато коштує.' },
          { type:'choice', q:'This is a ___ Rolex, not a fake one.', options:['cool','genuine','damaged'], answer:1, explain:'**genuine** — справжній.' },
          { type:'choice', q:'The box fell off the van, so the TV is a bit ___.', options:['damaged','genuine','special'], answer:0, explain:'**damaged** — пошкоджений.' },
          { type:'choice', q:'It\'s not expensive, but it\'s really ___ to me because my dad made it.', options:['worth','special','leather'], answer:1, explain:'**special to me** — дорогий для мене.' },
          { type:'choice', q:'Those sunglasses look really ___ on you!', options:['cool','genuine','inherited'], answer:0, explain:'**cool** — класний, стильний.' },
          { type:'choice', q:'Her shoes are made of real ___ — they\'re soft and brown.', options:['leather','denim','glass'], answer:0, explain:'**leather** — шкіра.' }
        ]
      },
      {
        title: 'Лексика: з чого це зроблено?',
        intro: 'Впиши матеріал: stone, rubber, diamond, iron, cotton, silver, denim, wood, steel, plastic, gold, glass.',
        items: [
          { type:'gap', q:'My favourite jeans and jacket are made of ___.', hint:'джинсова тканина', answer:['denim'], explain:'**denim**.' },
          { type:'gap', q:'The window broke because it was made of thin ___.', hint:'скло', answer:['glass'], explain:'**glass**.' },
          { type:'gap', q:'The ball bounced high — it was made of ___.', hint:'гума', answer:['rubber'], explain:'**rubber**.' },
          { type:'gap', q:'Second place gets a ___ medal.', hint:'срібло', answer:['silver'], explain:'**silver** — за друге місце.' },
          { type:'gap', q:'This T-shirt is 100% ___, so it\'s nice in hot weather.', hint:'бавовна', answer:['cotton'], explain:'**cotton**.' },
          { type:'gap', q:'Knives and saucepans are often made of stainless ___.', hint:'сталь', answer:['steel'], explain:'**stainless steel** — нержавіюча сталь.' },
          { type:'gap', q:'The old castle walls are made of ___.', hint:'камінь', answer:['stone'], explain:'**stone**.' },
          { type:'gap', q:'Please don\'t use ___ bags — they\'re bad for the environment.', hint:'пластик', answer:['plastic'], explain:'**plastic bags**.' },
          { type:'gap', q:'This chair is made of ___ from a local forest.', hint:'дерево', answer:['wood'], explain:'**wood** — дерево як матеріал (не tree).' },
          { type:'gap', q:'A ___ is the hardest natural stone in the world.', hint:'діамант', answer:['diamond'], explain:'**diamond**.' }
        ]
      },
      {
        title: 'Оголошення: note form',
        intro: 'Обери найкращий варіант для онлайн-оголошення.',
        items: [
          { type:'choice', q:'It has been slightly damaged.', options:['Slightly damaged.','It slightly damaged.','Has slightly damaged.'], answer:0, explain:'Прибираємо **it has been** → **Slightly damaged.**' },
          { type:'choice', q:'The price includes a spare set of strings.', options:['Price includes spare set of strings.','The price includes strings.','Includes the price strings.'], answer:0, explain:'Прибираємо артиклі → **Price includes spare set of strings.**' },
          { type:'choice', q:'This has never been used.', options:['Never used.','Has never used.','This never used.'], answer:0, explain:'**Never used.**' },
          { type:'choice', q:'They come in the original box.', options:['Come original box.','In original box.','They in original box.'], answer:1, explain:'**In original box.**' },
          { type:'choice', q:'It is in the same condition as it was when it was new.', options:['Same new.','Condition: as new.','It as new.'], answer:1, explain:'**Condition: as new.**' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос, 1–2 хвилини на питання. Розповідай історії: past simple, past continuous і past perfect.',
      questions: [
        'Choose three objects that say something about you. What are they and what are they made of?',
        'Where did you get each object? What were you doing at that time of your life?',
        'Do you have anything that belonged to your parents or grandparents? What\'s its story?',
        'Do you own something that isn\'t worth a lot but is very special to you? Why is it special?',
        'Tell me about a time you lost something important. What had happened? Did you find it?',
        'Is there something you would never throw away? Why not?',
        'Have you ever bought or sold something online? What happened?',
        'Describe one thing you could sell online today, as if you were writing the advert.'
      ],
      phrases: [
        'This … belonged to my …',
        'I inherited it from …',
        'It\'s not worth a lot, but it\'s really special to me.',
        'I got it when I was living / studying in …',
        'I bought it to replace the one I\'d lost.',
        'It\'s a bit damaged now, but I still love it.',
        'It reminds me of …',
        'It\'s made of …'
      ]
    }
  }
  ,
  {
    level: 'B1+',
    lesson: '1B',
    title: 'B1+ · 1B Less is more?',
    rules: [
      {
        title: 'Дієслово + прийменник + -ing',
        text: 'Якщо після дієслова стоїть прийменник (крім частки **to** інфінітива), наступне дієслово — у формі **-ing**.',
        examples: [
          '**succeed in** — *She succeeded in **finding** a cheap flat.*',
          '**believe in / care about / dream about / think about** — *I dream about **travelling** the world.*',
          '**concentrate on / apologise for / struggle with** — *He apologised for **being** late.*',
          '**look forward to** — тут **to** прийменник! *I look forward to **meeting** you.*'
        ]
      },
      {
        title: 'Фразові дієслова + -ing',
        text: 'Після більшості фразових дієслів теж **-ing**: **give up, put off, carry on, keep on**.',
        examples: [
          '*I gave up **eating** sugar a month ago.*',
          '*Stop putting off **calling** your grandma!*',
          '*We carried on **talking** until midnight.*'
        ]
      },
      {
        title: 'Різне значення: go on, grow up, turn out',
        text: 'Деякі дієслова міняють значення залежно від форми.',
        examples: [
          '**go on doing** — продовжувати: *She went on **singing** after the lights went out.*',
          '**go on to do** — згодом стати / зробити: *She went on **to become** a pop star.*',
          '**grow up doing** — робити, поки ріс: *He grew up **playing** football in the street.*',
          '**grow up to be** — ким став дорослим: *He grew up **to be** a professional player.*',
          '**turn out to be** — виявитися: *The trip turned out **to be** amazing.*'
        ]
      },
      {
        title: 'Stop і remember: to do чи doing',
        text: 'Значення змінюється!',
        examples: [
          '**stop doing** — припинити, кинути звичку: *I stopped **buying** magazines.*',
          '**stop to do** — зупинитися, щоб зробити інше: *We stopped **to buy** some water.*',
          '**remember to do** — не забути зробити: *Remember **to lock** the door.*',
          '**remember doing** — пам\'ятати, що робив: *I remember **playing** with this toy.*'
        ]
      },
      {
        title: 'Як говорити про вподобання',
        text: 'Корисні фрази з уроку.',
        examples: [
          '**It\'s ideal for me.** — Це саме те, що мені треба.',
          '**I\'m not a big fan of …** / **… is not for me.** — Мені не дуже подобається …',
          '**I can\'t do without …** — Я не можу обійтися без …',
          '**It gives me pleasure.** — Це мене радує.',
          '**We have different tastes.** — У нас різні смаки.'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: обери правильну форму',
        intro: 'Є прийменник? Тоді, швидше за все, -ing.',
        items: [
          { type:'choice', q:'My brother finally succeeded in ___ his own business.', options:['start','to start','starting'], answer:2, explain:'**succeed in** + -ing.' },
          { type:'choice', q:'I\'m really looking forward to ___ my cousins at Christmas.', options:['see','seeing','to see'], answer:1, explain:'**look forward to** + -ing (to — прийменник).' },
          { type:'choice', q:'Our neighbour apologised for ___ so much noise last night.', options:['making','to make','make'], answer:0, explain:'**apologise for** + -ing.' },
          { type:'choice', q:'Stop worrying and concentrate on ___ the exam.', options:['pass','passing','to pass'], answer:1, explain:'**concentrate on** + -ing.' },
          { type:'choice', q:'The party turned out ___ much better than we expected.', options:['being','be','to be'], answer:2, explain:'**turn out to be** — виявитися.' },
          { type:'choice', q:'I keep putting off ___ the dentist.', options:['to call','calling','call'], answer:1, explain:'**put off** + -ing.' },
          { type:'choice', q:'She doesn\'t care about ___ expensive clothes.', options:['wearing','to wear','wear'], answer:0, explain:'**care about** + -ing.' },
          { type:'choice', q:'Lots of people struggle with ___ their homes tidy.', options:['keep','to keep','keeping'], answer:2, explain:'**struggle with** + -ing.' },
          { type:'choice', q:'We\'re thinking about ___ to a smaller flat.', options:['moving','to move','move'], answer:0, explain:'**think about** + -ing.' },
          { type:'choice', q:'Tom gave up ___ coffee because he couldn\'t sleep.', options:['to drink','drinking','drink'], answer:1, explain:'**give up** + -ing.' }
        ]
      },
      {
        title: 'Граматика: різне значення',
        intro: 'Обери форму, яка відповідає значенню.',
        items: [
          { type:'choice', q:'Anna started as a waitress and went on ___ her own restaurant.', options:['opening','to open'], answer:1, explain:'Згодом досягла → **go on to do**.' },
          { type:'choice', q:'The teacher asked them to be quiet, but they went on ___.', options:['talking','to talk'], answer:0, explain:'Продовжували → **go on doing**.' },
          { type:'choice', q:'I grew up ___ in a small village near the mountains.', options:['living','to live'], answer:0, explain:'Що робив, поки ріс → **grow up doing**.' },
          { type:'choice', q:'That shy little boy grew up ___ a famous actor.', options:['being','to be'], answer:1, explain:'Ким став → **grow up to be**.' },
          { type:'choice', q:'We were tired, so we stopped ___ a coffee.', options:['having','to have'], answer:1, explain:'Зупинились, щоб зробити → **stop to do**.' },
          { type:'choice', q:'I stopped ___ fast food — I feel much better now.', options:['eating','to eat'], answer:0, explain:'Кинув звичку → **stop doing**.' },
          { type:'choice', q:'Please remember ___ the plants while I\'m away.', options:['watering','to water'], answer:1, explain:'Не забудь зробити → **remember to do**.' },
          { type:'choice', q:'I remember ___ this song at my sister\'s wedding.', options:['hearing','to hear'], answer:0, explain:'Спогад → **remember doing**.' }
        ]
      },
      {
        title: 'Граматика: постав дієслово в правильну форму',
        intro: 'Історія дизайнерки. Напиши -ing або to-інфінітив.',
        items: [
          { type:'gap', q:'Maya grew up ___ pictures of houses on every piece of paper.', hint:'draw', answer:['drawing'], explain:'**grow up doing**.' },
          { type:'gap', q:'After school, she went on ___ interior design in Milan.', hint:'study', answer:['to study'], explain:'**go on to do** — далі зробила.' },
          { type:'gap', q:'Her first job turned out ___ really boring.', hint:'be', answer:['to be'], explain:'**turn out to be**.' },
          { type:'gap', q:'But she carried on ___ hard and learned a lot.', hint:'work', answer:['working'], explain:'**carry on** + -ing.' },
          { type:'gap', q:'Two years later, she succeeded in ___ her own studio.', hint:'open', answer:['opening'], explain:'**succeed in** + -ing.' },
          { type:'gap', q:'She believes in ___ homes simple and bright.', hint:'keep', answer:['keeping'], explain:'**believe in** + -ing.' },
          { type:'gap', q:'Now she dreams about ___ a hotel by the sea.', hint:'design', answer:['designing'], explain:'**dream about** + -ing.' },
          { type:'gap', q:'"I\'ll never stop ___ new things," she says.', hint:'try', answer:['trying'], explain:'Не припинятиме → **stop doing**.' }
        ]
      },
      {
        title: 'Лексика: вподобання',
        intro: 'Обери слово, яке підходить.',
        items: [
          { type:'choice', q:'This quiet café is ___ for working on my laptop.', options:['ideal','dream','pleasure'], answer:0, explain:'**ideal** — ідеальний, саме те.' },
          { type:'choice', q:'Working with animals has always been my ___ job.', options:['ideal','dream','taste'], answer:1, explain:'**dream job** — робота мрії.' },
          { type:'choice', q:'I live near my office, so I can ___ a car.', options:['appreciate','do without','give up'], answer:1, explain:'**do without** — обходитися без.' },
          { type:'choice', q:'After a month abroad, you really ___ your family and friends.', options:['appreciate','prefer','dream'], answer:0, explain:'**appreciate** — цінувати.' },
          { type:'choice', q:'Gardening ___ my grandma a lot of pleasure.', options:['makes','gives','takes'], answer:1, explain:'**give (sb) pleasure**.' },
          { type:'choice', q:'We never agree on films — we have very different ___.', options:['pleasures','dreams','tastes'], answer:2, explain:'**different tastes**.' },
          { type:'choice', q:'Extreme sports? No, thanks. They\'re not ___ me.', options:['for','of','to'], answer:0, explain:'**not for me**.' },
          { type:'choice', q:'I\'m not a big ___ of horror films.', options:['fan','lover','friend'], answer:0, explain:'**not a big fan of**.' }
        ]
      },
      {
        title: 'Лексика: впиши слово',
        intro: 'Слова з уроку: ideal, appreciate, do without, pleasure, tastes, fan, stuff, crowded.',
        items: [
          { type:'gap', q:'I can\'t ___ my morning coffee — I need it!', hint:'2 слова', answer:['do without'], explain:'**can\'t do without** — не можу без.' },
          { type:'gap', q:'Our flat is tiny, but it\'s ___ for two people.', hint:'1 слово', answer:['ideal'], explain:'**ideal for**.' },
          { type:'gap', q:'I\'m not a big ___ of shopping — I order everything online.', hint:'1 слово', answer:['fan'], explain:'**not a big fan of**.' },
          { type:'gap', q:'Reading in bed gives me real ___.', hint:'1 слово', answer:['pleasure'], explain:'**give pleasure**.' },
          { type:'gap', q:'I really ___ all your help with the move. Thank you!', hint:'1 слово', answer:['appreciate'], explain:'**appreciate** — бути вдячним.' },
          { type:'gap', q:'My parents and I have different ___ in furniture.', hint:'1 слово', answer:['tastes'], explain:'**different tastes**.' },
          { type:'gap', q:'The underground is so ___ in the morning that I can\'t move.', hint:'переповнений', answer:['crowded'], explain:'**crowded**.' },
          { type:'gap', q:'Our cupboards are full of old ___ we never use.', hint:'речі (розм.)', answer:['stuff'], explain:'**stuff** — незлічуване, без -s.' }
        ]
      },
      {
        title: 'Повторення статті: Minimalism vs. Maximalism',
        intro: 'Що сказали Zuleya та Richard у статті?',
        items: [
          { type:'choice', q:'Zuleya\'s motto is:', options:['"Less is more"','"Fill the world with colour"'], answer:0, explain:'Для мінімалістів: **"Less is more"**.' },
          { type:'choice', q:'Zuleya thinks minimalism helps us ___ the things that matter.', options:['buy','appreciate'], answer:1, explain:'**appreciate the things that matter**.' },
          { type:'choice', q:'For Zuleya, what is really important is:', options:['people and relationships','beautiful objects'], answer:0, explain:'**It\'s people and relationships, not stuff.**' },
          { type:'choice', q:'Richard\'s love of maximalism started with:', options:['a trip to Mozambique','a Netflix series'], answer:0, explain:'Подорож до **Mozambique** у 20 років.' },
          { type:'choice', q:'For Richard, maximalism is about:', options:['luxury','joy'], answer:1, explain:'**Maximalism isn\'t about luxury. It\'s about joy.**' },
          { type:'choice', q:'Richard\'s treasures ___ him and his visitors.', options:['give pleasure to','do without'], answer:0, explain:'**They give pleasure to me and my visitors.**' },
          { type:'choice', q:'Richard says a minimalist house would be like living in:', options:['a hospital','a museum'], answer:0, explain:'**It would be like living in a hospital!**' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос, 1–2 хвилини на питання. Вживай дієслова з прийменниками + -ing і емфатичні фрази (I definitely …, I really …, I absolutely can\'t …).',
      questions: [
        'Minimalism or maximalism — which is more "you"? Describe your ideal room.',
        'Social butterfly or stay-at-home: is your ideal evening spent alone or with other people?',
        'Messy or tidy: does it give you pleasure to keep things tidy?',
        'How long could you give up checking your phone? What can\'t you do without?',
        'Do you prefer to concentrate on one thing at a time, or are you a multitasker?',
        'Do you dream about big things (a dream job, a new country) or do you appreciate what you have now?',
        'Do you follow your family\'s traditions, or do you have different tastes?',
        'Are you a planner? What do you usually put off doing?',
        'What possessions would you never throw away? Which ones could you easily do without?'
      ],
      phrases: [
        'I\'m definitely a … person.',
        'I really look forward to …ing …',
        'I\'m not a big fan of … — it\'s not for me.',
        'I can\'t do without …',
        '… gives me a lot of pleasure.',
        'I always put off …ing …',
        'I believe in …ing …',
        'We have very different tastes.'
      ]
    }
  },
  {
    level: 'B1',
    lesson: '1C',
    title: 'B1 · 1C Let\'s talk!',
    rules: [
      {
        title: 'Почати розмову з незнайомцем',
        text: 'Ввічливо звертаємося через **Excuse me** і ставимо просте питання про ситуацію.',
        examples: [
          '***Excuse me, is anyone** sitting here / using this?*',
          '***Is this your first time** here / at this event?*',
          '***Do you mind if I** / **Is it OK if I** charge my phone here?*',
          '***How long have you** lived here / worked here?*',
          '***Excuse me, do you know if there\'s** a café near here?*',
          '*I\'m Matt, **by the way**.*'
        ]
      },
      {
        title: 'Почати розмову зі знайомим',
        text: 'Із друзями та знайомими починаємо з погоди, новин або планів.',
        examples: [
          '***It\'s a lovely** morning, **isn\'t it**?*',
          '***Did you hear about** the accident?*',
          '***Did you watch** the match?*',
          '***Are you doing anything nice** at the weekend?*',
          '***How was your** weekend / holiday?*'
        ]
      },
      {
        title: 'Відповісти і підтримати розмову',
        text: 'Коротко дозволяємо: **No problem. Go ahead. Not at all. Help yourself. Be my guest.** Щоб розмова тривала, повертаємо питання: **What about you? How about you? And you?**',
        examples: [
          '*Do you mind if I sit here? — **Not at all.***',
          '*Is anyone using this? — No, **go ahead**.*',
          '*I go every year. **How about you?***'
        ]
      },
      {
        title: 'Закінчити розмову',
        text: 'Пояснюємо, що треба йти, і прощаємося.',
        examples: [
          '***I\'ve got to go.** / **That\'s my** bus.*',
          '*OK, **nice to meet you**. / **Nice talking to you**.*',
          '***See you later.** / **Have fun!** / **Have a good time!***'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: обери правильний варіант',
        intro: 'Як у Grammar Bank: обери правильне слово у фразі.',
        items: [
          { type:'choice', q:'A: ___, is anyone sitting here?', options:['Excuse','Excuse me'], answer:1, explain:'**Excuse me**, is anyone sitting here?' },
          { type:'choice', q:'B: No, ___.', options:['go on','go ahead'], answer:1, explain:'**Go ahead** = будь ласка, сідайте.' },
          { type:'choice', q:'A: Do you mind ___ I charge my phone here?', options:['that','if'], answer:1, explain:'**Do you mind if I …?**' },
          { type:'choice', q:'B: ___ problem.', options:['No','Is no'], answer:0, explain:'**No problem.**' },
          { type:'choice', q:'A: Is this ___ first time here?', options:['the','your'], answer:1, explain:'**Is this your first time here?**' },
          { type:'choice', q:'B: Yes, what ___ you?', options:['for','about'], answer:1, explain:'**What about you?** — питання у відповідь.' },
          { type:'choice', q:'A: How long ___ here?', options:['have you lived','do you live'], answer:0, explain:'Від минулого до тепер → **have you lived** (Present Perfect).' },
          { type:'choice', q:'A: Are you going ___ Cambridge?', options:['in','to'], answer:1, explain:'**going to** + місце.' },
          { type:'choice', q:'B: Sorry, ___ go.', options:['I\'ve got to','I don\'t'], answer:0, explain:'**I\'ve got to go** = мені треба йти.' },
          { type:'choice', q:'A: ___ you mind if I sit here?', options:['Are','Do'], answer:1, explain:'**Do you mind if …?**' },
          { type:'choice', q:'B: ___ guest.', options:['You are my','Be my'], answer:1, explain:'**Be my guest.**' },
          { type:'choice', q:'A: I\'m Jess, ___ way.', options:['on the','by the'], answer:1, explain:'**by the way** = до речі.' },
          { type:'choice', q:'B: OK, ___ you, Jess.', options:['nice that I meet','nice to meet'], answer:1, explain:'**Nice to meet you.**' },
          { type:'choice', q:'B: OK, ___ your weekend!', options:['enjoy','enjoying'], answer:0, explain:'Побажання — наказовий спосіб: **Enjoy your weekend!**' }
        ]
      },
      {
        title: 'Граматика: розстав слова в правильному порядку',
        intro: 'Напиши речення повністю. Розділові знаки можна не ставити.',
        items: [
          { type:'gap', q:'you / talking / to / nice .', hint:'(закінчити розмову)', answer:['Nice talking to you.','nice / talking / to / you .'], explain:'**Nice / talking / to / you.**' },
          { type:'gap', q:'nice / weekend / you / at / anything / the / doing / are ?', hint:'(питання про плани)', answer:['Are you doing anything nice at the weekend?','are / you / doing / anything / nice / at / the / weekend ?'], explain:'**Are / you / doing / anything / nice / at / the / weekend?**' },
          { type:'gap', q:'anyone / is / this / using ?', hint:'(почати розмову)', answer:['Is anyone using this?','is / anyone / using / this ?'], explain:'**Is / anyone / using / this?**' },
          { type:'gap', q:'time / a / good / have .', hint:'(побажання)', answer:['Have a good time.','have / a / good / time .'], explain:'**Have / a / good / time.**' },
          { type:'gap', q:'if / you / charge / mind / I / phone / here / do / my ?', hint:'(дозвіл)', answer:['Do you mind if I charge my phone here?','do / you / mind / if / I / charge / my / phone / here ?'], explain:'**Do / you / mind / if / I / charge / my / phone / here?**' },
          { type:'gap', q:'to / OK, / you / meet / nice .', hint:'(знайомство)', answer:['OK, nice to meet you.','OK nice to meet you','OK, / nice / to / meet / you .'], explain:'**OK, / nice / to / meet / you.**' },
          { type:'gap', q:'train / this / my / is .', hint:'(треба йти)', answer:['This is my train.','this / is / my / train .'], explain:'**This / is / my / train.**' },
          { type:'gap', q:'later / you / see .', hint:'(прощання)', answer:['See you later.','see / you / later .'], explain:'**See / you / later.**' }
        ]
      },
      {
        title: 'Повторення уроку: фрази з розмов',
        intro: 'Розмови з уроку: фестиваль, перший день на роботі, вокзал і співбесіда.',
        items: [
          { type:'gap', q:'Excuse me, is ___ sitting here?', hint:'1 слово', answer:['anyone','anybody'], explain:'**Is anyone sitting here?**' },
          { type:'gap', q:'Have you been to the festival before? — Yes, I go every year. How ___ you?', hint:'1 слово', answer:['about'], explain:'**How about you?**' },
          { type:'gap', q:'I\'m Kate, by the ___.', hint:'1 слово', answer:['way'], explain:'**by the way**.' },
          { type:'gap', q:'Great. Well, Justine, I\'ve ___ go.', hint:'2 слова', answer:['got to'], explain:'**I\'ve got to go.**' },
          { type:'gap', q:'Nice to meet you. — Yes, nice to ___ you.', hint:'1 слово', answer:['meet'], explain:'**Nice to meet you.**' },
          { type:'gap', q:'Excuse me, do you ___ if I charge my phone here?', hint:'1 слово', answer:['mind'], explain:'**Do you mind if …?**' },
          { type:'gap', q:'Not at all. ___ my guest.', hint:'1 слово', answer:['Be'], explain:'**Be my guest.**' },
          { type:'gap', q:'Oh, that\'s my train. Nice ___ to you.', hint:'1 слово', answer:['talking'], explain:'**Nice talking to you.**' },
          { type:'gap', q:'It\'s a lovely morning, ___ it?', hint:'1 слово', answer:['isn\'t','isnt'], explain:'**isn\'t it?** — розділове питання.' },
          { type:'gap', q:'Ten thirty. I\'m early. What ___ yours?', hint:'1 слово', answer:['about'], explain:'**What about yours?**' }
        ]
      },
      {
        title: 'Почати, підтримати чи закінчити?',
        intro: 'Для чого ця фраза?',
        items: [
          { type:'choice', q:'Nice talking to you.', options:['starting','keeping it going','ending'], answer:2, explain:'Закінчуємо розмову.' },
          { type:'choice', q:'Do you mind if I charge my phone here?', options:['starting','keeping it going','ending'], answer:0, explain:'Починаємо розмову.' },
          { type:'choice', q:'Help yourself.', options:['starting','keeping it going','ending'], answer:1, explain:'Відповідь, розмова триває.' },
          { type:'choice', q:'I\'ve got to go.', options:['starting','keeping it going','ending'], answer:2, explain:'Закінчуємо розмову.' },
          { type:'choice', q:'Do you know if there\'s a café near here?', options:['starting','keeping it going','ending'], answer:0, explain:'Починаємо розмову.' },
          { type:'choice', q:'What about you?', options:['starting','keeping it going','ending'], answer:1, explain:'Повертаємо питання — розмова триває.' }
        ]
      },
      {
        title: 'Лексика: тема для розмови',
        intro: 'Про яку тему це питання? Кожне питання — з уроку.',
        items: [
          { type:'choice', q:'Did you hear about the fire in town? It\'s terrible.', options:['the news','the weather','politics'], answer:0, explain:'**the news**' },
          { type:'choice', q:'That\'s a nice jacket. Where did you get it?', options:['hobbies','clothes and fashion','work or studies'], answer:1, explain:'**clothes and fashion**' },
          { type:'choice', q:'So, who do you think will win the election?', options:['the news','sport or music events','politics'], answer:2, explain:'**politics**' },
          { type:'choice', q:'Astrid tells me you like painting. What kinds of things do you paint?', options:['hobbies and free-time activities','holiday experiences','work or studies'], answer:0, explain:'**hobbies and free-time activities**' },
          { type:'choice', q:'It\'s the Big Music Live this weekend. Are you going?', options:['sport or music events','the news','food and eating out'], answer:0, explain:'**sport or music events**' },
          { type:'choice', q:'I hear you have a job in finance. Do you enjoy it?', options:['politics','work or studies','hobbies'], answer:1, explain:'**work or studies**' },
          { type:'choice', q:'Have you tried these pastries? They look delicious.', options:['food and eating out','clothes and fashion','the weather'], answer:0, explain:'**food and eating out**' },
          { type:'choice', q:'We\'ve just got back from Corfu. It was wonderful.', options:['holiday experiences','sport or music events','the news'], answer:0, explain:'**holiday experiences**' }
        ]
      },
      {
        title: 'Лексика: Making small talk',
        intro: 'Впиши тему: clothes, eating, event, experiences, hobbies, news, studies, weather.',
        items: [
          { type:'gap', q:'One thing that we all have in common is the ___.', hint:'погода', answer:['weather'], explain:'**the weather**' },
          { type:'gap', q:'It could be a national ___ like a football match or a festival.', hint:'подія', answer:['event'], explain:'**event**' },
          { type:'gap', q:'You might want to avoid talking about the ___ because the stories are often sad.', hint:'новини', answer:['news'], explain:'**the news**' },
          { type:'gap', q:'He told me about his university ___ in business.', hint:'навчання', answer:['studies'], explain:'**studies**' },
          { type:'gap', q:'He told me about his recent holiday ___ abroad.', hint:'враження', answer:['experiences'], explain:'**holiday experiences**' },
          { type:'gap', q:'Ask about restaurants — this can lead to a discussion about food and ___ out.', hint:'-ing', answer:['eating'], explain:'**food and eating out**' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос або розіграй мінідіалоги. Почни розмову, підтримай її питанням і красиво закінчи.',
      questions: [
        'How often do you talk to people you don\'t know? In what places?',
        'Would a "Happy to chat bench" be a good idea where you live? Why / why not?',
        'Which topics are good for small talk with strangers? Which topics are better to avoid? Why?',
        'Role-play: it\'s your first day at work. Start a conversation with a colleague in the kitchen.',
        'Role-play: you are on a train and want to charge your phone. Ask the person next to you, chat and end the conversation.',
        'Role-play: you meet a friend at the bus stop on Monday morning. Ask about the weekend.',
        'Role-play: you sit on a "Happy to chat bench" in a park. Someone sits next to you. Keep the conversation going for 2 minutes.'
      ],
      phrases: [
        'Excuse me, is anyone sitting here?',
        'Is this your first time here?',
        'Do you mind if I …?',
        'It\'s a lovely day, isn\'t it?',
        'Not at all. / Go ahead. / Be my guest.',
        'How about you? / What about you?',
        'Oh, that\'s my bus. I\'ve got to go. Nice talking to you!'
      ]
    }
  }
  ,
  {
    level: 'B1+',
    lesson: '1C',
    title: 'B1+ · 1C Don\'t forget to …',
    rules: [
      {
        title: 'Прямі прохання (direct requests)',
        text: '**Can / Could you … ?** або **Will / Would you …, please?** Could і would звучать ввічливіше.',
        examples: [
          '*Can you call me back?*',
          '*Could you pick up some milk?*',
          '*Would you take out the rubbish, please?*'
        ]
      },
      {
        title: 'Непрямі прохання (indirect requests) — ще ввічливіше',
        text: 'Після вступної фрази — **прямий порядок слів**, як у звичайному реченні (без інверсії).',
        examples: [
          '**Do you think you could** … ? — *Do you think you could have a look at it?*',
          '**Do you think you\'ll be able to** … ? — *Do you think you\'ll be able to come today?*',
          '**I wonder if you could / would** … — *I wonder if you could bring my folder.*',
          '**I wonder if you\'d mind + -ing** — *I wonder if you\'d mind **helping** me.*',
          '❌ *Do you think could you …* → ✅ ***Do you think you could …***'
        ]
      },
      {
        title: 'Фразові дієслова із займенником',
        text: 'Якщо об\'єкт — займенник (**it, them**), він стоїть **посередині**.',
        examples: [
          '*Hang up your clothes.* → *Hang **them** up.*',
          '*Throw out the old food.* → *Throw **it** out.*',
          '❌ *Hang up them.* → ✅ ***Hang them up.***'
        ]
      },
      {
        title: 'Як залишити повідомлення',
        text: 'План: почати → сказати, чому телефонуєш → деталі → що зробити далі.',
        examples: [
          '**Почати:** *Hi, it\'s Anna here. / This is Anna Bondar.* (не *I\'m Anna*)',
          '**Причина:** *I\'m calling about … / I was ringing to see if …*',
          '**Деталі:** *You\'ll need to … / You\'ll find it on the table next to …*',
          '**Кінець:** *Can you call me back? / You can reach me on this number.*',
          '**Автовідповідач:** *You\'ve reached … Please leave a message and I\'ll get back to you.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: ввічливі прохання',
        intro: 'Зверни увагу на порядок слів і форму дієслова.',
        items: [
          { type:'choice', q:'Do you think ___ water my plants while I\'m away?', options:['could you','you could','can you'], answer:1, explain:'Непряме прохання → прямий порядок: **you could**.' },
          { type:'choice', q:'I wonder if you\'d mind ___ the kids from school today.', options:['pick up','to pick up','picking up'], answer:2, explain:'**would mind** + -ing.' },
          { type:'choice', q:'___ you close the door, please? It\'s cold.', options:['Would','Do','Are'], answer:0, explain:'**Would you …, please?**' },
          { type:'choice', q:'I wonder if you ___ help me move the sofa.', options:['could','can you','could you'], answer:0, explain:'**I wonder if you could** — без інверсії.' },
          { type:'choice', q:'Do you think you\'ll be able ___ the report by Friday?', options:['finish','to finish','finishing'], answer:1, explain:'**be able to** + інфінітив.' },
          { type:'choice', q:'Could you ___ for the electrician to come on Monday?', options:['arrange','arranging','to arrange'], answer:0, explain:'**Could you** + інфінітив без to.' },
          { type:'choice', q:'I wonder if you would mind ___ behind to help me.', options:['stay','staying','to stay'], answer:1, explain:'**mind** + -ing.' },
          { type:'choice', q:'Which request is the MOST polite?', options:['Take the rubbish out.','Can you take the rubbish out?','I wonder if you\'d mind taking the rubbish out.'], answer:2, explain:'**I wonder if you\'d mind …** — найввічливіше.' }
        ]
      },
      {
        title: 'Граматика: виправ або доповни',
        intro: 'Напиши пропущене слово (або слова).',
        items: [
          { type:'gap', q:'Do you think you ___ lend me your car for the weekend?', hint:'1 слово', answer:['could'], explain:'**Do you think you could …?**' },
          { type:'gap', q:'I ___ if you could send me the photos from the party.', hint:'1 слово', answer:['wonder'], explain:'**I wonder if you could …**' },
          { type:'gap', q:'I wonder if you\'d mind ___ the door for me.', hint:'open', answer:['opening'], explain:'**mind** + -ing.' },
          { type:'gap', q:'Do you think you\'ll be ___ to come to the meeting?', hint:'1 слово', answer:['able'], explain:'**be able to**.' },
          { type:'gap', q:'___ you please turn down the TV? I\'m on the phone.', hint:'1 слово', answer:['Could','could','Would','would','Can','can','Will','will'], explain:'**Could / Would you please …?**' }
        ]
      },
      {
        title: 'Лексика: фразові дієслова',
        intro: 'Що ти робиш, коли …?',
        items: [
          { type:'choice', q:'The yoghurt in the fridge is three weeks old. You ___.', options:['throw it out','hang it up','turn it up'], answer:0, explain:'**throw out** — викинути.' },
          { type:'choice', q:'Your jackets are lying on the bed. You ___.', options:['take them out','hang them up','lock them up'], answer:1, explain:'**hang up** — повісити.' },
          { type:'choice', q:'The bin in the kitchen is full. You ___.', options:['take it out','pick it up','go over it'], answer:0, explain:'**take out the rubbish**.' },
          { type:'choice', q:'It\'s really cold in the flat. You ___ the heating.', options:['turn up','turn down','tidy up'], answer:0, explain:'**turn up** — зробити сильніше.' },
          { type:'choice', q:'The music is too loud and you can\'t hear. You ___.', options:['turn it up','turn it down','throw it out'], answer:1, explain:'**turn down** — зробити тихіше.' },
          { type:'choice', q:'You\'re driving home and you remember you need eggs. You ___ some ___.', options:['pick … up','take … out','hang … up'], answer:0, explain:'**pick up** — купити дорогою.' },
          { type:'choice', q:'Your friend doesn\'t understand the instructions for the washing machine. You ___ them again.', options:['go over','lock up','throw out'], answer:0, explain:'**go over** — пояснити ще раз.' },
          { type:'choice', q:'You\'re leaving the house for a month. You ___ the house.', options:['tidy up','lock up','turn up'], answer:1, explain:'**lock up** — замкнути все.' },
          { type:'choice', q:'Books, cups and papers are everywhere on your desk. You ___.', options:['tidy it up','hang it up','go over it'], answer:0, explain:'**tidy up** — навести лад.' }
        ]
      },
      {
        title: 'Лексика: фразове дієслово + займенник',
        intro: 'Заміни слова на it або them. Напиши всю фразу (наприклад: hang them up).',
        items: [
          { type:'gap', q:'Your shirts are on the floor! ___ , please.', hint:'hang up + them', answer:['hang them up','Hang them up'], explain:'**Hang them up** — займенник посередині.' },
          { type:'gap', q:'This bread is old. ___ .', hint:'throw out + it', answer:['throw it out','Throw it out'], explain:'**Throw it out**.' },
          { type:'gap', q:'The rubbish smells. Can you ___ ?', hint:'take out + it', answer:['take it out'], explain:'**take it out**.' },
          { type:'gap', q:'The kids are at school. Could you ___ at 3 p.m.?', hint:'pick up + them', answer:['pick them up'], explain:'**pick them up** — забрати.' },
          { type:'gap', q:'I love this song! ___ !', hint:'turn up + it', answer:['turn it up','Turn it up'], explain:'**Turn it up**.' }
        ]
      },
      {
        title: 'Телефонне повідомлення: доповни фразу',
        intro: 'Слова: reached, back, calling, here, find, reach, message, take.',
        items: [
          { type:'gap', q:'Hello, you\'ve ___ Dr Koval\'s office.', hint:'1 слово', answer:['reached'], explain:'**You\'ve reached …**' },
          { type:'gap', q:'I\'m sorry I can\'t ___ your call right now.', hint:'1 слово', answer:['take'], explain:'**take your call**.' },
          { type:'gap', q:'Please leave a ___ and I\'ll get back to you.', hint:'1 слово', answer:['message'], explain:'**leave a message**.' },
          { type:'gap', q:'Hi, it\'s Taras ___ . I\'m calling about Saturday.', hint:'1 слово', answer:['here'], explain:'**It\'s Taras here.** (не I\'m Taras)' },
          { type:'gap', q:'This is Iryna. I\'m ___ about my order.', hint:'1 слово', answer:['calling'], explain:'**I\'m calling about …**' },
          { type:'gap', q:'You\'ll ___ the keys under the mat by the door.', hint:'1 слово', answer:['find'], explain:'**You\'ll find it …**' },
          { type:'gap', q:'Can you call me ___ when you get this?', hint:'1 слово', answer:['back'], explain:'**call me back**.' },
          { type:'gap', q:'You can ___ me on 097 555 1234.', hint:'1 слово', answer:['reach'], explain:'**You can reach me on …**' }
        ]
      },
      {
        title: 'Телефонне повідомлення: обери правильний варіант',
        intro: 'Що звучить природно англійською?',
        items: [
          { type:'choice', q:'Starting a message:', options:['Hi, I\'m Oleh.','Hi, it\'s Oleh here.'], answer:1, explain:'По телефону: **It\'s … here / This is …**' },
          { type:'choice', q:'I was ringing to ___ if you could come earlier.', options:['see','look'], answer:0, explain:'**I was ringing to see if …**' },
          { type:'choice', q:'Please leave a message and we\'ll get ___ to you.', options:['back','again'], answer:0, explain:'**get back to you**.' },
          { type:'choice', q:'The party starts at 8, ___ you have to be there at 7.30.', options:['so','but'], answer:0, explain:'**so** — тож, отже.' },
          { type:'choice', q:'It\'s the black folder ___ on my desk.', options:['that\'s sitting','who sits'], answer:0, explain:'**It\'s the one that\'s sitting on …**' }
        ]
      }
    ],
    speaking: {
      intro: 'Залиш голосові повідомлення вголос (можна записати на телефон). Спочатку сплануй: початок → причина → деталі → кінець.',
      questions: [
        'Which household tasks do you do? Which do you hate the most? Are there any you like?',
        'You\'re going away for the winter. Leave a message for your neighbour: ask them to water the plants and pick up your post.',
        'You\'re organising a party. Leave a message for a friend: ask them to pick up the cake and some snacks on the way.',
        'You left your laptop at home. Leave a message for your flatmate: explain where it is and ask them to bring it to your office.',
        'You can\'t come to your English lesson. Leave a polite message for your teacher and ask to move the lesson.',
        'Record your own voicemail greeting for your phone.',
        'Do you prefer leaving voice messages or writing texts? Why?'
      ],
      phrases: [
        'Hi, it\'s … here. / This is …',
        'I\'m calling about … / I was ringing to see if …',
        'Do you think you could …?',
        'I wonder if you\'d mind …ing …',
        'You\'ll find it on/in/next to …',
        'You\'ll need to …',
        'Can you call me back? / You can reach me on …',
        'Thanks a lot. Speak soon!'
      ]
    }
  }
  ,
  {
    level: 'A2',
    lesson: '7D',
    title: 'A2 · 7D Skills',
    rules: [
      {
        title: 'Дієслова + to + дієслово (to infinitive)',
        text: 'Після **want, need, decide, plan, learn** ставимо **to** + дієслово.',
        examples: [
          '*Do you **want to come** shopping with me?*',
          '*Can you wait a minute? I **need to call** Sam.*',
          '*When did Joe **decide to become** a pilot?*',
          '*I\'m **planning to see** Marta this weekend.*',
          '*I **learnt to drive** when I was seventeen.*'
        ]
      },
      {
        title: 'would like / would love / would hate + to',
        text: '**\'d like to** = хотів би, **\'d love to** = дуже хотів би, **\'d hate to** = дуже не хотів би.',
        examples: [
          '*What **would you like to** eat?*',
          '*I\'**d love to** see your new apartment.*',
          '*I\'**d hate to** be a doctor.*',
          'Коротка відповідь: *Would you like to come for dinner?* — ***I\'d love to!***'
        ]
      },
      {
        title: 'I\'d like to чи I like …ing?',
        text: '**I\'d like to** — хочу зараз чи в майбутньому. **I like …ing** — подобається взагалі.',
        examples: [
          '*I\'**d like to play** tennis.* = I want to play tennis (now).',
          '*I **like playing** tennis.* = I enjoy it in general.',
          '❌ *Would you like come?* → ✅ *Would you like **to come**?*',
          '❌ *I\'m learning driving.* → ✅ *I\'m learning **to drive**.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: обери правильний варіант',
        intro: 'Після want, need, decide, plan, learn, would like / love / hate — to + дієслово.',
        items: [
          { type:'choice', q:'Would you like ___ for dinner this weekend?', options:['come','to come','coming'], answer:1, explain:'**would like to** + дієслово.' },
          { type:'choice', q:'I\'m learning ___ at the moment.', options:['driving','to drive','drive'], answer:1, explain:'**learn to drive**.' },
          { type:'choice', q:'I\'d love ___ that film tonight.', options:['to see','see','seeing'], answer:0, explain:'**\'d love to** + дієслово.' },
          { type:'choice', q:'What do you plan ___ after you finish university?', options:['doing','do','to do'], answer:2, explain:'**plan to do**.' },
          { type:'choice', q:'When did you decide ___ a teacher?', options:['to become','become','becoming'], answer:0, explain:'**decide to** + дієслово.' },
          { type:'choice', q:'I need ___ my mum tonight.', options:['call','to call','calling'], answer:1, explain:'**need to call**.' },
          { type:'choice', q:'I\'d hate ___ somewhere very cold.', options:['live','to live','living'], answer:1, explain:'**\'d hate to live**.' },
          { type:'choice', q:'Do you ___ to go out for dinner?', options:['want','like','would'], answer:0, explain:'**Do you want to …?**' },
          { type:'choice', q:'___ you like to meet for a coffee this afternoon?', options:['Do','Would','Are'], answer:1, explain:'**Would you like to …?** — пропозиція.' },
          { type:'choice', q:'I\'m planning ___ on holiday twice this year.', options:['go','going','to go'], answer:2, explain:'**planning to go**.' }
        ]
      },
      {
        title: 'Граматика: I\'d like to чи I like …ing?',
        intro: 'Хочу (зараз, у майбутньому) чи подобається взагалі?',
        items: [
          { type:'choice', q:'I\'m hungry. I\'d ___ a sandwich.', options:['like to have','like having'], answer:0, explain:'Хочу зараз → **I\'d like to have**.' },
          { type:'choice', q:'I ___ in the sea. I go every summer.', options:['\'d like to swim','like swimming'], answer:1, explain:'Подобається взагалі → **like swimming**.' },
          { type:'choice', q:'One day I\'d ___ Japan.', options:['love to visit','love visiting'], answer:0, explain:'Мрія на майбутнє → **\'d love to visit**.' },
          { type:'choice', q:'Do you ___ films? — Yes, I watch a lot.', options:['like watching','\'d like to watch'], answer:0, explain:'Питаємо про звичку → **Do you like watching**.' },
          { type:'choice', q:'Would you like to come for dinner? — I\'d love ___!', options:['to','it','—'], answer:0, explain:'Коротка відповідь: **I\'d love to!**' }
        ]
      },
      {
        title: 'Граматика: email Алексі',
        intro: 'Слова: decided, \'d hate, \'d love, \'m learning, like, need, planned, want. Напиши одне в кожен пропуск.',
        items: [
          { type:'gap', q:'Five years ago I got a job at a bank. I ___ to stay in that job all my life, but I wasn\'t happy.', hint:'plan', answer:['planned'], explain:'Минуле → **planned**.' },
          { type:'gap', q:'…so I ___ to change jobs two weeks ago.', hint:'decide', answer:['decided'], explain:'**decided to change**.' },
          { type:'gap', q:'I\'d ___ to work with people.', hint:'like', answer:['like'], explain:'**I\'d like to work**.' },
          { type:'gap', q:'I ___ to work alone.', hint:'\'d hate', answer:['\'d hate','’d hate','would hate'], explain:'**I\'d hate to work alone.**' },
          { type:'gap', q:'I don\'t like being in an office all day, so I ___ to work outside.', hint:'want', answer:['want'], explain:'**want to work**.' },
          { type:'gap', q:'At the moment I ___ to speak Spanish at a language school.', hint:'learn', answer:['\'m learning','’m learning','am learning'], explain:'At the moment → **I\'m learning**.' },
          { type:'gap', q:'I really ___ to practise more.', hint:'need', answer:['need'], explain:'**need to practise**.' },
          { type:'gap', q:'I ___ to know your opinion! Please write and tell me.', hint:'\'d love', answer:['\'d love','’d love','would love'], explain:'**I\'d love to know**.' }
        ]
      },
      {
        title: 'Граматика: скажи інакше',
        intro: 'Напиши пропущені слова так, щоб зміст не змінився.',
        items: [
          { type:'gap', q:'I want to finish work at three today. → I\'m ___ finish work at three today.', hint:'plan', answer:['planning to'], explain:'**I\'m planning to finish**.' },
          { type:'gap', q:'We should take an umbrella. → We ___ take an umbrella.', hint:'need', answer:['need to'], explain:'**We need to take**.' },
          { type:'gap', q:'Let\'s watch a film. → Would you ___ watch a film?', hint:'like', answer:['like to'], explain:'**Would you like to watch …?**' },
          { type:'gap', q:'Last year I had swimming lessons. → Last year I ___ swim.', hint:'learn', answer:['learnt to','learned to'], explain:'**learnt / learned to swim**.' },
          { type:'gap', q:'I wouldn\'t like to be a politician. → I\'d ___ be a politician.', hint:'hate', answer:['hate to'], explain:'**I\'d hate to be**.' },
          { type:'gap', q:'We really want to visit you. → We\'d ___ visit you.', hint:'love', answer:['love to'], explain:'**We\'d love to visit you.**' },
          { type:'gap', q:'When did you think, "Let\'s get married"? → When did you ___ get married?', hint:'decide', answer:['decide to'], explain:'**decide to get married**.' }
        ]
      },
      {
        title: 'Лексика: вміння',
        intro: 'Обери слово, яке підходить.',
        items: [
          { type:'choice', q:'I\'d love to learn to ___ the guitar.', options:['play','make','do'], answer:0, explain:'**play the guitar**.' },
          { type:'choice', q:'Two people love making videos and they can ___ good videos.', options:['do','make','take'], answer:1, explain:'**make good videos**.' },
          { type:'choice', q:'Can you ___ another language?', options:['talk','say','speak'], answer:2, explain:'**speak a language**.' },
          { type:'choice', q:'One person wants to learn to ___ chess.', options:['play','do','make'], answer:0, explain:'**play chess**.' },
          { type:'choice', q:'I plan to do a ___ in music production.', options:['hobby','course','skill'], answer:1, explain:'**do a course** — пройти курс.' },
          { type:'choice', q:'I\'m trying to learn the piano as a ___.', options:['hobby','future','question'], answer:0, explain:'**as a hobby** — як хобі.' },
          { type:'choice', q:'I would like to learn more ___ photography.', options:['for','about','of'], answer:1, explain:'**learn about** something.' },
          { type:'choice', q:'Three people want to learn to draw and ___.', options:['paint','sing','drive'], answer:0, explain:'**draw and paint** — малювати.' }
        ]
      },
      {
        title: 'Читання: підсумок опитування',
        intro: 'Прочитай: «I asked six people, \'What skills do you have and what skills would you like to learn?\' Two people can sing. One person can speak three languages. Two people love making videos. One person would like to learn to cook Thai food, one person wants to learn to play chess and one person would love to learn to dance the tango! The other three people want to learn to draw and paint.»',
        items: [
          { type:'choice', q:'How many people answered the question?', options:['three','six','nine'], answer:1, explain:'**I asked six people.**' },
          { type:'choice', q:'How many people can sing?', options:['one','two','three'], answer:1, explain:'**Two people can sing.**' },
          { type:'choice', q:'What would one person love to learn?', options:['to dance the tango','to play the guitar','to speak Chinese'], answer:0, explain:'**…would love to learn to dance the tango!**' },
          { type:'choice', q:'How many people want to learn to draw and paint?', options:['two','three','six'], answer:1, explain:'**The other three people…**' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос (можна записати на телефон). Використовуй want to, need to, plan to, \'d like to, \'d love to.',
      questions: [
        'What do you do? Do you work or study?',
        'In your work or studies, what do you need to do well?',
        'In the future, where do you plan to use English?',
        'What can you do well? What can you do, but not very well?',
        'What skills would you like to learn? Why?',
        'What would you hate to do as a job?',
        'Ask a friend or family member: "What skills do you have and what would you like to learn?" Then say a short summary of their answers.'
      ],
      phrases: [
        'I need to … because …',
        'I plan to use English for …',
        'I\'d love / like to learn to …',
        'I can …, but I want to do it better.',
        'It\'s important for me to …',
        'I can …, but not very well.',
        'I\'d hate to be a …',
        'I\'m planning to do a course in …'
      ]
    }
  }
  ,
  {
    level: 'B1+',
    lesson: '1D',
    title: 'B1+ · 1D Your gadgets',
    rules: [
      {
        title: 'except for / apart from — крім, за винятком',
        text: 'Кажемо, що щось **не входить** у загальне твердження. Після них — **іменник** (або -ing).',
        examples: [
          '*I like all fruit **except for** bananas.* (банани — єдиний виняток)',
          '*We\'re open every day **apart from** Monday.*',
          '***Apart from** calling my mum, I don\'t use my phone.*',
          'Після іменника **for** можна опустити: *everything **except (for)** fish*.',
          'Але на початку речення — тільки **Except for** або **Apart from**: ❌ *Apart for James* ❌ *Except from*.'
        ]
      },
      {
        title: 'except + речення',
        text: 'Якщо далі йде ціле речення (з підметом і дієсловом), вживаємо **except** без **for**.',
        examples: [
          '*The twins look the same **except** Ola has longer hair.*',
          '*A picnic sounds great, **except** it\'s going to rain.*',
          '❌ *except for it\'s going to rain*'
        ]
      },
      {
        title: 'even — навіть',
        text: 'Підкреслює, що щось **дивне чи несподіване**. Стоїть перед основним дієсловом (після be / допоміжного).',
        examples: [
          '*I love my phone. I **even** use it in bed.*',
          '*Tom hates cooking, but **even** he liked the class.*',
          '*She\'s **even** been to Antarctica!*'
        ]
      },
      {
        title: 'not even — навіть не',
        text: 'Підкреслює **несподіване заперечення**.',
        examples: [
          '***Not even** Ahmed liked the film — and he loves action films!*',
          '*I was so tired I **didn\'t even** finish my dinner.*',
          '❌ *The food was awful, I even finished it.* → ✅ *I **didn\'t even** finish it.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: обери правильний варіант',
        intro: 'except for, apart from, even чи not even?',
        items: [
          { type:'choice', q:'I like all kinds of music ___ jazz.', options:['except for','even','not even'], answer:0, explain:'Виняток → **except for**.' },
          { type:'choice', q:'Apart ___ my laptop, I don\'t have many gadgets.', options:['for','from','of'], answer:1, explain:'**apart from**.' },
          { type:'choice', q:'Everyone came to the party, ___ my grandma!', options:['even','except','apart'], answer:0, explain:'Несподівано → **even**.' },
          { type:'choice', q:'___ my best friend knows my password.', options:['Not even','Even','Except'], answer:0, explain:'Несподіване заперечення → **Not even**.' },
          { type:'choice', q:'The two phones are the same, ___ one is a bit heavier.', options:['except for','except','apart from'], answer:1, explain:'Далі ціле речення → **except** (без for).' },
          { type:'choice', q:'I haven\'t told anyone except ___ my sister.', options:['from','for','that'], answer:1, explain:'**except for**.' },
          { type:'choice', q:'My dad hates technology. He doesn\'t ___ have a mobile phone!', options:['even','except','apart'], answer:0, explain:'**doesn\'t even** — навіть не має.' },
          { type:'choice', q:'I check my phone all the time. I ___ check it at the cinema.', options:['even','not even','except'], answer:0, explain:'Дивна звичка → **even**.' },
          { type:'choice', q:'The hotel was completely empty, ___ two tourists.', options:['apart','apart from','even'], answer:1, explain:'**apart from** + іменник.' },
          { type:'choice', q:'We go to the gym every day ___ Sunday.', options:['except','even','not even'], answer:0, explain:'**except (for) Sunday**.' }
        ]
      },
      {
        title: 'Граматика: виправ помилку',
        intro: 'Обери правильний варіант замість помилки.',
        items: [
          { type:'choice', q:'The film was so boring, I even watched the end. ❌', options:['I didn\'t even watch the end.','I even didn\'t watch the end.','I watched even the end.'], answer:0, explain:'Несподіване заперечення → **didn\'t even**.' },
          { type:'choice', q:'I don\'t use any apps, apart Instagram. ❌', options:['apart for Instagram','apart from Instagram','except from Instagram'], answer:1, explain:'**apart from**.' },
          { type:'choice', q:'Apart for Max, everyone passed the test. ❌', options:['Except from Max','Except for Max','Apart Max'], answer:1, explain:'**Except for** / **Apart from**.' },
          { type:'choice', q:'The trip was great, except for the hotel was dirty. ❌', options:['except the hotel was dirty','apart the hotel was dirty','even the hotel was dirty'], answer:0, explain:'Ціле речення → **except** без for.' },
          { type:'choice', q:'Even Anna didn\'t understand — and she\'s a teacher! (Скажи по-іншому)', options:['Not even Anna understood.','Even not Anna understood.','Except Anna understood.'], answer:0, explain:'**Not even Anna** + стверджувальне дієслово.' }
        ]
      },
      {
        title: 'Граматика: одне слово в пропуск',
        intro: 'Форум: «Apart from your phone, what gadget couldn\'t you live without?»',
        items: [
          { type:'gap', q:'Apart ___ your phone, what gadget couldn\'t you live without?', hint:'1 слово', answer:['from'], explain:'**apart from**.' },
          { type:'gap', q:'Olya: I take my headphones everywhere — to work, to the shop and ___ to the shower!', hint:'1 слово', answer:['even'], explain:'Несподівано → **even**.' },
          { type:'gap', q:'Ivan: I could live without all my gadgets except ___ my smartwatch.', hint:'1 слово', answer:['for'], explain:'**except for**.' },
          { type:'gap', q:'Dana: I don\'t need any gadgets, ___ even a phone.', hint:'1 слово', answer:['not'], explain:'**not even** a phone.' },
          { type:'gap', q:'Petro: I hardly use my laptop. I don\'t ___ turn it on at the weekend.', hint:'1 слово', answer:['even'], explain:'**don\'t even**.' },
          { type:'gap', q:'Mila: I use my phone for everything ___ calling people — I prefer texting!', hint:'1 слово', answer:['except'], explain:'**except** (+ -ing) — можна і **apart from**.' }
        ]
      },
      {
        title: 'Лексика: гаджети й технології',
        intro: 'Обери правильне слово.',
        items: [
          { type:'choice', q:'Someone who loves new technology is a ___.', options:['technophile','technophobe'], answer:0, explain:'**technophile** — любитель технологій.' },
          { type:'choice', q:'My aunt is a ___. She thinks smartphones are scary.', options:['technophile','technophobe'], answer:1, explain:'**technophobe**.' },
          { type:'choice', q:'Paying €500 for a phone case? What a ___ of money!', options:['waste','loss','spend'], answer:0, explain:'**a waste of money**.' },
          { type:'choice', q:'I put on my ___ and suddenly I was walking on the Moon!', options:['VR headset','smart speaker','coffee maker'], answer:0, explain:'**VR headset**.' },
          { type:'choice', q:'Too much ___ time is bad for your eyes.', options:['screen','phone','gadget'], answer:0, explain:'**screen time**.' },
          { type:'choice', q:'Video calls are nice, but I prefer meeting ___.', options:['face-to-face','eye-to-eye','hand-to-hand'], answer:0, explain:'**face-to-face** — наживо.' },
          { type:'choice', q:'Many people are ___ to their phones — they can\'t put them down.', options:['addicted','relied','distracted'], answer:0, explain:'**addicted to**.' },
          { type:'choice', q:'I can\'t study with my phone near me — I get ___ easily.', options:['distracted','anxious','invented'], answer:0, explain:'**get distracted**.' },
          { type:'choice', q:'Imagine a car that can fly at the ___ of a button!', options:['push','touch','press'], answer:0, explain:'**at the push of a button**.' }
        ]
      },
      {
        title: 'Лексика: впиши слово',
        intro: 'Слова: detox, rely, up-to-date, live, invented, opinion.',
        items: [
          { type:'gap', q:'I switched off all my screens for a week — a real digital ___.', hint:'1 слово', answer:['detox'], explain:'**digital detox**.' },
          { type:'gap', q:'We ___ on our phones for maps, banking and even shopping lists.', hint:'1 слово', answer:['rely'], explain:'**rely on**.' },
          { type:'gap', q:'I don\'t need the newest gadgets, but I like my phone to be ___.', hint:'сучасний', answer:['up-to-date','up to date'], explain:'**up-to-date**.' },
          { type:'gap', q:'I could easily ___ without a smartwatch.', hint:'1 слово', answer:['live'], explain:'**live without**.' },
          { type:'gap', q:'What gadget would you like to have that hasn\'t been ___ yet?', hint:'винайдений', answer:['invented'], explain:'**invented**.' },
          { type:'gap', q:'In my honest ___, people spend too much time on screens.', hint:'1 слово', answer:['opinion'], explain:'**In my honest opinion**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос, 1–2 хвилини на питання. Вживай except for, apart from, even і ключові фрази.',
      questions: [
        'Are you a technophile or a technophobe? Why?',
        'List all the gadgets you use on an average day, in the order you use them.',
        'How old were you when you got your first phone? What do you remember about it?',
        'Apart from your phone, what gadgets do you love, and which could you live without?',
        'Is there a gadget you think is a waste of money? Why?',
        'What gadget would you like to have that hasn\'t been invented yet? What problem would it solve?',
        'Do you think people spend too much time looking at screens? What about you?',
        'Could you do a digital detox for a weekend? What would be the hardest part?'
      ],
      phrases: [
        'Apart from my phone/laptop, I\'d say that …',
        'I could easily live without …',
        'One thing I\'d love to have / I could do without is …',
        'In my honest opinion, …',
        'I would say I definitely …',
        'I even use it …',
        'Absolutely! Me too.',
        'Really? Are you sure …? / Do you honestly think that …?'
      ]
    }
  },
  {
    level: 'B2',
    lesson: '3D',
    title: 'B2 · 3D Music lover?',
    rules: [
      {
        title: 'do / does / did для підсилення',
        text: 'У **стверджувальному** реченні ставимо **do / does / did** перед основним дієсловом (в інфінітиві без to), щоб підкреслити, що це **справді так**, особливо коли це суперечить чужій думці або протиставляється чомусь. Наголос у мовленні падає саме на do / does / did.',
        examples: [
          '*I **do** want to go to the concert.* (а ти, мабуть, думав, що не хочу)',
          '*I **did** enjoy their last album.* (я не думав, що сподобається)',
          '*He **does** enjoy playing the drums.* (а гітару ненавидить)',
          'Після do / does / did — **інфінітив без -s і без -ed**: ❌ *She does likes* ❌ *I did called* → ✅ *She **does like*** / *I **did call***.'
        ]
      },
      {
        title: 'Протиставлення: don\'t …, but I do …',
        text: 'Найчастіше так протиставляємо дві речі: одне **ні**, а інше **так**.',
        examples: [
          '*I can\'t stand opera, but I **do** like classical music.*',
          '*A: He doesn\'t like jazz, does he? — B: No, he **does** like jazz, but he doesn\'t like R&B.*',
          '*A: You said you would call them. — B: I **did** call them, but they didn\'t answer.*'
        ]
      },
      {
        title: 'Сильні почуття',
        text: 'Так само підкреслюємо, що щось нам **дуже** подобається чи вражає.',
        examples: [
          '*I **do** love eating out in expensive restaurants.*',
          '*He **does** look amazing in that new suit.*',
          '*Oh, I **did** love this song when I was younger!*'
        ]
      },
      {
        title: 'Підтвердити здогадку: + question tag',
        text: 'Коли ми майже впевнені й хочемо, щоб співрозмовник погодився, додаємо розділове питання з протилежною формою.',
        examples: [
          '*You **do** like spicy food, **don\'t you**?*',
          '*You **did** remember the passports, **didn\'t you**?*',
          '*He doesn\'t still work there, **does he**?*'
        ]
      },
      {
        title: 'Наказовий спосіб',
        text: '**Do** перед наказом робить запрошення чи прохання теплішим і наполегливішим.',
        examples: [
          '***Do** come over after the concert if you have time!*',
          '***Do** sit down.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: обери правильний варіант',
        intro: 'Подумай: підсилюємо ствердження чи заперечуємо?',
        items: [
          { type:'choice', q:'I ___ like rock, but I\'m not a big fan of heavy metal.', options:['do','don\'t','did'], answer:0, explain:'Протиставлення: рок подобається, а метал ні → **do like**.' },
          { type:'choice', q:'A: You forgot to buy the tickets, didn\'t you? B: No, I ___ buy them! They\'re in my bag.', options:['didn\'t','did','do'], answer:1, explain:'Заперечуємо чужу думку про минуле → **did buy**.' },
          { type:'choice', q:'She ___ play the piano, but she doesn\'t play it very often.', options:['do','does','did'], answer:1, explain:'She → **does play**.' },
          { type:'choice', q:'___ come to our gig on Saturday if you\'re free!', options:['Do','Does','Did'], answer:0, explain:'Тепле запрошення в наказовому способі → **Do come**.' },
          { type:'choice', q:'I ___ use to sing in a choir, but I stopped when I went to university.', options:['do','did','didn\'t'], answer:1, explain:'Минуле + used to → **did use to**.' },
          { type:'choice', q:'You ___ know the lyrics to this song, don\'t you?', options:['do','don\'t','did'], answer:0, explain:'Підтверджуємо здогадку: **do** know …, **don\'t you**?' },
          { type:'choice', q:'He ___ look happy on stage tonight!', options:['do','does','is'], answer:1, explain:'Сильне враження → **does look**.' },
          { type:'choice', q:'I wasn\'t sure about the film at first, but I ___ enjoy it in the end.', options:['do','did','was'], answer:1, explain:'Протиставлення очікуванню в минулому → **did enjoy**.' }
        ]
      },
      {
        title: 'Граматика: do, don\'t, does, doesn\'t чи did?',
        intro: 'Впиши одне слово.',
        items: [
          { type:'gap', q:'I ___ want to go to the festival, but the tickets are too expensive.', hint:'1 слово', answer:['do'], explain:'Хочу, але не можу → **do want**.' },
          { type:'gap', q:'My sister ___ like pop music, but she does like rap.', hint:'1 слово', answer:['doesn\'t','doesnt','does not'], explain:'Протиставлення: **doesn\'t** like … but **does** like.' },
          { type:'gap', q:'I ___ call the venue, but nobody answered.', hint:'1 слово', answer:['did'], explain:'**did call** — я справді дзвонив.' },
          { type:'gap', q:'Max ___ play the guitar really well — you should hear him!', hint:'1 слово', answer:['does'], explain:'Max → **does play**.' },
          { type:'gap', q:'I ___ listen to jazz much now, but I did listen to it a lot at university.', hint:'1 слово', answer:['don\'t','dont','do not'], explain:'Зараз ні → **don\'t**, а тоді так → **did**.' },
          { type:'gap', q:'You ___ remember to bring the headphones, didn\'t you?', hint:'1 слово', answer:['did'], explain:'**did** remember …, **didn\'t you**?' },
          { type:'gap', q:'Liv ___ have much free time, but she does still play the odd gig.', hint:'1 слово', answer:['doesn\'t','doesnt','does not'], explain:'**doesn\'t have** … but **does play**.' },
          { type:'gap', q:'Are you still OK to drive us to the concert? You ___ offer the other day.', hint:'1 слово', answer:['did'], explain:'Нагадуємо, що це справді було → **did offer**.' }
        ]
      },
      {
        title: 'Граматика: зроби речення емфатичним',
        intro: 'Перепиши виділену частину з do / does / did. Напиши тільки два слова: допоміжне + дієслово.',
        items: [
          { type:'gap', q:'I don\'t like opera, but I **like** musicals. → but I ___ musicals.', hint:'2 слова', answer:['do like'], explain:'**do like**.' },
          { type:'gap', q:'She **enjoyed** the concert, even though it rained. → She ___ the concert …', hint:'2 слова', answer:['did enjoy'], explain:'Минуле: **did** + інфінітив → **did enjoy**.' },
          { type:'gap', q:'He **sings** well, but he\'s very shy. → He ___ well …', hint:'2 слова', answer:['does sing'], explain:'He → **does sing** (без -s у дієслові).' },
          { type:'gap', q:'I **told** you about the gig — you just forgot! → I ___ you …', hint:'2 слова', answer:['did tell'], explain:'**did tell**, а не did told.' },
          { type:'gap', q:'They **practise** a lot before every show. → They ___ a lot …', hint:'2 слова', answer:['do practise','do practice'], explain:'**do practise**.' },
          { type:'gap', q:'This song **brings** back memories! → This song ___ back memories!', hint:'2 слова', answer:['does bring'], explain:'**does bring**.' }
        ]
      },
      {
        title: 'Граматика: знайди правильне речення',
        intro: 'Тільки один варіант без помилки.',
        items: [
          { type:'choice', q:'Which is correct?', options:['She does likes jazz.','She does like jazz.','She do like jazz.'], answer:1, explain:'**does + like** (без -s).' },
          { type:'choice', q:'Which is correct?', options:['I did called you yesterday!','I did call you yesterday!','I did calling you yesterday!'], answer:1, explain:'**did + call** (без -ed).' },
          { type:'choice', q:'Which is correct?', options:['You do like folk music, don\'t you?','You do like folk music, do you?','You like do folk music, don\'t you?'], answer:0, explain:'Ствердження + заперечний tag: **do like …, don\'t you?**' },
          { type:'choice', q:'Which is correct?', options:['I don\'t play an instrument, but I do think music is important.','I don\'t play an instrument, but I think do music is important.','I don\'t play an instrument, but I does think music is important.'], answer:0, explain:'**I do think** — do стоїть перед дієсловом.' },
          { type:'choice', q:'Which is correct?', options:['He did went to the gig.','He does went to the gig.','He did go to the gig.'], answer:2, explain:'**did go**, а не did went.' }
        ]
      },
      {
        title: 'Лексика: музика й концерти',
        intro: 'Обери правильне слово.',
        items: [
          { type:'choice', q:'We saw a great ___ in a tiny bar last night — only fifty people were there.', options:['gig','venue','beat'], answer:0, explain:'**gig** — концерт (неформально).' },
          { type:'choice', q:'The ___ was an old factory with amazing sound.', options:['act','venue','tune'], answer:1, explain:'**venue** — місце проведення.' },
          { type:'choice', q:'I don\'t understand the ___, but I love the melody.', options:['lyrics','scores','acts'], answer:0, explain:'**lyrics** — слова пісні.' },
          { type:'choice', q:'Jazz musicians often ___ — they make up the music as they play.', options:['sing along','improvise','compose'], answer:1, explain:'**improvise** — імпровізувати.' },
          { type:'choice', q:'Hans Zimmer is famous for his film ___.', options:['scores','lyrics','gigs'], answer:0, explain:'**film scores** — музика до фільмів.' },
          { type:'choice', q:'I always ___ in the car — my family hates it!', options:['sing along','play along','listen along'], answer:0, explain:'**sing along** — підспівувати.' },
          { type:'choice', q:'For me, music is the ___ to my life — it\'s always there.', options:['soundtrack','background','beat'], answer:0, explain:'**the soundtrack to my life**.' },
          { type:'choice', q:'Who was the last ___ you saw live?', options:['act','gig','venue'], answer:0, explain:'**act** — виконавець чи гурт на сцені.' }
        ]
      },
      {
        title: 'Лексика: як сказати, що подобається',
        intro: 'Обери фразу, що підходить за змістом.',
        items: [
          { type:'choice', q:'I listen to it every single day. I ___ it!', options:['couldn\'t live without','\'m not very keen on','can\'t stand'], answer:0, explain:'Дуже потрібне → **couldn\'t live without**.' },
          { type:'choice', q:'Rap? Ugh, I ___ it. It gives me a headache.', options:['\'m really into','can\'t stand','\'m a big fan of'], answer:1, explain:'Дуже не подобається → **can\'t stand**.' },
          { type:'choice', q:'It\'s OK, but I\'m not very ___ on it.', options:['keen','fan','into'], answer:0, explain:'**not very keen on** — не дуже люблю.' },
          { type:'choice', q:'I\'m really ___ folk music at the moment.', options:['into','on','about'], answer:0, explain:'**be really into** — захоплюватися.' },
          { type:'choice', q:'I\'m a big ___ of Jamala — I\'ve seen her live three times.', options:['fan','lover','keen'], answer:0, explain:'**a big fan of**.' },
          { type:'choice', q:'One thing is for ___, music brings us enjoyment.', options:['certain','sure','true'], answer:0, explain:'**One thing is for certain**.' }
        ]
      },
      {
        title: 'Лексика: впиши слово',
        intro: 'Слова: tastes, absolutely, background, beat, essential, mood.',
        items: [
          { type:'gap', q:'My music ___ have changed a lot since I was a teenager.', hint:'1 слово', answer:['tastes'], explain:'**music tastes**.' },
          { type:'gap', q:'I ___ love this band — I know all their songs!', hint:'1 слово', answer:['absolutely'], explain:'**I absolutely love**.' },
          { type:'gap', q:'I need some ___ music when I study — silence is too boring.', hint:'1 слово', answer:['background'], explain:'**background music**.' },
          { type:'gap', q:'This song has a great ___ — you can\'t stop dancing.', hint:'1 слово', answer:['beat'], explain:'**beat** — ритм.' },
          { type:'gap', q:'I\'d say music is ___ for society, not a luxury.', hint:'1 слово', answer:['essential'], explain:'**essential** — необхідний.' },
          { type:'gap', q:'When I\'m feeling down, music can improve my ___.', hint:'1 слово', answer:['mood'], explain:'**improve my mood**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос, 1–2 хвилини на питання. Вживай do / did для підсилення (*I don\'t …, but I do …*) і ключові фрази.',
      questions: [
        'Have your music tastes changed since you were younger? How?',
        'Can you play an instrument? If not, which instrument would you most like to learn?',
        'Have you ever sung karaoke? What did you think of the experience?',
        'Do you listen to music to motivate yourself or to help you concentrate? What type of music?',
        'Which genres do you love, and which can\'t you stand? Why?',
        'Do you ever go to gigs or concerts? Who was the last act you saw live?',
        'Who is the most famous musician from your country? What do you think of them?',
        'What does it mean when someone says music is "the soundtrack to my life"? Is that true for you?',
        'How important do you think music is to society in general? Is it essential or a luxury?',
        'What is the first song you ever remember?'
      ],
      phrases: [
        'I absolutely love …',
        'I\'m really into …',
        'I\'m a big fan of …',
        'I couldn\'t live without …',
        'I\'m not very keen on …',
        'I can\'t stand …',
        'I don\'t like …, but I do like …',
        'I did use to …, but now I …',
        'One thing I know is that …',
        'One thing is for certain, …',
        'I\'d say it\'s …',
        'It\'s definitely not …',
        'You do like …, don\'t you?'
      ]
    }
  }
  ,
  {
    level: 'A2',
    lesson: '5D',
    title: 'A2 · 5D How was your weekend?',
    rules: [
      {
        title: 'Де стоїть прикметник',
        text: 'Прикметник стоїть **перед іменником** або **після be, look, feel**.',
        examples: [
          '*Berlin is a **large city**.* ❌ *a city large*',
          '*The film **was great**.* · *Those jeans **look nice**.* · *I **feel hungry**.*',
          'Між прикметниками **and не ставимо**: *a fantastic new car* ❌ *a fantastic and new car*',
          'Прикметник **не має множини**: *black shoes* ❌ *blacks shoes*'
        ]
      },
      {
        title: 'Модифікатори: сильніше чи слабше',
        text: '**so, really, very** — підсилюють. **quite** (досить), **a bit** (трохи) — послаблюють.',
        examples: [
          '*This city is **so / really / very** busy.*',
          '*Sam is **quite** angry.* · *Sam is **a bit** tired.*',
          '**a bit** — лише з негативними прикметниками: *It\'s **a bit** boring.* ❌ *a bit good*',
          '❌ *so much tired* → ✅ ***so** tired*'
        ]
      },
      {
        title: 'too — занадто (це проблема)',
        text: '**too** + прикметник = більше, ніж треба. Не плутай з very.',
        examples: [
          '*This city is **too** noisy. I can\'t sleep.*',
          '*This bed is **too** hard for me.*',
          '❌ *This food is too delicious.* → ✅ *This food is **really** delicious.*'
        ]
      },
      {
        title: 'Як говорити про вихідні',
        text: 'Питання і відповіді з уроку.',
        examples: [
          '*How was your weekend?* — *It was a really great weekend. / It was a bit boring.*',
          '*What did you do?* — *Nothing special. / I went for a walk. / I stayed at home.*',
          '*Who did you go with?* — *With some friends / my family.*',
          '*When did you get home?* — *Really late, after midnight, I think.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: виправ помилку',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'That\'s a watch very beautiful. → That\'s ___.', options:['a very beautiful watch','beautiful very watch','very watch beautiful'], answer:0, explain:'Прикметник перед іменником: **a very beautiful watch**.' },
          { type:'choice', q:'I\'m so much tired after that long walk. → I\'m ___ after that long walk.', options:['so really tired','much so tired','so tired'], answer:2, explain:'**so tired** — без much.' },
          { type:'choice', q:'This film is a bit interesting. → This film is ___ interesting.', options:['bit','quite','too'], answer:1, explain:'a bit — лише з негативним; тут **quite**.' },
          { type:'choice', q:'Ben\'s got two new and black phones. → Ben\'s got two ___ phones.', options:['new black','a new and a black','news and blacks'], answer:0, explain:'Без and і без множини: **new black**.' },
          { type:'choice', q:'It\'s a street very long. → It\'s ___.', options:['a very long street','a long very street','a street long very'], answer:0, explain:'**a very long street**.' },
          { type:'choice', q:'Could we have two coffees small, please? → two ___, please.', options:['small coffees','smalls coffees','coffees smalls'], answer:0, explain:'**two small coffees**.' },
          { type:'choice', q:'These questions are too difficults. → These questions are too ___.', options:['difficult','difficults','much difficult'], answer:0, explain:'Прикметник без -s: **difficult**.' }
        ]
      },
      {
        title: 'Граматика: обери модифікатор',
        intro: 'very, really, so, quite, a bit чи too? Іноді підходить лише один.',
        items: [
          { type:'choice', q:'I feel ___ relaxed today!', options:['really','too'], answer:0, explain:'Позитивне → **really**.' },
          { type:'choice', q:'You look ___ well.', options:['very','too'], answer:0, explain:'**very well**; too — це проблема.' },
          { type:'choice', q:'That party wasn\'t ___ good. The food was bad.', options:['very','quite'], answer:0, explain:'**wasn\'t very good** — не дуже добра.' },
          { type:'choice', q:'I thought the food was ___ good.', options:['a bit','really'], answer:1, explain:'a bit не вживаємо з позитивним → **really good**.' },
          { type:'choice', q:'The music was ___ loud. I couldn\'t talk to anyone.', options:['too','very much'], answer:0, explain:'Проблема → **too loud**.' },
          { type:'choice', q:'Look at this phone. It\'s ___ nice.', options:['quite','a bit'], answer:0, explain:'Позитивне → **quite nice**.' },
          { type:'choice', q:'It\'s ___ expensive. I can\'t buy it.', options:['too','quite'], answer:0, explain:'Не можу купити — проблема → **too**.' },
          { type:'choice', q:'Dan\'s ___ bored with his job.', options:['a bit','too much'], answer:0, explain:'Негативне → **a bit bored**.' },
          { type:'choice', q:'The menu is ___ boring!', options:['so','so much'], answer:0, explain:'**so boring** — без much.' },
          { type:'choice', q:'The service is ___ slow, but the food is good.', options:['a bit','bit'], answer:0, explain:'Завжди **a bit**.' }
        ]
      },
      {
        title: 'Граматика: порядок слів',
        intro: 'Напиши речення з цих слів у правильному порядку (крапку можна не ставити).',
        items: [
          { type:'gap', q:'restaurant / noisy / this / too / is', hint:'речення', answer:['This restaurant is too noisy'], explain:'**This restaurant is too noisy.**' },
          { type:'gap', q:'was / boring / that / bit / book / a', hint:'речення', answer:['That book was a bit boring'], explain:'**That book was a bit boring.**' },
          { type:'gap', q:'nice / looks / shirt / your', hint:'речення', answer:['Your shirt looks nice'], explain:'**Your shirt looks nice.**' },
          { type:'gap', q:'a / Paris / beautiful / city / is', hint:'речення', answer:['Paris is a beautiful city'], explain:'**Paris is a beautiful city.**' },
          { type:'gap', q:'really / the / was / good / party', hint:'речення', answer:['The party was really good'], explain:'**The party was really good.**' },
          { type:'gap', q:'bed / hard / me / for / this / is / too', hint:'речення', answer:['This bed is too hard for me'], explain:'**This bed is too hard for me.**' },
          { type:'gap', q:'evening / you / great / thank / a / for', hint:'речення', answer:['Thank you for a great evening'], explain:'**Thank you for a great evening.**' }
        ]
      },
      {
        title: 'Лист Іена: доповни',
        intro: 'Слова: crowded, loud, too, amazing, excellent, best, really, enjoyed.',
        items: [
          { type:'gap', q:'The place was a bit ___ and very loud.', hint:'багато людей', answer:['crowded'], explain:'**a bit crowded**.' },
          { type:'gap', q:'…a bit crowded and very ___.', hint:'гучний', answer:['loud'], explain:'**very loud**.' },
          { type:'gap', q:'For me it was ___ much — too much noise, too many people.', hint:'занадто', answer:['too'], explain:'**too much**.' },
          { type:'gap', q:'The band was really ___ and I\'m glad that I went.', hint:'неймовірний', answer:['amazing'], explain:'**really amazing**.' },
          { type:'gap', q:'You missed an ___ concert, but we missed you too!', hint:'відмінний, на голосну', answer:['excellent'], explain:'**an excellent concert**.' },
          { type:'gap', q:'Their hamburgers are the ___!', hint:'найкращі', answer:['best'], explain:'**the best**.' },
          { type:'gap', q:'We played some online games. I ___ enjoyed that.', hint:'дуже', answer:['really'], explain:'**I really enjoyed that.**' }
        ]
      },
      {
        title: 'Лексика: вихідні',
        intro: 'Обери правильне слово.',
        items: [
          { type:'choice', q:'On Saturday I went for a ___ in the park.', options:['walk','museum','fun'], answer:0, explain:'**go for a walk**.' },
          { type:'choice', q:'I spent ___ with my family and my two children.', options:['money','time','fun'], answer:1, explain:'**spend time with**.' },
          { type:'choice', q:'I took my dog for a ___.', options:['walk','party','home'], answer:0, explain:'**take the dog for a walk**.' },
          { type:'choice', q:'On Sunday I had ___ with my friends.', options:['fun','funny','time'], answer:0, explain:'**have fun**.' },
          { type:'choice', q:'How was your weekend? — ___. I stayed at home.', options:['Nothing special','Too special','Very nothing'], answer:0, explain:'**Nothing special.**' },
          { type:'choice', q:'When did you get home? — Really late, ___ midnight.', options:['after','at','on'], answer:0, explain:'**after midnight**.' },
          { type:'choice', q:'Who did you go ___?', options:['with','to','for'], answer:0, explain:'**Who did you go with?**' },
          { type:'choice', q:'I ___ to a party on Saturday.', options:['went','go','did'], answer:0, explain:'Минулий час: **went**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Розкажи вголос про свої минулі вихідні (можна записати на телефон). Використовуй модифікатори: really, quite, a bit, too.',
      questions: [
        'How was your weekend?',
        'What did you do on Saturday? And on Sunday?',
        'Who did you go with?',
        'When did you get home?',
        'What was the best part of your weekend? Was anything a bit boring or too crowded?',
        'Describe a perfect weekend for you.',
        'Think of a restaurant or café in your town. Is it good? Why? Use at least three modifiers.'
      ],
      phrases: [
        'It was a really great / fun / interesting weekend.',
        'It was a bit boring / cold / hot.',
        'Nothing special / much.',
        'I stayed at home / spent time with my family / met a friend for coffee.',
        'I went to the gym / for a walk / to a party / shopping.',
        'With some friends / my family / my colleagues.',
        'Really early / late, before nine / after midnight, I think.',
        'The place was too crowded / too loud for me.'
      ]
    }
  }
  ,
  {
    level: 'A2',
    lesson: '4B',
    title: 'A2 · 4B What\'s in a number?',
    rules: [
      {
        title: 'How much чи How many?',
        text: '**How much** + незлічуване (water, money, time, coffee). **How many** + злічуване у множині (cars, hours, people).',
        examples: [
          '*How **much** water is there in the human body?*',
          '*How **many** countries are there in Europe?*',
          '**How much** без іменника — ціна або вага: *How much is that phone? — It\'s sixty euros.*',
          'Короткі відповіді: *Not much. / Not many. / A lot!*'
        ]
      },
      {
        title: 'How + прикметник',
        text: 'Питаємо про вік, розмір, відстань, час: **How old / tall / big / high / far / long …?**',
        examples: [
          '*How **old** are your children?*',
          '*How **tall** is the Eiffel Tower?*',
          '*How **far** is your home from the station?* — *Not far.*',
          '*How **long** do elephants live?* ❌ *How long time*'
        ]
      },
      {
        title: 'Перепитати (check understanding)',
        text: 'Не почув число? Коротке питання: **Sorry, how …?**',
        examples: [
          '*The class is fifteen euros an hour.* — *Sorry, **how much**?*',
          '*About seven.* — *Sorry, **how many**?*',
          '*The lake is 300 metres deep.* — *Sorry, **how deep**?*'
        ]
      },
      {
        title: 'Кількість і числа',
        text: '**just under** (98) · **nearly / almost** (98) · **about** (98–102) · **exactly** (100) · **just over** (102) · **over** (140) · **under** (70).',
        examples: [
          '**272** = two hundred **and** seventy-two',
          '**4,490** = four thousand four hundred **and** ninety (кома — для тисяч)',
          '**2.46** = two **point** four six (крапка — для десяткових)',
          '**three million**, **a billion** — без -s: ❌ *three millions*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: How much чи How many?',
        intro: 'Злічуване чи незлічуване?',
        items: [
          { type:'choice', q:'How ___ water do we use to make a pair of jeans?', options:['much','many'], answer:0, explain:'water — незлічуване → **much**.' },
          { type:'choice', q:'How ___ slices of pizza do they eat a day?', options:['much','many'], answer:1, explain:'slices — злічуване → **many**.' },
          { type:'choice', q:'How ___ coffee do you drink every day?', options:['much','many'], answer:0, explain:'coffee → **much**.' },
          { type:'choice', q:'How ___ text messages do you send?', options:['much','many'], answer:1, explain:'messages → **many**.' },
          { type:'choice', q:'How ___ time do you study English?', options:['much','many'], answer:0, explain:'time → **much**.' },
          { type:'choice', q:'How ___ brothers and sisters have you got?', options:['much','many'], answer:1, explain:'brothers → **many**.' },
          { type:'choice', q:'How ___ traffic was there this morning?', options:['much','many'], answer:0, explain:'traffic — незлічуване → **much**.' },
          { type:'choice', q:'How ___ is this watch? — It\'s £350.', options:['much','many'], answer:0, explain:'Ціна → **How much**.' }
        ]
      },
      {
        title: 'Граматика: How + прикметник',
        intro: 'Обери слово, яке підходить до відповіді.',
        items: [
          { type:'choice', q:'How ___ is that building? — 150 metres.', options:['high','far','many'], answer:0, explain:'**How high**.' },
          { type:'choice', q:'How ___ children does she have? — Three.', options:['old','tall','many'], answer:2, explain:'**How many children**.' },
          { type:'choice', q:'How ___ is your car? Can all five of us get in?', options:['big','much','old'], answer:0, explain:'Розмір → **How big**.' },
          { type:'choice', q:'How ___ is it from the station to your house?', options:['much','far','tall'], answer:1, explain:'Відстань → **How far**.' },
          { type:'choice', q:'How ___ is your son now? — He\'s seven.', options:['many','long','old'], answer:2, explain:'Вік → **How old**.' },
          { type:'choice', q:'How ___ was the meeting? — Four hours.', options:['long','far','much'], answer:0, explain:'Час → **How long**.' },
          { type:'choice', q:'How ___ is your brother? — He\'s two metres.', options:['high','tall','big'], answer:1, explain:'Зріст людини → **How tall**.' },
          { type:'choice', q:'Which is correct?', options:['How long time do you wait?','How long do you wait?','How many time do you wait?'], answer:1, explain:'**How long** — без time.' }
        ]
      },
      {
        title: 'Граматика: доповни розмову',
        intro: 'Одне слово в кожен пропуск.',
        items: [
          { type:'gap', q:'A: I\'m at the station. How ___ is it to your house? B: About ten minutes by bus.', hint:'1 слово', answer:['far'], explain:'**How far is it …?**' },
          { type:'gap', q:'A: And how ___ does it take to walk? B: About half an hour.', hint:'1 слово', answer:['long'], explain:'**How long does it take?**' },
          { type:'gap', q:'A: The bus, then. How ___ is the ticket?', hint:'1 слово', answer:['much'], explain:'Ціна → **How much**.' },
          { type:'gap', q:'B: Not ___. It\'s only a pound, I think.', hint:'1 слово', answer:['much'], explain:'**Not much.**' },
          { type:'gap', q:'A: And how ___ stops before I get off? B: Four or five.', hint:'1 слово', answer:['many'], explain:'stops → **How many**.' },
          { type:'gap', q:'A: The lake is 300 metres deep. B: Sorry, how ___?', hint:'1 слово', answer:['deep'], explain:'Перепитуємо: **Sorry, how deep?**' }
        ]
      },
      {
        title: 'Граматика: склади питання',
        intro: 'Напиши питання з цих слів (слова розділені «/»). Знак питання можна не ставити.',
        items: [
          { type:'gap', q:'How / coffee / you / drink / every day? — A lot!', hint:'питання', answer:['How much coffee do you drink every day'], explain:'**How much coffee do you drink every day?**' },
          { type:'gap', q:'How / states / be / there / the USA? — Fifty, I think.', hint:'питання', answer:['How many states are there in the USA'], explain:'**How many states are there in the USA?**' },
          { type:'gap', q:'How / be / your parents? — Sixty and fifty-six.', hint:'питання', answer:['How old are your parents'], explain:'**How old are your parents?**' },
          { type:'gap', q:'How / be / you? — 1.7 metres.', hint:'питання', answer:['How tall are you'], explain:'**How tall are you?**' },
          { type:'gap', q:'How / money / you / got? — Ten euros.', hint:'питання', answer:['How much money have you got','How much money have you'], explain:'**How much money have you got?**' },
          { type:'gap', q:'How / be / your / last holiday? — It was two weeks.', hint:'питання', answer:['How long was your last holiday'], explain:'**How long was your last holiday?**' }
        ]
      },
      {
        title: 'Лексика: кількість',
        intro: 'Обери правильне слово.',
        items: [
          { type:'choice', q:'49 is ___ fifty.', options:['under','over','exactly'], answer:0, explain:'49 < 50 → **under**.' },
          { type:'choice', q:'998–1002 is ___ a thousand.', options:['exactly','about','over'], answer:1, explain:'Приблизно → **about**.' },
          { type:'choice', q:'300 is ___ three hundred.', options:['nearly','exactly','just over'], answer:1, explain:'Рівно → **exactly**.' },
          { type:'choice', q:'712 is ___ seven hundred.', options:['over','under','nearly'], answer:0, explain:'712 > 700 → **over**.' },
          { type:'choice', q:'99 is just ___ a hundred.', options:['over','under','about'], answer:1, explain:'**just under**.' },
          { type:'choice', q:'We check our phones 96 times a day — ___ 100 times.', options:['nearly','just over','exactly'], answer:0, explain:'96 → **nearly** 100.' },
          { type:'choice', q:'We spend 171 minutes on the phone — ___ 170 minutes.', options:['nearly','just over','under'], answer:1, explain:'171 → **just over** 170.' },
          { type:'choice', q:'One billion is ___ 1,000,000,000.', options:['about','exactly','nearly'], answer:1, explain:'**exactly**.' }
        ]
      },
      {
        title: 'Лексика: як читати числа',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'272', options:['two hundred seventy-two','two hundred and seventy-two','two hundreds and seventy-two'], answer:1, explain:'Після hundred — **and**.' },
          { type:'choice', q:'1.4', options:['one point four','one comma four','one and four'], answer:0, explain:'Десяткові — **point**.' },
          { type:'choice', q:'3,000,000', options:['three millions','three million','three of million'], answer:1, explain:'**million** без -s.' },
          { type:'choice', q:'In 2018, three ___ five seven two billion viewers watched the World Cup.', options:['and','point','a'], answer:1, explain:'3.572 → **three point five seven two**.' },
          { type:'choice', q:'What was life like ___ hundred years ago?', options:['—','and','a'], answer:2, explain:'**a hundred**.' },
          { type:'choice', q:'Over seventy-five and ___ half million people visit Paris every year.', options:['—','a','point'], answer:1, explain:'**and a half**.' },
          { type:'choice', q:'Which is correct in English?', options:['3.776 metres','3,776 metres'], answer:1, explain:'Кома — для тисяч: **3,776**.' }
        ]
      },
      {
        title: 'Читання: як ми проводимо життя',
        intro: 'У Великій Британії пересічна людина живе ~81 рік, спить 26 років і 7 місяців, дивиться ТБ 8 років і 6 місяців, читає 540 книжок, п\'є 75,900 чашок чаю, сміється 3 місяці і каже понад 4,200 слів на день.',
        items: [
          { type:'choice', q:'The average person in the UK lives until they\'re ___ 80.', options:['just over','just under','exactly'], answer:0, explain:'81 → **just over** 80.' },
          { type:'choice', q:'How many books do people read?', options:['nearly 500','540','over 1,000'], answer:1, explain:'**540 books**.' },
          { type:'choice', q:'How long do people laugh?', options:['three weeks','three months','three years'], answer:1, explain:'**three months**.' },
          { type:'choice', q:'How many words does an average person say a day?', options:['about 420','over 4,200','exactly 42,000'], answer:1, explain:'**over 4,200 words a day**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос (можна записати на телефон). Використовуй about, nearly, just over, exactly. Попроси когось поставити тобі ці питання й потренуйся перепитувати: Sorry, how many?',
      questions: [
        'How many hours do you usually sleep?',
        'How much coffee or tea do you drink a day?',
        'How much time do you study English every week?',
        'How far do you walk every day? How many steps?',
        'How many text messages do you send a day?',
        'How far is it from your home to your work or school? How long does it take?',
        'Find three interesting numbers or statistics on the internet and say them out loud.'
      ],
      phrases: [
        'About seven. / Nearly eight. / Just over two hours.',
        'Exactly three.',
        'Not much. / Not many. / Not far. / Not long.',
        'A lot!',
        'Sorry, how many? / Sorry, how much? / Sorry, how far?',
        'Sorry, could you say that again?',
        'It takes about twenty minutes.',
        'I think it\'s about …'
      ]
    }
  }
  ,
  {
    level: 'A2',
    lesson: '7C',
    title: 'A2 · 7C Phone for information',
    rules: [
      {
        title: 'Якщо ти телефонуєш (caller)',
        text: 'Скажи, чому дзвониш, попроси інформацію, перепитай і подякуй.',
        examples: [
          '*I\'m **calling about** swimming lessons.* · *I\'m **calling to ask** about tickets.*',
          '***Could you tell me** the opening and closing times?*',
          '*I **have another** question.* · *I\'ve got **some more** questions.*',
          '*Let me check. **Did you say** 9.30?* · *Sorry, **could you say that again**?*',
          '*No, **that\'s all**, thank you.* · *I think **that\'s everything**.* · ***Thank you for your help.***'
        ]
      },
      {
        title: 'Якщо ти відповідаєш (receptionist)',
        text: 'Привітайся, попроси зачекати, перепроси і заверши розмову.',
        examples: [
          '*Hello, **this is** Mills Leisure Centre.* (не *here is*)',
          '***You\'re speaking to** Simon. **How can I help** (you)?*',
          '***What would you like to know?***',
          '*Sorry, could you **hold on** a minute? / **Just a moment**.* → ***Thank you for waiting.***',
          '*(I\'m) **sorry about that**.*',
          '*Can I help you with **anything else**? / Is there anything else?* → ***Thank you for calling.***'
        ]
      },
      {
        title: 'Номери телефону',
        text: 'Цифри кажемо по одній. **0** = **oh**, дві однакові поспіль = **double**.',
        examples: [
          '*693022* = *six nine three **oh double** two*',
          '*Call me on my **mobile** / **landline**.*',
          '*Please **leave** a message* (не *send*) *… so we can **call you back**.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Фрази: хто це каже і навіщо?',
        intro: 'Обери, для чого кажуть цю фразу.',
        items: [
          { type:'choice', q:'Hello, this is the spa.', options:['to start the call','to ask the caller to wait','to end the call'], answer:0, explain:'Початок розмови.' },
          { type:'choice', q:'Sorry, could you hold on a minute?', options:['to apologise','to ask the caller to wait','to start the call'], answer:1, explain:'**hold on** — зачекати.' },
          { type:'choice', q:'Thank you for calling.', options:['to end the call','to start the call','to apologise'], answer:0, explain:'Кінець розмови.' },
          { type:'choice', q:'(I\'m) sorry about that.', options:['to apologise','to end the call','to ask the caller to wait'], answer:0, explain:'Вибачення.' },
          { type:'choice', q:'Just a moment.', options:['to ask the caller to wait','to end the call','to apologise'], answer:0, explain:'Попросити зачекати.' },
          { type:'choice', q:'Is there anything else?', options:['to start the call','to end the call','to apologise'], answer:1, explain:'Перед завершенням.' },
          { type:'choice', q:'You\'re speaking to Simon.', options:['to start the call','to ask the caller to wait','to end the call'], answer:0, explain:'Представляємося на початку.' }
        ]
      },
      {
        title: 'Граматика розмови: обери правильно',
        intro: 'Розмова з Tickets GXQ.',
        items: [
          { type:'choice', q:'Hello, ___ is Tickets GXQ.', options:['this','here'], answer:0, explain:'**This is …**' },
          { type:'choice', q:'You ___ to Sheila.', options:['speak','\'re speaking'], answer:1, explain:'**You\'re speaking to …**' },
          { type:'choice', q:'Hi. I\'m calling ___ about tickets for the festival.', options:['to ask','ask'], answer:0, explain:'**calling to ask**.' },
          { type:'choice', q:'What ___ you like to know?', options:['do','would'], answer:1, explain:'**What would you like to know?**' },
          { type:'choice', q:'Let me ___. Hold on a minute.', options:['check','to check'], answer:0, explain:'**Let me check** — без to.' },
          { type:'choice', q:'Sorry about ___. Yes, we have some tickets.', options:['that','it'], answer:0, explain:'**Sorry about that.**' },
          { type:'choice', q:'How much? ___ you say eighteen?', options:['Do','Did'], answer:1, explain:'**Did you say …?**' },
          { type:'choice', q:'I think I\'ll leave it. ___ you for your help.', options:['Thanks','Thank'], answer:1, explain:'**Thank you for your help.**' },
          { type:'choice', q:'Is there anything ___?', options:['else','extra'], answer:0, explain:'**anything else**.' },
          { type:'choice', q:'No, I think that\'s ___.', options:['everything','all things'], answer:0, explain:'**that\'s everything**.' }
        ]
      },
      {
        title: 'Виправ помилку',
        intro: 'Напиши правильну фразу (крапку чи знак питання можна не ставити).',
        items: [
          { type:'gap', q:'How I can help you?', hint:'фраза', answer:['How can I help you'], explain:'**How can I help you?**' },
          { type:'gap', q:'I call about the two-for-one offer.', hint:'фраза', answer:['I\'m calling about the two-for-one offer','I am calling about the two-for-one offer','I\'m calling about the two for one offer'], explain:'**I\'m calling about …**' },
          { type:'gap', q:'What do you like to know?', hint:'фраза', answer:['What would you like to know'], explain:'**What would you like to know?**' },
          { type:'gap', q:'You could hold on a minute?', hint:'фраза', answer:['Could you hold on a minute'], explain:'**Could you hold on a minute?**' },
          { type:'gap', q:'Thank you for wait.', hint:'фраза', answer:['Thank you for waiting'], explain:'**Thank you for waiting.**' },
          { type:'gap', q:'I have other question.', hint:'фраза', answer:['I have another question'], explain:'**I have another question.**' },
          { type:'gap', q:'No, that all, thank you.', hint:'фраза', answer:['No, that\'s all, thank you','No that\'s all thank you','No, that is all, thank you'], explain:'**No, that\'s all, thank you.**' },
          { type:'gap', q:'Thank you calling.', hint:'фраза', answer:['Thank you for calling'], explain:'**Thank you for calling.**' }
        ]
      },
      {
        title: 'Розмова в leisure centre: доповни',
        intro: 'Слова: I\'m phoning, tell me, another, that\'s all, your help.',
        items: [
          { type:'gap', q:'A: Hello, this is the leisure centre. How can I help you? B: Hi. ___ to ask about the swimming pool.', hint:'2 слова', answer:['I\'m phoning','I am phoning'], explain:'**I\'m phoning to ask about …**' },
          { type:'gap', q:'B: Could you ___ the opening times?', hint:'2 слова', answer:['tell me'], explain:'**Could you tell me …?**' },
          { type:'gap', q:'B: Yes, I have ___ question. How much does it cost to swim there?', hint:'1 слово', answer:['another'], explain:'**another question**.' },
          { type:'gap', q:'A: Is there anything else? B: No, ___.', hint:'2 слова', answer:['that\'s all','that is all'], explain:'**No, that\'s all.**' },
          { type:'gap', q:'B: Thank you for ___.', hint:'2 слова', answer:['your help'], explain:'**Thank you for your help.**' }
        ]
      },
      {
        title: 'Лексика: телефон',
        intro: 'Обери правильне слово.',
        items: [
          { type:'choice', q:'The sound is really bad. Can you call me on the ___?', options:['moment','second','landline'], answer:2, explain:'**landline** — стаціонарний.' },
          { type:'choice', q:'Please ___ a message after the tone.', options:['leave','call','ring'], answer:0, explain:'**leave a message**.' },
          { type:'choice', q:'Can you ___ a moment, please?', options:['call','hold','delete'], answer:1, explain:'**hold (on) a moment**.' },
          { type:'choice', q:'Can you call Gina ___ as soon as possible?', options:['landline','mobile','back'], answer:2, explain:'**call back** — передзвонити.' },
          { type:'choice', q:'To ___ this message, press three.', options:['ring','delete','phone'], answer:1, explain:'**delete** — видалити.' },
          { type:'choice', q:'I need to ___ the bank, but I can\'t find the number.', options:['phone','delete','send'], answer:0, explain:'**phone** — зателефонувати.' },
          { type:'choice', q:'Just ___ a message to 9813 for more information.', options:['send','leave','ring'], answer:0, explain:'SMS → **send a message**.' },
          { type:'choice', q:'How do we say 0644 on the phone?', options:['zero six double four','oh six double four','oh six four double'], answer:1, explain:'0 = **oh**, 44 = **double four**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Розіграй телефонні розмови вголос (можна з кимось або сам за двох). Використовуй дружню інтонацію.',
      questions: [
        'How do you usually contact a gym, a hairdresser\'s or a cinema: personally, on the phone, online or by text?',
        'When was the last time you phoned a company? Why did you call?',
        'Do you like automated messages when you call a company? Why / Why not?',
        'You are the caller. Phone a leisure centre and ask about swimming classes today: times, price, do you need to book?',
        'You are the receptionist. Answer the call, ask the caller to wait, and end the call politely.',
        'Phone a cinema. Ask about film times and ticket prices. Check one number: "Did you say …?"',
        'Say your phone number (or an invented one) in English, using "oh" and "double".'
      ],
      phrases: [
        'Hello, this is … You\'re speaking to …',
        'How can I help you?',
        'I\'m calling about … / I\'m phoning to ask about …',
        'Could you tell me the opening times?',
        'Let me check. Did you say …?',
        'Sorry, could you hold on a minute? / Thank you for waiting.',
        'I have another question.',
        'No, that\'s all. Thank you for your help. / Thank you for calling.'
      ]
    }
  }
  ,
  {
    level: 'B1',
    lesson: '1D',
    title: 'B1 · 1D Lifestyle',
    rules: [
      {
        title: 'Модифікатори: quite, pretty, fairly, relatively',
        text: 'Показують, **наскільки** щось правдиве. **quite** слабше, ніж *very*. **pretty, fairly, relatively, reasonably** мають схоже значення.',
        examples: [
          '*My lifestyle is **quite normal**.* (але не дуже)',
          '*My life is **pretty good** at the moment.*',
          '*He is **fairly happy** with his lifestyle.*',
          '*This area is **relatively cheap** to live in.*'
        ]
      },
      {
        title: 'quite a / an + прикметник + іменник',
        text: '**quite** стоїть перед артиклем: **quite a / an** + adjective + noun. А **pretty / fairly / relatively** — після артикля.',
        examples: [
          '*I have **quite a normal** lifestyle.* (не *a quite normal*)',
          '*She\'s **quite an easy-going** person.*',
          '*I do **quite a lot of** studying.*',
          '*We have **a fairly comfortable** life.*'
        ]
      },
      {
        title: 'a bit more / a lot more',
        text: '**a bit (more / less)** — трохи більше / менше. **a lot (more / less)** — набагато більше / менше.',
        examples: [
          '*I\'d like to travel **a bit more**.*',
          '*She\'d like to be **a bit more** healthy.*',
          '*He\'d like to see his friends **a lot more**.*',
          '*She\'d like to spend **a lot less**.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: обери правильне слово',
        intro: 'Як у Grammar Bank: обери правильний модифікатор.',
        items: [
          { type:'choice', q:'I think I have ___ interesting job.', options:['quite','quite an','pretty'], answer:1, explain:'Перед прикметником з іменником: **quite an** interesting job.' },
          { type:'choice', q:'My lifestyle is ___ busy.', options:['quite','a lot','reasonable'], answer:0, explain:'**quite** + прикметник.' },
          { type:'choice', q:'I live ___ near to my work.', options:['a lot','more','fairly'], answer:2, explain:'**fairly near** = досить близько.' },
          { type:'choice', q:'I would say I\'m ___ happy at the moment.', options:['pretty','relative','fair'], answer:0, explain:'**pretty happy**. *relative* і *fair* — не модифікатори.' },
          { type:'choice', q:'I would like to go out with friends ___.', options:['quite more','a bit more','bit'], answer:1, explain:'**a bit more** = трохи більше.' },
          { type:'choice', q:'She reduced her hours at work, so now she works ___.', options:['a bit more','a lot more','a bit less'], answer:2, explain:'Менше годин → **a bit less**.' },
          { type:'choice', q:'He wants to travel ___ and see the country.', options:['relatively','a bit more','fairly'], answer:1, explain:'З дієсловом: travel **a bit more**.' },
          { type:'choice', q:'For the lifestyle I would like, I need to earn ___ money.', options:['fairly','a lot more','a bit'], answer:1, explain:'**a lot more** money = набагато більше грошей.' },
          { type:'choice', q:'I\'ve got ___ big family.', options:['a quite','quite a','quite'], answer:1, explain:'**quite a** big family (не *a quite*).' },
          { type:'choice', q:'I live in a ___ cheap flat close to here.', options:['bit more','quite a','relatively'], answer:2, explain:'**a relatively cheap** flat.' }
        ]
      },
      {
        title: 'Граматика: розстав слова в правильному порядку',
        intro: 'Напиши речення повністю. Розділові знаки можна не ставити.',
        items: [
          { type:'gap', q:'a / got / family / I\'ve / big / quite', hint:'(родина)', answer:['I\'ve got quite a big family.','I\'ve / got / quite / a / big / family'], explain:'**I\'ve / got / quite / a / big / family.**' },
          { type:'gap', q:'time / my friends / spend / I / less / now / lot / a / with', hint:'(друзі)', answer:['I spend a lot less time with my friends now.','I / spend / a / lot / less / time / with / my friends / now'], explain:'**I / spend / a / lot / less / time / with / my friends / now.**' },
          { type:'gap', q:'I\'d / relaxed / bit / like / a / to / be / more', hint:'(бажання)', answer:['I\'d like to be a bit more relaxed.','I\'d / like / to / be / a / bit / more / relaxed'], explain:'**I\'d / like / to / be / a / bit / more / relaxed.**' },
          { type:'gap', q:'alternative / quite / We / an / lifestyle / have', hint:'(спосіб життя)', answer:['We have quite an alternative lifestyle.','We / have / quite / an / alternative / lifestyle'], explain:'**We / have / quite / an / alternative / lifestyle.**' },
          { type:'gap', q:'lot / to do / I / these days / more / have / a / work', hint:'(робота)', answer:['I have a lot more work to do these days.','I / have / a / lot / more / work / to do / these days'], explain:'**I / have / a / lot / more / work / to do / these days.**' },
          { type:'gap', q:'with / want / a house / more / lot / We / space / a', hint:'(житло)', answer:['We want a house with a lot more space.','We / want / a house / with / a / lot / more / space'], explain:'**We / want / a house / with / a / lot / more / space.**' }
        ]
      },
      {
        title: 'Граматика: додай модифікатор',
        intro: 'Перепиши речення і постав слово в дужках у правильне місце.',
        items: [
          { type:'gap', q:'I live in a small flat. ___', hint:'(quite)', answer:['I live in quite a small flat.'], explain:'**quite a** small flat.' },
          { type:'gap', q:'We have a comfortable life. ___', hint:'(relatively)', answer:['We have a relatively comfortable life.'], explain:'**a relatively** comfortable life.' },
          { type:'gap', q:'I work more these days. ___', hint:'(a lot)', answer:['I work a lot more these days.'], explain:'work **a lot more**.' },
          { type:'gap', q:'I have an easy job at the moment. ___', hint:'(quite)', answer:['I have quite an easy job at the moment.'], explain:'**quite an** easy job.' },
          { type:'gap', q:'My life is boring most of the time! ___', hint:'(pretty)', answer:['My life is pretty boring most of the time!','My life is pretty boring most of the time.'], explain:'**pretty** boring.' },
          { type:'gap', q:'I\'d like to exercise more. ___', hint:'(a bit)', answer:['I\'d like to exercise a bit more.','I would like to exercise a bit more.'], explain:'exercise **a bit more**.' }
        ]
      },
      {
        title: 'Повторення уроку: фрази з тексту',
        intro: 'Встав фразу: a bit more healthily, a bit more productive, a bit more time, fairly healthy, pretty bored, quite a creative, quite an alternative, work a bit less.',
        items: [
          { type:'gap', q:'I\'m ___ person. I love to paint and write my own music.', hint:'3 слова', answer:['quite a creative'], explain:'**quite a creative** person.' },
          { type:'gap', q:'I think I live ___ lifestyle because I don\'t have a traditional job.', hint:'3 слова', answer:['quite an alternative'], explain:'**quite an alternative** lifestyle.' },
          { type:'gap', q:'I wish I could be ___ with my days. I\'m always wasting time.', hint:'4 слова', answer:['a bit more productive'], explain:'**a bit more productive**.' },
          { type:'gap', q:'I think I\'m ___ at the moment. I eat well and exercise every day.', hint:'2 слова', answer:['fairly healthy'], explain:'**fairly healthy**.' },
          { type:'gap', q:'I\'d like to get a part-time job so that I could ___.', hint:'4 слова', answer:['work a bit less'], explain:'**work a bit less**.' },
          { type:'gap', q:'I\'d like to have a more exciting job. I\'m ___ with my work at the moment.', hint:'2 слова', answer:['pretty bored'], explain:'**pretty bored**.' },
          { type:'gap', q:'We should try to eat ___ because we eat too many takeaways.', hint:'4 слова', answer:['a bit more healthily'], explain:'eat **a bit more healthily**.' },
          { type:'gap', q:'I look after my family a lot, so it would be nice to have ___ to myself.', hint:'4 слова', answer:['a bit more time'], explain:'**a bit more time** to myself.' }
        ]
      },
      {
        title: 'Лексика: спосіб життя',
        intro: 'Обери прикметник, який описує людину.',
        items: [
          { type:'choice', q:'Olga meets friends or goes to parties almost every evening. Her life is ___.', options:['quiet','social','conservative'], answer:1, explain:'**social** — багато спілкування.' },
          { type:'choice', q:'Mia lives in a tiny house on wheels and doesn\'t have a traditional job. Her lifestyle is ___.', options:['alternative','normal','conservative'], answer:0, explain:'**alternative** — нетиповий.' },
          { type:'choice', q:'Ben works two jobs and studies at the weekend. His life is ___.', options:['relaxed','busy','quiet'], answer:1, explain:'**busy** — насичений.' },
          { type:'choice', q:'Dan eats fast food every day and never does sport. His lifestyle is ___.', options:['healthy','productive','unhealthy'], answer:2, explain:'**unhealthy** — нездоровий.' },
          { type:'choice', q:'Tom never gets angry and is happy to change plans. He\'s ___.', options:['easy-going','conservative','busy'], answer:0, explain:'**easy-going** — невимушений.' },
          { type:'choice', q:'My alarm ___ at 6 a.m.', options:['goes on','goes off','goes out'], answer:1, explain:'my alarm **goes off** = дзвонить будильник.' },
          { type:'choice', q:'After work I like to meet ___ with friends.', options:['up','on','out'], answer:0, explain:'**meet up with** friends.' },
          { type:'choice', q:'I\'d like a bit more time to ___.', options:['me','myself','my'], answer:1, explain:'**time to myself** = час для себе.' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос повними реченнями. Використовуй quite, pretty, fairly, a bit more, a lot less.',
      questions: [
        'How would you describe your lifestyle: busy or relaxed, quiet or social, normal or alternative, healthy or unhealthy? Why?',
        'Is there anything you would like to change about your lifestyle?',
        'Do you spend your free time with friends or with family?',
        'What does your social media tell us about your lifestyle?',
        'Describe a typical day: what time does your alarm go off? How do you get to work or college? What do you have for lunch?',
        'What do you enjoy doing in the evenings?',
        'Would you like to live in a tiny house? Why / why not?',
        'Would you prefer to work less and earn less, or work more and earn more?'
      ],
      phrases: [
        'I think I\'m quite / relatively / fairly healthy because …',
        'My lifestyle is quite normal / alternative because …',
        'I spend quite a lot of time …',
        'I\'d like to … a bit more.',
        'Something I\'d like to do is travel more / work less / be a bit more healthy.',
        'On a typical day, my alarm goes off at …'
      ]
    }
  }
  ,
  {
    level: 'B1',
    lesson: '3A',
    title: 'B1 · 3A Facts and figures',
    rules: [
      {
        title: 'Порядок слів у питаннях',
        text: '**питальне слово + допоміжне дієслово + підмет + дієслово**. У Yes/No питаннях питального слова немає.',
        examples: [
          '***Where do you** live?*',
          '***What did he** want?*',
          '***Where have you** been?*',
          '***Did you** enjoy the film?* — Yes, I did.'
        ]
      },
      {
        title: 'Subject questions (питання до підмета)',
        text: 'Коли питаємо **хто / що зробив** (підмет), допоміжне дієслово **не потрібне**: питальне слово + дієслово.',
        examples: [
          '***Who invited** you to the party?* — John invited me.',
          '***Who wrote** the Sherlock Holmes stories?*',
          '***What happened**?*',
          '***Who wants** a drink?* (не *Who want*)'
        ]
      },
      {
        title: 'Object questions (питання до додатка)',
        text: 'Коли питаємо **кого / що** (додаток), потрібне **do / does / did** або інше допоміжне дієслово.',
        examples: [
          '***Who did you invite** to the party?* — I invited all my friends.',
          '***What did** Tim Berners-Lee **invent**?* — The World Wide Web.',
          'Порівняй: ***Who wrote** it?* і ***What did** he **write**?*'
        ]
      },
      {
        title: 'Питання з прийменниками',
        text: 'Дієслово і прийменник (look for, write about, listen to) тримаємо разом, **прийменник — у кінці питання**.',
        examples: [
          '*What did you talk **about**?*',
          '*Who are you looking **for**?*',
          '*What music do you listen **to**?*'
        ]
      },
      {
        title: 'Лист із проханням про інформацію',
        text: 'Офіційний лист: повні форми (I am), ввічливі фрази, без скорочень. Неофіційний: коротко, скорочення, Hi / Thanks!',
        examples: [
          '*Formal: **Dear Sir/Madam**, **I am writing to** ask… **Could you tell me** …? **I would like to know** … **Thank you for your attention.** **Yours faithfully**,*',
          '*Informal: **Hi Liz**, **Can you send me** some info…? **Thanks!** **All the best / See you soon.***'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: постав слова на місце',
        intro: 'Як у Grammar Bank: додай слова в дужках і напиши питання повністю.',
        items: [
          { type:'gap', q:'the competition? (won / who)', hint:'subject question', answer:['Who won the competition?'], explain:'**Who won** the competition? — без did.' },
          { type:'gap', q:'were you thinking? (what / about)', hint:'прийменник у кінці', answer:['What were you thinking about?'], explain:'**What** were you thinking **about**?' },
          { type:'gap', q:'to the old theatre? (happened / what)', hint:'subject question', answer:['What happened to the old theatre?'], explain:'**What happened** to the old theatre?' },
          { type:'gap', q:'Where your great-grandparents come? (from / did)', hint:'прийменник у кінці', answer:['Where did your great-grandparents come from?','Where did your great grandparents come from?'], explain:'Where **did** your great-grandparents come **from**?' },
          { type:'gap', q:'your parents here? (live / did)', hint:'Yes/No', answer:['Did your parents live here?'], explain:'**Did** your parents **live** here?' },
          { type:'gap', q:'she here for a long time? (worked / has)', hint:'Yes/No', answer:['Has she worked here for a long time?'], explain:'**Has** she **worked** here for a long time?' },
          { type:'gap', q:'is all that noise? (who / making)', hint:'subject question', answer:['Who is making all that noise?'], explain:'**Who is making** all that noise?' },
          { type:'gap', q:'house you looking for? (are / which)', hint:'прийменник у кінці', answer:['Which house are you looking for?'], explain:'**Which** house **are** you looking for?' }
        ]
      },
      {
        title: 'Граматика: питання до відповіді',
        intro: 'Напиши питання. Відповідь подано після тире.',
        items: [
          { type:'gap', q:'Where ___? — I live in Madrid.', hint:'', answer:['Where do you live?','do you live'], explain:'Where **do you live**?' },
          { type:'gap', q:'___ the game? — Nick won the game.', hint:'subject question', answer:['Who won the game?','Who won'], explain:'**Who won** the game?' },
          { type:'gap', q:'___ meat? — No, he doesn\'t eat meat.', hint:'Yes/No', answer:['Does he eat meat?','Does he eat'], explain:'**Does he eat** meat?' },
          { type:'gap', q:'What ___? — I\'m writing about my first holiday.', hint:'прийменник у кінці', answer:['What are you writing about?','are you writing about'], explain:'What **are you writing about**?' },
          { type:'gap', q:'When ___ home? — We got home yesterday.', hint:'Past Simple', answer:['When did you get home?','did you get'], explain:'When **did you get** home?' },
          { type:'gap', q:'What ___? — We ate the chocolate.', hint:'object question', answer:['What did you eat?','did you eat'], explain:'What **did you eat**?' },
          { type:'gap', q:'___ the film? — Yes, we liked the film.', hint:'Yes/No', answer:['Did you like the film?','Did you like'], explain:'**Did you like** the film?' },
          { type:'gap', q:'Who ___? — Tim Berners-Lee invented the World Wide Web.', hint:'subject question', answer:['Who invented the World Wide Web?','invented the World Wide Web'], explain:'**Who invented** the World Wide Web?' }
        ]
      },
      {
        title: 'Subject чи object question?',
        intro: 'Обери правильне питання.',
        items: [
          { type:'choice', q:'Who ___ the Sherlock Holmes stories?', options:['wrote','did write'], answer:0, explain:'Підмет → **Who wrote**…?' },
          { type:'choice', q:'What ___ Tim Berners-Lee invent?', options:['—','did'], answer:1, explain:'Додаток → **What did** he invent?' },
          { type:'choice', q:'Who ___ next door?', options:['lives','does live'], answer:0, explain:'**Who lives** next door?' },
          { type:'choice', q:'Who ___ at the party?', options:['you met','did you meet'], answer:1, explain:'Кого? → **Who did you meet**?' },
          { type:'choice', q:'What ___ yesterday?', options:['happened','did happen'], answer:0, explain:'**What happened**? — без did.' },
          { type:'choice', q:'What music ___?', options:['do you listen to','do you listen'], answer:0, explain:'listen **to** — прийменник у кінці.' }
        ]
      },
      {
        title: 'Лексика: знання',
        intro: 'Впиши слово: data, general knowledge, guess, memory, mind, note down, option, revise, score, solve.',
        items: [
          { type:'gap', q:'information on many different subjects', hint:'2 слова', answer:['general knowledge'], explain:'**general knowledge**' },
          { type:'gap', q:'your ability to remember things and not forget them', hint:'', answer:['memory'], explain:'**memory**' },
          { type:'gap', q:'the part of you that thinks and understands things', hint:'', answer:['mind'], explain:'**mind**' },
          { type:'gap', q:'to write something to help you remember it', hint:'2 слова', answer:['note down'], explain:'**note down**' },
          { type:'gap', q:'to prepare for a test by studying books and notes', hint:'', answer:['revise'], explain:'**revise**' },
          { type:'gap', q:'a thing you can choose', hint:'', answer:['option'], explain:'**option**' },
          { type:'gap', q:'to find the correct answer to a problem', hint:'', answer:['solve'], explain:'**solve**' },
          { type:'gap', q:'to answer a question without knowing if you are right', hint:'', answer:['guess'], explain:'**guess**' },
          { type:'gap', q:'the number of points you get during a game or test', hint:'', answer:['score'], explain:'**score**' },
          { type:'gap', q:'information, especially numbers or facts', hint:'', answer:['data'], explain:'**data**' }
        ]
      },
      {
        title: 'Лексика: дієслово чи іменник?',
        intro: 'Як у Vocabulary Bank: впиши правильну форму слова.',
        items: [
          { type:'gap', q:'This is a lovely dish, but it takes a lot of ___!', hint:'prepare', answer:['preparation'], explain:'**preparation**' },
          { type:'gap', q:'If you don\'t know the answer, have a ___!', hint:'guess', answer:['guess'], explain:'have a **guess**' },
          { type:'gap', q:'I\'m not sure how we can find a ___ to this problem.', hint:'solve', answer:['solution'], explain:'**solution**' },
          { type:'gap', q:'It took me ages to ___ the whole poem, so I knew every word!', hint:'memory', answer:['memorise','memorize'], explain:'**memorise**' },
          { type:'gap', q:'I\'ve got an exam tomorrow, so I need to do some ___ tonight.', hint:'revise', answer:['revision'], explain:'**revision**' },
          { type:'gap', q:'We are sorry to ___ you that this flight has been cancelled.', hint:'information', answer:['inform'], explain:'**inform**' },
          { type:'gap', q:'Thank you for your patience and ___.', hint:'understand', answer:['understanding'], explain:'**understanding**' },
          { type:'gap', q:'My ___ of geography is terrible!', hint:'know', answer:['knowledge'], explain:'**knowledge**' }
        ]
      },
      {
        title: 'Повторення уроку: фрази і лист',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'By the ___, there are about fifty types of fish that can live out of water.', options:['way','time'], answer:0, explain:'**By the way** = до речі.' },
          { type:'choice', q:'Moving ___ to the next one…', options:['off','on'], answer:1, explain:'**Moving on** = переходимо далі.' },
          { type:'choice', q:'That ___ me: I think I have a Sherlock Holmes book at home.', options:['reminds','remembers'], answer:0, explain:'**That reminds me** = це мені нагадало.' },
          { type:'choice', q:'This is completely ___, but have you seen Tom?', options:['the topic','off-topic'], answer:1, explain:'**off-topic** = не по темі.' },
          { type:'choice', q:'Formal email greeting:', options:['Hi Liz,','Dear Sir/Madam,'], answer:1, explain:'Офіційно: **Dear Sir/Madam,**' },
          { type:'choice', q:'Formal request:', options:['Could you tell me …?','Can you send me some info?'], answer:0, explain:'Офіційно: **Could you tell me …?**' },
          { type:'choice', q:'Formal sign-off:', options:['All the best,','Yours faithfully,'], answer:1, explain:'Офіційно: **Yours faithfully,**' },
          { type:'choice', q:'Which is formal?', options:['I am writing to ask about the course.','Hope to see you soon!'], answer:0, explain:'**I am writing to …** — повна форма, офіційно.' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос повними реченнями. Потім постав ці питання другу й додай уточнюючі питання (When…? Who…? Why…?).',
      questions: [
        'Do you enjoy watching quiz shows? Are they popular in your country?',
        'What do you think you know a lot about? What don\'t you know much about?',
        'Do you have a good memory for names?',
        'Did you always revise for tests at school? How do you revise now?',
        'Do you note down new English words? Where?',
        'What do you do in a test if you don\'t know the answer?',
        'My personal quiz: think of one person, one object, one date and one place that are important to you. Your partner asks questions to find out why.',
        'Write three general knowledge questions (one with Who…? without did, one with What did…?, one with a preposition at the end) and test a friend.'
      ],
      phrases: [
        'By the way, …',
        'Moving on to the next one, …',
        'That reminds me: …',
        'This is completely off-topic, but …',
        'I\'m pretty sure it\'s … / I\'m not sure, I\'ll guess!',
        'Really? When was that? / Why is it important to you?'
      ]
    }
  }
  ,
  {
    level: 'B1',
    lesson: '5A',
    title: 'B1 · 5A Fake news',
    rules: [
      {
        title: 'Defining relative clauses',
        text: 'Підрядне речення дає **важливу інформацію** про людину, місце, річ чи час. Займенник обираємо так: **who** — люди, **which** — речі, **where** — місця, **when** — час, **whose** — належність (чий).',
        examples: [
          '*He\'s the man **who** took my bag.*',
          '*This is the bank card **which** she was looking for.*',
          '*This is the building **where** we got married.*',
          '*That was the day **when** I graduated from university.*',
          '*Is that the man **whose** phone you picked up?*'
        ]
      },
      {
        title: 'that замість who / which',
        text: 'Замість **who** або **which** можна вжити **that**. Іноді **that** замінює і **when**. Але **не** замінює **where** і **whose**.',
        examples: [
          '*He\'s the man **that** took my bag.*',
          '*This is the bank card **that** she was looking for.*',
          '*2011 was the year **that** we first met.*'
        ]
      },
      {
        title: 'Коли займенник можна пропустити',
        text: '**who / which / that** можна пропустити, якщо в підрядному реченні **інший підмет** (I, you, she…). Якщо займенник сам є підметом — пропускати не можна. **when** теж іноді пропускаємо.',
        examples: [
          '*He\'s the man (who) **I** told you about.* — можна пропустити',
          '*He\'s the man **who took** my bag.* — не можна пропустити',
          '*2011 was the year (when) we first met.*'
        ]
      },
      {
        title: 'Описати річ без назви',
        text: 'Relative clauses допомагають пояснити слово, яке ти забув.',
        examples: [
          '*It\'s the thing **which** you use to hang up the washing.*',
          '*Someone **who** writes for a newspaper.* — a journalist'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: who, which, where, when чи whose?',
        intro: 'Як у Grammar Bank: обери правильний займенник.',
        items: [
          { type:'choice', q:'That\'s the office ___ I did my work experience.', options:['where','which','when'], answer:0, explain:'Місце → **where**.' },
          { type:'choice', q:'She\'s the woman ___ I was telling you about.', options:['which','who','whose'], answer:1, explain:'Людина → **who**.' },
          { type:'choice', q:'That\'s the article ___ he wrote for the magazine.', options:['who','where','which'], answer:2, explain:'Річ → **which**.' },
          { type:'choice', q:'That was the moment ___ I realised my mistake!', options:['when','where','which'], answer:0, explain:'Час → **when**.' },
          { type:'choice', q:'This is the man ___ laptop I borrowed.', options:['who','whose','which'], answer:1, explain:'Чий ноутбук → **whose**.' },
          { type:'choice', q:'She\'s the girl ___ left the birthday party early.', options:['who','which','where'], answer:0, explain:'Людина → **who**.' },
          { type:'choice', q:'Eva married the man ___ she met online.', options:['which','who','where'], answer:1, explain:'Людина → **who**.' },
          { type:'choice', q:'This is the man ___ blog I was talking about.', options:['who','whose','that'], answer:1, explain:'Чий блог → **whose**.' },
          { type:'choice', q:'This is the beach ___ I walk every morning.', options:['which','when','where'], answer:2, explain:'Місце → **where**.' },
          { type:'choice', q:'I can\'t remember the time ___ I last spoke to them.', options:['when','where','who'], answer:0, explain:'Час → **when**.' }
        ]
      },
      {
        title: 'Граматика: виправ помилку',
        intro: 'У кожному реченні неправильний займенник. Обери правильний.',
        items: [
          { type:'choice', q:'That\'s the café which I met Mia.', options:['when','that','where'], answer:2, explain:'Місце → the café **where** I met Mia.' },
          { type:'choice', q:'Jill is the journalist who\'s husband you met earlier.', options:['who','whose','that'], answer:1, explain:'Чий чоловік → **whose** husband.' },
          { type:'choice', q:'I\'ve just read a story who can\'t possibly be real.', options:['when','where','which'], answer:2, explain:'Річ → a story **which**…' },
          { type:'choice', q:'Do you remember the day which we got really wet in the rain?', options:['when','where','who'], answer:0, explain:'Час → the day **when**…' }
        ]
      },
      {
        title: 'Граматика: поєднай два речення',
        intro: 'Напиши одне речення з who, which, where, when або whose.',
        items: [
          { type:'gap', q:'I have a friend. His job is really unusual.', hint:'whose', answer:['I have a friend whose job is really unusual.'], explain:'I have a friend **whose** job is really unusual.' },
          { type:'gap', q:'I like going to places. I know they will be quiet.', hint:'which / that / –', answer:['I like going to places which I know will be quiet.','I like going to places that I know will be quiet.','I like going to places I know will be quiet.'], explain:'I like going to places **(which/that)** I know will be quiet.' },
          { type:'gap', q:'I remember that day. We first met online then.', hint:'when', answer:['I remember the day when we first met online.','I remember the day we first met online.','I remember that day when we first met online.'], explain:'I remember the day **when** we first met online.' },
          { type:'gap', q:'I have a neighbour. She shares everything about her life online.', hint:'who / that', answer:['I have a neighbour who shares everything about her life online.','I have a neighbour that shares everything about her life online.'], explain:'I have a neighbour **who** shares everything about her life online.' },
          { type:'gap', q:'There\'s a page on this website. You can find really strange news stories there.', hint:'where', answer:['There\'s a page on this website where you can find really strange news stories.','There is a page on this website where you can find really strange news stories.'], explain:'There\'s a page on this website **where** you can find really strange news stories.' }
        ]
      },
      {
        title: 'Граматика: що це?',
        intro: 'Обери займенник, а потім подумай, яке це слово.',
        items: [
          { type:'choice', q:'Someone ___ writes for a newspaper. (journalist)', options:['who','when','which'], answer:0, explain:'Someone **who** writes for a newspaper → **journalist**.' },
          { type:'choice', q:'The day each year ___ you become a year older. (birthday)', options:['who','which','when'], answer:2, explain:'The day **when** … → **birthday**.' },
          { type:'choice', q:'An animal ___ has eight legs. (spider)', options:['who','which','where'], answer:1, explain:'An animal **which** has eight legs → **spider**.' },
          { type:'choice', q:'A personal webpage ___ people can write their own articles. (blog)', options:['who','which','where'], answer:2, explain:'A webpage **where** people write → **blog**.' },
          { type:'choice', q:'The time of year ___ people like to go to the beach. (summer)', options:['which','when','where'], answer:1, explain:'The time **when** … → **summer**.' },
          { type:'choice', q:'Someone ___ works in politics. (politician)', options:['which','where','who'], answer:2, explain:'Someone **who** works in politics → **politician**.' }
        ]
      },
      {
        title: 'Лексика: новини та соцмережі',
        intro: 'Впиши слово: blog post, details, fake news, find out, headline, journalist, posts, publishes.',
        items: [
          { type:'gap', q:'makes a story available for other people to read, in print or online', hint:'-s', answer:['publishes'], explain:'**publishes**' },
          { type:'gap', q:'someone who writes about the news for a newspaper, radio, TV, etc.', hint:'', answer:['journalist'], explain:'**journalist**' },
          { type:'gap', q:'to discover information', hint:'2 слова', answer:['find out'], explain:'**find out**' },
          { type:'gap', q:'uploads a story on the internet', hint:'-s', answer:['posts'], explain:'**posts**' },
          { type:'gap', q:'the title of a story in the news, usually printed in large letters', hint:'', answer:['headline'], explain:'**headline**' },
          { type:'gap', q:'news that is invented and not true', hint:'2 слова', answer:['fake news'], explain:'**fake news**' },
          { type:'gap', q:'the main information in the news story', hint:'', answer:['details'], explain:'**details**' },
          { type:'gap', q:'an article on someone\'s personal webpage', hint:'2 слова', answer:['blog post'], explain:'**blog post**' }
        ]
      },
      {
        title: 'Лексика: обери слово',
        intro: 'Як у воркбуку: обери правильне слово.',
        items: [
          { type:'choice', q:'The magazine ___ my article yesterday.', options:['made','produced','published'], answer:2, explain:'**published** my article.' },
          { type:'choice', q:'Have you seen the ___ on the front page of the newspaper?', options:['headline','sign','title'], answer:0, explain:'**headline** — заголовок новини.' },
          { type:'choice', q:'A ___ wants to interview me for the local newspaper.', options:['journalist','mechanic','plumber'], answer:0, explain:'**journalist**' },
          { type:'choice', q:'I\'m going to ___ this photo online later.', options:['place','post','set'], answer:1, explain:'**post** a photo online.' },
          { type:'choice', q:'We ___ out about the history of the town on a local website.', options:['brought','filled','found'], answer:2, explain:'**found out** = дізналися.' },
          { type:'choice', q:'You need to write some more ___ for our new blog.', options:['content','knowledge','subjects'], answer:0, explain:'**content** для блогу.' },
          { type:'choice', q:'The story is ___ viral — millions of people have shared it.', options:['going','doing','making'], answer:0, explain:'**go viral** — швидко поширюватися.' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос повними реченнями. Спробуй використати relative clauses (who, which, where, when, whose).',
      questions: [
        'What was the last news story you discussed with someone? Where did you read or hear it?',
        'How do you decide if something you see online is real or fake?',
        'In what ways can fake news be dangerous?',
        'How do you think social media sites should deal with fake news?',
        'Would you prefer to be a fake news writer or a fact checker? Why?',
        'Do you read whole articles or only the headlines?',
        'Finish the sentences: I know someone who … / I\'d like to go to a place where … / I remember a time when … / I am someone whose …',
        'Retell a strange news story you know. Is it true or fake? Use: This story is about a man who …'
      ],
      phrases: [
        'I read a story which …',
        'It\'s about a man who …',
        'It happened in a town where …',
        'I usually read the headlines first, but …',
        'I think it\'s fake news because …',
        'Before I share a story, I check …'
      ]
    }
  }
  ,
  {
    level: 'B1',
    lesson: '4A',
    title: 'B1 · 4A Rules for success',
    rules: [
      {
        title: 'have to / need to / must',
        text: 'Правила і те, що **необхідно**: вибору немає або це дуже сильна порада. У стверджувальних реченнях мають майже однакове значення.',
        examples: [
          '*You **must** talk to your manager about the problem.*',
          '*We **have to** pay tax on the money we earn.*',
          '*I **need to** get up early to catch my flight.*',
          '*Минуле: We **had to** leave early yesterday.* (не *musted*)'
        ]
      },
      {
        title: 'don\'t have to / needn\'t ≠ mustn\'t',
        text: '**don\'t have to / needn\'t / don\'t need to** — **не обов\'язково**, але можна, якщо хочеш. **mustn\'t** — **не можна**, заборонено.',
        examples: [
          '*You **don\'t have to** finish that report today. Tomorrow will be fine.*',
          '*You **needn\'t** worry too much about that.*',
          '*You **mustn\'t** use your mobile phone on the plane.* (заборонено)'
        ]
      },
      {
        title: 'should / shouldn\'t',
        text: 'Порада: **should** — це гарна ідея, **shouldn\'t** — погана ідея.',
        examples: [
          '*You **should** come to work in smart clothes.*',
          '*You **shouldn\'t** arrive late to meetings.*',
          '***Should** I wear a tie?*'
        ]
      },
      {
        title: 'Форма дієслова',
        text: 'Після **must, should, needn\'t, mustn\'t** — дієслово **без to**. Після **have to, need to** — з to.',
        examples: [
          '*We **must get** there on time.* (не *must to get*)',
          '*You **should ask** Helen.* (не *should to ask*)',
          '*You **have to know** what you want.*'
        ]
      },
      {
        title: 'Лист із порадою (неформальний)',
        text: 'Порядок порад: **Firstly, … Next, … Lastly, …** Сильна порада: **you need to / you have to / make sure**. Пропозиція: **Try to…, Why not try…?, How about…?, Maybe you can…**',
        examples: [
          '*Firstly, you **need to** work out what you really want to do.*',
          '*Why not **try** talking to people? How about **doing** some work experience?*',
          '*Lastly, **make sure** you think carefully. Don\'t be afraid **of** change.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: обери правильне слово',
        intro: 'Як у Grammar Bank: обери правильний варіант.',
        items: [
          { type:'choice', q:'You ___ go running if that\'s not your style.', options:['don\'t have to','need to'], answer:0, explain:'Не обов\'язково → **don\'t have to**.' },
          { type:'choice', q:'But you ___ try to do at least an hour of moderate exercise.', options:['should','don\'t have'], answer:0, explain:'Порада → **should**.' },
          { type:'choice', q:'You ___ eat healthily.', options:['should to','need to'], answer:1, explain:'**need to** eat. Після should — без to.' },
          { type:'choice', q:'You ___ try to plan your meals.', options:['mustn\'t','should'], answer:1, explain:'Порада → **should**.' },
          { type:'choice', q:'You ___ eat lots of sweet snacks. Try fruit instead.', options:['mustn\'t','don\'t have to'], answer:0, explain:'Не варто / не можна → **mustn\'t**.' },
          { type:'choice', q:'You ___ eat more calories than you will use in the day.', options:['shouldn\'t','have to'], answer:0, explain:'Погана ідея → **shouldn\'t**.' },
          { type:'choice', q:'You ___ go to bed early every day, but most of us need 6–8 hours of sleep.', options:['don\'t need to','should'], answer:0, explain:'Не обов\'язково → **don\'t need to**.' },
          { type:'choice', q:'If you want to make changes in your life, you ___ stay positive.', options:['must','don\'t have to'], answer:0, explain:'Необхідно → **must**.' }
        ]
      },
      {
        title: 'Граматика: що це означає?',
        intro: 'Обери значення речення.',
        items: [
          { type:'choice', q:'I have to finish this report by 5 p.m.', options:['It\'s necessary.','It\'s not necessary.'], answer:0, explain:'**have to** = необхідно.' },
          { type:'choice', q:'We needn\'t do this by the end of the day.', options:['It\'s necessary.','It\'s not necessary.'], answer:1, explain:'**needn\'t** = не потрібно.' },
          { type:'choice', q:'You shouldn\'t go out without a coat.', options:['It\'s not necessary.','It\'s not a good idea.'], answer:1, explain:'**shouldn\'t** = погана ідея.' },
          { type:'choice', q:'We don\'t need to go out later.', options:['It\'s not necessary.','It\'s not a good idea.'], answer:0, explain:'**don\'t need to** = не обов\'язково.' },
          { type:'choice', q:'You mustn\'t put your foot on the seat.', options:['It\'s not allowed.','It\'s not necessary.'], answer:0, explain:'**mustn\'t** = не можна.' },
          { type:'choice', q:'You don\'t have to sit there.', options:['It\'s not allowed.','It\'s not necessary.'], answer:1, explain:'**don\'t have to** = не обов\'язково.' }
        ]
      },
      {
        title: 'Граматика: виправ помилку',
        intro: 'Обери слово, яке має бути замість виділеного.',
        items: [
          { type:'choice', q:'You **don\'t have to** go into that room while the paint is drying or you\'ll get paint on you.', options:['needn\'t','mustn\'t','should'], answer:1, explain:'Заборона → **mustn\'t**.' },
          { type:'choice', q:'You **must to** see a doctor if you\'re not feeling well.', options:['should','mustn\'t','don\'t have to'], answer:0, explain:'**should** see — без to.' },
          { type:'choice', q:'It\'s a public holiday tomorrow, so we **mustn\'t** go to work.', options:['don\'t need to','have to','must'], answer:0, explain:'Не обов\'язково → **don\'t need to**.' },
          { type:'choice', q:'You **shouldn\'t** wear a suit if you don\'t want to.', options:['mustn\'t','needn\'t','must'], answer:1, explain:'Не обов\'язково → **needn\'t**.' }
        ]
      },
      {
        title: 'Граматика: порада для вивчення мови',
        intro: 'Допиши модальне дієслово: should, shouldn\'t, have to, don\'t have to, need to, needn\'t, must.',
        items: [
          { type:'gap', q:'It\'s a good idea to practise speaking. → You ___ practise speaking as much as you can.', hint:'порада', answer:['should'], explain:'**should**' },
          { type:'gap', q:'It isn\'t necessary to be 100% correct. → You ___ be 100% correct all the time.', hint:'не обов\'язково', answer:['don\'t have to','don\'t need to','needn\'t','do not have to'], explain:'**don\'t have to / needn\'t**' },
          { type:'gap', q:'It\'s not a good idea to study without a break. → You ___ spend hours studying without a break.', hint:'погана ідея', answer:['shouldn\'t','should not'], explain:'**shouldn\'t**' },
          { type:'gap', q:'It\'s a good idea to study every day. → You ___ study for a short time every day.', hint:'порада', answer:['should'], explain:'**should**' },
          { type:'gap', q:'It\'s necessary to understand how you learn best. → You ___ understand how you learn best.', hint:'необхідно', answer:['need to','have to','must'], explain:'**need to / have to / must**' },
          { type:'gap', q:'It isn\'t necessary to look up every word. → You ___ look up every word in a dictionary.', hint:'не обов\'язково', answer:['don\'t have to','don\'t need to','needn\'t','do not have to'], explain:'**don\'t have to / needn\'t**' }
        ]
      },
      {
        title: 'Лексика: успіх',
        intro: 'Впиши слово: bad loser, carry on, competitive, failure, give up, talented.',
        items: [
          { type:'gap', q:'A project that does not succeed is a f___.', hint:'', answer:['failure'], explain:'**failure**' },
          { type:'gap', q:'If we stop trying, we g___ u___.', hint:'2 слова', answer:['give up'], explain:'**give up**' },
          { type:'gap', q:'When something becomes hard but we don\'t stop, we c___ o___.', hint:'2 слова', answer:['carry on'], explain:'**carry on**' },
          { type:'gap', q:'A person who always tries to win is c___.', hint:'', answer:['competitive'], explain:'**competitive**' },
          { type:'gap', q:'A person who gets angry if they don\'t win is a b___ l___.', hint:'2 слова', answer:['bad loser'], explain:'a **bad loser**' },
          { type:'gap', q:'If you have a natural ability, you are t___.', hint:'', answer:['talented'], explain:'**talented**' }
        ]
      },
      {
        title: 'Лексика: обери слово',
        intro: 'Як у воркбуку: обери правильне слово.',
        items: [
          { type:'choice', q:'I\'m ___ about finishing work on time, so I never work later than 6 p.m.', options:['talented','competitive','strict'], answer:2, explain:'**strict** — суворий до себе.' },
          { type:'choice', q:'I used to take piano lessons, but I ___ them up when I was fourteen.', options:['gave','carried','worked'], answer:0, explain:'**gave up** — кинув.' },
          { type:'choice', q:'I\'m a very bad ___ when I play any kind of game.', options:['failure','loser','success'], answer:1, explain:'a bad **loser**.' },
          { type:'choice', q:'We always work ___, but our manager never thanks us.', options:['hard','talented','competitive'], answer:0, explain:'work **hard**.' },
          { type:'choice', q:'I didn\'t ___ very well in my vocabulary test.', options:['give','carry','do'], answer:2, explain:'**do well** — мати добрий результат.' },
          { type:'choice', q:'If we ___ on working hard, we\'ll get a pay rise.', options:['carry','give','work'], answer:0, explain:'**carry on** — продовжувати.' },
          { type:'choice', q:'Firstly, you need to work ___ what you really want to do.', options:['out','up','on'], answer:0, explain:'**work out** — з\'ясувати.' },
          { type:'choice', q:'How about ___ some work experience?', options:['do','doing','to do'], answer:1, explain:'**How about + -ing**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос повними реченнями. Використовуй have to, need to, must, mustn\'t, should, don\'t have to.',
      questions: [
        'Are you stricter in some areas of your life than others? Can you give examples?',
        'What things do you think you are most talented at?',
        'Were you competitive when you were a child? Are you competitive now?',
        'What successes are you proud of in your life so far?',
        'Give three rules for success: run a marathon / start a business / learn a language fluently / be an online influencer.',
        'A friend has joined a new company and wants a senior job in ten years. What advice would you give her?',
        'What goals do you have for the next ten years? What do you need to do to achieve them?',
        'Your friend is fed up with their job and wants to change careers. Give three pieces of advice (Firstly… Next… Lastly…).'
      ],
      phrases: [
        'If you want to …, you have to / need to …',
        'You mustn\'t give up.',
        'You don\'t have to be the most talented, but you should …',
        'I think the best advice is that she should …',
        'I\'m not sure about that. You needn\'t …',
        'Why not try …? / How about …-ing?'
      ]
    }
  }
  ,
  {
    level: 'B1+',
    lesson: '2B',
    title: 'B1+ · 2B People pleaser',
    rules: [
      {
        title: 'Defining relative clauses — підрядні означальні',
        text: 'Дають **важливу інформацію** про людину, річ, місце чи час. Без них речення незрозуміле.',
        examples: [
          '**who** — люди: *A people pleaser is someone **who** never says no.*',
          '**which** — речі: *I avoid films **which** are too long.*',
          '**where** — місця: *That\'s the café **where** we first met.*',
          '**when** — час: *I remember the day **when** I got my first job.*',
          '**whose** — чий: *I have a friend **whose** dad is a pilot.*'
        ]
      },
      {
        title: 'that замість who / which / when',
        text: 'У defining clauses **that** може замінити **who, which** або **when** (але не whose і зазвичай не where).',
        examples: [
          '*The man **that** lives next door is a chef.*',
          '*Swimming is something **that** always relaxes me.*',
          '❌ *a friend that dad is a pilot* → ✅ *a friend **whose** dad …*'
        ]
      },
      {
        title: 'Коли займенник можна пропустити',
        text: 'Якщо після who / which / that є **свій підмет** (I, you, she…) — займенник можна опустити. Якщо займенник сам є підметом — не можна.',
        examples: [
          '*Tom is a friend **(that)** I met at university.* — є підмет **I** → можна опустити.',
          '*Tom is the friend **who** helped me.* — who = підмет → не можна.',
          '*The restaurant we went to was great.* ✅'
        ]
      },
      {
        title: '-ing і to + інфінітив замість relative clause',
        text: 'Можна скоротити речення.',
        examples: [
          '*We didn\'t see the woman **driving** the car.* = *who was driving*',
          '*The winner is the person **ending up** with the most points.*',
          'Після **the first, the last, the only** і найвищого ступеня — **to + V**:',
          '*He isn\'t the first person **to tell** me that.* = *who has told*',
          '*Cho was the only one **to stay** up late.*'
        ]
      },
      {
        title: 'Як ввічливо відмовити в листі',
        text: 'Порядок: тема як у запрошенні → відмова → причина → альтернатива → ввічливе завершення.',
        examples: [
          '**Відмова:** *I\'m sorry, but I can\'t make Thursday. / I\'m afraid Thursday isn\'t convenient for me.*',
          '**Причина:** *I\'m out of the office all day. / I have something else on.*',
          '**Альтернатива:** *I wonder if we could arrange it for Monday instead? / Would you mind if we put it off until next week?*',
          '**Кінець:** *Best wishes, / Regards,*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: обери займенник',
        intro: 'who, which, where, when чи whose?',
        items: [
          { type:'choice', q:'This is the street ___ I grew up.', options:['which','where','when'], answer:1, explain:'Місце → **where**.' },
          { type:'choice', q:'I have a neighbour ___ dog barks all night.', options:['who','whose','that'], answer:1, explain:'Чий собака → **whose**.' },
          { type:'choice', q:'Do you remember the summer ___ we went to Odesa?', options:['which','who','when'], answer:2, explain:'Час → **when**.' },
          { type:'choice', q:'Marta is someone ___ always avoids arguments.', options:['which','who','whose'], answer:1, explain:'Людина → **who**.' },
          { type:'choice', q:'I always put off jobs ___ I find boring.', options:['who','which','where'], answer:1, explain:'Речі → **which** (або that).' },
          { type:'choice', q:'People ___ say yes to everything often feel tired.', options:['which','that','whose'], answer:1, explain:'**that** = who для людей.' },
          { type:'choice', q:'That\'s the shop ___ sells really good coffee.', options:['where','which','who'], answer:1, explain:'Магазин **продає** → підмет-річ → **which**. (where — якщо далі свій підмет: the shop where I buy coffee)' },
          { type:'choice', q:'He\'s the teacher ___ classes are always fun.', options:['who\'s','whose','who'], answer:1, explain:'Чиї уроки → **whose** (не who\'s = who is).' }
        ]
      },
      {
        title: 'Граматика: що можна пропустити?',
        intro: 'Обери речення, де займенник можна опустити.',
        items: [
          { type:'choice', q:'Де займенник можна пропустити?', options:['The film that we saw was great.','The film that won the prize was great.'], answer:0, explain:'Є підмет **we** → *The film we saw was great.*' },
          { type:'choice', q:'Де займенник можна пропустити?', options:['She\'s the girl who called me.','She\'s the girl who I called.'], answer:1, explain:'Є підмет **I** → *She\'s the girl I called.*' },
          { type:'choice', q:'Де займенник можна пропустити?', options:['The book which I lent you is mine.','The book which is on the table is mine.'], answer:0, explain:'*The book I lent you …*' },
          { type:'choice', q:'Яке речення правильне?', options:['The restaurant we went to was fantastic.','The restaurant when we went to was fantastic.'], answer:0, explain:'Займенник пропущено, бо є підмет **we**.' },
          { type:'choice', q:'Яке речення правильне?', options:['The park that I go running is beautiful.','The park where I go running is beautiful.'], answer:1, explain:'Місце, де щось роблю → **where**.' }
        ]
      },
      {
        title: 'Граматика: -ing чи to + V',
        intro: 'Скороти relative clause.',
        items: [
          { type:'choice', q:'She was the first person ___ the room.', options:['leaving','to leave','left'], answer:1, explain:'Після **the first** → **to + V**.' },
          { type:'choice', q:'Who\'s the man ___ to your mum?', options:['talking','to talk','talks'], answer:0, explain:'= who is talking → **-ing**.' },
          { type:'choice', q:'You\'re not the only one ___ that mistake.', options:['making','to make','made'], answer:1, explain:'Після **the only** → **to + V**.' },
          { type:'choice', q:'Students ___ lots of practice usually do well.', options:['doing','to do','do'], answer:0, explain:'= who do → **doing**.' },
          { type:'choice', q:'Anna was the last person ___ John that night.', options:['seeing','to see','saw'], answer:1, explain:'Після **the last** → **to see**.' }
        ]
      },
      {
        title: 'Граматика: з\'єднай речення',
        intro: 'Напиши пропущений займенник: who, which, where, when або whose.',
        items: [
          { type:'gap', q:'This is the app. It helps me learn Italian. → This is the app ___ helps me learn Italian.', hint:'1 слово', answer:['which','that'], explain:'**which / that**.' },
          { type:'gap', q:'Yusuf is the man. You like his dog. → Yusuf is the man ___ dog you like.', hint:'1 слово', answer:['whose'], explain:'**whose**.' },
          { type:'gap', q:'The woman lives next door. She is an actress. → The woman ___ lives next door is an actress.', hint:'1 слово', answer:['who','that'], explain:'**who / that**.' },
          { type:'gap', q:'Monday is the day. I start my new job then. → Monday is the day ___ I start my new job.', hint:'1 слово', answer:['when','that'], explain:'**when**.' },
          { type:'gap', q:'That\'s the town. I was born there. → That\'s the town ___ I was born.', hint:'1 слово', answer:['where'], explain:'**where**.' },
          { type:'gap', q:'Kateryna is the student. Her essay won a prize. → Kateryna is the student ___ essay won a prize.', hint:'1 слово', answer:['whose'], explain:'**whose**.' }
        ]
      },
      {
        title: 'Лексика: почуття й поведінка',
        intro: 'Обери правильне слово.',
        items: [
          { type:'choice', q:'Oleh was in a really ___ mood. Nobody knew what was wrong.', options:['bad','upset','guilty'], answer:0, explain:'**in a bad mood**.' },
          { type:'choice', q:'It\'s my ___ we\'re late. I forgot the tickets.', options:['guilty','fault','comment'], answer:1, explain:'**It\'s my fault**.' },
          { type:'choice', q:'I don\'t feel ___ at big parties. I prefer small groups.', options:['guilty','comfortable','upset'], answer:1, explain:'**feel comfortable**.' },
          { type:'choice', q:'He didn\'t go out because he didn\'t feel ___ it.', options:['guilty','in a bad mood','like'], answer:2, explain:'**feel like** — мати бажання.' },
          { type:'choice', q:'Can I ask you to ___ me a favour?', options:['make','do','get'], answer:1, explain:'**do a favour**.' },
          { type:'choice', q:'She never ___ negative comments about other people.', options:['makes','says','does'], answer:0, explain:'**make a comment**.' },
          { type:'choice', q:'I ___ upset when my friends forget my birthday.', options:['get','do','make'], answer:0, explain:'**get upset**.' },
          { type:'choice', q:'I feel ___ when I say no to my mum.', options:['guilty','fault','favour'], answer:0, explain:'**feel guilty**.' }
        ]
      },
      {
        title: 'Лексика: впиши слово',
        intro: 'Слова: argument, comment, fault, favour, feel, guilty, mood, upset.',
        items: [
          { type:'gap', q:'If someone makes a negative ___ on my post, I just ignore it.', hint:'1 слово', answer:['comment'], explain:'**make a comment**.' },
          { type:'gap', q:'I don\'t get ___ about small things.', hint:'1 слово', answer:['upset'], explain:'**get upset**.' },
          { type:'gap', q:'Maybe they\'re just in a bad ___ today.', hint:'1 слово', answer:['mood'], explain:'**in a bad mood**.' },
          { type:'gap', q:'If I don\'t ___ like doing something, I don\'t do it.', hint:'1 слово', answer:['feel'], explain:'**feel like**.' },
          { type:'gap', q:'I\'d do anything to avoid an ___!', hint:'1 слово', answer:['argument'], explain:'**avoid an argument**.' },
          { type:'gap', q:'Whenever something goes wrong, I always think it\'s my ___.', hint:'1 слово', answer:['fault'], explain:'**my fault**.' },
          { type:'gap', q:'I always say yes when someone asks me to do them a ___.', hint:'1 слово', answer:['favour'], explain:'**do someone a favour**.' },
          { type:'gap', q:'I don\'t feel ___ saying no — it\'s my time!', hint:'1 слово', answer:['guilty'], explain:'**feel guilty**.' }
        ]
      },
      {
        title: 'Лист-відмова: доповни',
        intro: 'Слова: arrange, convenient, have, make, office, put.',
        items: [
          { type:'gap', q:'I\'m afraid that Tuesday isn\'t ___ for me.', hint:'1 слово', answer:['convenient'], explain:'**isn\'t convenient for me**.' },
          { type:'gap', q:'I\'m out of the ___ all day.', hint:'1 слово', answer:['office'], explain:'**out of the office**.' },
          { type:'gap', q:'I wonder if we could ___ it for Friday instead?', hint:'1 слово', answer:['arrange'], explain:'**arrange it for …**' },
          { type:'gap', q:'Sorry, I can\'t ___ the meeting on Monday.', hint:'1 слово', answer:['make'], explain:'**can\'t make** — не встигну.' },
          { type:'gap', q:'There\'s another meeting which I ___ to go to.', hint:'1 слово', answer:['have'], explain:'**have to go to**.' },
          { type:'gap', q:'Would you mind if we ___ it off until next week?', hint:'1 слово', answer:['put'], explain:'**put off** — перенести.' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос, 1–2 хвилини на питання. Вживай relative clauses (who, which, where, when, whose) і колокації з уроку.',
      questions: [
        'What is a "people pleaser"? Are you one? Give examples.',
        'When you get dressed, do you think about the comments people will make?',
        'Do you get upset when your posts on social media don\'t get many likes?',
        'Do you avoid arguments? What do you do when you disagree with everyone in a group?',
        'Is it easy for you to say no when a friend asks you to do them a favour?',
        'Do you feel guilty when someone near you is in a bad mood?',
        'Finish the sentences about you: "I try to avoid people who …", "I love places where …", "I remember a time when …".',
        'Which tips for saying no would work for you? Which wouldn\'t? Why?',
        'A friend invites you to a party you don\'t want to go to. Say no politely: reason + alternative.'
      ],
      phrases: [
        'I\'m (not) someone who …',
        'I try to avoid people who …',
        'I don\'t feel comfortable …ing …',
        'I feel guilty when …',
        'I\'m happy to … , but …',
        'I\'m sorry, but I can\'t make …',
        'I have something else on.',
        'I wonder if we could … instead?'
      ]
    }
  }
  ,
  {
    level: 'B1',
    lesson: '5B',
    title: 'B1 · 5B Social issues',
    rules: [
      {
        title: 'Reported speech: час «відступає» назад',
        text: 'Після **said / told** дієслово з прямої мови зазвичай переходить **на один час назад**.',
        examples: [
          '*present simple → past simple: \'I always recycle.\' → He said that he always **recycled**.*',
          '*present continuous → past continuous: \'I\'m feeling stressed.\' → He said he **was feeling** stressed.*',
          '*present perfect → past perfect: \'I\'ve passed my exams.\' → She said she **had passed** her exams.*',
          '*past simple → past perfect: \'We saw her.\' → They said they **had seen** her.*',
          '*am / is / are going to → was / were going to · will → would · can → could · have to → had to*'
        ]
      },
      {
        title: 'Займенники теж змінюються',
        text: 'Змінюємо **I / my / we / our** відповідно до того, хто розповідає.',
        examples: [
          '*\'I\'ll go.\' → She said that **she** would go.*',
          '*\'It\'s **my** car.\' → He said that it was **his** car.*',
          '*\'We haven\'t received **your** application.\' → They told her that **they** hadn\'t received **her** application.*'
        ]
      },
      {
        title: 'say чи tell?',
        text: '**tell + кому** (told me / told us / told Matt), без to. **say** — без особи, або **say to + кому**.',
        examples: [
          '*He **told me** that he\'d be late.* (не *told to me*)',
          '*She **said** that she wanted to stay.*',
          '*She **said to me** that she wanted to stay.*'
        ]
      },
      {
        title: 'Онлайн-коментар: проблема і рішення',
        text: 'Проблема: **The problem is that…, The issue is that…, Unfortunately,…** Рішення: **One idea is to…, Another suggestion is to…, It would also be good to…, We could…**',
        examples: [
          '*The problem is that the beach has become polluted.*',
          '*One idea is to organise clean-up projects. We could ask for more rubbish bins.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: допиши reported speech',
        intro: 'Як у Grammar Bank: зміни час і займенники.',
        items: [
          { type:'gap', q:'\'We\'re going to clean the beach.\' → He said that ___ going to clean the beach.', hint:'2 слова', answer:['they were'], explain:'They **were** going to…' },
          { type:'gap', q:'\'I go to the recycling centre every week.\' → He said that ___ to the recycling centre every week.', hint:'2 слова', answer:['he went'], explain:'go → **went**' },
          { type:'gap', q:'\'We\'ve never donated to a charity before.\' → They said that ___ never donated to a charity before.', hint:'2 слова', answer:['they had','they\'d'], explain:'have donated → **had** donated' },
          { type:'gap', q:'\'I\'ve lost my passport.\' → She said that she had lost ___ passport.', hint:'1 слово', answer:['her'], explain:'my → **her**' },
          { type:'gap', q:'\'I\'m feeling a bit stressed.\' → He told me that he ___ feeling a bit stressed.', hint:'1 слово', answer:['was'], explain:'am feeling → **was** feeling' },
          { type:'gap', q:'\'We grew these carrots in our garden.\' → They told us that they had grown the carrots in ___ garden.', hint:'1 слово', answer:['their'], explain:'our → **their**' },
          { type:'gap', q:'\'I can\'t stay long.\' → She said that she ___ stay long.', hint:'1 слово', answer:['couldn\'t','could not'], explain:'can\'t → **couldn\'t**' },
          { type:'gap', q:'\'I have to go to a meeting.\' → She said that she ___ to go to a meeting.', hint:'1 слово', answer:['had'], explain:'have to → **had to**' }
        ]
      },
      {
        title: 'Граматика: обери правильне',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'The organisers said they ___ need our help, so we went home.', options:['don\'t','hadn\'t','didn\'t'], answer:2, explain:'don\'t need → **didn\'t** need.' },
          { type:'choice', q:'Matthew said he ___ to a concert later that evening.', options:['was going','go','is going'], answer:0, explain:'is going → **was going**.' },
          { type:'choice', q:'Annie ___ us that she\'d had a great time.', options:['replied','told','said'], answer:1, explain:'**told us** — tell + особа.' },
          { type:'choice', q:'It\'s 5 p.m. now and Liam said that he ___ at work until 7 p.m.', options:['is','\'s being','\'d be'], answer:2, explain:'will be → **would be**.' },
          { type:'choice', q:'When I called Ben, he said he ___ football in the park.', options:['played','was playing','is playing'], answer:1, explain:'am playing → **was playing**.' },
          { type:'choice', q:'Last year, Lisa said that she ___ to over twenty different countries.', options:['have been','go','had been'], answer:2, explain:'have been → **had been**.' }
        ]
      },
      {
        title: 'Граматика: виправ помилку',
        intro: 'Напиши правильне речення в reported speech.',
        items: [
          { type:'gap', q:'\'Recycling waste is very important to me.\' → She told to me that recycling waste was very important to her.', hint:'told …', answer:['She told me that recycling waste was very important to her.'], explain:'**told me** — без to.' },
          { type:'gap', q:'\'I\'m going to meet a group of activists.\' → He told me that he met a group of activists.', hint:'going to', answer:['He told me that he was going to meet a group of activists.'], explain:'**was going to meet**' },
          { type:'gap', q:'\'Maja called me.\' → He said that Maja has called him.', hint:'past perfect', answer:['He said that Maja had called him.'], explain:'**had called**' },
          { type:'gap', q:'\'We\'ll meet you.\' → They told us that they will meet us.', hint:'would', answer:['They told us that they would meet us.'], explain:'**would meet**' },
          { type:'gap', q:'\'I\'ll see you at the party, Matt.\' → She told Matt that she will see him at the party.', hint:'would', answer:['She told Matt that she would see him at the party.'], explain:'**would see**' },
          { type:'gap', q:'\'I can collect the documents.\' → She told to her manager that she could collect the documents.', hint:'told …', answer:['She told her manager that she could collect the documents.'], explain:'**told her manager** — без to.' }
        ]
      },
      {
        title: 'Лексика: соціальні проблеми',
        intro: 'Впиши слово: activists, campaign, charity, collect, donate, levels, pollution, recycle, waste.',
        items: [
          { type:'gap', q:'Big companies should ___ money to protect the environment.', hint:'', answer:['donate'], explain:'**donate** money' },
          { type:'gap', q:'It\'s important that ___ campaign for social change.', hint:'', answer:['activists'], explain:'**activists**' },
          { type:'gap', q:'I admire people who ___ money for charity.', hint:'', answer:['collect'], explain:'**collect** money' },
          { type:'gap', q:'There should be a law that makes people ___ their waste.', hint:'', answer:['recycle'], explain:'**recycle** their waste' },
          { type:'gap', q:'There are high levels of ___ because we buy too many things.', hint:'', answer:['pollution'], explain:'levels of **pollution**' },
          { type:'gap', q:'We need to organise a ___ to stop people dropping rubbish.', hint:'', answer:['campaign'], explain:'a **campaign**' },
          { type:'gap', q:'I give £10 to a local ___ each month.', hint:'', answer:['charity'], explain:'**charity**' },
          { type:'gap', q:'Schoolchildren removed ___ from the beach.', hint:'', answer:['waste','rubbish'], explain:'**waste**' }
        ]
      },
      {
        title: 'Лексика: довкілля',
        intro: 'Як у Vocabulary Bank: обери правильне.',
        items: [
          { type:'choice', q:'By 2070, there will probably be no oil, but there will be other ___.', options:['climate change','factory smoke','natural resources'], answer:2, explain:'**natural resources**' },
          { type:'choice', q:'The terrible forest fires in California are an example of a ___.', options:['natural resource','natural disaster','rainforest'], answer:1, explain:'**natural disaster**' },
          { type:'choice', q:'Many natural disasters are happening because of ___.', options:['rubbish','public transport','climate change'], answer:2, explain:'**climate change**' },
          { type:'choice', q:'One example of air pollution is ___.', options:['natural resources','factory smoke','rainforests'], answer:1, explain:'**factory smoke**' },
          { type:'choice', q:'The environment is cleaner when people pick up their ___.', options:['factory smoke','public transport','rubbish'], answer:2, explain:'**rubbish**' },
          { type:'choice', q:'I was late because I spent half an hour in a ___.', options:['traffic jam','climate change','public transport'], answer:0, explain:'**traffic jam**' },
          { type:'choice', q:'Let\'s take public ___ rather than drive.', options:['transport','traffic','smoke'], answer:0, explain:'**public transport**' }
        ]
      },
      {
        title: 'Повторення уроку: онлайн-коментар',
        intro: 'Проблема чи рішення? Обери правильну фразу.',
        items: [
          { type:'choice', q:'___ the beach has become polluted.', options:['The problem is that','One idea is to'], answer:0, explain:'Проблема: **The problem is that…**' },
          { type:'choice', q:'___ organise groups of young people to clean the beach.', options:['Unfortunately,','One idea is to'], answer:1, explain:'Рішення: **One idea is to…**' },
          { type:'choice', q:'Another suggestion ___ ask the local government for more rubbish bins.', options:['is to','is that'], answer:0, explain:'**Another suggestion is to** + дієслово.' },
          { type:'choice', q:'It would also be good ___ a recycling project.', options:['to start','starting'], answer:0, explain:'**It would also be good to** + дієслово.' },
          { type:'choice', q:'___, people leave a lot of plastic and cans.', options:['Unfortunately','We could'], answer:0, explain:'**Unfortunately** — вводить проблему.' },
          { type:'choice', q:'___ build a skatepark for teenagers.', options:['We could','The issue is'], answer:0, explain:'**We could** + дієслово — рішення.' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос повними реченнями. Для переказу використовуй said / told me that…',
      questions: [
        'What problems are there in your town or city? What changes could improve them?',
        'Do you have problems with rubbish, traffic jams or pollution where you live?',
        'Do you recycle? What do you recycle?',
        'Have you ever donated money or collected money for charity?',
        'Do you know any young activists or campaigns in the news?',
        'What community projects happen where you live? What projects are needed?',
        'Plan a campaign: what is the issue, what is your goal, who will help you?',
        'Report a conversation you had this week: My friend told me that … / She said that …'
      ],
      phrases: [
        'The problem is that …',
        'Unfortunately, …',
        'One idea is to …',
        'It would also be good to …',
        'I agree that big companies should …',
        'My friend told me that he was going to …'
      ]
    }
  }
  ,
  {
    level: 'B1+',
    lesson: '2C',
    title: 'B1+ · 2C That\'s annoying!',
    rules: [
      {
        title: 'Фрази: що мене дратує',
        text: 'Після цих фраз часто йде **when + речення**.',
        examples: [
          '**I can\'t stand it / I can\'t bear it** *when people are late.*',
          '**It really annoys me / It gets on my nerves** *when the bus doesn\'t come.*',
          '**It bugs me / It drives me crazy (nuts, mad)** *when …* — розмовні.',
          '**Don\'t get me started on** *people who never say thank you!*',
          'Не забувай **it**: ❌ *I can\'t stand when …* → ✅ *I can\'t stand **it** when …*'
        ]
      },
      {
        title: 'Замість when: relative clause або -ing',
        text: 'Можна одразу назвати людей чи дію.',
        examples: [
          '*Children **who** misbehave in restaurants really bug me.*',
          '*I can\'t stand people **shortening** my name.*',
          '*It gets on my nerves **— people talking** in the cinema.*'
        ]
      },
      {
        title: 'always / constantly / forever + continuous',
        text: '**Present (або past) continuous** з **always, constantly, continually, forever** — про звичку, яка дратує.',
        examples: [
          '*You\'re **always losing** your keys!*',
          '*My dad\'s **forever complaining** about the noise.*',
          '*Our old car **was continually breaking** down.*',
          'Іноді — позитивно: *Babies are so cute. They\'re **constantly laughing**!*'
        ]
      },
      {
        title: 'Як відреагувати',
        text: 'Погодитися чи ні.',
        examples: [
          '**Згоден:** *Yes, so annoying! / Yes, that annoys me, too. / Yes, I hate that, too. / That gets on my nerves, too.*',
          '**Не згоден:** *I don\'t mind that. / That doesn\'t bother me.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Лексика: pet hates',
        intro: 'Обери правильне слово.',
        items: [
          { type:'choice', q:'If you want to buy tickets, you\'ll need to ___ the queue over there.', options:['join','jump','lift'], answer:0, explain:'**join the queue** — стати в чергу.' },
          { type:'choice', q:'It\'s so rude when people ___ the queue!', options:['join','jump','get'], answer:1, explain:'**jump the queue** — пролізти без черги.' },
          { type:'choice', q:'Why do some people ___ litter in the park?', options:['drop','lift','behave'], answer:0, explain:'**drop litter**.' },
          { type:'choice', q:'I hate it when people stand in the doorway and don\'t get out of my ___.', options:['road','way','path'], answer:1, explain:'**get out of the way**.' },
          { type:'choice', q:'You need to get up earlier. You\'re always in a ___ in the morning.', options:['rush','problem','queue'], answer:0, explain:'**in a rush / in a hurry**.' },
          { type:'choice', q:'So many people just ___ the public announcements.', options:['hear','ignore','reply'], answer:1, explain:'**ignore** — не звертати уваги.' },
          { type:'choice', q:'The children behaved really ___ at the party — I was proud of them.', options:['well','rude','good'], answer:0, explain:'**behave well / badly** — прислівник.' },
          { type:'choice', q:'Max is always ___ with someone on the phone. So loud!', options:['annoying','arguing','reacting'], answer:1, explain:'**argue with someone**.' },
          { type:'choice', q:'Someone fell over, but nobody ___ to the situation.', options:['reacted','replied','ignored'], answer:0, explain:'**react to a situation**.' }
        ]
      },
      {
        title: 'Лексика: впиши слово',
        intro: 'Слова: hurry, way, jump, badly, react, rude.',
        items: [
          { type:'gap', q:'I hate it when I\'m in a ___ and people walk really slowly.', hint:'1 слово', answer:['hurry'], explain:'**in a hurry**.' },
          { type:'gap', q:'Tourists with selfie sticks always get in the ___.', hint:'1 слово', answer:['way'], explain:'**get in the way**.' },
          { type:'gap', q:'It bugs me when people ___ the queue at the bus stop.', hint:'1 слово', answer:['jump'], explain:'**jump the queue**.' },
          { type:'gap', q:'I can\'t stand it when children behave ___ in restaurants.', hint:'1 слово', answer:['badly'], explain:'**behave badly**.' },
          { type:'gap', q:'… and their parents don\'t ___ at all!', hint:'1 слово', answer:['react'], explain:'**react** — реагувати.' },
          { type:'gap', q:'Talking on the phone during a film is so ___.', hint:'грубо', answer:['rude'], explain:'**rude**.' }
        ]
      },
      {
        title: 'Фрази: що мене дратує',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'I can\'t ___ it when people eat with their mouths open.', options:['stand','annoy','mind'], answer:0, explain:'**I can\'t stand it when …**' },
          { type:'choice', q:'It really gets ___ my nerves.', options:['in','on','at'], answer:1, explain:'**get on my nerves**.' },
          { type:'choice', q:'Loud phone calls on the bus ___ me crazy!', options:['make','drive','get'], answer:1, explain:'**drive me crazy**.' },
          { type:'choice', q:'And don\'t get me ___ on people who leave dirty dishes!', options:['started','starting','start'], answer:0, explain:'**Don\'t get me started on …**' },
          { type:'choice', q:'— People who chew gum loudly! — Yes, ___ annoying!', options:['so','such','too'], answer:0, explain:'**So annoying!**' },
          { type:'choice', q:'— Noisy neighbours? — Oh, that doesn\'t ___ me.', options:['bother','mind','stand'], answer:0, explain:'**That doesn\'t bother me.**' },
          { type:'choice', q:'Which sentence is correct?', options:['I can\'t bear when the train is late.','I can\'t bear it when the train is late.'], answer:1, explain:'Потрібне **it**.' },
          { type:'choice', q:'Which is informal?', options:['It really annoys me.','It bugs me.'], answer:1, explain:'**It bugs me / It drives me nuts** — розмовні.' }
        ]
      },
      {
        title: 'Граматика: always / constantly / forever',
        intro: 'Обери форму, яка показує роздратування.',
        items: [
          { type:'choice', q:'My flatmate ___ his dirty dishes in the sink!', options:['always leaves','is always leaving'], answer:1, explain:'Дратує → **is always leaving**.' },
          { type:'choice', q:'You ___ my charger without asking!', options:['are constantly taking','constantly take are'], answer:0, explain:'**are constantly taking**.' },
          { type:'choice', q:'My old laptop ___ down. I was so happy to get a new one.', options:['was continually breaking','is continually breaking'], answer:0, explain:'Минуле → **was continually breaking**.' },
          { type:'choice', q:'Oh no, I\'ve lost my earring again! I\'m ___ that.', options:['usually doing','always doing'], answer:1, explain:'**always** + continuous (не usually).' },
          { type:'choice', q:'This light ___. It\'s so annoying!', options:['is constantly buzzing','constantly is buzz'], answer:0, explain:'**is constantly buzzing**.' }
        ]
      },
      {
        title: 'Граматика: виправ помилку',
        intro: 'Напиши правильне слово.',
        items: [
          { type:'gap', q:'It gets ___ nerves when people play loud music. (виправ: It gets my nerves)', hint:'2 слова', answer:['on my'], explain:'**gets on my nerves**.' },
          { type:'gap', q:'The guy next door is continually ___ along to his favourite songs.', hint:'sing', answer:['singing'], explain:'**is continually singing**.' },
          { type:'gap', q:'This noise ___ me mad. (не is drives)', hint:'drive', answer:['drives'], explain:'**drives me mad**.' },
          { type:'gap', q:'— It\'s constantly buzzing. — It doesn\'t ___ me. I\'ve stopped noticing.', hint:'1 слово', answer:['bother'], explain:'**It doesn\'t bother me.**' },
          { type:'gap', q:'My brother is ___ complaining about his job.', hint:'вічно', answer:['forever','always','constantly'], explain:'**forever / always / constantly**.' },
          { type:'gap', q:'And don\'t ___ me started on broken zips!', hint:'1 слово', answer:['get'], explain:'**Don\'t get me started on …**' }
        ]
      },
      {
        title: 'Діалог: доповни',
        intro: 'Слова: bear, bugs, checking, crazy, forever, it, nerves, so.',
        items: [
          { type:'gap', q:'A: I can\'t ___ it when I\'m with a friend and they keep looking at their phone.', hint:'1 слово', answer:['bear','stand'], explain:'**I can\'t bear it when …**' },
          { type:'gap', q:'B: Yes, it really ___ me, too.', hint:'1 слово', answer:['bugs','annoys'], explain:'**It bugs me**.' },
          { type:'gap', q:'B: Last night my friend was constantly ___ her messages.', hint:'1 слово', answer:['checking'], explain:'**was constantly checking**.' },
          { type:'gap', q:'A: That\'s ___ annoying!', hint:'1 слово', answer:['so'], explain:'**So annoying!**' },
          { type:'gap', q:'A: And it drives me ___ when people photograph their food at dinner.', hint:'1 слово', answer:['crazy','mad','nuts'], explain:'**drives me crazy**.' },
          { type:'gap', q:'B: My friend\'s ___ posting photos of her meals.', hint:'вічно', answer:['forever','always','constantly'], explain:'**She\'s forever posting …**' },
          { type:'gap', q:'B: It really gets on my ___!', hint:'1 слово', answer:['nerves'], explain:'**gets on my nerves**.' },
          { type:'gap', q:'A: I can\'t stand ___, either.', hint:'1 слово', answer:['it','that'], explain:'**I can\'t stand it**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос, 1–2 хвилини на питання. Вживай фрази з уроку й always / constantly / forever + -ing.',
      questions: [
        'What\'s your biggest pet hate about people\'s behaviour in public?',
        'What annoys you about people on public transport?',
        'Talk about three things that annoy you on social media.',
        'What gets on your nerves in a cinema or a restaurant?',
        'Have you ever had a neighbour or flatmate who was always doing something annoying? What was it?',
        'What annoys you on online video calls?',
        'What bad habits do you have that might annoy other people?',
        'Which "pet hates" don\'t bother you at all? Why not?'
      ],
      phrases: [
        'I can\'t stand it when …',
        'It really gets on my nerves when …',
        'It drives me crazy when …',
        'Don\'t get me started on …!',
        'He\'s always / forever …ing …',
        'Yes, so annoying! / That annoys me, too.',
        'I don\'t mind that. / That doesn\'t bother me.'
      ]
    }
  }
  ,
  {
    level: 'B1',
    lesson: '3C',
    title: 'B1 · 3C Study abroad',
    rules: [
      {
        title: 'Непрямі запитання (indirect questions)',
        text: 'Щоб запитати **ввічливо**, починаємо з фрази: **Could you tell me…? Can you tell me…? Do you know…? I\'d like to know… Can I ask…?**',
        examples: [
          '*Where is the swimming pool? → **Can you tell me** where the swimming pool is?*',
          '*What time does the gym close? → **I\'d like to know** what time the gym closes.*'
        ]
      },
      {
        title: 'Порядок слів як у ствердженні',
        text: 'Після вступної фрази — **підмет + дієслово**, як у звичайному реченні. **Без do / does / did** і без інверсії.',
        examples: [
          '*Can you tell me what time the train **leaves**?* (не *does the train leave*)',
          '*Do you know when the shops **open**?* (не *when do the shops open*)',
          '*Could you tell me where the sports centre **is**?* (не *where is the sports centre*)'
        ]
      },
      {
        title: 'Yes/No питання → if / whether',
        text: 'Якщо пряме питання починається з **Is / Do / Can…**, у непрямому вживаємо **if** або **whether**.',
        examples: [
          '*Do I need a visa? → Can you tell me **if I need** a visa?*',
          '*Is there free wifi? → I\'d like to know **whether there is** free wifi.*',
          '*Can I use the gym? → Could you tell me **if I can** use the gym?*'
        ]
      },
      {
        title: 'Типові помилки',
        text: '**tell me**, а не *tell to me*. **I\'d like to know**, а не *I\'d like know*. **Can you tell me**, а не *Can you telling me*.',
        examples: [
          '*Could you tell **me** if this is the way to the employment office?*',
          '*I\'d like **to know** what time the flight arrives.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: обери правильне питання',
        intro: 'Обери правильний варіант непрямого питання.',
        items: [
          { type:'choice', q:'Which question is correct?', options:['Could you tell me where is the sports centre?','Could you tell me where the sports centre is?'], answer:1, explain:'Порядок як у ствердженні: where the sports centre **is**.' },
          { type:'choice', q:'Which question is correct?', options:['Do you know what time the library opens?','Do you know what time does the library open?'], answer:0, explain:'Без does: what time the library **opens**.' },
          { type:'choice', q:'Which question is correct?', options:['I\'d like to know if the accommodation is near the beach.','I\'d like to know if is the accommodation near the beach.'], answer:0, explain:'if + **підмет + дієслово**.' },
          { type:'choice', q:'Which question is correct?', options:['Can you tell me do I need a visa?','Can you tell me if I need a visa?'], answer:1, explain:'Yes/No → **if** I need.' },
          { type:'choice', q:'Which question is correct?', options:['Do you know whether is the cinema open?','Do you know whether the cinema is open?'], answer:1, explain:'whether **the cinema is** open.' },
          { type:'choice', q:'Which question is correct?', options:['Can I ask if you know what time the gallery opens?','Can I ask if do you know what time the gallery opens?'], answer:0, explain:'Правильно: Can I ask if **you know**…' }
        ]
      },
      {
        title: 'Граматика: зроби питання ввічливим',
        intro: 'Перепиши питання як непряме. Використай фразу в дужках.',
        items: [
          { type:'gap', q:'Where is the swimming pool? → ___', hint:'Can you tell me…', answer:['Can you tell me where the swimming pool is?'], explain:'Can you tell me where the swimming pool **is**?' },
          { type:'gap', q:'What time does the accommodation office close? → ___', hint:'I\'d like to know…', answer:['I\'d like to know what time the accommodation office closes.','I would like to know what time the accommodation office closes.'], explain:'…what time the accommodation office **closes**.' },
          { type:'gap', q:'What time does the bus leave? → ___', hint:'Can I ask…', answer:['Can I ask what time the bus leaves?'], explain:'Can I ask what time the bus **leaves**?' },
          { type:'gap', q:'Is there free wifi? → ___', hint:'I\'d like to know whether…', answer:['I\'d like to know whether there is free wifi.','I\'d like to know whether there\'s free wifi.','I would like to know whether there is free wifi.'], explain:'…whether **there is** free wifi.' },
          { type:'gap', q:'Can I use the gym? → ___', hint:'Could you tell me if…', answer:['Could you tell me if I can use the gym?'], explain:'…if **I can** use the gym?' },
          { type:'gap', q:'Do I need a visa? → ___', hint:'Do you know if…', answer:['Do you know if I need a visa?'], explain:'…if **I need** a visa?' },
          { type:'gap', q:'Where is the university campus? → ___', hint:'Can you tell me…', answer:['Can you tell me where the university campus is?'], explain:'…where the university campus **is**?' },
          { type:'gap', q:'How can I apply for a job? → ___', hint:'I\'d like to know how…', answer:['I\'d like to know how I can apply for a job.','I would like to know how I can apply for a job.'], explain:'…how **I can** apply for a job.' }
        ]
      },
      {
        title: 'Граматика: розстав слова в правильному порядку',
        intro: 'Напиши питання повністю. Розділові знаки можна не ставити.',
        items: [
          { type:'gap', q:'you / know / I / where / do / find / can — the tourist information office?', hint:'Do you…', answer:['Do you know where I can find the tourist information office?','Do / you / know / where / I / can / find'], explain:'**Do / you / know / where / I / can / find** the tourist information office?' },
          { type:'gap', q:'you / tell / is / me / far / how / it / could — to the airport from here?', hint:'Could you…', answer:['Could you tell me how far it is to the airport from here?','Could / you / tell / me / how / far / it / is'], explain:'**Could / you / tell / me / how / far / it / is** to the airport from here?' },
          { type:'gap', q:'you / tell / is / can / market / me / the / where', hint:'Can you…', answer:['Can you tell me where the market is?','Can / you / tell / me / where / the / market / is'], explain:'**Can / you / tell / me / where / the / market / is?**' },
          { type:'gap', q:'know / you / whether / can / do / I — use these facilities?', hint:'Do you…', answer:['Do you know whether I can use these facilities?','Do / you / know / whether / I / can'], explain:'**Do / you / know / whether / I / can** use these facilities?' }
        ]
      },
      {
        title: 'Граматика: виправ помилку',
        intro: 'Напиши правильне питання.',
        items: [
          { type:'gap', q:'Could you tell to me if this is the way to the employment office?', hint:'', answer:['Could you tell me if this is the way to the employment office?'], explain:'tell **me** — без to.' },
          { type:'gap', q:'I\'d like to know if do I need my student card.', hint:'', answer:['I\'d like to know if I need my student card.','I would like to know if I need my student card.'], explain:'if **I need** — без do.' },
          { type:'gap', q:'Can you telling me where the nearest petrol station is?', hint:'', answer:['Can you tell me where the nearest petrol station is?'], explain:'Can you **tell** me…' },
          { type:'gap', q:'I\'d like know what time the flight arrives.', hint:'', answer:['I\'d like to know what time the flight arrives.','I would like to know what time the flight arrives.'], explain:'I\'d like **to know**.' }
        ]
      },
      {
        title: 'Лексика: зручності в університеті',
        intro: 'Впиши слово: campus, employment, gym, halls, language, library, sports, study, theatres.',
        items: [
          { type:'gap', q:'Our university ___ sits on the south side of the city.', hint:'', answer:['campus'], explain:'**campus**' },
          { type:'gap', q:'There is a large ___ with all the usual books and computers.', hint:'', answer:['library'], explain:'**library**' },
          { type:'gap', q:'There are several ___ areas for students to work quietly.', hint:'', answer:['study'], explain:'**study** areas' },
          { type:'gap', q:'The staff in the ___ office help students find work.', hint:'', answer:['employment'], explain:'**employment** office' },
          { type:'gap', q:'Our university has ___ of residence for first-year students.', hint:'', answer:['halls'], explain:'**halls** of residence' },
          { type:'gap', q:'There is also a ___ centre with exercise classes.', hint:'', answer:['sports'], explain:'**sports** centre' },
          { type:'gap', q:'…and a ___ with running machines and weights.', hint:'', answer:['gym'], explain:'**gym**' },
          { type:'gap', q:'There are several ___ schools where students can take extra English lessons.', hint:'', answer:['language'], explain:'**language** schools' }
        ]
      },
      {
        title: 'Лексика: місця в місті',
        intro: 'Куди підеш? Обери місце.',
        items: [
          { type:'choice', q:'to find a taxi', options:['taxi rank','car rental office','cycle lane'], answer:0, explain:'**taxi rank**' },
          { type:'choice', q:'to hire a car', options:['petrol station','car rental office','garage'], answer:1, explain:'**car rental office**' },
          { type:'choice', q:'to buy medicines', options:['doctor\'s surgery','chemist','guesthouse'], answer:1, explain:'**chemist** (UK) / pharmacy (US)' },
          { type:'choice', q:'to see a doctor', options:['doctor\'s surgery','police station','stadium'], answer:0, explain:'**doctor\'s surgery**' },
          { type:'choice', q:'to report a crime', options:['town square','police station','museum'], answer:1, explain:'**police station**' },
          { type:'choice', q:'to stay for a night', options:['guesthouse','shopping mall','theatre'], answer:0, explain:'**guesthouse**' },
          { type:'choice', q:'to buy fuel for your car', options:['petrol station','taxi rank','bus station'], answer:0, explain:'**petrol station**' },
          { type:'choice', q:'to ride your bike safely', options:['cycle lane','town square','stadium'], answer:0, explain:'**cycle lane**' },
          { type:'choice', q:'to watch a sports event', options:['theatre','stadium','museum'], answer:1, explain:'**stadium**' },
          { type:'choice', q:'to find information about the city', options:['tourist information centre','employment office','library'], answer:0, explain:'**tourist information centre**' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос. У рольових ситуаціях став тільки непрямі (ввічливі) запитання.',
      questions: [
        'Have you ever worked or studied abroad? Would you like to? Why / why not?',
        'Where would you choose to go to study or work? Why?',
        'What are the advantages and disadvantages of studying in another country?',
        'When was the last time you went to a stadium, a shopping mall or a police station? Why did you go there?',
        'What facilities are there in your town? What is missing?',
        'Roleplay: you are at a language school. Ask politely: how many hours you study a day, if you get a certificate, if there is free wifi.',
        'Roleplay: you are at a sports centre. Ask politely about opening times, prices and the swimming pool.',
        'Give a friend advice about where to study English: in your country or abroad?'
      ],
      phrases: [
        'Could you tell me where …?',
        'Do you know if / whether …?',
        'I\'d like to know how much …',
        'Can I ask what time …?',
        'Can you tell me if I need …?',
        'Is there a … near here?'
      ]
    }
  }
  ,
  {
    "level": "B1",
    "lesson": "1A",
    "title": "B1 · 1A Who are you?",
    "rules": [
      {
        "title": "Present simple",
        "text": "Факти, загальні істини, звички та розпорядок.",
        "examples": [
          "*My parents **live** back home in Poland.*",
          "*We **usually cook** together in the evening.*",
          "*She **doesn't work** at weekends.*"
        ]
      },
      {
        "title": "Present continuous",
        "text": "Дія **зараз** або **тимчасова** ситуація навколо теперішнього часу: now, at the moment, currently, this month.",
        "examples": [
          "*I**'m studying** design and I love it!*",
          "*I**'m living** with a few people from my course **at the moment**.*",
          "***Are** you **living** with your parents at the moment?*"
        ]
      },
      {
        "title": "State verbs",
        "text": "Дієслова стану (думки, почуття, відчуття) зазвичай **не вживаються** в continuous: be, believe, belong, forget, hate, know, like, love, mean, need, prefer, remember, seem, understand.",
        "examples": [
          "*I **know** the answer.* (не *I'm knowing*)",
          "*She **loves** her job.* (не *She's loving*)",
          "*Do you **understand**?*"
        ]
      },
      {
        "title": "Прислівники частотності",
        "text": "always, usually, often, sometimes, occasionally, rarely, hardly ever, never. Стоять **перед основним дієсловом**, але **після be**. Вирази (every day, once in a while, twice a week) — на початку або в кінці речення.",
        "examples": [
          "*I **often** study in the evenings.*",
          "*I'm **not usually** late.*",
          "*We work together **every day**.*",
          "***Once in a while** he sends flowers.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: present simple чи continuous?",
        "intro": "Обери правильну форму.",
        "items": [
          {
            "type": "choice",
            "q": "___ with your parents at the moment?",
            "options": [
              "Are you living",
              "Do you live"
            ],
            "answer": 0,
            "explain": "Тимчасово, at the moment → **Are you living**."
          },
          {
            "type": "choice",
            "q": "___ how to cook?",
            "options": [
              "Does your partner know",
              "Is your partner knowing"
            ],
            "answer": 0,
            "explain": "**know** — state verb, без -ing."
          },
          {
            "type": "choice",
            "q": "What song ___ to? I've never heard it before.",
            "options": [
              "are you listening",
              "do you listen"
            ],
            "answer": 0,
            "explain": "Зараз → **are you listening**."
          },
          {
            "type": "choice",
            "q": "How often ___ your family?",
            "options": [
              "do you see",
              "are you seeing"
            ],
            "answer": 0,
            "explain": "Як часто → звичка → **do you see**."
          },
          {
            "type": "choice",
            "q": "This month I ___ to finish this new project.",
            "options": [
              "'m trying",
              "try"
            ],
            "answer": 0,
            "explain": "this month — тимчасово → **'m trying**."
          },
          {
            "type": "choice",
            "q": "When we go to Rome, we usually ___ with my sister.",
            "options": [
              "stay",
              "are staying"
            ],
            "answer": 0,
            "explain": "usually → звичка → **stay**."
          },
          {
            "type": "choice",
            "q": "I ___ what you mean.",
            "options": [
              "understand",
              "'m understanding"
            ],
            "answer": 0,
            "explain": "**understand** — state verb."
          },
          {
            "type": "choice",
            "q": "Jo is very busy at work ___.",
            "options": [
              "at the moment",
              "every day"
            ],
            "answer": 0,
            "explain": "Present continuous + **at the moment**."
          }
        ]
      },
      {
        "title": "Граматика: де стоїть прислівник?",
        "intro": "Обери правильне речення.",
        "items": [
          {
            "type": "choice",
            "q": "Which is correct?",
            "options": [
              "Our manager usually deals with problems.",
              "Our manager deals usually with problems."
            ],
            "answer": 0,
            "explain": "Перед основним дієсловом: **usually deals**."
          },
          {
            "type": "choice",
            "q": "Which is correct?",
            "options": [
              "I'm always late on Mondays.",
              "I always am late on Mondays."
            ],
            "answer": 0,
            "explain": "Після be: **I'm always**."
          },
          {
            "type": "choice",
            "q": "Which is correct?",
            "options": [
              "I get up early every day.",
              "I every day get up early."
            ],
            "answer": 0,
            "explain": "Вираз частотності — в кінці: **every day**."
          },
          {
            "type": "choice",
            "q": "Which is correct?",
            "options": [
              "I never work late at night.",
              "Never I work late at night."
            ],
            "answer": 0,
            "explain": "never не ставимо на початок."
          },
          {
            "type": "choice",
            "q": "Which is correct?",
            "options": [
              "We rarely see each other.",
              "We see rarely each other."
            ],
            "answer": 0,
            "explain": "**rarely** — перед дієсловом."
          },
          {
            "type": "choice",
            "q": "Which is correct?",
            "options": [
              "I hardly ever eat out.",
              "I eat hardly ever out."
            ],
            "answer": 0,
            "explain": "**hardly ever** — перед дієсловом."
          }
        ]
      },
      {
        "title": "Граматика: розкрий дужки",
        "intro": "Напиши дієслово в present simple або present continuous.",
        "items": [
          {
            "type": "gap",
            "q": "I ___ design at university and I love it! (study)",
            "hint": "зараз, тимчасово",
            "answer": [
              "'m studying",
              "am studying"
            ],
            "explain": "I**'m studying**…"
          },
          {
            "type": "gap",
            "q": "My parents ___ in Poland. (live)",
            "hint": "факт",
            "answer": [
              "live"
            ],
            "explain": "My parents **live**…"
          },
          {
            "type": "gap",
            "q": "We usually ___ together in the evening. (cook)",
            "hint": "звичка",
            "answer": [
              "cook"
            ],
            "explain": "usually **cook**"
          },
          {
            "type": "gap",
            "q": "Jo ___ very hard this month. (work)",
            "hint": "тимчасово",
            "answer": [
              "is working",
              "'s working"
            ],
            "explain": "**is working** this month"
          },
          {
            "type": "gap",
            "q": "She ___ her grandmother very much. (admire)",
            "hint": "state verb",
            "answer": [
              "admires"
            ],
            "explain": "**admires** — state verb"
          },
          {
            "type": "gap",
            "q": "___ your grandparents often? (you / visit)",
            "hint": "запитання, звичка",
            "answer": [
              "Do you visit"
            ],
            "explain": "**Do you visit**…?"
          }
        ]
      },
      {
        "title": "Лексика: люди та стосунки",
        "intro": "Обери правильне слово.",
        "items": [
          {
            "type": "choice",
            "q": "I get ___ well with my teammates.",
            "options": [
              "on",
              "up",
              "after"
            ],
            "answer": 0,
            "explain": "**get on well with** — добре ладнати."
          },
          {
            "type": "choice",
            "q": "I really respect my manager. I look ___ to her.",
            "options": [
              "up",
              "after",
              "on"
            ],
            "answer": 0,
            "explain": "**look up to** — поважати."
          },
          {
            "type": "choice",
            "q": "I like to stay in ___ with my parents by video call.",
            "options": [
              "touch",
              "contact with",
              "call"
            ],
            "answer": 0,
            "explain": "**stay in touch with**."
          },
          {
            "type": "choice",
            "q": "My daughter is very similar to my mother. She takes ___ her.",
            "options": [
              "after",
              "up",
              "on"
            ],
            "answer": 0,
            "explain": "**take after** — бути схожим на родича."
          },
          {
            "type": "choice",
            "q": "I play football and I'm friends with all my ___.",
            "options": [
              "teammates",
              "colleagues",
              "grandparents"
            ],
            "answer": 0,
            "explain": "**teammates** — товариші по команді."
          },
          {
            "type": "choice",
            "q": "At work I'm friendly with most of my ___.",
            "options": [
              "colleagues",
              "teammates",
              "partners"
            ],
            "answer": 0,
            "explain": "**colleagues** — колеги."
          }
        ]
      },
      {
        "title": "Лексика: риси характеру",
        "intro": "Впиши прикметник: bossy, easy-going, generous, noisy, patient, polite, reliable, rude, tidy.",
        "items": [
          {
            "type": "gap",
            "q": "My parents are pretty ___ and relaxed. They don't mind if I stay out late.",
            "hint": "",
            "answer": [
              "easy-going"
            ],
            "explain": "**easy-going**"
          },
          {
            "type": "gap",
            "q": "It's very ___ of him to donate so much money.",
            "hint": "",
            "answer": [
              "generous"
            ],
            "explain": "**generous**"
          },
          {
            "type": "gap",
            "q": "Jack never says please or thank you. He's so ___!",
            "hint": "",
            "answer": [
              "rude"
            ],
            "explain": "**rude**"
          },
          {
            "type": "gap",
            "q": "I'm not very ___. I hate waiting for things.",
            "hint": "",
            "answer": [
              "patient"
            ],
            "explain": "**patient**"
          },
          {
            "type": "gap",
            "q": "My brother is really messy and I'm very ___.",
            "hint": "",
            "answer": [
              "tidy"
            ],
            "explain": "**tidy**"
          },
          {
            "type": "gap",
            "q": "My neighbours are too ___. They play loud music all the time!",
            "hint": "",
            "answer": [
              "noisy"
            ],
            "explain": "**noisy**"
          },
          {
            "type": "gap",
            "q": "My sister is really ___. She's always telling me what to do!",
            "hint": "",
            "answer": [
              "bossy"
            ],
            "explain": "**bossy**"
          },
          {
            "type": "gap",
            "q": "If I ask Chloe to do the job, she will do it well. She's very ___.",
            "hint": "",
            "answer": [
              "reliable"
            ],
            "explain": "**reliable**"
          }
        ]
      },
      {
        "title": "Повторення уроку: особистий профіль",
        "intro": "Обери правильну фразу-зв'язку: also, as well as, because, for example, too.",
        "items": [
          {
            "type": "choice",
            "q": "I'm studying biology ___ I love learning about nature.",
            "options": [
              "because",
              "too",
              "for example"
            ],
            "answer": 0,
            "explain": "**because** — причина."
          },
          {
            "type": "choice",
            "q": "I really enjoy surfing ___ skiing.",
            "options": [
              "as well as",
              "because",
              "too"
            ],
            "answer": 0,
            "explain": "**as well as** — а також."
          },
          {
            "type": "choice",
            "q": "I sometimes do different jobs. ___, I work as a waiter and a lifeguard.",
            "options": [
              "For example",
              "Also",
              "Because"
            ],
            "answer": 0,
            "explain": "**For example** — приклад."
          },
          {
            "type": "choice",
            "q": "I write articles for a newspaper, and contribute to their blog, ___.",
            "options": [
              "too",
              "also",
              "as well as"
            ],
            "answer": 0,
            "explain": "**too** — в кінці речення."
          },
          {
            "type": "choice",
            "q": "One of my passions is cooking, but I ___ really enjoy music.",
            "options": [
              "also",
              "too",
              "because"
            ],
            "answer": 0,
            "explain": "**also** — перед дієсловом."
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Відповідай уголос повними реченнями. Використовуй present simple, present continuous і прислівники частотності.",
      "questions": [
        "What different groups of people are there in your life (work, college, family, hobbies)?",
        "How often do you see each group? What do you do together?",
        "Who do you look up to? Why?",
        "Who do you take after in your family?",
        "How good are you at staying in touch with old friends and family?",
        "Describe three important people in your life: how do you know them, what are they like, what are you doing with them at the moment?",
        "What do you usually do at the weekend? What are you doing this month that is different?",
        "Which personality adjectives describe you best?"
      ],
      "phrases": [
        "I get on really well with …",
        "I look up to … because …",
        "I hardly ever … / I occasionally …",
        "At the moment, we're planning …",
        "She's really funny and a bit crazy sometimes.",
        "I see her every week, and we often …"
      ]
    }
  }
  ,
  {
    "level": "B1",
    "lesson": "1B",
    "title": "B1 · 1B Good people",
    "rules": [
      {
        "title": "-ing як підмет",
        "text": "Дієслово з **-ing** може бути підметом речення.",
        "examples": [
          "***Playing** outside is good for children.*",
          "***Working** here is great — I love it!*",
          "***Helping** people is what she does.*"
        ]
      },
      {
        "title": "Прийменник + -ing",
        "text": "Після прийменників (after, before, apart from, by, about…) — **-ing**.",
        "examples": [
          "***After seeing** the film, he cried.*",
          "***Before going** to bed, he had a shower.*",
          "***Apart from feeding** people, she teaches.*"
        ]
      },
      {
        "title": "Дієслово + to + інфінітив",
        "text": "agree, choose, decide, expect, help, hope, need, promise, seem, want, would like.",
        "examples": [
          "*I **hope to become** a doctor.*",
          "*He **decided to buy** a new car.*",
          "*I**'d like to go** on holiday.*"
        ]
      },
      {
        "title": "Дієслово + -ing",
        "text": "avoid, don't mind, enjoy, finish, imagine, miss, spend time, stop.",
        "examples": [
          "*She **enjoys playing** tennis.*",
          "*They **avoid travelling** by bus.*",
          "*I **miss seeing** my friends.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: -ing чи to?",
        "intro": "Обери правильну форму.",
        "items": [
          {
            "type": "choice",
            "q": "The mechanic helped ___ my car.",
            "options": [
              "to repair",
              "repairing"
            ],
            "answer": 0,
            "explain": "help + **to**."
          },
          {
            "type": "choice",
            "q": "Would you like ___ out for dinner tonight?",
            "options": [
              "to go",
              "going"
            ],
            "answer": 0,
            "explain": "would like + **to**."
          },
          {
            "type": "choice",
            "q": "I can't imagine ___ in that house — it's so small!",
            "options": [
              "living",
              "to live"
            ],
            "answer": 0,
            "explain": "imagine + **-ing**."
          },
          {
            "type": "choice",
            "q": "They decided ___ football this morning.",
            "options": [
              "to play",
              "playing"
            ],
            "answer": 0,
            "explain": "decide + **to**."
          },
          {
            "type": "choice",
            "q": "Do you enjoy ___ in the sea?",
            "options": [
              "swimming",
              "to swim"
            ],
            "answer": 0,
            "explain": "enjoy + **-ing**."
          },
          {
            "type": "choice",
            "q": "I hope ___ my degree this year.",
            "options": [
              "to finish",
              "finishing"
            ],
            "answer": 0,
            "explain": "hope + **to**."
          },
          {
            "type": "choice",
            "q": "I really miss ___ my friends.",
            "options": [
              "seeing",
              "to see"
            ],
            "answer": 0,
            "explain": "miss + **-ing**."
          },
          {
            "type": "choice",
            "q": "___ in a foreign language can be difficult.",
            "options": [
              "Reading",
              "To reading"
            ],
            "answer": 0,
            "explain": "**-ing** як підмет."
          },
          {
            "type": "choice",
            "q": "Before ___ to bed, he had a shower.",
            "options": [
              "going",
              "go"
            ],
            "answer": 0,
            "explain": "прийменник + **-ing**."
          },
          {
            "type": "choice",
            "q": "They avoid ___ by bus.",
            "options": [
              "travelling",
              "to travel"
            ],
            "answer": 0,
            "explain": "avoid + **-ing**."
          }
        ]
      },
      {
        "title": "Граматика: виправ помилку",
        "intro": "Напиши правильне речення.",
        "items": [
          {
            "type": "gap",
            "q": "After leaving school, I decided do a plumbing course.",
            "hint": "",
            "answer": [
              "After leaving school, I decided to do a plumbing course."
            ],
            "explain": "decided **to do**"
          },
          {
            "type": "gap",
            "q": "She hopes for become a chef.",
            "hint": "",
            "answer": [
              "She hopes to become a chef."
            ],
            "explain": "hopes **to become**"
          },
          {
            "type": "gap",
            "q": "You need to speaking to a financial consultant.",
            "hint": "",
            "answer": [
              "You need to speak to a financial consultant."
            ],
            "explain": "need **to speak**"
          },
          {
            "type": "gap",
            "q": "Before study to be a doctor, he worked as a volunteer.",
            "hint": "",
            "answer": [
              "Before studying to be a doctor, he worked as a volunteer."
            ],
            "explain": "Before **studying**"
          }
        ]
      },
      {
        "title": "Граматика: Helping me choose",
        "intro": "Напиши дієслово в дужках у формі -ing або to + інфінітив.",
        "items": [
          {
            "type": "gap",
            "q": "When I was ten, I wanted ___ a pilot. (be)",
            "hint": "",
            "answer": [
              "to be"
            ],
            "explain": "wanted **to be**"
          },
          {
            "type": "gap",
            "q": "I enjoyed ___ with Mrs Jones. (learn)",
            "hint": "",
            "answer": [
              "learning"
            ],
            "explain": "enjoyed **learning**"
          },
          {
            "type": "gap",
            "q": "Before ___ her class, I hated science. (attend)",
            "hint": "",
            "answer": [
              "attending"
            ],
            "explain": "Before **attending**"
          },
          {
            "type": "gap",
            "q": "I stopped ___ it because of her. (hate)",
            "hint": "",
            "answer": [
              "hating"
            ],
            "explain": "stopped **hating**"
          },
          {
            "type": "gap",
            "q": "We spent lots of time ___ fun things. (do)",
            "hint": "",
            "answer": [
              "doing"
            ],
            "explain": "spent time **doing**"
          },
          {
            "type": "gap",
            "q": "She seemed ___ teaching. (love)",
            "hint": "",
            "answer": [
              "to love"
            ],
            "explain": "seemed **to love**"
          },
          {
            "type": "gap",
            "q": "___ became fun. (learn)",
            "hint": "",
            "answer": [
              "Learning"
            ],
            "explain": "**Learning** became fun."
          },
          {
            "type": "gap",
            "q": "I decided ___ a teacher myself. (become)",
            "hint": "",
            "answer": [
              "to become"
            ],
            "explain": "decided **to become**"
          }
        ]
      },
      {
        "title": "Лексика: робота",
        "intro": "Впиши слово: career, full-time, out of work, part-time, profession, qualifications, responsible for, run, volunteer, wages.",
        "items": [
          {
            "type": "gap",
            "q": "I'm a student, but I have a ___ job in a supermarket at weekends.",
            "hint": "",
            "answer": [
              "part-time"
            ],
            "explain": "**part-time**"
          },
          {
            "type": "gap",
            "q": "I'd like a ___ as a banker one day.",
            "hint": "",
            "answer": [
              "career"
            ],
            "explain": "**career**"
          },
          {
            "type": "gap",
            "q": "I think it's an interesting job and the ___ are good.",
            "hint": "",
            "answer": [
              "wages"
            ],
            "explain": "**wages**"
          },
          {
            "type": "gap",
            "q": "I ___ a small company that makes furniture.",
            "hint": "",
            "answer": [
              "run"
            ],
            "explain": "**run** a company"
          },
          {
            "type": "gap",
            "q": "I'm ___ the designs and for finding customers.",
            "hint": "2 слова",
            "answer": [
              "responsible for"
            ],
            "explain": "**responsible for**"
          },
          {
            "type": "gap",
            "q": "Sometimes I work fourteen hours a day. It's a ___ job.",
            "hint": "",
            "answer": [
              "full-time"
            ],
            "explain": "**full-time**"
          },
          {
            "type": "gap",
            "q": "I'm a singer. Unfortunately, I'm ___ at the moment.",
            "hint": "3 слова",
            "answer": [
              "out of work"
            ],
            "explain": "**out of work**"
          },
          {
            "type": "gap",
            "q": "Singing is a very difficult ___.",
            "hint": "",
            "answer": [
              "profession"
            ],
            "explain": "**profession**"
          },
          {
            "type": "gap",
            "q": "I have no ___ because I never did well in exams.",
            "hint": "",
            "answer": [
              "qualifications"
            ],
            "explain": "**qualifications**"
          },
          {
            "type": "gap",
            "q": "When I'm not singing, I ___ at a shelter for homeless people.",
            "hint": "",
            "answer": [
              "volunteer"
            ],
            "explain": "**volunteer**"
          }
        ]
      },
      {
        "title": "Лексика: професії",
        "intro": "Хто це?",
        "items": [
          {
            "type": "choice",
            "q": "Someone who repairs cars.",
            "options": [
              "mechanic",
              "plumber",
              "chef"
            ],
            "answer": 0,
            "explain": "**mechanic**"
          },
          {
            "type": "choice",
            "q": "Someone who fixes water pipes and showers.",
            "options": [
              "plumber",
              "gardener",
              "journalist"
            ],
            "answer": 0,
            "explain": "**plumber**"
          },
          {
            "type": "choice",
            "q": "Someone who writes news stories.",
            "options": [
              "journalist",
              "assistant",
              "musician"
            ],
            "answer": 0,
            "explain": "**journalist**"
          },
          {
            "type": "choice",
            "q": "Someone who gives advice about money.",
            "options": [
              "financial consultant",
              "chef",
              "gardener"
            ],
            "answer": 0,
            "explain": "**financial consultant**"
          },
          {
            "type": "choice",
            "q": "Someone who plans the menu and creates new dishes.",
            "options": [
              "chef",
              "assistant",
              "plumber"
            ],
            "answer": 0,
            "explain": "**chef**"
          },
          {
            "type": "choice",
            "q": "Someone who looks after plants and gardens.",
            "options": [
              "gardener",
              "mechanic",
              "musician"
            ],
            "answer": 0,
            "explain": "**gardener**"
          }
        ]
      },
      {
        "title": "Повторення уроку: Food is Free",
        "intro": "Обери правильний варіант за текстом про Lou Ridsdale.",
        "items": [
          {
            "type": "choice",
            "q": "Lou Ridsdale grows ___ next to her home in Ballarat.",
            "options": [
              "vegetables",
              "flowers",
              "trees"
            ],
            "answer": 0,
            "explain": "She grows **vegetables**."
          },
          {
            "type": "choice",
            "q": "She decided to ___ the extra vegetables.",
            "options": [
              "give away",
              "sell",
              "throw away"
            ],
            "answer": 0,
            "explain": "**give away** — віддати безкоштовно."
          },
          {
            "type": "choice",
            "q": "A lot of people in the city have low ___.",
            "options": [
              "incomes",
              "bills",
              "kindness"
            ],
            "answer": 0,
            "explain": "low **incomes**."
          },
          {
            "type": "choice",
            "q": "There is no food bill to pay, only ___.",
            "options": [
              "kindness",
              "money",
              "income"
            ],
            "answer": 0,
            "explain": "only **kindness**."
          },
          {
            "type": "choice",
            "q": "She hopes to see her idea ___ all over Australia.",
            "options": [
              "catch on",
              "give up",
              "get on"
            ],
            "answer": 0,
            "explain": "**catch on** — стати популярним."
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Відповідай уголос. Використовуй дієслова з -ing і to: decide to, hope to, enjoy, need to, after/before + -ing.",
      "questions": [
        "Name five jobs that involve helping other people. Which jobs help people the most?",
        "Which job would you like to do? Why?",
        "What are you responsible for at work or at home?",
        "Have you ever had a part-time job or worked as a volunteer?",
        "Which person do you admire the most? Why?",
        "What makes someone a good person?",
        "Invent a news story: '100-year-old walks his dog and raises €1,000,000 for hospital'. Where, who, why, what problems?",
        "What do you enjoy doing after work? What do you need to do this week?"
      ],
      "phrases": [
        "I'd like to be a … because …",
        "I'm responsible for …",
        "After leaving school, I decided to …",
        "I really enjoy …-ing",
        "I hope to …",
        "Helping people is …"
      ]
    }
  }
  ,
  {
    "level": "B1",
    "lesson": "2A",
    "title": "B1 · 2A Personal stories",
    "rules": [
      {
        "title": "Past simple",
        "text": "Головні події історії, завершені дії в минулому.",
        "examples": [
          "*I **left** university in 2015.*",
          "*Suddenly, the train **stopped**.*",
          "*How **did** you **meet** Harry?*"
        ]
      },
      {
        "title": "Past continuous",
        "text": "**Фон** історії: що відбувалося в той момент. Часто переривається дією в past simple. З **while / as** — дві дії одночасно.",
        "examples": [
          "*The birds **were singing**. Children **were playing** football.*",
          "*I **was reading** a book **when** the phone **rang**.*",
          "*They were closing the café **as** we **were finishing** our coffee.*"
        ]
      },
      {
        "title": "Past perfect",
        "text": "**had + past participle**. Дія, що сталася **раніше** за іншу дію в минулому. Часто після realise, remember, discover, think.",
        "examples": [
          "*Jane woke up on the railway track. She **had fallen** off the train.*",
          "*I didn't have any money because I **had lost** my wallet.*",
          "*When I got to work, I realised I**'d left** my laptop at home.*"
        ]
      },
      {
        "title": "-ed чи -ing?",
        "text": "**-ed** — як людина **почувається**. **-ing** — що **викликає** почуття.",
        "examples": [
          "*I was **bored**. The film was **boring**.*",
          "*We were **excited**. It was an **exciting** trip.*",
          "*I felt **embarrassed**. It was **embarrassing**.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: обери правильну форму",
        "intro": "Як у Grammar Bank.",
        "items": [
          {
            "type": "choice",
            "q": "Fabio ___ to work when he fell off his bike.",
            "options": [
              "was cycling",
              "cycled"
            ],
            "answer": 0,
            "explain": "Фон, перервана дія → **was cycling**."
          },
          {
            "type": "choice",
            "q": "I couldn't walk properly because I ___ my knee the previous day.",
            "options": [
              "had damaged",
              "was damaging"
            ],
            "answer": 0,
            "explain": "Раніше → **had damaged**."
          },
          {
            "type": "choice",
            "q": "Jack was very surprised when he saw that I ___ the living room pink!",
            "options": [
              "had painted",
              "painted"
            ],
            "answer": 0,
            "explain": "Раніше → **had painted**."
          },
          {
            "type": "choice",
            "q": "I couldn't get into my flat because I ___ my keys.",
            "options": [
              "had forgotten",
              "was forgetting"
            ],
            "answer": 0,
            "explain": "**had forgotten**"
          },
          {
            "type": "choice",
            "q": "I ___ to Egypt before, so I was really excited.",
            "options": [
              "had never been",
              "was never going"
            ],
            "answer": 0,
            "explain": "**had never been**"
          },
          {
            "type": "choice",
            "q": "Our train was cancelled, so we ___ for the next one.",
            "options": [
              "were waiting",
              "had waited"
            ],
            "answer": 0,
            "explain": "Фон → **were waiting**."
          },
          {
            "type": "choice",
            "q": "I ___ through some old photos and I found this one of you.",
            "options": [
              "was looking",
              "looked"
            ],
            "answer": 0,
            "explain": "**was looking** … found"
          },
          {
            "type": "choice",
            "q": "When I got to the airport, I realised I ___ my passport at home.",
            "options": [
              "'d left",
              "left"
            ],
            "answer": 0,
            "explain": "realise + past perfect → **'d left**."
          }
        ]
      },
      {
        "title": "Граматика: розкрий дужки",
        "intro": "Напиши дієслово в past simple, past continuous або past perfect.",
        "items": [
          {
            "type": "gap",
            "q": "A few years ago, I ___ in Bangkok. (work)",
            "hint": "фон",
            "answer": [
              "was working"
            ],
            "explain": "I **was working** in Bangkok."
          },
          {
            "type": "gap",
            "q": "The streets were wet because it ___ a lot the night before. (rain)",
            "hint": "раніше",
            "answer": [
              "had rained",
              "'d rained"
            ],
            "explain": "it **had rained**"
          },
          {
            "type": "gap",
            "q": "I ___ to catch the bus. (run)",
            "hint": "фон",
            "answer": [
              "was running"
            ],
            "explain": "I **was running**"
          },
          {
            "type": "gap",
            "q": "I ___ flip-flops, which wasn't a good idea. (wear)",
            "hint": "фон",
            "answer": [
              "was wearing"
            ],
            "explain": "I **was wearing**"
          },
          {
            "type": "gap",
            "q": "As I got onto the bus, one of my flip-flops ___ off. (come)",
            "hint": "подія",
            "answer": [
              "came"
            ],
            "explain": "**came** off"
          },
          {
            "type": "gap",
            "q": "I ___ at the school with just one shoe. (arrive)",
            "hint": "подія",
            "answer": [
              "arrived"
            ],
            "explain": "I **arrived**"
          }
        ]
      },
      {
        "title": "Лексика: -ed чи -ing?",
        "intro": "Обери правильний прикметник.",
        "items": [
          {
            "type": "choice",
            "q": "What's the most ___ book you have read?",
            "options": [
              "amazing",
              "amazed"
            ],
            "answer": 0,
            "explain": "Що викликає → **amazing**."
          },
          {
            "type": "choice",
            "q": "Can you remember a time when you were really ___?",
            "options": [
              "bored",
              "boring"
            ],
            "answer": 0,
            "explain": "Як почуваєшся → **bored**."
          },
          {
            "type": "choice",
            "q": "What's the most ___ thing that has ever happened to you?",
            "options": [
              "embarrassing",
              "embarrassed"
            ],
            "answer": 0,
            "explain": "**embarrassing**"
          },
          {
            "type": "choice",
            "q": "What sorts of things do you find ___?",
            "options": [
              "annoying",
              "annoyed"
            ],
            "answer": 0,
            "explain": "**annoying**"
          },
          {
            "type": "choice",
            "q": "Have you ever been ___ on your birthday?",
            "options": [
              "surprised",
              "surprising"
            ],
            "answer": 0,
            "explain": "**surprised**"
          },
          {
            "type": "choice",
            "q": "When did you feel really ___ about something?",
            "options": [
              "excited",
              "exciting"
            ],
            "answer": 0,
            "explain": "**excited**"
          },
          {
            "type": "choice",
            "q": "Have you ever been very ___ by something?",
            "options": [
              "frightened",
              "frightening"
            ],
            "answer": 0,
            "explain": "**frightened**"
          },
          {
            "type": "choice",
            "q": "He was probably ___ with us, but he didn't show it.",
            "options": [
              "disappointed",
              "disappointing"
            ],
            "answer": 0,
            "explain": "**disappointed**"
          }
        ]
      },
      {
        "title": "Лексика: почуття",
        "intro": "Обери правильне слово.",
        "items": [
          {
            "type": "choice",
            "q": "I organised a relaxing weekend and by Sunday evening I felt very ___.",
            "options": [
              "calm",
              "jealous"
            ],
            "answer": 0,
            "explain": "**calm**"
          },
          {
            "type": "choice",
            "q": "She is very ___ about her exam results.",
            "options": [
              "worried",
              "in love"
            ],
            "answer": 0,
            "explain": "**worried**"
          },
          {
            "type": "choice",
            "q": "Tim is ___ because his football team just lost.",
            "options": [
              "upset",
              "proud"
            ],
            "answer": 0,
            "explain": "**upset**"
          },
          {
            "type": "choice",
            "q": "Don't worry about him — he's probably just ___ of your success.",
            "options": [
              "jealous",
              "sleepy"
            ],
            "answer": 0,
            "explain": "**jealous** of"
          },
          {
            "type": "choice",
            "q": "I got up really early this morning, so I'm feeling a bit ___.",
            "options": [
              "sleepy",
              "calm"
            ],
            "answer": 0,
            "explain": "**sleepy**"
          },
          {
            "type": "choice",
            "q": "Sam is a really bad driver. I'm always ___ when I'm in the car with him!",
            "options": [
              "terrified",
              "silly"
            ],
            "answer": 0,
            "explain": "**terrified**"
          },
          {
            "type": "choice",
            "q": "She was so ___ about her exams that she couldn't sleep.",
            "options": [
              "nervous",
              "calm"
            ],
            "answer": 0,
            "explain": "**nervous**"
          }
        ]
      },
      {
        "title": "Повторення уроку: особиста історія",
        "intro": "Встав фразу-зв'язку: after that, as soon as, at first, by the time, in the end, one day, while.",
        "items": [
          {
            "type": "gap",
            "q": "This happened when I was travelling in Japan. ___, I decided to visit a small island.",
            "hint": "2 слова",
            "answer": [
              "One day"
            ],
            "explain": "**One day** — початок історії."
          },
          {
            "type": "gap",
            "q": "___ we arrived, the driver left me on the beach.",
            "hint": "3 слова",
            "answer": [
              "As soon as"
            ],
            "explain": "**As soon as** — одразу після."
          },
          {
            "type": "gap",
            "q": "___ I was walking around, I got lost.",
            "hint": "1 слово",
            "answer": [
              "While"
            ],
            "explain": "**While** — одночасно."
          },
          {
            "type": "gap",
            "q": "___ I found the right place, the driver had already left.",
            "hint": "3 слова",
            "answer": [
              "By the time"
            ],
            "explain": "**By the time** + past perfect."
          },
          {
            "type": "gap",
            "q": "___, I tried to call his mobile, but there was no signal.",
            "hint": "2 слова",
            "answer": [
              "After that"
            ],
            "explain": "**After that** — далі."
          },
          {
            "type": "gap",
            "q": "___, I was saved by a passing boat.",
            "hint": "3 слова",
            "answer": [
              "In the end"
            ],
            "explain": "**In the end** — зрештою."
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Розкажи історію вголос. Використовуй past simple, past continuous, past perfect і фрази The next thing I knew…, And then…, In the end…",
      "questions": [
        "Do you share stories on social media? What types of story?",
        "What stories do you enjoy telling friends and family?",
        "What were you doing at this time yesterday?",
        "How many places had you lived in by the time you were fifteen?",
        "Talk about a time when you visited an amazing place.",
        "Talk about a time when something went wrong (you lost or forgot something).",
        "Talk about a time when you saw or met someone famous or interesting.",
        "What's the most embarrassing thing that has ever happened to you?"
      ],
      "phrases": [
        "This happened when I was …",
        "I was … when suddenly …",
        "I realised I had …",
        "The next thing I knew, …",
        "I felt really embarrassed / excited / frightened.",
        "In the end, …"
      ]
    }
  }
  ,
  {
    "level": "B1",
    "lesson": "2B",
    "title": "B1 · 2B Films and stories",
    "rules": [
      {
        "title": "Present perfect",
        "text": "**have / has + past participle**. Досвід, коли **неважливо або невідомо, коли** це сталося; з ever / never; минула дія, важлива зараз; незавершений період (today, this week).",
        "examples": [
          "*I**'ve been** to Poland a few times.*",
          "***Have** you **ever been** to New York?*",
          "*I can't play tennis today. I**'ve hurt** my leg.*",
          "*I**'ve run** six miles **today**.*"
        ]
      },
      {
        "title": "Past simple",
        "text": "Дія в **конкретний час** у минулому: yesterday, last year, in 2019, ago.",
        "examples": [
          "*I **went** to Sweden in 2019.*",
          "*I **ate** a hamburger yesterday.*",
          "*I **ran** five kilometres **this morning**.*"
        ]
      },
      {
        "title": "Типова розмова",
        "text": "Починаємо з **present perfect**, деталі — у **past simple**.",
        "examples": [
          "*A: I**'ve been** to Colombia. B: Really? Where **did** you **go**? A: I **went** to Medellín.*",
          "*Не *I have seen this film yesterday*, а: I **saw** this film yesterday.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: past simple чи present perfect?",
        "intro": "Обери правильну форму.",
        "items": [
          {
            "type": "choice",
            "q": "I ___ that film three times. I love it!",
            "options": [
              "'ve seen",
              "saw"
            ],
            "answer": 0,
            "explain": "Досвід, без часу → **'ve seen**."
          },
          {
            "type": "choice",
            "q": "We ___ to the cinema last night.",
            "options": [
              "went",
              "'ve been"
            ],
            "answer": 0,
            "explain": "last night → **went**."
          },
          {
            "type": "choice",
            "q": "___ you ever ___ a book in English?",
            "options": [
              "Have … read",
              "Did … read"
            ],
            "answer": 0,
            "explain": "ever → **Have you ever read**."
          },
          {
            "type": "choice",
            "q": "She ___ her first book in 2018.",
            "options": [
              "published",
              "has published"
            ],
            "answer": 0,
            "explain": "in 2018 → **published**."
          },
          {
            "type": "choice",
            "q": "I can't come to the cinema. I ___ my leg.",
            "options": [
              "'ve hurt",
              "hurt"
            ],
            "answer": 0,
            "explain": "Важливо зараз → **'ve hurt**."
          },
          {
            "type": "choice",
            "q": "When ___ you ___ the book?",
            "options": [
              "did … finish",
              "have … finished"
            ],
            "answer": 0,
            "explain": "When → **did you finish**."
          },
          {
            "type": "choice",
            "q": "I ___ never ___ a horror film. I'm too scared!",
            "options": [
              "'ve … watched",
              "did … watch"
            ],
            "answer": 0,
            "explain": "never → **'ve never watched**."
          },
          {
            "type": "choice",
            "q": "A: Have you seen the new film? B: Yes, I ___ it on Sunday.",
            "options": [
              "saw",
              "'ve seen"
            ],
            "answer": 0,
            "explain": "on Sunday → **saw**."
          }
        ]
      },
      {
        "title": "Граматика: розкрий дужки",
        "intro": "Напиши дієслово в past simple або present perfect.",
        "items": [
          {
            "type": "gap",
            "q": "She ___ her first book in 2015. (publish)",
            "hint": "",
            "answer": [
              "published"
            ],
            "explain": "**published**"
          },
          {
            "type": "gap",
            "q": "___ anything else since then? (she / write)",
            "hint": "",
            "answer": [
              "Has she written"
            ],
            "explain": "**Has she written**"
          },
          {
            "type": "gap",
            "q": "Yes, she ___ me her second book a few months ago. (send)",
            "hint": "",
            "answer": [
              "sent"
            ],
            "explain": "**sent**"
          },
          {
            "type": "gap",
            "q": "My partner ___ in a play last year. (act)",
            "hint": "",
            "answer": [
              "acted"
            ],
            "explain": "**acted**"
          },
          {
            "type": "gap",
            "q": "I do most sports, but I ___ tennis. (never / play)",
            "hint": "",
            "answer": [
              "'ve never played",
              "have never played"
            ],
            "explain": "**'ve never played**"
          },
          {
            "type": "gap",
            "q": "___ Warsaw? (you / ever / visit)",
            "hint": "",
            "answer": [
              "Have you ever visited"
            ],
            "explain": "**Have you ever visited**"
          },
          {
            "type": "gap",
            "q": "I ___ my best friend Natasha for over twenty years. (know)",
            "hint": "",
            "answer": [
              "'ve known",
              "have known"
            ],
            "explain": "**'ve known**"
          },
          {
            "type": "gap",
            "q": "We ___ close friends at school. (become)",
            "hint": "",
            "answer": [
              "became"
            ],
            "explain": "**became**"
          }
        ]
      },
      {
        "title": "Граматика: виправ помилку",
        "intro": "Напиши правильне речення.",
        "items": [
          {
            "type": "gap",
            "q": "I have seen this film yesterday.",
            "hint": "",
            "answer": [
              "I saw this film yesterday."
            ],
            "explain": "yesterday → **saw**"
          },
          {
            "type": "gap",
            "q": "Did you ever been to London?",
            "hint": "",
            "answer": [
              "Have you ever been to London?"
            ],
            "explain": "**Have you ever been**"
          },
          {
            "type": "gap",
            "q": "She has read the book in 2020.",
            "hint": "",
            "answer": [
              "She read the book in 2020."
            ],
            "explain": "in 2020 → **read**"
          },
          {
            "type": "gap",
            "q": "He hasn't saw the new series.",
            "hint": "",
            "answer": [
              "He hasn't seen the new series.",
              "He has not seen the new series."
            ],
            "explain": "hasn't **seen**"
          }
        ]
      },
      {
        "title": "Лексика: історії",
        "intro": "Впиши слово: characters, ending, fairytales, hero, performances, plot, storyteller.",
        "items": [
          {
            "type": "gap",
            "q": "I didn't understand the ___. Too many things happened!",
            "hint": "",
            "answer": [
              "plot"
            ],
            "explain": "**plot**"
          },
          {
            "type": "gap",
            "q": "Harry Potter is the ___ of the books.",
            "hint": "",
            "answer": [
              "hero"
            ],
            "explain": "**hero**"
          },
          {
            "type": "gap",
            "q": "The film has a sad ___. Everybody cried.",
            "hint": "",
            "answer": [
              "ending"
            ],
            "explain": "**ending**"
          },
          {
            "type": "gap",
            "q": "There are too many ___ in this book. I can't remember their names.",
            "hint": "",
            "answer": [
              "characters"
            ],
            "explain": "**characters**"
          },
          {
            "type": "gap",
            "q": "My grandmother read me ___ every night.",
            "hint": "",
            "answer": [
              "fairytales"
            ],
            "explain": "**fairytales**"
          },
          {
            "type": "gap",
            "q": "The actors' ___ were amazing.",
            "hint": "",
            "answer": [
              "performances"
            ],
            "explain": "**performances**"
          },
          {
            "type": "gap",
            "q": "My grandfather was a great ___.",
            "hint": "",
            "answer": [
              "storyteller"
            ],
            "explain": "**storyteller**"
          }
        ]
      },
      {
        "title": "Лексика: жанри фільмів",
        "intro": "Що це за жанр?",
        "items": [
          {
            "type": "choice",
            "q": "Tells a true story or looks at important issues.",
            "options": [
              "documentary",
              "drama",
              "mystery"
            ],
            "answer": 0,
            "explain": "**documentary**"
          },
          {
            "type": "choice",
            "q": "Has jokes and makes us laugh.",
            "options": [
              "comedy",
              "horror film",
              "biopic"
            ],
            "answer": 0,
            "explain": "**comedy**"
          },
          {
            "type": "choice",
            "q": "Frightening, often with monsters.",
            "options": [
              "horror film",
              "animation",
              "drama"
            ],
            "answer": 0,
            "explain": "**horror film**"
          },
          {
            "type": "choice",
            "q": "Fights, escapes and chases.",
            "options": [
              "action film",
              "romantic comedy",
              "documentary"
            ],
            "answer": 0,
            "explain": "**action film**"
          },
          {
            "type": "choice",
            "q": "A funny film about people falling in love.",
            "options": [
              "romantic comedy",
              "drama",
              "mystery"
            ],
            "answer": 0,
            "explain": "**romantic comedy**"
          },
          {
            "type": "choice",
            "q": "A big secret or a problem to solve.",
            "options": [
              "mystery",
              "comedy",
              "biopic"
            ],
            "answer": 0,
            "explain": "**mystery**"
          },
          {
            "type": "choice",
            "q": "The true story of a famous person.",
            "options": [
              "biopic",
              "adventure film",
              "animation"
            ],
            "answer": 0,
            "explain": "**biopic**"
          },
          {
            "type": "choice",
            "q": "Often for children, with cartoon pictures.",
            "options": [
              "animation",
              "drama",
              "action film"
            ],
            "answer": 0,
            "explain": "**animation**"
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Відповідай уголос: спершу present perfect (Yes, I have / No, I haven't), потім деталі в past simple.",
      "questions": [
        "Have you ever watched a really frightening horror film? When? What was it like?",
        "Have you been to the cinema recently? What did you see?",
        "What's the best book you've ever read?",
        "Have you ever met a famous writer, actor or YouTuber?",
        "Have you ever cried at the end of a film?",
        "Can you think of an example of each type of film? Which types do you like best?",
        "Tell me about a film you've seen more than once.",
        "Did your family tell you fairytales when you were a child?"
      ],
      "phrases": [
        "Yes, I have. I saw it last year.",
        "No, I haven't. But I'd love to.",
        "It's about …",
        "The plot is really exciting.",
        "It has a happy / sad ending.",
        "I'd definitely recommend it."
      ]
    }
  }
  ,
  {
    "level": "B1",
    "lesson": "2C",
    "title": "B1 · 2C Sorry I'm late",
    "rules": [
      {
        "title": "Вибачитися",
        "text": "Sorry I'm late. · Sorry to keep you waiting. · I'm really sorry. · I apologise. · Sorry about that.",
        "examples": [
          "*Sorry **to keep** you waiting!* (не *for keep*)",
          "*I **apologise**.* (не *I apologise you*)"
        ]
      },
      {
        "title": "Пояснити причину",
        "text": "There was a delay / a problem with… · My train was delayed. · My flight got cancelled. · I got the date / time wrong. · The traffic was terrible. · I got lost.",
        "examples": [
          "*Sorry I'm late. **My train was delayed**.*",
          "*I **got the date wrong**. I thought the party was next week.*"
        ]
      },
      {
        "title": "Визнати провину і що зробиш",
        "text": "I made a mistake. · It was my / our fault. · I'll be there as soon as possible. · I'll call you back.",
        "examples": [
          "***It was my fault.** I'll be there **as soon as possible**.*"
        ]
      },
      {
        "title": "Прийняти вибачення",
        "text": "Don't worry. · No problem. · It's / That's fine. · It's / That's OK. · Never mind.",
        "examples": [
          "*A: Sorry I'm late! B: **Don't worry.** You're here now.*"
        ]
      },
      {
        "title": "Get і make",
        "text": "**get**: get lost, get held up, get off (a bus), get the date wrong. **make**: make a mistake, make a call, make plans, make a mess.",
        "examples": [
          "*I **got held up** in traffic.*",
          "*I **made a mistake** with the address.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "З'єднай половинки фраз",
        "intro": "Як у Grammar Bank: обери закінчення.",
        "items": [
          {
            "type": "choice",
            "q": "Sorry to keep ___",
            "options": [
              "you waiting.",
              "you wait.",
              "waiting you."
            ],
            "answer": 0,
            "explain": "Sorry to keep **you waiting**."
          },
          {
            "type": "choice",
            "q": "I got the ___",
            "options": [
              "date wrong.",
              "date mistake.",
              "wrong date fault."
            ],
            "answer": 0,
            "explain": "I got the **date wrong**."
          },
          {
            "type": "choice",
            "q": "My flight ___",
            "options": [
              "was delayed.",
              "made late.",
              "got wrong."
            ],
            "answer": 0,
            "explain": "My flight **was delayed**."
          },
          {
            "type": "choice",
            "q": "It was my ___",
            "options": [
              "fault.",
              "wrong.",
              "mistake fault."
            ],
            "answer": 0,
            "explain": "It was my **fault**."
          },
          {
            "type": "choice",
            "q": "I'll be there as ___",
            "options": [
              "soon as possible.",
              "possible.",
              "soon possible."
            ],
            "answer": 0,
            "explain": "as **soon as possible**."
          },
          {
            "type": "choice",
            "q": "Never ___",
            "options": [
              "mind.",
              "worry.",
              "problem."
            ],
            "answer": 0,
            "explain": "**Never mind.**"
          }
        ]
      },
      {
        "title": "Допиши слово",
        "intro": "Перша літера вже є.",
        "items": [
          {
            "type": "gap",
            "q": "Sorry to keep you w___! My train was delayed.",
            "hint": "",
            "answer": [
              "waiting"
            ],
            "explain": "**waiting**"
          },
          {
            "type": "gap",
            "q": "My train was d___ by thirty minutes.",
            "hint": "",
            "answer": [
              "delayed"
            ],
            "explain": "**delayed**"
          },
          {
            "type": "gap",
            "q": "I'll be there as soon as p___.",
            "hint": "",
            "answer": [
              "possible"
            ],
            "explain": "**possible**"
          },
          {
            "type": "gap",
            "q": "Don't w___. Is everything OK?",
            "hint": "",
            "answer": [
              "worry"
            ],
            "explain": "**worry**"
          },
          {
            "type": "gap",
            "q": "I g___ the date wrong.",
            "hint": "",
            "answer": [
              "got"
            ],
            "explain": "**got**"
          },
          {
            "type": "gap",
            "q": "It was my f___.",
            "hint": "",
            "answer": [
              "fault"
            ],
            "explain": "**fault**"
          },
          {
            "type": "gap",
            "q": "Oh no! Well, never m___.",
            "hint": "",
            "answer": [
              "mind"
            ],
            "explain": "**mind**"
          },
          {
            "type": "gap",
            "q": "There was a delay, so I took a different route, but then I g___ lost!",
            "hint": "",
            "answer": [
              "got"
            ],
            "explain": "**got** lost"
          }
        ]
      },
      {
        "title": "Get чи make?",
        "intro": "Обери правильне дієслово.",
        "items": [
          {
            "type": "choice",
            "q": "Sorry I'm late. I ___ lost on the way here.",
            "options": [
              "got",
              "made"
            ],
            "answer": 0,
            "explain": "**get** lost"
          },
          {
            "type": "choice",
            "q": "I need to ___ an urgent phone call.",
            "options": [
              "make",
              "get"
            ],
            "answer": 0,
            "explain": "**make** a call"
          },
          {
            "type": "choice",
            "q": "I thought you didn't want to go out, so I ___ other plans.",
            "options": [
              "made",
              "got"
            ],
            "answer": 0,
            "explain": "**make** plans"
          },
          {
            "type": "choice",
            "q": "Sorry I'm late. I ___ held up by the traffic.",
            "options": [
              "got",
              "made"
            ],
            "answer": 0,
            "explain": "**get** held up"
          },
          {
            "type": "choice",
            "q": "My friends have ___ a mess in here.",
            "options": [
              "made",
              "got"
            ],
            "answer": 0,
            "explain": "**make** a mess"
          },
          {
            "type": "choice",
            "q": "I ___ off at the wrong train stop!",
            "options": [
              "got",
              "made"
            ],
            "answer": 0,
            "explain": "**get** off"
          },
          {
            "type": "choice",
            "q": "Everybody ___ mistakes. Don't worry!",
            "options": [
              "makes",
              "gets"
            ],
            "answer": 0,
            "explain": "**make** mistakes"
          },
          {
            "type": "choice",
            "q": "I'm so sorry — I ___ the date wrong!",
            "options": [
              "got",
              "made"
            ],
            "answer": 0,
            "explain": "**get** the date wrong"
          }
        ]
      },
      {
        "title": "Виправ помилку",
        "intro": "Напиши правильний варіант.",
        "items": [
          {
            "type": "gap",
            "q": "Sorry for keep you waiting.",
            "hint": "",
            "answer": [
              "Sorry to keep you waiting."
            ],
            "explain": "Sorry **to keep**…"
          },
          {
            "type": "gap",
            "q": "I apologise you.",
            "hint": "",
            "answer": [
              "I apologise."
            ],
            "explain": "**I apologise.**"
          },
          {
            "type": "gap",
            "q": "I made the date wrong.",
            "hint": "",
            "answer": [
              "I got the date wrong."
            ],
            "explain": "**got** the date wrong"
          },
          {
            "type": "gap",
            "q": "I did a mistake.",
            "hint": "",
            "answer": [
              "I made a mistake."
            ],
            "explain": "**made** a mistake"
          },
          {
            "type": "gap",
            "q": "I'll call back you.",
            "hint": "",
            "answer": [
              "I'll call you back."
            ],
            "explain": "call **you back**"
          }
        ]
      },
      {
        "title": "Що сказати?",
        "intro": "Обери найкращу фразу.",
        "items": [
          {
            "type": "choice",
            "q": "You arrive 15 minutes late for a meeting with your manager.",
            "options": [
              "Sorry to keep you waiting. My bus got held up in traffic.",
              "Never mind. It's not my problem."
            ],
            "answer": 0,
            "explain": "Вибачення + причина."
          },
          {
            "type": "choice",
            "q": "Your friend apologises for being late. You're not angry.",
            "options": [
              "Don't worry. You're here now.",
              "It was my fault."
            ],
            "answer": 0,
            "explain": "Прийняти вибачення."
          },
          {
            "type": "choice",
            "q": "You sent a client the wrong document.",
            "options": [
              "I apologise. It was our fault. I'll send the correct one today.",
              "Sorry. Never mind."
            ],
            "answer": 0,
            "explain": "Офіційно + дія."
          },
          {
            "type": "choice",
            "q": "The phone line is bad.",
            "options": [
              "Sorry, the line's really bad. I'll call you back.",
              "Sorry, I got lost."
            ],
            "answer": 0,
            "explain": "**I'll call you back.**"
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Розіграй ситуації вголос: вибачся → поясни причину → визнай провину → скажи, що зробиш.",
      "questions": [
        "You're 20 minutes late for an English lesson. Apologise.",
        "You forgot to send your teacher your homework.",
        "You missed your friend's birthday party because you got the day wrong.",
        "You can't hear your boss on the phone.",
        "Your friend arrives late for dinner. Accept the apology and ask if everything is OK.",
        "When was the last time you got lost? What happened?",
        "What's the best excuse for being late you've ever heard?",
        "What mistakes do you often make in English?"
      ],
      "phrases": [
        "Sorry I'm late! My train was delayed.",
        "I got the time wrong.",
        "It was my fault.",
        "I'll be there as soon as possible.",
        "Don't worry. Is everything OK?",
        "Never mind. You're here now."
      ]
    }
  }
  ,
  {
    "level": "B1",
    "lesson": "2D",
    "title": "B1 · 2D Places then and now",
    "rules": [
      {
        "title": "before / after / during / until / between",
        "text": "**before / after** — перед / після. **during** — протягом періоду. **until (till)** — до певного моменту, потім зупиняється. **between … and …** — між.",
        "examples": [
          "*We need to be there **before** 6 p.m.*",
          "***During** the 1950s, a lot of people left.*",
          "*She worked there **until** 2004.*",
          "*They lived in New York **between** 2005 **and** 2008.*"
        ]
      },
      {
        "title": "in / at / on",
        "text": "**in** — місяці, роки, десятиліття, століття, сезони; **через** (in ten minutes). **at** — точний час, at the weekend, at night. **on** — дні, дати.",
        "examples": [
          "*We're going on holiday **in** August.*",
          "*I'll see you **in** ten minutes.*",
          "*The film starts **at** 8 p.m.*",
          "*My birthday is **on** 12 July.*"
        ]
      },
      {
        "title": "Розповідь про місце",
        "text": "When I first visited …, it was … · … is well known for its … · The city has changed a lot. · It has a wonderful atmosphere. · The city has a lot to offer. · Nowadays, … · I really recommend it.",
        "examples": [
          "*Cornwall **is well known for** its beaches. **Nowadays**, it's one of the most popular destinations.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: обери прийменник",
        "intro": "Як у Grammar Bank.",
        "items": [
          {
            "type": "choice",
            "q": "They always travel to the Mediterranean ___ the summer holidays.",
            "options": [
              "during",
              "at",
              "on"
            ],
            "answer": 0,
            "explain": "**during** — протягом."
          },
          {
            "type": "choice",
            "q": "We'll see you ___ the weekend.",
            "options": [
              "at",
              "in",
              "until"
            ],
            "answer": 0,
            "explain": "**at** the weekend."
          },
          {
            "type": "choice",
            "q": "He visited Japan ___ February.",
            "options": [
              "in",
              "at",
              "on"
            ],
            "answer": 0,
            "explain": "Місяць → **in**."
          },
          {
            "type": "choice",
            "q": "The best time to visit is ___ May and July.",
            "options": [
              "between",
              "until",
              "at"
            ],
            "answer": 0,
            "explain": "**between** … and."
          },
          {
            "type": "choice",
            "q": "___ we start the meeting, let's make sure everyone is here.",
            "options": [
              "Before",
              "Until",
              "During"
            ],
            "answer": 0,
            "explain": "**Before**"
          },
          {
            "type": "choice",
            "q": "I'll see you ___ a couple of weeks.",
            "options": [
              "in",
              "on",
              "at"
            ],
            "answer": 0,
            "explain": "Через → **in**."
          },
          {
            "type": "choice",
            "q": "We weren't allowed to leave the country ___ the law changed.",
            "options": [
              "until",
              "between",
              "during"
            ],
            "answer": 0,
            "explain": "**until**"
          },
          {
            "type": "choice",
            "q": "We're planning a trip ___ my birthday.",
            "options": [
              "on",
              "in",
              "at"
            ],
            "answer": 0,
            "explain": "День → **on**."
          }
        ]
      },
      {
        "title": "Граматика: допиши прийменник",
        "intro": "Напиши один прийменник.",
        "items": [
          {
            "type": "gap",
            "q": "I usually stay in bed ___ Saturday mornings.",
            "hint": "",
            "answer": [
              "on"
            ],
            "explain": "**on** Saturday mornings"
          },
          {
            "type": "gap",
            "q": "This morning I got up ___ 5 a.m.",
            "hint": "",
            "answer": [
              "at"
            ],
            "explain": "**at** 5 a.m."
          },
          {
            "type": "gap",
            "q": "The last time I did it was ___ 2020.",
            "hint": "",
            "answer": [
              "in"
            ],
            "explain": "**in** 2020"
          },
          {
            "type": "gap",
            "q": "We surfed for hours, ___ we were too hungry to carry on!",
            "hint": "",
            "answer": [
              "until",
              "till"
            ],
            "explain": "**until**"
          },
          {
            "type": "gap",
            "q": "___ breakfast at a café, we drove to some shops.",
            "hint": "",
            "answer": [
              "After"
            ],
            "explain": "**After** breakfast"
          },
          {
            "type": "gap",
            "q": "I got home sometime ___ 5 and 6 p.m.",
            "hint": "",
            "answer": [
              "between"
            ],
            "explain": "**between** … and"
          },
          {
            "type": "gap",
            "q": "I'm happy you're coming to see me ___ two months.",
            "hint": "",
            "answer": [
              "in"
            ],
            "explain": "**in** two months"
          },
          {
            "type": "gap",
            "q": "We usually celebrate with fireworks ___ New Year's Eve.",
            "hint": "",
            "answer": [
              "on"
            ],
            "explain": "**on** New Year's Eve"
          }
        ]
      },
      {
        "title": "Повторення уроку: Matera",
        "intro": "Обери правильний варіант.",
        "items": [
          {
            "type": "choice",
            "q": "People lived in the caves in Matera ___ the 1950s.",
            "options": [
              "until",
              "between",
              "at"
            ],
            "answer": 0,
            "explain": "**until** the 1950s"
          },
          {
            "type": "choice",
            "q": "The changes happened ___ the 1950s.",
            "options": [
              "during",
              "until",
              "at"
            ],
            "answer": 0,
            "explain": "**during** the 1950s"
          },
          {
            "type": "choice",
            "q": "___ they moved into modern homes, families shared the caves with their animals.",
            "options": [
              "Before",
              "During",
              "Until"
            ],
            "answer": 0,
            "explain": "**Before**"
          },
          {
            "type": "choice",
            "q": "Now, Matera is turning the caves into holiday homes and ___.",
            "options": [
              "hotels",
              "farms",
              "schools"
            ],
            "answer": 0,
            "explain": "**hotels**"
          }
        ]
      },
      {
        "title": "Лексика: розповідь про місце",
        "intro": "Обери правильне слово.",
        "items": [
          {
            "type": "choice",
            "q": "Cornwall is well known ___ its beaches and surfing.",
            "options": [
              "for",
              "of",
              "by"
            ],
            "answer": 0,
            "explain": "well known **for**"
          },
          {
            "type": "choice",
            "q": "The city has ___ a lot. Before, it was very quiet.",
            "options": [
              "changed",
              "changing",
              "change"
            ],
            "answer": 0,
            "explain": "has **changed** a lot"
          },
          {
            "type": "choice",
            "q": "It has a wonderful ___.",
            "options": [
              "atmosphere",
              "nowadays",
              "advance"
            ],
            "answer": 0,
            "explain": "**atmosphere**"
          },
          {
            "type": "choice",
            "q": "The city has a lot to ___.",
            "options": [
              "offer",
              "explore",
              "recommend"
            ],
            "answer": 0,
            "explain": "has a lot to **offer**"
          },
          {
            "type": "choice",
            "q": "You have to book months in ___.",
            "options": [
              "advance",
              "before",
              "time"
            ],
            "answer": 0,
            "explain": "in **advance**"
          },
          {
            "type": "choice",
            "q": "I really ___ it for families.",
            "options": [
              "recommend",
              "offer",
              "visit"
            ],
            "answer": 0,
            "explain": "**recommend**"
          },
          {
            "type": "choice",
            "q": "___, it's one of the most popular tourist destinations.",
            "options": [
              "Nowadays",
              "Until",
              "During"
            ],
            "answer": 0,
            "explain": "**Nowadays**"
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Розкажи вголос історію місця: яким воно було і яким є зараз. Використовуй прийменники часу і ключові фрази.",
      "questions": [
        "Do you know any places which have changed a lot? What is changing?",
        "Talk about a place that is special to you: when did you first go there? What was it like then?",
        "How has your town or city changed in the last ten years?",
        "What is your city well known for?",
        "What do you usually do at the weekend? In the summer? On your birthday?",
        "Would you like to stay in a cave hotel like in Matera? Why / why not?",
        "Which place in your country would you recommend to tourists? Why?",
        "What did you do before this lesson? What are you doing after it?"
      ],
      "phrases": [
        "When I first visited …, it was …",
        "… is well known for its …",
        "The city has changed a lot.",
        "Before …, it was …",
        "Nowadays, …",
        "I really recommend it."
      ]
    }
  }
  ,
  {
    "level": "B1",
    "lesson": "3B",
    "title": "B1 · 3B Decisions",
    "rules": [
      {
        "title": "be going to",
        "text": "План або намір: я **вже вирішив**.",
        "examples": [
          "*I**'m going to start** university next year.*",
          "*We **aren't going to have** a holiday this year.*"
        ]
      },
      {
        "title": "Present continuous для домовленостей",
        "text": "Фіксований план: є час, місце, люди, квитки. З go / come зазвичай present continuous.",
        "examples": [
          "*I**'m meeting** Anna at 7 tonight.*",
          "*We**'re going** to Spain on Friday.*"
        ]
      },
      {
        "title": "will",
        "text": "Рішення **в момент розмови**.",
        "examples": [
          "*I'm tired. I think I**'ll go** to bed.*",
          "*The phone's ringing. I**'ll get** it!*"
        ]
      },
      {
        "title": "might",
        "text": "Можливий план, **не впевнений**. Без to. У питаннях зазвичай: Do you think you might…?",
        "examples": [
          "*I **might go** out later.* (не *might to go*)",
          "***Do you think you might** see Maria?*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: план, домовленість, рішення чи «не впевнений»?",
        "intro": "Що виражає речення?",
        "items": [
          {
            "type": "choice",
            "q": "I'm meeting my dentist at 10 a.m. on Tuesday.",
            "options": [
              "arrangement",
              "decision now",
              "not sure"
            ],
            "answer": 0,
            "explain": "Час і місце → **arrangement**."
          },
          {
            "type": "choice",
            "q": "We're going to paint the kitchen this summer.",
            "options": [
              "plan",
              "decision now",
              "not sure"
            ],
            "answer": 0,
            "explain": "**be going to** — план."
          },
          {
            "type": "choice",
            "q": "The phone's ringing. I'll get it!",
            "options": [
              "decision now",
              "plan",
              "arrangement"
            ],
            "answer": 0,
            "explain": "**will** — рішення зараз."
          },
          {
            "type": "choice",
            "q": "I might watch a film later, or I might read.",
            "options": [
              "not sure",
              "plan",
              "arrangement"
            ],
            "answer": 0,
            "explain": "**might** — не впевнений."
          },
          {
            "type": "choice",
            "q": "They're flying to Rome on Friday. They've got the tickets.",
            "options": [
              "arrangement",
              "not sure",
              "decision now"
            ],
            "answer": 0,
            "explain": "Квитки є → **arrangement**."
          },
          {
            "type": "choice",
            "q": "It's cold in here. I'll close the window.",
            "options": [
              "decision now",
              "plan",
              "arrangement"
            ],
            "answer": 0,
            "explain": "**will** — рішення зараз."
          }
        ]
      },
      {
        "title": "Граматика: обери правильну форму",
        "intro": "Обери правильний варіант.",
        "items": [
          {
            "type": "choice",
            "q": "We ___ tonight, but we're not sure.",
            "options": [
              "might go out",
              "'ll go out",
              "'re going out"
            ],
            "answer": 0,
            "explain": "Не впевнений → **might**."
          },
          {
            "type": "choice",
            "q": "I've got tickets for the film. We ___ it at 8 p.m.",
            "options": [
              "'re seeing",
              "see",
              "might see"
            ],
            "answer": 0,
            "explain": "Домовленість → **'re seeing**."
          },
          {
            "type": "choice",
            "q": "I'm so tired. I think I ___ an early night.",
            "options": [
              "'ll have",
              "having",
              "have"
            ],
            "answer": 0,
            "explain": "Рішення зараз → **'ll have**."
          },
          {
            "type": "choice",
            "q": "He's ___ study biology at university.",
            "options": [
              "going to",
              "going",
              "will"
            ],
            "answer": 0,
            "explain": "**going to** + дієслово."
          },
          {
            "type": "choice",
            "q": "I ___ come to class tomorrow. I'm not sure yet.",
            "options": [
              "might not",
              "won't to",
              "might not to"
            ],
            "answer": 0,
            "explain": "**might not** — без to."
          },
          {
            "type": "choice",
            "q": "___ see Maria later?",
            "options": [
              "Do you think you might",
              "Might you",
              "Are you might"
            ],
            "answer": 0,
            "explain": "У питаннях: **Do you think you might**…?"
          }
        ]
      },
      {
        "title": "Граматика: розкрий дужки",
        "intro": "Напиши дієслово в правильній формі.",
        "items": [
          {
            "type": "gap",
            "q": "A: What ___ later? (you / do) B: I'm having dinner with my family.",
            "hint": "",
            "answer": [
              "are you doing",
              "are you going to do"
            ],
            "explain": "What **are you doing** later?"
          },
          {
            "type": "gap",
            "q": "I'm very tired. I think I ___ at home. (stay)",
            "hint": "рішення зараз",
            "answer": [
              "'ll stay",
              "will stay"
            ],
            "explain": "I think I**'ll stay**"
          },
          {
            "type": "gap",
            "q": "My cousin ___ married in September. (get)",
            "hint": "домовленість",
            "answer": [
              "is getting",
              "'s getting",
              "is going to get"
            ],
            "explain": "**is getting** married"
          },
          {
            "type": "gap",
            "q": "We ___ to the sea, but it's expensive. (might / go)",
            "hint": "",
            "answer": [
              "might go"
            ],
            "explain": "**might go**"
          },
          {
            "type": "gap",
            "q": "Why have you bought paint? — I ___ my bedroom this weekend. (paint)",
            "hint": "план",
            "answer": [
              "'m going to paint",
              "am going to paint",
              "'m painting"
            ],
            "explain": "**'m going to paint**"
          }
        ]
      },
      {
        "title": "Лексика: рішення",
        "intro": "Обери правильне слово.",
        "items": [
          {
            "type": "choice",
            "q": "I can't make up my ___ about which phone to buy.",
            "options": [
              "mind",
              "sense",
              "decision"
            ],
            "answer": 0,
            "explain": "**make up my mind**"
          },
          {
            "type": "choice",
            "q": "Think about the advantages and ___.",
            "options": [
              "disadvantages",
              "choices",
              "options"
            ],
            "answer": 0,
            "explain": "advantages and **disadvantages**"
          },
          {
            "type": "choice",
            "q": "We ___ all the options before we booked the hotel.",
            "options": [
              "considered",
              "focused",
              "made"
            ],
            "answer": 0,
            "explain": "**considered**"
          },
          {
            "type": "choice",
            "q": "I'm glad I moved. I think I made the right ___.",
            "options": [
              "choice",
              "mind",
              "sense"
            ],
            "answer": 0,
            "explain": "the right **choice**"
          },
          {
            "type": "choice",
            "q": "This instruction doesn't ___ sense to me.",
            "options": [
              "make",
              "do",
              "have"
            ],
            "answer": 0,
            "explain": "**make sense**"
          },
          {
            "type": "choice",
            "q": "Let's focus ___ the most important tasks first.",
            "options": [
              "on",
              "at",
              "in"
            ],
            "answer": 0,
            "explain": "**focus on**"
          },
          {
            "type": "choice",
            "q": "I need to ___ a decision before the end of the week.",
            "options": [
              "make",
              "do",
              "take up"
            ],
            "answer": 0,
            "explain": "**make a decision**"
          },
          {
            "type": "choice",
            "q": "Please ___ one answer from the list below.",
            "options": [
              "select",
              "focus",
              "consider"
            ],
            "answer": 0,
            "explain": "**select**"
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Відповідай уголос: going to, present continuous, will, might.",
      "questions": [
        "What are you doing after this lesson?",
        "Are you going to have a holiday soon?",
        "What are you planning to do next year?",
        "Are you good or bad at making decisions?",
        "Who do you talk to when you have an important decision to make?",
        "What's the biggest decision you made last year?",
        "Do you think you might change your job or studies in the future?",
        "Your friend got two job offers. What advice would you give?"
      ],
      "phrases": [
        "I'm going to …",
        "I'm meeting … on Friday.",
        "I haven't decided yet. I might …",
        "It depends on …",
        "I can't make up my mind.",
        "It makes sense to …"
      ]
    }
  }
  ,
  {
    "level": "B1",
    "lesson": "4B",
    "title": "B1 · 4B Famous firsts",
    "rules": [
      {
        "title": "a / an",
        "text": "Перша згадка (нова інформація); з професіями; коли не важливо, який саме.",
        "examples": [
          "*I saw **a** mouse in the kitchen.*",
          "*I'm **a** doctor. He's **an** artist.*"
        ]
      },
      {
        "title": "the",
        "text": "Коли зрозуміло, про що мова (уже згадували); єдине у своєму роді; з **найвищим ступенем**; the first / the only; річки, океани, the United Kingdom, the USA; in the morning, at the end.",
        "examples": [
          "*I got on a plane. **The** plane was huge.*",
          "*Ali was **the** greatest boxer.*",
          "*Yuri Gagarin was **the** first man in space.*",
          "*the River Danube, the Pacific Ocean, **the** USA*"
        ]
      },
      {
        "title": "Без артикля",
        "text": "Говоримо **загалом** про людей і речі (множина, незлічувані); більшість назв міст і країн; спорт; at work, on Monday, for lunch, on foot.",
        "examples": [
          "***Elephants** are bigger than lions.*",
          "*I live in **Paris**.*",
          "*He plays **football**.*",
          "*I was **at work**.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: a, the чи без артикля?",
        "intro": "Як у Grammar Bank.",
        "items": [
          {
            "type": "choice",
            "q": "My parents are both ___ doctors.",
            "options": [
              "—",
              "the",
              "a"
            ],
            "answer": 0,
            "explain": "Множина, загалом → **без артикля**."
          },
          {
            "type": "choice",
            "q": "We live on ___ west coast of France.",
            "options": [
              "the",
              "a",
              "—"
            ],
            "answer": 0,
            "explain": "**the** west coast"
          },
          {
            "type": "choice",
            "q": "My son's been ___ plumber for about five years.",
            "options": [
              "a",
              "the",
              "—"
            ],
            "answer": 0,
            "explain": "Професія → **a**."
          },
          {
            "type": "choice",
            "q": "That bike's blue but ___ one I had was red.",
            "options": [
              "the",
              "a",
              "—"
            ],
            "answer": 0,
            "explain": "Конкретний → **the**."
          },
          {
            "type": "choice",
            "q": "I was at ___ work when you called yesterday.",
            "options": [
              "—",
              "the",
              "a"
            ],
            "answer": 0,
            "explain": "**at work** — без артикля."
          },
          {
            "type": "choice",
            "q": "Yuri Gagarin was ___ first man in space.",
            "options": [
              "the",
              "a",
              "—"
            ],
            "answer": 0,
            "explain": "**the** first"
          },
          {
            "type": "choice",
            "q": "I grew up in ___ Delhi.",
            "options": [
              "—",
              "the",
              "a"
            ],
            "answer": 0,
            "explain": "Місто → без артикля."
          },
          {
            "type": "choice",
            "q": "I've just bought ___ new pair of trainers.",
            "options": [
              "a",
              "the",
              "—"
            ],
            "answer": 0,
            "explain": "Перша згадка → **a**."
          },
          {
            "type": "choice",
            "q": "Do you think it's usual for ___ people to work too hard these days?",
            "options": [
              "—",
              "the",
              "a"
            ],
            "answer": 0,
            "explain": "Загалом → без артикля."
          }
        ]
      },
      {
        "title": "Граматика: виправ помилку",
        "intro": "Напиши правильне речення.",
        "items": [
          {
            "type": "gap",
            "q": "I have mobile phone.",
            "hint": "",
            "answer": [
              "I have a mobile phone."
            ],
            "explain": "**a** mobile phone"
          },
          {
            "type": "gap",
            "q": "I think YouTube is best platform for video sharing.",
            "hint": "",
            "answer": [
              "I think YouTube is the best platform for video sharing."
            ],
            "explain": "**the** best"
          },
          {
            "type": "gap",
            "q": "Bobby's girlfriend is engineer.",
            "hint": "",
            "answer": [
              "Bobby's girlfriend is an engineer."
            ],
            "explain": "**an** engineer"
          },
          {
            "type": "gap",
            "q": "The women live longer than men.",
            "hint": "",
            "answer": [
              "Women live longer than men."
            ],
            "explain": "Загалом — без the."
          },
          {
            "type": "gap",
            "q": "We looked up and saw an aeroplane in sky.",
            "hint": "",
            "answer": [
              "We looked up and saw an aeroplane in the sky."
            ],
            "explain": "**the** sky"
          },
          {
            "type": "gap",
            "q": "My wife and I have lived in USA for several years.",
            "hint": "",
            "answer": [
              "My wife and I have lived in the USA for several years."
            ],
            "explain": "**the** USA"
          }
        ]
      },
      {
        "title": "Граматика: My first YouTube video",
        "intro": "Напиши a, an, the або «no», якщо артикль не потрібен.",
        "items": [
          {
            "type": "gap",
            "q": "___ first time I was on YouTube I was eight years old.",
            "hint": "",
            "answer": [
              "The",
              "the"
            ],
            "explain": "**The** first time"
          },
          {
            "type": "gap",
            "q": "I was living in ___ Wales.",
            "hint": "",
            "answer": [
              "—",
              "-",
              "no",
              "no article"
            ],
            "explain": "Країна → без артикля."
          },
          {
            "type": "gap",
            "q": "I had ___ new dog and I wanted to make a video.",
            "hint": "",
            "answer": [
              "a"
            ],
            "explain": "**a** new dog"
          },
          {
            "type": "gap",
            "q": "Unfortunately, ___ dogs don't always understand the plans of eight-year-olds.",
            "hint": "",
            "answer": [
              "—",
              "-",
              "no",
              "no article"
            ],
            "explain": "Загалом → без артикля."
          },
          {
            "type": "gap",
            "q": "She lay on ___ floor and closed her eyes.",
            "hint": "",
            "answer": [
              "the"
            ],
            "explain": "**the** floor"
          },
          {
            "type": "gap",
            "q": "I gave her ___ old toy to play with.",
            "hint": "",
            "answer": [
              "an"
            ],
            "explain": "**an** old toy"
          },
          {
            "type": "gap",
            "q": "Suddenly, the dog bit me on ___ nose.",
            "hint": "",
            "answer": [
              "the"
            ],
            "explain": "**the** nose"
          }
        ]
      },
      {
        "title": "Лексика: технології",
        "intro": "Обери правильне дієслово.",
        "items": [
          {
            "type": "choice",
            "q": "When we ___ the website last year, we didn't expect so many visitors.",
            "options": [
              "launched",
              "made",
              "did"
            ],
            "answer": 0,
            "explain": "**launch** a website"
          },
          {
            "type": "choice",
            "q": "Some of her videos have ___ viral.",
            "options": [
              "gone",
              "made",
              "got"
            ],
            "answer": 0,
            "explain": "**go viral**"
          },
          {
            "type": "choice",
            "q": "Excuse me, can I borrow your phone? I need to ___ a call.",
            "options": [
              "make",
              "do",
              "take"
            ],
            "answer": 0,
            "explain": "**make a call**"
          },
          {
            "type": "choice",
            "q": "My new website ___ live tomorrow afternoon!",
            "options": [
              "goes",
              "makes",
              "takes"
            ],
            "answer": 0,
            "explain": "**go live**"
          },
          {
            "type": "choice",
            "q": "The food looked amazing, so I ___ a photo.",
            "options": [
              "took",
              "made",
              "did"
            ],
            "answer": 0,
            "explain": "**take a photo**"
          },
          {
            "type": "choice",
            "q": "It's easy to ___ an account. You just use your email.",
            "options": [
              "create",
              "do",
              "go"
            ],
            "answer": 0,
            "explain": "**create an account**"
          },
          {
            "type": "choice",
            "q": "I use this website to ___ information about history.",
            "options": [
              "find",
              "make",
              "take"
            ],
            "answer": 0,
            "explain": "**find information**"
          },
          {
            "type": "choice",
            "q": "Why don't you ___ an app to track your fitness?",
            "options": [
              "download",
              "launch",
              "go"
            ],
            "answer": 0,
            "explain": "**download an app**"
          }
        ]
      },
      {
        "title": "Лексика: утворення слів",
        "intro": "Напиши правильну форму слова.",
        "items": [
          {
            "type": "gap",
            "q": "My uncle is an ___. He's always building strange machines! (invent)",
            "hint": "людина",
            "answer": [
              "inventor"
            ],
            "explain": "**inventor**"
          },
          {
            "type": "gap",
            "q": "I've spent fifteen years in ___: school and university. (educate)",
            "hint": "іменник",
            "answer": [
              "education"
            ],
            "explain": "**education**"
          },
          {
            "type": "gap",
            "q": "The party was a ___. Everyone loved the food. (succeed)",
            "hint": "іменник",
            "answer": [
              "success"
            ],
            "explain": "**success**"
          },
          {
            "type": "gap",
            "q": "Our president is a good ___. Everyone respects her. (lead)",
            "hint": "людина",
            "answer": [
              "leader"
            ],
            "explain": "**leader**"
          },
          {
            "type": "gap",
            "q": "The ___ weighed more than 1 kg. (invent)",
            "hint": "іменник",
            "answer": [
              "invention"
            ],
            "explain": "**invention**"
          },
          {
            "type": "gap",
            "q": "Tim Berners-Lee was the ___ of the first webpage. (create)",
            "hint": "людина",
            "answer": [
              "creator"
            ],
            "explain": "**creator**"
          },
          {
            "type": "gap",
            "q": "Martin Cooper was an ___ of Motorola. (employ)",
            "hint": "людина",
            "answer": [
              "employee"
            ],
            "explain": "**employee**"
          },
          {
            "type": "gap",
            "q": "He called a ___ to say he'd won the race. (compete)",
            "hint": "людина",
            "answer": [
              "competitor"
            ],
            "explain": "**competitor**"
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Відповідай уголос. Стеж за артиклями.",
      "questions": [
        "What social media do you use and why?",
        "Do you take pictures or make videos on your phone? Do you post them?",
        "Can you remember the first time you downloaded an app or shared a video?",
        "What are your favourite websites for news, shopping, studying?",
        "Which apps do you use to learn English?",
        "Tell me about an important 'first' in your life: first day at school, first flight, first home.",
        "Which invention changed the world the most?",
        "How have mobile phones changed the way we communicate?"
      ],
      "phrases": [
        "The first time I … was …",
        "I use … to find information about …",
        "I downloaded an app called …",
        "It went viral.",
        "The best website for … is …",
        "I think the most important invention is …"
      ]
    }
  }
  ,
  {
    "level": "B1",
    "lesson": "4C",
    "title": "B1 · 4C Sports and games",
    "rules": [
      {
        "title": "Мета і організація",
        "text": "The aim / goal of the game is to… · There are (six players). · It is played (on a court / outdoors). · It consists of / is made of… · It lasts / takes (one hour).",
        "examples": [
          "*The **aim of the game is to** score goals.*",
          "*It **is played** on a court.* (не *is play*)",
          "*It **lasts** one hour.*"
        ]
      },
      {
        "title": "Порядок дій",
        "text": "First, / To start, … · Then / Next, … · After that, …",
        "examples": [
          "***To start**, you throw a coin. **After that**, you move.*"
        ]
      },
      {
        "title": "Правила",
        "text": "You score / succeed **by** + -ing. · You can… · You have to / must… · You can't / mustn't… (без to після must, can).",
        "examples": [
          "*You score **by shooting** the ball into the goal.*",
          "*You **must** move forward.* (не *must to move*)",
          "*You **can't** touch the ball with your hands.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: обери правильне слово",
        "intro": "Як у Grammar Bank.",
        "items": [
          {
            "type": "choice",
            "q": "The ___ of this game is to win points.",
            "options": [
              "aim",
              "score",
              "time"
            ],
            "answer": 0,
            "explain": "The **aim** of the game"
          },
          {
            "type": "choice",
            "q": "The game is ___ outdoors.",
            "options": [
              "played",
              "play",
              "for play"
            ],
            "answer": 0,
            "explain": "is **played**"
          },
          {
            "type": "choice",
            "q": "___ start the game, you throw a coin.",
            "options": [
              "To",
              "For",
              "At"
            ],
            "answer": 0,
            "explain": "**To start**"
          },
          {
            "type": "choice",
            "q": "This board game ___ about an hour.",
            "options": [
              "lasts",
              "makes",
              "has"
            ],
            "answer": 0,
            "explain": "**lasts**"
          },
          {
            "type": "choice",
            "q": "To take part, you ___ to be under sixteen.",
            "options": [
              "have",
              "must",
              "can't"
            ],
            "answer": 0,
            "explain": "**have to**"
          },
          {
            "type": "choice",
            "q": "You win the match ___ scoring more points.",
            "options": [
              "by",
              "for",
              "in"
            ],
            "answer": 0,
            "explain": "**by** + -ing"
          },
          {
            "type": "choice",
            "q": "You ___ kick the other players.",
            "options": [
              "mustn't",
              "score",
              "haven't"
            ],
            "answer": 0,
            "explain": "**mustn't**"
          },
          {
            "type": "choice",
            "q": "First, you swim. ___, you run.",
            "options": [
              "After that",
              "On",
              "After then"
            ],
            "answer": 0,
            "explain": "**After that**"
          },
          {
            "type": "choice",
            "q": "The game consists ___ a board and some cards.",
            "options": [
              "of",
              "with",
              "by"
            ],
            "answer": 0,
            "explain": "consists **of**"
          }
        ]
      },
      {
        "title": "Граматика: виправ помилку",
        "intro": "Напиши правильне речення.",
        "items": [
          {
            "type": "gap",
            "q": "The game is play on a board.",
            "hint": "",
            "answer": [
              "The game is played on a board."
            ],
            "explain": "is **played**"
          },
          {
            "type": "gap",
            "q": "The goal are to get to the end of the board.",
            "hint": "",
            "answer": [
              "The goal is to get to the end of the board."
            ],
            "explain": "The goal **is**"
          },
          {
            "type": "gap",
            "q": "There is two to three players.",
            "hint": "",
            "answer": [
              "There are two to three players."
            ],
            "explain": "There **are**"
          },
          {
            "type": "gap",
            "q": "Then, you must to move forward.",
            "hint": "",
            "answer": [
              "Then, you must move forward.",
              "Then you must move forward."
            ],
            "explain": "must **move**"
          },
          {
            "type": "gap",
            "q": "After then, read the instructions.",
            "hint": "",
            "answer": [
              "After that, read the instructions.",
              "After that read the instructions."
            ],
            "explain": "**After that**"
          },
          {
            "type": "gap",
            "q": "You succeed for getting to the end first.",
            "hint": "",
            "answer": [
              "You succeed by getting to the end first."
            ],
            "explain": "succeed **by**"
          }
        ]
      },
      {
        "title": "Лексика: спорт та ігри",
        "intro": "Обери правильне слово.",
        "items": [
          {
            "type": "choice",
            "q": "Do you take ___ in any sports?",
            "options": [
              "part",
              "place",
              "role"
            ],
            "answer": 0,
            "explain": "**take part in**"
          },
          {
            "type": "choice",
            "q": "I don't ___ any team, but I watch football on TV.",
            "options": [
              "support",
              "win",
              "play"
            ],
            "answer": 0,
            "explain": "**support** a team"
          },
          {
            "type": "choice",
            "q": "I don't understand how you ___ points in rugby.",
            "options": [
              "score",
              "make",
              "take"
            ],
            "answer": 0,
            "explain": "**score** points"
          },
          {
            "type": "choice",
            "q": "We have a chess set and other ___ games.",
            "options": [
              "board",
              "team",
              "video"
            ],
            "answer": 0,
            "explain": "**board games**"
          },
          {
            "type": "choice",
            "q": "We won the final! We're the ___!",
            "options": [
              "champions",
              "fans",
              "referees"
            ],
            "answer": 0,
            "explain": "**champions**"
          },
          {
            "type": "choice",
            "q": "The match ended 2–2. It was a ___.",
            "options": [
              "draw",
              "win",
              "pass"
            ],
            "answer": 0,
            "explain": "**draw** — нічия."
          }
        ]
      },
      {
        "title": "Лексика: обладнання, люди, місця",
        "intro": "Що це?",
        "items": [
          {
            "type": "choice",
            "q": "You hit the ball with it in tennis.",
            "options": [
              "racquet",
              "bat",
              "stick"
            ],
            "answer": 0,
            "explain": "**racquet**"
          },
          {
            "type": "choice",
            "q": "You hit the ball with it in baseball.",
            "options": [
              "bat",
              "racquet",
              "court"
            ],
            "answer": 0,
            "explain": "**bat**"
          },
          {
            "type": "choice",
            "q": "The person who controls the match.",
            "options": [
              "referee",
              "goalkeeper",
              "player"
            ],
            "answer": 0,
            "explain": "**referee**"
          },
          {
            "type": "choice",
            "q": "The player who stops the ball near the goal.",
            "options": [
              "goalkeeper",
              "referee",
              "fan"
            ],
            "answer": 0,
            "explain": "**goalkeeper**"
          },
          {
            "type": "choice",
            "q": "Where you play tennis or basketball.",
            "options": [
              "court",
              "pitch",
              "field"
            ],
            "answer": 0,
            "explain": "**court**"
          },
          {
            "type": "choice",
            "q": "Where you play football.",
            "options": [
              "pitch",
              "court",
              "track"
            ],
            "answer": 0,
            "explain": "**pitch**"
          }
        ]
      },
      {
        "title": "Повторення уроку: Chinese Chess",
        "intro": "Встав слово: First, is played, lasts, must, Then, There are, You can, you can't.",
        "items": [
          {
            "type": "gap",
            "q": "Chinese Chess ___ on a wooden board.",
            "hint": "2 слова",
            "answer": [
              "is played"
            ],
            "explain": "**is played**"
          },
          {
            "type": "gap",
            "q": "___ two players and each player has sixteen pieces.",
            "hint": "2 слова",
            "answer": [
              "There are"
            ],
            "explain": "**There are**"
          },
          {
            "type": "gap",
            "q": "___, you take out the board and place the pieces.",
            "hint": "",
            "answer": [
              "First"
            ],
            "explain": "**First**"
          },
          {
            "type": "gap",
            "q": "___, you choose a player to start.",
            "hint": "",
            "answer": [
              "Then"
            ],
            "explain": "**Then**"
          },
          {
            "type": "gap",
            "q": "When a piece is captured, it is removed and ___ use it again.",
            "hint": "2 слова",
            "answer": [
              "you can't",
              "you cannot"
            ],
            "explain": "**you can't**"
          },
          {
            "type": "gap",
            "q": "The game usually ___ between twenty minutes and several hours.",
            "hint": "",
            "answer": [
              "lasts"
            ],
            "explain": "**lasts**"
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Поясни правила вголос: aim, There are…, It is played…, First… Then…, You can / must / mustn't…",
      "questions": [
        "Do you take part in any sports? Which ones?",
        "Are you a fan of any teams or players?",
        "Do you think chess and e-sports are sports? Why?",
        "What video games or board games do you play?",
        "Explain the rules of your favourite sport or game.",
        "Explain the rules of a game from your childhood.",
        "Invent a new sport: a mixture of two sports. How do you play it?",
        "Which sport would you like to try? Why?"
      ],
      "phrases": [
        "The aim of the game is to …",
        "There are … players in each team.",
        "It is played on a court / outdoors.",
        "To start, … Then, … After that, …",
        "You score by …-ing.",
        "You mustn't …"
      ]
    }
  }
  ,
  {
    "level": "B1",
    "lesson": "4D",
    "title": "B1 · 4D Memorable journeys",
    "rules": [
      {
        "title": "Present perfect + найвищий ступінь",
        "text": "Найкращий / найгірший досвід **за все життя**: the + superlative + I've (ever) + past participle. **ever** стоїть між have і дієсловом.",
        "examples": [
          "*It's **the best** film **I've seen**.*",
          "*It's **the nicest** trip **I've ever been** on.*",
          "*That's **the worst** restaurant **I've ever been** to.*",
          "*This is **the most beautiful** car **I've ever seen**.*"
        ]
      },
      {
        "title": "Типові помилки",
        "text": "the **most** + довгий прикметник (без of); past participle, а не past simple; **have** обов'язкове.",
        "examples": [
          "*It's the **most memorable** journey I've ever been on.* (не *most of memorable*)",
          "*the biggest car I've ever **driven*** (не *drove*)",
          "*the bumpiest road **I've** ever seen* (не *I ever seen*)"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: з'єднай половинки",
        "intro": "Обери закінчення.",
        "items": [
          {
            "type": "choice",
            "q": "This is the slowest car ___",
            "options": [
              "I've ever driven.",
              "I've ever met.",
              "you've asked me."
            ],
            "answer": 0,
            "explain": "car → **driven**"
          },
          {
            "type": "choice",
            "q": "Claire is the most unusual person ___",
            "options": [
              "I've ever met.",
              "I've ever cooked.",
              "I've read."
            ],
            "answer": 0,
            "explain": "person → **met**"
          },
          {
            "type": "choice",
            "q": "I think that was the worst meal ___",
            "options": [
              "I've ever cooked.",
              "I've ever stayed in.",
              "I've ever met."
            ],
            "answer": 0,
            "explain": "meal → **cooked**"
          },
          {
            "type": "choice",
            "q": "This is the most expensive hotel ___",
            "options": [
              "I've ever stayed in.",
              "I've ever driven.",
              "I've read."
            ],
            "answer": 0,
            "explain": "hotel → **stayed in**"
          },
          {
            "type": "choice",
            "q": "That's the most interesting question ___",
            "options": [
              "you've asked me.",
              "I've ever cooked.",
              "I've ever driven."
            ],
            "answer": 0,
            "explain": "question → **asked**"
          },
          {
            "type": "choice",
            "q": "This is the saddest book ___",
            "options": [
              "I've read.",
              "I've ever stayed in.",
              "I've ever met."
            ],
            "answer": 0,
            "explain": "book → **read**"
          }
        ]
      },
      {
        "title": "Граматика: виправ помилку",
        "intro": "Напиши правильне речення.",
        "items": [
          {
            "type": "gap",
            "q": "It's the most of memorable journey I've ever been on.",
            "hint": "",
            "answer": [
              "It's the most memorable journey I've ever been on."
            ],
            "explain": "the **most memorable**"
          },
          {
            "type": "gap",
            "q": "This is the biggest car I've ever drove.",
            "hint": "",
            "answer": [
              "This is the biggest car I've ever driven."
            ],
            "explain": "**driven**"
          },
          {
            "type": "gap",
            "q": "It's the bumpiest road I ever seen.",
            "hint": "",
            "answer": [
              "It's the bumpiest road I've ever seen."
            ],
            "explain": "**I've** ever seen"
          },
          {
            "type": "gap",
            "q": "He's the more intelligent child I've ever met.",
            "hint": "",
            "answer": [
              "He's the most intelligent child I've ever met."
            ],
            "explain": "the **most** intelligent"
          },
          {
            "type": "gap",
            "q": "It was best meal I've ever eaten.",
            "hint": "",
            "answer": [
              "It was the best meal I've ever eaten."
            ],
            "explain": "**the** best"
          },
          {
            "type": "gap",
            "q": "This is the longest book she is ever written.",
            "hint": "",
            "answer": [
              "This is the longest book she has ever written.",
              "This is the longest book she's ever written."
            ],
            "explain": "she **has** ever written"
          }
        ]
      },
      {
        "title": "Граматика: розкрий дужки",
        "intro": "Напиши правильну форму.",
        "items": [
          {
            "type": "gap",
            "q": "That's ___ joke I've ever heard. (funny)",
            "hint": "",
            "answer": [
              "the funniest"
            ],
            "explain": "**the funniest**"
          },
          {
            "type": "gap",
            "q": "You're the most helpful neighbour we ___. (ever / have)",
            "hint": "",
            "answer": [
              "'ve ever had",
              "have ever had"
            ],
            "explain": "**'ve ever had**"
          },
          {
            "type": "gap",
            "q": "This is ___ storm I've ever seen. (bad)",
            "hint": "",
            "answer": [
              "the worst"
            ],
            "explain": "**the worst**"
          },
          {
            "type": "gap",
            "q": "It was the most boring holiday I ___ on. (go)",
            "hint": "",
            "answer": [
              "'ve ever been",
              "'ve been",
              "have been",
              "have ever been"
            ],
            "explain": "**'ve been** on"
          },
          {
            "type": "gap",
            "q": "Jake is ___ manager I've had. (patient)",
            "hint": "",
            "answer": [
              "the most patient"
            ],
            "explain": "**the most patient**"
          },
          {
            "type": "gap",
            "q": "That's the silliest thing I ___ you say. (ever / hear)",
            "hint": "",
            "answer": [
              "'ve ever heard",
              "have ever heard"
            ],
            "explain": "**'ve ever heard**"
          }
        ]
      },
      {
        "title": "Лексика: подорож",
        "intro": "Обери правильне слово.",
        "items": [
          {
            "type": "choice",
            "q": "Outside the city the roads are very ___.",
            "options": [
              "bumpy",
              "memorable",
              "stuck"
            ],
            "answer": 0,
            "explain": "**bumpy**"
          },
          {
            "type": "choice",
            "q": "His car got ___ in the river.",
            "options": [
              "stuck",
              "lost",
              "bumpy"
            ],
            "answer": 0,
            "explain": "**got stuck**"
          },
          {
            "type": "choice",
            "q": "The car stopped. We'd run ___ of petrol.",
            "options": [
              "out",
              "off",
              "away"
            ],
            "answer": 0,
            "explain": "**run out of**"
          },
          {
            "type": "choice",
            "q": "Neither of us knew the city, so we got ___ several times.",
            "options": [
              "lost",
              "stuck",
              "out"
            ],
            "answer": 0,
            "explain": "**got lost**"
          },
          {
            "type": "choice",
            "q": "We stopped and decided to ___ for the night.",
            "options": [
              "camp",
              "run",
              "drive"
            ],
            "answer": 0,
            "explain": "**camp**"
          },
          {
            "type": "choice",
            "q": "It was ___ because the views were amazing.",
            "options": [
              "memorable",
              "bumpy",
              "lost"
            ],
            "answer": 0,
            "explain": "**memorable**"
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Розкажи вголос: використовуй the best / the most … I've ever …",
      "questions": [
        "What's the most memorable journey you've ever been on?",
        "What's the best holiday you've ever had?",
        "What's the worst hotel you've ever stayed in?",
        "What's the most interesting place you've ever been to?",
        "Have you ever got lost or run out of petrol? What happened?",
        "Would you like to do a difficult road trip? Why / why not?",
        "What's the best film you've ever seen?",
        "Who is the most interesting person you've ever met?"
      ],
      "phrases": [
        "The most memorable journey I've ever been on was …",
        "It was my first time in …",
        "It was one of the most amazing …",
        "It was memorable because …",
        "The journey took … days.",
        "… is definitely the most interesting place I've been to."
      ]
    }
  }
  ,
  {
    "level": "B1",
    "lesson": "5C",
    "title": "B1 · 5C Good news, bad news",
    "rules": [
      {
        "title": "Повідомити новини",
        "text": "Добрі: Guess what! · I've got some (amazing) news. · I'm really pleased to tell you… Погані: Bad news, I'm afraid. · Unfortunately, … · There's something I need to tell you. Будь-які: You won't believe this (but)… · I've got something to tell you. · You know …? Well, …",
        "examples": [
          "***Guess what!** I'm moving house tomorrow.*",
          "***Bad news, I'm afraid.** I lost my wallet.*"
        ]
      },
      {
        "title": "Відреагувати",
        "text": "На добрі: Wow, that's amazing / fantastic! · That's wonderful news! · I'm so pleased for you. · Congratulations! · Well done! На погані: That's terrible / awful. · I'm really sorry. · What a shame. · I'm sorry to hear that.",
        "examples": [
          "*That's wonderful news! **I'm so pleased for you.***",
          "*Oh no! **I'm sorry to hear that.***"
        ]
      }
    ],
    "sections": [
      {
        "title": "Допиши фразу",
        "intro": "Перша літера вже є.",
        "items": [
          {
            "type": "gap",
            "q": "G___ what! I'm moving house tomorrow.",
            "hint": "",
            "answer": [
              "Guess"
            ],
            "explain": "**Guess** what!"
          },
          {
            "type": "gap",
            "q": "Really? Wow, that's w___!",
            "hint": "",
            "answer": [
              "wonderful"
            ],
            "explain": "**wonderful**"
          },
          {
            "type": "gap",
            "q": "Bad news, I'm a___.",
            "hint": "",
            "answer": [
              "afraid"
            ],
            "explain": "I'm **afraid**"
          },
          {
            "type": "gap",
            "q": "I lost my wallet. — Oh no! That's t___.",
            "hint": "",
            "answer": [
              "terrible"
            ],
            "explain": "**terrible**"
          },
          {
            "type": "gap",
            "q": "There's something I n___ to tell you.",
            "hint": "",
            "answer": [
              "need"
            ],
            "explain": "I **need** to tell you"
          },
          {
            "type": "gap",
            "q": "I'm going to have a baby! — C___!",
            "hint": "",
            "answer": [
              "Congratulations"
            ],
            "explain": "**Congratulations!**"
          },
          {
            "type": "gap",
            "q": "I can't b___ it! I'm so pleased for you!",
            "hint": "",
            "answer": [
              "believe"
            ],
            "explain": "**believe**"
          }
        ]
      },
      {
        "title": "Обери реакцію",
        "intro": "Що краще сказати?",
        "items": [
          {
            "type": "choice",
            "q": "I passed my driving test!",
            "options": [
              "Well done! That's great news!",
              "What a shame.",
              "I'm sorry to hear that."
            ],
            "answer": 0,
            "explain": "Добра новина."
          },
          {
            "type": "choice",
            "q": "I've lost my job.",
            "options": [
              "Oh no. I'm sorry to hear that.",
              "Congratulations!",
              "I'm so pleased for you."
            ],
            "answer": 0,
            "explain": "Погана новина."
          },
          {
            "type": "choice",
            "q": "We got engaged last week!",
            "options": [
              "That's awesome! Congratulations to you both!",
              "That's awful.",
              "What a shame."
            ],
            "answer": 0,
            "explain": "Добра новина."
          },
          {
            "type": "choice",
            "q": "I failed my exams again.",
            "options": [
              "What a shame. I'm really sorry.",
              "Wow, that's amazing!",
              "Well done!"
            ],
            "answer": 0,
            "explain": "Погана новина."
          },
          {
            "type": "choice",
            "q": "You won't believe this, but I got a promotion!",
            "options": [
              "Really? That's amazing!",
              "That's terrible.",
              "I'm afraid."
            ],
            "answer": 0,
            "explain": "Добра новина."
          }
        ]
      },
      {
        "title": "Розстав слова",
        "intro": "Напиши фразу повністю.",
        "items": [
          {
            "type": "gap",
            "q": "this / believe / but / you / won't — we're getting married.",
            "hint": "",
            "answer": [
              "You won't believe this, but",
              "You won't believe this but"
            ],
            "explain": "**You won't believe this, but** …"
          },
          {
            "type": "gap",
            "q": "good / that / news / is",
            "hint": "",
            "answer": [
              "That is good news",
              "That is good news!"
            ],
            "explain": "**That is good news!**"
          },
          {
            "type": "gap",
            "q": "something / tell / you / got / to — I've …",
            "hint": "",
            "answer": [
              "I've got something to tell you",
              "got something to tell you"
            ],
            "explain": "I've **got something to tell you**"
          },
          {
            "type": "gap",
            "q": "a / shame / what",
            "hint": "",
            "answer": [
              "What a shame",
              "What a shame."
            ],
            "explain": "**What a shame.**"
          },
          {
            "type": "gap",
            "q": "believe / I / it / can't",
            "hint": "",
            "answer": [
              "I can't believe it",
              "I can't believe it!"
            ],
            "explain": "**I can't believe it!**"
          }
        ]
      },
      {
        "title": "Лексика: події",
        "intro": "Обери правильне дієслово.",
        "items": [
          {
            "type": "choice",
            "q": "I ___ my driving test! I'm so happy.",
            "options": [
              "passed",
              "won",
              "got"
            ],
            "answer": 0,
            "explain": "**pass** a test"
          },
          {
            "type": "choice",
            "q": "I ___ my accountancy exams for the third time.",
            "options": [
              "failed",
              "lost",
              "broke"
            ],
            "answer": 0,
            "explain": "**fail** exams"
          },
          {
            "type": "choice",
            "q": "I ___ promoted, so I'm earning more money.",
            "options": [
              "got",
              "had",
              "made"
            ],
            "answer": 0,
            "explain": "**get promoted**"
          },
          {
            "type": "choice",
            "q": "My sister has ___ a baby.",
            "options": [
              "had",
              "got",
              "made"
            ],
            "answer": 0,
            "explain": "**have a baby**"
          },
          {
            "type": "choice",
            "q": "I ___ an argument with a friend.",
            "options": [
              "had",
              "made",
              "did"
            ],
            "answer": 0,
            "explain": "**have an argument**"
          },
          {
            "type": "choice",
            "q": "How did you ___ your last birthday?",
            "options": [
              "celebrate",
              "win",
              "pass"
            ],
            "answer": 0,
            "explain": "**celebrate** a birthday"
          },
          {
            "type": "choice",
            "q": "Why did you last ___ house?",
            "options": [
              "move",
              "change",
              "go"
            ],
            "answer": 0,
            "explain": "**move house**"
          },
          {
            "type": "choice",
            "q": "Have you ever ___ a competition?",
            "options": [
              "won",
              "passed",
              "got"
            ],
            "answer": 0,
            "explain": "**win** a competition"
          },
          {
            "type": "choice",
            "q": "They got ___ last week. The wedding is in June.",
            "options": [
              "engaged",
              "married",
              "promoted"
            ],
            "answer": 0,
            "explain": "**get engaged**"
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Розіграй вголос: повідом новину → відреагуй.",
      "questions": [
        "Has anything exciting happened to you in the last month?",
        "When was the last time you had an argument? What was it about?",
        "How did you celebrate your last birthday?",
        "Have you ever broken your phone or laptop? What happened?",
        "Have you ever won a competition?",
        "Tell a friend a piece of good news. How do they react?",
        "Tell a friend a piece of bad news. How do they react?",
        "What is the best news you've heard this year?"
      ],
      "phrases": [
        "Guess what!",
        "I've got some amazing news.",
        "Bad news, I'm afraid.",
        "You won't believe this, but …",
        "That's wonderful news! I'm so pleased for you.",
        "Oh no! I'm sorry to hear that."
      ]
    }
  }
  ,
  {
    "level": "B1",
    "lesson": "5D",
    "title": "B1 · 5D News in the future",
    "rules": [
      {
        "title": "will",
        "text": "Впевнений прогноз.",
        "examples": [
          "*I think the price of petrol **will go up**.*",
          "*I'm sure he **will get** the job.*"
        ]
      },
      {
        "title": "might",
        "text": "Не впевнений.",
        "examples": [
          "*They **might win** the game, but they **might not**.*"
        ]
      },
      {
        "title": "be going to",
        "text": "Прогноз, коли **бачимо ознаки**.",
        "examples": [
          "*Look at those black clouds — it**'s going to rain**!*"
        ]
      },
      {
        "title": "probably / definitely",
        "text": "Після **will**, але **перед won't**. З going to: be + probably / definitely + going to.",
        "examples": [
          "*She**'ll definitely pass** the exam.*",
          "*She **probably won't** call again.* (не *won't probably*)",
          "*She**'s probably going to** miss the bus.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: обери правильне",
        "intro": "Обери правильний варіант.",
        "items": [
          {
            "type": "choice",
            "q": "I'm sure you ___ well tomorrow.",
            "options": [
              "'ll play",
              "play",
              "might to play"
            ],
            "answer": 0,
            "explain": "Впевнений → **will**."
          },
          {
            "type": "choice",
            "q": "You ___ get a message from Jon later.",
            "options": [
              "might",
              "probably might",
              "will might"
            ],
            "answer": 0,
            "explain": "Не впевнений → **might**."
          },
          {
            "type": "choice",
            "q": "It ___ be warm enough to swim in the sea.",
            "options": [
              "probably won't",
              "won't probably",
              "not will probably"
            ],
            "answer": 0,
            "explain": "**probably won't**"
          },
          {
            "type": "choice",
            "q": "Look at the sky! It ___ rain.",
            "options": [
              "'s going to",
              "might to",
              "will to"
            ],
            "answer": 0,
            "explain": "Є ознаки → **going to**."
          },
          {
            "type": "choice",
            "q": "I ___ see you tonight.",
            "options": [
              "'ll definitely",
              "definitely will to",
              "will definitely to"
            ],
            "answer": 0,
            "explain": "**'ll definitely**"
          },
          {
            "type": "choice",
            "q": "I ___ have an early night tonight.",
            "options": [
              "'m probably going to",
              "'m going probably to",
              "probably am to"
            ],
            "answer": 0,
            "explain": "**'m probably going to**"
          }
        ]
      },
      {
        "title": "Граматика: виправ помилку",
        "intro": "Напиши правильне речення.",
        "items": [
          {
            "type": "gap",
            "q": "I'm sure you play well tomorrow.",
            "hint": "",
            "answer": [
              "I'm sure you'll play well tomorrow.",
              "I'm sure you will play well tomorrow."
            ],
            "explain": "you**'ll** play"
          },
          {
            "type": "gap",
            "q": "You probably might get a message from Jon later.",
            "hint": "",
            "answer": [
              "You might get a message from Jon later.",
              "You'll probably get a message from Jon later."
            ],
            "explain": "Не поєднуй probably і might."
          },
          {
            "type": "gap",
            "q": "It won't probably be warm enough to swim.",
            "hint": "",
            "answer": [
              "It probably won't be warm enough to swim."
            ],
            "explain": "**probably won't**"
          },
          {
            "type": "gap",
            "q": "There might definitely be a storm tonight.",
            "hint": "",
            "answer": [
              "There might be a storm tonight."
            ],
            "explain": "might + definitely не поєднуються."
          }
        ]
      },
      {
        "title": "Граматика: допиши прогноз",
        "intro": "Використай слова в дужках.",
        "items": [
          {
            "type": "gap",
            "q": "I ___ know my results until August. (probably / will / not)",
            "hint": "",
            "answer": [
              "probably won't",
              "probably will not"
            ],
            "explain": "**probably won't**"
          },
          {
            "type": "gap",
            "q": "They ___ to New York next year. (move / might)",
            "hint": "",
            "answer": [
              "might move"
            ],
            "explain": "**might move**"
          },
          {
            "type": "gap",
            "q": "He has done no work, so he ___ pass his exams! (definitely / not / going)",
            "hint": "",
            "answer": [
              "'s definitely not going to",
              "is definitely not going to"
            ],
            "explain": "**'s definitely not going to**"
          },
          {
            "type": "gap",
            "q": "I think the environment ___ an issue. (definitely / going / be)",
            "hint": "",
            "answer": [
              "is definitely going to be",
              "'s definitely going to be"
            ],
            "explain": "**is definitely going to be**"
          },
          {
            "type": "gap",
            "q": "It's very popular, so we ___ be able to get tickets. (not / might)",
            "hint": "",
            "answer": [
              "might not"
            ],
            "explain": "**might not**"
          }
        ]
      },
      {
        "title": "Лексика: новини",
        "intro": "Обери правильне слово.",
        "items": [
          {
            "type": "choice",
            "q": "I think ___ media like newspapers will disappear.",
            "options": [
              "print",
              "social",
              "fake"
            ],
            "answer": 0,
            "explain": "**print media**"
          },
          {
            "type": "choice",
            "q": "___ are going to be more prominent in the news.",
            "options": [
              "Celebrities",
              "Subscribers",
              "Adverts"
            ],
            "answer": 0,
            "explain": "**Celebrities**"
          },
          {
            "type": "choice",
            "q": "Click here to ___ to our app.",
            "options": [
              "subscribe",
              "advertise",
              "publish"
            ],
            "answer": 0,
            "explain": "**subscribe**"
          },
          {
            "type": "choice",
            "q": "It's hard to tell real news from ___ news.",
            "options": [
              "fake",
              "print",
              "local"
            ],
            "answer": 0,
            "explain": "**fake news**"
          },
          {
            "type": "choice",
            "q": "We won't use ___ — no adverts in our app.",
            "options": [
              "advertising",
              "influencers",
              "celebrities"
            ],
            "answer": 0,
            "explain": "**advertising**"
          },
          {
            "type": "choice",
            "q": "Users will be ___ to share their own stories.",
            "options": [
              "able",
              "going",
              "probably"
            ],
            "answer": 0,
            "explain": "will be **able** to"
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Відповідай уголос. Роби прогнози з will, might, going to, probably, definitely.",
      "questions": [
        "What kind of news interests you the most?",
        "How do you think news will change in the future?",
        "Will print media disappear? Why / why not?",
        "Where do you get your news from?",
        "Plan a news app: what will it be called? What will it include? Who will use it?",
        "What will your life be like in ten years?",
        "What will English lessons be like in the future?",
        "Will people still read books in 50 years?"
      ],
      "phrases": [
        "It will definitely have …",
        "It's going to …",
        "It probably won't have …",
        "Users will be able to …",
        "It might have …",
        "People will probably use it …"
      ]
    }
  }
  ,
  {
    "level": "B1",
    "lesson": "6A",
    "title": "B1 · 6A The two Pablos",
    "rules": [
      {
        "title": "used to",
        "text": "Звички та стани в минулому, яких **вже немає**. used to + інфінітив без to.",
        "examples": [
          "*He **used to draw** at school.*",
          "*I **used to live** in Paris.* (тепер не живу)"
        ]
      },
      {
        "title": "Заперечення і питання",
        "text": "В запереченні та питанні — **use to** (без d), бо є did.",
        "examples": [
          "*I **didn't use to like** vegetables.*",
          "***Did** you **use to play** an instrument?*"
        ]
      },
      {
        "title": "used to чи past simple?",
        "text": "Одна дія в конкретний момент → тільки past simple.",
        "examples": [
          "*I **went** to Rome in 2019.* (не *used to go*)",
          "*I **used to go** to Rome every summer.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: used to",
        "intro": "Обери правильний варіант.",
        "items": [
          {
            "type": "choice",
            "q": "Picasso ___ paint in many different styles.",
            "options": [
              "used to",
              "use to",
              "was used to"
            ],
            "answer": 0,
            "explain": "Ствердження: **used to**."
          },
          {
            "type": "choice",
            "q": "I didn't ___ like classical music.",
            "options": [
              "use to",
              "used to",
              "using to"
            ],
            "answer": 0,
            "explain": "Після didn't: **use to**."
          },
          {
            "type": "choice",
            "q": "___ you use to play an instrument?",
            "options": [
              "Did",
              "Do",
              "Were"
            ],
            "answer": 0,
            "explain": "Питання з **Did**."
          },
          {
            "type": "choice",
            "q": "We ___ to Spain last summer.",
            "options": [
              "went",
              "used to go",
              "use to go"
            ],
            "answer": 0,
            "explain": "Одна подія → **went**."
          },
          {
            "type": "choice",
            "q": "She used to ___ in a small village.",
            "options": [
              "live",
              "lived",
              "living"
            ],
            "answer": 0,
            "explain": "used to + **інфінітив**."
          },
          {
            "type": "choice",
            "q": "My brother ___ have long hair, but now he's bald.",
            "options": [
              "used to",
              "uses to",
              "is used to"
            ],
            "answer": 0,
            "explain": "Стан у минулому: **used to**."
          }
        ]
      },
      {
        "title": "Граматика: допиши з used to",
        "intro": "Використай дієслово в дужках з used to (стверджувальна, заперечна або питальна форма).",
        "items": [
          {
            "type": "gap",
            "q": "I ___ chocolate, but now I love it. (not / like)",
            "hint": "",
            "answer": [
              "didn't use to like",
              "did not use to like"
            ],
            "explain": "**didn't use to like**"
          },
          {
            "type": "gap",
            "q": "___ to school by bus when you were a child? (you / go)",
            "hint": "",
            "answer": [
              "Did you use to go"
            ],
            "explain": "**Did you use to go** …?"
          },
          {
            "type": "gap",
            "q": "When I was a child, I ___ in the garden every day. (play)",
            "hint": "",
            "answer": [
              "used to play"
            ],
            "explain": "**used to play**"
          },
          {
            "type": "gap",
            "q": "He ___ a lot of sport, but now he's lazy. (do)",
            "hint": "",
            "answer": [
              "used to do"
            ],
            "explain": "**used to do**"
          },
          {
            "type": "gap",
            "q": "They ___ TV in the evenings — they read books. (not / watch)",
            "hint": "",
            "answer": [
              "didn't use to watch",
              "did not use to watch"
            ],
            "explain": "**didn't use to watch**"
          }
        ]
      },
      {
        "title": "Лексика: мистецтво",
        "intro": "Обери правильне слово.",
        "items": [
          {
            "type": "choice",
            "q": "Casals was a great ___ — he played the cello all over the world.",
            "options": [
              "performer",
              "painter",
              "architect"
            ],
            "answer": 0,
            "explain": "**performer** — виконавець."
          },
          {
            "type": "choice",
            "q": "Picasso produced thousands of works of ___.",
            "options": [
              "art",
              "arts",
              "artist"
            ],
            "answer": 0,
            "explain": "**works of art**"
          },
          {
            "type": "choice",
            "q": "The show had hundreds of people in the ___.",
            "options": [
              "audience",
              "studio",
              "venue"
            ],
            "answer": 0,
            "explain": "**audience** — глядачі."
          },
          {
            "type": "choice",
            "q": "He drew over fifty ___ before he chose the best design.",
            "options": [
              "sketches",
              "recordings",
              "subjects"
            ],
            "answer": 0,
            "explain": "**sketches** — ескізи."
          },
          {
            "type": "choice",
            "q": "She danced in lots of famous ___ in Paris.",
            "options": [
              "venues",
              "audiences",
              "styles"
            ],
            "answer": 0,
            "explain": "**venues** — місця проведення."
          },
          {
            "type": "choice",
            "q": "You can visit the artist's ___ and see where he worked.",
            "options": [
              "studio",
              "audience",
              "image"
            ],
            "answer": 0,
            "explain": "**studio** — майстерня."
          },
          {
            "type": "choice",
            "q": "An ___ designs buildings.",
            "options": [
              "architect",
              "composer",
              "photographer"
            ],
            "answer": 0,
            "explain": "**architect**"
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Відповідай уголос. Використовуй used to / didn't use to.",
      "questions": [
        "What did you use to do in your free time when you were a child?",
        "Did you use to play an instrument or draw?",
        "What music did you use to listen to as a teenager?",
        "What didn't you use to like, but you like now?",
        "Who is your favourite artist, musician or photographer? Why?",
        "When did you last go to an art gallery or a concert?"
      ],
      "phrases": [
        "I used to …",
        "I didn't use to …",
        "When I was younger, …",
        "Now I …",
        "My favourite artist is …"
      ]
    }
  }
  ,
  {
    "level": "B1",
    "lesson": "6B",
    "title": "B1 · 6B Be creative",
    "rules": [
      {
        "title": "Порівняльний ступінь",
        "text": "Короткі прикметники: **-er + than**; довгі: **more … than**. Винятки: good → better, bad → worse, far → further.",
        "examples": [
          "*She's **taller than** me.*",
          "*It's **more interesting than** the book.*"
        ]
      },
      {
        "title": "Найвищий ступінь",
        "text": "**the -est** / **the most …**. Винятки: the best, the worst, the furthest.",
        "examples": [
          "*It's **the biggest** city in the country.*",
          "*It's **the most creative** idea.*"
        ]
      },
      {
        "title": "as … as / less … than",
        "text": "Однакові: **as + прикм. + as**. Не однакові: **not as … as**. Менше: **less … than**.",
        "examples": [
          "*He's **as tall as** his dad.*",
          "*This film is**n't as good as** the first one.*",
          "*It's **less expensive than** I thought.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: обери правильну форму",
        "intro": "Обери правильний варіант.",
        "items": [
          {
            "type": "choice",
            "q": "This painting is ___ than that one.",
            "options": [
              "more beautiful",
              "beautifuller",
              "most beautiful"
            ],
            "answer": 0,
            "explain": "Довгий прикметник → **more beautiful**."
          },
          {
            "type": "choice",
            "q": "It's ___ restaurant in town.",
            "options": [
              "the best",
              "the better",
              "the most good"
            ],
            "answer": 0,
            "explain": "good → **the best**."
          },
          {
            "type": "choice",
            "q": "My handwriting is ___ than yours.",
            "options": [
              "worse",
              "badder",
              "more bad"
            ],
            "answer": 0,
            "explain": "bad → **worse**."
          },
          {
            "type": "choice",
            "q": "She's as creative ___ her sister.",
            "options": [
              "as",
              "than",
              "like"
            ],
            "answer": 0,
            "explain": "**as … as**"
          },
          {
            "type": "choice",
            "q": "This book is ___ interesting than the film.",
            "options": [
              "less",
              "least",
              "fewer"
            ],
            "answer": 0,
            "explain": "**less … than**"
          },
          {
            "type": "choice",
            "q": "It was ___ day of the year.",
            "options": [
              "the hottest",
              "the hotest",
              "the more hot"
            ],
            "answer": 0,
            "explain": "hot → **the hottest** (подвоєння t)."
          },
          {
            "type": "choice",
            "q": "Today is ___ than yesterday.",
            "options": [
              "easier",
              "more easy",
              "easyer"
            ],
            "answer": 0,
            "explain": "easy → **easier**."
          }
        ]
      },
      {
        "title": "Граматика: допиши",
        "intro": "Напиши правильну форму прикметника в дужках.",
        "items": [
          {
            "type": "gap",
            "q": "Learning to paint is ___ than I thought. (difficult)",
            "hint": "",
            "answer": [
              "more difficult"
            ],
            "explain": "**more difficult**"
          },
          {
            "type": "gap",
            "q": "He's ___ person I know. (talented)",
            "hint": "",
            "answer": [
              "the most talented"
            ],
            "explain": "**the most talented**"
          },
          {
            "type": "gap",
            "q": "My new phone isn't as ___ as my old one. (fast)",
            "hint": "",
            "answer": [
              "fast"
            ],
            "explain": "**as fast as** — прикметник не змінюється."
          },
          {
            "type": "gap",
            "q": "Which is ___ city in the world? (big)",
            "hint": "",
            "answer": [
              "the biggest"
            ],
            "explain": "**the biggest**"
          },
          {
            "type": "gap",
            "q": "I live ___ from school than you. (far)",
            "hint": "",
            "answer": [
              "further",
              "farther"
            ],
            "explain": "**further**"
          }
        ]
      },
      {
        "title": "Лексика: творчість",
        "intro": "Обери правильне слово (споріднені слова).",
        "items": [
          {
            "type": "choice",
            "q": "All you need is a little ___.",
            "options": [
              "imagination",
              "imaginative",
              "imagine"
            ],
            "answer": 0,
            "explain": "Іменник → **imagination**."
          },
          {
            "type": "choice",
            "q": "He's a skilful and ___ cook.",
            "options": [
              "imaginative",
              "imagination",
              "imagine"
            ],
            "answer": 0,
            "explain": "Прикметник → **imaginative**."
          },
          {
            "type": "choice",
            "q": "___ is perhaps the most important skill for the future.",
            "options": [
              "Creativity",
              "Creative",
              "Create"
            ],
            "answer": 0,
            "explain": "Іменник → **Creativity**."
          },
          {
            "type": "choice",
            "q": "In what ways are you ___?",
            "options": [
              "talented",
              "talent",
              "talents"
            ],
            "answer": 0,
            "explain": "Прикметник → **talented**."
          },
          {
            "type": "choice",
            "q": "Perhaps you are keen on ___.",
            "options": [
              "photography",
              "photographic",
              "photograph"
            ],
            "answer": 0,
            "explain": "Заняття → **photography**."
          },
          {
            "type": "choice",
            "q": "You might not be very ___, but you can still be creative.",
            "options": [
              "artistic",
              "art",
              "artist"
            ],
            "answer": 0,
            "explain": "Прикметник → **artistic**."
          }
        ]
      },
      {
        "title": "Слова-зв'язки у відгуку",
        "intro": "Обери правильне слово.",
        "items": [
          {
            "type": "choice",
            "q": "The food was delicious, ___ the service was slow.",
            "options": [
              "although",
              "because of",
              "unless"
            ],
            "answer": 0,
            "explain": "**although** — хоча."
          },
          {
            "type": "choice",
            "q": "Don't buy this album ___ you're already a fan.",
            "options": [
              "unless",
              "although",
              "because of"
            ],
            "answer": 0,
            "explain": "**unless** — якщо не."
          },
          {
            "type": "choice",
            "q": "I would recommend it ___ the food.",
            "options": [
              "because of",
              "although",
              "while"
            ],
            "answer": 0,
            "explain": "**because of** + іменник."
          },
          {
            "type": "choice",
            "q": "___ it is busy, the atmosphere is friendly.",
            "options": [
              "While",
              "Unless",
              "Because of"
            ],
            "answer": 0,
            "explain": "**While** — хоча."
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Відповідай уголос. Порівнюй: -er / more / the most / as … as.",
      "questions": [
        "In what ways are you creative?",
        "Who is the most creative person you know?",
        "Is it better to be talented or hard-working? Why?",
        "Which is more creative: cooking, drawing or writing?",
        "Describe a great restaurant, film or album you'd recommend.",
        "Is your city more interesting than it was ten years ago?"
      ],
      "phrases": [
        "I'm more … than …",
        "The most creative person I know is …",
        "It isn't as … as …",
        "I would recommend it because of …",
        "Although …, …"
      ]
    }
  }
  ,
  {
    "level": "B1",
    "lesson": "6C",
    "title": "B1 · 6C Why do you think that?",
    "rules": [
      {
        "title": "Сильні прикметники",
        "text": "Сильні прикметники вже означають «дуже»: з ними **absolutely / really**, а не *very*.",
        "examples": [
          "*very bad → **terrible**; very good → **fantastic***",
          "*It was **absolutely fantastic**!* (не *very fantastic*)"
        ]
      },
      {
        "title": "Запитати думку і причину",
        "text": "What did you think of …? / What makes you say that? / Why do you think that?",
        "examples": [
          "*— **What did you think of** the film? — **In my view**, it was terrible.*",
          "*— **What makes you say that**? — **The reason is**, …*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Лексика: сильний прикметник",
        "intro": "Яке слово означає «дуже …»?",
        "items": [
          {
            "type": "choice",
            "q": "very big",
            "options": [
              "huge",
              "tiny",
              "essential"
            ],
            "answer": 0,
            "explain": "**huge**"
          },
          {
            "type": "choice",
            "q": "very small",
            "options": [
              "tiny",
              "huge",
              "horrible"
            ],
            "answer": 0,
            "explain": "**tiny**"
          },
          {
            "type": "choice",
            "q": "very interesting",
            "options": [
              "fascinating",
              "terrible",
              "essential"
            ],
            "answer": 0,
            "explain": "**fascinating**"
          },
          {
            "type": "choice",
            "q": "very important",
            "options": [
              "essential",
              "outstanding",
              "tiny"
            ],
            "answer": 0,
            "explain": "**essential**"
          },
          {
            "type": "choice",
            "q": "very difficult",
            "options": [
              "impossible",
              "fantastic",
              "huge"
            ],
            "answer": 0,
            "explain": "**impossible**"
          },
          {
            "type": "choice",
            "q": "very good",
            "options": [
              "outstanding",
              "horrible",
              "tiny"
            ],
            "answer": 0,
            "explain": "**outstanding / fantastic**"
          },
          {
            "type": "choice",
            "q": "very bad",
            "options": [
              "terrible",
              "fascinating",
              "essential"
            ],
            "answer": 0,
            "explain": "**terrible / horrible**"
          }
        ]
      },
      {
        "title": "Граматика: very чи absolutely?",
        "intro": "Обери правильний варіант.",
        "items": [
          {
            "type": "choice",
            "q": "The film was ___ fantastic!",
            "options": [
              "absolutely",
              "very",
              "a bit"
            ],
            "answer": 0,
            "explain": "Сильний прикметник → **absolutely**."
          },
          {
            "type": "choice",
            "q": "The hotel was ___ good.",
            "options": [
              "very",
              "absolutely",
              "completely"
            ],
            "answer": 0,
            "explain": "Звичайний прикметник → **very**."
          },
          {
            "type": "choice",
            "q": "The plot was ___ impossible to understand.",
            "options": [
              "absolutely",
              "very",
              "quite a bit"
            ],
            "answer": 0,
            "explain": "**absolutely impossible**"
          },
          {
            "type": "choice",
            "q": "Their flat is ___ big.",
            "options": [
              "very",
              "absolutely",
              "totally"
            ],
            "answer": 0,
            "explain": "big — звичайний → **very**."
          },
          {
            "type": "choice",
            "q": "The building is ___ huge.",
            "options": [
              "really",
              "very",
              "a little"
            ],
            "answer": 0,
            "explain": "З сильними — **really / absolutely**."
          }
        ]
      },
      {
        "title": "Фрази: думка і причина",
        "intro": "Обери правильну фразу.",
        "items": [
          {
            "type": "choice",
            "q": "— I didn't like it. — Really? ___",
            "options": [
              "What makes you say that?",
              "In my view.",
              "For me."
            ],
            "answer": 0,
            "explain": "Питаємо про причину."
          },
          {
            "type": "choice",
            "q": "___ the new building? — I love it!",
            "options": [
              "What did you think of",
              "What makes you",
              "The reason is"
            ],
            "answer": 0,
            "explain": "**What did you think of …?**"
          },
          {
            "type": "choice",
            "q": "___, it's a really new and exciting design.",
            "options": [
              "In my view",
              "What makes you say that",
              "Why do you"
            ],
            "answer": 0,
            "explain": "**In my view** — на мою думку."
          },
          {
            "type": "choice",
            "q": "___, I don't like black and white photos.",
            "options": [
              "The reason is",
              "What did you think",
              "Why do you think"
            ],
            "answer": 0,
            "explain": "**The reason is** — причина."
          },
          {
            "type": "choice",
            "q": "We disagree, but I suppose ___.",
            "options": [
              "we're all different",
              "the reason is",
              "what makes you say that"
            ],
            "answer": 0,
            "explain": "**we're all different**"
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Відповідай уголос. Використовуй сильні прикметники та фрази для думок.",
      "questions": [
        "What did you think of the last film you saw?",
        "Describe a building in your city that you think is fantastic or horrible.",
        "What's an essential thing you take on holiday?",
        "Have you ever been to a fascinating museum or exhibition?",
        "Talk about a piece of modern art. Do you like it? What makes you say that?"
      ],
      "phrases": [
        "In my view, …",
        "For me, …",
        "I would say …",
        "What makes you say that?",
        "The reason is, …",
        "It was absolutely …"
      ]
    }
  }
  ,
  {
    "level": "B1",
    "lesson": "6D",
    "title": "B1 · 6D An artist at work",
    "rules": [
      {
        "title": "Present perfect + for / since",
        "text": "Дія почалася в минулому і **триває зараз**. **for** + період, **since** + момент.",
        "examples": [
          "*I**'ve lived** here **for** eighteen years.*",
          "*He**'s worked** here **since** 2021.*"
        ]
      },
      {
        "title": "yet / already / just",
        "text": "**yet** — в запереченнях і питаннях (в кінці). **already** — вже. **just** — щойно.",
        "examples": [
          "*Rosa **hasn't arrived yet**.*",
          "*Have you finished **yet**?*",
          "*I**'ve already** seen it.*"
        ]
      },
      {
        "title": "How long …?",
        "text": "Питання про тривалість: **How long have you …?**",
        "examples": [
          "***How long have you known** her? — **For** ten years.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: for чи since?",
        "intro": "Обери правильне слово.",
        "items": [
          {
            "type": "choice",
            "q": "I've known her ___ ten years.",
            "options": [
              "for",
              "since",
              "yet"
            ],
            "answer": 0,
            "explain": "Період → **for**."
          },
          {
            "type": "choice",
            "q": "He's worked here ___ 2021.",
            "options": [
              "since",
              "for",
              "yet"
            ],
            "answer": 0,
            "explain": "Момент → **since**."
          },
          {
            "type": "choice",
            "q": "We've lived in this flat ___ last summer.",
            "options": [
              "since",
              "for",
              "already"
            ],
            "answer": 0,
            "explain": "Момент → **since**."
          },
          {
            "type": "choice",
            "q": "She's been an artist ___ a long time.",
            "options": [
              "for",
              "since",
              "just"
            ],
            "answer": 0,
            "explain": "Період → **for**."
          },
          {
            "type": "choice",
            "q": "I haven't seen him ___ Monday.",
            "options": [
              "since",
              "for",
              "yet"
            ],
            "answer": 0,
            "explain": "Момент → **since**."
          },
          {
            "type": "choice",
            "q": "They've had their dog ___ three months.",
            "options": [
              "for",
              "since",
              "already"
            ],
            "answer": 0,
            "explain": "Період → **for**."
          }
        ]
      },
      {
        "title": "Граматика: допиши",
        "intro": "Допиши present perfect або for / since / yet.",
        "items": [
          {
            "type": "gap",
            "q": "Rosa hasn't arrived ___.",
            "hint": "",
            "answer": [
              "yet"
            ],
            "explain": "**yet** — в кінці заперечення."
          },
          {
            "type": "gap",
            "q": "How long ___ you lived in Berlin?",
            "hint": "",
            "answer": [
              "have"
            ],
            "explain": "**How long have you …?**"
          },
          {
            "type": "gap",
            "q": "I ___ this artist for years. (know)",
            "hint": "",
            "answer": [
              "'ve known",
              "have known"
            ],
            "explain": "**'ve known**"
          },
          {
            "type": "gap",
            "q": "He ___ in this studio since 2015. (work)",
            "hint": "",
            "answer": [
              "'s worked",
              "has worked"
            ],
            "explain": "**has worked**"
          },
          {
            "type": "gap",
            "q": "Have you finished the sketch ___?",
            "hint": "",
            "answer": [
              "yet"
            ],
            "explain": "**yet** — в питанні."
          },
          {
            "type": "gap",
            "q": "I've been interested in art ___ I was a child.",
            "hint": "",
            "answer": [
              "since"
            ],
            "explain": "**since** + момент."
          }
        ]
      },
      {
        "title": "Лексика: художник і нагорода",
        "intro": "Обери правильне слово.",
        "items": [
          {
            "type": "choice",
            "q": "He is one of the top ___ artists — he works today.",
            "options": [
              "contemporary",
              "ancient",
              "traditional"
            ],
            "answer": 0,
            "explain": "**contemporary** — сучасний."
          },
          {
            "type": "choice",
            "q": "Yinka likes to ___ his idea on paper first.",
            "options": [
              "sketch",
              "nominate",
              "deserve"
            ],
            "answer": 0,
            "explain": "**sketch**"
          },
          {
            "type": "choice",
            "q": "I'd like to ___ my friend for the award.",
            "options": [
              "nominate",
              "deserve",
              "sketch"
            ],
            "answer": 0,
            "explain": "**nominate**"
          },
          {
            "type": "choice",
            "q": "I think Marco ___ the award.",
            "options": [
              "deserves",
              "nominates",
              "sketches"
            ],
            "answer": 0,
            "explain": "**deserves**"
          },
          {
            "type": "choice",
            "q": "She's a creative ___ — she's brilliant at everything.",
            "options": [
              "genius",
              "sculpture",
              "award"
            ],
            "answer": 0,
            "explain": "**genius**"
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Відповідай уголос. Використовуй present perfect з for / since.",
      "questions": [
        "How long have you lived in your town?",
        "How long have you known your best friend?",
        "How long have you studied English?",
        "Is there anything you haven't done yet this week?",
        "Who would you nominate for a 'creative genius' award? Why?"
      ],
      "phrases": [
        "I've lived here for / since …",
        "I've known … since …",
        "I haven't … yet.",
        "I'd like to nominate …",
        "He / She deserves the award because …"
      ]
    }
  }
  ,
  {
    "level": "B1",
    "lesson": "7A",
    "title": "B1 · 7A Good tourists",
    "rules": [
      {
        "title": "First conditional",
        "text": "Реальна ситуація в майбутньому: **If + present, will + дієслово**.",
        "examples": [
          "*If you **travel** out of season, it **will be** cheaper.*",
          "*If it **rains**, we**'ll stay** at home.*"
        ]
      },
      {
        "title": "Second conditional",
        "text": "Уявна / малоймовірна ситуація: **If + past simple, would + дієслово**.",
        "examples": [
          "*If I **had** more money, I **would travel** more.*",
          "*If I **were** you, I**'d book** a tour.*"
        ]
      },
      {
        "title": "Порядок частин",
        "text": "Частини можна поміняти. Кома — тільки коли if на початку.",
        "examples": [
          "*I'd travel more **if** I had more money.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: first чи second conditional?",
        "intro": "Обери правильний варіант.",
        "items": [
          {
            "type": "choice",
            "q": "If you ___ out of season, you'll avoid the crowds.",
            "options": [
              "travel",
              "travelled",
              "will travel"
            ],
            "answer": 0,
            "explain": "First conditional: **if + present**."
          },
          {
            "type": "choice",
            "q": "If I won the lottery, I ___ around the world.",
            "options": [
              "would travel",
              "will travel",
              "travel"
            ],
            "answer": 0,
            "explain": "Second: **would travel**."
          },
          {
            "type": "choice",
            "q": "If it rains tomorrow, we ___ to the museum.",
            "options": [
              "'ll go",
              "'d go",
              "went"
            ],
            "answer": 0,
            "explain": "Реальна ситуація → **'ll go**."
          },
          {
            "type": "choice",
            "q": "If I ___ you, I'd book the hotel now.",
            "options": [
              "were",
              "am",
              "will be"
            ],
            "answer": 0,
            "explain": "**If I were you** — порада."
          },
          {
            "type": "choice",
            "q": "What would you do if you ___ lost in a foreign city?",
            "options": [
              "got",
              "get",
              "will get"
            ],
            "answer": 0,
            "explain": "Second: **if + past**."
          },
          {
            "type": "choice",
            "q": "We won't find accommodation if we ___ book soon.",
            "options": [
              "don't",
              "didn't",
              "won't"
            ],
            "answer": 0,
            "explain": "First: **if + present**."
          }
        ]
      },
      {
        "title": "Граматика: допиши",
        "intro": "Напиши правильну форму дієслова в дужках.",
        "items": [
          {
            "type": "gap",
            "q": "If I had more time, I ___ more countries. (visit)",
            "hint": "",
            "answer": [
              "would visit",
              "'d visit"
            ],
            "explain": "**would visit**"
          },
          {
            "type": "gap",
            "q": "If you respect local customs, people ___ friendlier. (be)",
            "hint": "",
            "answer": [
              "will be",
              "'ll be"
            ],
            "explain": "**will be**"
          },
          {
            "type": "gap",
            "q": "If I ___ rich, I'd live in a resort. (be)",
            "hint": "",
            "answer": [
              "were",
              "was"
            ],
            "explain": "**were / was**"
          },
          {
            "type": "gap",
            "q": "If we ___ early, we'll avoid the queues. (leave)",
            "hint": "",
            "answer": [
              "leave"
            ],
            "explain": "**leave**"
          },
          {
            "type": "gap",
            "q": "She ___ go sightseeing if she wasn't so tired. (would)",
            "hint": "",
            "answer": [
              "would",
              "'d"
            ],
            "explain": "**would**"
          }
        ]
      },
      {
        "title": "Лексика: подорожі",
        "intro": "Обери правильне слово.",
        "items": [
          {
            "type": "choice",
            "q": "Travel out of ___ when there are not so many tourists.",
            "options": [
              "season",
              "order",
              "date"
            ],
            "answer": 0,
            "explain": "**out of season**"
          },
          {
            "type": "choice",
            "q": "I hate standing in ___.",
            "options": [
              "queues",
              "customs",
              "souvenirs"
            ],
            "answer": 0,
            "explain": "**queues** — черги."
          },
          {
            "type": "choice",
            "q": "It's not easy to find cheap ___.",
            "options": [
              "accommodation",
              "luggage",
              "nightlife"
            ],
            "answer": 0,
            "explain": "**accommodation** — житло."
          },
          {
            "type": "choice",
            "q": "You can't take all that ___ on the plane!",
            "options": [
              "luggage",
              "check-in",
              "resort"
            ],
            "answer": 0,
            "explain": "**luggage** — багаж."
          },
          {
            "type": "choice",
            "q": "I'd like to buy a ___ to take home.",
            "options": [
              "souvenir",
              "monument",
              "queue"
            ],
            "answer": 0,
            "explain": "**souvenir**"
          },
          {
            "type": "choice",
            "q": "It's important to respect local ___.",
            "options": [
              "customs",
              "resorts",
              "traffic jams"
            ],
            "answer": 0,
            "explain": "**customs** — звичаї."
          },
          {
            "type": "choice",
            "q": "Is the ___ rate better here or in the hotel?",
            "options": [
              "exchange",
              "change",
              "money"
            ],
            "answer": 0,
            "explain": "**exchange rate**"
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Відповідай уголос. Використовуй first і second conditional.",
      "questions": [
        "What will you do if the weather is nice this weekend?",
        "If you could go anywhere in the world, where would you go?",
        "What makes a good tourist? What do bad tourists do?",
        "Would you prefer a city break or a beach resort? Why?",
        "What would you do if you lost your luggage?",
        "What souvenirs do you usually buy?"
      ],
      "phrases": [
        "If I …, I'll …",
        "If I could …, I'd …",
        "A good tourist …",
        "I'd rather …",
        "I'd probably …"
      ]
    }
  }
  ,
  {
    "level": "B1",
    "lesson": "7B",
    "title": "B1 · 7B Globetrotters",
    "rules": [
      {
        "title": "Злічувані та незлічувані",
        "text": "**a few / too many / not many** — зі злічуваними. **a bit of / too much / not much** — з незлічуваними.",
        "examples": [
          "*She knows **a few** actors.*",
          "*I need **a bit of** help.*"
        ]
      },
      {
        "title": "Багато, достатньо, мало",
        "text": "**plenty of / lots of** — з обома. **enough** — достатньо. **hardly any** — майже жодних.",
        "examples": [
          "*We have **plenty of** time.*",
          "*There isn't **enough** time.*",
          "*I have **hardly any** friends here.*"
        ]
      },
      {
        "title": "too much / too many",
        "text": "**too** = більше, ніж треба (негатив).",
        "examples": [
          "*There's **too much** salt.*",
          "*There are **too many** people.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: обери правильне слово",
        "intro": "Обери правильний варіант.",
        "items": [
          {
            "type": "choice",
            "q": "There are ___ people here. Let's go somewhere quieter.",
            "options": [
              "too many",
              "too much",
              "a bit of"
            ],
            "answer": 0,
            "explain": "people — злічувані → **too many**."
          },
          {
            "type": "choice",
            "q": "There's ___ salt on this meat.",
            "options": [
              "too much",
              "too many",
              "a few"
            ],
            "answer": 0,
            "explain": "salt — незлічуване → **too much**."
          },
          {
            "type": "choice",
            "q": "I need ___ help with my homework.",
            "options": [
              "a bit of",
              "a few",
              "many"
            ],
            "answer": 0,
            "explain": "help — незлічуване → **a bit of**."
          },
          {
            "type": "choice",
            "q": "She knows ___ actors.",
            "options": [
              "a few",
              "a bit of",
              "much"
            ],
            "answer": 0,
            "explain": "actors — злічувані → **a few**."
          },
          {
            "type": "choice",
            "q": "Don't worry, we have ___ time.",
            "options": [
              "plenty of",
              "too many",
              "a few"
            ],
            "answer": 0,
            "explain": "**plenty of** — достатньо."
          },
          {
            "type": "choice",
            "q": "There isn't ___ room for everyone.",
            "options": [
              "enough",
              "plenty",
              "a few"
            ],
            "answer": 0,
            "explain": "**enough**"
          },
          {
            "type": "choice",
            "q": "I have ___ friends here — maybe one or two.",
            "options": [
              "hardly any",
              "plenty of",
              "lots of"
            ],
            "answer": 0,
            "explain": "**hardly any** — майже жодних."
          }
        ]
      },
      {
        "title": "Лексика: нові враження",
        "intro": "Обери правильне слово.",
        "items": [
          {
            "type": "choice",
            "q": "A shop sold lots of fruits I'd never ___ of.",
            "options": [
              "heard",
              "noticed",
              "explored"
            ],
            "answer": 0,
            "explain": "**heard of**"
          },
          {
            "type": "choice",
            "q": "I ___ across a few lovely cafés.",
            "options": [
              "came",
              "went",
              "got"
            ],
            "answer": 0,
            "explain": "**came across** — натрапив."
          },
          {
            "type": "choice",
            "q": "I ___ the town on my first day.",
            "options": [
              "explored",
              "expected",
              "accepted"
            ],
            "answer": 0,
            "explain": "**explored**"
          },
          {
            "type": "choice",
            "q": "I'd ___ to be lonely, but I wasn't.",
            "options": [
              "expected",
              "explored",
              "realised"
            ],
            "answer": 0,
            "explain": "**expected**"
          },
          {
            "type": "choice",
            "q": "The locals ___ me and I made friends.",
            "options": [
              "accepted",
              "explored",
              "noticed"
            ],
            "answer": 0,
            "explain": "**accepted**"
          }
        ]
      },
      {
        "title": "Лексика: природа",
        "intro": "Обери правильне слово.",
        "items": [
          {
            "type": "choice",
            "q": "Angel Falls is the biggest ___ in Venezuela.",
            "options": [
              "waterfall",
              "valley",
              "stream"
            ],
            "answer": 0,
            "explain": "**waterfall**"
          },
          {
            "type": "choice",
            "q": "The Amazon is the world's largest ___.",
            "options": [
              "rainforest",
              "seaside",
              "coast"
            ],
            "answer": 0,
            "explain": "**rainforest**"
          },
          {
            "type": "choice",
            "q": "The Alps are a famous mountain ___.",
            "options": [
              "range",
              "valley",
              "park"
            ],
            "answer": 0,
            "explain": "**mountain range**"
          },
          {
            "type": "choice",
            "q": "We live at the bottom of a ___.",
            "options": [
              "valley",
              "waterfall",
              "stream"
            ],
            "answer": 0,
            "explain": "**valley** — долина."
          },
          {
            "type": "choice",
            "q": "I used to go fishing by a small ___.",
            "options": [
              "stream",
              "range",
              "jungle"
            ],
            "answer": 0,
            "explain": "**stream** — струмок."
          },
          {
            "type": "choice",
            "q": "I saw elephants in the Kruger National ___.",
            "options": [
              "Park",
              "Range",
              "Coast"
            ],
            "answer": 0,
            "explain": "**National Park**"
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Відповідай уголос. Використовуй a few, a bit of, plenty of, too many, enough.",
      "questions": [
        "Is there enough to do in your town? Are there too many tourists?",
        "Would you like to live in another country? Where?",
        "Describe a time you came across something surprising when travelling.",
        "Do you prefer the coast, the countryside or the mountains?",
        "What's the most beautiful natural place you've visited?"
      ],
      "phrases": [
        "There are plenty of …",
        "There aren't enough …",
        "There are too many …",
        "I came across …",
        "I'd love to explore …"
      ]
    }
  }
  ,
  {
    "level": "B1",
    "lesson": "7C",
    "title": "B1 · 7C Recommendations",
    "rules": [
      {
        "title": "Дати рекомендацію",
        "text": "Сильні: **You absolutely have to … / You must … / Make sure you …**. М'якше: **You should definitely …**",
        "examples": [
          "***You absolutely have to** see the Great Wall.*",
          "***Make sure you** try a pastel de nata.*",
          "***Don't leave without** seeing the palace.*"
        ]
      },
      {
        "title": "Реагувати",
        "text": "That sounds good / great. How exciting! / Thanks for the tip.",
        "examples": [
          "*— You must visit Trastevere. — **That sounds good**, thanks.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Лексика: опиши місце",
        "intro": "Обери правильне слово.",
        "items": [
          {
            "type": "choice",
            "q": "This ___ bridge is over 800 years old.",
            "options": [
              "ancient",
              "modern",
              "vibrant"
            ],
            "answer": 0,
            "explain": "**ancient** — стародавній."
          },
          {
            "type": "choice",
            "q": "The streets are so ___ you can't drive down them.",
            "options": [
              "narrow",
              "wide",
              "huge"
            ],
            "answer": 0,
            "explain": "**narrow** — вузький."
          },
          {
            "type": "choice",
            "q": "I love sitting in the park — it's so ___.",
            "options": [
              "peaceful",
              "vibrant",
              "narrow"
            ],
            "answer": 0,
            "explain": "**peaceful** — спокійний."
          },
          {
            "type": "choice",
            "q": "Cross the narrow, ___ bridges.",
            "options": [
              "wooden",
              "wide",
              "famous"
            ],
            "answer": 0,
            "explain": "**wooden** — дерев'яний."
          },
          {
            "type": "choice",
            "q": "Shanghai is a ___, exciting and modern city.",
            "options": [
              "vibrant",
              "peaceful",
              "ancient"
            ],
            "answer": 0,
            "explain": "**vibrant** — яскравий, енергійний."
          },
          {
            "type": "choice",
            "q": "The river is 500 m ___.",
            "options": [
              "wide",
              "narrow",
              "long"
            ],
            "answer": 0,
            "explain": "**wide** — широкий."
          },
          {
            "type": "choice",
            "q": "I prefer cities where the buildings are ___.",
            "options": [
              "colourful",
              "historical",
              "narrow"
            ],
            "answer": 0,
            "explain": "**colourful** — барвисті."
          }
        ]
      },
      {
        "title": "Фрази: рекомендації",
        "intro": "Допиши пропущене слово.",
        "items": [
          {
            "type": "gap",
            "q": "You absolutely ___ to see the Great Wall.",
            "hint": "",
            "answer": [
              "have"
            ],
            "explain": "**You absolutely have to**"
          },
          {
            "type": "gap",
            "q": "Make ___ you try the local food.",
            "hint": "",
            "answer": [
              "sure"
            ],
            "explain": "**Make sure you**"
          },
          {
            "type": "gap",
            "q": "Don't leave ___ seeing the palace at night.",
            "hint": "",
            "answer": [
              "without"
            ],
            "explain": "**Don't leave without** + -ing"
          },
          {
            "type": "gap",
            "q": "You should ___ visit the museum.",
            "hint": "",
            "answer": [
              "definitely"
            ],
            "explain": "**should definitely**"
          },
          {
            "type": "gap",
            "q": "It's one of the best things to ___ in Mexico.",
            "hint": "",
            "answer": [
              "do"
            ],
            "explain": "**the best things to do**"
          },
          {
            "type": "gap",
            "q": "— You must visit the old town. — That ___ good, thanks!",
            "hint": "",
            "answer": [
              "sounds"
            ],
            "explain": "**That sounds good**"
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Відповідай уголос. Порадь місця у своєму місті чи країні.",
      "questions": [
        "Recommend three places a tourist must see in your city.",
        "Describe the most beautiful street or square you know.",
        "What food should visitors definitely try in your country?",
        "Is your town ancient, modern, peaceful or vibrant?",
        "What's one of the best things to do on a weekend in your area?"
      ],
      "phrases": [
        "You absolutely have to …",
        "You must …",
        "Make sure you …",
        "Don't leave without …",
        "It's famous for …",
        "It's one of the best things to do …"
      ]
    }
  }
  ,
  {
    "level": "B1",
    "lesson": "7D",
    "title": "B1 · 7D Why travel?",
    "rules": [
      {
        "title": "Зворотні займенники",
        "text": "myself, yourself, himself, herself, itself, ourselves, yourselves, themselves — коли **дія повертається на того, хто її робить**.",
        "examples": [
          "*He made a coffee for **himself**.*",
          "*They introduced **themselves**.*"
        ]
      },
      {
        "title": "by myself / ourselves …",
        "text": "**by + myself** = сам, без нікого. Також для підсилення: зробив **сам**.",
        "examples": [
          "*I like travelling **by myself**.*",
          "*We made the cake **ourselves**.*"
        ]
      },
      {
        "title": "Сталі вирази",
        "text": "**Enjoy yourself!** / **Help yourself!** Без зворотного: *I feel* (не *feel myself*), *relax*, *meet*.",
        "examples": [
          "***Enjoy yourself** at the party!*",
          "*I **feel** tired.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: обери займенник",
        "intro": "Обери правильний варіант.",
        "items": [
          {
            "type": "choice",
            "q": "She works best by ___.",
            "options": [
              "herself",
              "himself",
              "itself"
            ],
            "answer": 0,
            "explain": "she → **herself**."
          },
          {
            "type": "choice",
            "q": "We made the cake ___.",
            "options": [
              "ourselves",
              "ourself",
              "themselves"
            ],
            "answer": 0,
            "explain": "we → **ourselves**."
          },
          {
            "type": "choice",
            "q": "Can you two introduce ___?",
            "options": [
              "yourselves",
              "yourself",
              "themselves"
            ],
            "answer": 0,
            "explain": "ви (двоє) → **yourselves**."
          },
          {
            "type": "choice",
            "q": "The light switched ___ on.",
            "options": [
              "itself",
              "himself",
              "themself"
            ],
            "answer": 0,
            "explain": "it → **itself**."
          },
          {
            "type": "choice",
            "q": "I like travelling by ___.",
            "options": [
              "myself",
              "me",
              "mine"
            ],
            "answer": 0,
            "explain": "**by myself**"
          },
          {
            "type": "choice",
            "q": "They introduced ___ to the group.",
            "options": [
              "themselves",
              "theirselves",
              "ourselves"
            ],
            "answer": 0,
            "explain": "they → **themselves**."
          },
          {
            "type": "choice",
            "q": "Enjoy ___ at the party!",
            "options": [
              "yourself",
              "you",
              "yours"
            ],
            "answer": 0,
            "explain": "**Enjoy yourself!**"
          }
        ]
      },
      {
        "title": "Граматика: допиши",
        "intro": "Допиши зворотний займенник.",
        "items": [
          {
            "type": "gap",
            "q": "He made a coffee for ___.",
            "hint": "",
            "answer": [
              "himself"
            ],
            "explain": "**himself**"
          },
          {
            "type": "gap",
            "q": "Help ___ to some cake!",
            "hint": "",
            "answer": [
              "yourself",
              "yourselves"
            ],
            "explain": "**Help yourself!**"
          },
          {
            "type": "gap",
            "q": "I taught ___ to play the guitar.",
            "hint": "",
            "answer": [
              "myself"
            ],
            "explain": "**myself**"
          },
          {
            "type": "gap",
            "q": "The children made the decorations ___.",
            "hint": "",
            "answer": [
              "themselves"
            ],
            "explain": "**themselves**"
          },
          {
            "type": "gap",
            "q": "We really enjoyed ___ on holiday.",
            "hint": "",
            "answer": [
              "ourselves"
            ],
            "explain": "**ourselves**"
          }
        ]
      },
      {
        "title": "Лексика: навіщо подорожувати",
        "intro": "Обери правильне слово.",
        "items": [
          {
            "type": "choice",
            "q": "Travel can open our ___.",
            "options": [
              "minds",
              "routines",
              "sceneries"
            ],
            "answer": 0,
            "explain": "**open our minds**"
          },
          {
            "type": "choice",
            "q": "The ___ was amazing — mountains, lakes, forests.",
            "options": [
              "scenery",
              "routine",
              "variety"
            ],
            "answer": 0,
            "explain": "**scenery** — краєвид."
          },
          {
            "type": "choice",
            "q": "There's a wide ___ of food to try.",
            "options": [
              "variety",
              "scenery",
              "diverse"
            ],
            "answer": 0,
            "explain": "**a wide variety of**"
          },
          {
            "type": "choice",
            "q": "It's a big, ___ country with many cultures.",
            "options": [
              "diverse",
              "lively",
              "routine"
            ],
            "answer": 0,
            "explain": "**diverse** — різноманітний."
          },
          {
            "type": "choice",
            "q": "When we travel, we escape from our daily ___.",
            "options": [
              "routine",
              "scenery",
              "variety"
            ],
            "answer": 0,
            "explain": "**routine**"
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Відповідай уголос. Використовуй зворотні займенники.",
      "questions": [
        "Do you prefer travelling by yourself or with others? Why?",
        "Why do people travel? Why do you travel?",
        "Have you ever taught yourself something?",
        "Where did you really enjoy yourself on holiday?",
        "Does travel open our minds? How?"
      ],
      "phrases": [
        "I prefer travelling by myself because …",
        "I taught myself to …",
        "We really enjoyed ourselves in …",
        "Travel helps us …",
        "The scenery was …"
      ]
    }
  }
  ,
  {
    "level": "B1",
    "lesson": "8A",
    "title": "B1 · 8A Practical skills",
    "rules": [
      {
        "title": "can / could",
        "text": "**can** — вміння зараз, **could** — вміння в минулому (загалом).",
        "examples": [
          "*I **can** fix a roof.*",
          "*When I was ten, I **could** swim really well.*"
        ]
      },
      {
        "title": "be able to",
        "text": "Для форм, яких немає в can: **will be able to, have been able to, to be able to**. В минулому для **конкретного разу** — **was able to**.",
        "examples": [
          "*I'**ll be able to** help you tomorrow.*",
          "*I've never **been able to** draw.*",
          "*The boat sank, but we **were able to** swim to safety.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: can, could, be able to",
        "intro": "Обери правильний варіант.",
        "items": [
          {
            "type": "choice",
            "q": "When I was five, I ___ read.",
            "options": [
              "could",
              "can",
              "will be able to"
            ],
            "answer": 0,
            "explain": "Минуле вміння → **could**."
          },
          {
            "type": "choice",
            "q": "I'll ___ help you next week.",
            "options": [
              "be able to",
              "can",
              "could"
            ],
            "answer": 0,
            "explain": "Після will → **be able to**."
          },
          {
            "type": "choice",
            "q": "I've never ___ to play the piano.",
            "options": [
              "been able",
              "could",
              "can"
            ],
            "answer": 0,
            "explain": "Present perfect → **been able to**."
          },
          {
            "type": "choice",
            "q": "The boat sank, but we ___ to swim to safety.",
            "options": [
              "were able",
              "could",
              "can"
            ],
            "answer": 0,
            "explain": "Конкретний раз → **were able to**."
          },
          {
            "type": "choice",
            "q": "She ___ speak three languages.",
            "options": [
              "can",
              "is able",
              "cans"
            ],
            "answer": 0,
            "explain": "**can** + дієслово."
          },
          {
            "type": "choice",
            "q": "I'd like to ___ to fix my own car.",
            "options": [
              "be able",
              "can",
              "could"
            ],
            "answer": 0,
            "explain": "Після to → **be able to**."
          }
        ]
      },
      {
        "title": "Лексика: фразові дієслова",
        "intro": "Обери правильне слово.",
        "items": [
          {
            "type": "choice",
            "q": "It was easy for her to pick ___ Portuguese.",
            "options": [
              "up",
              "out",
              "after"
            ],
            "answer": 0,
            "explain": "**pick up** — швидко вивчити."
          },
          {
            "type": "choice",
            "q": "I'm going to set ___ my own business.",
            "options": [
              "up",
              "on",
              "with"
            ],
            "answer": 0,
            "explain": "**set up** — заснувати."
          },
          {
            "type": "choice",
            "q": "I can't work ___ what it means.",
            "options": [
              "out",
              "up",
              "after"
            ],
            "answer": 0,
            "explain": "**work out** — зрозуміти."
          },
          {
            "type": "choice",
            "q": "I have to look ___ my little cousin.",
            "options": [
              "after",
              "up",
              "out"
            ],
            "answer": 0,
            "explain": "**look after** — доглядати."
          },
          {
            "type": "choice",
            "q": "I don't get on ___ my boss.",
            "options": [
              "with",
              "up",
              "out"
            ],
            "answer": 0,
            "explain": "**get on with** — ладнати."
          },
          {
            "type": "choice",
            "q": "We need someone who can come up ___ great ideas.",
            "options": [
              "with",
              "on",
              "after"
            ],
            "answer": 0,
            "explain": "**come up with** — придумати."
          },
          {
            "type": "choice",
            "q": "She decided to take ___ the guitar.",
            "options": [
              "up",
              "on",
              "out"
            ],
            "answer": 0,
            "explain": "**take up** — почати займатися."
          }
        ]
      },
      {
        "title": "Лексика: практичні вміння",
        "intro": "Обери правильне слово.",
        "items": [
          {
            "type": "choice",
            "q": "He has to ___ old parts of the engine.",
            "options": [
              "replace",
              "upload",
              "arrange"
            ],
            "answer": 0,
            "explain": "**replace**"
          },
          {
            "type": "choice",
            "q": "He ___ the videos to YouTube.",
            "options": [
              "uploads",
              "installs",
              "repairs"
            ],
            "answer": 0,
            "explain": "**uploads**"
          },
          {
            "type": "choice",
            "q": "They put ___ shelves in the kitchen.",
            "options": [
              "up",
              "on",
              "in"
            ],
            "answer": 0,
            "explain": "**put up** shelves"
          },
          {
            "type": "choice",
            "q": "He ___ electricity in the van.",
            "options": [
              "installed",
              "calculated",
              "uploaded"
            ],
            "answer": 0,
            "explain": "**installed**"
          },
          {
            "type": "choice",
            "q": "He was able to turn his hobby ___ a job.",
            "options": [
              "into",
              "on",
              "up"
            ],
            "answer": 0,
            "explain": "**turn into**"
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Відповідай уголос. Використовуй can / could / be able to.",
      "questions": [
        "What practical things can you do? (fix, repair, cook, put up shelves …)",
        "What could you do when you were a child that you can't do now?",
        "What would you like to be able to do in five years?",
        "Have you ever picked up a skill very quickly?",
        "Would you like to set up your own business? What kind?"
      ],
      "phrases": [
        "I can …",
        "I couldn't … when I was …",
        "I'd like to be able to …",
        "I was able to …",
        "I picked up … quickly."
      ]
    }
  }
  ,
  {
    "level": "B1",
    "lesson": "8B",
    "title": "B1 · 8B Video",
    "rules": [
      {
        "title": "Active чи passive?",
        "text": "Active: важливо, **хто робить**. Passive: важливо, **що відбувається з об'єктом**: **be + 3-тя форма**.",
        "examples": [
          "*People **watch** millions of videos.* (active)",
          "*Millions of videos **are watched** every day.* (passive)"
        ]
      },
      {
        "title": "Час у passive",
        "text": "Час показує **be**: is/are + V3 (present), was/were + V3 (past). Хто зробив — **by**.",
        "examples": [
          "*The video **was made** in 2020.*",
          "*It **was filmed by** a student.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: active чи passive?",
        "intro": "Обери правильний варіант.",
        "items": [
          {
            "type": "choice",
            "q": "Millions of videos ___ online every day.",
            "options": [
              "are watched",
              "watch",
              "are watching"
            ],
            "answer": 0,
            "explain": "Passive present → **are watched**."
          },
          {
            "type": "choice",
            "q": "This clip ___ by a famous director last year.",
            "options": [
              "was made",
              "made",
              "is made"
            ],
            "answer": 0,
            "explain": "Passive past → **was made**."
          },
          {
            "type": "choice",
            "q": "The host ___ to the viewer in every episode.",
            "options": [
              "chats",
              "is chatted",
              "was chatted"
            ],
            "answer": 0,
            "explain": "Хто робить — host → active **chats**."
          },
          {
            "type": "choice",
            "q": "The video ___ more than a million times.",
            "options": [
              "has been shared",
              "has shared",
              "shared"
            ],
            "answer": 0,
            "explain": "Passive → **has been shared**."
          },
          {
            "type": "choice",
            "q": "Information ___ more quickly from videos.",
            "options": [
              "is absorbed",
              "absorbs",
              "absorbed"
            ],
            "answer": 0,
            "explain": "Passive → **is absorbed**."
          },
          {
            "type": "choice",
            "q": "Who ___ this video?",
            "options": [
              "edited",
              "was edited",
              "is edited"
            ],
            "answer": 0,
            "explain": "Хто зробив → active **edited**."
          }
        ]
      },
      {
        "title": "Граматика: допиши passive",
        "intro": "Напиши дієслово в passive.",
        "items": [
          {
            "type": "gap",
            "q": "The first YouTube video ___ in 2005. (upload, past)",
            "hint": "",
            "answer": [
              "was uploaded"
            ],
            "explain": "**was uploaded**"
          },
          {
            "type": "gap",
            "q": "Videos ___ a lot in marketing. (use, present)",
            "hint": "",
            "answer": [
              "are used"
            ],
            "explain": "**are used**"
          },
          {
            "type": "gap",
            "q": "The show ___ in London last month. (film, past)",
            "hint": "",
            "answer": [
              "was filmed"
            ],
            "explain": "**was filmed**"
          },
          {
            "type": "gap",
            "q": "This vlog ___ by thousands of people every day. (watch, present)",
            "hint": "",
            "answer": [
              "is watched"
            ],
            "explain": "**is watched**"
          },
          {
            "type": "gap",
            "q": "The clips ___ by a professional. (edit, past)",
            "hint": "",
            "answer": [
              "were edited"
            ],
            "explain": "**were edited**"
          }
        ]
      },
      {
        "title": "Лексика: відео і техніка",
        "intro": "Обери правильне слово.",
        "items": [
          {
            "type": "choice",
            "q": "When you ___ a video, you keep the best parts.",
            "options": [
              "edit",
              "share",
              "like"
            ],
            "answer": 0,
            "explain": "**edit**"
          },
          {
            "type": "choice",
            "q": "If you ___ a video, you send it to other people.",
            "options": [
              "share",
              "edit",
              "absorb"
            ],
            "answer": 0,
            "explain": "**share**"
          },
          {
            "type": "choice",
            "q": "First, plug it ___ at the wall.",
            "options": [
              "in",
              "on",
              "up"
            ],
            "answer": 0,
            "explain": "**plug it in**"
          },
          {
            "type": "choice",
            "q": "Shut it down and then ___ it.",
            "options": [
              "restart",
              "charge",
              "unplug"
            ],
            "answer": 0,
            "explain": "**restart**"
          },
          {
            "type": "choice",
            "q": "My phone ran out of ___.",
            "options": [
              "charge",
              "update",
              "battery up"
            ],
            "answer": 0,
            "explain": "**ran out of charge**"
          },
          {
            "type": "choice",
            "q": "It says I need to install an ___.",
            "options": [
              "update",
              "upload",
              "unplug"
            ],
            "answer": 0,
            "explain": "**install an update**"
          },
          {
            "type": "choice",
            "q": "Videos are naturally ___ — people love them.",
            "options": [
              "appealing",
              "focused",
              "absorbed"
            ],
            "answer": 0,
            "explain": "**appealing**"
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Відповідай уголос. Спробуй passive: is made / was filmed / are watched.",
      "questions": [
        "What kind of videos do you watch? Where?",
        "Do you ever make, edit or share videos?",
        "Do you learn better from videos or from books? Why?",
        "Describe a video that went viral. Who was it made by?",
        "How do you charge your phone and how long does it last?"
      ],
      "phrases": [
        "I usually watch …",
        "It was made by …",
        "It's watched by …",
        "I learn better from … because …",
        "First you …, then you …"
      ]
    }
  }
  ,
  {
    "level": "B1",
    "lesson": "8C",
    "title": "B1 · 8C Technical problems",
    "rules": [
      {
        "title": "Описати проблему",
        "text": "There's a problem with … / It isn't working. / **It keeps + -ing** (постійно). / **It won't + дієслово** (не хоче).",
        "examples": [
          "*My computer **keeps crashing**.*",
          "*It **won't save** the file.*"
        ]
      },
      {
        "title": "Дати пораду",
        "text": "**Have you tried + -ing?** / Have you checked …? / Maybe you need to …",
        "examples": [
          "***Have you tried switching** it off and on again?*",
          "***Maybe you need to replace** the batteries.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Фрази: проблема і порада",
        "intro": "Обери правильний варіант.",
        "items": [
          {
            "type": "choice",
            "q": "My computer keeps ___.",
            "options": [
              "crashing",
              "crash",
              "to crash"
            ],
            "answer": 0,
            "explain": "**keeps + -ing**."
          },
          {
            "type": "choice",
            "q": "It won't ___ the file.",
            "options": [
              "save",
              "saving",
              "to save"
            ],
            "answer": 0,
            "explain": "**won't + дієслово**."
          },
          {
            "type": "choice",
            "q": "Have you tried ___ it off and on again?",
            "options": [
              "switching",
              "switch",
              "to switching"
            ],
            "answer": 0,
            "explain": "**Have you tried + -ing**."
          },
          {
            "type": "choice",
            "q": "Have you ___ that it's plugged in?",
            "options": [
              "checked",
              "tried",
              "kept"
            ],
            "answer": 0,
            "explain": "**Have you checked …?**"
          },
          {
            "type": "choice",
            "q": "Maybe you need ___ the batteries.",
            "options": [
              "to replace",
              "replacing",
              "replace"
            ],
            "answer": 0,
            "explain": "**need to + дієслово**."
          },
          {
            "type": "choice",
            "q": "Great, it's working ___!",
            "options": [
              "now",
              "yet",
              "since"
            ],
            "answer": 0,
            "explain": "**It's working now!**"
          }
        ]
      },
      {
        "title": "Лексика: технічні проблеми",
        "intro": "Обери правильне слово.",
        "items": [
          {
            "type": "choice",
            "q": "I can't open the ___ in your email.",
            "options": [
              "attachment",
              "socket",
              "cable"
            ],
            "answer": 0,
            "explain": "**attachment** — вкладення."
          },
          {
            "type": "choice",
            "q": "I've forgotten my ___.",
            "options": [
              "password",
              "keyboard",
              "screen"
            ],
            "answer": 0,
            "explain": "**password**"
          },
          {
            "type": "choice",
            "q": "The photocopier is out of ___.",
            "options": [
              "order",
              "charge",
              "work"
            ],
            "answer": 0,
            "explain": "**out of order**"
          },
          {
            "type": "choice",
            "q": "We got ___ off after a few minutes.",
            "options": [
              "cut",
              "switched",
              "shut"
            ],
            "answer": 0,
            "explain": "**cut off** — роз'єднали."
          },
          {
            "type": "choice",
            "q": "I've just ___ the files by mistake.",
            "options": [
              "deleted",
              "crashed",
              "broken"
            ],
            "answer": 0,
            "explain": "**deleted**"
          },
          {
            "type": "choice",
            "q": "There's a ___ next to the TV — you can plug it in there.",
            "options": [
              "socket",
              "cable",
              "PIN"
            ],
            "answer": 0,
            "explain": "**socket** — розетка."
          },
          {
            "type": "choice",
            "q": "Just type in your ___ to pay.",
            "options": [
              "PIN",
              "socket",
              "attachment"
            ],
            "answer": 0,
            "explain": "**PIN**"
          }
        ]
      },
      {
        "title": "Допиши фразу",
        "intro": "Допиши пропущене слово.",
        "items": [
          {
            "type": "gap",
            "q": "There's a problem ___ my laptop.",
            "hint": "",
            "answer": [
              "with"
            ],
            "explain": "**a problem with**"
          },
          {
            "type": "gap",
            "q": "My phone ___ working.",
            "hint": "",
            "answer": [
              "isn't",
              "is not"
            ],
            "explain": "**isn't working**"
          },
          {
            "type": "gap",
            "q": "I have a slow internet ___.",
            "hint": "",
            "answer": [
              "connection"
            ],
            "explain": "**internet connection**"
          },
          {
            "type": "gap",
            "q": "I put all the files on this USB storage ___.",
            "hint": "",
            "answer": [
              "device"
            ],
            "explain": "**USB storage device**"
          },
          {
            "type": "gap",
            "q": "Can I pay by credit ___?",
            "hint": "",
            "answer": [
              "card"
            ],
            "explain": "**credit card**"
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Відповідай уголос. Опиши проблему і дай пораду.",
      "questions": [
        "What technical problems have you had recently?",
        "What do you do when your computer keeps crashing?",
        "Have you ever deleted something important by mistake?",
        "Roleplay: your phone won't charge. Ask for help. / Give advice.",
        "Which gadget could you not live without?"
      ],
      "phrases": [
        "There's a problem with …",
        "It keeps …",
        "It won't …",
        "Have you tried …?",
        "Maybe you need to …",
        "Great, it's working now!"
      ]
    }
  }
  ,
  {
    "level": "B1",
    "lesson": "8D",
    "title": "B1 · 8D Learning languages",
    "rules": [
      {
        "title": "Дієслова + -ing",
        "text": "Після **enjoy, practise, recommend, suggest, keep, imagine, can't stand, don't mind, wouldn't mind, look forward to** — дієслово з **-ing**.",
        "examples": [
          "*I **enjoy learning** Chinese.*",
          "*I **recommend using** an app.*",
          "*I **look forward to hearing** from you.*"
        ]
      },
      {
        "title": "-ing як підмет",
        "text": "Дія як підмет речення — теж -ing.",
        "examples": [
          "***Joining** a class is a good way to start.*",
          "***Learning** a language takes a long time.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: обери правильну форму",
        "intro": "Обери правильний варіант.",
        "items": [
          {
            "type": "choice",
            "q": "I enjoy ___ Chinese.",
            "options": [
              "learning",
              "to learn",
              "learn"
            ],
            "answer": 0,
            "explain": "**enjoy + -ing**."
          },
          {
            "type": "choice",
            "q": "She practises ___ to English every day.",
            "options": [
              "listening",
              "to listen",
              "listen"
            ],
            "answer": 0,
            "explain": "**practise + -ing**."
          },
          {
            "type": "choice",
            "q": "I recommend ___ an app.",
            "options": [
              "using",
              "to use",
              "use"
            ],
            "answer": 0,
            "explain": "**recommend + -ing**."
          },
          {
            "type": "choice",
            "q": "Can you imagine ___ eleven languages?",
            "options": [
              "speaking",
              "to speak",
              "speak"
            ],
            "answer": 0,
            "explain": "**imagine + -ing**."
          },
          {
            "type": "choice",
            "q": "I can't stand ___ housework.",
            "options": [
              "doing",
              "to do",
              "do"
            ],
            "answer": 0,
            "explain": "**can't stand + -ing**."
          },
          {
            "type": "choice",
            "q": "I look forward to ___ from you.",
            "options": [
              "hearing",
              "hear",
              "heard"
            ],
            "answer": 0,
            "explain": "**look forward to + -ing** (to тут прийменник)."
          },
          {
            "type": "choice",
            "q": "___ a class is a good way to start.",
            "options": [
              "Joining",
              "Join",
              "To joining"
            ],
            "answer": 0,
            "explain": "Підмет → **Joining**."
          }
        ]
      },
      {
        "title": "Граматика: допиши -ing",
        "intro": "Напиши дієслово в дужках з -ing.",
        "items": [
          {
            "type": "gap",
            "q": "I suggest ___ a course. (do)",
            "hint": "",
            "answer": [
              "doing"
            ],
            "explain": "**doing**"
          },
          {
            "type": "gap",
            "q": "Keep ___! You're doing well. (work)",
            "hint": "",
            "answer": [
              "working"
            ],
            "explain": "**working**"
          },
          {
            "type": "gap",
            "q": "I wouldn't mind ___ that. (try)",
            "hint": "",
            "answer": [
              "trying"
            ],
            "explain": "**trying**"
          },
          {
            "type": "gap",
            "q": "He's good at ___ up new words. (pick)",
            "hint": "",
            "answer": [
              "picking"
            ],
            "explain": "**picking up**"
          },
          {
            "type": "gap",
            "q": "___ to podcasts helps me a lot. (listen)",
            "hint": "",
            "answer": [
              "Listening"
            ],
            "explain": "**Listening**"
          }
        ]
      },
      {
        "title": "Лексика: вивчення мов",
        "intro": "Обери правильне слово.",
        "items": [
          {
            "type": "choice",
            "q": "I take one-to-___ lessons twice a week.",
            "options": [
              "one",
              "two",
              "many"
            ],
            "answer": 0,
            "explain": "**one-to-one lessons**"
          },
          {
            "type": "choice",
            "q": "We pick ___ over 1,000 new words every year.",
            "options": [
              "up",
              "out",
              "on"
            ],
            "answer": 0,
            "explain": "**pick up**"
          },
          {
            "type": "choice",
            "q": "You need to know the ___ first.",
            "options": [
              "basics",
              "podcasts",
              "apps"
            ],
            "answer": 0,
            "explain": "**the basics**"
          },
          {
            "type": "choice",
            "q": "It takes a long time ___ learn a language.",
            "options": [
              "to",
              "for",
              "at"
            ],
            "answer": 0,
            "explain": "**It takes a long time to …**"
          },
          {
            "type": "choice",
            "q": "I listen to ___ in English on the way to work.",
            "options": [
              "podcasts",
              "basics",
              "classes"
            ],
            "answer": 0,
            "explain": "**podcasts**"
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Відповідай уголос. Використовуй дієслова + -ing.",
      "questions": [
        "What do you enjoy doing in English?",
        "What do you recommend doing to learn new words?",
        "Can you imagine speaking five languages? Which ones?",
        "What can't you stand doing in lessons?",
        "Which do you prefer: one-to-one lessons, apps or classes?",
        "What language would you like to learn next?"
      ],
      "phrases": [
        "I enjoy …ing",
        "I recommend …ing",
        "I can't stand …ing",
        "I wouldn't mind …ing",
        "It takes a long time to …",
        "I'm looking forward to …ing"
      ]
    }
  }
  ,
  {
    "level": "A2",
    "lesson": "1A",
    "title": "A2 · 1A Hi!",
    "rules": [
      {
        "title": "Present simple: I, you, we, they",
        "text": "Говоримо про те, що **завжди правда**, та про **звички**. Ствердження — дієслово без змін; заперечення — **don't** + дієслово.",
        "examples": [
          "*I **come** from Italy.* · *They **live** in Seoul.*",
          "*We **get up** at 7 a.m.*",
          "*I **don't work** on Saturdays.* (don't = do not)"
        ]
      },
      {
        "title": "Питання з do",
        "text": "**Do** + підмет + дієслово. У wh-питаннях питальне слово стоїть на початку.",
        "examples": [
          "***Do you speak** Spanish?*",
          "*Where **do you live**?* · *How **do they know** Teresa?*",
          "❌ *You speak Spanish?* → ✅ ***Do you** speak Spanish?*"
        ]
      },
      {
        "title": "Короткі відповіді",
        "text": "Відповідаємо **do / don't**, не повторюємо дієслово.",
        "examples": [
          "*Do you like cats?* — *Yes, I **do**.* / *No, I **don't**.*",
          "❌ *Yes, I like.* · ❌ *No, we don't like.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: обери правильно",
        "intro": "Present simple з I, you, we, they.",
        "items": [
          {
            "type": "choice",
            "q": "___ you know Gabriele?",
            "options": [
              "Do",
              "Are",
              "Does"
            ],
            "answer": 0,
            "explain": "**Do you know …?**"
          },
          {
            "type": "choice",
            "q": "No, I ___.",
            "options": [
              "don't",
              "not",
              "doesn't"
            ],
            "answer": 0,
            "explain": "**No, I don't.**"
          },
          {
            "type": "choice",
            "q": "Do you work with Pietro? Yes, we ___ together.",
            "options": [
              "works",
              "work",
              "are work"
            ],
            "answer": 1,
            "explain": "we + **work**."
          },
          {
            "type": "choice",
            "q": "How do you ___ each other?",
            "options": [
              "knows",
              "know",
              "knowing"
            ],
            "answer": 1,
            "explain": "Після do — дієслово без змін."
          },
          {
            "type": "choice",
            "q": "Our children ___ to the same school.",
            "options": [
              "go",
              "goes",
              "are go"
            ],
            "answer": 0,
            "explain": "they → **go**."
          },
          {
            "type": "choice",
            "q": "I ___ on Saturdays.",
            "options": [
              "don't work",
              "not work",
              "doesn't work"
            ],
            "answer": 0,
            "explain": "**don't work**."
          },
          {
            "type": "choice",
            "q": "We use the present simple for things that are ___.",
            "options": [
              "always true",
              "happening now"
            ],
            "answer": 0,
            "explain": "Те, що завжди правда, і звички."
          }
        ]
      },
      {
        "title": "Виправ відповідь",
        "intro": "Обери правильну коротку відповідь.",
        "items": [
          {
            "type": "choice",
            "q": "Do you like your English classes?",
            "options": [
              "Yes, I like.",
              "Yes, I do.",
              "Yes, I am."
            ],
            "answer": 1,
            "explain": "**Yes, I do.**"
          },
          {
            "type": "choice",
            "q": "Do Mr and Mrs Brown live in New York?",
            "options": [
              "No, they don't live.",
              "No, they don't.",
              "No, they aren't."
            ],
            "answer": 1,
            "explain": "**No, they don't.**"
          },
          {
            "type": "choice",
            "q": "Do Sonia and you know each other?",
            "options": [
              "Yes, we know.",
              "Yes, we do.",
              "Yes, we are."
            ],
            "answer": 1,
            "explain": "**Yes, we do.**"
          },
          {
            "type": "choice",
            "q": "Are Ben and Janey married?",
            "options": [
              "No, they don't.",
              "No, they aren't.",
              "No, they not."
            ],
            "answer": 1,
            "explain": "Питання з are → **No, they aren't.**"
          },
          {
            "type": "choice",
            "q": "Do you speak English at home?",
            "options": [
              "No, we aren't.",
              "No, we don't.",
              "No, we not speak."
            ],
            "answer": 1,
            "explain": "**No, we don't.**"
          }
        ]
      },
      {
        "title": "Склади питання",
        "intro": "Напиши питання з цих слів (знак питання можна не ставити).",
        "items": [
          {
            "type": "gap",
            "q": "you / Do / classes? / like / English / your",
            "hint": "питання",
            "answer": [
              "Do you like your English classes"
            ],
            "explain": "**Do you like your English classes?**"
          },
          {
            "type": "gap",
            "q": "Sonia / you / each / and / Do / know / other?",
            "hint": "питання",
            "answer": [
              "Do you and Sonia know each other",
              "Do Sonia and you know each other"
            ],
            "explain": "**Do you and Sonia know each other?**"
          },
          {
            "type": "gap",
            "q": "here? / come / you / near / Do / from",
            "hint": "питання",
            "answer": [
              "Do you come from near here"
            ],
            "explain": "**Do you come from near here?**"
          },
          {
            "type": "gap",
            "q": "home? / you / Do / at / English / speak",
            "hint": "питання",
            "answer": [
              "Do you speak English at home"
            ],
            "explain": "**Do you speak English at home?**"
          },
          {
            "type": "gap",
            "q": "do / Where / live? / you",
            "hint": "питання",
            "answer": [
              "Where do you live"
            ],
            "explain": "**Where do you live?**"
          },
          {
            "type": "gap",
            "q": "you / do / What / do?",
            "hint": "питання",
            "answer": [
              "What do you do"
            ],
            "explain": "**What do you do?** = Ким ти працюєш?"
          }
        ]
      },
      {
        "title": "Лексика: роботи",
        "intro": "Хто це?",
        "items": [
          {
            "type": "choice",
            "q": "My working life is finished. I'm ___.",
            "options": [
              "retired",
              "unemployed",
              "a student"
            ],
            "answer": 0,
            "explain": "**retired** — на пенсії."
          },
          {
            "type": "choice",
            "q": "I don't have a job at the moment. I'm ___.",
            "options": [
              "retired",
              "unemployed",
              "a manager"
            ],
            "answer": 1,
            "explain": "**unemployed** — безробітний."
          },
          {
            "type": "choice",
            "q": "She works in a hospital and helps doctors. She's a ___.",
            "options": [
              "nurse",
              "lawyer",
              "pilot"
            ],
            "answer": 0,
            "explain": "**nurse**."
          },
          {
            "type": "choice",
            "q": "He flies planes. He's a ___.",
            "options": [
              "driver",
              "pilot",
              "engineer"
            ],
            "answer": 1,
            "explain": "**pilot**."
          },
          {
            "type": "choice",
            "q": "football, tennis, basketball + ___",
            "options": [
              "player",
              "driver",
              "student"
            ],
            "answer": 0,
            "explain": "**football player**."
          },
          {
            "type": "choice",
            "q": "bus, train, taxi + ___",
            "options": [
              "manager",
              "driver",
              "worker"
            ],
            "answer": 1,
            "explain": "**bus driver**."
          },
          {
            "type": "choice",
            "q": "university, law, art + ___",
            "options": [
              "student",
              "player",
              "assistant"
            ],
            "answer": 0,
            "explain": "**art student**."
          },
          {
            "type": "choice",
            "q": "She's ___ engineer.",
            "options": [
              "a",
              "an",
              "—"
            ],
            "answer": 1,
            "explain": "Перед голосним звуком — **an**."
          }
        ]
      },
      {
        "title": "Знайомство: що відповісти?",
        "intro": "Обери природну відповідь.",
        "items": [
          {
            "type": "choice",
            "q": "How are you?",
            "options": [
              "Fine, thanks. And you?",
              "Nice to meet you.",
              "I'm a waiter."
            ],
            "answer": 0,
            "explain": "**Fine, thanks. And you?**"
          },
          {
            "type": "choice",
            "q": "Nice to meet you.",
            "options": [
              "And you.",
              "I'm fine.",
              "Yes, I do."
            ],
            "answer": 0,
            "explain": "**And you. / Nice to meet you too.**"
          },
          {
            "type": "choice",
            "q": "How do you know each other?",
            "options": [
              "We work together.",
              "I'm from Spain.",
              "Yes, we do."
            ],
            "answer": 0,
            "explain": "**We work together.**"
          },
          {
            "type": "choice",
            "q": "What do you do?",
            "options": [
              "I'm a nurse.",
              "I'm fine.",
              "I do my homework."
            ],
            "answer": 0,
            "explain": "Питання про роботу → **I'm a nurse.**"
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Уяви, що ти на вечірці. Відповідай уголос (можна записати на телефон).",
      "questions": [
        "Introduce yourself: your name, where you live, what you do.",
        "What's your favourite café / colour / day of the week?",
        "What do you do? Do you like your job or studies?",
        "Which three jobs would you like to do? Why?",
        "Think of a friend. How do you know each other?",
        "Play 'Guess who': think of a famous person. What yes/no questions can people ask you?"
      ],
      "phrases": [
        "Hi, my name's … / Hi, I'm …",
        "Nice to meet you. — And you.",
        "Where do you live? — I live in …",
        "What do you do? — I'm a … / I work for … / I study …",
        "How do you know each other? — We work together.",
        "I'd like to be a … because …",
        "Do you …? — Yes, I do. / No, I don't."
      ]
    }
  }
  ,
  {
    "level": "A2",
    "lesson": "1B",
    "title": "A2 · 1B Same but different",
    "rules": [
      {
        "title": "Present simple: he, she, it",
        "text": "Додаємо **-s / -es** до дієслова. Заперечення: **doesn't** + дієслово без -s.",
        "examples": [
          "*Sam **lives** in a small village.* · *He **teaches** drama students.*",
          "*He **doesn't have** a lot of money.*",
          "❌ *He doesn't has* → ✅ *He doesn't **have***"
        ]
      },
      {
        "title": "Правопис -s",
        "text": "Більшість дієслів: **+s** (plays). -ch, -sh, -s, -x: **+es** (teaches, watches). Приголосна + y: **-ies** (studies). do → **does**, go → **goes**, have → **has**.",
        "examples": [
          "*work → works* · *finish → finishes* · *fly → flies*",
          "*stop → stops* · *study → studies*"
        ]
      },
      {
        "title": "Питання і короткі відповіді",
        "text": "**Does** + he/she/it + дієслово **без -s**.",
        "examples": [
          "***Does** your sister **live** near here?*",
          "*What **does** ‘famous’ **mean**?*",
          "*Yes, she **does**. / No, he **doesn't**.* ❌ *Yes, she works.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: обери правильно",
        "intro": "he, she, it у present simple.",
        "items": [
          {
            "type": "choice",
            "q": "Sam ___ in a small village.",
            "options": [
              "live",
              "lives",
              "living"
            ],
            "answer": 1,
            "explain": "he → **lives**."
          },
          {
            "type": "choice",
            "q": "He also ___ drama students.",
            "options": [
              "teachs",
              "teaches",
              "teach"
            ],
            "answer": 1,
            "explain": "-ch → **teaches**."
          },
          {
            "type": "choice",
            "q": "He ___ have a lot of money.",
            "options": [
              "don't",
              "doesn't",
              "isn't"
            ],
            "answer": 1,
            "explain": "**doesn't have**."
          },
          {
            "type": "choice",
            "q": "After that he ___ Chinese for an hour.",
            "options": [
              "studys",
              "studies",
              "study"
            ],
            "answer": 1,
            "explain": "приголосна + y → **studies**."
          },
          {
            "type": "choice",
            "q": "___ your sister live near here?",
            "options": [
              "Do",
              "Does",
              "Is"
            ],
            "answer": 1,
            "explain": "**Does** + she."
          },
          {
            "type": "choice",
            "q": "Does Emma play tennis? — Yes, she ___.",
            "options": [
              "plays",
              "does",
              "is"
            ],
            "answer": 1,
            "explain": "**Yes, she does.**"
          },
          {
            "type": "choice",
            "q": "What ___ Ken drive?",
            "options": [
              "does",
              "do",
              "is"
            ],
            "answer": 0,
            "explain": "**What does Ken drive?**"
          },
          {
            "type": "choice",
            "q": "The train ___ to Central Station.",
            "options": [
              "doesn't go",
              "don't go",
              "doesn't goes"
            ],
            "answer": 0,
            "explain": "**doesn't go**."
          }
        ]
      },
      {
        "title": "Напиши форму he / she / it",
        "intro": "Наприклад: work → works.",
        "items": [
          {
            "type": "gap",
            "q": "go → she ___",
            "hint": "1 слово",
            "answer": [
              "goes"
            ],
            "explain": "**goes**."
          },
          {
            "type": "gap",
            "q": "watch → he ___",
            "hint": "1 слово",
            "answer": [
              "watches"
            ],
            "explain": "**watches**."
          },
          {
            "type": "gap",
            "q": "have → it ___",
            "hint": "1 слово",
            "answer": [
              "has"
            ],
            "explain": "**has**."
          },
          {
            "type": "gap",
            "q": "fly → she ___",
            "hint": "1 слово",
            "answer": [
              "flies"
            ],
            "explain": "**flies**."
          },
          {
            "type": "gap",
            "q": "finish → he ___",
            "hint": "1 слово",
            "answer": [
              "finishes"
            ],
            "explain": "**finishes**."
          },
          {
            "type": "gap",
            "q": "play → she ___",
            "hint": "1 слово",
            "answer": [
              "plays"
            ],
            "explain": "Голосна + y → **plays**."
          },
          {
            "type": "gap",
            "q": "do → he ___",
            "hint": "1 слово",
            "answer": [
              "does"
            ],
            "explain": "**does**."
          }
        ]
      },
      {
        "title": "The couple that does it all",
        "intro": "Слова: works, reads, teaches, drives, flies, doesn't like, relaxes. Напиши правильне слово.",
        "items": [
          {
            "type": "gap",
            "q": "In the mornings, Susie ___ as a shop assistant in a ski shop.",
            "hint": "work",
            "answer": [
              "works"
            ],
            "explain": "**works**."
          },
          {
            "type": "gap",
            "q": "In the afternoons she ___ storybooks to children.",
            "hint": "read",
            "answer": [
              "reads"
            ],
            "explain": "**reads**."
          },
          {
            "type": "gap",
            "q": "In the evenings she ___ Maths classes.",
            "hint": "teach",
            "answer": [
              "teaches"
            ],
            "explain": "**teaches**."
          },
          {
            "type": "gap",
            "q": "Ken ___ a taxi, the school bus and a tourist boat.",
            "hint": "drive",
            "answer": [
              "drives"
            ],
            "explain": "**drives**."
          },
          {
            "type": "gap",
            "q": "On Saturdays he ___ a small plane.",
            "hint": "fly",
            "answer": [
              "flies"
            ],
            "explain": "**flies**."
          },
          {
            "type": "gap",
            "q": "Ken cooks lunch because Susie ___ cooking.",
            "hint": "not like",
            "answer": [
              "doesn't like",
              "does not like"
            ],
            "explain": "**doesn't like**."
          },
          {
            "type": "gap",
            "q": "She just sits and ___ in the garden.",
            "hint": "relax",
            "answer": [
              "relaxes"
            ],
            "explain": "**relaxes**."
          }
        ]
      },
      {
        "title": "Лексика: дієслівні вирази",
        "intro": "Яке дієслово підходить до всіх трьох виразів?",
        "items": [
          {
            "type": "choice",
            "q": "___ in a theatre / for a company / from home",
            "options": [
              "work",
              "live",
              "study"
            ],
            "answer": 0,
            "explain": "**work**."
          },
          {
            "type": "choice",
            "q": "___ early / at 11 / late",
            "options": [
              "get up",
              "go",
              "have"
            ],
            "answer": 0,
            "explain": "**get up**."
          },
          {
            "type": "choice",
            "q": "___ in a village / with friends / alone",
            "options": [
              "live",
              "play",
              "teach"
            ],
            "answer": 0,
            "explain": "**live**."
          },
          {
            "type": "choice",
            "q": "___ a car / a lot of money / two sisters",
            "options": [
              "have",
              "go",
              "work"
            ],
            "answer": 0,
            "explain": "**have**."
          },
          {
            "type": "choice",
            "q": "___ Italian / hard / every day",
            "options": [
              "study",
              "play",
              "get up"
            ],
            "answer": 0,
            "explain": "**study**."
          },
          {
            "type": "choice",
            "q": "___ out a lot / to bed late / running",
            "options": [
              "go",
              "have",
              "live"
            ],
            "answer": 0,
            "explain": "**go**."
          },
          {
            "type": "choice",
            "q": "___ students / at a university / English",
            "options": [
              "teach",
              "work",
              "go"
            ],
            "answer": 0,
            "explain": "**teach**."
          },
          {
            "type": "choice",
            "q": "___ the guitar / in a band / tennis",
            "options": [
              "play",
              "study",
              "have"
            ],
            "answer": 0,
            "explain": "**play**."
          }
        ]
      },
      {
        "title": "Читання: Identical twins?",
        "intro": "Sam — актор, живе в селі, викладає драму, вегетаріанець, встає об 11, вчить китайську, грає джаз. Andy — бізнесмен, працює з дому, встає рано, ходить у ресторани. Правда чи ні?",
        "items": [
          {
            "type": "choice",
            "q": "Sam has a lot of money.",
            "options": [
              "True",
              "False"
            ],
            "answer": 1,
            "explain": "He **doesn't have** a lot of money."
          },
          {
            "type": "choice",
            "q": "Sam studies Chinese for one hour a day.",
            "options": [
              "True",
              "False"
            ],
            "answer": 0,
            "explain": "**He studies Chinese for an hour.**"
          },
          {
            "type": "choice",
            "q": "Sam cooks food with chicken in it.",
            "options": [
              "True",
              "False"
            ],
            "answer": 1,
            "explain": "Sam is a **vegetarian**."
          },
          {
            "type": "choice",
            "q": "The brothers don't like each other.",
            "options": [
              "True",
              "False"
            ],
            "answer": 1,
            "explain": "They are **really good friends**."
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Подумай про людину, яку добре знаєш (друг, родич, колега). Розкажи про неї вголос хвилину.",
      "questions": [
        "Who is the person? How do you know him or her?",
        "Where does he or she live? What does he or she do?",
        "What time does he or she get up? What does he or she do in the evenings?",
        "Say two things this person doesn't do.",
        "What do you have in common? How are you different?",
        "Ask about a friend's family member: Does he/she …? Where does he/she …?"
      ],
      "phrases": [
        "My person is … I know him/her from work / school.",
        "He/She lives in … and works for …",
        "He/She gets up at … and goes to bed …",
        "He/She doesn't have a car / like cooking.",
        "We both like … / We have a lot in common.",
        "He likes jazz, but I prefer rock.",
        "Does she work? — Yes, she does. / No, she doesn't."
      ]
    }
  }
  ,
  {
    "level": "A2",
    "lesson": "1C",
    "title": "A2 · 1C Let's meet",
    "rules": [
      {
        "title": "Пропозиції + дієслово",
        "text": "**Let's / Can we / Would you like to** + дієслово.",
        "examples": [
          "***Let's have** a coffee.* (Let's = Let us)",
          "***Can we meet** at half past seven?*",
          "***Would you like to see** a film?* ❌ *Would you like see*"
        ]
      },
      {
        "title": "How about / What about + іменник або час",
        "text": "Після **How about / What about** ставимо іменник або час.",
        "examples": [
          "***How about** a break?*",
          "***What about** three o'clock?*"
        ]
      },
      {
        "title": "Як відповісти",
        "text": "Так: **OK. / Sure. / Sure, that's fine. / Good idea. / Perfect! / I'd love to.** Ні: **I'm sorry, I can't. / Sorry, I'm busy then. / Another time?**",
        "examples": [
          "**Do you like** coffee? — питаємо, чи подобається взагалі.",
          "**Would you like** a coffee? — пропонуємо зараз."
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: обери правильно",
        "intro": "Пропозиції.",
        "items": [
          {
            "type": "choice",
            "q": "___ we do something this evening?",
            "options": [
              "Can",
              "Do"
            ],
            "answer": 0,
            "explain": "**Can we …?**"
          },
          {
            "type": "choice",
            "q": "What ___ you like to do?",
            "options": [
              "do",
              "would"
            ],
            "answer": 1,
            "explain": "**What would you like to do?**"
          },
          {
            "type": "choice",
            "q": "___ meet at the cinema.",
            "options": [
              "Let's",
              "Let me"
            ],
            "answer": 0,
            "explain": "**Let's meet.**"
          },
          {
            "type": "choice",
            "q": "I have / am really hungry.",
            "options": [
              "I have really hungry.",
              "I am really hungry."
            ],
            "answer": 1,
            "explain": "**I'm hungry** — не have."
          },
          {
            "type": "choice",
            "q": "Yes. ___ three o'clock?",
            "options": [
              "What about",
              "Would you like"
            ],
            "answer": 0,
            "explain": "**What about** + час."
          },
          {
            "type": "choice",
            "q": "I feel very tired. ___ have a break?",
            "options": [
              "Would you like to",
              "What about"
            ],
            "answer": 0,
            "explain": "**Would you like to** + дієслово."
          },
          {
            "type": "choice",
            "q": "Good idea. ___ a coffee?",
            "options": [
              "How about",
              "Let's"
            ],
            "answer": 0,
            "explain": "**How about** + іменник."
          },
          {
            "type": "choice",
            "q": "Sorry, I ___. I'm busy.",
            "options": [
              "don't",
              "can't"
            ],
            "answer": 1,
            "explain": "**I can't.**"
          }
        ]
      },
      {
        "title": "Do you like чи Would you like?",
        "intro": "Взагалі чи пропозиція зараз?",
        "items": [
          {
            "type": "choice",
            "q": "___ coffee? I love it.",
            "options": [
              "Do you like",
              "Would you like"
            ],
            "answer": 0,
            "explain": "Взагалі → **Do you like**."
          },
          {
            "type": "choice",
            "q": "You look thirsty. ___ some water?",
            "options": [
              "Do you like",
              "Would you like"
            ],
            "answer": 1,
            "explain": "Пропозиція → **Would you like**."
          },
          {
            "type": "choice",
            "q": "___ to play chess on Saturday?",
            "options": [
              "Do you like",
              "Would you like"
            ],
            "answer": 1,
            "explain": "**Would you like to play …?**"
          },
          {
            "type": "choice",
            "q": "___ speaking Spanish? Is it difficult?",
            "options": [
              "Do you like",
              "Would you like"
            ],
            "answer": 0,
            "explain": "**Do you like speaking …?**"
          }
        ]
      },
      {
        "title": "Розмова з Джиною",
        "intro": "Одне слово в кожен пропуск.",
        "items": [
          {
            "type": "gap",
            "q": "Gina, would you like ___ play tennis tomorrow?",
            "hint": "1 слово",
            "answer": [
              "to"
            ],
            "explain": "**would you like to**."
          },
          {
            "type": "gap",
            "q": "I'd ___ to. Where?",
            "hint": "1 слово",
            "answer": [
              "love"
            ],
            "explain": "**I'd love to.**"
          },
          {
            "type": "gap",
            "q": "In the park. Can ___ meet at 11.00?",
            "hint": "1 слово",
            "answer": [
              "we"
            ],
            "explain": "**Can we meet …?**"
          },
          {
            "type": "gap",
            "q": "Sure, that ___ fine.",
            "hint": "1 слово",
            "answer": [
              "'s",
              "’s",
              "is"
            ],
            "explain": "**that's fine**."
          },
          {
            "type": "gap",
            "q": "Sorry, I can't now. ___ time?",
            "hint": "1 слово",
            "answer": [
              "Another"
            ],
            "explain": "**Another time?**"
          },
          {
            "type": "gap",
            "q": "No problem. How ___ Saturday?",
            "hint": "1 слово",
            "answer": [
              "about"
            ],
            "explain": "**How about Saturday?**"
          },
          {
            "type": "gap",
            "q": "___ idea!",
            "hint": "1 слово",
            "answer": [
              "Good",
              "Great"
            ],
            "explain": "**Good idea!**"
          }
        ]
      },
      {
        "title": "Лексика: почуття",
        "intro": "Як почувається людина?",
        "items": [
          {
            "type": "choice",
            "q": "Ihor didn't eat breakfast or lunch.",
            "options": [
              "hungry",
              "thirsty",
              "relaxed"
            ],
            "answer": 0,
            "explain": "**hungry**."
          },
          {
            "type": "choice",
            "q": "It's 35 degrees and Nina has no water.",
            "options": [
              "thirsty",
              "angry",
              "bored"
            ],
            "answer": 0,
            "explain": "**thirsty**."
          },
          {
            "type": "choice",
            "q": "Max worked for twelve hours today.",
            "options": [
              "bored",
              "tired",
              "ill"
            ],
            "answer": 1,
            "explain": "**tired**."
          },
          {
            "type": "choice",
            "q": "There's nothing to do.",
            "options": [
              "bored",
              "hungry",
              "relaxed"
            ],
            "answer": 0,
            "explain": "**bored**."
          },
          {
            "type": "choice",
            "q": "Olia is on the beach with a good book.",
            "options": [
              "angry",
              "relaxed",
              "ill"
            ],
            "answer": 1,
            "explain": "**relaxed**."
          },
          {
            "type": "choice",
            "q": "Someone broke Dmytro's phone.",
            "options": [
              "angry",
              "all right",
              "thirsty"
            ],
            "answer": 0,
            "explain": "**angry**."
          }
        ]
      },
      {
        "title": "Лексика: часові вирази",
        "intro": "at, on, this, next чи нічого (—)?",
        "items": [
          {
            "type": "choice",
            "q": "___ three o'clock",
            "options": [
              "at",
              "on",
              "—"
            ],
            "answer": 0,
            "explain": "**at** + час."
          },
          {
            "type": "choice",
            "q": "___ Tuesday afternoon",
            "options": [
              "at",
              "on",
              "this"
            ],
            "answer": 1,
            "explain": "**on** + день."
          },
          {
            "type": "choice",
            "q": "___ the weekend",
            "options": [
              "at",
              "on",
              "next"
            ],
            "answer": 0,
            "explain": "**at the weekend**."
          },
          {
            "type": "choice",
            "q": "___ tomorrow",
            "options": [
              "on",
              "at",
              "—"
            ],
            "answer": 2,
            "explain": "**tomorrow** — без прийменника."
          },
          {
            "type": "choice",
            "q": "What shall we do ___ evening (today)?",
            "options": [
              "this",
              "on",
              "at"
            ],
            "answer": 0,
            "explain": "**this evening**."
          },
          {
            "type": "choice",
            "q": "Can we meet ___ tonight?",
            "options": [
              "—",
              "at",
              "on"
            ],
            "answer": 0,
            "explain": "**tonight** — без прийменника."
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Розіграй телефонну розмову вголос: домовся про зустріч із другом.",
      "questions": [
        "Say hi and ask 'How are things?'",
        "Say how you feel today (tired, bored, hungry…).",
        "Suggest doing something together.",
        "Suggest a time. Your friend can't — suggest a different time.",
        "Suggest a place and finish the call.",
        "Which emojis do you use most in messages? Why?"
      ],
      "phrases": [
        "How are things? — I'm all right, thanks. You?",
        "I'm bored. Do you want to do something today?",
        "Let's … / Can we …? / Would you like to …?",
        "How about ten? / What about Saturday?",
        "Sorry, I can't. Another time?",
        "Sure, that's fine. / Perfect! / I'd love to!",
        "See you there!"
      ]
    }
  }
  ,
  {
    "level": "A2",
    "lesson": "1D",
    "title": "A2 · 1D Family and friends",
    "rules": [
      {
        "title": "'s — одна людина",
        "text": "Про сім'ю та речі людини: **ім'я / людина + 's**.",
        "examples": [
          "*My **brother's** wife is from Poland.*",
          "*Hanna is **my father's sister**.* ❌ *the sister of my father*",
          "*Where are **Pete's** glasses?*"
        ]
      },
      {
        "title": "s' — дві людини й більше",
        "text": "Множина на -s: **s'**. Неправильна множина: **'s**.",
        "examples": [
          "*My **parents'** house is near here.* (два батьки)",
          "*This is the **children's** bedroom.* · *the **men's** toilets*",
          "*This book isn't mine. It's **Kiera's**.* (без іменника)"
        ]
      },
      {
        "title": "'s = is? Речі — of",
        "text": "З речами зазвичай **of**. 's може бути скороченням від **is**.",
        "examples": [
          "*a video **of** our holiday* · *the end **of** the film*",
          "*Max is **Pippa's** husband* (присвійність) · ***Pippa's** at home* (= Pippa is)",
          "*This is **Charles's** car.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: 's чи s'?",
        "intro": "Одна людина чи кілька?",
        "items": [
          {
            "type": "choice",
            "q": "It's ___.",
            "options": [
              "the laptop of Pete",
              "Pete's laptop"
            ],
            "answer": 1,
            "explain": "**Pete's laptop**."
          },
          {
            "type": "choice",
            "q": "Are they ___ sunglasses?",
            "options": [
              "Jennifer's",
              "Jennifers'"
            ],
            "answer": 0,
            "explain": "Одна людина → **Jennifer's**."
          },
          {
            "type": "choice",
            "q": "This is my ___ bedroom. They're five and seven years old.",
            "options": [
              "boy's",
              "boys'"
            ],
            "answer": 1,
            "explain": "Двоє хлопців → **boys'**."
          },
          {
            "type": "choice",
            "q": "It's not my bag. It's ___.",
            "options": [
              "John's",
              "Johns'"
            ],
            "answer": 0,
            "explain": "**John's**."
          },
          {
            "type": "choice",
            "q": "Where are the ___ toilets?",
            "options": [
              "men's",
              "mens'"
            ],
            "answer": 0,
            "explain": "Неправильна множина → **men's**."
          },
          {
            "type": "choice",
            "q": "___ is sad.",
            "options": [
              "The end of the film",
              "The film's end"
            ],
            "answer": 0,
            "explain": "Речі → **of**."
          },
          {
            "type": "choice",
            "q": "My ___ names are Daniel and Monica.",
            "options": [
              "parent's",
              "parents'"
            ],
            "answer": 1,
            "explain": "Двоє → **parents'**."
          }
        ]
      },
      {
        "title": "Присвійність чи is?",
        "intro": "Що означає 's у виділеному слові?",
        "items": [
          {
            "type": "choice",
            "q": "Max is **Pippa's** husband.",
            "options": [
              "possessive",
              "is"
            ],
            "answer": 0,
            "explain": "Чий чоловік → присвійність."
          },
          {
            "type": "choice",
            "q": "**Greta's** a lawyer.",
            "options": [
              "possessive",
              "is"
            ],
            "answer": 1,
            "explain": "Greta **is** a lawyer."
          },
          {
            "type": "choice",
            "q": "Their **daughter's** name is Sofia.",
            "options": [
              "possessive",
              "is"
            ],
            "answer": 0,
            "explain": "Ім'я доньки → присвійність."
          },
          {
            "type": "choice",
            "q": "**She's** eight years old.",
            "options": [
              "possessive",
              "is"
            ],
            "answer": 1,
            "explain": "She **is**."
          }
        ]
      },
      {
        "title": "Напиши з апострофом",
        "intro": "Виправ слово: додай 's або s'.",
        "items": [
          {
            "type": "gap",
            "q": "No, they aren't Stefan. They're my books. → They aren't ___.",
            "hint": "Stefan",
            "answer": [
              "Stefan's"
            ],
            "explain": "**Stefan's**."
          },
          {
            "type": "gap",
            "q": "No, it isn't. It's ___. (Chris)",
            "hint": "Chris",
            "answer": [
              "Chris's",
              "Chris'"
            ],
            "explain": "**Chris's**."
          },
          {
            "type": "gap",
            "q": "Is it your car? No, it's my ___. They live near here.",
            "hint": "parents",
            "answer": [
              "parents'"
            ],
            "explain": "**parents'**."
          },
          {
            "type": "gap",
            "q": "Naomi is ___ daughter. (Anton)",
            "hint": "Anton",
            "answer": [
              "Anton's"
            ],
            "explain": "**Anton's**."
          },
          {
            "type": "gap",
            "q": "My ___ names are Zayn, Malek and Amir. (brothers)",
            "hint": "brothers",
            "answer": [
              "brothers'"
            ],
            "explain": "**brothers'**."
          },
          {
            "type": "gap",
            "q": "Eddie is the ___ father. (children)",
            "hint": "children",
            "answer": [
              "children's"
            ],
            "explain": "**children's**."
          }
        ]
      },
      {
        "title": "Лексика: хто це?",
        "intro": "Обери слово.",
        "items": [
          {
            "type": "choice",
            "q": "My mother's mother is my ___.",
            "options": [
              "aunt",
              "grandmother",
              "cousin"
            ],
            "answer": 1,
            "explain": "**grandmother**."
          },
          {
            "type": "choice",
            "q": "My father's brother is my ___.",
            "options": [
              "uncle",
              "nephew",
              "cousin"
            ],
            "answer": 0,
            "explain": "**uncle**."
          },
          {
            "type": "choice",
            "q": "My aunt's son is my ___.",
            "options": [
              "brother",
              "nephew",
              "cousin"
            ],
            "answer": 2,
            "explain": "**cousin**."
          },
          {
            "type": "choice",
            "q": "My sister's daughter is my ___.",
            "options": [
              "niece",
              "cousin",
              "aunt"
            ],
            "answer": 0,
            "explain": "**niece**."
          },
          {
            "type": "choice",
            "q": "My brother's son is my ___.",
            "options": [
              "cousin",
              "nephew",
              "uncle"
            ],
            "answer": 1,
            "explain": "**nephew**."
          },
          {
            "type": "choice",
            "q": "I don't have brothers or sisters. I'm an ___.",
            "options": [
              "only child",
              "single",
              "relative"
            ],
            "answer": 0,
            "explain": "**only child**."
          },
          {
            "type": "choice",
            "q": "Greta isn't married. She's ___.",
            "options": [
              "single",
              "married",
              "divorced"
            ],
            "answer": 0,
            "explain": "**single**."
          }
        ]
      },
      {
        "title": "Читання: лист Жасмін",
        "intro": "Жасмін пише: батьки Patsy і Vince живуть за годину від неї; сестри Marcella (вчителька, заміжня, донька Sofia, 8 років) і Greta (юристка, незаміжня); щонеділі всі зустрічаються в батьків.",
        "items": [
          {
            "type": "choice",
            "q": "Jasmine lives near her parents.",
            "options": [
              "True",
              "False"
            ],
            "answer": 1,
            "explain": "They live **about an hour** from her."
          },
          {
            "type": "choice",
            "q": "Greta is married.",
            "options": [
              "True",
              "False"
            ],
            "answer": 1,
            "explain": "She **isn't married**."
          },
          {
            "type": "choice",
            "q": "Sofia is Marcella's daughter.",
            "options": [
              "True",
              "False"
            ],
            "answer": 0,
            "explain": "**Their daughter's name is Sofia.**"
          },
          {
            "type": "choice",
            "q": "The family meets every Sunday.",
            "options": [
              "True",
              "False"
            ],
            "answer": 0,
            "explain": "**We all meet every Sunday.**"
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Напиши своє ім'я в центрі аркуша і п'ять імен людей зі свого життя навколо. Розкажи вголос про кожну людину.",
      "questions": [
        "Introduce yourself in one minute: name, nationality, where you live, job, family, hobbies.",
        "Tell me about your family. What are your parents' names?",
        "Who is the first person on your page? How do you know him or her?",
        "Is he or she married or single? Any children?",
        "Are you very good friends? How often do you meet?",
        "Write a short email to a friend about your family, like Jasmine's."
      ],
      "phrases": [
        "Arielle's my sister / a good friend / my manager.",
        "Ellen is my brother's wife / a friend from work.",
        "We're friends from work / school. / We're in a class together.",
        "How do you know him/her?",
        "My parents' names are … and …",
        "She's married with two kids. / He's single.",
        "She's my age. / He's two years older than me."
      ]
    }
  }
  ,
  {
    "level": "A2",
    "lesson": "2A",
    "title": "A2 · 2A Can't live without it",
    "rules": [
      {
        "title": "Злічувані (C) і незлічувані (U)",
        "text": "**C** можна порахувати: an apple, two apples. **U** не можна: rice, water, pasta — без множини, дієслово в однині.",
        "examples": [
          "*banana → bananas* · *onion → onions*",
          "*water, pasta, rice* ❌ *waters, pastas, rices*",
          "*This pasta **is** delicious.*"
        ]
      },
      {
        "title": "a, an, some, a lot of",
        "text": "**a / an** + однина (an — перед голосним звуком). **some** — певна кількість. **a lot of** — багато (C і U).",
        "examples": [
          "*I have **a** banana.* · *Do you want **an** apple?*",
          "*Let's buy **some** beans.* · *I'd like **some** pasta.*",
          "*We eat **a lot of** rice.*"
        ]
      },
      {
        "title": "any; some у проханнях",
        "text": "**any** — у запереченнях і питаннях. **some / something** — коли просимо або пропонуємо.",
        "examples": [
          "*We don't have **any** lemons.* · *Do you have **any** orange juice?*",
          "*Can I have **some** sugar, please?*",
          "*Would you like **something** to drink?*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: a, an, some чи any?",
        "intro": "Обери правильне слово.",
        "items": [
          {
            "type": "choice",
            "q": "I eat ___ avocado every day.",
            "options": [
              "a",
              "an",
              "some"
            ],
            "answer": 1,
            "explain": "Голосний звук → **an**."
          },
          {
            "type": "choice",
            "q": "I have ___ banana for breakfast.",
            "options": [
              "a",
              "an",
              "any"
            ],
            "answer": 0,
            "explain": "**a banana**."
          },
          {
            "type": "choice",
            "q": "I need ___ potatoes for tonight.",
            "options": [
              "a",
              "some",
              "any"
            ],
            "answer": 1,
            "explain": "**some potatoes**."
          },
          {
            "type": "choice",
            "q": "We always have ___ cheese at home.",
            "options": [
              "a",
              "some",
              "any"
            ],
            "answer": 1,
            "explain": "U, ствердження → **some**."
          },
          {
            "type": "choice",
            "q": "They don't have ___ black grapes here.",
            "options": [
              "some",
              "any",
              "a"
            ],
            "answer": 1,
            "explain": "Заперечення → **any**."
          },
          {
            "type": "choice",
            "q": "Do you have ___ orange juice?",
            "options": [
              "any",
              "a",
              "an"
            ],
            "answer": 0,
            "explain": "Питання → **any**."
          },
          {
            "type": "choice",
            "q": "Can I have ___ sugar, please?",
            "options": [
              "any",
              "a",
              "some"
            ],
            "answer": 2,
            "explain": "Прохання → **some**."
          },
          {
            "type": "choice",
            "q": "Would you like ___ to drink?",
            "options": [
              "anything",
              "something",
              "any"
            ],
            "answer": 1,
            "explain": "Пропозиція → **something**."
          }
        ]
      },
      {
        "title": "Знайди помилку",
        "intro": "Тільки одне речення правильне.",
        "items": [
          {
            "type": "choice",
            "q": "",
            "options": [
              "Do you eat meats?",
              "Do you eat meat?",
              "Do you eat a meat?"
            ],
            "answer": 1,
            "explain": "meat — U."
          },
          {
            "type": "choice",
            "q": "",
            "options": [
              "Pastas are good for you.",
              "Pasta is good for you.",
              "Pasta are good for you."
            ],
            "answer": 1,
            "explain": "**Pasta is**."
          },
          {
            "type": "choice",
            "q": "",
            "options": [
              "Can I have four potato, please?",
              "Can I have four potatoes, please?",
              "Can I have four potatos, please?"
            ],
            "answer": 1,
            "explain": "**potatoes**."
          },
          {
            "type": "choice",
            "q": "",
            "options": [
              "Would you like apple?",
              "Would you like an apple?",
              "Would you like a apple?"
            ],
            "answer": 1,
            "explain": "**an apple**."
          },
          {
            "type": "choice",
            "q": "",
            "options": [
              "My parents don't eat butters.",
              "My parents don't eat butter.",
              "My parents don't eat a butter."
            ],
            "answer": 1,
            "explain": "butter — U."
          }
        ]
      },
      {
        "title": "What's for dinner?",
        "intro": "Впиши a, an, some, any або a lot of.",
        "items": [
          {
            "type": "gap",
            "q": "Oh no, we don't have ___ eggs.",
            "hint": "заперечення",
            "answer": [
              "any"
            ],
            "explain": "**any**."
          },
          {
            "type": "gap",
            "q": "So I can't make an omelette. Do we have ___ spaghetti?",
            "hint": "питання",
            "answer": [
              "any"
            ],
            "explain": "**any**."
          },
          {
            "type": "gap",
            "q": "Yes, I can see ___ spaghetti. Five packets!",
            "hint": "багато",
            "answer": [
              "a lot of"
            ],
            "explain": "**a lot of**."
          },
          {
            "type": "gap",
            "q": "Yes, we have ___ tomato.",
            "hint": "один",
            "answer": [
              "a"
            ],
            "explain": "**a tomato**."
          },
          {
            "type": "gap",
            "q": "And ___ onion?",
            "hint": "один",
            "answer": [
              "an"
            ],
            "explain": "**an onion**."
          },
          {
            "type": "gap",
            "q": "We just need ___ butter.",
            "hint": "трохи",
            "answer": [
              "some"
            ],
            "explain": "**some butter**."
          }
        ]
      },
      {
        "title": "Лексика: яка група?",
        "intro": "Fruit, vegetables, meat or fish, drinks, other?",
        "items": [
          {
            "type": "choice",
            "q": "salmon",
            "options": [
              "fruit",
              "vegetables",
              "meat or fish",
              "other"
            ],
            "answer": 2,
            "explain": "**meat or fish**."
          },
          {
            "type": "choice",
            "q": "broccoli",
            "options": [
              "fruit",
              "vegetables",
              "drinks",
              "other"
            ],
            "answer": 1,
            "explain": "**vegetables**."
          },
          {
            "type": "choice",
            "q": "grapes",
            "options": [
              "fruit",
              "vegetables",
              "meat or fish",
              "drinks"
            ],
            "answer": 0,
            "explain": "**fruit**."
          },
          {
            "type": "choice",
            "q": "yoghurt",
            "options": [
              "fruit",
              "meat or fish",
              "drinks",
              "other"
            ],
            "answer": 3,
            "explain": "**other**."
          },
          {
            "type": "choice",
            "q": "orange juice",
            "options": [
              "fruit",
              "vegetables",
              "drinks",
              "other"
            ],
            "answer": 2,
            "explain": "**drinks**."
          },
          {
            "type": "choice",
            "q": "Countable or uncountable: rice",
            "options": [
              "C",
              "U"
            ],
            "answer": 1,
            "explain": "**U**."
          },
          {
            "type": "choice",
            "q": "Countable or uncountable: egg",
            "options": [
              "C",
              "U"
            ],
            "answer": 0,
            "explain": "**C**."
          }
        ]
      },
      {
        "title": "and, but чи or?",
        "intro": "Сполучники в коментарях про comfort food.",
        "items": [
          {
            "type": "choice",
            "q": "My number one food is fish ___ chips.",
            "options": [
              "and",
              "but",
              "or"
            ],
            "answer": 0,
            "explain": "**and** — додаємо."
          },
          {
            "type": "choice",
            "q": "I'm Spanish, ___ I live in Germany.",
            "options": [
              "and",
              "but",
              "or"
            ],
            "answer": 1,
            "explain": "**but** — протиставляємо."
          },
          {
            "type": "choice",
            "q": "I like it with lemonade ___ tea.",
            "options": [
              "and",
              "but",
              "or"
            ],
            "answer": 2,
            "explain": "**or** — вибір."
          },
          {
            "type": "choice",
            "q": "I can make a good tortilla, ___ my mother's tortilla is the best.",
            "options": [
              "and",
              "but",
              "or"
            ],
            "answer": 1,
            "explain": "**but**."
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Відповідай уголос (можна записати на телефон). Використовуй a / an / some / any та and, but, or.",
      "questions": [
        "What do you have for breakfast every morning?",
        "Who does the food shopping in your home? And who does the cooking?",
        "Where do you like buying food: in big shops, small shops or at a market? Why?",
        "What food do you always have at home?",
        "What food do you like but never have at home? Why not?",
        "What is your favourite comfort food? When do you eat it?"
      ],
      "phrases": [
        "I really like … / I don't like … / I can't live without …",
        "Me too! / Me neither.",
        "We always have some … at home.",
        "We never have any …",
        "Can I have some …, please? / Would you like something to drink?",
        "My favourite comfort food is … I eat it when I feel …",
        "It brings back memories of my childhood."
      ]
    }
  }
  ,
  {
    "level": "A2",
    "lesson": "2B",
    "title": "A2 · 2B Your lifestyle and you",
    "rules": [
      {
        "title": "Прислівники частоти",
        "text": "**never (0%) · hardly ever (10%) · sometimes (40%) · often (60%) · usually (80%) · always (100%)**",
        "examples": [
          "Перед більшістю дієслів: *We **always have** breakfast at seven.*",
          "Після **be**: *David's **often** tired.* · *They're **sometimes** late.*",
          "Заперечення: *Marta **doesn't usually work** at the weekend.*"
        ]
      },
      {
        "title": "never / hardly ever",
        "text": "З **never** і **hardly ever** дієслово стверджувальне.",
        "examples": [
          "*She **never listens** to me.* ❌ *She doesn't never listen*",
          "*Stefan is **hardly ever** ill.*"
        ]
      },
      {
        "title": "Вирази частоти — в кінці",
        "text": "**every day, once a week, twice a month, three times a year, on Thursdays** ставимо в кінці речення.",
        "examples": [
          "*I have lunch with my parents **every Sunday**.* ❌ *every Sundays*",
          "*Kate walks to work **once or twice a month**.*",
          "*How often do you go to the cinema?*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Де стоїть прислівник?",
        "intro": "Обери правильне речення.",
        "items": [
          {
            "type": "choice",
            "q": "I get up early. (0%)",
            "options": [
              "I get up never early.",
              "I never get up early.",
              "Never I get up early."
            ],
            "answer": 1,
            "explain": "Перед дієсловом: **I never get up early.**"
          },
          {
            "type": "choice",
            "q": "I have breakfast with my family. (100%)",
            "options": [
              "I always have breakfast with my family.",
              "I have always breakfast with my family."
            ],
            "answer": 0,
            "explain": "**always have**."
          },
          {
            "type": "choice",
            "q": "We're tired in the morning. (60%)",
            "options": [
              "We often are tired.",
              "We're often tired."
            ],
            "answer": 1,
            "explain": "Після be: **We're often tired.**"
          },
          {
            "type": "choice",
            "q": "I go to bed before 11 p.m. (10%)",
            "options": [
              "I hardly ever go to bed before 11 p.m.",
              "I go hardly ever to bed before 11 p.m."
            ],
            "answer": 0,
            "explain": "**hardly ever go**."
          },
          {
            "type": "choice",
            "q": "The hotel receptionist is friendly. (100%)",
            "options": [
              "The receptionist always is friendly.",
              "The receptionist is always friendly."
            ],
            "answer": 1,
            "explain": "**is always**."
          },
          {
            "type": "choice",
            "q": "Jack / not usually / work at the weekend",
            "options": [
              "Jack usually doesn't work at the weekend.",
              "Jack doesn't usually work at the weekend."
            ],
            "answer": 1,
            "explain": "**doesn't usually work**."
          }
        ]
      },
      {
        "title": "Знайди помилку",
        "intro": "Тільки одне речення правильне.",
        "items": [
          {
            "type": "choice",
            "q": "",
            "options": [
              "I meet my sister every Tuesdays.",
              "I meet my sister every Tuesday."
            ],
            "answer": 1,
            "explain": "**every Tuesday** — однина."
          },
          {
            "type": "choice",
            "q": "",
            "options": [
              "She doesn't never listen to me.",
              "She never listens to me."
            ],
            "answer": 1,
            "explain": "**never** + стверджувальне дієслово."
          },
          {
            "type": "choice",
            "q": "",
            "options": [
              "He plays football twice a week.",
              "He plays football twice in week."
            ],
            "answer": 0,
            "explain": "**twice a week**."
          },
          {
            "type": "choice",
            "q": "",
            "options": [
              "How often you go to the gym?",
              "How often do you go to the gym?"
            ],
            "answer": 1,
            "explain": "**How often do you …?**"
          }
        ]
      },
      {
        "title": "Скажи інакше",
        "intro": "Напиши пропущені слова, щоб зміст не змінився.",
        "items": [
          {
            "type": "gap",
            "q": "Baz is always early for class. → Baz is ___ late for class.",
            "hint": "1 слово",
            "answer": [
              "never"
            ],
            "explain": "**never late**."
          },
          {
            "type": "gap",
            "q": "I wash my hair every Monday. → I wash my hair ___ a week.",
            "hint": "1 слово",
            "answer": [
              "once"
            ],
            "explain": "**once a week**."
          },
          {
            "type": "gap",
            "q": "I drink coffee once a month. → I ___ drink coffee.",
            "hint": "2 слова",
            "answer": [
              "hardly ever"
            ],
            "explain": "**hardly ever**."
          },
          {
            "type": "gap",
            "q": "Bianca doesn't study in the evenings. → Bianca ___ studies in the evenings.",
            "hint": "1 слово",
            "answer": [
              "never"
            ],
            "explain": "**never studies**."
          },
          {
            "type": "gap",
            "q": "My brother always goes out on Saturday night. → He goes out ___ Saturday night.",
            "hint": "1 слово",
            "answer": [
              "every"
            ],
            "explain": "**every Saturday night**."
          }
        ]
      },
      {
        "title": "Склади питання",
        "intro": "Напиши речення з цих слів (крапку чи знак питання можна не ставити).",
        "items": [
          {
            "type": "gap",
            "q": "students / My / late. / never / are",
            "hint": "речення",
            "answer": [
              "My students are never late"
            ],
            "explain": "**My students are never late.**"
          },
          {
            "type": "gap",
            "q": "often / go / How / cinema? / you / do / to / the",
            "hint": "питання",
            "answer": [
              "How often do you go to the cinema"
            ],
            "explain": "**How often do you go to the cinema?**"
          },
          {
            "type": "gap",
            "q": "go? / does / How / the / boat / often",
            "hint": "питання",
            "answer": [
              "How often does the boat go"
            ],
            "explain": "**How often does the boat go?**"
          },
          {
            "type": "gap",
            "q": "goes / three / times / It / day. / a",
            "hint": "речення",
            "answer": [
              "It goes three times a day"
            ],
            "explain": "**It goes three times a day.**"
          }
        ]
      },
      {
        "title": "Лексика: яке дієслово?",
        "intro": "go, go to, get up, check, meet, spend?",
        "items": [
          {
            "type": "choice",
            "q": "___ shopping / running / online",
            "options": [
              "go",
              "go to",
              "spend"
            ],
            "answer": 0,
            "explain": "**go** + -ing / online."
          },
          {
            "type": "choice",
            "q": "___ a party / a meeting / the gym",
            "options": [
              "go",
              "go to",
              "check"
            ],
            "answer": 1,
            "explain": "**go to** + місце / подія."
          },
          {
            "type": "choice",
            "q": "___ early / late",
            "options": [
              "get up",
              "meet",
              "check"
            ],
            "answer": 0,
            "explain": "**get up**."
          },
          {
            "type": "choice",
            "q": "___ your messages / your emails",
            "options": [
              "check",
              "spend",
              "go"
            ],
            "answer": 0,
            "explain": "**check**."
          },
          {
            "type": "choice",
            "q": "___ someone for lunch / for coffee",
            "options": [
              "meet",
              "spend",
              "go to"
            ],
            "answer": 0,
            "explain": "**meet**."
          },
          {
            "type": "choice",
            "q": "___ time with your family / online / alone",
            "options": [
              "spend",
              "check",
              "get up"
            ],
            "answer": 0,
            "explain": "**spend time**."
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Що для тебе важливе: health, online life, shopping, sleep, sport, time alone, work? Розкажи вголос, як часто ти це робиш.",
      "questions": [
        "What do you usually do first in the morning?",
        "How often do you see your friends?",
        "How often do you exercise?",
        "Do you spend a lot of time online?",
        "How do you meet new people?",
        "Which do you do more: check emails or check messages? Go shopping or shop online?"
      ],
      "phrases": [
        "I always / usually / often / sometimes …",
        "I hardly ever / never …",
        "… once a week / twice a month / every day.",
        "… is very important to me. / … isn't important to me.",
        "I check my messages more. And you? — Me too.",
        "She sleeps ten hours, but I usually sleep six."
      ]
    }
  }
  ,
  {
    "level": "A2",
    "lesson": "2C",
    "title": "A2 · 2C Eating out",
    "rules": [
      {
        "title": "Прохання: Can / Could / I'd like",
        "text": "**Can I / Could we have …, please?** · **I'd like …, please.** **Could** трохи ввічливіше за can.",
        "examples": [
          "*Can I have a glass of water, please?*",
          "*Could we have a table near the window?*",
          "*I'd like the salmon, please.* ❌ *I like the salmon* (це — мені подобається)"
        ]
      },
      {
        "title": "some, the",
        "text": "У проханнях з множиною та U — **some**, не any. Страва з меню — **the**.",
        "examples": [
          "*Can I have **some** potatoes, please?*",
          "*I'd like **the** chocolate ice cream.*",
          "*Could we have **the** bill, please?*"
        ]
      },
      {
        "title": "Як відповідає офіціант",
        "text": "Просто yes / no звучить неввічливо — використовуй фрази.",
        "examples": [
          "*Yes, of course. / Yes, certainly. / Sure, no problem.*",
          "*I'm sorry, we don't have any soup left.*",
          "*I'm afraid we close at ten.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: обери правильно",
        "intro": "Ввічливі прохання.",
        "items": [
          {
            "type": "choice",
            "q": "Can we have ___ bread, please?",
            "options": [
              "some",
              "any"
            ],
            "answer": 0,
            "explain": "Прохання → **some**."
          },
          {
            "type": "choice",
            "q": "___ the lamb curry, please.",
            "options": [
              "I'd like",
              "I like"
            ],
            "answer": 0,
            "explain": "Замовлення → **I'd like**."
          },
          {
            "type": "choice",
            "q": "___ have some sparkling mineral water, please?",
            "options": [
              "I could",
              "Could I"
            ],
            "answer": 1,
            "explain": "Питання → **Could I**."
          },
          {
            "type": "choice",
            "q": "Sure, ___ problem.",
            "options": [
              "not",
              "no"
            ],
            "answer": 1,
            "explain": "**no problem**."
          },
          {
            "type": "choice",
            "q": "Can we have ___, please?",
            "options": [
              "bill",
              "the bill"
            ],
            "answer": 1,
            "explain": "**the bill**."
          },
          {
            "type": "choice",
            "q": "I'm sorry, we don't have ___ chicken left.",
            "options": [
              "some",
              "any"
            ],
            "answer": 1,
            "explain": "Заперечення → **any**."
          },
          {
            "type": "choice",
            "q": "Could I have ___ of water, please?",
            "options": [
              "a bottle",
              "bottle"
            ],
            "answer": 0,
            "explain": "**a bottle**."
          },
          {
            "type": "choice",
            "q": "___ we don't have any green tea.",
            "options": [
              "I afraid",
              "I'm afraid"
            ],
            "answer": 1,
            "explain": "**I'm afraid**."
          }
        ]
      },
      {
        "title": "У ресторані: доповни",
        "intro": "Одне слово в кожен пропуск.",
        "items": [
          {
            "type": "gap",
            "q": "Good evening. ___ you have a reservation?",
            "hint": "1 слово",
            "answer": [
              "Do"
            ],
            "explain": "**Do you have …?**"
          },
          {
            "type": "gap",
            "q": "We have a table ___ two for half past seven.",
            "hint": "1 слово",
            "answer": [
              "for"
            ],
            "explain": "**a table for two**."
          },
          {
            "type": "gap",
            "q": "___ you ready to order?",
            "hint": "1 слово",
            "answer": [
              "Are"
            ],
            "explain": "**Are you ready to order?**"
          },
          {
            "type": "gap",
            "q": "And then I'___ like the salmon, please.",
            "hint": "1 літера",
            "answer": [
              "d"
            ],
            "explain": "**I'd like**."
          },
          {
            "type": "gap",
            "q": "___ you like something to drink?",
            "hint": "1 слово",
            "answer": [
              "Would"
            ],
            "explain": "**Would you like …?**"
          },
          {
            "type": "gap",
            "q": "___ is your meal? — Very good, thanks.",
            "hint": "1 слово",
            "answer": [
              "How"
            ],
            "explain": "**How is your meal?**"
          },
          {
            "type": "gap",
            "q": "Would you like to look at the ___ menu?",
            "hint": "солодке",
            "answer": [
              "dessert"
            ],
            "explain": "**dessert menu**."
          },
          {
            "type": "gap",
            "q": "Could we have the ___, please? We want to pay.",
            "hint": "1 слово",
            "answer": [
              "bill"
            ],
            "explain": "**the bill**."
          }
        ]
      },
      {
        "title": "Лексика: частини меню",
        "intro": "Куди в меню це належить?",
        "items": [
          {
            "type": "choice",
            "q": "Soup of the day",
            "options": [
              "starters",
              "desserts",
              "cold drinks"
            ],
            "answer": 0,
            "explain": "**starter**."
          },
          {
            "type": "choice",
            "q": "Thai green chicken curry with rice",
            "options": [
              "side dishes",
              "main courses",
              "desserts"
            ],
            "answer": 1,
            "explain": "**main course**."
          },
          {
            "type": "choice",
            "q": "Chips, green salad, seasonal vegetables",
            "options": [
              "side dishes",
              "starters",
              "hot drinks"
            ],
            "answer": 0,
            "explain": "**side dishes**."
          },
          {
            "type": "choice",
            "q": "Lemon tart, chocolate brownie",
            "options": [
              "main courses",
              "desserts",
              "starters"
            ],
            "answer": 1,
            "explain": "**desserts**."
          },
          {
            "type": "choice",
            "q": "A 15% ___ will be added to the bill.",
            "options": [
              "service charge",
              "waiter",
              "dinner for two"
            ],
            "answer": 0,
            "explain": "**service charge**."
          },
          {
            "type": "choice",
            "q": "Water with bubbles is ___ water.",
            "options": [
              "still",
              "sparkling"
            ],
            "answer": 1,
            "explain": "**sparkling**."
          }
        ]
      },
      {
        "title": "Читання: Looks good, tastes good?",
        "intro": "Стаття: у мережі тисячі фото їжі; найважливіше — яскрава, барвиста їжа; паста й локшина завжди гарно виглядають; фотографуй згори; деякі ресторани мають спеціальне світло й дзеркала.",
        "items": [
          {
            "type": "choice",
            "q": "The best way to take a photo of food is ___.",
            "options": [
              "from the side",
              "from above"
            ],
            "answer": 1,
            "explain": "**Take your photo from above!**"
          },
          {
            "type": "choice",
            "q": "What always looks good in a photo?",
            "options": [
              "pasta or noodles",
              "soup"
            ],
            "answer": 0,
            "explain": "**Pasta or noodles always look good.**"
          },
          {
            "type": "choice",
            "q": "'Rainbow food' is ___.",
            "options": [
              "food of different colours on one plate",
              "very spicy food"
            ],
            "answer": 0,
            "explain": "red, orange, yellow, green… **all on one plate**."
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Розіграй розмову в ресторані вголос: ти клієнт (або офіціант). Використовуй ввічливу інтонацію.",
      "questions": [
        "What is your favourite type of restaurant? Do you know any good local restaurants?",
        "Do you ever take photos of your food? Do you post them online?",
        "You arrive at a restaurant. Say you have a reservation.",
        "Order a starter, a main course and a side dish.",
        "Order a drink and a dessert.",
        "Ask for the bill. Then be the waiter: answer politely."
      ],
      "phrases": [
        "We have a table for two for half past seven.",
        "Could we have a table near the window?",
        "For a starter, I'd like … / Can I have …, please?",
        "Could I have some sparkling water, please?",
        "It's very good, thanks.",
        "Could we have the bill, please?",
        "Yes, certainly. / I'm afraid we don't have any …"
      ]
    }
  }
  ,
  {
    "level": "A2",
    "lesson": "2D",
    "title": "A2 · 2D The Indian Relay",
    "rules": [
      {
        "title": "love, like, enjoy, don't like, hate + -ing",
        "text": "Після цих дієслів — дієслово з **-ing**.",
        "examples": [
          "*I **love talking** to people.*",
          "*I **enjoy swimming**.* · *I **don't like making** mistakes.*",
          "*Oliver **likes riding** his horses in the mountains.*"
        ]
      },
      {
        "title": "Правопис -ing",
        "text": "Зазвичай **+ing** (waiting). На -e: **e → ing** (write → writing). Приголосна-голосна-приголосна: **подвоюємо** (run → running). На -y, -w, -x не подвоюємо (play → playing).",
        "examples": [
          "*take → taking* · *get up → getting up* · *know → knowing*"
        ]
      },
      {
        "title": "like -ing чи would like to?",
        "text": "**like + -ing** — подобається взагалі. **would like + to** — хочу зараз.",
        "examples": [
          "*I **like playing** tennis.*",
          "*I'm tired. I**'d like to sit** down.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Напиши форму -ing",
        "intro": "Наприклад: wait → waiting.",
        "items": [
          {
            "type": "gap",
            "q": "come → ___",
            "hint": "1 слово",
            "answer": [
              "coming"
            ],
            "explain": "Відкидаємо -e: **coming**."
          },
          {
            "type": "gap",
            "q": "swim → ___",
            "hint": "1 слово",
            "answer": [
              "swimming"
            ],
            "explain": "Подвоюємо: **swimming**."
          },
          {
            "type": "gap",
            "q": "sit → ___",
            "hint": "1 слово",
            "answer": [
              "sitting"
            ],
            "explain": "**sitting**."
          },
          {
            "type": "gap",
            "q": "give → ___",
            "hint": "1 слово",
            "answer": [
              "giving"
            ],
            "explain": "**giving**."
          },
          {
            "type": "gap",
            "q": "watch → ___",
            "hint": "1 слово",
            "answer": [
              "watching"
            ],
            "explain": "**watching**."
          },
          {
            "type": "gap",
            "q": "stop → ___",
            "hint": "1 слово",
            "answer": [
              "stopping"
            ],
            "explain": "**stopping**."
          },
          {
            "type": "gap",
            "q": "play → ___",
            "hint": "1 слово",
            "answer": [
              "playing"
            ],
            "explain": "На -y не подвоюємо: **playing**."
          }
        ]
      },
      {
        "title": "How to relax",
        "intro": "Напиши дієслово в дужках у формі -ing.",
        "items": [
          {
            "type": "gap",
            "q": "When people relax, what do they like ___? (do)",
            "hint": "do",
            "answer": [
              "doing"
            ],
            "explain": "**doing**."
          },
          {
            "type": "gap",
            "q": "Some people enjoy ___ a sport. (play)",
            "hint": "play",
            "answer": [
              "playing"
            ],
            "explain": "**playing**."
          },
          {
            "type": "gap",
            "q": "…and others love ___. (dance)",
            "hint": "dance",
            "answer": [
              "dancing"
            ],
            "explain": "**dancing**."
          },
          {
            "type": "gap",
            "q": "They really like ___ alone with a good book. (sit)",
            "hint": "sit",
            "answer": [
              "sitting"
            ],
            "explain": "**sitting**."
          },
          {
            "type": "gap",
            "q": "Many people also love ___ alone in nature. (walk)",
            "hint": "walk",
            "answer": [
              "walking"
            ],
            "explain": "**walking**."
          },
          {
            "type": "gap",
            "q": "They hate ___ a break from work. (take)",
            "hint": "take",
            "answer": [
              "taking"
            ],
            "explain": "**taking**."
          }
        ]
      },
      {
        "title": "Обери правильно",
        "intro": "-ing чи to?",
        "items": [
          {
            "type": "choice",
            "q": "I like ___ thirty. It's a good age.",
            "options": [
              "be",
              "being",
              "to being"
            ],
            "answer": 1,
            "explain": "**like being**."
          },
          {
            "type": "choice",
            "q": "Everyone hates ___ goodbye at airports.",
            "options": [
              "saying",
              "say",
              "to saying"
            ],
            "answer": 0,
            "explain": "**hates saying**."
          },
          {
            "type": "choice",
            "q": "Guz loves ___ in the sea.",
            "options": [
              "swiming",
              "swimming",
              "swim"
            ],
            "answer": 1,
            "explain": "**swimming**."
          },
          {
            "type": "choice",
            "q": "I'm tired. I'd like ___ down.",
            "options": [
              "sitting",
              "to sit",
              "sit"
            ],
            "answer": 1,
            "explain": "Хочу зараз → **'d like to sit**."
          },
          {
            "type": "choice",
            "q": "George hates ___ shoes.",
            "options": [
              "choosing",
              "choose",
              "chooseing"
            ],
            "answer": 0,
            "explain": "**choosing**."
          }
        ]
      },
      {
        "title": "Читання: Quebec Winter Carnival",
        "intro": "«In Quebec we have a big festival every winter. It's really good fun. I love looking at the ice sculptures. I always watch the canoe race on the icy river — it's very exciting. My favourite thing is the evening parade. I like watching it with my family.»",
        "items": [
          {
            "type": "choice",
            "q": "When is the carnival?",
            "options": [
              "every summer",
              "every winter"
            ],
            "answer": 1,
            "explain": "**every winter**."
          },
          {
            "type": "choice",
            "q": "Where is the canoe race?",
            "options": [
              "on the icy river",
              "in the mountains"
            ],
            "answer": 0,
            "explain": "**on the icy river**."
          },
          {
            "type": "choice",
            "q": "What is the writer's favourite thing?",
            "options": [
              "the ice sculptures",
              "the evening parade"
            ],
            "answer": 1,
            "explain": "**My favourite thing is the evening parade.**"
          },
          {
            "type": "choice",
            "q": "In the Indian Relay, each rider rides ___.",
            "options": [
              "one horse",
              "three different horses"
            ],
            "answer": 1,
            "explain": "**three different horses**."
          }
        ]
      },
      {
        "title": "Лексика: події",
        "intro": "Обери слово.",
        "items": [
          {
            "type": "choice",
            "q": "The carnival ___ seventeen days.",
            "options": [
              "lasts",
              "happens",
              "celebrates"
            ],
            "answer": 0,
            "explain": "**lasts** — триває."
          },
          {
            "type": "choice",
            "q": "They have a fair to ___ the end of summer.",
            "options": [
              "celebrate",
              "ride",
              "win"
            ],
            "answer": 0,
            "explain": "**celebrate**."
          },
          {
            "type": "choice",
            "q": "There can only be one ___.",
            "options": [
              "team",
              "winner",
              "race"
            ],
            "answer": 1,
            "explain": "**winner**."
          },
          {
            "type": "choice",
            "q": "It isn't only a race, it's a ___ of life.",
            "options": [
              "way",
              "tradition",
              "team"
            ],
            "answer": 0,
            "explain": "**way of life**."
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Подумай про особливу подію (фестиваль, свято). Розкажи про неї вголос 1–2 хвилини.",
      "questions": [
        "What's the special event? When and where does it happen?",
        "How long does it last?",
        "What do you like doing at this event? Describe three activities.",
        "What's your favourite thing about the event?",
        "Say four things you like, love, enjoy or hate doing — and why.",
        "Write a description of your event (80–100 words)."
      ],
      "phrases": [
        "Let me tell you about …",
        "It happens in [place] in [month].",
        "At this time we always …",
        "The [event] lasts [number] days.",
        "It's one of the best things all year.",
        "My favourite thing is …",
        "We really enjoy watching it together.",
        "I love / enjoy / don't like / hate …ing"
      ]
    }
  }
  ,
  {
    "level": "A2",
    "lesson": "3A",
    "title": "A2 · 3A Come in",
    "rules": [
      {
        "title": "this, that, these, those",
        "text": "**this / these** — поруч зі мною (here). **that / those** — далі від мене (there). **this / that** — однина й U; **these / those** — множина.",
        "examples": [
          "***This** map doesn't have the information. Let's look in **that** book.*",
          "***These** plates are dirty. Are **those** plates clean?*",
          "*This **pasta** is really good.* (U — як однина)"
        ]
      },
      {
        "title": "Без іменника",
        "text": "Можна вживати й без іменника після них.",
        "examples": [
          "***This** is the living room.* · *What's **that** in English?*",
          "*I don't usually like chocolates, but I like **these**.*",
          "*Can I have one of **those**, please?*"
        ]
      },
      {
        "title": "here і there",
        "text": "**here** — тут, поруч. **there / over there** — там.",
        "examples": [
          "*These two keys **here** are for the front door.*",
          "*Do you see those towels, **over there**?*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: this, that, these, those",
        "intro": "Обери правильне слово.",
        "items": [
          {
            "type": "choice",
            "q": "You enter the code here, and ___ little door opens.",
            "options": [
              "this",
              "these",
              "those"
            ],
            "answer": 0,
            "explain": "Поруч, однина → **this**."
          },
          {
            "type": "choice",
            "q": "___ two keys here are for the front door.",
            "options": [
              "This",
              "These",
              "That"
            ],
            "answer": 1,
            "explain": "Поруч, множина → **These**."
          },
          {
            "type": "choice",
            "q": "And do you see ___ towels, over there?",
            "options": [
              "these",
              "those",
              "that"
            ],
            "answer": 1,
            "explain": "Там, множина → **those**."
          },
          {
            "type": "choice",
            "q": "And ___ desk over there is where I work.",
            "options": [
              "this",
              "that",
              "those"
            ],
            "answer": 1,
            "explain": "Там, однина → **that**."
          },
          {
            "type": "choice",
            "q": "Is ___ coffee hot? (on the other side of the table)",
            "options": [
              "this",
              "that"
            ],
            "answer": 1,
            "explain": "Далеко → **that**."
          },
          {
            "type": "choice",
            "q": "Those strawberries are delicious. — Yes, ___ are from my garden.",
            "options": [
              "this",
              "they"
            ],
            "answer": 1,
            "explain": "**they are** (не this are)."
          },
          {
            "type": "choice",
            "q": "And ___ cake is wonderful.",
            "options": [
              "these",
              "this"
            ],
            "answer": 1,
            "explain": "cake — однина → **this**."
          },
          {
            "type": "choice",
            "q": "Are ___ tomatoes from your garden?",
            "options": [
              "this",
              "these"
            ],
            "answer": 1,
            "explain": "Множина → **these**."
          }
        ]
      },
      {
        "title": "here чи there?",
        "intro": "Обери слово.",
        "items": [
          {
            "type": "choice",
            "q": "Where's the bathroom? — It's over ___, on the other side of the room.",
            "options": [
              "here",
              "there"
            ],
            "answer": 1,
            "explain": "**over there**."
          },
          {
            "type": "choice",
            "q": "These keys ___ are for you. Put them in your bag.",
            "options": [
              "here",
              "there"
            ],
            "answer": 0,
            "explain": "Поруч → **here**."
          },
          {
            "type": "choice",
            "q": "I can't see my suitcase. — Is this it, ___?",
            "options": [
              "here",
              "there"
            ],
            "answer": 0,
            "explain": "**Is this it, here?**"
          },
          {
            "type": "choice",
            "q": "___ is your room. Number 207.",
            "options": [
              "This",
              "These"
            ],
            "answer": 0,
            "explain": "**This is your room.**"
          }
        ]
      },
      {
        "title": "Лексика: яка кімната?",
        "intro": "Де це зазвичай буває?",
        "items": [
          {
            "type": "choice",
            "q": "fridge, oven, sink",
            "options": [
              "kitchen",
              "bedroom",
              "garage"
            ],
            "answer": 0,
            "explain": "**kitchen**."
          },
          {
            "type": "choice",
            "q": "bed, wardrobe, lamp",
            "options": [
              "bedroom",
              "hall",
              "dining room"
            ],
            "answer": 0,
            "explain": "**bedroom**."
          },
          {
            "type": "choice",
            "q": "shower, washbasin, mirror",
            "options": [
              "bathroom",
              "living room",
              "home office"
            ],
            "answer": 0,
            "explain": "**bathroom**."
          },
          {
            "type": "choice",
            "q": "sofa, armchair, TV",
            "options": [
              "living room",
              "garage",
              "kitchen"
            ],
            "answer": 0,
            "explain": "**living room**."
          },
          {
            "type": "choice",
            "q": "desk, laptop, shelves with books",
            "options": [
              "home office",
              "bathroom",
              "hall"
            ],
            "answer": 0,
            "explain": "**home office / study**."
          },
          {
            "type": "choice",
            "q": "You keep clothes in a ___.",
            "options": [
              "cupboard",
              "wardrobe",
              "fridge"
            ],
            "answer": 1,
            "explain": "**wardrobe**."
          }
        ]
      },
      {
        "title": "Лексика: де це?",
        "intro": "Обери прийменник.",
        "items": [
          {
            "type": "choice",
            "q": "There's a window ___ the sink. (вище)",
            "options": [
              "above",
              "under",
              "between"
            ],
            "answer": 0,
            "explain": "**above**."
          },
          {
            "type": "choice",
            "q": "The TV is ___ the two windows.",
            "options": [
              "between",
              "behind",
              "opposite"
            ],
            "answer": 0,
            "explain": "**between**."
          },
          {
            "type": "choice",
            "q": "The chair is ___ the desk. (поруч)",
            "options": [
              "next to",
              "under",
              "above"
            ],
            "answer": 0,
            "explain": "**next to**."
          },
          {
            "type": "choice",
            "q": "The picture is ___ the mirror. (навпроти)",
            "options": [
              "in front of",
              "opposite",
              "behind"
            ],
            "answer": 1,
            "explain": "**opposite**."
          },
          {
            "type": "choice",
            "q": "Some papers are ___ the laptop. (позаду)",
            "options": [
              "behind",
              "in front of",
              "on"
            ],
            "answer": 0,
            "explain": "**behind**."
          }
        ]
      },
      {
        "title": "Читання: опис квартири",
        "intro": "«Enjoy your stay in this traditional, very clean apartment, close to the centre of Paris. It sleeps 3 people and is perfect for guests who want a weekend break in this romantic city.»",
        "items": [
          {
            "type": "choice",
            "q": "Where does the text come from?",
            "options": [
              "a website with apartments for visitors",
              "a social media post"
            ],
            "answer": 0,
            "explain": "Це опис житла для гостей."
          },
          {
            "type": "choice",
            "q": "How many people can sleep there?",
            "options": [
              "two",
              "three",
              "five"
            ],
            "answer": 1,
            "explain": "**It sleeps 3 people.**"
          },
          {
            "type": "choice",
            "q": "The apartment is ___ the centre of Paris.",
            "options": [
              "close to",
              "far from"
            ],
            "answer": 0,
            "explain": "**close to the centre**."
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Опиши свою квартиру або будинок уголос, ніби показуєш її гостям.",
      "questions": [
        "Describe your home. How many rooms are there? Which rooms are upstairs or downstairs?",
        "Describe your living room. What's on the wall? What's in front of the window?",
        "What's your favourite room? Why?",
        "When you stay in a holiday apartment, what is most important: extra keys, a local map, the wifi password…?",
        "Show a guest around: 'This is the kitchen. These are the keys…'",
        "Write a short online description of a home for visitors."
      ],
      "phrases": [
        "Come in! This is the living room.",
        "These keys here are for the front door.",
        "Do you see that desk over there?",
        "The towels are in the wardrobe, next to the mirror.",
        "The bathroom is upstairs, opposite the bedroom.",
        "The wifi password is on the fridge.",
        "Enjoy your stay!"
      ]
    }
  }
  ,
  {
    "level": "A2",
    "lesson": "3B",
    "title": "A2 · 3B Too much stuff",
    "rules": [
      {
        "title": "have got",
        "text": "**have got = have** (мати). I/you/we/they **'ve got**; he/she/it **'s got**.",
        "examples": [
          "*I**'ve got** a small flat.* · *She**'s got** a cat.*",
          "*I **haven't got** a car.* · *He **hasn't got** any money.*",
          "***Have** you **got** a pet?* — *Yes, I **have**. / No, I **haven't**.* ❌ *Yes, I have got.*"
        ]
      },
      {
        "title": "'s = is чи has?",
        "text": "**He's got** = he **has** got. **He's tall** = he **is** tall.",
        "examples": [
          "*It**'s** got wifi.* (has) · *It**'s** new.* (is)",
          "*It's got the price on the box!* (has)"
        ]
      },
      {
        "title": "any з have got",
        "text": "У запереченнях і питаннях — **any**.",
        "examples": [
          "*We **haven't got any** milk.*",
          "*Have you **got any** scissors?*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: форма have got",
        "intro": "Обери правильно.",
        "items": [
          {
            "type": "choice",
            "q": "My sister ___ a new laptop.",
            "options": [
              "have got",
              "has got",
              "got"
            ],
            "answer": 1,
            "explain": "she → **has got**."
          },
          {
            "type": "choice",
            "q": "We ___ any milk. Can you buy some?",
            "options": [
              "haven't got",
              "hasn't got",
              "don't got"
            ],
            "answer": 0,
            "explain": "**haven't got**."
          },
          {
            "type": "choice",
            "q": "___ you got a pen?",
            "options": [
              "Has",
              "Do",
              "Have"
            ],
            "answer": 2,
            "explain": "**Have you got …?**"
          },
          {
            "type": "choice",
            "q": "___ your phone got a good camera?",
            "options": [
              "Has",
              "Have",
              "Is"
            ],
            "answer": 0,
            "explain": "**Has** + it."
          },
          {
            "type": "choice",
            "q": "A: Has Tom got a car? B: No, he ___.",
            "options": [
              "hasn't got",
              "haven't",
              "hasn't"
            ],
            "answer": 2,
            "explain": "**No, he hasn't.**"
          },
          {
            "type": "choice",
            "q": "A: Have you got any brothers? B: Yes, I ___.",
            "options": [
              "have",
              "have got",
              "has"
            ],
            "answer": 0,
            "explain": "**Yes, I have.**"
          },
          {
            "type": "choice",
            "q": "How many online friends ___?",
            "options": [
              "you have got",
              "have you got",
              "has you got"
            ],
            "answer": 1,
            "explain": "**have you got**."
          }
        ]
      },
      {
        "title": "'s = is чи has?",
        "intro": "Що означає 's у виділеному слові?",
        "items": [
          {
            "type": "choice",
            "q": "**It's** new and really fast.",
            "options": [
              "is",
              "has"
            ],
            "answer": 0,
            "explain": "It **is** new."
          },
          {
            "type": "choice",
            "q": "**It's** got wifi.",
            "options": [
              "is",
              "has"
            ],
            "answer": 1,
            "explain": "It **has** got."
          },
          {
            "type": "choice",
            "q": "**She's** got big black eyes.",
            "options": [
              "is",
              "has"
            ],
            "answer": 1,
            "explain": "**has** got."
          },
          {
            "type": "choice",
            "q": "**He's** late again!",
            "options": [
              "is",
              "has"
            ],
            "answer": 0,
            "explain": "He **is** late."
          }
        ]
      },
      {
        "title": "Напиши форму have got",
        "intro": "+ ствердження, − заперечення, ? питання. Можна скорочено (I've got) або повністю.",
        "items": [
          {
            "type": "gap",
            "q": "I ___ a very soft sofa in my room. (+)",
            "hint": "+",
            "answer": [
              "'ve got",
              "’ve got",
              "have got"
            ],
            "explain": "**'ve got**."
          },
          {
            "type": "gap",
            "q": "My flatmate Ola ___ a lot of plants. (+)",
            "hint": "+",
            "answer": [
              "'s got",
              "’s got",
              "has got"
            ],
            "explain": "**'s got**."
          },
          {
            "type": "gap",
            "q": "We ___ a TV. (−)",
            "hint": "−",
            "answer": [
              "haven't got",
              "have not got"
            ],
            "explain": "**haven't got**."
          },
          {
            "type": "gap",
            "q": "___ your flat got a garden? (?)",
            "hint": "?",
            "answer": [
              "Has"
            ],
            "explain": "**Has** your flat got …?"
          },
          {
            "type": "gap",
            "q": "Yes, it ___. It's small but very quiet.",
            "hint": "коротка відповідь",
            "answer": [
              "has"
            ],
            "explain": "**Yes, it has.**"
          }
        ]
      },
      {
        "title": "Лексика: антоніми",
        "intro": "Обери протилежне.",
        "items": [
          {
            "type": "choice",
            "q": "quiet ↔",
            "options": [
              "loud",
              "soft",
              "short"
            ],
            "answer": 0,
            "explain": "**loud**."
          },
          {
            "type": "choice",
            "q": "soft ↔",
            "options": [
              "hard",
              "easy",
              "large"
            ],
            "answer": 0,
            "explain": "**hard**."
          },
          {
            "type": "choice",
            "q": "easy ↔",
            "options": [
              "difficult",
              "small",
              "long"
            ],
            "answer": 0,
            "explain": "**difficult**."
          },
          {
            "type": "choice",
            "q": "different ↔",
            "options": [
              "the same",
              "quiet",
              "short"
            ],
            "answer": 0,
            "explain": "**the same**."
          },
          {
            "type": "choice",
            "q": "long ↔",
            "options": [
              "short",
              "large",
              "soft"
            ],
            "answer": 0,
            "explain": "**short**."
          },
          {
            "type": "choice",
            "q": "small ↔",
            "options": [
              "large",
              "hard",
              "loud"
            ],
            "answer": 0,
            "explain": "**large**."
          }
        ]
      },
      {
        "title": "Лексика: прибираємо безлад",
        "intro": "Обери слово з тексту.",
        "items": [
          {
            "type": "choice",
            "q": "Please ___ your rubbish from the floor.",
            "options": [
              "pick up",
              "turn off",
              "miss"
            ],
            "answer": 0,
            "explain": "**pick up**."
          },
          {
            "type": "choice",
            "q": "After breakfast I always ___ the milk in the fridge.",
            "options": [
              "keep",
              "put away",
              "pick up"
            ],
            "answer": 1,
            "explain": "**put away**."
          },
          {
            "type": "choice",
            "q": "It's eight o'clock. Don't ___ the bus!",
            "options": [
              "miss",
              "keep",
              "turn off"
            ],
            "answer": 0,
            "explain": "**miss**."
          },
          {
            "type": "choice",
            "q": "Please ___ your phone in the library.",
            "options": [
              "put away",
              "pick up",
              "turn off"
            ],
            "answer": 2,
            "explain": "**turn off**."
          },
          {
            "type": "choice",
            "q": "I want to ___ this book and read it later.",
            "options": [
              "miss",
              "keep",
              "turn off"
            ],
            "answer": 1,
            "explain": "**keep**."
          },
          {
            "type": "choice",
            "q": "Spend a short time every day: little and ___ is best.",
            "options": [
              "often",
              "long",
              "soft"
            ],
            "answer": 0,
            "explain": "**little and often**."
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Відповідай уголос (можна записати на телефон). Використовуй have got і прикметники.",
      "questions": [
        "Describe your bedroom. What have you got in it? What haven't you got?",
        "Is it easy to find things in your bag, on your desk, in your bedroom?",
        "Have you got a lot of clutter? Where?",
        "You can keep only five things from your home. What are they? Why?",
        "Find someone who has got: a bicycle, a pet, a garden, a friend from another country.",
        "Describe the home of a friend or family member. What has it got?"
      ],
      "phrases": [
        "I've got … / I haven't got any …",
        "Have you got …? — Yes, I have. / No, I haven't.",
        "It's quite / very / really …",
        "I'd like to keep the … because it's very useful.",
        "I don't need the … because I always use my phone.",
        "Let's keep it. / It needs to go.",
        "I agree. / I'm not sure. I love it!"
      ]
    }
  }
  ,
  {
    "level": "A2",
    "lesson": "3C",
    "title": "A2 · 3C What can I bring?",
    "rules": [
      {
        "title": "Запрошуємо",
        "text": "**Would you like to** + дієслово? Відповідь: **I'd love to!** або **I'm sorry, I can't. / I'd love to, but …**",
        "examples": [
          "*Would you like to come to dinner on Friday?* — *I'd love to! What time?*",
          "*I'd love to, but I'm busy on Friday.*"
        ]
      },
      {
        "title": "Пропонуємо (offers)",
        "text": "**Can I get you …? / Would you like …? / Let me + дієслово.**",
        "examples": [
          "*Can I get you something to drink?* — *Yes, please. Some water, please.*",
          "*Would you like some more cake?* — *No thanks, I'm full.*",
          "*Let me take your coat.*"
        ]
      },
      {
        "title": "Як відповісти на фрази",
        "text": "Типові пари реплік у гостях.",
        "examples": [
          "*Sorry I'm late.* — *No problem.*",
          "*Great to see you.* — *You too.*",
          "*These are for you.* — *Oh, thank you. How nice of you!*",
          "*Have a safe journey home.* — *Thank you for a lovely evening!*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Що відповісти?",
        "intro": "Обери найкращу відповідь.",
        "items": [
          {
            "type": "choice",
            "q": "Sorry I'm late.",
            "options": [
              "No problem. Come in!",
              "You too.",
              "Glad you liked it!"
            ],
            "answer": 0,
            "explain": "**No problem.**"
          },
          {
            "type": "choice",
            "q": "Great to see you!",
            "options": [
              "You too!",
              "I'm full.",
              "No problem."
            ],
            "answer": 0,
            "explain": "**You too!**"
          },
          {
            "type": "choice",
            "q": "These are for you.",
            "options": [
              "Oh, thank you. How nice of you!",
              "Have a safe journey.",
              "I'm fine."
            ],
            "answer": 0,
            "explain": "**How nice of you!**"
          },
          {
            "type": "choice",
            "q": "I'm full. That was delicious!",
            "options": [
              "Glad you liked it!",
              "You too!",
              "Sorry I'm late."
            ],
            "answer": 0,
            "explain": "**Glad you liked it!**"
          },
          {
            "type": "choice",
            "q": "Have a safe journey home.",
            "options": [
              "Thank you for a lovely evening!",
              "These are for you.",
              "Come in!"
            ],
            "answer": 0,
            "explain": "**Thank you for a lovely evening!**"
          },
          {
            "type": "choice",
            "q": "Would you like to come for dinner on Saturday?",
            "options": [
              "I'd love to! What time?",
              "Yes, I would like.",
              "I'm full."
            ],
            "answer": 0,
            "explain": "**I'd love to!**"
          },
          {
            "type": "choice",
            "q": "Can I get you something to drink?",
            "options": [
              "Yes, please. Some water, please.",
              "Yes, I can.",
              "You too."
            ],
            "answer": 0,
            "explain": "**Yes, please.**"
          }
        ]
      },
      {
        "title": "Хто це каже?",
        "intro": "Господар (host) чи гість (guest)?",
        "items": [
          {
            "type": "choice",
            "q": "Sorry I'm late.",
            "options": [
              "host",
              "guest"
            ],
            "answer": 1,
            "explain": "Гість."
          },
          {
            "type": "choice",
            "q": "Let me take your coat.",
            "options": [
              "host",
              "guest"
            ],
            "answer": 0,
            "explain": "Господар."
          },
          {
            "type": "choice",
            "q": "These are for you.",
            "options": [
              "host",
              "guest"
            ],
            "answer": 1,
            "explain": "Гість дарує."
          },
          {
            "type": "choice",
            "q": "Have a safe journey home.",
            "options": [
              "host",
              "guest"
            ],
            "answer": 0,
            "explain": "Господар."
          },
          {
            "type": "choice",
            "q": "I'm full. That was delicious!",
            "options": [
              "host",
              "guest"
            ],
            "answer": 1,
            "explain": "Гість."
          }
        ]
      },
      {
        "title": "Доповни фрази",
        "intro": "Одне слово в кожен пропуск.",
        "items": [
          {
            "type": "gap",
            "q": "Would you ___ to come for dinner on Friday?",
            "hint": "1 слово",
            "answer": [
              "like"
            ],
            "explain": "**Would you like to …?**"
          },
          {
            "type": "gap",
            "q": "Thanks for the invitation! I'd ___ to.",
            "hint": "1 слово",
            "answer": [
              "love"
            ],
            "explain": "**I'd love to.**"
          },
          {
            "type": "gap",
            "q": "Come in! ___ me take your coat.",
            "hint": "1 слово",
            "answer": [
              "Let"
            ],
            "explain": "**Let me …**"
          },
          {
            "type": "gap",
            "q": "Can I ___ you something to drink?",
            "hint": "1 слово",
            "answer": [
              "get"
            ],
            "explain": "**Can I get you …?**"
          },
          {
            "type": "gap",
            "q": "No thanks, I'm ___.",
            "hint": "1 слово",
            "answer": [
              "fine"
            ],
            "explain": "**I'm fine.**"
          },
          {
            "type": "gap",
            "q": "Flowers! How ___ of you!",
            "hint": "1 слово",
            "answer": [
              "nice",
              "kind"
            ],
            "explain": "**How nice of you!**"
          },
          {
            "type": "gap",
            "q": "Thank you for a ___ evening!",
            "hint": "1 слово",
            "answer": [
              "lovely",
              "great",
              "nice"
            ],
            "explain": "**a lovely evening**."
          }
        ]
      },
      {
        "title": "Хороший гість: що ввічливіше?",
        "intro": "Обери ввічливішу відповідь.",
        "items": [
          {
            "type": "choice",
            "q": "Your host asks: 'Is there anything you don't eat?' You hate mushrooms.",
            "options": [
              "I hate mushrooms.",
              "Sorry, but I don't eat mushrooms."
            ],
            "answer": 1,
            "explain": "**Sorry, but I don't eat …**"
          },
          {
            "type": "choice",
            "q": "Your host has no shoes on.",
            "options": [
              "Shall I take off my shoes?",
              "Say nothing and keep your shoes on."
            ],
            "answer": 0,
            "explain": "Краще спитати."
          },
          {
            "type": "choice",
            "q": "It's 10 p.m. and you want to go.",
            "options": [
              "Bye.",
              "It's late. I need to go. Thank you for a lovely evening!"
            ],
            "answer": 1,
            "explain": "Подякуй господарям."
          },
          {
            "type": "choice",
            "q": "You arrive 20 minutes late.",
            "options": [
              "Hi. What's for dinner?",
              "Sorry I'm late! The traffic was terrible."
            ],
            "answer": 1,
            "explain": "**Sorry I'm late.**"
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Розіграй вечерю в гостях уголос: ти гість (або господар).",
      "questions": [
        "How often do you invite people to your home? For a meal, coffee or something else?",
        "What do you usually bring when you visit someone?",
        "The invitation says 7 p.m. When do you arrive? Why?",
        "In your country, do guests take off their shoes?",
        "What do you say when you don't like the food?",
        "Invite a friend for dinner. Then be the host: welcome the guest, offer a drink, say goodbye."
      ],
      "phrases": [
        "Would you like to come to dinner on Friday? — I'd love to!",
        "Hi! Great to see you! — You too.",
        "These are for you. — How nice of you!",
        "Let me take your coat. / Can I get you something to drink?",
        "No thanks, I'm fine. / I'm full. That was delicious!",
        "Thank you for a lovely evening! — Have a safe journey home."
      ]
    }
  }
  ,
  {
    "level": "A2",
    "lesson": "3D",
    "title": "A2 · 3D Your neighbourhood",
    "rules": [
      {
        "title": "There is / There are",
        "text": "Кажемо, що щось **є** або **немає**. **There's** + однина / U; **There are** + множина.",
        "examples": [
          "*There**'s** a cinema, but there **isn't** a car park.*",
          "*There **are** a lot of good cafés close by.*",
          "*There **aren't** many shops near us.*"
        ]
      },
      {
        "title": "some, any, much, many",
        "text": "Ствердження: **some, a lot of, lots of**. Заперечення: **any, a lot of; many** (C), **much** (U).",
        "examples": [
          "*There's **a lot of** traffic.* (U → is)",
          "*There **isn't much** noise.* · *There **aren't many** buses.*",
          "*There's **no** station.* = There isn't a station."
        ]
      },
      {
        "title": "Питання і короткі відповіді",
        "text": "**Is there …? / Are there …?** — **Yes, there is / are. No, there isn't / aren't.**",
        "examples": [
          "***Is there** a supermarket near here?* — *Yes, there **is**.*",
          "***Are there** any restaurants near you?* — *No, there **aren't**.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: обери правильно",
        "intro": "'s, are, isn't чи aren't?",
        "items": [
          {
            "type": "choice",
            "q": "There ___ any restaurants.",
            "options": [
              "isn't",
              "aren't"
            ],
            "answer": 1,
            "explain": "restaurants → **aren't**."
          },
          {
            "type": "choice",
            "q": "There ___ a park close by.",
            "options": [
              "'s",
              "are"
            ],
            "answer": 0,
            "explain": "a park → **'s**."
          },
          {
            "type": "choice",
            "q": "There ___ very much traffic.",
            "options": [
              "isn't",
              "aren't"
            ],
            "answer": 0,
            "explain": "traffic — U → **isn't**."
          },
          {
            "type": "choice",
            "q": "There ___ lots of shops.",
            "options": [
              "'s",
              "are"
            ],
            "answer": 1,
            "explain": "shops → **are**."
          },
          {
            "type": "choice",
            "q": "There isn't ___ noise.",
            "options": [
              "many",
              "much"
            ],
            "answer": 1,
            "explain": "noise — U → **much**."
          },
          {
            "type": "choice",
            "q": "There aren't ___ buses.",
            "options": [
              "much",
              "many"
            ],
            "answer": 1,
            "explain": "buses — C → **many**."
          }
        ]
      },
      {
        "title": "Is there чи Are there?",
        "intro": "Обери початок питання.",
        "items": [
          {
            "type": "choice",
            "q": "___ a park in your neighbourhood?",
            "options": [
              "Is there",
              "Are there"
            ],
            "answer": 0,
            "explain": "**Is there a park?**"
          },
          {
            "type": "choice",
            "q": "___ any cafés?",
            "options": [
              "Is there",
              "Are there"
            ],
            "answer": 1,
            "explain": "**Are there any cafés?**"
          },
          {
            "type": "choice",
            "q": "___ much traffic on your street?",
            "options": [
              "Is there",
              "Are there"
            ],
            "answer": 0,
            "explain": "U → **Is there**."
          },
          {
            "type": "choice",
            "q": "Is there a station? — Yes, ___.",
            "options": [
              "there is",
              "it is",
              "there are"
            ],
            "answer": 0,
            "explain": "**Yes, there is.**"
          },
          {
            "type": "choice",
            "q": "Are there any schools? — No, ___.",
            "options": [
              "there isn't",
              "there aren't",
              "they aren't"
            ],
            "answer": 1,
            "explain": "**No, there aren't.**"
          }
        ]
      },
      {
        "title": "Скажи інакше",
        "intro": "Почни речення з There.",
        "items": [
          {
            "type": "gap",
            "q": "We've got six eggs in the fridge. → There ___ six eggs in the fridge.",
            "hint": "1 слово",
            "answer": [
              "are"
            ],
            "explain": "**There are**."
          },
          {
            "type": "gap",
            "q": "We've got some bread in the cupboard. → There ___ some bread in the cupboard.",
            "hint": "1 слово",
            "answer": [
              "is",
              "'s"
            ],
            "explain": "U → **There is**."
          },
          {
            "type": "gap",
            "q": "Have we got any apples? → ___ there any apples?",
            "hint": "1 слово",
            "answer": [
              "Are"
            ],
            "explain": "**Are there …?**"
          },
          {
            "type": "gap",
            "q": "We haven't got any rice. → There ___ any rice.",
            "hint": "1 слово",
            "answer": [
              "isn't",
              "is not"
            ],
            "explain": "**There isn't any rice.**"
          },
          {
            "type": "gap",
            "q": "We haven't got many oranges. → There ___ many oranges.",
            "hint": "1 слово",
            "answer": [
              "aren't",
              "are not"
            ],
            "explain": "**There aren't many oranges.**"
          }
        ]
      },
      {
        "title": "Читання: лист Джейлен",
        "intro": "«I'm in my new apartment in Istanbul, about two kilometres from the centre. There are buses every five minutes. There's a small food store close by and a big supermarket ten minutes' walk away. There's a lot of traffic — sometimes it's loud and I can't sleep. There's a great market on Sundays. My neighbours are friendly and quiet.»",
        "items": [
          {
            "type": "choice",
            "q": "How often are the buses to the centre?",
            "options": [
              "every five minutes",
              "every hour"
            ],
            "answer": 0,
            "explain": "**every five minutes**."
          },
          {
            "type": "choice",
            "q": "What does Jaylen NOT like?",
            "options": [
              "the neighbours",
              "the loud traffic"
            ],
            "answer": 1,
            "explain": "**The only problem is that sometimes the traffic is loud.**"
          },
          {
            "type": "choice",
            "q": "When is the market?",
            "options": [
              "on Sundays",
              "every day"
            ],
            "answer": 0,
            "explain": "**on Sundays**."
          },
          {
            "type": "choice",
            "q": "Her neighbours are ___.",
            "options": [
              "noisy",
              "friendly and quiet"
            ],
            "answer": 1,
            "explain": "**friendly and quiet**."
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Розкажи вголос про свій район: що тобі подобається, а що ні.",
      "questions": [
        "Do you live in an apartment or a house? Where is it?",
        "What can you see from your window?",
        "Is there a park, a market or a cinema in your neighbourhood?",
        "Is there a lot of traffic or noise?",
        "What are your neighbours like?",
        "What is one thing you like and one thing you don't like about your area? Write an email to a friend about it."
      ],
      "phrases": [
        "It's very quiet / busy / loud / interesting.",
        "There's a … close by.",
        "There are lots of / a lot of …",
        "There isn't much … / There aren't many …",
        "It's got a / a lot of …",
        "My neighbours are …",
        "The only problem is that … / I don't like the …"
      ]
    }
  }
  ,
  {
    "level": "A2",
    "lesson": "4A",
    "title": "A2 · 4A What a decade!",
    "rules": [
      {
        "title": "was / were",
        "text": "I / he / she / it **was** · you / we / they **were**. Заперечення: **wasn't / weren't**.",
        "examples": [
          "*The first Instagram photo **was** in 2010.* · *All three **were** new in the 2010s.*",
          "*It **wasn't** Messi. It **was** Neymar.*",
          "*I **was born** in 1995.* ❌ *I born*"
        ]
      },
      {
        "title": "Питання і короткі відповіді",
        "text": "Was / Were ставимо перед підметом.",
        "examples": [
          "***Was** the singer British?* — *Yes, she **was**.*",
          "*Where **were** you in 2010?* ❌ *Where you were?*",
          "*There **was** a café. There **were** 53 million 'likes'.*"
        ]
      },
      {
        "title": "Часові вирази",
        "text": "**in** + рік, місяць, пора року · **on** + день, дата · **last** + night/week (без the) · час + **ago** · **this** morning · **yesterday**.",
        "examples": [
          "*in 2012 · on 4 May · last weekend · two years ago*",
          "❌ *ago two years* · ❌ *the last weekend*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: was чи were?",
        "intro": "Обери правильно.",
        "items": [
          {
            "type": "choice",
            "q": "2016 ___ a good year for Puerto Rico.",
            "options": [
              "was",
              "were"
            ],
            "answer": 0,
            "explain": "**was**."
          },
          {
            "type": "choice",
            "q": "There ___ 53 million 'likes' for an egg.",
            "options": [
              "was",
              "were"
            ],
            "answer": 1,
            "explain": "Множина → **were**."
          },
          {
            "type": "choice",
            "q": "___ the singer British?",
            "options": [
              "Was",
              "Were"
            ],
            "answer": 0,
            "explain": "**Was** + she."
          },
          {
            "type": "choice",
            "q": "No, it ___ Messi. It was Neymar.",
            "options": [
              "wasn't",
              "weren't"
            ],
            "answer": 0,
            "explain": "**wasn't**."
          },
          {
            "type": "choice",
            "q": "Where ___ you in 2010?",
            "options": [
              "was",
              "were"
            ],
            "answer": 1,
            "explain": "**were** + you."
          },
          {
            "type": "choice",
            "q": "My children ___ very young then.",
            "options": [
              "was",
              "were"
            ],
            "answer": 1,
            "explain": "**were**."
          },
          {
            "type": "choice",
            "q": "Was it a good job? — Yes, it ___.",
            "options": [
              "was",
              "is",
              "were"
            ],
            "answer": 0,
            "explain": "**Yes, it was.**"
          },
          {
            "type": "choice",
            "q": "Were there many people? — No, ___.",
            "options": [
              "there wasn't",
              "there weren't",
              "they weren't"
            ],
            "answer": 1,
            "explain": "**No, there weren't.**"
          }
        ]
      },
      {
        "title": "Склади питання",
        "intro": "Напиши питання з цих слів.",
        "items": [
          {
            "type": "gap",
            "q": "you / Where / 2010? / were / in",
            "hint": "питання",
            "answer": [
              "Where were you in 2010"
            ],
            "explain": "**Where were you in 2010?**"
          },
          {
            "type": "gap",
            "q": "with / Who / you? / was",
            "hint": "питання",
            "answer": [
              "Who was with you"
            ],
            "explain": "**Who was with you?**"
          },
          {
            "type": "gap",
            "q": "there? / long / you / were / How",
            "hint": "питання",
            "answer": [
              "How long were you there"
            ],
            "explain": "**How long were you there?**"
          },
          {
            "type": "gap",
            "q": "expensive? / it / Was",
            "hint": "питання",
            "answer": [
              "Was it expensive"
            ],
            "explain": "**Was it expensive?**"
          },
          {
            "type": "gap",
            "q": "born? / was / When / she",
            "hint": "питання",
            "answer": [
              "When was she born"
            ],
            "explain": "**When was she born?**"
          }
        ]
      },
      {
        "title": "Лексика: часові вирази",
        "intro": "Обери слово.",
        "items": [
          {
            "type": "choice",
            "q": "___ 2012 / July / the summer",
            "options": [
              "in",
              "on",
              "last"
            ],
            "answer": 0,
            "explain": "**in**."
          },
          {
            "type": "choice",
            "q": "___ the break / the lesson / lunch",
            "options": [
              "after",
              "ago",
              "this"
            ],
            "answer": 0,
            "explain": "**after**."
          },
          {
            "type": "choice",
            "q": "___ night / Friday / weekend / month",
            "options": [
              "last",
              "this",
              "on"
            ],
            "answer": 0,
            "explain": "**last**."
          },
          {
            "type": "choice",
            "q": "___ Saturday / 4 May / 10 June",
            "options": [
              "in",
              "on",
              "at"
            ],
            "answer": 1,
            "explain": "**on**."
          },
          {
            "type": "choice",
            "q": "a week / ten days / ten minutes ___",
            "options": [
              "ago",
              "last",
              "after"
            ],
            "answer": 0,
            "explain": "**ago**."
          },
          {
            "type": "choice",
            "q": "Which is correct?",
            "options": [
              "I was there ago two years.",
              "I was there two years ago."
            ],
            "answer": 1,
            "explain": "**two years ago**."
          },
          {
            "type": "choice",
            "q": "Which is correct?",
            "options": [
              "Where were you the last weekend?",
              "Where were you last weekend?"
            ],
            "answer": 1,
            "explain": "**last weekend** — без the."
          }
        ]
      },
      {
        "title": "Лексика: дати",
        "intro": "Як прочитати дату (UK: день/місяць)?",
        "items": [
          {
            "type": "choice",
            "q": "10/06",
            "options": [
              "the ten of June",
              "the tenth of June"
            ],
            "answer": 1,
            "explain": "**the tenth of June**."
          },
          {
            "type": "choice",
            "q": "3/05",
            "options": [
              "the third of May",
              "the three of May"
            ],
            "answer": 0,
            "explain": "**the third of May**."
          },
          {
            "type": "choice",
            "q": "in 2010",
            "options": [
              "in twenty ten",
              "in two zero one zero"
            ],
            "answer": 0,
            "explain": "**twenty ten**."
          },
          {
            "type": "choice",
            "q": "22/08",
            "options": [
              "the twenty-two of August",
              "the twenty-second of August"
            ],
            "answer": 1,
            "explain": "**the twenty-second**."
          },
          {
            "type": "choice",
            "q": "12th",
            "options": [
              "twelveth",
              "twelfth"
            ],
            "answer": 1,
            "explain": "**twelfth**."
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Обери важливий для тебе час (минулого тижня, у 2020 році, будь-який рік) і розкажи про нього вголос.",
      "questions": [
        "Where were you? Who was with you?",
        "How long were you there?",
        "Was it good, fun, easy, hard, noisy or expensive?",
        "Were you happy? Were any other people there?",
        "Where were you in 2010? Where were you last weekend?",
        "When is your birthday? Say the date."
      ],
      "phrases": [
        "My special time was … It was … years ago, in …",
        "I was with my family / friends.",
        "We were there for a week.",
        "It was really fun! / It wasn't very expensive.",
        "There were a lot of people.",
        "My birthday is on the … of …",
        "What a day! / What a week!"
      ]
    }
  }
  ,
  {
    "level": "A2",
    "lesson": "4C",
    "title": "A2 · 4C Where can I get it?",
    "rules": [
      {
        "title": "Прохання в магазині",
        "text": "**Can I / Could I** + дієслово? (could — трохи ввічливіше). **Do you sell …? I'd like …, please.**",
        "examples": [
          "*Can I pay **by** card / **by** phone? Can I pay **in** cash?*",
          "*Could I have a receipt?*",
          "*Do you sell batteries?*"
        ]
      },
      {
        "title": "Просимо інших",
        "text": "**Can you / Could you** + дієслово?",
        "examples": [
          "*Could you help me?*",
          "*Can you put in your PIN number here?*"
        ]
      },
      {
        "title": "Завершуємо покупку",
        "text": "**I'll take it / them.** — беру. **I'll leave it, thank you. It's not right.** — не беру. **I'll think about it.**",
        "examples": [
          "*Can I try on these shoes? / Can I try them on?*",
          "*Have you got these in a different size?*",
          "*Anything else? — No, that's it.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Доповни розмову",
        "intro": "Одне слово в кожен пропуск.",
        "items": [
          {
            "type": "gap",
            "q": "Excuse me. Could you ___ me?",
            "hint": "1 слово",
            "answer": [
              "help"
            ],
            "explain": "**Could you help me?**"
          },
          {
            "type": "gap",
            "q": "Do you ___ phone chargers for this phone?",
            "hint": "1 слово",
            "answer": [
              "sell",
              "have"
            ],
            "explain": "**Do you sell …?**"
          },
          {
            "type": "gap",
            "q": "How ___ is it?",
            "hint": "1 слово",
            "answer": [
              "much"
            ],
            "explain": "**How much is it?**"
          },
          {
            "type": "gap",
            "q": "Good, I'll ___ it.",
            "hint": "1 слово",
            "answer": [
              "take"
            ],
            "explain": "**I'll take it.**"
          },
          {
            "type": "gap",
            "q": "Can I pay ___ phone?",
            "hint": "1 слово",
            "answer": [
              "by"
            ],
            "explain": "**by phone**."
          },
          {
            "type": "gap",
            "q": "Could I have a ___, please?",
            "hint": "чек",
            "answer": [
              "receipt"
            ],
            "explain": "**a receipt**."
          },
          {
            "type": "gap",
            "q": "What ___ are you? — I'm a medium.",
            "hint": "1 слово",
            "answer": [
              "size"
            ],
            "explain": "**What size are you?**"
          },
          {
            "type": "gap",
            "q": "Can I try it ___?",
            "hint": "1 слово",
            "answer": [
              "on"
            ],
            "explain": "**try it on**."
          },
          {
            "type": "gap",
            "q": "Where are the changing ___?",
            "hint": "1 слово",
            "answer": [
              "rooms"
            ],
            "explain": "**changing rooms**."
          }
        ]
      },
      {
        "title": "Склади речення",
        "intro": "Напиши речення з цих слів.",
        "items": [
          {
            "type": "gap",
            "q": "you / Do / batteries? / sell",
            "hint": "питання",
            "answer": [
              "Do you sell batteries"
            ],
            "explain": "**Do you sell batteries?**"
          },
          {
            "type": "gap",
            "q": "take / I'll / pairs / two.",
            "hint": "речення",
            "answer": [
              "I'll take two pairs",
              "I will take two pairs"
            ],
            "explain": "**I'll take two pairs.**"
          },
          {
            "type": "gap",
            "q": "Can / try / them / I / on?",
            "hint": "питання",
            "answer": [
              "Can I try them on"
            ],
            "explain": "**Can I try them on?**"
          },
          {
            "type": "gap",
            "q": "leave / thanks. / I'll / it,",
            "hint": "речення",
            "answer": [
              "I'll leave it, thanks",
              "I'll leave it thanks"
            ],
            "explain": "**I'll leave it, thanks.**"
          },
          {
            "type": "gap",
            "q": "much / that / altogether? / How / is",
            "hint": "питання",
            "answer": [
              "How much is that altogether"
            ],
            "explain": "**How much is that altogether?**"
          }
        ]
      },
      {
        "title": "Лексика: який магазин?",
        "intro": "Де це можна купити?",
        "items": [
          {
            "type": "choice",
            "q": "bread and cakes",
            "options": [
              "baker's",
              "butcher's",
              "stationer's"
            ],
            "answer": 0,
            "explain": "**baker's**."
          },
          {
            "type": "choice",
            "q": "meat",
            "options": [
              "greengrocer's",
              "butcher's",
              "pharmacy"
            ],
            "answer": 1,
            "explain": "**butcher's**."
          },
          {
            "type": "choice",
            "q": "painkillers",
            "options": [
              "pharmacy",
              "bookshop",
              "dry cleaner's"
            ],
            "answer": 0,
            "explain": "**pharmacy / chemist's**."
          },
          {
            "type": "choice",
            "q": "fruit and vegetables",
            "options": [
              "greengrocer's",
              "sports shop",
              "baker's"
            ],
            "answer": 0,
            "explain": "**greengrocer's**."
          },
          {
            "type": "choice",
            "q": "a phone charger",
            "options": [
              "electronics shop",
              "stationer's",
              "clothes shop"
            ],
            "answer": 0,
            "explain": "**electronics shop**."
          },
          {
            "type": "choice",
            "q": "pens and paper",
            "options": [
              "stationer's",
              "butcher's",
              "dry cleaner's"
            ],
            "answer": 0,
            "explain": "**stationer's**."
          },
          {
            "type": "choice",
            "q": "Your suit is dirty. Take it to the ___.",
            "options": [
              "dry cleaner's",
              "hairdresser's",
              "baker's"
            ],
            "answer": 0,
            "explain": "**dry cleaner's**."
          }
        ]
      },
      {
        "title": "Читання: проблема Луїзи",
        "intro": "Луїза в Амстердамі, а її валіза — в Парижі. Ноутбук із нею, але немає одягу для конференції (виступ о 9 ранку), зарядка теж у валізі, і в неї сильно болить голова.",
        "items": [
          {
            "type": "choice",
            "q": "Where is Louise's suitcase?",
            "options": [
              "in Amsterdam",
              "in Paris"
            ],
            "answer": 1,
            "explain": "**my suitcase is in Paris**."
          },
          {
            "type": "choice",
            "q": "Has she got her laptop?",
            "options": [
              "Yes, in her carry-on bag",
              "No"
            ],
            "answer": 0,
            "explain": "**Laptop yes, in my carry-on bag.**"
          },
          {
            "type": "choice",
            "q": "Which shop does she need for her headache?",
            "options": [
              "a pharmacy",
              "a bookshop"
            ],
            "answer": 0,
            "explain": "**painkillers** → pharmacy."
          },
          {
            "type": "choice",
            "q": "What else does she need to buy?",
            "options": [
              "clothes and a phone charger",
              "shoes and food"
            ],
            "answer": 0,
            "explain": "**clothes** + **phone charger**."
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Розіграй розмову в магазині взуття або одягу вголос: ти покупець (потім — продавець).",
      "questions": [
        "Ask a shop assistant for help.",
        "Ask to see some shoes in the window and try them on.",
        "Say your size. They are too small — ask for another size.",
        "Ask the price and say you'll take them.",
        "Ask to pay by card and ask for a receipt.",
        "Where can you get these in your town: bread, medicine, a phone charger, new shoes?"
      ],
      "phrases": [
        "Excuse me. Could you help me?",
        "Can I see those shoes in the window?",
        "Can I try them on? — What size are you?",
        "They're too small. Have you got them in a bigger size?",
        "How much are they? — I'll take them.",
        "Can I pay by card? Could I have a receipt?",
        "I'll leave it, thank you. It's not right."
      ]
    }
  }
  ,
  {
    "level": "A2",
    "lesson": "4D",
    "title": "A2 · 4D Sakura time",
    "rules": [
      {
        "title": "should / shouldn't — порада",
        "text": "**should / shouldn't** + дієслово без to. **should** — гарна ідея, **shouldn't** — погана ідея.",
        "examples": [
          "*You **should stay** for a week or two.*",
          "*You **shouldn't start** the day too late.*",
          "❌ *You should to bring* → ✅ *You should **bring***"
        ]
      },
      {
        "title": "Питання з should",
        "text": "**Should** + підмет + дієслово? Коротка відповідь: **Yes, you should. / No, you shouldn't.**",
        "examples": [
          "*What **should I bring**?* · *How long **should we stay**?*",
          "***Should** we bring sunglasses?* — *Yes, you **should**.*",
          "❌ *Yes, you should bring.*"
        ]
      },
      {
        "title": "Наказовий спосіб (imperatives)",
        "text": "Сильна порада або правило: дієслово без підмета. Заперечення: **Don't** + дієслово.",
        "examples": [
          "***Go** out early.* · ***Come** early!*",
          "***Don't be** late!* · *Don't take photos, **please**.*",
          "***Always** wear a hat.* · ***Never** leave your passport in your room.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: should чи shouldn't?",
        "intro": "Обери правильно.",
        "items": [
          {
            "type": "choice",
            "q": "It's cold in January. You ___ bring warm clothes.",
            "options": [
              "should",
              "shouldn't"
            ],
            "answer": 0,
            "explain": "Гарна ідея → **should**."
          },
          {
            "type": "choice",
            "q": "You ___ start the day too late.",
            "options": [
              "should",
              "shouldn't"
            ],
            "answer": 1,
            "explain": "Погана ідея → **shouldn't**."
          },
          {
            "type": "choice",
            "q": "Should we go to Kyoto? — Yes, you ___.",
            "options": [
              "should",
              "should go",
              "do"
            ],
            "answer": 0,
            "explain": "**Yes, you should.**"
          },
          {
            "type": "choice",
            "q": "What ___ I bring?",
            "options": [
              "should",
              "do should",
              "should to"
            ],
            "answer": 0,
            "explain": "**What should I bring?**"
          },
          {
            "type": "choice",
            "q": "You should ___ for a week or two.",
            "options": [
              "stay",
              "to stay",
              "staying"
            ],
            "answer": 0,
            "explain": "should + **stay**."
          },
          {
            "type": "choice",
            "q": "There's a lot to see. You ___ go for only one day.",
            "options": [
              "should",
              "shouldn't"
            ],
            "answer": 1,
            "explain": "**shouldn't**."
          }
        ]
      },
      {
        "title": "Виправ знак",
        "intro": "Напиши правильне правило в наказовому способі.",
        "items": [
          {
            "type": "gap",
            "q": "No walk on the grass. → ___ on the grass.",
            "hint": "2 слова",
            "answer": [
              "Don't walk",
              "Do not walk"
            ],
            "explain": "**Don't walk on the grass.**"
          },
          {
            "type": "gap",
            "q": "Not pick the flowers. → ___ the flowers.",
            "hint": "2 слова",
            "answer": [
              "Don't pick",
              "Do not pick"
            ],
            "explain": "**Don't pick the flowers.**"
          },
          {
            "type": "gap",
            "q": "Please rubbish in the bin. → Please ___ rubbish in the bin.",
            "hint": "1 слово",
            "answer": [
              "put"
            ],
            "explain": "**Please put rubbish in the bin.**"
          },
          {
            "type": "gap",
            "q": "Dangerous hills! No climb. → ___!",
            "hint": "2 слова",
            "answer": [
              "Don't climb",
              "Do not climb"
            ],
            "explain": "**Don't climb!**"
          },
          {
            "type": "gap",
            "q": "Please no feed the monkeys. → Please ___ the monkeys.",
            "hint": "2 слова",
            "answer": [
              "don't feed",
              "do not feed"
            ],
            "explain": "**Please don't feed the monkeys.**"
          }
        ]
      },
      {
        "title": "Лексика: погода й пори року",
        "intro": "Обери слово.",
        "items": [
          {
            "type": "choice",
            "q": "The season after winter is ___.",
            "options": [
              "spring",
              "autumn",
              "summer"
            ],
            "answer": 0,
            "explain": "**spring**."
          },
          {
            "type": "choice",
            "q": "There's no sun today. It's ___.",
            "options": [
              "sunny",
              "cloudy",
              "hot"
            ],
            "answer": 1,
            "explain": "**cloudy**."
          },
          {
            "type": "choice",
            "q": "Take an umbrella. It's ___.",
            "options": [
              "rainy",
              "sunny",
              "dry"
            ],
            "answer": 0,
            "explain": "**rainy**."
          },
          {
            "type": "choice",
            "q": "It's very cold. You should bring some ___.",
            "options": [
              "sunglasses",
              "warm clothes",
              "sun cream"
            ],
            "answer": 1,
            "explain": "**warm clothes**."
          },
          {
            "type": "choice",
            "q": "The Japanese call cherry blossoms ___.",
            "options": [
              "sakura",
              "spring",
              "pink"
            ],
            "answer": 0,
            "explain": "**sakura**."
          }
        ]
      },
      {
        "title": "Читання: Springwatch in Japan",
        "intro": "«In spring in Japan, the blossoms open on one million cherry trees. At sakura time, a pink wave of colour travels from south to north and people come out to celebrate.» Лист Вісенте: в Патагонії багато хто вважає найкращим літо (жовтень–березень), але він радить осінь — квітень, бо туристів менше.",
        "items": [
          {
            "type": "choice",
            "q": "When do the cherry blossoms open?",
            "options": [
              "in spring",
              "in autumn"
            ],
            "answer": 0,
            "explain": "**In spring**."
          },
          {
            "type": "choice",
            "q": "The pink wave travels ___.",
            "options": [
              "from south to north",
              "from north to south"
            ],
            "answer": 0,
            "explain": "**from south to north**."
          },
          {
            "type": "choice",
            "q": "Vicente thinks Matt should come to Chile in ___.",
            "options": [
              "April",
              "January"
            ],
            "answer": 0,
            "explain": "**in autumn, maybe in April**."
          },
          {
            "type": "choice",
            "q": "Why?",
            "options": [
              "There aren't so many tourists.",
              "It's very hot."
            ],
            "answer": 0,
            "explain": "**There aren't so many tourists at that time.**"
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Друг хоче приїхати у твоє місто чи країну. Порадь уголос, коли найкраще приїхати.",
      "questions": [
        "What's the weather like today?",
        "What's your favourite season? Why?",
        "When is the best time to visit your town or country? Why?",
        "What can visitors do there?",
        "What clothes should they bring?",
        "Would you like to visit Japan at sakura time? Why / Why not?"
      ],
      "phrases": [
        "You should come in spring / summer / autumn / winter.",
        "It's beautiful / lovely / very cold at this time.",
        "You can go running / swim in the lake / eat in restaurants.",
        "It's usually hot in the daytime / at night.",
        "You should also bring some sunglasses / warm clothes.",
        "You shouldn't come in … — there are too many tourists.",
        "Come and visit us! / It depends."
      ]
    }
  }
  ,
  {
    "level": "A2",
    "lesson": "5A",
    "title": "A2 · 5A Then and now",
    "rules": [
      {
        "title": "Past simple: правильні дієслова",
        "text": "Додаємо **-ed** або **-d**: work → worked, change → changed. Форма однакова для всіх осіб.",
        "examples": [
          "*She **worked** hard all her life.*",
          "*The meeting **started** at ten o'clock.*",
          "*I **loved** living by the sea.*"
        ]
      },
      {
        "title": "Правопис -ed",
        "text": "На -e: **+d** (use → used). Приголосна-голосна-приголосна: **подвоюємо** (stop → stopped). Приголосна + y: **-ied** (study → studied). На -w, -x не подвоюємо (relax → relaxed). travel → **travelled**.",
        "examples": [
          "*plan → planned* · *try → tried* · *play → played*"
        ]
      },
      {
        "title": "Заперечення і питання — did",
        "text": "**didn't** + дієслово без -ed. **Did** + підмет + дієслово?",
        "examples": [
          "*He **didn't enjoy** that race.* ❌ *didn't enjoyed*",
          "***Did** he **enjoy** his day job?* — *Yes, he **did**. / No, he **didn't**.*",
          "*When **did** you last **watch** a horror film?*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Напиши past simple",
        "intro": "Наприклад: look → looked.",
        "items": [
          {
            "type": "gap",
            "q": "stop → ___",
            "hint": "1 слово",
            "answer": [
              "stopped"
            ],
            "explain": "**stopped**."
          },
          {
            "type": "gap",
            "q": "study → ___",
            "hint": "1 слово",
            "answer": [
              "studied"
            ],
            "explain": "**studied**."
          },
          {
            "type": "gap",
            "q": "arrive → ___",
            "hint": "1 слово",
            "answer": [
              "arrived"
            ],
            "explain": "**arrived**."
          },
          {
            "type": "gap",
            "q": "plan → ___",
            "hint": "1 слово",
            "answer": [
              "planned"
            ],
            "explain": "**planned**."
          },
          {
            "type": "gap",
            "q": "play → ___",
            "hint": "1 слово",
            "answer": [
              "played"
            ],
            "explain": "**played**."
          },
          {
            "type": "gap",
            "q": "relax → ___",
            "hint": "1 слово",
            "answer": [
              "relaxed"
            ],
            "explain": "**relaxed**."
          },
          {
            "type": "gap",
            "q": "travel → ___",
            "hint": "1 слово",
            "answer": [
              "travelled",
              "traveled"
            ],
            "explain": "**travelled**."
          },
          {
            "type": "gap",
            "q": "try → ___",
            "hint": "1 слово",
            "answer": [
              "tried"
            ],
            "explain": "**tried**."
          }
        ]
      },
      {
        "title": "Граматика: обери правильно",
        "intro": "Past simple.",
        "items": [
          {
            "type": "choice",
            "q": "He ___ that race.",
            "options": [
              "didn't enjoyed",
              "didn't enjoy",
              "not enjoyed"
            ],
            "answer": 1,
            "explain": "**didn't enjoy**."
          },
          {
            "type": "choice",
            "q": "___ he enjoy his day job?",
            "options": [
              "Does",
              "Did",
              "Was"
            ],
            "answer": 1,
            "explain": "**Did he enjoy …?**"
          },
          {
            "type": "choice",
            "q": "Did you watch TV last night? — Yes, I ___.",
            "options": [
              "watched",
              "did",
              "was"
            ],
            "answer": 1,
            "explain": "**Yes, I did.**"
          },
          {
            "type": "choice",
            "q": "Her father ___ want to send her to school.",
            "options": [
              "didn't",
              "doesn't",
              "wasn't"
            ],
            "answer": 0,
            "explain": "**didn't want**."
          },
          {
            "type": "choice",
            "q": "When ___ you last listen to the news on the radio?",
            "options": [
              "do",
              "did",
              "were"
            ],
            "answer": 1,
            "explain": "**When did you last …?**"
          },
          {
            "type": "choice",
            "q": "Yura ___ her grandmother's video on YouTube.",
            "options": [
              "post",
              "posted",
              "posts"
            ],
            "answer": 1,
            "explain": "**posted**."
          }
        ]
      },
      {
        "title": "Лексика: часові вирази",
        "intro": "Обери слово.",
        "items": [
          {
            "type": "choice",
            "q": "She worked hard ___ her life.",
            "options": [
              "all",
              "for"
            ],
            "answer": 0,
            "explain": "**all her life**."
          },
          {
            "type": "choice",
            "q": "She worked ___ 4 a.m. to 10 p.m.",
            "options": [
              "in",
              "from"
            ],
            "answer": 1,
            "explain": "**from … to …**"
          },
          {
            "type": "choice",
            "q": "___ he was twenty, he played a lot of football.",
            "options": [
              "Before",
              "Before that"
            ],
            "answer": 0,
            "explain": "**Before he was twenty**."
          },
          {
            "type": "choice",
            "q": "About two years ___ he started running.",
            "options": [
              "later",
              "then"
            ],
            "answer": 0,
            "explain": "**two years later**."
          },
          {
            "type": "choice",
            "q": "His work helped him ___ many years.",
            "options": [
              "for",
              "from"
            ],
            "answer": 0,
            "explain": "**for many years**."
          },
          {
            "type": "choice",
            "q": "___ I was nineteen, I lived in Spain.",
            "options": [
              "When",
              "For"
            ],
            "answer": 0,
            "explain": "**When I was nineteen**."
          }
        ]
      },
      {
        "title": "Читання: Park Mak-rye і Solonei Rocha da Silva",
        "intro": "Пак Макрє все життя важко працювала; у 70 років онука виклала її відео на YouTube — тепер у неї понад мільйон підписників. Да Сілва в юності грав у футбол, працював сміттярем (бігав до 15 км на день), а згодом став чемпіоном марафону.",
        "items": [
          {
            "type": "choice",
            "q": "When Park Mak-rye was a teenager her life was ___.",
            "options": [
              "easy",
              "hard"
            ],
            "answer": 1,
            "explain": "**Her life was hard.**"
          },
          {
            "type": "choice",
            "q": "Yura's first post of her grandmother was ___.",
            "options": [
              "a cooking recipe",
              "a holiday video"
            ],
            "answer": 1,
            "explain": "**her grandmother's holiday video**."
          },
          {
            "type": "choice",
            "q": "As a teenager, Da Silva's favourite sport was ___.",
            "options": [
              "running",
              "football"
            ],
            "answer": 1,
            "explain": "**he played a lot of football**."
          },
          {
            "type": "choice",
            "q": "Was his job as a refuse collector useful for his running?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 0,
            "explain": "**it helped him to be a great runner**."
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Відповідай уголос: тоді і зараз. Використовуй past simple та часові вирази.",
      "questions": [
        "Who were your favourite stars when you were a child?",
        "How is your life different now from in the past?",
        "Did you have a mobile when you were eight years old?",
        "What school did you go to from five to twelve years old?",
        "When did you last post a photo on social media? Do you often do it now?",
        "When did you last cook for other people / play a board game / relax on a beach?"
      ],
      "phrases": [
        "When I was a child, I …",
        "I lived in … from 2015 to 2020.",
        "Before I was twenty, I …",
        "Two years later, I started …",
        "When did you last …? — About a month ago.",
        "I can't remember. / I didn't …",
        "Now I usually … , but then I …"
      ]
    }
  }
  ,
  {
    "level": "A2",
    "lesson": "5B",
    "title": "A2 · 5B What went wrong?",
    "rules": [
      {
        "title": "Неправильні дієслова",
        "text": "Багато поширених дієслів мають особливу форму минулого часу — її треба вивчити.",
        "examples": [
          "*go → **went** · get → **got** · have → **had** · take → **took***",
          "*meet → **met** · give → **gave** · say → **said** · leave → **left***",
          "*Her husband **went** to the supermarket.*"
        ]
      },
      {
        "title": "Заперечення і питання",
        "text": "Так само, як з правильними: **didn't** / **Did** + дієслово в початковій формі.",
        "examples": [
          "*They **didn't have** a party.* ❌ *didn't had*",
          "***Did** you **go** to Italy?*",
          "*I **didn't have** breakfast.* ❌ *I hadn't breakfast*"
        ]
      },
      {
        "title": "Wh-питання",
        "text": "Питальне слово + **did** + підмет + дієслово.",
        "examples": [
          "*Why **did** the chef **phone**?*",
          "*What **did** she **do** after college?*",
          "*Але з be: *Where **was** he last month?**"
        ]
      }
    ],
    "sections": [
      {
        "title": "Напиши past simple",
        "intro": "Неправильні дієслова.",
        "items": [
          {
            "type": "gap",
            "q": "go → ___",
            "hint": "1 слово",
            "answer": [
              "went"
            ],
            "explain": "**went**."
          },
          {
            "type": "gap",
            "q": "take → ___",
            "hint": "1 слово",
            "answer": [
              "took"
            ],
            "explain": "**took**."
          },
          {
            "type": "gap",
            "q": "meet → ___",
            "hint": "1 слово",
            "answer": [
              "met"
            ],
            "explain": "**met**."
          },
          {
            "type": "gap",
            "q": "become → ___",
            "hint": "1 слово",
            "answer": [
              "became"
            ],
            "explain": "**became**."
          },
          {
            "type": "gap",
            "q": "give → ___",
            "hint": "1 слово",
            "answer": [
              "gave"
            ],
            "explain": "**gave**."
          },
          {
            "type": "gap",
            "q": "know → ___",
            "hint": "1 слово",
            "answer": [
              "knew"
            ],
            "explain": "**knew**."
          },
          {
            "type": "gap",
            "q": "write → ___",
            "hint": "1 слово",
            "answer": [
              "wrote"
            ],
            "explain": "**wrote**."
          },
          {
            "type": "gap",
            "q": "win → ___",
            "hint": "1 слово",
            "answer": [
              "won"
            ],
            "explain": "**won**."
          }
        ]
      },
      {
        "title": "Історія про Хунга",
        "intro": "Напиши дієслово в past simple.",
        "items": [
          {
            "type": "gap",
            "q": "We ___ in an online game about three years ago. (meet)",
            "hint": "meet",
            "answer": [
              "met"
            ],
            "explain": "**met**."
          },
          {
            "type": "gap",
            "q": "We often played together and we ___ friends. (become)",
            "hint": "become",
            "answer": [
              "became"
            ],
            "explain": "**became**."
          },
          {
            "type": "gap",
            "q": "We ___ a lot in common. (have)",
            "hint": "have",
            "answer": [
              "had"
            ],
            "explain": "**had**."
          },
          {
            "type": "gap",
            "q": "After about a year he ___ over here to the USA. (come)",
            "hint": "come",
            "answer": [
              "came"
            ],
            "explain": "**came**."
          },
          {
            "type": "gap",
            "q": "He ___ me a present, his favourite comic book. (give)",
            "hint": "give",
            "answer": [
              "gave"
            ],
            "explain": "**gave**."
          },
          {
            "type": "gap",
            "q": "I ___ him to my favourite restaurant for dinner. (take)",
            "hint": "take",
            "answer": [
              "took"
            ],
            "explain": "**took**."
          }
        ]
      },
      {
        "title": "Wh-питання",
        "intro": "Обери правильне питання.",
        "items": [
          {
            "type": "choice",
            "q": "Paola became a doctor three years ago.",
            "options": [
              "When did Paola become a doctor?",
              "When Paola became a doctor?"
            ],
            "answer": 0,
            "explain": "**When did Paola become …?**"
          },
          {
            "type": "choice",
            "q": "I met Jim at a dance.",
            "options": [
              "Where did you meet Jim?",
              "Where you met Jim?"
            ],
            "answer": 0,
            "explain": "**Where did you meet …?**"
          },
          {
            "type": "choice",
            "q": "William had toast for breakfast.",
            "options": [
              "What had William for breakfast?",
              "What did William have for breakfast?"
            ],
            "answer": 1,
            "explain": "**What did William have …?**"
          },
          {
            "type": "choice",
            "q": "I gave it to my sister because it was too small.",
            "options": [
              "Why did you give it to your sister?",
              "Why you gave it to your sister?"
            ],
            "answer": 0,
            "explain": "**Why did you give …?**"
          },
          {
            "type": "choice",
            "q": "She ___ at work yesterday.",
            "options": [
              "didn't be",
              "wasn't"
            ],
            "answer": 1,
            "explain": "be → **wasn't**."
          }
        ]
      },
      {
        "title": "Лексика: події життя",
        "intro": "Яке дієслово?",
        "items": [
          {
            "type": "choice",
            "q": "___ married / a job",
            "options": [
              "get",
              "pass",
              "learn"
            ],
            "answer": 0,
            "explain": "**get married / get a job**."
          },
          {
            "type": "choice",
            "q": "___ school / a job",
            "options": [
              "leave",
              "meet",
              "become"
            ],
            "answer": 0,
            "explain": "**leave school**."
          },
          {
            "type": "choice",
            "q": "___ your exams / your driving test",
            "options": [
              "pass",
              "get",
              "learn"
            ],
            "answer": 0,
            "explain": "**pass your exams**."
          },
          {
            "type": "choice",
            "q": "___ to swim / to drive",
            "options": [
              "learn",
              "pass",
              "meet"
            ],
            "answer": 0,
            "explain": "**learn to swim**."
          },
          {
            "type": "choice",
            "q": "___ a doctor / a teacher",
            "options": [
              "become",
              "leave",
              "pass"
            ],
            "answer": 0,
            "explain": "**become a doctor**."
          },
          {
            "type": "choice",
            "q": "___ your best friend / your future wife",
            "options": [
              "meet",
              "get",
              "learn"
            ],
            "answer": 0,
            "explain": "**meet**."
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Розкажи вголос про важливу подію свого життя (вечірка, весілля, випускний, іспит з водіння).",
      "questions": [
        "Do you enjoy parties? Why / Why not?",
        "When did you learn to drive / swim?",
        "Where did you meet your best friend?",
        "Choose an event in your life. What did you do? Who was there?",
        "How did you feel? Did anything funny or interesting happen?",
        "Write a short mini-bio about yourself with after that, then, next."
      ],
      "phrases": [
        "I was born in … in …",
        "I spent my childhood in …",
        "I left school / passed my exams when I was …",
        "Then I got a job as …",
        "After that I met … / We got married in …",
        "Really? When did you …?",
        "It was a surprise! / Something went wrong …"
      ]
    }
  }
  ,
  {
    "level": "A2",
    "lesson": "5C",
    "title": "A2 · 5C Sorry I'm late",
    "rules": [
      {
        "title": "Вибачаємося",
        "text": "**I'm sorry / I'm very sorry / I'm so sorry / I'm really sorry (I'm late).** У розмовній мові можна без I'm.",
        "examples": [
          "*Sorry I'm late.* · *So sorry I'm late.*",
          "❌ *Sorry for the late* → ✅ *Sorry I'm late*",
          "❌ *I so sorry* → ✅ *I'm so sorry*"
        ]
      },
      {
        "title": "Пояснюємо причину (excuses)",
        "text": "Past simple: **The bus was late. I missed the train. I had the wrong time. I left my bag at home.**",
        "examples": [
          "*There was a problem with my computer / wifi / car.*",
          "❌ *I lost the bus* → ✅ *I **missed** the bus*",
          "❌ *I forgot my phone in a taxi* → ✅ *I **left** my phone in a taxi*"
        ]
      },
      {
        "title": "Відповідаємо на вибачення",
        "text": "**That's all right. / It's OK. / No problem.**",
        "examples": [
          "*I'm really sorry. — That's all right.*",
          "❌ *That's a right* → ✅ *That's all right*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Склади виправдання",
        "intro": "Обери кінцівку.",
        "items": [
          {
            "type": "choice",
            "q": "I left ___",
            "options": [
              "my bag in a taxi.",
              "was late.",
              "my alarm."
            ],
            "answer": 0,
            "explain": "**I left my bag in a taxi.**"
          },
          {
            "type": "choice",
            "q": "I missed ___",
            "options": [
              "my train.",
              "was down.",
              "all my work."
            ],
            "answer": 0,
            "explain": "**I missed my train.**"
          },
          {
            "type": "choice",
            "q": "My wifi ___",
            "options": [
              "was down.",
              "my train.",
              "time."
            ],
            "answer": 0,
            "explain": "**My wifi was down.**"
          },
          {
            "type": "choice",
            "q": "I didn't hear ___",
            "options": [
              "my alarm.",
              "was ill.",
              "time."
            ],
            "answer": 0,
            "explain": "**I didn't hear my alarm.**"
          },
          {
            "type": "choice",
            "q": "I lost ___",
            "options": [
              "all my work.",
              "was late.",
              "my alarm."
            ],
            "answer": 0,
            "explain": "**I lost all my work.**"
          },
          {
            "type": "choice",
            "q": "I had the wrong ___",
            "options": [
              "time.",
              "train.",
              "alarm."
            ],
            "answer": 0,
            "explain": "**I had the wrong time.**"
          }
        ]
      },
      {
        "title": "Виправ помилку",
        "intro": "Обери правильний варіант.",
        "items": [
          {
            "type": "choice",
            "q": "",
            "options": [
              "Sorry for the late.",
              "Sorry I'm late."
            ],
            "answer": 1,
            "explain": "**Sorry I'm late.**"
          },
          {
            "type": "choice",
            "q": "",
            "options": [
              "Then I lost the bus.",
              "Then I missed the bus."
            ],
            "answer": 1,
            "explain": "**missed the bus**."
          },
          {
            "type": "choice",
            "q": "",
            "options": [
              "I forgot my phone in a taxi.",
              "I left my phone in a taxi."
            ],
            "answer": 1,
            "explain": "**left … in a taxi**."
          },
          {
            "type": "choice",
            "q": "",
            "options": [
              "Oh, I so sorry.",
              "Oh, I'm so sorry."
            ],
            "answer": 1,
            "explain": "**I'm so sorry.**"
          },
          {
            "type": "choice",
            "q": "",
            "options": [
              "I had the bad time!",
              "I had the wrong time!"
            ],
            "answer": 1,
            "explain": "**the wrong time**."
          },
          {
            "type": "choice",
            "q": "",
            "options": [
              "That's a right.",
              "That's all right."
            ],
            "answer": 1,
            "explain": "**That's all right.**"
          }
        ]
      },
      {
        "title": "Вибачення чи відповідь?",
        "intro": "Хто це каже?",
        "items": [
          {
            "type": "choice",
            "q": "I'm really sorry.",
            "options": [
              "apologising",
              "accepting an apology"
            ],
            "answer": 0,
            "explain": "Вибачення."
          },
          {
            "type": "choice",
            "q": "That's all right.",
            "options": [
              "apologising",
              "accepting an apology"
            ],
            "answer": 1,
            "explain": "Прийняти вибачення."
          },
          {
            "type": "choice",
            "q": "It's OK.",
            "options": [
              "apologising",
              "accepting an apology"
            ],
            "answer": 1,
            "explain": "Прийняти вибачення."
          },
          {
            "type": "choice",
            "q": "I'm so sorry I'm late.",
            "options": [
              "apologising",
              "accepting an apology"
            ],
            "answer": 0,
            "explain": "Вибачення."
          }
        ]
      },
      {
        "title": "Котра година?",
        "intro": "Обери правильно.",
        "items": [
          {
            "type": "choice",
            "q": "3:15",
            "options": [
              "quarter past three",
              "quarter to three"
            ],
            "answer": 0,
            "explain": "**quarter past three**."
          },
          {
            "type": "choice",
            "q": "4:30",
            "options": [
              "half past four",
              "half to five"
            ],
            "answer": 0,
            "explain": "**half past four**."
          },
          {
            "type": "choice",
            "q": "7:45",
            "options": [
              "quarter past eight",
              "quarter to eight"
            ],
            "answer": 1,
            "explain": "**quarter to eight**."
          },
          {
            "type": "choice",
            "q": "10:50",
            "options": [
              "ten to eleven",
              "ten past eleven"
            ],
            "answer": 0,
            "explain": "**ten to eleven**."
          },
          {
            "type": "choice",
            "q": "7:00",
            "options": [
              "seven o'clock",
              "seven hours"
            ],
            "answer": 0,
            "explain": "**seven o'clock**."
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Розіграй ситуацію вголос: ти запізнився на зустріч із керівником чи викладачем. Вибачся й поясни причину.",
      "questions": [
        "Are you often late? Why / Why not?",
        "Have you got a friend who is often late? How do you feel about that?",
        "You are late for a meeting. Apologise and make an excuse.",
        "You don't have your report. Apologise and make another excuse.",
        "In your country, is it very bad to be late for a business meeting?",
        "Think of a real situation when you made an excuse. What happened?"
      ],
      "phrases": [
        "I'm so sorry I'm late.",
        "The bus was late. / I missed the train.",
        "I had the wrong time / room.",
        "There was a problem with my computer.",
        "I left my laptop at home.",
        "That's all right. / It's OK. / No problem.",
        "Can you send it to me by five o'clock?"
      ]
    }
  }
  ,
  {
    "level": "A2",
    "lesson": "6A",
    "title": "A2 · 6A Meet me in town",
    "rules": [
      {
        "title": "Present continuous",
        "text": "Те, що відбувається **зараз**: **am / is / are + дієслово-ing**.",
        "examples": [
          "*I**'m using** Becky's phone.*",
          "*Her phone **isn't working**.*",
          "***Are** you **driving**?* · *What**'s** she **wearing**?*"
        ]
      },
      {
        "title": "Правопис -ing",
        "text": "Зазвичай **+ing** (wear → wearing). На -e: **come → coming**. Приголосна-голосна-приголосна: **run → running**. На -y, -w, -x: без подвоєння (relax → relaxing).",
        "examples": [
          "*sit → sitting* · *get → getting* · *write → writing*"
        ]
      },
      {
        "title": "Не вживаємо з дієсловами стану",
        "text": "**know, like, love, want, understand** — зазвичай без -ing.",
        "examples": [
          "*I **know** him.* ❌ *I'm knowing him*",
          "*I **like** music.* ❌ *I'm liking music*",
          "*Is she driving? — Yes, she **is**. / No, she **isn't**.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: обери правильно",
        "intro": "Present continuous.",
        "items": [
          {
            "type": "choice",
            "q": "I ___ Becky's phone.",
            "options": [
              "'m using",
              "use",
              "using"
            ],
            "answer": 0,
            "explain": "Зараз → **'m using**."
          },
          {
            "type": "choice",
            "q": "Her phone ___ working.",
            "options": [
              "isn't",
              "doesn't",
              "aren't"
            ],
            "answer": 0,
            "explain": "**isn't working**."
          },
          {
            "type": "choice",
            "q": "___ you driving?",
            "options": [
              "Do",
              "Are",
              "Is"
            ],
            "answer": 1,
            "explain": "**Are you driving?**"
          },
          {
            "type": "choice",
            "q": "What ___ she wearing?",
            "options": [
              "is",
              "does",
              "are"
            ],
            "answer": 0,
            "explain": "**What's she wearing?**"
          },
          {
            "type": "choice",
            "q": "I ___ him. He's my neighbour.",
            "options": [
              "'m knowing",
              "know"
            ],
            "answer": 1,
            "explain": "Дієслово стану → **know**."
          },
          {
            "type": "choice",
            "q": "Is it raining? — Yes, it ___.",
            "options": [
              "is",
              "does",
              "rains"
            ],
            "answer": 0,
            "explain": "**Yes, it is.**"
          }
        ]
      },
      {
        "title": "Вона зараз зайнята",
        "intro": "Напиши дієслово в present continuous.",
        "items": [
          {
            "type": "gap",
            "q": "I'm afraid she's not available. She ___ to the manager. (talk)",
            "hint": "talk",
            "answer": [
              "'s talking",
              "’s talking",
              "is talking"
            ],
            "explain": "**'s talking**."
          },
          {
            "type": "gap",
            "q": "She ___ a client. (meet)",
            "hint": "meet",
            "answer": [
              "'s meeting",
              "’s meeting",
              "is meeting"
            ],
            "explain": "**'s meeting**."
          },
          {
            "type": "gap",
            "q": "She ___ from home today. (work)",
            "hint": "work",
            "answer": [
              "'s working",
              "’s working",
              "is working"
            ],
            "explain": "**'s working**."
          },
          {
            "type": "gap",
            "q": "They aren't here. They ___ football. (play)",
            "hint": "play",
            "answer": [
              "'re playing",
              "’re playing",
              "are playing"
            ],
            "explain": "**'re playing**."
          },
          {
            "type": "gap",
            "q": "They ___ in the park. (run)",
            "hint": "run",
            "answer": [
              "'re running",
              "’re running",
              "are running"
            ],
            "explain": "**'re running**."
          },
          {
            "type": "gap",
            "q": "I ___ at a table outside the café. (sit)",
            "hint": "sit",
            "answer": [
              "'m sitting",
              "’m sitting",
              "am sitting"
            ],
            "explain": "**'m sitting**."
          }
        ]
      },
      {
        "title": "Лексика: одяг",
        "intro": "Обери слово.",
        "items": [
          {
            "type": "choice",
            "q": "You wear it on your feet, under your shoes.",
            "options": [
              "socks",
              "tie",
              "top"
            ],
            "answer": 0,
            "explain": "**socks**."
          },
          {
            "type": "choice",
            "q": "Short trousers for summer.",
            "options": [
              "shorts",
              "jeans",
              "suit"
            ],
            "answer": 0,
            "explain": "**shorts**."
          },
          {
            "type": "choice",
            "q": "A man often wears it with a suit.",
            "options": [
              "tie",
              "skirt",
              "dress"
            ],
            "answer": 0,
            "explain": "**tie**."
          },
          {
            "type": "choice",
            "q": "A warm thing you wear over your shirt.",
            "options": [
              "jumper",
              "socks",
              "shorts"
            ],
            "answer": 0,
            "explain": "**jumper**."
          },
          {
            "type": "choice",
            "q": "You wear it outside when it's very cold.",
            "options": [
              "coat",
              "T-shirt",
              "top"
            ],
            "answer": 0,
            "explain": "**coat**."
          }
        ]
      },
      {
        "title": "Лексика: зовнішність",
        "intro": "He's / She's чи He's got / She's got?",
        "items": [
          {
            "type": "choice",
            "q": "He ___ a beard and a moustache.",
            "options": [
              "'s",
              "'s got"
            ],
            "answer": 1,
            "explain": "**He's got a beard.**"
          },
          {
            "type": "choice",
            "q": "She ___ tall.",
            "options": [
              "'s",
              "'s got"
            ],
            "answer": 0,
            "explain": "**She's tall.**"
          },
          {
            "type": "choice",
            "q": "She ___ long blonde hair.",
            "options": [
              "'s",
              "'s got"
            ],
            "answer": 1,
            "explain": "**She's got long hair.**"
          },
          {
            "type": "choice",
            "q": "My grandad ___ bald.",
            "options": [
              "is",
              "has got"
            ],
            "answer": 0,
            "explain": "**He's bald.**"
          },
          {
            "type": "choice",
            "q": "Hair that isn't straight is ___.",
            "options": [
              "curly",
              "bald",
              "dark"
            ],
            "answer": 0,
            "explain": "**curly**."
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Опиши людей на фото (або людей навколо тебе) уголос: що вони зараз роблять і що на них одягнено.",
      "questions": [
        "What are you wearing today?",
        "What clothes do you wear at work or in class? And at home?",
        "What do you wear to a wedding or a formal dinner?",
        "Describe someone in your family: hair, height, clothes.",
        "Look out of the window. What are people doing right now?",
        "Describe a group photo of your family or friends."
      ],
      "phrases": [
        "This person is a woman. She's tall and she's wearing …",
        "He's got short dark hair and a beard.",
        "She's smiling at the photographer.",
        "He's making a joke.",
        "She's standing behind my dad.",
        "I'm wearing … today.",
        "What are you doing? — I'm waiting for a bus."
      ]
    }
  }
  ,
  {
    "level": "A2",
    "lesson": "6C",
    "title": "A2 · 6C Getting around",
    "rules": [
      {
        "title": "Як запитати дорогу",
        "text": "**How do I get to …? / Can (Could) you tell me the way to …? / What's the best way to …? / How far is it?**",
        "examples": [
          "*Excuse me. How do I get to the station?*",
          "*Could you tell me the way to the museum?*"
        ]
      },
      {
        "title": "Як пояснити дорогу",
        "text": "Наказовий спосіб: **Turn left / right. Go / Walk / Continue straight on. Cross the road. Go past the statue.**",
        "examples": [
          "*Turn right **at** the crossroads / **at the end of** the road.*",
          "*Turn left **onto** College Street.*",
          "*Walk **along** the road / **up** the hill.*"
        ]
      },
      {
        "title": "Де це?",
        "text": "**on the right / on your left · on the corner of X and Y · in front of you · just before / just after …**",
        "examples": [
          "*The museum is **on the corner of** X and Y.*",
          "*The station is **in front of** you.* ❌ *in front to you*",
          "*Turn left just **after** the bridge.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Обери прийменник",
        "intro": "Directions.",
        "items": [
          {
            "type": "choice",
            "q": "Go straight ___.",
            "options": [
              "on",
              "onto"
            ],
            "answer": 0,
            "explain": "**straight on**."
          },
          {
            "type": "choice",
            "q": "Turn right just ___ the station.",
            "options": [
              "before",
              "in front"
            ],
            "answer": 0,
            "explain": "**just before**."
          },
          {
            "type": "choice",
            "q": "Turn left just ___ the bridge.",
            "options": [
              "along",
              "after"
            ],
            "answer": 1,
            "explain": "**just after**."
          },
          {
            "type": "choice",
            "q": "Walk to the end ___ the road.",
            "options": [
              "after",
              "of"
            ],
            "answer": 1,
            "explain": "**the end of the road**."
          },
          {
            "type": "choice",
            "q": "Turn left ___ North Road.",
            "options": [
              "onto",
              "on"
            ],
            "answer": 0,
            "explain": "**onto North Road**."
          },
          {
            "type": "choice",
            "q": "Continue straight on ___ the traffic lights.",
            "options": [
              "in",
              "at"
            ],
            "answer": 1,
            "explain": "**at the traffic lights**."
          },
          {
            "type": "choice",
            "q": "The swimming pool is in front ___ you.",
            "options": [
              "to",
              "of"
            ],
            "answer": 1,
            "explain": "**in front of**."
          },
          {
            "type": "choice",
            "q": "The statue is ___ the corner of First and Second Street.",
            "options": [
              "in",
              "on"
            ],
            "answer": 1,
            "explain": "**on the corner of**."
          }
        ]
      },
      {
        "title": "Склади речення",
        "intro": "Напиши речення з цих слів.",
        "items": [
          {
            "type": "gap",
            "q": "I / do / to / How / park / get / the?",
            "hint": "питання",
            "answer": [
              "How do I get to the park"
            ],
            "explain": "**How do I get to the park?**"
          },
          {
            "type": "gap",
            "q": "right / the / at / Turn / road. / end / of / the",
            "hint": "речення",
            "answer": [
              "Turn right at the end of the road"
            ],
            "explain": "**Turn right at the end of the road.**"
          },
          {
            "type": "gap",
            "q": "straight / the / on / up / hill. / Walk",
            "hint": "речення",
            "answer": [
              "Walk straight on up the hill"
            ],
            "explain": "**Walk straight on up the hill.**"
          },
          {
            "type": "gap",
            "q": "the / past / go / You / statue.",
            "hint": "речення",
            "answer": [
              "You go past the statue"
            ],
            "explain": "**You go past the statue.**"
          },
          {
            "type": "gap",
            "q": "in / is / you. / of / The / building / front",
            "hint": "речення",
            "answer": [
              "The building is in front of you"
            ],
            "explain": "**The building is in front of you.**"
          }
        ]
      },
      {
        "title": "Дорога до вокзалу",
        "intro": "Одне слово в кожен пропуск.",
        "items": [
          {
            "type": "gap",
            "q": "Let me think. You ___ straight on here.",
            "hint": "1 слово",
            "answer": [
              "go"
            ],
            "explain": "**You go straight on.**"
          },
          {
            "type": "gap",
            "q": "And walk ___ this road for about five minutes.",
            "hint": "1 слово",
            "answer": [
              "along"
            ],
            "explain": "**walk along**."
          },
          {
            "type": "gap",
            "q": "Then ___ the big crossroads, turn right.",
            "hint": "1 слово",
            "answer": [
              "at"
            ],
            "explain": "**at the crossroads**."
          },
          {
            "type": "gap",
            "q": "Then turn left at the end ___ the road.",
            "hint": "1 слово",
            "answer": [
              "of"
            ],
            "explain": "**the end of the road**."
          },
          {
            "type": "gap",
            "q": "Then you walk ___ the supermarket.",
            "hint": "1 слово",
            "answer": [
              "past"
            ],
            "explain": "**walk past**."
          },
          {
            "type": "gap",
            "q": "Then the station is ___ front of you. You can't miss it.",
            "hint": "1 слово",
            "answer": [
              "in"
            ],
            "explain": "**in front of you**."
          }
        ]
      },
      {
        "title": "Читання: Travelling around Dublin",
        "intro": "Від Millennium Bridge до статуї Моллі Мелоун пішки трохи швидше, ніж автобусом. До Дублінського замку автобус не швидший за прогулянку — обидва варіанти близько 10 хвилин, тож краще йти пішки.",
        "items": [
          {
            "type": "choice",
            "q": "From Millennium Bridge to the Molly Malone statue, walking is ___ the bus.",
            "options": [
              "a little faster than",
              "slower than"
            ],
            "answer": 0,
            "explain": "**a little faster on foot**."
          },
          {
            "type": "choice",
            "q": "How long is the journey to Dublin Castle?",
            "options": [
              "about 10 minutes",
              "about an hour"
            ],
            "answer": 0,
            "explain": "**both are about 10 minutes**."
          },
          {
            "type": "choice",
            "q": "Where should you stop and take selfies?",
            "options": [
              "on Ha'penny Bridge",
              "at the bus stop"
            ],
            "answer": 0,
            "explain": "**take selfies on Ha'penny Bridge**."
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Поясни дорогу вголос: від твого дому до автобусної зупинки або від школи/роботи до кафе.",
      "questions": [
        "In your town, is it better to walk, drive or take public transport? Why?",
        "Which places are there in your town: statues, a pedestrian bridge, a big square?",
        "Give directions from the bus stop to your home.",
        "Give directions from your home to your favourite café.",
        "A tourist asks you the way to the station. What do you say?",
        "Someone gives you the wrong street name. Correct them politely."
      ],
      "phrases": [
        "Excuse me. How do I get to …?",
        "Go straight on / Turn left at the crossroads.",
        "Walk along the river for about five minutes.",
        "Go past the car park.",
        "It's on your right / on the corner of … and …",
        "It's in front of you. You can't miss it.",
        "Sorry, could you say that again? — Actually no, it's …"
      ]
    }
  }
  ,
  {
    "level": "A2",
    "lesson": "6D",
    "title": "A2 · 6D Cities: nature's new wild",
    "rules": [
      {
        "title": "Прийменники руху",
        "text": "**up / down · into / out of · onto / off · towards / away from · over / under · across · along · around · past · through**",
        "examples": [
          "*walk **up** the hill · go **down** the steps*",
          "*go **into** a house · walk **out of** the station*",
          "*walk **across** the square · go **along** the road · walk **past** a shop*"
        ]
      },
      {
        "title": "Транспорт",
        "text": "Машина й таксі: **get into / get out of**. Автобус, потяг, літак, велосипед: **get on / get off**.",
        "examples": [
          "*Quick, **get in**!* · *I **got into** the taxi.*",
          "***Get off** the bus at the next stop.*"
        ]
      },
      {
        "title": "Прийменник чи прислівник?",
        "text": "Прийменник — з іменником (*walk up the steps*). Прислівник — без нього (*Come back! Go away! Look up!*).",
        "examples": [
          "*She's waiting for him to come **back**.*",
          "*We drove **away**.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: обери правильно",
        "intro": "Прийменники руху.",
        "items": [
          {
            "type": "choice",
            "q": "I saw you earlier when you got ___ the taxi.",
            "options": [
              "out of",
              "off"
            ],
            "answer": 0,
            "explain": "Таксі → **out of**."
          },
          {
            "type": "choice",
            "q": "She walked ___ the square.",
            "options": [
              "over",
              "across"
            ],
            "answer": 1,
            "explain": "**across** the square."
          },
          {
            "type": "choice",
            "q": "If you walk ___ the hill, you can see the sea.",
            "options": [
              "into",
              "up"
            ],
            "answer": 1,
            "explain": "**up** the hill."
          },
          {
            "type": "choice",
            "q": "Get ___ the bus at the third stop.",
            "options": [
              "off",
              "out of"
            ],
            "answer": 0,
            "explain": "Автобус → **off**."
          },
          {
            "type": "choice",
            "q": "We are now flying ___ Baku.",
            "options": [
              "up",
              "over"
            ],
            "answer": 1,
            "explain": "**over**."
          },
          {
            "type": "choice",
            "q": "Go ___ this road for 500 metres.",
            "options": [
              "along",
              "away from"
            ],
            "answer": 0,
            "explain": "**along**."
          },
          {
            "type": "choice",
            "q": "The children play ___ the bridge.",
            "options": [
              "under",
              "off"
            ],
            "answer": 0,
            "explain": "**under**."
          },
          {
            "type": "choice",
            "q": "I can't get ___ there, there's not enough space.",
            "options": [
              "on",
              "through"
            ],
            "answer": 1,
            "explain": "**through**."
          }
        ]
      },
      {
        "title": "Lost in the city",
        "intro": "Обери слово для кожного пропуску.",
        "items": [
          {
            "type": "choice",
            "q": "I got ___ the train and walked out of the station.",
            "options": [
              "off",
              "out of",
              "into"
            ],
            "answer": 0,
            "explain": "**got off the train**."
          },
          {
            "type": "choice",
            "q": "I walked ___ a bridge and went past a big shop.",
            "options": [
              "under",
              "into",
              "off"
            ],
            "answer": 0,
            "explain": "**under a bridge**."
          },
          {
            "type": "choice",
            "q": "I went ___ to the bridge and phoned Jim.",
            "options": [
              "back",
              "away",
              "past"
            ],
            "answer": 0,
            "explain": "**went back**."
          },
          {
            "type": "choice",
            "q": "'Quick, get in!' he said. I got ___ the taxi.",
            "options": [
              "into",
              "on",
              "off"
            ],
            "answer": 0,
            "explain": "**into the taxi**."
          },
          {
            "type": "choice",
            "q": "…and we drove ___.",
            "options": [
              "away",
              "back",
              "past"
            ],
            "answer": 0,
            "explain": "**drove away**."
          }
        ]
      },
      {
        "title": "Що кажемо?",
        "intro": "Обери команду.",
        "items": [
          {
            "type": "choice",
            "q": "A dog runs away from you. You want it to return.",
            "options": [
              "Come back!",
              "Go away!",
              "Look up!"
            ],
            "answer": 0,
            "explain": "**Come back!**"
          },
          {
            "type": "choice",
            "q": "A big bird is in the sky above your friend.",
            "options": [
              "Get in.",
              "Look up!",
              "Get down!"
            ],
            "answer": 1,
            "explain": "**Look up!**"
          },
          {
            "type": "choice",
            "q": "Your child is standing on the table.",
            "options": [
              "Get down!",
              "Come back!",
              "Look around."
            ],
            "answer": 0,
            "explain": "**Get down!**"
          },
          {
            "type": "choice",
            "q": "A stranger is in your garden and you're angry.",
            "options": [
              "Go away!",
              "Come back!",
              "Get in."
            ],
            "answer": 0,
            "explain": "**Go away!**"
          }
        ]
      },
      {
        "title": "Читання: Cities — nature's new wild",
        "intro": "Міста ростуть, і тварини переселяються з природи до міст: там більше їжі й безпечніші місця для сімей. Африканські пінгвіни біля Кейптауна йдуть повз будинки; разом подорожувати безпечніше; вони обирають одного партнера на все життя.",
        "items": [
          {
            "type": "choice",
            "q": "Why are animals moving into cities?",
            "options": [
              "more food and safer places",
              "they like tourists"
            ],
            "answer": 0,
            "explain": "**more food and safer places for their families**."
          },
          {
            "type": "choice",
            "q": "Why do the penguins travel together?",
            "options": [
              "It's safer.",
              "It's faster."
            ],
            "answer": 0,
            "explain": "**it's safer to travel together**."
          },
          {
            "type": "choice",
            "q": "African penguins choose one partner ___.",
            "options": [
              "for a year",
              "for life"
            ],
            "answer": 1,
            "explain": "**for life**."
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Розкажи вголос історію про незвичну пригоду в місті (загубився, побачив дику тварину, сів не на той автобус).",
      "questions": [
        "Which wild animals do you find in your city?",
        "Can people and animals live together in cities? Which animals are OK in cities?",
        "Describe your way from home to work or school. Use at least four movement words.",
        "When did it happen? Where were you?",
        "What happened suddenly? How did you feel?",
        "How did the story end?"
      ],
      "phrases": [
        "This happened last year, early in the morning.",
        "I walked out of my building and along the road.",
        "I got off the bus and walked across the square.",
        "Suddenly, I saw …",
        "It walked towards me, then it ran away.",
        "I was very scared / surprised.",
        "Then it turned the corner and was gone. It was just like in a film!"
      ]
    }
  }
  ,
  {
    "level": "A2",
    "lesson": "7A",
    "title": "A2 · 7A Odd jobs",
    "rules": [
      {
        "title": "a / an",
        "text": "Перед професією, перед однинною злічуваною (= один), з прикметником + однина.",
        "examples": [
          "*Tim is **a** toy breaker.* · *She's **an** art student.*",
          "*I work in **a** shop.* · *It's **a** good job.*",
          "*I had **a** meeting at nine.*"
        ]
      },
      {
        "title": "the",
        "text": "Коли вже згадували, або зрозуміло, про що мова; у сталих фразах.",
        "examples": [
          "*I saw a woman with a child. **The** child was about five.*",
          "*Can I speak to **the** manager?* · *Please close **the** door.*",
          "*in **the** morning · at **the** weekend · in **the** city centre · on **the** internet*"
        ]
      },
      {
        "title": "Без артикля (zero article)",
        "text": "Множина та U про щось загалом; сталі фрази.",
        "examples": [
          "***Apples** are good for you.* · *I love **rice**.*",
          "*go to **work / school / bed** · at **home** · by **car** · on **foot***",
          "*have **breakfast / lunch** · on **TV** · at **night***"
        ]
      }
    ],
    "sections": [
      {
        "title": "a, an, the чи без артикля?",
        "intro": "Обери правильно (— = без артикля).",
        "items": [
          {
            "type": "choice",
            "q": "Tim is ___ toy breaker.",
            "options": [
              "a",
              "the",
              "—"
            ],
            "answer": 0,
            "explain": "Професія → **a**."
          },
          {
            "type": "choice",
            "q": "I love ___ toys.",
            "options": [
              "a",
              "the",
              "—"
            ],
            "answer": 2,
            "explain": "Загалом, множина → без артикля."
          },
          {
            "type": "choice",
            "q": "I write a blog for a hotel company and ___ company wants customers to know…",
            "options": [
              "a",
              "the",
              "—"
            ],
            "answer": 1,
            "explain": "Вже згадали → **the**."
          },
          {
            "type": "choice",
            "q": "Rita got to ___ work at eight.",
            "options": [
              "a",
              "the",
              "—"
            ],
            "answer": 2,
            "explain": "**get to work** — без артикля."
          },
          {
            "type": "choice",
            "q": "She's ___ pre-school teacher.",
            "options": [
              "a",
              "an",
              "the"
            ],
            "answer": 0,
            "explain": "**a** teacher."
          },
          {
            "type": "choice",
            "q": "She got home at about two in ___ afternoon.",
            "options": [
              "a",
              "the",
              "—"
            ],
            "answer": 1,
            "explain": "**in the afternoon**."
          },
          {
            "type": "choice",
            "q": "They went on ___ foot.",
            "options": [
              "a",
              "the",
              "—"
            ],
            "answer": 2,
            "explain": "**on foot**."
          },
          {
            "type": "choice",
            "q": "Where is ___ my phone?",
            "options": [
              "the",
              "—"
            ],
            "answer": 1,
            "explain": "З my — без the."
          }
        ]
      },
      {
        "title": "Лексика: вміння",
        "intro": "Обери дієслово.",
        "items": [
          {
            "type": "choice",
            "q": "She can ___ a lorry.",
            "options": [
              "drive",
              "ride",
              "make"
            ],
            "answer": 0,
            "explain": "**drive a lorry**."
          },
          {
            "type": "choice",
            "q": "She can ___ a computer.",
            "options": [
              "fix",
              "make",
              "draw"
            ],
            "answer": 0,
            "explain": "**fix a computer**."
          },
          {
            "type": "choice",
            "q": "He can ___ music.",
            "options": [
              "read",
              "type",
              "sell"
            ],
            "answer": 0,
            "explain": "**read music**."
          },
          {
            "type": "choice",
            "q": "She can ___ a report.",
            "options": [
              "write",
              "draw",
              "play"
            ],
            "answer": 0,
            "explain": "**write a report**."
          },
          {
            "type": "choice",
            "q": "He can ___ a plan.",
            "options": [
              "draw",
              "fix",
              "drive"
            ],
            "answer": 0,
            "explain": "**draw a plan**."
          },
          {
            "type": "choice",
            "q": "She can ___ a musical instrument.",
            "options": [
              "play",
              "make",
              "read"
            ],
            "answer": 0,
            "explain": "**play an instrument**."
          }
        ]
      },
      {
        "title": "Лексика: якості",
        "intro": "Доповни вираз.",
        "items": [
          {
            "type": "gap",
            "q": "be relaxed in ___ of people",
            "hint": "1 слово",
            "answer": [
              "front"
            ],
            "explain": "**in front of people**."
          },
          {
            "type": "gap",
            "q": "work well ___ people",
            "hint": "1 слово",
            "answer": [
              "with"
            ],
            "explain": "**work well with people**."
          },
          {
            "type": "gap",
            "q": "___ people's names",
            "hint": "запам'ятовувати",
            "answer": [
              "remember"
            ],
            "explain": "**remember people's names**."
          },
          {
            "type": "gap",
            "q": "work ___ hours",
            "hint": "довгі",
            "answer": [
              "long"
            ],
            "explain": "**work long hours**."
          },
          {
            "type": "gap",
            "q": "be good ___ animals / numbers / languages",
            "hint": "1 слово",
            "answer": [
              "with"
            ],
            "explain": "**good with**."
          },
          {
            "type": "gap",
            "q": "work ___ (e.g. in the city streets)",
            "hint": "на вулиці",
            "answer": [
              "outside"
            ],
            "explain": "**work outside**."
          }
        ]
      },
      {
        "title": "Читання: незвичні професії",
        "intro": "Стефано — професійний сплюх: тестує ліжка й пише звіти; іноді за ним усю ніч спостерігають науковці. Джулія — TV runner: робить каву, возить людей, друкує документи. Спочатку вона ненавиділа цю роботу, але тепер здебільшого любить.",
        "items": [
          {
            "type": "choice",
            "q": "What does Stefano do?",
            "options": [
              "He tests beds.",
              "He makes videos."
            ],
            "answer": 0,
            "explain": "**he tests beds and writes a report**."
          },
          {
            "type": "choice",
            "q": "Is his job always easy?",
            "options": [
              "Yes",
              "No"
            ],
            "answer": 1,
            "explain": "**The job isn't always easy.**"
          },
          {
            "type": "choice",
            "q": "At the beginning, Julia ___ her job.",
            "options": [
              "loved",
              "hated"
            ],
            "answer": 1,
            "explain": "**In the beginning, I hated this job.**"
          },
          {
            "type": "choice",
            "q": "A TV runner is like a waiter, a taxi driver and a ___ at the same time.",
            "options": [
              "secretary",
              "doctor"
            ],
            "answer": 0,
            "explain": "**and a secretary**."
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Проведи «співбесіду» вголос: обери професію і постав питання, щоб знайти правильну людину.",
      "questions": [
        "What job did you want to do when you were a child?",
        "Would you like to be a professional sleeper or a TV runner? Why / Why not?",
        "Are you good with people / animals / numbers / languages?",
        "Can you work long hours? Do you like working alone or with people?",
        "What can you do well? Can you type, drive, play an instrument?",
        "Choose a job (shop assistant, hotel manager, translator…). What skills do you need for it?"
      ],
      "phrases": [
        "Are you good with animals? — It depends. I'm good with cats.",
        "Can you type? — Yes, but not very well.",
        "Do you work well with people?",
        "Would you like to work outside?",
        "I'm a … / I work in a …",
        "You need to be relaxed in front of people.",
        "I think the best job for you is …"
      ]
    }
  }
  ,
  {
    "level": "A2",
    "lesson": "7B",
    "title": "A2 · 7B An extra day",
    "rules": [
      {
        "title": "Present simple",
        "text": "Звички, розклад, те, що правда завжди або довго; дієслова стану.",
        "examples": [
          "*He **works** from nine to five.*",
          "*I **speak** English.* · *We **love** Mexican food.*",
          "*What **do** you **do**?* = Ким ти працюєш?"
        ]
      },
      {
        "title": "Present continuous",
        "text": "Те, що відбувається **зараз** або в цей період.",
        "examples": [
          "*At the moment he**'s eating** his lunch.*",
          "*Today **I'm helping** Jim.*",
          "*What **are** you **doing**?* = Що ти зараз робиш?"
        ]
      },
      {
        "title": "Дієслова стану",
        "text": "**like, love, hate, want, know, understand, need** — зазвичай не вживаємо з -ing.",
        "examples": [
          "*I **like** swimming.* ❌ *I'm liking swimming*",
          "*She **wants** to talk to you.* ❌ *She's wanting*",
          "*I **know** the answer.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Simple чи continuous?",
        "intro": "Обери правильну форму.",
        "items": [
          {
            "type": "choice",
            "q": "I ___ for a bank.",
            "options": [
              "work",
              "'m working"
            ],
            "answer": 0,
            "explain": "Постійно → **work**."
          },
          {
            "type": "choice",
            "q": "Today I ___ Jim.",
            "options": [
              "help",
              "'m helping"
            ],
            "answer": 1,
            "explain": "Сьогодні → **'m helping**."
          },
          {
            "type": "choice",
            "q": "I can't speak at the moment. I ___ breakfast.",
            "options": [
              "have",
              "'m having"
            ],
            "answer": 1,
            "explain": "Зараз → **'m having**."
          },
          {
            "type": "choice",
            "q": "I usually ___ to work at 9.00.",
            "options": [
              "get",
              "'m getting"
            ],
            "answer": 0,
            "explain": "Звичка → **get**."
          },
          {
            "type": "choice",
            "q": "She ___ to talk to you about a job.",
            "options": [
              "wants",
              "'s wanting"
            ],
            "answer": 0,
            "explain": "Дієслово стану → **wants**."
          },
          {
            "type": "choice",
            "q": "The weather's bad. It ___ here.",
            "options": [
              "rains",
              "'s raining"
            ],
            "answer": 1,
            "explain": "Зараз → **'s raining**."
          },
          {
            "type": "choice",
            "q": "I never ___ golf in the rain!",
            "options": [
              "play",
              "'m playing"
            ],
            "answer": 0,
            "explain": "never → **play**."
          },
          {
            "type": "choice",
            "q": "What ___? — I'm a nurse.",
            "options": [
              "do you do",
              "are you doing"
            ],
            "answer": 0,
            "explain": "Про професію → **What do you do?**"
          }
        ]
      },
      {
        "title": "Напиши правильну форму",
        "intro": "Present simple або present continuous.",
        "items": [
          {
            "type": "gap",
            "q": "Look, there's Mr Jordan. Where ___? (he / go)",
            "hint": "3 слова",
            "answer": [
              "is he going"
            ],
            "explain": "**Where is he going?**"
          },
          {
            "type": "gap",
            "q": "Nothing special. I ___ emails. (check)",
            "hint": "зараз",
            "answer": [
              "'m checking",
              "’m checking",
              "am checking"
            ],
            "explain": "**I'm checking**."
          },
          {
            "type": "gap",
            "q": "We ___ a coffee break at 10.30 every day. (have)",
            "hint": "звичка",
            "answer": [
              "have"
            ],
            "explain": "**have**."
          },
          {
            "type": "gap",
            "q": "Sometimes I come here and I ___ at the weekend. (help)",
            "hint": "звичка",
            "answer": [
              "help"
            ],
            "explain": "**help**."
          }
        ]
      },
      {
        "title": "Фразові дієслова",
        "intro": "Доповни.",
        "items": [
          {
            "type": "choice",
            "q": "Today most of us are cleaning ___ the woods.",
            "options": [
              "up",
              "off",
              "after"
            ],
            "answer": 0,
            "explain": "**clean up**."
          },
          {
            "type": "choice",
            "q": "He's picking ___ rubbish.",
            "options": [
              "up",
              "after",
              "off"
            ],
            "answer": 0,
            "explain": "**pick up**."
          },
          {
            "type": "choice",
            "q": "But you didn't give ___ your job?",
            "options": [
              "up",
              "off",
              "after"
            ],
            "answer": 0,
            "explain": "**give up**."
          },
          {
            "type": "choice",
            "q": "The elephants come here and we look ___ them.",
            "options": [
              "up",
              "after",
              "off"
            ],
            "answer": 1,
            "explain": "**look after**."
          },
          {
            "type": "choice",
            "q": "He wants to look ___ information on the internet.",
            "options": [
              "up",
              "after",
              "off"
            ],
            "answer": 0,
            "explain": "**look up**."
          },
          {
            "type": "choice",
            "q": "Do you usually turn ___ your mobile in the evening?",
            "options": [
              "off",
              "after",
              "up"
            ],
            "answer": 0,
            "explain": "**turn off**."
          }
        ]
      },
      {
        "title": "Лексика: волонтерство",
        "intro": "Обери слово.",
        "items": [
          {
            "type": "choice",
            "q": "___ trees",
            "options": [
              "plant",
              "serve",
              "build"
            ],
            "answer": 0,
            "explain": "**plant trees**."
          },
          {
            "type": "choice",
            "q": "___ food to homeless people",
            "options": [
              "serve",
              "plant",
              "train"
            ],
            "answer": 0,
            "explain": "**serve food**."
          },
          {
            "type": "choice",
            "q": "___ a sports team",
            "options": [
              "train",
              "build",
              "serve"
            ],
            "answer": 0,
            "explain": "**train a team**."
          },
          {
            "type": "choice",
            "q": "___ homes",
            "options": [
              "build",
              "plant",
              "train"
            ],
            "answer": 0,
            "explain": "**build homes**."
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Уяви, що в тебе є додатковий вільний день щотижня. Розкажи вголос, що б ти робив.",
      "questions": [
        "How many days is a working or school week in your country? Should it be shorter?",
        "What would you like to do on an extra free day?",
        "Which volunteer job would you like to do: plant trees, teach a skill, look after animals? Why?",
        "Think of a person you know. What does he or she do? What is he or she doing now, do you think?",
        "Where do you look up new words in English?",
        "Do you ever look after someone's pet? Do you turn off your phone in the evening?"
      ],
      "phrases": [
        "I usually work / study from … to …",
        "On my extra day I'd like to …",
        "I'm good with children / at sports, so …",
        "This one is really important in my country.",
        "I think he's working / she's sitting at home now.",
        "What do you think? / What about you?"
      ]
    }
  }
  ,
  {
    "level": "A2",
    "lesson": "8A",
    "title": "A2 · 8A Trip advice",
    "rules": [
      {
        "title": "Найвищий ступінь: короткі прикметники",
        "text": "**the + прикметник + -est**. Порівнюємо три й більше речей.",
        "examples": [
          "*cheap → **the cheapest*** · *nice → **the nicest***",
          "*hot → **the hottest*** (подвоюємо) · *dry → **the driest*** (y → i)",
          "*The coldest month here is January.*"
        ]
      },
      {
        "title": "Довгі прикметники",
        "text": "**the most + прикметник**.",
        "examples": [
          "*beautiful → **the most beautiful***",
          "*expensive → **the most expensive***",
          "❌ *the beautifulest* · ❌ *the most cheapest*"
        ]
      },
      {
        "title": "Неправильні",
        "text": "**good → the best · bad → the worst · far → the furthest**.",
        "examples": [
          "*What's **the best** thing to do near Lisbon?*",
          "*It's **the worst** time to visit.*",
          "*Завжди з **the**: This is **the** most beautiful view in Barcelona.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: напиши найвищий ступінь",
        "intro": "Наприклад: cheap → the cheapest.",
        "items": [
          {
            "type": "gap",
            "q": "The train is ___ way to get to Sintra. (cheap)",
            "hint": "cheap",
            "answer": [
              "the cheapest"
            ],
            "explain": "**the cheapest**."
          },
          {
            "type": "gap",
            "q": "The Pena Palace is ___ place in Sintra. (beautiful)",
            "hint": "beautiful",
            "answer": [
              "the most beautiful"
            ],
            "explain": "**the most beautiful**."
          },
          {
            "type": "gap",
            "q": "What's ___ thing to do near Lisbon? (good)",
            "hint": "good",
            "answer": [
              "the best"
            ],
            "explain": "**the best**."
          },
          {
            "type": "gap",
            "q": "What is ___ river in the world? (long)",
            "hint": "long",
            "answer": [
              "the longest"
            ],
            "explain": "**the longest**."
          },
          {
            "type": "gap",
            "q": "What is ___ ocean in the world? (big)",
            "hint": "big",
            "answer": [
              "the biggest"
            ],
            "explain": "Подвоюємо: **the biggest**."
          },
          {
            "type": "gap",
            "q": "What is ___ airport in the world? (busy)",
            "hint": "busy",
            "answer": [
              "the busiest"
            ],
            "explain": "**the busiest**."
          },
          {
            "type": "gap",
            "q": "What is ___ animal in the world? (dangerous)",
            "hint": "dangerous",
            "answer": [
              "the most dangerous"
            ],
            "explain": "**the most dangerous**."
          },
          {
            "type": "gap",
            "q": "Which is ___ planet from the sun? (far)",
            "hint": "far",
            "answer": [
              "the furthest",
              "the farthest"
            ],
            "explain": "**the furthest**."
          }
        ]
      },
      {
        "title": "Знайди правильне речення",
        "intro": "Тільки одне правильне.",
        "items": [
          {
            "type": "choice",
            "q": "",
            "options": [
              "It's the most cheapest hotel.",
              "It's the cheapest hotel."
            ],
            "answer": 1,
            "explain": "**the cheapest**."
          },
          {
            "type": "choice",
            "q": "",
            "options": [
              "She's the best singer in the band.",
              "She's the goodest singer in the band."
            ],
            "answer": 0,
            "explain": "**the best**."
          },
          {
            "type": "choice",
            "q": "",
            "options": [
              "It's most expensive way.",
              "It's the most expensive way."
            ],
            "answer": 1,
            "explain": "Потрібне **the**."
          },
          {
            "type": "choice",
            "q": "",
            "options": [
              "It's the hotest day of the year.",
              "It's the hottest day of the year."
            ],
            "answer": 1,
            "explain": "**the hottest**."
          }
        ]
      },
      {
        "title": "Лексика: опис місць",
        "intro": "Обери слово.",
        "items": [
          {
            "type": "choice",
            "q": "Sintra sits in the middle of beautiful ___.",
            "options": [
              "hills",
              "oceans",
              "coasts"
            ],
            "answer": 0,
            "explain": "**hills**."
          },
          {
            "type": "choice",
            "q": "It's 21 km ___ of Lisbon.",
            "options": [
              "west",
              "nearby",
              "top"
            ],
            "answer": 0,
            "explain": "**west of**."
          },
          {
            "type": "choice",
            "q": "Lisbon is the ___ city of Portugal.",
            "options": [
              "capital",
              "old",
              "pretty"
            ],
            "answer": 0,
            "explain": "**capital city**."
          },
          {
            "type": "choice",
            "q": "A king or queen lives in a ___.",
            "options": [
              "palace",
              "forest",
              "coast"
            ],
            "answer": 0,
            "explain": "**palace**."
          },
          {
            "type": "choice",
            "q": "The Moorish Castle is ___. (close)",
            "options": [
              "nearby",
              "west",
              "coast"
            ],
            "answer": 0,
            "explain": "**nearby**."
          }
        ]
      },
      {
        "title": "Читання: Sintra under 10 euros?",
        "intro": "Ірек: Сінтра чудова, але палац і замок дорогі — краще більше часу в Лісабоні. Юсуф: поїзд ~5 євро туди й назад, найдешевший спосіб; гуляй старим містом. Мікі: палац Пена — найкрасивіше місце, туди можна дійти пішки. Сінді: таксі найдорожче, але найшвидше.",
        "items": [
          {
            "type": "choice",
            "q": "What is the cheapest way to get to Sintra?",
            "options": [
              "the train",
              "a taxi"
            ],
            "answer": 0,
            "explain": "**the train … it's the cheapest way**."
          },
          {
            "type": "choice",
            "q": "Who thinks Tim should stay in Lisbon?",
            "options": [
              "Irek",
              "Yusuf"
            ],
            "answer": 0,
            "explain": "**I think you should spend more time in Lisbon.**"
          },
          {
            "type": "choice",
            "q": "For Miki, the most beautiful place in Sintra is ___.",
            "options": [
              "the Pena Palace",
              "the beach"
            ],
            "answer": 0,
            "explain": "**the Pena Palace**."
          },
          {
            "type": "choice",
            "q": "A taxi is the most expensive way, but it's ___.",
            "options": [
              "the quickest",
              "the cheapest"
            ],
            "answer": 0,
            "explain": "**the quickest**."
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Обери місто, яке варто відвідати. Відповідай уголос, використовуючи найвищий ступінь.",
      "questions": [
        "When you plan to visit a new place, where do you get information?",
        "What's the best time to visit your town? What's the worst time?",
        "What's the most important thing to see there?",
        "What's the easiest way to get there and to get around?",
        "What's the best place to stay? Where's the best view?",
        "Describe a place you know with five words from the lesson. Don't say its name."
      ],
      "phrases": [
        "It's about a hundred kilometres west of here.",
        "It's got a lovely beach and pretty shops.",
        "The best time to visit is in …",
        "The most beautiful building is …",
        "The cheapest way to get there is by train.",
        "I disagree. I think you should …",
        "That's the easiest / nicest thing to do."
      ]
    }
  }
  ,
  {
    "level": "A2",
    "lesson": "8B",
    "title": "A2 · 8B Surprise travel",
    "rules": [
      {
        "title": "be going to — плани",
        "text": "**am / is / are + going to + дієслово** — наміри й плани.",
        "examples": [
          "*I**'m going to visit** my sister.*",
          "*We**'re going to visit** some museums.*",
          "*She **isn't going to stay** in her job.*"
        ]
      },
      {
        "title": "Питання і короткі відповіді",
        "text": "**Am / Is / Are** + підмет + **going to** + дієслово?",
        "examples": [
          "*What **are** you **going to do** there?*",
          "***Is** the company **going to move**?* — *Yes, it **is**. / No, it **isn't**.*"
        ]
      },
      {
        "title": "Часові вирази; go",
        "text": "**today, this evening, tomorrow, this week, next month, next year**. З go можна не повторювати go.",
        "examples": [
          "*I'm going to go to the shops = I'm going to the shops this afternoon.*",
          "*Next year I'm going to learn to swim.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Граматика: обери правильно",
        "intro": "be going to.",
        "items": [
          {
            "type": "choice",
            "q": "What ___ you going to do there?",
            "options": [
              "are",
              "do",
              "is"
            ],
            "answer": 0,
            "explain": "**What are you going to do?**"
          },
          {
            "type": "choice",
            "q": "We're ___ visit some museums.",
            "options": [
              "going",
              "going to",
              "go to"
            ],
            "answer": 1,
            "explain": "**going to visit**."
          },
          {
            "type": "choice",
            "q": "We ___ going to change our plans.",
            "options": [
              "don't",
              "aren't",
              "isn't"
            ],
            "answer": 1,
            "explain": "**aren't going to**."
          },
          {
            "type": "choice",
            "q": "She ___ going to look for a new job.",
            "options": [
              "'s",
              "'re",
              "'m"
            ],
            "answer": 0,
            "explain": "**She's going to**."
          },
          {
            "type": "choice",
            "q": "Are they going to camp? — Yes, they ___.",
            "options": [
              "are",
              "do",
              "going"
            ],
            "answer": 0,
            "explain": "**Yes, they are.**"
          },
          {
            "type": "choice",
            "q": "Use be going to to talk about ___.",
            "options": [
              "a future plan",
              "a present habit"
            ],
            "answer": 0,
            "explain": "**a future plan**."
          }
        ]
      },
      {
        "title": "Склади речення",
        "intro": "Напиши речення з цих слів.",
        "items": [
          {
            "type": "gap",
            "q": "at / off / to / phone / I'm / turn / going / my / night.",
            "hint": "речення",
            "answer": [
              "I'm going to turn off my phone at night",
              "I'm going to turn my phone off at night"
            ],
            "explain": "**I'm going to turn off my phone at night.**"
          },
          {
            "type": "gap",
            "q": "going / happy! / You're / very / be / to",
            "hint": "речення",
            "answer": [
              "You're going to be very happy"
            ],
            "explain": "**You're going to be very happy!**"
          },
          {
            "type": "gap",
            "q": "her / stay / Maria / to / in / job. / going / isn't",
            "hint": "речення",
            "answer": [
              "Maria isn't going to stay in her job"
            ],
            "explain": "**Maria isn't going to stay in her job.**"
          },
          {
            "type": "gap",
            "q": "to / year / to / swim. / Next / going / I'm / learn",
            "hint": "речення",
            "answer": [
              "Next year I'm going to learn to swim",
              "I'm going to learn to swim next year"
            ],
            "explain": "**Next year I'm going to learn to swim.**"
          }
        ]
      },
      {
        "title": "Summer plans",
        "intro": "Напиши правильну форму be going to.",
        "items": [
          {
            "type": "gap",
            "q": "What ___ this summer? (you / do)",
            "hint": "4 слова",
            "answer": [
              "are you going to do"
            ],
            "explain": "**are you going to do**."
          },
          {
            "type": "gap",
            "q": "___ a 'staycation' with a friend. (I / have)",
            "hint": "I'm …",
            "answer": [
              "I'm going to have",
              "I am going to have"
            ],
            "explain": "**I'm going to have**."
          },
          {
            "type": "gap",
            "q": "___ to another country. (We / not / go)",
            "hint": "We …",
            "answer": [
              "We aren't going to go",
              "We're not going to go",
              "We are not going to go",
              "We aren't going",
              "We're not going"
            ],
            "explain": "**We aren't going to go**."
          },
          {
            "type": "gap",
            "q": "We're not going to stay in hotels. We ___. (camp)",
            "hint": "3 слова",
            "answer": [
              "'re going to camp",
              "’re going to camp",
              "are going to camp"
            ],
            "explain": "**We're going to camp.**"
          }
        ]
      },
      {
        "title": "Лексика: активності в подорожі",
        "intro": "Обери дієслово.",
        "items": [
          {
            "type": "choice",
            "q": "___ photos",
            "options": [
              "taking",
              "doing",
              "going"
            ],
            "answer": 0,
            "explain": "**taking photos**."
          },
          {
            "type": "choice",
            "q": "___ famous places",
            "options": [
              "visiting",
              "trying",
              "using"
            ],
            "answer": 0,
            "explain": "**visiting famous places**."
          },
          {
            "type": "choice",
            "q": "___ the local food",
            "options": [
              "trying",
              "doing",
              "looking"
            ],
            "answer": 0,
            "explain": "**trying the local food**."
          },
          {
            "type": "choice",
            "q": "___ a class",
            "options": [
              "doing",
              "going on",
              "taking photos"
            ],
            "answer": 0,
            "explain": "**doing a class**."
          },
          {
            "type": "choice",
            "q": "___ an organised tour",
            "options": [
              "going on",
              "doing",
              "trying"
            ],
            "answer": 0,
            "explain": "**going on an organised tour**."
          },
          {
            "type": "choice",
            "q": "___ around the town",
            "options": [
              "looking",
              "using",
              "trying"
            ],
            "answer": 0,
            "explain": "**looking around**."
          },
          {
            "type": "choice",
            "q": "___ an app or a guidebook",
            "options": [
              "using",
              "going",
              "visiting"
            ],
            "answer": 0,
            "explain": "**using a guidebook**."
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Розкажи вголос про свої плани на відпустку або спланюй подорож-сюрприз для друга.",
      "questions": [
        "Do you prefer a weekend break or a two-week holiday? A small island or a big city?",
        "What's important to you on holiday: culture, shopping, sightseeing, food, nightlife, relaxing?",
        "Which two holiday activities do you NOT enjoy? Why not?",
        "What are you going to do this summer?",
        "Plan a surprise trip for a friend. List five things they can do.",
        "What are you going to do next weekend? Next year?"
      ],
      "phrases": [
        "I'm going to … this summer.",
        "We aren't going to stay in a hotel. We're going to camp.",
        "When I'm on holiday, I don't enjoy … because …",
        "I chose … for you. When you are there, you can …",
        "That sounds great! The best three ideas are …",
        "I like trying the local food and taking photos."
      ]
    }
  }
  ,
  {
    "level": "A2",
    "lesson": "8C",
    "title": "A2 · 8C At a hotel",
    "rules": [
      {
        "title": "Прохання та відповіді",
        "text": "Прохання: **I'd like to …, Can you …?, Could someone …?** Так: **Of course. Right away.** Ні: **I'm afraid that's not possible. I'm sorry, but … I do apologise** (формально).",
        "examples": [
          "*I'd like to order room service.* — *Of course. Right away.*",
          "*Can you give me a new room?* — *I'm afraid that's not possible.*"
        ]
      },
      {
        "title": "Пропозиції",
        "text": "**Let me …, I can … if you like, I'll …** Відповідь: **That's great, thank you. That's kind of you. Thank you, but I'm OK.**",
        "examples": [
          "*Let me get you another key.*",
          "*I can carry that if you like.* — *That's kind of you.*"
        ]
      },
      {
        "title": "I'll — спонтанна пропозиція",
        "text": "**I'll + дієслово** — коли пропонуємо допомогу зараз. У мовленні майже завжди **'ll**, не will.",
        "examples": [
          "*My phone's ringing.* — ***I'll answer it.***",
          "*I'll carry your bags* — NOT *I will carry your bags*."
        ]
      }
    ],
    "sections": [
      {
        "title": "Лексика: доповни фразу",
        "intro": "Слова: airport transfer, bill, early, lift, luggage, pass, room, service, safe.",
        "items": [
          {
            "type": "gap",
            "q": "book a ___",
            "hint": "кімната",
            "answer": [
              "room"
            ],
            "explain": "**book a room**."
          },
          {
            "type": "gap",
            "q": "order room ___",
            "hint": "обслуговування",
            "answer": [
              "service"
            ],
            "explain": "**order room service**."
          },
          {
            "type": "gap",
            "q": "pay your ___",
            "hint": "рахунок",
            "answer": [
              "bill"
            ],
            "explain": "**pay your bill**."
          },
          {
            "type": "gap",
            "q": "keep something in the ___",
            "hint": "сейф",
            "answer": [
              "safe"
            ],
            "explain": "**in the safe**."
          },
          {
            "type": "gap",
            "q": "take the ___",
            "hint": "ліфт",
            "answer": [
              "lift"
            ],
            "explain": "**take the lift**."
          },
          {
            "type": "gap",
            "q": "print your boarding ___",
            "hint": "талон",
            "answer": [
              "pass"
            ],
            "explain": "**boarding pass**."
          },
          {
            "type": "gap",
            "q": "leave your ___",
            "hint": "багаж",
            "answer": [
              "luggage"
            ],
            "explain": "**leave your luggage**."
          },
          {
            "type": "gap",
            "q": "book an ___",
            "hint": "трансфер",
            "answer": [
              "airport transfer"
            ],
            "explain": "**book an airport transfer**."
          }
        ]
      },
      {
        "title": "Пропозиції з I'll",
        "intro": "Напиши пропозицію з I'll. Слова: answer it, bring another one, carry it, get some, open the window, say it again.",
        "items": [
          {
            "type": "gap",
            "q": "My phone's ringing. — ___.",
            "hint": "I'll …",
            "answer": [
              "I'll answer it",
              "I’ll answer it"
            ],
            "explain": "**I'll answer it.**"
          },
          {
            "type": "gap",
            "q": "This spoon isn't clean. — ___.",
            "hint": "I'll …",
            "answer": [
              "I'll bring another one",
              "I’ll bring another one"
            ],
            "explain": "**I'll bring another one.**"
          },
          {
            "type": "gap",
            "q": "It's hot in here. — ___.",
            "hint": "I'll …",
            "answer": [
              "I'll open the window",
              "I’ll open the window"
            ],
            "explain": "**I'll open the window.**"
          },
          {
            "type": "gap",
            "q": "This bag is heavy. — ___.",
            "hint": "I'll …",
            "answer": [
              "I'll carry it",
              "I’ll carry it"
            ],
            "explain": "**I'll carry it.**"
          },
          {
            "type": "gap",
            "q": "I don't understand. — ___.",
            "hint": "I'll …",
            "answer": [
              "I'll say it again",
              "I’ll say it again"
            ],
            "explain": "**I'll say it again.**"
          },
          {
            "type": "gap",
            "q": "I need some milk. — ___.",
            "hint": "I'll …",
            "answer": [
              "I'll get some",
              "I’ll get some"
            ],
            "explain": "**I'll get some.**"
          }
        ]
      },
      {
        "title": "Діалоги на рецепції",
        "intro": "Обери правильний варіант.",
        "items": [
          {
            "type": "choice",
            "q": "I'd like to ___ my passport in the safe.",
            "options": [
              "keep",
              "pay",
              "take"
            ],
            "answer": 0,
            "explain": "**keep** something in the safe."
          },
          {
            "type": "choice",
            "q": "I'll send someone up. — Thanks. That's ___ of you.",
            "options": [
              "kind",
              "sorry",
              "great"
            ],
            "answer": 0,
            "explain": "**That's kind of you.**"
          },
          {
            "type": "choice",
            "q": "Could you print my boarding pass? — I'm really ___, but we're busy at the moment.",
            "options": [
              "sorry",
              "kind",
              "afraid of"
            ],
            "answer": 0,
            "explain": "**I'm really sorry, but …**"
          },
          {
            "type": "choice",
            "q": "I can call you when we're quieter if you ___.",
            "options": [
              "like",
              "want to",
              "please"
            ],
            "answer": 0,
            "explain": "**if you like**."
          },
          {
            "type": "choice",
            "q": "My room isn't clean. — I do ___. I'll give you a new room.",
            "options": [
              "apologise",
              "sorry",
              "afraid"
            ],
            "answer": 0,
            "explain": "**I do apologise.**"
          },
          {
            "type": "choice",
            "q": "Could you give me a room for tomorrow? — I'm ___ that's not possible.",
            "options": [
              "afraid",
              "sorry about",
              "kind"
            ],
            "answer": 0,
            "explain": "**I'm afraid that's not possible.**"
          },
          {
            "type": "choice",
            "q": "Can you book a taxi for me? — Of course. Right ___.",
            "options": [
              "away",
              "now",
              "on"
            ],
            "answer": 0,
            "explain": "**Right away.**"
          }
        ]
      },
      {
        "title": "Склади речення",
        "intro": "Напиши речення з цих слів.",
        "items": [
          {
            "type": "gap",
            "q": "help / I / you? / Can",
            "hint": "питання",
            "answer": [
              "Can I help you"
            ],
            "explain": "**Can I help you?**"
          },
          {
            "type": "gap",
            "q": "large / I / a / Could / pizza, / please? / have",
            "hint": "питання",
            "answer": [
              "Could I have a large pizza, please",
              "Could I have a large pizza please"
            ],
            "explain": "**Could I have a large pizza, please?**"
          },
          {
            "type": "gap",
            "q": "someone / I'll / up. / send",
            "hint": "речення",
            "answer": [
              "I'll send someone up",
              "I’ll send someone up"
            ],
            "explain": "**I'll send someone up.**"
          },
          {
            "type": "gap",
            "q": "anything / there / else? / Is",
            "hint": "питання",
            "answer": [
              "Is there anything else"
            ],
            "explain": "**Is there anything else?**"
          },
          {
            "type": "gap",
            "q": "you / another / me / key card. / Let / give",
            "hint": "речення",
            "answer": [
              "Let me give you another key card"
            ],
            "explain": "**Let me give you another key card.**"
          }
        ]
      },
      {
        "title": "Номери та послуги",
        "intro": "Обери правильне слово.",
        "items": [
          {
            "type": "choice",
            "q": "A room for one person is a ___ room.",
            "options": [
              "single",
              "double",
              "twin"
            ],
            "answer": 0,
            "explain": "**single room**."
          },
          {
            "type": "choice",
            "q": "A room with two separate beds is a ___ room.",
            "options": [
              "twin",
              "double",
              "single"
            ],
            "answer": 0,
            "explain": "**twin room**."
          },
          {
            "type": "choice",
            "q": "It's very hot. Is there air ___ in the room?",
            "options": [
              "conditioning",
              "service",
              "transfer"
            ],
            "answer": 0,
            "explain": "**air conditioning**."
          },
          {
            "type": "choice",
            "q": "Where can I leave my car? Is there a ___?",
            "options": [
              "car park",
              "gym",
              "spa"
            ],
            "answer": 0,
            "explain": "**car park**."
          },
          {
            "type": "choice",
            "q": "I want a haircut. Is there a ___ in the hotel?",
            "options": [
              "hairdresser's",
              "gift shop",
              "swimming pool"
            ],
            "answer": 0,
            "explain": "**hairdresser's**."
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Розіграй уголос діалог «гість — адміністратор»: проблема в номері, прохання, пропозиція допомоги.",
      "questions": [
        "Which things do you usually do in a hotel: check in early, take the lift, order room service, pay in cash?",
        "What's the most important thing for you in a hotel room?",
        "Which hotel facilities do you use: gym, spa, swimming pool, restaurant?",
        "Roleplay: there's no soap in your shower and the lamp is broken. Call reception.",
        "Roleplay: ask reception to book an airport transfer for tomorrow at 6.30 in the morning.",
        "Tell a story about a problem you had in a hotel."
      ],
      "phrases": [
        "Hello, this is … in room 231.",
        "I'd like to … / Could someone help me?",
        "I'm sorry about that. I'll send someone up.",
        "I'm afraid that's not possible.",
        "That's kind of you. / That's great, thank you.",
        "Is there anything else? — No, that's all, thanks."
      ]
    }
  }
  ,
  {
    "level": "A2",
    "lesson": "8D",
    "title": "A2 · 8D Arctic Academy",
    "rules": [
      {
        "title": "Прислівники способу дії",
        "text": "Кажуть **як** ми щось робимо. Стоять **після дієслова** або дієслівної фрази. Прикметник — перед іменником і після **be, feel, look**.",
        "examples": [
          "*She walked **slowly** along the road.*",
          "*I understand your English **very well**.* — NOT *I very well understand*",
          "*I don't like **loud** music.* / *He speaks **loudly**.*"
        ]
      },
      {
        "title": "Як утворити",
        "text": "Зазвичай **+ly**: slow → slowly. **-y → -ily**: happy → happily, easy → easily. Неправильні: **good → well, fast → fast, hard → hard**.",
        "examples": [
          "*He drives **fast**.* (NOT *fastly*)",
          "*She works **hard**.* (NOT *hardly*)"
        ]
      },
      {
        "title": "well: два значення",
        "text": "**well** — прислівник (як?) або прикметник (здоровий). З прислівниками можна вживати **really, very, too, a bit, quite**.",
        "examples": [
          "*Do you speak Italian **well**?*",
          "*I don't feel **well**.* (= I'm ill)",
          "*She plays the guitar **really nicely**.*"
        ]
      }
    ],
    "sections": [
      {
        "title": "Утвори прислівник",
        "intro": "Напиши прислівник від прикметника в дужках.",
        "items": [
          {
            "type": "gap",
            "q": "Can you say that ___, please? I don't understand. (slow)",
            "hint": "прислівник",
            "answer": [
              "slowly"
            ],
            "explain": "**slowly**."
          },
          {
            "type": "gap",
            "q": "My son drives very ___. I don't like being in the car with him. (bad)",
            "hint": "прислівник",
            "answer": [
              "badly"
            ],
            "explain": "**badly**."
          },
          {
            "type": "gap",
            "q": "I can't type ___. I didn't learn to type at school. (quick)",
            "hint": "прислівник",
            "answer": [
              "quickly"
            ],
            "explain": "**quickly**."
          },
          {
            "type": "gap",
            "q": "Our art lessons are great. Mrs Taylor teaches ___. (good)",
            "hint": "неправильна форма",
            "answer": [
              "well"
            ],
            "explain": "good → **well**."
          },
          {
            "type": "gap",
            "q": "The children played ___ in the garden. (happy)",
            "hint": "-y → -ily",
            "answer": [
              "happily"
            ],
            "explain": "**happily**."
          },
          {
            "type": "gap",
            "q": "I'm speaking very ___ because the baby is sleeping. (quiet)",
            "hint": "прислівник",
            "answer": [
              "quietly"
            ],
            "explain": "**quietly**."
          }
        ]
      },
      {
        "title": "Прикметник чи прислівник?",
        "intro": "Обери правильне слово.",
        "items": [
          {
            "type": "choice",
            "q": "Ryan was very ___. He walked angrily out of the room.",
            "options": [
              "angry",
              "angrily"
            ],
            "answer": 0,
            "explain": "після **be** — прикметник: **angry**."
          },
          {
            "type": "choice",
            "q": "I know this is a fast car, but you're driving too ___!",
            "options": [
              "fast",
              "fastly"
            ],
            "answer": 0,
            "explain": "**fast** → **fast**."
          },
          {
            "type": "choice",
            "q": "I'm quite ___. Let's eat something.",
            "options": [
              "hungry",
              "hungrily"
            ],
            "answer": 0,
            "explain": "після **be** — прикметник."
          },
          {
            "type": "choice",
            "q": "Sam works really ___ with people.",
            "options": [
              "well",
              "good"
            ],
            "answer": 0,
            "explain": "як працює? — **well**."
          },
          {
            "type": "choice",
            "q": "Have a ___ journey home.",
            "options": [
              "safe",
              "safely"
            ],
            "answer": 0,
            "explain": "перед іменником — прикметник: **safe journey**."
          },
          {
            "type": "choice",
            "q": "I worked very ___ all weekend.",
            "options": [
              "hard",
              "hardly"
            ],
            "answer": 0,
            "explain": "**hard** → **hard**."
          },
          {
            "type": "choice",
            "q": "Thank you, but my pronunciation is ___.",
            "options": [
              "bad",
              "badly"
            ],
            "answer": 0,
            "explain": "після **be** — прикметник: **bad**."
          },
          {
            "type": "choice",
            "q": "I can understand you ___.",
            "options": [
              "easily",
              "easy"
            ],
            "answer": 0,
            "explain": "**easily**."
          }
        ]
      },
      {
        "title": "Склади речення",
        "intro": "Напиши речення з цих слів.",
        "items": [
          {
            "type": "gap",
            "q": "well / English / You / very / speak",
            "hint": "речення",
            "answer": [
              "You speak English very well"
            ],
            "explain": "**You speak English very well.** (прислівник у кінці)"
          },
          {
            "type": "gap",
            "q": "slowly / climb / They",
            "hint": "речення",
            "answer": [
              "They climb slowly"
            ],
            "explain": "**They climb slowly.**"
          },
          {
            "type": "gap",
            "q": "the guitar / nicely / She / really / plays",
            "hint": "речення",
            "answer": [
              "She plays the guitar really nicely"
            ],
            "explain": "**She plays the guitar really nicely.**"
          },
          {
            "type": "gap",
            "q": "quite / did / homework / I / the / easily",
            "hint": "речення",
            "answer": [
              "I did the homework quite easily"
            ],
            "explain": "**I did the homework quite easily.**"
          }
        ]
      },
      {
        "title": "Arctic Academy та поїздка до Луксора",
        "intro": "Обери правильну відповідь.",
        "items": [
          {
            "type": "choice",
            "q": "How long is the expedition to the Arctic?",
            "options": [
              "ten days",
              "ten weeks",
              "two days"
            ],
            "answer": 0,
            "explain": "a **ten-day** expedition."
          },
          {
            "type": "choice",
            "q": "Each person is pulling 45 kilograms of ___ behind them.",
            "options": [
              "equipment",
              "food",
              "water"
            ],
            "answer": 0,
            "explain": "**equipment**."
          },
          {
            "type": "choice",
            "q": "In Luxor, the writer didn't take a guided tour. He ___.",
            "options": [
              "rented a bicycle",
              "took a taxi",
              "went by boat"
            ],
            "answer": 0,
            "explain": "He **rented a bicycle**."
          },
          {
            "type": "choice",
            "q": "What were his two mistakes?",
            "options": [
              "only one small bottle of water and no hat",
              "no map and no phone",
              "no money and no bicycle"
            ],
            "answer": 0,
            "explain": "little **water** and **no hat** → sunburn."
          },
          {
            "type": "choice",
            "q": "Which phrase starts the part about problems?",
            "options": [
              "I had some problems, though.",
              "In the end, I enjoyed the experience.",
              "First, the good things."
            ],
            "answer": 0,
            "explain": "**I had some problems, though.**"
          }
        ]
      }
    ],
    "speaking": {
      "intro": "Розкажи вголос про важку поїздку: спочатку хороше, потім погане, наприкінці — чи сподобалось. Використай 2–3 прислівники.",
      "questions": [
        "Do you think the Arctic expedition was a good experience for the teenagers? Why/Why not?",
        "Do you think it's good to try very difficult things?",
        "Think of a difficult trip. Where did you go? Who with?",
        "What were the good things? What was the best thing?",
        "What problems did you have? What was the worst thing?",
        "Would you like to do it again?"
      ],
      "phrases": [
        "A few years ago I went on a trip to …",
        "First, the good things …",
        "The best thing was the scenery. The worst thing was the weather.",
        "I had some problems, though.",
        "In the end, I enjoyed the experience.",
        "I'd love to do it again, but not …!"
      ]
    }
  }
];

/* Знайти повторення за назвою уроку: «B2 Lesson 1B», «B2 1B», «1B». */
function findLessonReview(lessonTitle, studentLevel){
  const t = String(lessonTitle || '').toUpperCase();
  // «A2 Review 1», «A2 Unit 1 Review», «A2 Revision 3» → повторення юніту (lesson 'R1')
  const u = t.match(/(?:REVIEW|REVISION|ПОВТОРЕННЯ)\s*(?:UNIT\s*|ЮНІТ\s*)?(\d{1,2})(?![0-9A-Z])/) || t.match(/(?:UNIT|ЮНІТ)\s*(\d{1,2})\s*(?:REVIEW|REVISION|ПОВТОРЕННЯ)/);
  const m = u ? [null, 'R' + (+u[1])] : t.match(/(?:^|[^A-Z0-9])(\d{1,2}[A-E])(?![A-Z0-9])/);
  if(!m) return null;
  const same = LESSON_REVIEWS.filter(r => r.lesson.toUpperCase() === m[1]);
  const lv = (t.match(/(?:^|[^A-Z0-9])([ABC][12]\+?)(?![0-9])/) || String(studentLevel || '').toUpperCase().match(/([ABC][12]\+?)/) || [])[1];
  if(lv) return same.find(r => r.level.toUpperCase() === lv) || null;
  return same.length === 1 ? same[0] : null;
}

/* Повторення юніту, якщо пройдено останній урок юніту (nD) */
function findUnitReviewsForDone(lessonTitles, studentLevel){
  const res = [];
  lessonTitles.forEach(t => {
    const r = findLessonReview(t, studentLevel);
    const m = r && r.lesson.match(/^(\d{1,2})D$/i);
    if(!m) return;
    const ur = LESSON_REVIEWS.find(x => x.level === r.level && x.lesson === 'R' + (+m[1]));
    if(ur && !res.includes(ur)) res.push(ur);
  });
  return res.sort((a, b) => (+a.lesson.slice(1)) - (+b.lesson.slice(1)));
}
