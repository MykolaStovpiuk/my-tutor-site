/* ==================================================================
   ПОВТОРЕННЯ УРОКІВ — SPEAKOUT B1+ (3rd edition), уроки 2A, 2D, 3A–8D
   Додаються до загального списку LESSON_REVIEWS (assets/lesson-reviews.js).
   Уроки B1+ 1A–1D, 2B, 2C лежать у assets/lesson-reviews.js.
   Назва уроку в кабінеті: «B1+ Lesson 3A».
================================================================== */
LESSON_REVIEWS.push(
  {
    level: 'B1+',
    lesson: '2A',
    title: "B1+ · 2A Change of habit",
    rules: [
      {
        title: 'Present perfect continuous: форма',
        text: '**have / has + been + -ing**. Про дію, яка почалася в минулому і триває досі.',
        examples: [
          '**+** *I\'ve **been studying** Mandarin since last year.* (і досі вчу)',
          '**–** *He **hasn\'t been listening** to me.*',
          '**?** ***Have** you **been working** here for a long time?*',
          'Вимова: **been** у реченні звучить слабко — /bɪn/.'
        ]
      },
      {
        title: 'for / since / How long …?',
        text: '**for** — період часу, **since** — точка в часі, з якої почалося.',
        examples: [
          '*We\'ve been working together **for** over twenty years.*',
          '*She\'s been waiting for you **since** 2 p.m.*',
          '***How long** have you been playing the drums? — Since I was six.*'
        ]
      },
      {
        title: 'Present perfect continuous чи past simple?',
        text: 'Якщо дія **ще триває** — present perfect continuous. Якщо **закінчилася** — past simple.',
        examples: [
          '*He**\'s been living** in the UK for ten years.* (живе там зараз)',
          '*He **lived** in the UK for ten years.* (вже не живе)',
          '*I haven\'t been sleeping well **recently / lately**.* — про те, що важливо зараз.'
        ]
      },
      {
        title: 'Дієслова стану — без continuous',
        text: '**know, like, love, hate, have (мати), understand, believe** — тільки present perfect simple. А з **live, work, study, teach** можна обидві форми.',
        examples: [
          '✅ *I**\'ve known** him for ages.* ❌ *I\'ve been knowing him …*',
          '✅ *I**\'ve had** this car for three years.*',
          '*I\'ve lived here for years. = I\'ve been living here for years.*'
        ]
      },
      {
        title: 'Фрази про зміни: to + infinitive чи -ing?',
        text: 'Запам\'ятай, що йде після фрази.',
        examples: [
          '**+ to do:** *make an effort **to walk**, manage **to do**, try **to stop**, fail **to change***',
          '**+ -ing:** *put off **doing**, keep on **doing**, give up **drinking**, can\'t resist **eating**, stick to **exercising***',
          '**Phrasal verbs:** *put off, keep on, give up, take up*'
        ]
      }
    ],
    sections: [
      {
        title: 'Лексика: making changes',
        intro: 'Обери правильне слово.',
        items: [
          { type:'choice', q:'I\'ve decided what I want — I\'ve ___ a goal.', options:['set','made','put'], answer:0, explain:'**set a goal** — поставити ціль.' },
          { type:'choice', q:'She\'s talking and talking — she just keeps ___ talking.', options:['up','on','off'], answer:1, explain:'**keep on doing** — продовжувати.' },
          { type:'choice', q:'I can\'t say no to chocolate. I can\'t ___ it.', options:['resist','achieve','stick'], answer:0, explain:'**can\'t resist** — не можу встояти.' },
          { type:'choice', q:'I started badminton last month — I took it ___ in May.', options:['off','up','on'], answer:1, explain:'**take up** — почати займатися.' },
          { type:'choice', q:'If you don\'t ___ to your plan, you\'ll never get better.', options:['stick','keep','put'], answer:0, explain:'**stick to** a plan — дотримуватися.' },
          { type:'choice', q:'It was too difficult, so he didn\'t ___ to finish it.', options:['succeed','manage','achieve'], answer:1, explain:'**manage to do** — змогти зробити.' },
          { type:'choice', q:'I don\'t want to do it now. I\'m ___ it off.', options:['putting','giving','taking'], answer:0, explain:'**put off** — відкладати.' },
          { type:'choice', q:'I\'ve done many things, but I still haven\'t ___ my goal of becoming a lawyer.', options:['achieved','succeeded','managed'], answer:0, explain:'**achieve a goal**.' },
          { type:'choice', q:'I\'m trying, I\'m trying — I\'m making an ___!', options:['effort','goal','attempt to'], answer:0, explain:'**make an effort**.' }
        ]
      },
      {
        title: 'Лексика: to do чи doing?',
        intro: 'Впиши правильну форму дієслова в дужках.',
        items: [
          { type:'gap', q:'I want to give up ___ coffee.', hint:'drink', answer:['drinking'], explain:'**give up + -ing**.' },
          { type:'gap', q:'I make an effort ___ away from my screen every hour.', hint:'walk', answer:['to walk'], explain:'**make an effort + to do**.' },
          { type:'gap', q:'I often put off ___ difficult tasks.', hint:'do', answer:['doing'], explain:'**put off + -ing**.' },
          { type:'gap', q:'I\'ve tried to stop, but I keep on ___ my nails.', hint:'bite', answer:['biting'], explain:'**keep on + -ing**.' },
          { type:'gap', q:'She only managed ___ the course for three weeks.', hint:'do', answer:['to do'], explain:'**manage + to do**.' },
          { type:'gap', q:'I can\'t resist ___ biscuits with my tea.', hint:'eat', answer:['eating'], explain:'**can\'t resist + -ing**.' }
        ]
      },
      {
        title: 'Граматика: обери форму',
        intro: 'Present perfect continuous, present perfect simple чи past simple?',
        items: [
          { type:'choice', q:'___ in a small tech company for about five years. (I still work there)', options:['I work','I\'ve been working','I worked'], answer:1, explain:'Дія триває досі → **present perfect continuous**.' },
          { type:'choice', q:'Salman and I ___ each other since we were children.', options:['have been knowing','have known','knew'], answer:1, explain:'**know** — дієслово стану → **have known**.' },
          { type:'choice', q:'We ___ the company when we were university students.', options:['have been starting','started','have started'], answer:1, explain:'Закінчена дія в минулому → **past simple**.' },
          { type:'choice', q:'Recently, we ___ a lot of attention from the media.', options:['get','have been getting','got'], answer:1, explain:'**recently** + актуальне зараз → **have been getting**.' },
          { type:'choice', q:'When we were just starting, we ___ to work long hours.', options:['have been having','had','have had'], answer:1, explain:'Закінчений період у минулому → **had**.' },
          { type:'choice', q:'She ___ music since she was very young.', options:['has always liked','has always been liking'], answer:0, explain:'**like** — без continuous.' },
          { type:'choice', q:'I ___ everything so far.', options:['\'ve been understanding','\'ve understood'], answer:1, explain:'**understand** — дієслово стану.' },
          { type:'choice', q:'I ___ Mandarin last year, but I stopped.', options:['studied','\'ve been studying'], answer:0, explain:'Вже не вчу → **past simple**.' }
        ]
      },
      {
        title: 'Граматика: впиши дієслово',
        intro: 'Поставь дієслово в present perfect continuous.',
        items: [
          { type:'gap', q:'How long has he ___ in Berlin? — About two years.', hint:'live', answer:['been living','lived'], explain:'*How long has he **been living** in Berlin?*' },
          { type:'gap', q:'I haven\'t been outside yet — it ___ all day!', hint:'rain', answer:['\'s been raining','has been raining'], explain:'*It**\'s been raining** all day.*' },
          { type:'gap', q:'They ___ together at the same university for two years.', hint:'study', answer:['have been studying','\'ve been studying'], explain:'**have been studying**.' },
          { type:'gap', q:'She\'s exhausted. Lately, she ___ up very early.', hint:'get', answer:['has been getting','\'s been getting'], explain:'**has been getting up**.' },
          { type:'gap', q:'I ___ five kilometres every morning since January.', hint:'run', answer:['have been running','\'ve been running'], explain:'**have been running**.' },
          { type:'gap', q:'I ___ to give up coffee, but I just can\'t resist.', hint:'try', answer:['have been trying','\'ve been trying'], explain:'**have been trying**.' }
        ]
      },
      {
        title: 'for чи since?',
        intro: 'Обери правильне слово.',
        items: [
          { type:'choice', q:'They\'ve been living in New Zealand ___ 2020.', options:['for','since'], answer:1, explain:'2020 — точка в часі → **since**.' },
          { type:'choice', q:'I\'ve been a life coach ___ the past seven years.', options:['for','since'], answer:0, explain:'Період → **for**.' },
          { type:'choice', q:'I\'ve been working seven days a week ___ I was twenty-two.', options:['for','since'], answer:1, explain:'Початок → **since**.' },
          { type:'choice', q:'You\'ve probably been drinking coffee ___ a long time.', options:['for','since'], answer:0, explain:'**for a long time**.' },
          { type:'choice', q:'She\'s been waiting ___ 2 p.m.!', options:['for','since'], answer:1, explain:'**since 2 p.m.**' }
        ]
      },
      {
        title: 'Як змінити звичку (зі статті)',
        intro: 'Обери слово, яке підходить за змістом статті.',
        items: [
          { type:'choice', q:'Tip 1: give yourself ___ that you can achieve every day.', options:['mini-goals','big goals','triggers'], answer:0, explain:'Маленькі цілі щодня дають задоволення.' },
          { type:'choice', q:'A ___ is something that makes you want to "do" the bad habit, e.g. tiredness.', options:['trigger','goal','habit'], answer:0, explain:'**trigger** — те, що запускає звичку.' },
          { type:'choice', q:'You can\'t go from eight cups to zero ___.', options:['overnight','on a daily basis','lately'], answer:0, explain:'**overnight** — одразу, за одну ніч.' },
          { type:'choice', q:'Skip the argument with yourself — just ___ it!', options:['do','make','put'], answer:0, explain:'**Just do it!**' },
          { type:'choice', q:'From time to time, ___ yourself of why you\'re doing this.', options:['remind','remember','resist'], answer:0, explain:'**remind yourself of …**' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос, 1–2 хвилини на питання. Вживай present perfect continuous і фрази з уроку.',
      questions: [
        'What bad habit have you been trying to break? How long have you had it?',
        'What good habit would you like to start? What steps can you take?',
        'Have you ever taken up a sport or hobby and then given it up? Why?',
        'What do you often put off doing? Why?',
        'What can\'t you resist?',
        'What have you been doing lately to stay healthy?',
        'Are you good at setting goals and sticking to them? Give an example.',
        'Which tip from the article do you think is the most useful? Why?'
      ],
      phrases: [
        'I\'ve been … for years. Now I\'d like to …',
        'I\'ve been trying to stop / start … and now it\'s time to …',
        'I haven\'t been making an effort to …',
        'I\'d like to take up …',
        'I\'ve set myself a goal of … and I\'m going to try to stick to it.',
        'I keep on …ing, even though …'
      ]
    }
  },
  {
    level: 'B1+',
    lesson: '2D',
    title: "B1+ · 2D Planet Earth II: Jungles",
    rules: [
      {
        title: 'Фрази: попросити пояснити детальніше',
        text: 'Коли хочеш, щоб співрозмовник розповів більше.',
        examples: [
          '***And then what?***',
          '***How do you mean?***',
          '***Could you say more about that?***',
          '***Why\'s that?***',
          '***Do you mean that …?***',
          '***I don\'t quite get what you mean.***'
        ]
      },
      {
        title: 'Фрази: що б ти зробив',
        text: 'Говоримо про уявну ситуацію — **I\'d (would) + дієслово**.',
        examples: [
          '***That\'s a tricky one.*** — Складне питання.',
          '***I\'d like to say that I\'d** run away, but …*',
          '***I think that in real life I\'d hesitate.***',
          '***Oh, no question in my mind. I would definitely** call the police.*'
        ]
      },
      {
        title: 'Fight, flight or freeze',
        text: 'Три реакції на небезпеку.',
        examples: [
          '**fight** — битися, захищатися',
          '**flight / flee** — тікати',
          '**freeze** — завмерти, не рухатися'
        ]
      },
      {
        title: 'Розповідь про особистий досвід',
        text: 'Використовуй **past continuous** для фону, **past simple** — для подій. Додай почуття: прислівники (**nervously, angrily**) і фрази (**We all felt relieved.**).',
        examples: [
          '*I **was sitting** on a crowded train when I **heard** some shouting.*',
          '*Two women **were having** an argument.*',
          '*People moved away **nervously**.*',
          '*She got off at the next stop. **We all felt relieved.***'
        ]
      }
    ],
    sections: [
      {
        title: 'Лексика з відео',
        intro: 'Обери правильне слово.',
        items: [
          { type:'choice', q:'He\'s only the size of a ___ and he eats ants.', options:['pencil','pen'], answer:0, explain:'Ящірка розміром з **pencil**.' },
          { type:'choice', q:'This one tree could provide him with all he will ever ___.', options:['need','eat'], answer:0, explain:'**all he will ever need**.' },
          { type:'choice', q:'The owner\'s not only intimidating, he\'s prepared to ___.', options:['battle','fight'], answer:1, explain:'**prepared to fight**.' },
          { type:'choice', q:'Now he must choose — fight or ___.', options:['flee','run away'], answer:0, explain:'**fight or flee**.' },
          { type:'choice', q:'Only in the jungle do you find lizards that can ___ like dragons.', options:['soar','fly'], answer:0, explain:'**soar** — ширяти в повітрі.' },
          { type:'choice', q:'Maybe this new tree will have food and no ___ owner.', options:['present','resident'], answer:1, explain:'**resident owner** — господар, що там живе.' }
        ]
      },
      {
        title: 'Лексика: тварини та небезпека',
        intro: 'Впиши слово. Слова: inhabited, survive, intimidating, escape, extraordinary, growling.',
        items: [
          { type:'gap', q:'The jungles of Malaysia are ___ by creatures with amazing abilities.', hint:'1 слово', answer:['inhabited'], explain:'**inhabited by** — населені.' },
          { type:'gap', q:'The Draco lizard has an ___ ability — it can glide.', hint:'1 слово', answer:['extraordinary'], explain:'**extraordinary** — надзвичайний.' },
          { type:'gap', q:'How do you think the lizard can ___ from danger?', hint:'1 слово', answer:['escape'], explain:'**escape** — втекти.' },
          { type:'gap', q:'Will he ___? Watch and see!', hint:'1 слово', answer:['survive'], explain:'**survive** — вижити.' },
          { type:'gap', q:'The other lizard was big and ___. I\'d be scared too!', hint:'1 слово', answer:['intimidating'], explain:'**intimidating** — що лякає.' },
          { type:'gap', q:'A big dog is coming towards you. It\'s ___.', hint:'1 слово', answer:['growling'], explain:'**growl** — гарчати.' }
        ]
      },
      {
        title: 'Key phrases',
        intro: 'Обери фразу, яка підходить.',
        items: [
          { type:'choice', q:'— You see a snake in your bedroom. What do you do? — Hmm, that\'s a ___ one.', options:['tricky','difficult question','hard'], answer:0, explain:'**That\'s a tricky one.**' },
          { type:'choice', q:'— I\'d just stand there. — ___ — Well, I\'d be too scared to move.', options:['Why\'s that?','What\'s that?','Who\'s that?'], answer:0, explain:'**Why\'s that?** — Чому так?' },
          { type:'choice', q:'— I\'d leave it. — I don\'t quite ___ what you mean.', options:['get','take','have'], answer:0, explain:'**I don\'t quite get what you mean.**' },
          { type:'choice', q:'I\'d like to say that I\'d fight, but in real life I\'d ___.', options:['hesitate','hesitating','to hesitate'], answer:0, explain:'**I\'d hesitate** — після would інфінітив без to.' },
          { type:'choice', q:'Oh, no question in my ___. I would definitely call for help.', options:['mind','head','opinion'], answer:0, explain:'**No question in my mind.**' },
          { type:'choice', q:'— I\'d just open the door. — And then ___?', options:['what','how','why'], answer:0, explain:'**And then what?**' },
          { type:'choice', q:'Which phrase asks for more detail?', options:['Could you say more about that?','I would definitely …','That\'s a tricky one.'], answer:0, explain:'**Could you say more about that?**' }
        ]
      },
      {
        title: 'Історія: доповни',
        intro: 'Слова: having, yelling, pickpocket, belongings, targets, Watch, hang, relieved.',
        items: [
          { type:'gap', q:'Two women were ___ an argument.', hint:'1 слово', answer:['having'], explain:'**have an argument** — сваритися.' },
          { type:'gap', q:'They stood up and started really ___ at each other.', hint:'1 слово', answer:['yelling','shouting'], explain:'**yell at** — кричати на.' },
          { type:'gap', q:'Everyone was listening and not paying attention to their own ___.', hint:'речі', answer:['belongings'], explain:'**belongings** — речі.' },
          { type:'gap', q:'So they were easy ___ for the thief.', hint:'1 слово', answer:['targets'], explain:'**easy target**.' },
          { type:'gap', q:'A third woman was a ___ — she was stealing a wallet.', hint:'злодій', answer:['pickpocket'], explain:'**pickpocket** — кишеньковий злодій.' },
          { type:'gap', q:'I shouted, "___ out, the fight\'s a trick!"', hint:'1 слово', answer:['Watch','watch'], explain:'**Watch out!** — Обережно!' },
          { type:'gap', q:'"___ on to your wallets!"', hint:'1 слово', answer:['Hang','hang'], explain:'**hang on to** — міцно тримати.' },
          { type:'gap', q:'When the women got off the train, we all felt ___.', hint:'полегшення', answer:['relieved'], explain:'**feel relieved**.' }
        ]
      },
      {
        title: 'Past continuous чи past simple?',
        intro: 'Обери правильну форму для розповіді.',
        items: [
          { type:'choice', q:'A few years ago, I ___ in New York City.', options:['was living','lived was'], answer:0, explain:'Фон → **was living**.' },
          { type:'choice', q:'I was sitting and reading when I ___ some shouting.', options:['heard','was hearing'], answer:0, explain:'Раптова подія → **heard**.' },
          { type:'choice', q:'All the other people ___ at the women.', options:['were looking','looked were'], answer:0, explain:'Фон → **were looking**.' },
          { type:'choice', q:'At that point I ___ a third woman trying to take a wallet.', options:['noticed','was noticing'], answer:0, explain:'Подія → **noticed**.' },
          { type:'choice', q:'The third woman walked over to me ___ and kicked me.', options:['angrily','angry'], answer:0, explain:'Прислівник → **angrily**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос, 1–2 хвилини на питання. Вживай key phrases з уроку.',
      questions: [
        'Do you like wildlife programmes? Why do people enjoy them?',
        'What would you do if you saw a snake in your bedroom: fight, flight or freeze?',
        'You\'re alone at a friend\'s house at night and someone knocks on the door. What do you do?',
        'A big dog is growling and coming towards you. What would you do?',
        'Someone on a train drops an empty can on the floor. Would you say something?',
        'Tell a story about a difficult or scary situation you were in. How did you feel?',
        'Have you ever seen a pickpocket or a thief? What happened?'
      ],
      phrases: [
        'That\'s a tricky one.',
        'I\'d like to say that I\'d …, but …',
        'I think that in real life I\'d hesitate.',
        'Oh, no question in my mind. I would definitely …',
        'How do you mean? / Why\'s that?',
        'Could you say more about that?',
        'And then what?'
      ]
    }
  },
  {
    level: 'B1+',
    lesson: '3A',
    title: "B1+ · 3A Working from home",
    rules: [
      {
        title: 'unless = if not',
        text: '**unless** означає **якщо не**. Після unless — **ствердне** речення (не подвійне заперечення).',
        examples: [
          '*Unless you hurry up, we\'re going to leave without you.* = *If you don\'t hurry up …*',
          '*Please don\'t park here **unless** you\'re a member of staff.*',
          '❌ *You\'ll be in trouble unless you don\'t stop.* → ✅ *… **if** you don\'t stop / **unless** you stop.*',
          'Кома — тільки коли unless стоїть на початку: *Unless she speaks slowly, I can\'t understand Liz.*'
        ]
      },
      {
        title: 'even if — навіть якщо',
        text: 'Для наголосу: ситуація **не зміниться** за жодних умов.',
        examples: [
          '***Even if** the company pays me twice as much, I\'m going to leave.*',
          '*I\'ll never speak to her again **even if** she says sorry.*'
        ]
      },
      {
        title: 'in case / in case of',
        text: '**in case + речення** — щоб бути готовим, якщо щось станеться. **in case of + іменник** — офіційно, «у разі».',
        examples: [
          '*Take your umbrella **in case** it rains.*',
          '*I\'ll make some sandwiches **just in case** we get hungry.*',
          '***In case of** fire, break the glass.* (іменник)',
          '❗ in case ≠ if: *Take a coat **in case** it gets cold* (бери завжди) vs *Take a coat **if** it gets cold* (тільки якщо похолодає).'
        ]
      },
      {
        title: 'Час після unless / even if / in case',
        text: 'Про теперішнє й майбутнє — **present simple** (не will). Про уявне — **past simple + would**.',
        examples: [
          '*I can\'t help you unless you **tell** me the problem.* ❌ *unless you\'ll tell*',
          '*Even if I **won** a million euros, I **wouldn\'t** change my job.*'
        ]
      },
      {
        title: 'Фрази про роботу',
        text: 'Запам\'ятай сталі вирази.',
        examples: [
          '**avoid distractions, keep to a routine, meet a deadline**',
          '**get a lot done, lose concentration, fall behind schedule**',
          '**deal with** a problem, **get it out of the way**'
        ]
      }
    ],
    sections: [
      {
        title: 'Лексика: work phrases',
        intro: 'Обери правильне слово.',
        items: [
          { type:'choice', q:'This homework is difficult. — Do it now and get it out of the ___.', options:['way','road','time'], answer:0, explain:'**get it out of the way** — розібратися й бути вільним.' },
          { type:'choice', q:'Great day! I got a lot ___ — I finished my essay and played tennis.', options:['made','done','finished'], answer:1, explain:'**get a lot done**.' },
          { type:'choice', q:'We\'re a bit late. We\'ve fallen ___ schedule by fifteen minutes.', options:['behind','under','after'], answer:0, explain:'**fall behind schedule**.' },
          { type:'choice', q:'My new job is hard, but I enjoy ___ with a challenge.', options:['dealing','doing','making'], answer:0, explain:'**deal with**.' },
          { type:'choice', q:'I always ___ to a routine: 6.00 get up, 6.30 swim.', options:['keep','hold','stay'], answer:0, explain:'**keep to a routine**.' },
          { type:'choice', q:'Please turn off the TV. I\'m trying to ___ distractions.', options:['avoid','lose','miss'], answer:0, explain:'**avoid distractions**.' },
          { type:'choice', q:'That music from next door is making me ___ concentration.', options:['lose','miss','fail'], answer:0, explain:'**lose concentration**.' },
          { type:'choice', q:'Only two days to finish the report! Do you think we\'ll ___ the deadline?', options:['meet','make','do'], answer:0, explain:'**meet a deadline**.' }
        ]
      },
      {
        title: 'Граматика: обери слово',
        intro: 'unless, if, even if, in case чи in case of?',
        items: [
          { type:'choice', q:'You\'ll be in trouble ___ you don\'t stop making all that noise.', options:['unless','if'], answer:1, explain:'Вже є don\'t → **if**.' },
          { type:'choice', q:'I\'m not going to the party ___ Denise asks me.', options:['in case','even if'], answer:1, explain:'Навіть якщо попросить → **even if**.' },
          { type:'choice', q:'___ a heart attack, follow these instructions.', options:['In case of','In case'], answer:0, explain:'Іменник → **In case of**.' },
          { type:'choice', q:'Shall I bring some spare socks ___ we get wet?', options:['in case','unless'], answer:0, explain:'Про всяк випадок → **in case**.' },
          { type:'choice', q:'I can\'t help you ___ you tell me what is wrong.', options:['in case','unless'], answer:1, explain:'Якщо не скажеш → **unless**.' },
          { type:'choice', q:'I wouldn\'t lend Kirk any money ___ he promised to give it back.', options:['even if','in case'], answer:0, explain:'**even if** — навіть якби.' },
          { type:'choice', q:'Nothing will change ___ the government changes its mind.', options:['unless','even if'], answer:0, explain:'Якщо не змінить → **unless**.' },
          { type:'choice', q:'___ a power cut, use the stairs.', options:['If','In case of'], answer:1, explain:'Іменник, офіційно → **In case of**.' },
          { type:'choice', q:'I can\'t help you unless you ___ me the problem.', options:['tell','\'ll tell'], answer:0, explain:'Після unless — present simple.' }
        ]
      },
      {
        title: 'Граматика: перефразуй',
        intro: 'Впиши одне слово або фразу.',
        items: [
          { type:'gap', q:'You need to read Max a story or he won\'t sleep. → Max won\'t go to sleep ___ you read him a story.', hint:'1 слово', answer:['unless'], explain:'**unless** = if not.' },
          { type:'gap', q:'It might rain, but we\'re going to have a picnic. → ___ it rains, we\'re going to have a picnic.', hint:'2 слова', answer:['Even if','even if'], explain:'**Even if**.' },
          { type:'gap', q:'If there\'s an emergency, push the red button. → ___ an emergency, push the red button.', hint:'3 слова', answer:['In case of','in case of'], explain:'**In case of** + іменник.' },
          { type:'gap', q:'I need to leave now. I might miss the last train. → I need to leave now ___ I miss the last train.', hint:'2 слова', answer:['in case'], explain:'**in case**.' },
          { type:'gap', q:'Sometimes I\'m in a bad mood, but I always smile. → I always try to smile ___ I\'m in a bad mood.', hint:'2 слова', answer:['even if'], explain:'**even if**.' },
          { type:'gap', q:'I always keep food at my desk ___ I get hungry.', hint:'2 слова', answer:['in case'], explain:'**in case**.' }
        ]
      },
      {
        title: 'Статті про письменників',
        intro: 'Обери відповідь за статтею.',
        items: [
          { type:'choice', q:'Hemingway began writing at ___, because no one was around to disturb him.', options:['6 a.m.','9 a.m.','noon'], answer:0, explain:'О **6 a.m.**' },
          { type:'choice', q:'Ian Fleming had a goal of ___ words per day.', options:['500','1,000','100'], answer:0, explain:'**500 words**.' },
          { type:'choice', q:'Zadie Smith uses internet-blocking software ___ she feels like reacting to messages.', options:['in case','unless','even if'], answer:0, explain:'**in case**.' },
          { type:'choice', q:'Maya Angelou used to ___ a hotel room to write.', options:['check into','check out','check up'], answer:0, explain:'**check into a hotel**.' },
          { type:'choice', q:'Bernardine Evaristo goes online to ___ the news.', options:['catch up on','keep up','get out of'], answer:0, explain:'**catch up on the news**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос, 1–2 хвилини на питання. Вживай unless / even if / in case і фрази з уроку.',
      questions: [
        'Do you work or study at home? What are the main challenges?',
        'Do you usually get a lot done in the morning?',
        'How do you feel when you fall behind schedule?',
        'Do you easily lose concentration? What steps do you take to avoid distractions?',
        'Are you good at meeting deadlines? Give an example.',
        'Which writer\'s routine is most like yours?',
        'What do you always take with you in case something happens?',
        'What would you never do, even if someone paid you a lot of money?'
      ],
      phrases: [
        'I keep to a routine and work from … to …',
        'I never switch off my phone in case …',
        'I can\'t work unless …',
        'Even if I\'m tired, I …',
        'I try to get difficult tasks out of the way first.',
        'I\'m (not) very good at meeting deadlines.'
      ]
    }
  },
  {
    level: 'B1+',
    lesson: '3B',
    title: "B1+ · 3B Gig work",
    rules: [
      {
        title: 'Необхідність: need to, be necessary / essential to',
        text: 'Коли головне — **дія**: *it\'s necessary / essential to + інфінітив*. **essential** — дуже важливо.',
        examples: [
          '*It\'s **necessary to have** a driving licence.*',
          '*It\'s **essential to take** her to hospital immediately.*',
          '*I **need to finish** this report by tomorrow.*',
          'Пасив: *This job **needs to be done** by tomorrow morning.*'
        ]
      },
      {
        title: 'Обов\'язок: have got to, be supposed to',
        text: '**have got to** = must / have to (розмовне, часто вимовляють *gotta*). **be supposed to** — так треба за правилом, але часто не роблять.',
        examples: [
          '*I**\'ve got to** get home by ten.*',
          '*I**\'m supposed to** wear a hat when I deliver food, but I don\'t.*',
          '*We **were supposed to** go straight home, but we didn\'t.*',
          'Минуле від have got to → **had to**: *This morning I **had to** get up at 4.30.*'
        ]
      },
      {
        title: 'Дозвіл: be allowed to, be permitted to',
        text: '**be (not) allowed to** — можна / не можна. **be permitted to** — те саме, але офіційніше.',
        examples: [
          '*Our children **are allowed to** play computer games at weekends.*',
          '*I**\'m not allowed to** go to bed after midnight.*',
          '*Office workers **are permitted to** wear casual clothes on Fridays.*'
        ]
      },
      {
        title: 'Вимова',
        text: 'Кінцеве **t / d** перед **t** майже зникає.',
        examples: [
          '*allowe(d) to, suppose(d) to, go(t) to, nee(d) to*'
        ]
      }
    ],
    sections: [
      {
        title: 'Лексика: робота',
        intro: 'Обери правильне слово.',
        items: [
          { type:'choice', q:'I\'d like to be my own ___. I don\'t want anyone telling me what to do.', options:['boss','manager','employer'], answer:0, explain:'**be my own boss**.' },
          { type:'choice', q:'For me it\'s good to have a ___ job. I like knowing what to expect.', options:['steady','temporary','gig'], answer:0, explain:'**steady job** — стабільна.' },
          { type:'choice', q:'Many opportunities are gig work rather than ___ contracts.', options:['permanent','temporary','short'], answer:0, explain:'**permanent contract**.' },
          { type:'choice', q:'Can you take ___ for finding work every week?', options:['responsibility','charge','care'], answer:0, explain:'**take responsibility for**.' },
          { type:'choice', q:'Can I handle the ups and ___ of gig work?', options:['downs','lows','falls'], answer:0, explain:'**ups and downs**.' },
          { type:'choice', q:'How do I avoid being ___ by an employer?', options:['exploited','employed','handled'], answer:0, explain:'**exploit** — експлуатувати.' },
          { type:'choice', q:'Is it fair to make people work ___ without extra pay?', options:['overtime','overwork','extra time'], answer:0, explain:'**work overtime**.' },
          { type:'choice', q:'What sort of ___ jobs are available in summer?', options:['short-term','long-term','steady'], answer:0, explain:'**short-term** — короткострокові.' }
        ]
      },
      {
        title: 'Граматика: обери правильний варіант',
        intro: 'Necessity, obligation or permission.',
        items: [
          { type:'choice', q:'I like it because you\'re ___ to choose when you work.', options:['allowed','allow','permitting'], answer:0, explain:'**be allowed to**.' },
          { type:'choice', q:'I feel as if I\'ve ___ to say yes to every offer.', options:['got','get','need'], answer:0, explain:'**have got to**.' },
          { type:'choice', q:'It\'s ___ to have savings for times like this.', options:['essential','supposed','allowed'], answer:0, explain:'**It\'s essential to …**' },
          { type:'choice', q:'People act like you\'re ___ to have a big goal in life.', options:['supposed','necessary','essential'], answer:0, explain:'**be supposed to** — так «треба».' },
          { type:'choice', q:'Something ___ to be done about the rights of gig workers.', options:['needs','is necessary','has got'], answer:0, explain:'**needs to be done**.' },
          { type:'choice', q:'Drivers are not ___ to drive more than eight hours without a break.', options:['permitted','supposed','got'], answer:0, explain:'**be permitted to** — офіційно.' },
          { type:'choice', q:'This morning I ___ get up at 4.30.', options:['had to','have got to','was allowed to'], answer:0, explain:'Минуле → **had to**.' },
          { type:'choice', q:'We ___ go straight home, but we went to a café.', options:['were supposed to','were allowed','had got to'], answer:0, explain:'Мали, але не зробили → **were supposed to**.' }
        ]
      },
      {
        title: 'Граматика: виправ помилку',
        intro: 'Впиши правильну форму.',
        items: [
          { type:'gap', q:'___ essential to print your name after your signature. (не Is essential)', hint:'2 слова', answer:['It is','It\'s','it is','it\'s'], explain:'Потрібен підмет: **It is essential …**' },
          { type:'gap', q:'The video doesn\'t need to be ___ until next Wednesday.', hint:'finish', answer:['finished'], explain:'**need to be + past participle**.' },
          { type:'gap', q:'Don\'t do that! You aren\'t supposed ___ the queue!', hint:'jump', answer:['to jump'], explain:'**be supposed + to do**.' },
          { type:'gap', q:'I\'ve ___ to make a real effort to stop eating chocolate.', hint:'1 слово', answer:['got'], explain:'**I\'ve got to**.' },
          { type:'gap', q:'Is it necessary ___ a uniform in your job?', hint:'wear', answer:['to wear'], explain:'**necessary + to do**.' },
          { type:'gap', q:'When does this report need to be ___ by?', hint:'finish', answer:['finished'], explain:'**need to be finished**.' }
        ]
      },
      {
        title: 'Правила групи в соцмережі',
        intro: 'Слова: necessary, permitted, supposed, essential, got, need.',
        items: [
          { type:'gap', q:'It is ___ to introduce yourself when you join this group.', hint:'1 слово', answer:['necessary','essential'], explain:'**It is necessary to …**' },
          { type:'gap', q:'People are not ___ to add others without contacting the administrator.', hint:'1 слово', answer:['permitted','allowed'], explain:'**not permitted to**.' },
          { type:'gap', q:'This is ___ to be a friendly group, so always be polite.', hint:'1 слово', answer:['supposed'], explain:'**is supposed to be**.' },
          { type:'gap', q:'Even if you are in a bad mood, it\'s ___ not to lose your temper.', hint:'1 слово', answer:['essential','necessary'], explain:'**it\'s essential not to …**' },
          { type:'gap', q:'If you see a message which could upset people, you\'ve ___ to say something.', hint:'1 слово', answer:['got'], explain:'**you\'ve got to**.' },
          { type:'gap', q:'Emojis are fine, but they don\'t ___ to be sent with every message!', hint:'1 слово', answer:['need'], explain:'**don\'t need to be sent**.' }
        ]
      },
      {
        title: 'Супровідний лист: знайди помилку',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'I know the city very well. I ___ here for three years now.', options:['have lived','live'], answer:0, explain:'Досі живу → **have lived / have been living**.' },
          { type:'choice', q:'I look forward to ___ my application.', options:['discussing','discuss'], answer:0, explain:'**look forward to + -ing**.' },
          { type:'choice', q:'Which spelling is correct?', options:['I believe','I beleive'], answer:0, explain:'**believe** — i перед e.' },
          { type:'choice', q:'Which spelling is correct?', options:['different','diferent'], answer:0, explain:'**different** — дві f.' },
          { type:'choice', q:'What do you write first in a cover email?', options:['the reason for writing','your questions','when you\'ll contact them'], answer:0, explain:'Спочатку — **мета листа**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос, 1–2 хвилини на питання. Вживай allowed to, supposed to, have got to, essential, necessary.',
      questions: [
        'Would you like to be your own boss? Why / why not?',
        'What are the advantages and disadvantages of gig work?',
        'Is gig work common where you live? What sort?',
        'Tell me two things you\'re not allowed to do at work or school.',
        'Tell me two things you\'ve got to do today.',
        'What are you supposed to do this week, but probably won\'t?',
        'Should people be allowed to work flexibly? Why?',
        'Do people work better if they are paid more?'
      ],
      phrases: [
        'I\'d (not) like to be my own boss because …',
        'At my school/work we\'re not allowed to …',
        'I\'ve got to … today.',
        'I\'m supposed to …, but …',
        'I think it\'s essential to …',
        'I agree up to a point, but don\'t you think that …?',
        'I\'m completely with you there.'
      ]
    }
  },
  {
    level: 'B1+',
    lesson: '3C',
    title: "B1+ · 3C Good question",
    rules: [
      {
        title: 'Риси характеру',
        text: 'Наголос: **CONfident, enTHUsiastic, FLEXible, indePENdent, proFESSional, reSPONsible, SENsitive, WILLing**.',
        examples: [
          '**confident** — впевнений, що зробиш добре',
          '**professional** — робить якісну роботу',
          '**willing** — готовий зробити, якщо попросять',
          '**responsible** — йому можна довіряти'
        ]
      },
      {
        title: 'Заперечні префікси: un-, in-, ir-',
        text: 'Префікс зазвичай **не наголошений**.',
        examples: [
          '**un-:** *unconfident, uncertain, unclear, unemployed, unenthusiastic, unfair, unhealthy, unlucky, unnecessary, unpopular, unprofessional, unwilling*',
          '**in-:** *inappropriate, inexpensive, inflexible, informal, insensitive, independent (від dependent)*',
          '**ir-** (перед r): *irregular, irresponsible*'
        ]
      },
      {
        title: 'Питання на співбесіді',
        text: 'Типові питання інтерв\'юера.',
        examples: [
          '*Tell me **a bit about yourself / your current job**.*',
          '*Why **are you interested in** this job / position?*',
          '*What **will you bring** to the company?*',
          '*Why **have you decided to leave** your current job?*',
          '*What questions do you **have for me** about the position?*'
        ]
      },
      {
        title: 'Як перепитати і як відповісти',
        text: 'Щоб точно зрозуміти питання, **перепитай**. Потім відповідай фразами кандидата.',
        examples: [
          '**Перепитати:** *Where should I start? / How do you mean? / Can I use an example from …? / Are you asking …? / What do you mean by …?*',
          '**Відповісти:** *I\'ve done some research about the company. / One of my main strengths is that I … / I think I have a lot to offer. / I think my colleagues would say (that) I … / It\'s important for me to …*'
        ]
      }
    ],
    sections: [
      {
        title: 'Лексика: риси характеру',
        intro: 'Обери слово.',
        items: [
          { type:'choice', q:'If you are ___, you are sure you can do something very well.', options:['confident','sensitive','willing'], answer:0, explain:'**confident**.' },
          { type:'choice', q:'If you are ___, you do very high-quality work.', options:['professional','flexible','independent'], answer:0, explain:'**professional**.' },
          { type:'choice', q:'If you are ___ to do something, you will do it if someone asks you.', options:['willing','responsible','confident'], answer:0, explain:'**willing**.' },
          { type:'choice', q:'If you are ___, people can trust you.', options:['responsible','enthusiastic','sensitive'], answer:0, explain:'**responsible**.' },
          { type:'choice', q:'I like to do things on my own. I\'m very ___.', options:['independent','flexible','willing'], answer:0, explain:'**independent**.' },
          { type:'choice', q:'I get emotional when people give me negative feedback. I\'m too ___.', options:['sensitive','sensible','confident'], answer:0, explain:'**sensitive** — чутливий (sensible — розсудливий).' },
          { type:'choice', q:'I don\'t like change. I\'m not very ___.', options:['flexible','enthusiastic','professional'], answer:0, explain:'**flexible**.' },
          { type:'choice', q:'I get very excited about new ideas. I\'m ___.', options:['enthusiastic','independent','responsible'], answer:0, explain:'**enthusiastic**.' }
        ]
      },
      {
        title: 'Лексика: заперечні префікси',
        intro: 'Впиши прикметник із префіксом un-, in- або ir-.',
        items: [
          { type:'gap', q:'He doesn\'t want to do it. He\'s ___ to do it.', hint:'willing', answer:['unwilling'], explain:'**unwilling**.' },
          { type:'gap', q:'I don\'t have any work at the moment. I\'m ___.', hint:'employed', answer:['unemployed'], explain:'**unemployed**.' },
          { type:'gap', q:'That wasn\'t the right thing to say. It was totally ___.', hint:'appropriate', answer:['inappropriate'], explain:'**inappropriate**.' },
          { type:'gap', q:'You don\'t handle change well. You\'re really ___.', hint:'flexible', answer:['inflexible'], explain:'**inflexible**.' },
          { type:'gap', q:'You didn\'t need to do that. It was ___.', hint:'necessary', answer:['unnecessary'], explain:'**unnecessary** — дві n.' },
          { type:'gap', q:'Gorgeous weather all summer except on your wedding day. That\'s a bit ___.', hint:'lucky', answer:['unlucky'], explain:'**unlucky**.' },
          { type:'gap', q:'There\'s no need to dress up. You can wear ___ clothes.', hint:'formal', answer:['informal'], explain:'**informal**.' },
          { type:'gap', q:'They left their young kids home alone. That\'s completely ___.', hint:'responsible', answer:['irresponsible'], explain:'**ir-** перед r.' },
          { type:'gap', q:'I\'m not sure what will happen next year. I\'m ___ about my future.', hint:'certain', answer:['uncertain'], explain:'**uncertain**.' }
        ]
      },
      {
        title: 'Співбесіда: фрази',
        intro: 'Обери правильне слово.',
        items: [
          { type:'choice', q:'So, tell me a ___ about yourself.', options:['bit','piece','few'], answer:0, explain:'**Tell me a bit about yourself.**' },
          { type:'choice', q:'Oh, erm, where ___ I start?', options:['should','would','do'], answer:0, explain:'**Where should I start?**' },
          { type:'choice', q:'Why are you ___ in this job?', options:['interested','interesting','interest'], answer:0, explain:'**interested in**.' },
          { type:'choice', q:'I\'ve ___ some research about the company.', options:['done','made','had'], answer:0, explain:'**do research**.' },
          { type:'choice', q:'I think I have a lot to ___.', options:['offer','give','bring'], answer:0, explain:'**I have a lot to offer.**' },
          { type:'choice', q:'What will you ___ to the company?', options:['bring','take','offer at'], answer:0, explain:'**bring to the company**.' },
          { type:'choice', q:'One of my main ___ is that I have a problem-solving mind.', options:['strengths','strongs','powers'], answer:0, explain:'**strengths**.' },
          { type:'choice', q:'— What work have you done in this area? — How do you ___?', options:['mean','say','think'], answer:0, explain:'**How do you mean?**' },
          { type:'choice', q:'My colleagues would ___ that I\'m flexible.', options:['say','tell','speak'], answer:0, explain:'**would say (that)**.' }
        ]
      },
      {
        title: 'Склади речення',
        intro: 'Впиши пропущене слово.',
        items: [
          { type:'gap', q:'One of my main strengths ___ that I am very flexible.', hint:'1 слово', answer:['is'], explain:'*One of my main strengths **is** that …*' },
          { type:'gap', q:'It\'s important ___ me to have new challenges.', hint:'1 слово', answer:['for'], explain:'**important for me**.' },
          { type:'gap', q:'Tell me a bit ___ your current position.', hint:'1 слово', answer:['about'], explain:'**about**.' },
          { type:'gap', q:'Why have you decided ___ leave your current job?', hint:'1 слово', answer:['to'], explain:'**decide to do**.' },
          { type:'gap', q:'Please take a ___.', hint:'сідайте', answer:['seat'], explain:'**Please take a seat.**' },
          { type:'gap', q:'Do you have any questions for me ___ the company?', hint:'1 слово', answer:['about'], explain:'**questions about**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Уяви, що ти на співбесіді. Відповідай уголос. Перед відповіддю перепитай (How do you mean? / Are you asking …?).',
      questions: [
        'Tell me a bit about yourself.',
        'Why are you interested in this job?',
        'What are your main strengths?',
        'What\'s your biggest weakness?',
        'How would a colleague or classmate describe you?',
        'Tell me about a time that you learnt from a mistake.',
        'How well do you deal with stressful situations?',
        'What are your long-term goals?'
      ],
      phrases: [
        'Where should I start?',
        'How do you mean?',
        'Are you asking …?',
        'I\'ve done some research about the company.',
        'One of my main strengths is that I …',
        'I think I have a lot to offer.',
        'I think my colleagues would say (that) I …'
      ]
    }
  },
  {
    level: 'B1+',
    lesson: '3D',
    title: "B1+ · 3D This or that?",
    rules: [
      {
        title: 'would rather + інфінітив без to',
        text: 'Про загальні вподобання, конкретну ситуацію чи уявну. Порівняння — **than**. Заперечення — **would rather not**.',
        examples: [
          '*Zayan **would rather cook** with electricity **than** with gas.*',
          '*I**\'d rather pay** by phone, if that\'s all right.*',
          '*I**\'d rather be** happy than rich.*',
          '*I**\'d rather not answer** that question.* ❌ *I wouldn\'t rather*',
          'Сильніше: *We\'d **much / far rather** go skiing than surfing.*'
        ]
      },
      {
        title: 'prefer … to … (загалом)',
        text: '**prefer + іменник / -ing + to**.',
        examples: [
          '*I **prefer** cats **to** dogs.*',
          '*He **prefers working** alone **to working** with others.*',
          '*I **much / definitely prefer** playing tennis **to** watching it.*'
        ]
      },
      {
        title: 'would prefer + to + інфінітив (конкретно / уявно)',
        text: 'Заперечення — **would prefer not to**.',
        examples: [
          '*I**\'d prefer to get** a takeaway tonight.*',
          '*Would you prefer **to live** in the Arctic or the Sahara?*',
          '*I**\'d prefer not to meet** today.*'
        ]
      },
      {
        title: 'would go for = обрав би',
        text: 'Розмовно, щоб сказати, що обираєш.',
        examples: [
          '*Which would you rather be, a teacher or a doctor? — I**\'d go for** a teacher.*',
          '*If I had to choose, I would say …* / *It just suits me more.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: обери форму',
        intro: 'rather, prefer, go for.',
        items: [
          { type:'choice', q:'I\'d ___ be a journalist.', options:['rather','prefer'], answer:0, explain:'**I\'d rather + інфінітив без to**.' },
          { type:'choice', q:'I ___ rather be a teacher than a chef.', options:['would','will','do'], answer:0, explain:'**I would (I\'d) rather**.' },
          { type:'choice', q:'I\'d prefer ___ a farmer.', options:['to be','be'], answer:0, explain:'**would prefer to + інфінітив**.' },
          { type:'choice', q:'I\'d definitely ___ an author.', options:['go for','be for'], answer:0, explain:'**go for** = обрати.' },
          { type:'choice', q:'I prefer hot weather ___ cold weather.', options:['to','than'], answer:0, explain:'**prefer A to B**.' },
          { type:'choice', q:'I prefer ___ to eating out.', options:['cooking','cook'], answer:0, explain:'**prefer + -ing**.' },
          { type:'choice', q:'I ___ have any milk, thanks.', options:['\'d rather not','wouldn\'t rather'], answer:0, explain:'**I\'d rather not**.' },
          { type:'choice', q:'Would you rather ___ inside or outside?', options:['sit','to sit'], answer:0, explain:'**would rather + sit**.' },
          { type:'choice', q:'We\'d prefer ___ outside.', options:['to be','being'], answer:0, explain:'**would prefer to be**.' },
          { type:'choice', q:'I\'d ___ sit in the sun, if that\'s OK.', options:['far rather','rather far'], answer:0, explain:'**far rather**.' }
        ]
      },
      {
        title: 'Граматика: перефразуй',
        intro: 'Впиши пропущені слова.',
        items: [
          { type:'gap', q:'I don\'t want to talk about it right now. → I\'d prefer ___ talk about it right now.', hint:'2 слова', answer:['not to'], explain:'**would prefer not to**.' },
          { type:'gap', q:'Hu Min likes walking more than running. → Hu Min prefers walking ___ running.', hint:'1 слово', answer:['to'], explain:'**prefer A to B**.' },
          { type:'gap', q:'We\'d rather not miss our deadline. → We\'d prefer ___ to miss our deadline.', hint:'1 слово', answer:['not'], explain:'**prefer not to**.' },
          { type:'gap', q:'I\'d prefer to avoid an argument. → I\'d rather ___ an argument.', hint:'avoid', answer:['avoid'], explain:'**rather + avoid** (без to).' },
          { type:'gap', q:'We don\'t feel like queueing. → We\'d ___ not queue.', hint:'1 слово', answer:['rather'], explain:'**We\'d rather not queue.**' },
          { type:'gap', q:'I\'d much rather drive ___ be a passenger.', hint:'1 слово', answer:['than'], explain:'**rather … than**.' }
        ]
      },
      {
        title: 'Лексика: професії',
        intro: 'Обери професію.',
        items: [
          { type:'choice', q:'Someone who studies the stars and planets is an ___.', options:['astronomer','astronaut','astrologer'], answer:0, explain:'**astronomer**.' },
          { type:'choice', q:'Someone who travels into space is an ___.', options:['astronaut','astronomer','engineer'], answer:0, explain:'**astronaut**.' },
          { type:'choice', q:'Call an ___ — the lights aren\'t working.', options:['electrician','engineer','lawyer'], answer:0, explain:'**electrician**.' },
          { type:'choice', q:'She works in court. She\'s a ___.', options:['lawyer','politician','journalist'], answer:0, explain:'**lawyer**.' },
          { type:'choice', q:'He writes news articles. He\'s a ___.', options:['journalist','author','designer'], answer:0, explain:'**journalist**.' }
        ]
      },
      {
        title: 'Key phrases',
        intro: 'Доповни фразу.',
        items: [
          { type:'gap', q:'Dogs or cats? Hmm, if I had to ___, I would say dogs.', hint:'1 слово', answer:['choose'], explain:'**If I had to choose …**' },
          { type:'gap', q:'I love the countryside. It just ___ me more.', hint:'1 слово', answer:['suits'], explain:'**It just suits me more.**' },
          { type:'gap', q:'I just prefer vanilla. I can\'t really ___ why.', hint:'1 слово', answer:['explain'], explain:'**I can\'t really explain why.**' },
          { type:'gap', q:'I\'ve always ___ to be a vet.', hint:'1 слово', answer:['wanted'], explain:'**I\'ve always wanted to …**' },
          { type:'gap', q:'I can\'t drive, so I\'m always the passenger. I wish I ___ that choice.', hint:'1 слово', answer:['had'], explain:'**I wish I had that choice.**' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай на «This or That?» питання уголос і пояснюй чому. Вживай would rather, would prefer, prefer … to, go for.',
      questions: [
        'What did you want to be when you were growing up?',
        'Which would you rather be, a teacher or a chef? Why?',
        'An actor or a journalist?',
        'A farmer or a politician?',
        'City or country? Where would you rather live?',
        'Mountain or beach holiday?',
        'Driver or passenger — which do you prefer?',
        'Would you prefer to work alone or in a team?'
      ],
      phrases: [
        'I\'d much rather … than …',
        'I\'d prefer to …',
        'I prefer … to …',
        'I\'d go for …',
        'If I had to choose, I would say …',
        'It just suits me more.',
        'I can\'t really explain why.'
      ]
    }
  },
  {
    level: 'B1+',
    lesson: '4A',
    title: "B1+ · 4A Hoax!",
    rules: [
      {
        title: 'was / were going to — план, який не здійснився',
        text: '**was/were going to + інфінітив** — збиралися, але не зробили.',
        examples: [
          '*I **was going to call** you, but I was too busy.*',
          '*They **were going to visit** the museum, but it was closed.*',
          'Заперечення: *wasn\'t / weren\'t going to*.'
        ]
      },
      {
        title: 'planned / hoped / meant / intended to',
        text: 'Схоже значення. **meant to** — частіше у simple; **didn\'t mean to** — зробив випадково. **intend to** — офіційніше, часто про причину.',
        examples: [
          '*I **planned to visit** last week, but I couldn\'t.* / *I **was planning to** take you to the café.*',
          '*I **was hoping to** meet your father, but he wasn\'t there.*',
          '*I **meant to** introduce you to Xavier, but he left early.*',
          '*Sorry — I crashed the car! I **didn\'t mean to**!*',
          '*He bought the ring because he **intended to** ask her to marry him.*'
        ]
      },
      {
        title: 'Прогнози в минулому',
        text: '**thought + would** — думали, що станеться. **was(n\'t) expecting to** — (не) очікували.',
        examples: [
          '*They **thought they\'d have** a better chance if they were American.*',
          '*I brought you because I **thought it would be** nice to meet my parents.*',
          '*They **weren\'t expecting to become** superstars.*'
        ]
      },
      {
        title: 'Правда і брехня',
        text: 'Ключові слова уроку. Німі літери: **s(c)heme, dou(b)t, si(g)n, ans(w)er, wou(l)d, lis(t)en**.',
        examples: [
          '**deceive** sb — змусити повірити в неправду',
          '**pretend** — поводитися так, ніби щось правда',
          '**make up** a story — вигадати',
          '**come clean** — зізнатися',
          '**live a lie** — приховувати правду про своє життя'
        ]
      }
    ],
    sections: [
      {
        title: 'Лексика: truth and lies',
        intro: 'Обери правильне слово.',
        items: [
          { type:'choice', q:'They managed to ___ everyone — fans, musicians and the record industry.', options:['deceive','doubt','pretend'], answer:0, explain:'**deceive** — обманути.' },
          { type:'choice', q:'They decided to ___ to be rappers from California.', options:['pretend','deceive','make up'], answer:0, explain:'**pretend to be**.' },
          { type:'choice', q:'His girlfriend was one of the few people who found out about their ___.', options:['scheme','truth','doubt'], answer:0, explain:'**scheme** — задум.' },
          { type:'choice', q:'She never ___ that he was who he said he was.', options:['doubted','deceived','pretended'], answer:0, explain:'**doubt** — сумніватися.' },
          { type:'choice', q:'They made ___ all kinds of stories about themselves.', options:['up','out','off'], answer:0, explain:'**make up** — вигадати.' },
          { type:'choice', q:'Eventually, the pair decided to come ___.', options:['clean','true','honest'], answer:0, explain:'**come clean** — зізнатися.' },
          { type:'choice', q:'To become successful, they would need to live a ___.', options:['lie','hoax','fake'], answer:0, explain:'**live a lie**.' },
          { type:'choice', q:'The opposite of "tell a lie" is "tell the ___".', options:['truth','true','fact'], answer:0, explain:'**tell the truth**.' }
        ]
      },
      {
        title: 'Граматика: past plans',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'They didn\'t ___ live a lie for so long.', options:['mean to','meant to','mean'], answer:0, explain:'Після didn\'t — **mean to**.' },
          { type:'choice', q:'He thought ___ possible to deceive everyone.', options:['it would be','it will be','there would be'], answer:0, explain:'**thought it would be**.' },
          { type:'choice', q:'He ___ to become rich and famous, but it all went wrong.', options:['was planning','was planned','plans'], answer:0, explain:'**was planning to**.' },
          { type:'choice', q:'They ___ pretend to be other people.', options:['were going to','were going','were to be'], answer:0, explain:'**were going to + інфінітив**.' },
          { type:'choice', q:'I ___ meet my deadline, but I couldn\'t cope.', options:['was expecting to','was expected','am expecting to'], answer:0, explain:'**was expecting to**.' },
          { type:'choice', q:'The manager ___ offer me a permanent contract.', options:['intended to','was intend to','intended'], answer:0, explain:'**intended to**.' },
          { type:'choice', q:'We were ___ get stuck in traffic again.', options:['hoping not to','hoping that not to','not hoping'], answer:0, explain:'**hoping not to**.' },
          { type:'choice', q:'She ___ to be rude. It was an accident.', options:['didn\'t intend','intend not','wasn\'t intended'], answer:0, explain:'**didn\'t intend to**.' }
        ]
      },
      {
        title: 'Граматика: was / were going to',
        intro: 'Впиши was / were going to + дієслово.',
        items: [
          { type:'gap', q:'We ___ a film at the cinema, but there were no tickets left.', hint:'watch', answer:['were going to watch'], explain:'**were going to watch**.' },
          { type:'gap', q:'I ___ my jeans, but my friend told me to dress formally.', hint:'wear', answer:['was going to wear'], explain:'**was going to wear**.' },
          { type:'gap', q:'My mother ___ me this weekend, but she was too busy.', hint:'visit', answer:['was going to visit'], explain:'**was going to visit**.' },
          { type:'gap', q:'I ___ you the information by text, but you already have it.', hint:'send', answer:['was going to send'], explain:'**was going to send**.' },
          { type:'gap', q:'They ___ up an excuse, but in the end they came clean.', hint:'make', answer:['were going to make'], explain:'**were going to make up**.' }
        ]
      },
      {
        title: 'Доповни речення',
        intro: 'Впиши одне слово.',
        items: [
          { type:'gap', q:'Sorry. I didn\'t mean ___ break your watch.', hint:'1 слово', answer:['to'], explain:'**mean to**.' },
          { type:'gap', q:'We thought it ___ be a good idea to buy tickets in advance.', hint:'1 слово', answer:['would'], explain:'**thought it would be**.' },
          { type:'gap', q:'They weren\'t ___ to wait six hours at the airport.', hint:'1 слово', answer:['expecting'], explain:'**weren\'t expecting to**.' },
          { type:'gap', q:'Things didn\'t work ___ as they\'d intended.', hint:'1 слово', answer:['out'], explain:'**work out** — вдатися.' },
          { type:'gap', q:'Things had got out of ___ once they became successful.', hint:'1 слово', answer:['control'], explain:'**get out of control**.' },
          { type:'gap', q:'She found it hard to keep ___ the lie.', hint:'1 слово', answer:['up'], explain:'**keep up the lie**.' }
        ]
      },
      {
        title: 'Історії про обман',
        intro: 'Обери правильну відповідь.',
        items: [
          { type:'choice', q:'Gavin and Billy pretended to be rappers from ___.', options:['California','Scotland','London'], answer:0, explain:'З **California** (насправді з Шотландії).' },
          { type:'choice', q:'The Shed at Dulwich was actually a journalist\'s ___.', options:['garden shed','kitchen','flat'], answer:0, explain:'**garden shed** — садовий сарай.' },
          { type:'choice', q:'The restaurant was always fully ___ months in advance.', options:['booked','taken','closed'], answer:0, explain:'**fully booked**.' },
          { type:'choice', q:'Butler wanted to ___ how ratings websites can\'t be trusted.', options:['expose','deceive','pretend'], answer:0, explain:'**expose** — викрити.' },
          { type:'choice', q:'Anna Sorokin used ___ bank documents.', options:['fake','real','outstanding'], answer:0, explain:'**fake** — підроблені.' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос, 1–2 хвилини на питання. Вживай was going to, meant to, thought it would, wasn\'t expecting to.',
      questions: [
        'Do you know of any hoaxes? Why do you think people create them?',
        'What do you think of Gavin and Billy? Was it bad or just funny?',
        'Retell the story of The Shed at Dulwich or Anna Sorokin.',
        'When you were a child, what did you plan to be? What happened?',
        'Years ago, what did you think you would do by now?',
        'When you started learning English, what weren\'t you expecting?',
        'What did you intend to do last year, but didn\'t?',
        'Have you ever made up a story or an excuse? What happened?'
      ],
      phrases: [
        'When I was a child, I planned to …, but …',
        'Years ago I thought I would …, but of course …',
        'I wasn\'t expecting to …',
        'I was going to …, but …',
        'The interesting / funny thing was …',
        'In the end, they came clean.'
      ]
    }
  },
  {
    level: 'B1+',
    lesson: '4B',
    title: "B1+ · 4B Documentary",
    rules: [
      {
        title: 'Непрямі питання (indirect questions)',
        text: 'Щоб звучати ввічливіше: **Could you tell me … / Can I ask … / Do you know …** + **прямий порядок слів** (без do/does/did).',
        examples: [
          'Пряме: *Where **do I have** to go?*',
          'Непряме: *Could you tell me where **I have** to go?* ❌ *where do I have to go*',
          '*Do you know where **we can** find this film?*',
          'Питання так/ні → **if / whether**: *Can I ask **if** you have ever seen one?*'
        ]
      },
      {
        title: 'Заперечні питання (negative questions)',
        text: 'Щоб **перевірити** те, що, як нам здається, ми знаємо, показати **здивування** або **переконати**.',
        examples: [
          '***Wasn\'t** it an Oscar winner?* (думаю, що так)',
          '***Isn\'t** it time to go?* (здивування)',
          '***Don\'t you think** we should take a taxi?* (переконую)',
          'Ввічливо: ***Wouldn\'t you like** a drink?*',
          'Інтонація в таких питаннях починається **високо**.'
        ]
      },
      {
        title: 'Прикметники про фільми',
        text: 'Як описати фільм.',
        examples: [
          '**extraordinary** — дуже незвичайний; **dramatic** — захопливий',
          '**intelligent** — змушує думати; **enjoyable** — приємний',
          '**disappointing** — гірший, ніж очікував; **slow** — нудний',
          '**powerful** — справляє сильне враження; **shocking** — шокує (погано)'
        ]
      },
      {
        title: 'Рецензія на фільм',
        text: 'План: вступ (режисер, рік) → сюжет → твоя думка (акторська гра, сюжет, музика) → висновок. Прислівники описують, **як** щось роблять.',
        examples: [
          '*We watch the Kims **cleverly** deceive the Parks.*',
          '*The footage of the mountains is **wonderfully** shot.*',
          '*The film starts very **dramatically**.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Лексика: прикметники',
        intro: 'Обери слово.',
        items: [
          { type:'choice', q:'There was so much action at the end — it was very ___.', options:['dramatic','intelligent','slow'], answer:0, explain:'**dramatic**.' },
          { type:'choice', q:'It\'ll change how you think about food forever. It has a very ___ message.', options:['powerful','disappointing','enjoyable'], answer:0, explain:'**powerful** — сильне.' },
          { type:'choice', q:'The idea is amazing, but nothing happens for an hour. It was a bit ___.', options:['slow','enjoyable','intelligent'], answer:0, explain:'**slow**.' },
          { type:'choice', q:'The ideas are really clever. It\'s a very ___ documentary.', options:['intelligent','shocking','slow'], answer:0, explain:'**intelligent**.' },
          { type:'choice', q:'I expected more. It was a bit ___.', options:['disappointing','extraordinary','dramatic'], answer:0, explain:'**disappointing**.' },
          { type:'choice', q:'The conditions people live in are ___ — surprising in a bad way.', options:['shocking','enjoyable','intelligent'], answer:0, explain:'**shocking**.' },
          { type:'choice', q:'It\'s the ___ story of a diver who makes friends with an octopus.', options:['extraordinary','disappointing','slow'], answer:0, explain:'**extraordinary** — дуже незвичайна.' }
        ]
      },
      {
        title: 'Лексика: зйомки фільму',
        intro: 'Слова: script, footage, location, star, shoot, soundtrack, edit, film-maker.',
        items: [
          { type:'gap', q:'Write down your idea and write a short ___.', hint:'сценарій', answer:['script'], explain:'**script**.' },
          { type:'gap', q:'Choose a ___ — the place where you would like to film.', hint:'1 слово', answer:['location'], explain:'**location**.' },
          { type:'gap', q:'Decide who is going to ___ in your film.', hint:'1 слово', answer:['star'], explain:'**star in**.' },
          { type:'gap', q:'___ more film than you need. You can always cut it later.', hint:'знімай', answer:['Shoot','shoot'], explain:'**shoot** — знімати.' },
          { type:'gap', q:'Look through all the ___ before you start editing.', hint:'відзняте', answer:['footage'], explain:'**footage**.' },
          { type:'gap', q:'You can always ___ the film later.', hint:'монтувати', answer:['edit'], explain:'**edit**.' },
          { type:'gap', q:'Do you want to add a ___ with music?', hint:'1 слово', answer:['soundtrack'], explain:'**soundtrack**.' },
          { type:'gap', q:'Someone who makes films is a ___.', hint:'1 слово', answer:['film-maker','filmmaker'], explain:'**film-maker**.' }
        ]
      },
      {
        title: 'Граматика: непрямі та заперечні питання',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'Do you know who ___?', options:['the film-maker is','is the film-maker'], answer:0, explain:'Прямий порядок: **the film-maker is**.' },
          { type:'choice', q:'___ a documentary recently about the Arctic?', options:['Didn\'t he make','Didn\'t he made'], answer:0, explain:'Після didn\'t — інфінітив.' },
          { type:'choice', q:'___ that we should do something about the problem?', options:['Don\'t you think','You don\'t think'], answer:0, explain:'**Don\'t you think …?**' },
          { type:'choice', q:'Can you tell me where ___ a taxi rank?', options:['I can find','can I find'], answer:0, explain:'**where I can find**.' },
          { type:'choice', q:'Do you know how expensive ___?', options:['this is','is this'], answer:0, explain:'**how expensive this is**.' },
          { type:'choice', q:'Could you tell us what ___ of the documentary?', options:['you thought','did you think'], answer:0, explain:'**what you thought**.' },
          { type:'choice', q:'___ she an orphan?', options:['Wasn\'t','Didn\'t'], answer:0, explain:'З прикметником/іменником — **Wasn\'t**.' },
          { type:'choice', q:'Later, ___ she have a husband who discouraged her?', options:['didn\'t','wasn\'t'], answer:0, explain:'З дієсловом have — **didn\'t**.' },
          { type:'choice', q:'___ agree that more women are making documentaries?', options:['Wouldn\'t you','Do you would'], answer:0, explain:'**Wouldn\'t you agree …?**' }
        ]
      },
      {
        title: 'Граматика: перефразуй',
        intro: 'Зроби непряме питання. Впиши пропущену частину.',
        items: [
          { type:'gap', q:'What time does it start? → Can you tell me what time ___?', hint:'2 слова', answer:['it starts'], explain:'**what time it starts**.' },
          { type:'gap', q:'What\'s the problem? → Do you know what the problem ___?', hint:'1 слово', answer:['is'], explain:'**what the problem is**.' },
          { type:'gap', q:'Have you ever seen one before? → Can I ask ___ you have ever seen one before?', hint:'1 слово', answer:['if','whether'], explain:'Так/ні → **if / whether**.' },
          { type:'gap', q:'What do you think of the idea? → Could you tell me what you ___ of the idea?', hint:'1 слово', answer:['think'], explain:'**what you think**.' },
          { type:'gap', q:'Where can we find this film? → Do you know where we ___ find this film?', hint:'1 слово', answer:['can'], explain:'**where we can find**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос. Вживай прикметники з уроку, непрямі й заперечні питання.',
      questions: [
        'Do you like watching documentaries? Which types?',
        'What\'s your favourite documentary or film? Could you tell me what it\'s about?',
        'Tell me about a film you found disappointing. Why?',
        'Describe a powerful or shocking film you have seen.',
        'Are documentaries a good way to learn about the world? Why?',
        'Pitch an idea for a documentary: what is it about, where will you film it?',
        'Don\'t you think social media is changing documentaries?'
      ],
      phrases: [
        'Could you tell me what … is about?',
        'Do you know where I can …?',
        'Can I ask what you think of …?',
        'Wasn\'t it the film that …?',
        'Don\'t you think …?',
        'I found it really powerful / a bit disappointing.',
        'Wouldn\'t it be good to film a documentary about …?'
      ]
    }
  },
  {
    level: 'B1+',
    lesson: '4C',
    title: "B1+ · 4C News",
    rules: [
      {
        title: 'Почати розмову про новину',
        text: 'Фрази, щоб почати.',
        examples: [
          '***Have you heard about / seen** … ?*',
          '***Did you hear the news about** … ?*',
          '***Are you following the news / story about** … ?*'
        ]
      },
      {
        title: 'Переказати новину коротко',
        text: 'Наголос: **BAsically, apPArently**.',
        examples: [
          '*So, **basically, what happened was** …*',
          '*I **can\'t remember the details, but basically** …*',
          '***It seems / appears** (that) …*',
          '***Apparently**, …*'
        ]
      },
      {
        title: 'Де бачив / реакція',
        text: 'Звідки дізнався і як реагувати.',
        examples: [
          '*I saw it **on the news / on TV**. It\'s **on all the news channels**. It\'s **all over the news**. It\'s **received a lot of coverage**.*',
          '*Really? **I had no idea.** / **I can hardly believe it.***',
          '*Oh no! **That\'s terrible / awful / really funny!** / **That sounds scary.** / **That\'s a relief.***'
        ]
      },
      {
        title: 'Новинні слова',
        text: 'Короткі слова із заголовків.',
        examples: [
          '**march / protest** — марш / протест; **strike** — страйк',
          '**quit** — піти з посади; **arrest** — заарештувати; **scandal** — скандал',
          '**escape** — втекти; **rescue** — врятувати; **go viral** — стати вірусним'
        ]
      }
    ],
    sections: [
      {
        title: 'Лексика: заголовки',
        intro: 'Обери слово.',
        items: [
          { type:'choice', q:'If a politician ___ because of a scandal, it\'ll make the front pages.', options:['quits','arrests','escapes'], answer:0, explain:'**quit** — піти з посади.' },
          { type:'choice', q:'If a politician quits because of a ___, it\'s news.', options:['scandal','strike','march'], answer:0, explain:'**scandal**.' },
          { type:'choice', q:'Celebrities behaving well isn\'t news, but if they get ___, it is.', options:['arrested','rescued','quit'], answer:0, explain:'**get arrested**.' },
          { type:'choice', q:'Animals are popular, especially if they get ___.', options:['rescued','escaped','arrested'], answer:0, explain:'**get rescued**.' },
          { type:'choice', q:'A cow ___ and ran down a New York street.', options:['escaped','quit','rescued'], answer:0, explain:'**escaped**.' },
          { type:'choice', q:'Activists weren\'t allowed to ___ through the streets.', options:['march','strike','escape'], answer:0, explain:'**march**.' },
          { type:'choice', q:'They left 10,000 shoes as a ___.', options:['protest','strike','scandal'], answer:0, explain:'**as a protest**.' },
          { type:'choice', q:'The actors refused to work. They went on ___.', options:['strike','protest','march'], answer:0, explain:'**go on strike**.' }
        ]
      },
      {
        title: 'Фрази: обери правильне слово',
        intro: 'Talking about the news.',
        items: [
          { type:'choice', q:'Did you hear the ___ about the woman whose taxi drove into a canal?', options:['news','new'], answer:0, explain:'**the news** (завжди з s).' },
          { type:'choice', q:'No, what ___?', options:['happened','happens'], answer:0, explain:'**What happened?**' },
          { type:'choice', q:'So, ___, what happened was the driver was following his sat-nav.', options:['basically','awfully'], answer:0, explain:'**basically**.' },
          { type:'choice', q:'Oh no! That sounds ___.', options:['scary','scared'], answer:0, explain:'**That sounds scary.**' },
          { type:'choice', q:'They both escaped unhurt. — That\'s a ___.', options:['relief','shame'], answer:0, explain:'**That\'s a relief.**' },
          { type:'choice', q:'Are you ___ the story about the painting in South Korea?', options:['following','hearing'], answer:0, explain:'**Are you following …?**' },
          { type:'choice', q:'It\'s on all the news ___.', options:['channels','coverage'], answer:0, explain:'**news channels**.' },
          { type:'choice', q:'I can\'t remember all the ___, but basically …', options:['details','news'], answer:0, explain:'**the details**.' },
          { type:'choice', q:'Oh no. I can hardly ___ it.', options:['believe','read'], answer:0, explain:'**I can hardly believe it.**' }
        ]
      },
      {
        title: 'Виправ помилку',
        intro: 'Впиши правильне слово.',
        items: [
          { type:'gap', q:'Have you ___ about the student protest? (не listened)', hint:'1 слово', answer:['heard'], explain:'**Have you heard about …?**' },
          { type:'gap', q:'Yes, it\'s received a lot of ___. (не cover)', hint:'1 слово', answer:['coverage'], explain:'**coverage**.' },
          { type:'gap', q:'Yes, it\'s all ___ the news. (не on)', hint:'1 слово', answer:['over'], explain:'**all over the news**.' },
          { type:'gap', q:'So, ___, what happened was a cat got stuck on the roof. (не basic)', hint:'1 слово', answer:['basically'], explain:'**basically**.' },
          { type:'gap', q:'Oh no! That\'s ___! (не awfully)', hint:'1 слово', answer:['awful','terrible'], explain:'Після That\'s — прикметник.' },
          { type:'gap', q:'___, the singer Katie has quit the band. (не Apparent)', hint:'1 слово', answer:['Apparently','apparently'], explain:'**Apparently**.' },
          { type:'gap', q:'It ___ that a tiger escaped from the zoo. (не seem)', hint:'1 слово', answer:['seems','appears'], explain:'**It seems that …**' },
          { type:'gap', q:'That ___ scary. (не sound)', hint:'1 слово', answer:['sounds'], explain:'**That sounds scary.**' }
        ]
      }
    ],
    speaking: {
      intro: 'Розкажи новину уголос, як другові: почни розмову, переказай коротко, скажи, де бачив. Потім відреагуй на уявну новину.',
      questions: [
        'Do you watch or listen to the news regularly? Where do you get your news?',
        'What are the latest news stories in your country or city?',
        'Tell me about a funny or cute news story that went viral.',
        'Tell me about a current sports or celebrity news story.',
        'Do you share news stories on social media? Which types?',
        'Why do you think bad news travels fast?'
      ],
      phrases: [
        'Did you hear the news about …?',
        'Are you following the story about …?',
        'So, basically, what happened was …',
        'Apparently, … / It seems that …',
        'I saw it on the news. It\'s all over the news.',
        'Really? I had no idea! / I can hardly believe it.',
        'Oh no, that\'s terrible! / That\'s a relief.'
      ]
    }
  },
  {
    level: 'B1+',
    lesson: '4D',
    title: "B1+ · 4D Fake friends",
    rules: [
      {
        title: 'Зустріч зі старим другом',
        text: 'Фрази, щоб привітатися і розпитати про новини.',
        examples: [
          '***How amazing to see you! / It\'s really great to see you again.***',
          '***This is crazy … How long is it since we\'ve seen each other?***',
          '***I thought you were living in** New Zealand.*',
          '***Are you still working for** that film company?*',
          '***Did you ever finish** your degree?*'
        ]
      },
      {
        title: 'Як реагувати на новини друга',
        text: 'Показуй інтерес і здивування.',
        examples: [
          '***(Did) you know** he\'s married now?*',
          '***Wow, that\'s amazing / brilliant!***',
          '***Really?! I can\'t believe it!***'
        ]
      },
      {
        title: 'Особистий лист (email)',
        text: 'Неформальний стиль: привітання, новини, плани, прощання.',
        examples: [
          '*Hi Rob, **How are things?***',
          '***Guess who I bumped into** the other day?*',
          '*Anyway, we **got chatting** and **caught up on** all our news.*',
          '*He **asked after** you.*',
          '***Perhaps we could** arrange a meal sometime? **Let me know what you think.***',
          '***Best wishes,** Jade*'
        ]
      }
    ],
    sections: [
      {
        title: 'Лексика: таємне життя',
        intro: 'Обери слово.',
        items: [
          { type:'choice', q:'Are you good at ___ secrets?', options:['keeping','holding','saving'], answer:0, explain:'**keep a secret**.' },
          { type:'choice', q:'There can be shocking consequences when secrets are ___.', options:['revealed','kept','looked up'], answer:0, explain:'**reveal** — розкрити.' },
          { type:'choice', q:'Holly ___ an old friend on social media.', options:['looks up','looks after','looks for to'], answer:0, explain:'**look up** — знайти інформацію.' },
          { type:'choice', q:'She pretends that she just ___ him.', options:['bumped into','bumped on','met to'], answer:0, explain:'**bump into** — випадково зустріти.' },
          { type:'choice', q:'She ___ her social media profile with stolen photos.', options:['updates','reveals','catches up'], answer:0, explain:'**update**.' },
          { type:'choice', q:'It\'s amazing bumping into you. We should catch ___.', options:['up','on','out'], answer:0, explain:'**catch up**.' },
          { type:'choice', q:'Holly gets ___ up and puts on some make-up.', options:['dressed','dressing','dress'], answer:0, explain:'**get dressed up**.' },
          { type:'choice', q:'He\'s working for himself as a ___.', options:['freelancer','colleague','qualification'], answer:0, explain:'**freelancer**.' }
        ]
      },
      {
        title: 'Key phrases',
        intro: 'Впиши пропущене слово.',
        items: [
          { type:'gap', q:'How ___ to see you!', hint:'1 слово', answer:['amazing','great'], explain:'**How amazing to see you!**' },
          { type:'gap', q:'How long is it ___ we\'ve seen each other?', hint:'1 слово', answer:['since'], explain:'**How long is it since …?**' },
          { type:'gap', q:'I thought you ___ living in New Zealand.', hint:'1 слово', answer:['were'], explain:'**I thought you were living …**' },
          { type:'gap', q:'Are you ___ working for that film company?', hint:'досі', answer:['still'], explain:'**still**.' },
          { type:'gap', q:'Did you ___ finish your degree?', hint:'таки', answer:['ever'], explain:'**Did you ever …?**' },
          { type:'gap', q:'Really?! I can\'t ___ it!', hint:'1 слово', answer:['believe'], explain:'**I can\'t believe it!**' }
        ]
      },
      {
        title: 'Лист другові',
        intro: 'Слова: bumped, chatting, caught, asked, together, know.',
        items: [
          { type:'gap', q:'Guess who I ___ into the other day? Nikolas!', hint:'1 слово', answer:['bumped','ran'], explain:'**bump into**.' },
          { type:'gap', q:'Anyway, we got ___ and had a coffee.', hint:'1 слово', answer:['chatting','talking'], explain:'**got chatting**.' },
          { type:'gap', q:'We ___ up on all our news.', hint:'1 слово', answer:['caught'], explain:'**caught up on**.' },
          { type:'gap', q:'He ___ after you and I told him you were married now.', hint:'1 слово', answer:['asked'], explain:'**ask after** sb.' },
          { type:'gap', q:'It would be really nice to try and get ___.', hint:'1 слово', answer:['together'], explain:'**get together**.' },
          { type:'gap', q:'Perhaps we could arrange a meal? Let me ___ what you think.', hint:'1 слово', answer:['know'], explain:'**Let me know**.' }
        ]
      },
      {
        title: 'Відповіді в розмові',
        intro: 'Обери природну відповідь.',
        items: [
          { type:'choice', q:'— Whoa, this is … crazy! — ___', options:['I know!','So do you.','How about Wednesday?'], answer:0, explain:'**I know!**' },
          { type:'choice', q:'— You look good. — ___', options:['So do you.','I know.','That would be great.'], answer:0, explain:'**So do you.**' },
          { type:'choice', q:'— We should catch up. — ___', options:['That would be great.','So do you.','Not really.'], answer:0, explain:'**That would be great.**' },
          { type:'choice', q:'— Did you know Robert has three kids now? — ___', options:['Really?! I can\'t believe it!','I know, so do you.','Not far.'], answer:0, explain:'Здивування: **Really?! I can\'t believe it!**' }
        ]
      }
    ],
    speaking: {
      intro: 'Уяви, що випадково зустрів друга, якого не бачив кілька років. Розкажи про своє життя і розпитай про його. Відповідай уголос.',
      questions: [
        'Are you good or bad at keeping secrets? Give an example.',
        'Why do you think Holly created a "secret life"? Was it a good idea?',
        'Is it ever OK to post untrue information on social media?',
        'Have you ever bumped into an old friend unexpectedly? What happened?',
        'What has changed in your life in the last few years (work, home, hobbies, skills)?',
        'Who would you like to get together with and catch up?'
      ],
      phrases: [
        'How amazing to see you!',
        'How long is it since we\'ve seen each other?',
        'I thought you were living in …',
        'Are you still …?',
        'Did you ever …?',
        'Did you know …? / Wow, that\'s amazing!',
        'We should catch up!'
      ]
    }
  },
  {
    level: 'B1+',
    lesson: '5A',
    title: "B1+ · 5A The customer is always right?",
    rules: [
      {
        title: 'Мета: to / in order to / so as to + інфінітив',
        text: 'Кажемо, **навіщо** щось робимо. Підмет в обох частинах **той самий**. **so as to** — офіційніше.',
        examples: [
          '*I\'m here **to make** a complaint.*',
          '*I often turn off my phone **in order to avoid** distractions.*',
          '*We will need the receipt **so as to check** the date.*'
        ]
      },
      {
        title: 'Мета: so that / in order that + речення',
        text: 'Коли підмети **різні** (або однакові) — **so that + підмет + дієслово** (часто з can / could / would).',
        examples: [
          '*I\'ll take the flight number **so that I can** check what happened.*',
          '*I\'ll send you the information **so that you can** decide.* ❌ *in order to you make*',
          '*The school is changing the date **in order that students** have more time.*'
        ]
      },
      {
        title: 'Заперечення',
        text: '**not стоїть перед to**: *in order not to, so as not to*. Після so that — звичайне заперечення.',
        examples: [
          '*He set his alarm **in order not to** oversleep.*',
          '*I can hold on **so as not to** waste time.*',
          '*Let\'s check carefully **so that we don\'t** make a mistake.*',
          'Просто **not to** — лише для контрасту: *I eat vegetables, **not to** lose weight **but to** stay healthy.*'
        ]
      },
      {
        title: 'Як скаржитися ефективно',
        text: 'Будь **firm, but polite**: спокійний, ввічливий, знай, чого хочеш.',
        examples: [
          '*I\'m phoning **to make a complaint about** …*',
          '*Look, I know it\'s not your fault, but this really **isn\'t good enough**.*',
          '*I\'m really **not happy with** the situation.*',
          '*Do you have any thoughts on **what we should do next**?*',
          'Лист: *I am writing **to complain about** … / I am confident that we can reach a sensible **resolution**.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Лексика: характер',
        intro: 'Обери прикметник.',
        items: [
          { type:'choice', q:'I get nervous speaking to strangers. I\'m rather ___.', options:['shy','direct','aggressive'], answer:0, explain:'**shy**.' },
          { type:'choice', q:'I tend to lose my temper and argue. I\'m quite ___.', options:['aggressive','calm','patient'], answer:0, explain:'**aggressive**.' },
          { type:'choice', q:'I don\'t mind waiting a long time. I\'m ___.', options:['patient','direct','shy'], answer:0, explain:'**patient**.' },
          { type:'choice', q:'I never lose my temper. I always stay ___.', options:['calm','aggressive','direct'], answer:0, explain:'**calm**.' },
          { type:'choice', q:'I always speak my mind. I\'m very ___.', options:['direct','shy','pleasant'], answer:0, explain:'**direct**.' },
          { type:'choice', q:'I\'m always polite and smile a lot. I try to be ___.', options:['pleasant','aggressive','confident'], answer:0, explain:'**pleasant**.' },
          { type:'choice', q:'I don\'t think I can do it well. I\'m not very ___.', options:['confident','calm','sensible'], answer:0, explain:'**confident**.' },
          { type:'choice', q:'I\'d never complain about something that can\'t be changed. I\'m ___.', options:['sensible','sensitive','shy'], answer:0, explain:'**sensible** — розсудливий (sensitive — чутливий).' }
        ]
      },
      {
        title: 'Граматика: обери правильний варіант',
        intro: 'Clauses of purpose.',
        items: [
          { type:'choice', q:'Valeria had to stand on a chair ___ reach the shelf.', options:['to','so that'], answer:0, explain:'Той самий підмет + дієслово → **to**.' },
          { type:'choice', q:'___ save money, we\'re giving up buying coffee in cafés.', options:['In order to','In order that'], answer:0, explain:'**In order to + інфінітив**.' },
          { type:'choice', q:'I put the cake in on a low heat ___ it wouldn\'t burn.', options:['so that','in order not to'], answer:0, explain:'Є підмет it → **so that**.' },
          { type:'choice', q:'Haruto will do almost anything ___ an argument.', options:['to avoid','avoiding'], answer:0, explain:'**to avoid**.' },
          { type:'choice', q:'Dilara moved to Istanbul ___ Emre could see her more often.', options:['so that','in order'], answer:0, explain:'Різні підмети → **so that**.' },
          { type:'choice', q:'Repeat the words in order ___ forget them.', options:['not to','to not'], answer:0, explain:'**in order not to**.' },
          { type:'choice', q:'It\'s essential to practise regularly ___ fall behind.', options:['so as not to','not so as to'], answer:0, explain:'**so as not to**.' },
          { type:'choice', q:'I\'ll send you the details ___ you can make a decision.', options:['so that','in order to'], answer:0, explain:'Новий підмет you → **so that**.' }
        ]
      },
      {
        title: 'Граматика: впиши слово',
        intro: 'Одне слово в кожен пропуск.',
        items: [
          { type:'gap', q:'We bought our tickets six months early in ___ to get the lowest price.', hint:'1 слово', answer:['order'], explain:'**in order to**.' },
          { type:'gap', q:'We took the night train in order ___ Krystina could pick us up early.', hint:'1 слово', answer:['that'], explain:'**in order that** + речення.' },
          { type:'gap', q:'We wanted a day in the city ___ that Milan could visit a friend.', hint:'1 слово', answer:['so'], explain:'**so that**.' },
          { type:'gap', q:'I bought a doll, not to give as a present ___ to keep for myself.', hint:'1 слово', answer:['but'], explain:'**not to … but to …**' },
          { type:'gap', q:'So as ___ to be late for the wedding, we had an early night.', hint:'1 слово', answer:['not'], explain:'**so as not to**.' },
          { type:'gap', q:'We had breakfast at eight so that there wasn\'t ___ chance of missing our taxi.', hint:'1 слово', answer:['any'], explain:'**wasn\'t any chance**.' }
        ]
      },
      {
        title: 'Скарга: фрази',
        intro: 'Обери слово.',
        items: [
          { type:'choice', q:'I never get angry and I always keep my ___.', options:['cool','calm','temper'], answer:0, explain:'**keep my cool**.' },
          { type:'choice', q:'I tend to lose my ___ and argue.', options:['temper','cool','mind'], answer:0, explain:'**lose my temper**.' },
          { type:'choice', q:'I don\'t waste time and always speak my ___.', options:['mind','head','opinion'], answer:0, explain:'**speak my mind**.' },
          { type:'choice', q:'I treat them with ___. The problem may not be their fault.', options:['respect','respectful','polite'], answer:0, explain:'**treat with respect**.' },
          { type:'choice', q:'I am writing to ___ about my recent stay in your hotel.', options:['complain','complaint','make complain'], answer:0, explain:'**to complain about**.' },
          { type:'choice', q:'A ___ of one night would be fair compensation.', options:['refund','receipt','fee'], answer:0, explain:'**refund** — повернення грошей.' },
          { type:'choice', q:'My experience was completely ___.', options:['unacceptable','unpleasant to','unacceptably'], answer:0, explain:'**unacceptable**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос. Вживай прикметники характеру і to / so that / in order (not) to.',
      questions: [
        'Do you ever complain about products or services? Are you successful?',
        'What kind of complainer are you: aggressive, shy or effective?',
        'Is it useful to show anger when complaining? Why / why not?',
        'Tell me about a time you complained. What happened?',
        'What do you do in order not to lose your temper?',
        'What would you do if a hotel room wasn\'t clean?',
        'What can go wrong in a restaurant? What do you do about it?'
      ],
      phrases: [
        'I\'m phoning to make a complaint about …',
        'I know it\'s not your fault, but this isn\'t good enough.',
        'I\'m really not happy with the situation.',
        'What should we do next?',
        'I try to stay calm so as not to …',
        'I keep receipts so that …'
      ]
    }
  },
  {
    level: 'B1+',
    lesson: '5B',
    title: "B1+ · 5B Too good to be true",
    rules: [
      {
        title: 'Порівняння: наскільки більше?',
        text: 'Перед comparative: **a bit, a little, slightly** (трохи) / **much, a lot, far** (набагато). **(not) as … as**.',
        examples: [
          '*The large is only **slightly more expensive than** the medium.*',
          '*This desk is **much better**.*',
          '*My chair isn\'t **as comfortable as** yours.*'
        ]
      },
      {
        title: 'Наголос: more and more, than ever',
        text: 'Повтор — зміна, що наростає. **than ever** — більше, ніж будь-коли.',
        examples: [
          '*TV ads are becoming **more and more** like films.*',
          '*Phones are getting **cheaper and cheaper**.*',
          '*Consumers are **more aware than ever**.*',
          '*This is **the tallest ever**.* (з найвищим ступенем — ever, не before)'
        ]
      },
      {
        title: 'the …er, the …er',
        text: 'Чим …, тим … Кожна частина починається з **the + comparative**.',
        examples: [
          '***The more** time you spend, **the less** likely you are to stop.*',
          '***The more** you practise, **the better** you\'ll become.* ❌ *you practise the more*',
          '***The healthier, the happier.***'
        ]
      },
      {
        title: 'Найвищий ступінь: by far, one of, among',
        text: '**by far / much** — значно; **one of the / among the** — один з.',
        examples: [
          '*He\'s **by far the most** talented actor I\'ve seen.*',
          '***Among the most annoying** techniques is the hidden fee.*',
          '*Natalie is **one of the most** intelligent people here.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Лексика: реклама і покупки',
        intro: 'Обери правильне слово.',
        items: [
          { type:'choice', q:'I\'m a bargain ___. I\'m always looking for a good deal.', options:['hunter','buyer','consumer'], answer:0, explain:'**bargain hunter**.' },
          { type:'choice', q:'TV advertisements don\'t ___ me.', options:['influence','convince to','value'], answer:0, explain:'**influence** — впливати.' },
          { type:'choice', q:'I buy the same brands — for me brand ___ is stronger than marketing.', options:['loyalty','quality','value'], answer:0, explain:'**brand loyalty**.' },
          { type:'choice', q:'It\'s not ___ buying cheap products — they don\'t last.', options:['worth','value','quality'], answer:0, explain:'**it\'s (not) worth + -ing**.' },
          { type:'choice', q:'Buy it now! It says "limited ___".', options:['availability','quality','offer'], answer:0, explain:'**limited availability**.' },
          { type:'choice', q:'A smart ___ finds out about a product before buying.', options:['consumer','customer service','seller'], answer:0, explain:'**consumer** — споживач.' },
          { type:'choice', q:'Find out about it before you make a ___.', options:['purchase','buy','shopping'], answer:0, explain:'**make a purchase**.' },
          { type:'choice', q:'I love it when something is ___ offer and the price is low.', options:['on','in','at'], answer:0, explain:'**on offer**.' }
        ]
      },
      {
        title: 'Маркетингові трюки',
        intro: 'Впиши слово зі статті.',
        items: [
          { type:'gap', q:'The medium coffee is the ___ — it makes the large look like a good deal.', hint:'1 слово', answer:['decoy'], explain:'**the decoy effect**.' },
          { type:'gap', q:'A service fee of €4? That\'s a ___ fee!', hint:'прихований', answer:['hidden'], explain:'**hidden fee**.' },
          { type:'gap', q:'OK, they have to make a ___.', hint:'прибуток', answer:['profit'], explain:'**make a profit**.' },
          { type:'gap', q:'"Only two rooms left!" — that\'s ___ marketing.', hint:'дефіцит', answer:['scarcity'], explain:'**scarcity marketing**.' },
          { type:'gap', q:'You need to book now or you\'ll miss your ___!', hint:'1 слово', answer:['chance'], explain:'**miss your chance**.' },
          { type:'gap', q:'Everybody loves a ___!', hint:'вигідна покупка', answer:['bargain'], explain:'**bargain**.' }
        ]
      },
      {
        title: 'Граматика: обери форму',
        intro: 'Comparative and superlative structures.',
        items: [
          { type:'choice', q:'Self-driven cars are becoming more ___ reliable.', options:['and more','more'], answer:0, explain:'**more and more**.' },
          { type:'choice', q:'Natalie is one ___ intelligent people in the company.', options:['of the most','most'], answer:0, explain:'**one of the most**.' },
          { type:'choice', q:'The service wasn\'t ___ helpful as I expected.', options:['as','so as','than'], answer:0, explain:'**as … as**.' },
          { type:'choice', q:'The calmer you are, ___ your complaint will be.', options:['the more effective','the effective','more effective'], answer:0, explain:'**the …er, the …er**.' },
          { type:'choice', q:'My new computer is ___ the most powerful I\'ve ever had.', options:['by far','far','much more'], answer:0, explain:'**by far the most**.' },
          { type:'choice', q:'The new Bond film is ___ than ever.', options:['more exciting','the exciting','most exciting'], answer:0, explain:'**more exciting than ever**.' },
          { type:'choice', q:'We\'re going to be late. Can you drive ___?', options:['faster','more fast','fastly'], answer:0, explain:'**faster**.' },
          { type:'choice', q:'Petrol is ___ cheaper than last week — only 2 cents.', options:['slightly','by far','much the'], answer:0, explain:'Невелика різниця → **slightly**.' }
        ]
      },
      {
        title: 'Граматика: впиши форму',
        intro: 'Comparative або superlative.',
        items: [
          { type:'gap', q:'Rihanna is much ___ than her sister.', hint:'shy', answer:['shyer'], explain:'**shyer**.' },
          { type:'gap', q:'I\'ve been to the gym every day and I feel a lot ___ than before.', hint:'fit', answer:['fitter'], explain:'**fitter** — подвоєння t.' },
          { type:'gap', q:'Samuel is always losing his temper. He needs to become ___.', hint:'patient', answer:['more patient'], explain:'**more patient**.' },
          { type:'gap', q:'He\'s the ___ student I\'ve ever taught.', hint:'enthusiastic', answer:['most enthusiastic'], explain:'**the most enthusiastic**.' },
          { type:'gap', q:'The government will need to take the problem ___.', hint:'serious', answer:['more seriously'], explain:'Прислівник → **more seriously**.' },
          { type:'gap', q:'The ___ you practise, the better you\'ll become.', hint:'1 слово', answer:['more'], explain:'**The more …, the better …**' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос. Вживай слова про покупки і порівняльні конструкції.',
      questions: [
        'How would you describe yourself as a consumer?',
        'Are you a bargain hunter? What was your best ever bargain?',
        'Which brands are you loyal to? Why?',
        'Which marketing trick do you think is the most unfair: the decoy effect, hidden fees or scarcity marketing?',
        'Have you ever paid more than you intended because of a trick?',
        'What\'s the best advert you\'ve ever seen?',
        'Invent a tag line for a gym or a phone package.'
      ],
      phrases: [
        'I\'m (not) a bargain hunter.',
        'It\'s (not) worth buying …',
        'The more …, the more …',
        '… is getting more and more …',
        '… is by far the best …',
        'It\'s one of the most … I\'ve ever seen.',
        'You get what you pay for.'
      ]
    }
  },
  {
    level: 'B1+',
    lesson: '5C',
    title: "B1+ · 5C Which should I buy?",
    rules: [
      {
        title: 'Звідки інформація',
        text: 'Після цих фраз — **кома**.',
        examples: [
          '***From what** everyone says, it\'s a very reliable company.*',
          '***According to** the reviews, the film is the best in the series.*'
        ]
      },
      {
        title: 'Підсумувати',
        text: 'Інтонація в кінці фрази **йде вниз**, потім кома.',
        examples: [
          '***Long story short,** no-one agrees which is better.*',
          '***All in all,** there seem to be a lot of problems with that model.*',
          '***Taking everything into account,** I\'ll stick with my current supplier.*',
          '***In the end,** I decided not to buy a new phone.*',
          '*It\'s **a matter / question of** whether I want to wait.*'
        ]
      },
      {
        title: 'Зосередитися на головному',
        text: 'Після питального слова — **прямий порядок**.',
        examples: [
          '***Just because** something\'s expensive, **it doesn\'t mean** it\'s better.*',
          '***It all comes down to** the price.*',
          '*It all comes down to **when it would arrive**.* ❌ *when would it arrive*',
          '***The (only) thing is (that)** the watch isn\'t waterproof.*'
        ]
      },
      {
        title: 'Опис товару',
        text: 'Від найкращого до найгіршого.',
        examples: [
          '**an excellent choice** > **a pleasant surprise** > **not a bad buy** > **nothing special**',
          '**decent / good enough** — достатньо хороший; **superb / excellent** — чудовий',
          '**suitable** — підходить; **reasonable** (price) — помірна',
          '**solid** — міцний; **stable** — стійкий'
        ]
      }
    ],
    sections: [
      {
        title: 'Лексика: опис товарів',
        intro: 'Обери слово.',
        items: [
          { type:'choice', q:'It\'s a ___ bike for commuting — good enough for the purpose.', options:['decent','superb','stable'], answer:0, explain:'**decent**.' },
          { type:'choice', q:'For £1,899 it\'s ___ value — very good.', options:['superb','reasonable','decent'], answer:0, explain:'**superb**.' },
          { type:'choice', q:'It is especially ___ for getting around the city.', options:['suitable','solid','reasonable'], answer:0, explain:'**suitable for**.' },
          { type:'choice', q:'For the ___ price of £1,400, it\'s a good buy.', options:['reasonable','stable','solid'], answer:0, explain:'**reasonable price**.' },
          { type:'choice', q:'The bike is ___ — strong and not likely to break.', options:['solid','suitable','decent'], answer:0, explain:'**solid**.' },
          { type:'choice', q:'It feels very ___ — it doesn\'t fall over easily.', options:['stable','reasonable','superb'], answer:0, explain:'**stable**.' },
          { type:'choice', q:'The ride was nothing ___.', options:['special','good','surprise'], answer:0, explain:'**nothing special**.' },
          { type:'choice', q:'I\'ve been off-road with it and it was a pleasant ___.', options:['surprise','choice','buy'], answer:0, explain:'**a pleasant surprise**.' }
        ]
      },
      {
        title: 'Фрази для підсумку',
        intro: 'Впиши одне слово.',
        items: [
          { type:'gap', q:'From ___ he says, it depends on what you want it for.', hint:'1 слово', answer:['what'], explain:'**From what he says**.' },
          { type:'gap', q:'According ___ Sam, it\'s quite heavy.', hint:'1 слово', answer:['to'], explain:'**According to**.' },
          { type:'gap', q:'Long story ___, it\'s a better bike.', hint:'1 слово', answer:['short'], explain:'**Long story short**.' },
          { type:'gap', q:'So it\'s a question ___ whether you want more range.', hint:'1 слово', answer:['of'], explain:'**a question of**.' },
          { type:'gap', q:'All in ___, reviewers were happy with both bikes.', hint:'1 слово', answer:['all'], explain:'**All in all**.' },
          { type:'gap', q:'It all comes ___ to the price.', hint:'1 слово', answer:['down'], explain:'**It all comes down to**.' },
          { type:'gap', q:'Just ___ something\'s less expensive, it doesn\'t mean it\'s not good.', hint:'1 слово', answer:['because'], explain:'**Just because …**' },
          { type:'gap', q:'Taking everything into ___, the Wells Rider is good enough for me.', hint:'1 слово', answer:['account'], explain:'**taking everything into account**.' },
          { type:'gap', q:'The only ___ is that a mountain bike is no good for shopping.', hint:'1 слово', answer:['thing'], explain:'**The only thing is …**' }
        ]
      },
      {
        title: 'Обери правильний варіант',
        intro: 'Summarising phrases.',
        items: [
          { type:'choice', q:'Well, taking ___ into account, I think the Sunshine is better.', options:['everything','all'], answer:0, explain:'**taking everything into account**.' },
          { type:'choice', q:'From ___ say, it\'s quiet and the food is great.', options:['what the reviews','what do reviews'], answer:0, explain:'**From what the reviews say**.' },
          { type:'choice', q:'___ because something\'s cheaper, it doesn\'t mean it\'s worse.', options:['Just','Simple'], answer:0, explain:'**Just because**.' },
          { type:'choice', q:'Well, ___, it was fine.', options:['all in all','long short story'], answer:0, explain:'**all in all**.' },
          { type:'choice', q:'___ that there wasn\'t a sauna.', options:['The only thing is','Only a thing is'], answer:0, explain:'**The only thing is**.' },
          { type:'choice', q:'It\'s a question of how much ___.', options:['it costs','does it cost'], answer:0, explain:'Прямий порядок: **how much it costs**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Розкажи про річ, яку ти нещодавно купив або хочеш купити. Підсумуй відгуки й поради. Відповідай уголос.',
      questions: [
        'Where do you get information before you buy something?',
        'Tell me about something you bought recently. Was it a good buy?',
        'Do you trust online reviews? Why / why not?',
        'Which features of a good backpack (or phone) are most important for you?',
        'What\'s more important for you: price or quality?',
        'Summarise what people say about a product you know.'
      ],
      phrases: [
        'According to the reviews, …',
        'From what my friend says, …',
        'Long story short, …',
        'It all comes down to …',
        'Just because it\'s cheap, it doesn\'t mean …',
        'The only thing is that …',
        'Taking everything into account, …'
      ]
    }
  },
  {
    level: 'B1+',
    lesson: '5D',
    title: "B1+ · 5D I do it myself",
    rules: [
      {
        title: 'Каузатив: have / get + об\'єкт + 3-тя форма',
        text: 'Хтось інший робить це **для тебе** (зазвичай за гроші). **get** — розмовніше.',
        examples: [
          '*I **have my hair cut** every month.* (мене стрижуть)',
          '*We**\'re having our apartment painted** at the moment.*',
          '*When did you **have your bike repaired**?*',
          '*You need to **get your eyesight checked**.*'
        ]
      },
      {
        title: 'Обережно з порядком слів',
        text: 'Каузатив ≠ present / past perfect.',
        examples: [
          '*I **have cut my hair**.* — я сам підстригся.',
          '*I **have my hair cut**.* — мене стриже перукар.',
          '*He **had repaired** his bike.* — сам відремонтував.',
          '*He **had his bike repaired**.* — йому відремонтували.'
        ]
      },
      {
        title: 'get + людина + to + інфінітив',
        text: 'Попросити когось щось зробити (платно чи ні).',
        examples: [
          '*I **got a friend to take** me to the airport.*',
          '*We need to **get someone to fix** this gate.*',
          '❌ *I\'ll get Mike make copies* → ✅ *get Mike **to make** copies*'
        ]
      },
      {
        title: 'Зворотні займенники',
        text: 'Наголошують, що зробили **самі**, без допомоги.',
        examples: [
          '*myself, yourself, himself, herself, itself, ourselves, yourselves, themselves*',
          '*Do you like this necklace? I made it **myself**.*',
          '*Did you organise the wedding **yourselves**?*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: хто це робить?',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'Who painted their house? — They painted it ___.', options:['themselves','theirselves','them'], answer:0, explain:'**themselves**.' },
          { type:'choice', q:'They didn\'t do it themselves. They got it ___ by a local firm.', options:['painted','paint','painting'], answer:0, explain:'**get + it + painted**.' },
          { type:'choice', q:'Your window needs to be fixed. — I\'m having it ___ next Tuesday.', options:['fixed','fix','to fix'], answer:0, explain:'**having it fixed**.' },
          { type:'choice', q:'Your apartment looks clean! — We\'ve just cleaned it ___.', options:['ourselves','ourself','us'], answer:0, explain:'**ourselves**.' },
          { type:'choice', q:'I always get my hair ___ professionally.', options:['cut','to cut','cutting'], answer:0, explain:'**get my hair cut**.' },
          { type:'choice', q:'I get a mechanic ___ my car.', options:['to check','check','checked'], answer:0, explain:'**get someone to do**.' },
          { type:'choice', q:'Sharon got ___ to clean her car.', options:['me','myself'], answer:0, explain:'**got me to clean** (не myself).' },
          { type:'choice', q:'I can never get Patrizia ___ her room.', options:['to tidy','tidy','tidied'], answer:0, explain:'**get sb to do**.' },
          { type:'choice', q:'"I have cut my hair." Which is correct?', options:['I did it myself.','A hairdresser did it.'], answer:0, explain:'Present perfect → **сам**.' }
        ]
      },
      {
        title: 'Граматика: впиши слово',
        intro: 'Одне слово: 3-тя форма дієслова або займенник.',
        items: [
          { type:'gap', q:'Where do you have your car ___?', hint:'repair', answer:['repaired'], explain:'**have your car repaired**.' },
          { type:'gap', q:'We need to get the heating ___ before winter.', hint:'fix', answer:['fixed'], explain:'**get the heating fixed**.' },
          { type:'gap', q:'Zara hates having her photo ___.', hint:'take', answer:['taken'], explain:'**having her photo taken**.' },
          { type:'gap', q:'Have you ever had your ears ___?', hint:'test', answer:['tested'], explain:'**had your ears tested**.' },
          { type:'gap', q:'Where did you get your nails done? — I did them ___.', hint:'сама', answer:['myself'], explain:'**myself**.' },
          { type:'gap', q:'Who\'s making Anya\'s dress? — She\'s making it ___.', hint:'сама', answer:['herself'], explain:'**herself**.' },
          { type:'gap', q:'You need to get one of your parents ___ sign this.', hint:'1 слово', answer:['to'], explain:'**get sb to do**.' },
          { type:'gap', q:'We get our windows ___ every month.', hint:'clean', answer:['cleaned'], explain:'**get our windows cleaned**.' }
        ]
      },
      {
        title: 'Лексика: справи і зустріч',
        intro: 'Обери слово.',
        items: [
          { type:'choice', q:'He does the best job, so it\'s ___ the money.', options:['worth','value','cost'], answer:0, explain:'**worth the money**.' },
          { type:'choice', q:'I do it myself because I can ___ money.', options:['save','keep','spare'], answer:0, explain:'**save money**.' },
          { type:'choice', q:'Who\'s going to ___ the grass this weekend?', options:['cut','do','make'], answer:0, explain:'**cut the grass**.' },
          { type:'choice', q:'Let\'s ___ the cleaning together.', options:['do','make','have'], answer:0, explain:'**do the cleaning**.' },
          { type:'choice', q:'Does anyone want to ___ anything?', options:['suggest','say us','propose to'], answer:0, explain:'**suggest**.' },
          { type:'choice', q:'I\'m good at baking, so I\'d be ___ to do it.', options:['happy','glad of','pleased for'], answer:0, explain:'**I\'d be happy to …**' },
          { type:'choice', q:'At the end of a meeting, write the ___ points: who does what.', options:['action','acting','active'], answer:0, explain:'**action points**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос. Вживай have / get something done, get someone to do і зворотні займенники.',
      questions: [
        'What kind of things do you always do yourself?',
        'What do you pay someone to do for you?',
        'How often do you get your hair cut? Where?',
        'Have you ever had something repaired? What happened?',
        'Would you rather decorate a room yourself or get someone to do it? Why?',
        'Plan a surprise party: what will you do yourselves and what will you get done?'
      ],
      phrases: [
        'I always … myself because …',
        'I get my … done / cut / cleaned …',
        'I get someone to …',
        'We should do it ourselves.',
        'It\'s better if we get someone to do it.',
        'It\'s more professional / personal if …',
        'Does anyone have any other ideas?'
      ]
    }
  },
  {
    level: 'B1+',
    lesson: '6A',
    title: "B1+ · 6A In the city",
    rules: [
      {
        title: 'so + прикметник / прислівник',
        text: '**so** — перед прикметником (без іменника), а також **so much / so many**.',
        examples: [
          '*That part of the city is **so beautiful**!*',
          '*She played the guitar **so brilliantly**!*',
          '*There\'s **so much** to do. There are **so many** neighbourhoods.*'
        ]
      },
      {
        title: 'such + (a/an) + прикметник + іменник',
        text: '**such a/an** — з одниною; без a — з незлічуваними і множиною.',
        examples: [
          '*We had **such a nice day**.*',
          '*It\'s **such bad weather**.* (незлічуване)',
          '*They\'re **such friendly people**.* (множина)',
          '❌ *so a friendly atmosphere* → ✅ ***such a** friendly atmosphere*'
        ]
      },
      {
        title: 'so / such … that — результат',
        text: 'Показуємо наслідок. **that** у розмові можна пропустити.',
        examples: [
          '*It was **so cold that** we needed coats.*',
          '*They had **such a good time that** they went back the next day.*',
          '*I was so tired (that) I fell asleep.*',
          'Інтонація: наголос на **so / such** і прикметнику.'
        ]
      },
      {
        title: 'Як пояснити дорогу',
        text: 'Маршрут → деталі → точне місце.',
        examples: [
          '***The easiest / fastest way to get** to X from Y **is to** take the train.*',
          '*It\'s about **a 10-minute walk / drive**.*',
          '***Get on / Get off** at … **Walk down** … **Turn right** at …*',
          '*X is **just opposite** Y. / It\'s **on the corner of** X and Y. / X is **500 m down the road from** Y.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Лексика: райони міста',
        intro: 'Обери фразу.',
        items: [
          { type:'choice', q:'Wide streets with trees along the sides are ___.', options:['tree-lined avenues','high-rise buildings','street markets'], answer:0, explain:'**tree-lined avenues**.' },
          { type:'choice', q:'Very tall buildings are ___.', options:['high-rise buildings','historic buildings','murals'], answer:0, explain:'**high-rise buildings**.' },
          { type:'choice', q:'Large bright paintings on a wall are ___.', options:['colourful murals','street art lanes','architecture'], answer:0, explain:'**colourful murals**.' },
          { type:'choice', q:'An area which is not in good condition is ___.', options:['run-down','wealthy','lively'], answer:0, explain:'**run-down**.' },
          { type:'choice', q:'Places where a lot of rich people live are ___ areas.', options:['wealthy','run-down','relaxed'], answer:0, explain:'**wealthy areas**.' },
          { type:'choice', q:'A feeling that you belong with these people is a sense of ___.', options:['community','atmosphere','spot'], answer:0, explain:'**sense of community**.' },
          { type:'choice', q:'A place that many visitors like is a popular tourist ___.', options:['spot','area','market'], answer:0, explain:'**tourist spot**.' },
          { type:'choice', q:'When lots of people go out at night, there\'s lively ___.', options:['nightlife','atmosphere','community'], answer:0, explain:'**lively nightlife**.' }
        ]
      },
      {
        title: 'Граматика: so чи such?',
        intro: 'Обери правильне слово.',
        items: [
          { type:'choice', q:'It\'s ___ peaceful that you hardly realise you\'re in the city.', options:['so','such'], answer:0, explain:'Прикметник без іменника → **so**.' },
          { type:'choice', q:'It has ___ a friendly, welcoming atmosphere.', options:['such','so'], answer:0, explain:'a + іменник → **such**.' },
          { type:'choice', q:'There\'s ___ much to do in Yarraville.', options:['so','such'], answer:0, explain:'**so much**.' },
          { type:'choice', q:'It has ___ lively nightlife.', options:['such','so'], answer:0, explain:'Незлічуване з прикметником → **such**.' },
          { type:'choice', q:'They\'re ___ friendly people.', options:['such','so'], answer:0, explain:'Множина → **such**.' },
          { type:'choice', q:'We waited ___ a long time for our meal.', options:['such','so'], answer:0, explain:'**such a long time**.' },
          { type:'choice', q:'They were ___ surprised to see us.', options:['so','such'], answer:0, explain:'Прикметник → **so**.' },
          { type:'choice', q:'It was ___ good idea to visit the museum early.', options:['such a','so a','such'], answer:0, explain:'**such a good idea**.' },
          { type:'choice', q:'It was ___ lively area that we didn\'t sleep much.', options:['such a','so','such'], answer:0, explain:'**such a lively area**.' }
        ]
      },
      {
        title: 'Граматика: перефразуй',
        intro: 'Впиши so / such / such a.',
        items: [
          { type:'gap', q:'The music was too loud for us to chat. → The music was ___ loud that we couldn\'t chat.', hint:'1 слово', answer:['so'], explain:'**so loud that**.' },
          { type:'gap', q:'The book was brilliant. I read it twice. → It was ___ brilliant book that I read it twice.', hint:'2 слова', answer:['such a'], explain:'**such a brilliant book**.' },
          { type:'gap', q:'The murals are ___ colourful that I couldn\'t stop taking photos.', hint:'1 слово', answer:['so'], explain:'**so colourful**.' },
          { type:'gap', q:'I took ___ many photos that I\'ll have to delete some.', hint:'1 слово', answer:['so'], explain:'**so many**.' },
          { type:'gap', q:'The market had ___ different food that I couldn\'t decide.', hint:'1 слово', answer:['such'], explain:'Незлічуване → **such**.' },
          { type:'gap', q:'He was ___ angry that he couldn\'t think properly. (без so that)', hint:'1 слово', answer:['so'], explain:'**so angry that**.' }
        ]
      },
      {
        title: 'Як дістатися',
        intro: 'Слова: best way, 20-minute, get off, walk down, on the corner, opposite.',
        items: [
          { type:'gap', q:'The ___ to get to the city centre is to take the bus.', hint:'2 слова', answer:['best way','easiest way','fastest way'], explain:'**The best way to get to …**' },
          { type:'gap', q:'It\'s a ___ journey and it costs €12.', hint:'число-слово', answer:['20-minute'], explain:'**a 20-minute journey** (без s).' },
          { type:'gap', q:'___ at Plaça de Catalunya.', hint:'2 слова', answer:['Get off','get off'], explain:'**Get off** — вийти.' },
          { type:'gap', q:'___ Passeig de Gràcia and take the first right.', hint:'2 слова', answer:['Walk down','walk down'], explain:'**Walk down**.' },
          { type:'gap', q:'The café is ___ of Carrer de Casp and Carrer de Bruc.', hint:'3 слова', answer:['on the corner'], explain:'**on the corner of**.' },
          { type:'gap', q:'It\'s just ___ the taxi rank.', hint:'навпроти', answer:['opposite'], explain:'**opposite**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Розкажи уголос про свій улюблений район. Вживай so / such і слова з уроку.',
      questions: [
        'What is your favourite part of your city? Why do you like it?',
        'Where would you recommend a tourist to go first? Why?',
        'Which area is best for going out with friends?',
        'Is there a run-down area in your city? What is it like?',
        'Describe a neighbourhood you visited in another city.',
        'Explain how to get from the station to your favourite café.'
      ],
      phrases: [
        'It\'s such a … place.',
        'It\'s so … that …',
        'It\'s famous for its …',
        'It has a great sense of community.',
        'The easiest way to get there is to …',
        'It\'s on the corner of … / just opposite …'
      ]
    }
  },
  {
    level: 'B1+',
    lesson: '6B',
    title: "B1+ · 6B Great journeys",
    rules: [
      {
        title: 'be used to — вже звик (стан)',
        text: '**be used to + іменник / -ing**: це для тебе звичне.',
        examples: [
          '*I\'m a pilot, so I**\'m used to flying**.*',
          '*We live in Spain, so we**\'re used to** the heat.*',
          '*I**\'m not used to working** at weekends.*'
        ]
      },
      {
        title: 'get used to — звикати (процес)',
        text: '**get used to + іменник / -ing**: поступово стає звичним.',
        examples: [
          '*At first I didn\'t like the food, but I soon **got used to it**.*',
          '*He **got used to walking** 40 km a day.*',
          '*I don\'t think I\'ll ever **get used to** their accent.*'
        ]
      },
      {
        title: 'Не плутай з used to + інфінітив',
        text: '**used to do** — колишня звичка (зараз уже ні). Після be/get used to — **ніколи не інфінітив**.',
        examples: [
          '*We **used to live** on a boat. Now we live in a house.*',
          '❌ *I\'m used to fly.* → ✅ *I\'m used to fly**ing**.*',
          'Вимова: **used to** — /juːstə/ (s, не z).'
        ]
      },
      {
        title: 'Ідіоми',
        text: 'Зі статей про подорожі.',
        examples: [
          '**set your mind on (doing) sth** — твердо вирішити: *He had set his mind on making the trip.*',
          '**out of your comfort zone** — поза зоною комфорту: *Sailors need to operate out of their comfort zone.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Лексика: труднощі',
        intro: 'Обери слово.',
        items: [
          { type:'choice', q:'These journeys are ___ — full of sleepless nights and poor food.', options:['tough','rewarding','familiar'], answer:0, explain:'**tough** — важкі.' },
          { type:'choice', q:'Why do people ___ injury or worse?', options:['risk','face to','escape'], answer:0, explain:'**risk injury**.' },
          { type:'choice', q:'Long journeys are ___: you don\'t know what will happen next.', options:['unpredictable','unfamiliar','challenging'], answer:0, explain:'**unpredictable**.' },
          { type:'choice', q:'When we face ___ things — new languages, people, customs — we learn about ourselves.', options:['unfamiliar','unpredictable','safe'], answer:0, explain:'**unfamiliar** — незнайомі.' },
          { type:'choice', q:'Is this why people travel: to ___ the boredom of life at home?', options:['escape','risk','face'], answer:0, explain:'**escape** — втекти.' },
          { type:'choice', q:'The journey is more important than the ___.', options:['destination','discomfort','safety'], answer:0, explain:'**destination**.' },
          { type:'choice', q:'Travelling isn\'t always easy, but it\'s so ___.', options:['rewarding','tough','unfamiliar'], answer:0, explain:'**rewarding** — вартий того.' },
          { type:'choice', q:'The opposite of "danger" is ___.', options:['safety','discomfort','injury'], answer:0, explain:'**safety**.' }
        ]
      },
      {
        title: 'Граматика: be чи get used to?',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'I lived on a boat for years. It was hard to ___ used to staying in a house.', options:['get','be'], answer:0, explain:'Процес → **get used to**.' },
          { type:'choice', q:'The climbers aren\'t ready. They\'re still ___ to the altitude.', options:['getting used','used'], answer:0, explain:'Ще звикають → **getting used to**.' },
          { type:'choice', q:'After so much time in the desert, I ___ used to silence.', options:['\'m','get'], answer:0, explain:'Вже звик → **I\'m used to**.' },
          { type:'choice', q:'It was tough. We ___ used to living in such a cold climate.', options:['weren\'t','don\'t get'], answer:0, explain:'**weren\'t used to**.' },
          { type:'choice', q:'The food is very different, but the children will ___ used to it.', options:['get','be'], answer:0, explain:'Майбутній процес → **get used to**.' },
          { type:'choice', q:'I\'m not worried about being alone. I ___ to being alone.', options:['\'m used','used'], answer:0, explain:'**I\'m used to being**.' },
          { type:'choice', q:'She had to ___ used to driving on the left.', options:['get','be'], answer:0, explain:'**get used to**.' },
          { type:'choice', q:'When I was younger, I ___ hike every day.', options:['used to','was used to'], answer:0, explain:'Колишня звичка + інфінітив → **used to hike**.' },
          { type:'choice', q:'Living in a village was hard, but eventually he ___ used to it.', options:['got','wasn\'t'], answer:0, explain:'**got used to it**.' }
        ]
      },
      {
        title: 'Граматика: впиши слово',
        intro: 'Одне слово в кожен пропуск.',
        items: [
          { type:'gap', q:'When I was a child, my parents used ___ take me on long car rides.', hint:'1 слово', answer:['to'], explain:'**used to take**.' },
          { type:'gap', q:'I got used to ___ in small spaces for hours.', hint:'sit', answer:['sitting'], explain:'**get used to + -ing**.' },
          { type:'gap', q:'Travelling alone was hard at first, but I soon ___ used to it.', hint:'1 слово', answer:['got'], explain:'**got used to it**.' },
          { type:'gap', q:'Another thing I had to get ___ to was not speaking the language.', hint:'1 слово', answer:['used'], explain:'**get used to**.' },
          { type:'gap', q:'I ___ used to having difficulties communicating, and it felt strange.', hint:'wasn\'t', answer:['wasn\'t'], explain:'**wasn\'t used to**.' },
          { type:'gap', q:'You\'ll be OK! You\'ll get used ___ it!', hint:'1 слово', answer:['to'], explain:'**get used to it**.' }
        ]
      },
      {
        title: 'Подорожі: тексти й ідіоми',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'Local people warned him, but he had set his ___ on making the trip.', options:['mind','heart','head'], answer:0, explain:'**set his mind on**.' },
          { type:'choice', q:'He always tried to find experiences that were out of his comfort ___.', options:['zone','area','place'], answer:0, explain:'**out of his comfort zone**.' },
          { type:'choice', q:'After sixteen months, he was used to ___ on strangers.', options:['relying','rely','relied'], answer:0, explain:'**be used to + -ing**.' },
          { type:'choice', q:'Her ocean ___ with her husband lasted six years.', options:['voyage','destination','trip to'], answer:0, explain:'**voyage** — морська подорож.' },
          { type:'choice', q:'Her message was clear: nature is in ___.', options:['charge','control of','power'], answer:0, explain:'**be in charge**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Розкажи уголос про складний досвід. Вживай be/get used to і слова з уроку.',
      questions: [
        'Have you ever made a long or difficult journey? What was challenging?',
        'What is the best thing about travelling? What is the worst?',
        'Which journey sounds more challenging: walking across Asia or sailing across an ocean?',
        'When you started school or a new job, what did you have to get used to?',
        'What are you completely used to now that was difficult at first?',
        'Do you like going out of your comfort zone? Give an example.',
        'Is there a special journey you have set your mind on?'
      ],
      phrases: [
        'When I …, I had to get used to …',
        'After a while, I got used to …',
        'I\'m now completely used to …',
        'I\'m still not used to …',
        'It was tough, but really rewarding.',
        'It took me out of my comfort zone.'
      ]
    }
  },
  {
    level: 'B1+',
    lesson: '6C',
    title: "B1+ · 6C City transport",
    rules: [
      {
        title: 'Попросити повторити',
        text: '**just** робить прохання ввічливішим (у швидкому мовленні звучить /dʒəs/).',
        examples: [
          '*Can you **just say that last bit again**, please?*',
          '*Could you **just go through those options** again, please?*',
          '*I **didn\'t catch** what you said about the price.*',
          '*Can you **just repeat the bit about** the tickets?*'
        ]
      },
      {
        title: 'Перевірити, чи правильно зрозумів',
        text: 'Після цих фраз — твій переказ.',
        examples: [
          '*So **you\'re saying** … / So **what you mean is** …*',
          '***In other words**, we have to bring our own food.*',
          '***If I\'ve got this right**, … / So **have I got this right**?*',
          '*So **let me just check** … / **If I\'ve understood correctly**, …*',
          '*I **don\'t get** what you\'re saying.*'
        ]
      },
      {
        title: 'Міський транспорт',
        text: 'Корисні словосполучення.',
        examples: [
          '**rush hour, traffic jam, cycle lanes, speed limit**',
          '**book in advance, a small fee, unlimited travel, an additional charge**',
          '**public transport, car-sharing, bike-hire scheme**'
        ]
      }
    ],
    sections: [
      {
        title: 'Лексика: транспорт',
        intro: 'Впиши слово. Слова: rush hour, cycle lanes, fee, speed limit, unlimited, advance.',
        items: [
          { type:'gap', q:'I try to avoid travelling during ___ when there is so much traffic.', hint:'2 слова', answer:['rush hour'], explain:'**rush hour**.' },
          { type:'gap', q:'I only cycle in the city if there are plenty of ___.', hint:'2 слова', answer:['cycle lanes'], explain:'**cycle lanes**.' },
          { type:'gap', q:'For a small ___, the ticket can be sent to your home.', hint:'1 слово', answer:['fee'], explain:'**a small fee**.' },
          { type:'gap', q:'It\'s important to keep the ___ low in the city to avoid accidents.', hint:'2 слова', answer:['speed limit'], explain:'**speed limit**.' },
          { type:'gap', q:'My travel pass gives me ___ travel around the city.', hint:'1 слово', answer:['unlimited'], explain:'**unlimited travel**.' },
          { type:'gap', q:'Taxis are expensive, so I always book in ___.', hint:'1 слово', answer:['advance'], explain:'**book in advance**.' }
        ]
      },
      {
        title: 'Лексика: обери слово',
        intro: 'City transport.',
        items: [
          { type:'choice', q:'Bike-sharing helps cities ___ the amount of traffic.', options:['reduce','abandon','respect'], answer:0, explain:'**reduce**.' },
          { type:'choice', q:'If you return the bike late, you pay an ___ charge.', options:['additional','unlimited','small'], answer:0, explain:'**additional charge**.' },
          { type:'choice', q:'You might find yourself sitting in a traffic ___.', options:['jam','queue','hour'], answer:0, explain:'**traffic jam**.' },
          { type:'choice', q:'E-scooters are more ___ than buses.', options:['convenient','comfortable to','abandoned'], answer:0, explain:'**convenient**.' },
          { type:'choice', q:'Lisbon\'s tuk-tuks are electric and pollution-___.', options:['free','less','zero'], answer:0, explain:'**pollution-free**.' }
        ]
      },
      {
        title: 'Фрази: обери правильну форму',
        intro: 'Asking for and confirming information.',
        items: [
          { type:'choice', q:'Could you just ___ that last bit again, please?', options:['say','to say','saying'], answer:0, explain:'**Could you just say …**' },
          { type:'choice', q:'So, have I ___ this right?', options:['got','get','getting'], answer:0, explain:'**Have I got this right?**' },
          { type:'choice', q:'Could you just ___ through those options again?', options:['go','get','going'], answer:0, explain:'**go through**.' },
          { type:'choice', q:'Can you just ___ the bit about the prices?', options:['repeat','to repeat','repeating'], answer:0, explain:'**repeat**.' },
          { type:'choice', q:'If I\'ve understood ___, we\'re too late.', options:['correctly','correct','correcting'], answer:0, explain:'**correctly**.' },
          { type:'choice', q:'So what you ___ is we have to buy tickets over there.', options:['mean','meaning','to mean'], answer:0, explain:'**what you mean is**.' },
          { type:'choice', q:'So let me just ___ that I\'ve understood.', options:['check','checking','to check'], answer:0, explain:'**let me just check**.' },
          { type:'choice', q:'So you\'re ___ that the tour is fully booked.', options:['saying','say','telling'], answer:0, explain:'**you\'re saying**.' }
        ]
      },
      {
        title: 'Виправ помилку',
        intro: 'Впиши правильне слово.',
        items: [
          { type:'gap', q:'Sorry, could you just ___ through those options again? (не to go)', hint:'1 слово', answer:['go'], explain:'Після could — без to.' },
          { type:'gap', q:'So let me just ___. We need to leave by 9.30. (не checking)', hint:'1 слово', answer:['check'], explain:'**let me check**.' },
          { type:'gap', q:'Can you just ___ that last bit again? (не Can just you say)', hint:'1 слово', answer:['say'], explain:'**Can you just say …**' },
          { type:'gap', q:'I don\'t ___ what you\'re saying about the speed. (не got)', hint:'1 слово', answer:['get'], explain:'**I don\'t get …**' },
          { type:'gap', q:'I didn\'t ___ what you said about the payment. (не to catch)', hint:'1 слово', answer:['catch'], explain:'**I didn\'t catch …**' },
          { type:'gap', q:'So, in other ___, we need to return the car with a full tank. (не word)', hint:'1 слово', answer:['words'], explain:'**In other words**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Уяви, що ти турист і питаєш про екскурсію або транспорт. Перепитуй і уточнюй. Відповідай уголос.',
      questions: [
        'What is the best way to travel around your city? Why?',
        'Have you ever used an e-scooter, a bike-share or a tuk-tuk?',
        'What problems are there with transport in your city?',
        'Do you avoid rush hour? How?',
        'Recommend a tour or a trip in a city you know.',
        'Should cities have more cycle lanes? Why?'
      ],
      phrases: [
        'Could you just go through those options again?',
        'Sorry, can you say that last bit again?',
        'I didn\'t catch what you said about …',
        'So let me just check …',
        'Have I got this right?',
        'In other words, …'
      ]
    }
  },
  {
    level: 'B1+',
    lesson: '6D',
    title: "B1+ · 6D A city of tomorrow",
    rules: [
      {
        title: 'Чим відоме місце',
        text: 'Key phrases з уроку.',
        examples: [
          '*Oviedo **is famous for its** architecture.*',
          '*It\'s **well-known for its** cider.*',
          '*The cathedral **is world-famous**.*',
          '***One of the best-known** dishes **is** fabada.*',
          '***Another speciality of the region is** …*',
          '***When it comes to** language, the region even has its own.*',
          '***So, for example, let\'s take** …*',
          '***These traditions have stayed the same** for centuries.*'
        ]
      },
      {
        title: 'Головна думка + приклад',
        text: 'У тексті спочатку **головна думка**, потім **приклад**: *For example, … / For instance, … / One example is … / Another is …*',
        examples: [
          '*The innovators include a lot of expats. **For example**, there are people from Denmark and Ghana.*',
          '*The city focuses on technology. **For instance**, India\'s two biggest IT companies are based there.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Лексика з відео',
        intro: 'Слова: metropolis, expats, addictive, innovators, pace.',
        items: [
          { type:'gap', q:'It\'s become a teeming ___ of over 12 million.', hint:'1 слово', answer:['metropolis'], explain:'**metropolis** — мегаполіс.' },
          { type:'gap', q:'Among Shenzhen\'s population are a growing number of ___.', hint:'іноземці', answer:['expats'], explain:'**expats**.' },
          { type:'gap', q:'It\'s just the speed of change here. It\'s actually ___.', hint:'затягує', answer:['addictive'], explain:'**addictive**.' },
          { type:'gap', q:'___ from all over come here with their ideas.', hint:'1 слово', answer:['Innovators','innovators'], explain:'**innovators**.' },
          { type:'gap', q:'The ___ of change here is undeniable.', hint:'темп', answer:['pace'], explain:'**pace**.' }
        ]
      },
      {
        title: 'Лексика: обери слово',
        intro: 'A city of tomorrow.',
        items: [
          { type:'choice', q:'Until the 1970s, Shenzhen had just 30,000 ___.', options:['inhabitants','expats','innovators'], answer:0, explain:'**inhabitants** — мешканці.' },
          { type:'choice', q:'China is ___ both itself and the world.', options:['transforming','transporting','translating'], answer:0, explain:'**transform**.' },
          { type:'choice', q:'The company is ___ in Bengaluru.', options:['based','placed','founded on'], answer:0, explain:'**based in**.' },
          { type:'choice', q:'It invites ___ businesses to develop new technology.', options:['start-up','start-off','starting'], answer:0, explain:'**start-up**.' },
          { type:'choice', q:'The company has a ___: "Build today to create tomorrow."', options:['motto','title','slogan to'], answer:0, explain:'**motto** — девіз.' }
        ]
      },
      {
        title: 'Key phrases',
        intro: 'Впиши пропущене слово.',
        items: [
          { type:'gap', q:'Oviedo is famous ___ its architecture.', hint:'1 слово', answer:['for'], explain:'**famous for**.' },
          { type:'gap', q:'It\'s well-___ for its cider.', hint:'1 слово', answer:['known'], explain:'**well-known for**.' },
          { type:'gap', q:'One of the best-known dishes ___ fabada.', hint:'1 слово', answer:['is'], explain:'**One of … is …**' },
          { type:'gap', q:'Another ___ of the region is cheese.', hint:'фірмова страва', answer:['speciality'], explain:'**speciality**.' },
          { type:'gap', q:'When it ___ to language, the region even has its own.', hint:'1 слово', answer:['comes'], explain:'**When it comes to …**' },
          { type:'gap', q:'For ___, India\'s two biggest IT companies are based there.', hint:'наприклад', answer:['instance','example'], explain:'**For instance / For example**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Розкажи уголос про місто, яке чимось відоме. Потім придумай бізнес-ідею для цього міста.',
      questions: [
        'What might be interesting about living in Shenzhen? What might you dislike?',
        'How has the place where you grew up changed in your lifetime?',
        'What is your city or region famous for (food, architecture, traditions)?',
        'Which city in your country is a "city of tomorrow"? Why?',
        'Think of a business idea for your city. What would the company do and why there?',
        'What would your company motto be?'
      ],
      phrases: [
        '… is famous for its …',
        'It\'s well-known for its …',
        'One of the best-known … is …',
        'Another speciality of the region is …',
        'When it comes to …',
        'For example, … / For instance, …'
      ]
    }
  },
  {
    level: 'B1+',
    lesson: '7A',
    title: "B1+ · 7A Mix-up",
    rules: [
      {
        title: 'Непряма мова: час «на крок назад»',
        text: 'Після reporting verb у минулому дієслово зазвичай зсувається назад.',
        examples: [
          '*"I speak Spanish." → She told me that she **spoke** Spanish.*',
          '*"I\'m working from home." → She explained that she **was working** from home.*',
          '*"We went / have gone …" → He said they **had gone** …*',
          '*"I\'ll call you." → You said you **would** call me.*',
          '*"I can\'t help." → He replied that he **couldn\'t** help.*',
          'Якщо це досі правда або сказано щойно — можна не змінювати: *Han **says** he\'s on his way.*'
        ]
      },
      {
        title: 'Займенники, час і місце',
        text: 'Міняємо займенники й слова часу/місця.',
        examples: [
          '**now** → then; **yesterday** → the day before; **tomorrow** → the next day',
          '**two months ago** → two months before; **this afternoon** → that afternoon; **here** → there',
          '*"I\'m giving a party for **my** wife." → He said he was giving a party for **his** wife.*'
        ]
      },
      {
        title: 'Непрямі питання',
        text: 'Так/ні → **if / whether**. Порядок слів — як у ствердженні, **без do/did** і без знака питання.',
        examples: [
          '*"Do you speak English?" → She asked me **if I spoke** English.* ❌ *did I speak*',
          '*"Do you like the job?" → She wanted to know **whether I liked** the job.*',
          '*"Are you doing anything next Saturday?" → He asked if I **was doing** anything **the following** Saturday.*'
        ]
      },
      {
        title: 'Reporting verbs',
        text: 'Замість said вживай точніші дієслова. Наголос: **ANswer, ARgue, MENtion, PROmise, WONder** / **aGREE, comPLAIN, conFIRM, conVINCE, enQUIRE, exPLAIN, rePLY**.',
        examples: [
          '*She **wondered** if I was enjoying the work.*',
          '*He **warned** me that I\'d be in trouble.*',
          '*I **confirmed** that I\'d be there.*',
          '*I **enquired** whether we had to pay.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: перетвори в непряму мову',
        intro: 'Впиши одне слово.',
        items: [
          { type:'gap', q:'"I\'ll be there!" → I replied that I ___ be there.', hint:'1 слово', answer:['would','\'d'], explain:'will → **would**.' },
          { type:'gap', q:'"Do you like the job?" → She wanted to know ___ I liked the job.', hint:'1 слово', answer:['if','whether'], explain:'Так/ні → **if / whether**.' },
          { type:'gap', q:'"Have you had any problems?" → She asked whether I ___ had any problems.', hint:'1 слово', answer:['had','\'d'], explain:'present perfect → **past perfect**.' },
          { type:'gap', q:'"Are you doing anything next Saturday?" → He asked if I was doing anything the ___ Saturday.', hint:'1 слово', answer:['following','next'], explain:'**the following Saturday**.' },
          { type:'gap', q:'"I\'m giving a party." → He said he ___ giving a party.', hint:'1 слово', answer:['was'], explain:'am → **was**.' },
          { type:'gap', q:'"Can you come?" → He asked me if I ___ come.', hint:'1 слово', answer:['could'], explain:'can → **could**.' },
          { type:'gap', q:'"I\'ll keep it a secret." → I promised that I\'d ___ it a secret.', hint:'1 слово', answer:['keep'], explain:'**I\'d keep it a secret**.' },
          { type:'gap', q:'"My phone has just broken!" → Hakim complained that his phone ___ just broken.', hint:'1 слово', answer:['had'], explain:'**had just broken**.' }
        ]
      },
      {
        title: 'Граматика: обери правильно',
        intro: 'Reported speech.',
        items: [
          { type:'choice', q:'She asked me ___ English.', options:['if I spoke','did I speak','do I speak'], answer:0, explain:'**if I spoke** — прямий порядок.' },
          { type:'choice', q:'"We were planning to go to Japan." → They said they ___ planning to go.', options:['had been','have been','were be'], answer:0, explain:'past continuous → **past perfect continuous**.' },
          { type:'choice', q:'"I\'ll call you later." → You said you ___ call me later.', options:['would','will','had'], answer:0, explain:'**would**.' },
          { type:'choice', q:'"There are 7,000 languages." → Our lecturer tells us that there ___ 7,000 languages.', options:['are','were','had been'], answer:0, explain:'Досі правда + tells → **are**.' },
          { type:'choice', q:'"I was here yesterday." → He said he had been there ___.', options:['the day before','yesterday','tomorrow'], answer:0, explain:'yesterday → **the day before**.' },
          { type:'choice', q:'"Have we met before?" → She asked ___ met before.', options:['if we had','had we','if had we'], answer:0, explain:'**if we had met**.' }
        ]
      },
      {
        title: 'Reporting verbs',
        intro: 'Обери дієслово.',
        items: [
          { type:'choice', q:'She wanted to know if I was enjoying the work. = She ___ if I was enjoying the work.', options:['wondered','warned','argued'], answer:0, explain:'**wonder**.' },
          { type:'choice', q:'He told me that I\'d be in trouble. = He ___ me that I\'d be in trouble.', options:['warned','added','enquired'], answer:0, explain:'**warn**.' },
          { type:'choice', q:'I replied that I was sure I\'d go. = I ___ that I\'d go.', options:['confirmed','wondered','mentioned'], answer:0, explain:'**confirm**.' },
          { type:'choice', q:'And she said after that … = And she ___ that she didn\'t want to see me again.', options:['added','argued','enquired'], answer:0, explain:'**add**.' },
          { type:'choice', q:'I should have asked for information about the bill. = I should have ___ whether we had to pay.', options:['enquired','convinced','added'], answer:0, explain:'**enquire**.' },
          { type:'choice', q:'I said (without details) that I\'d had problems. = I ___ that I\'d had problems.', options:['mentioned','warned','argued'], answer:0, explain:'**mention**.' },
          { type:'choice', q:'My mistake made me feel sure I needed to study. = My mistake ___ me that I needed to study.', options:['convinced','confirmed','wondered'], answer:0, explain:'**convince**.' },
          { type:'choice', q:'I wanted to give reasons that it was a mix-up. = I wanted to ___ that it was a mix-up.', options:['argue','add','warn'], answer:0, explain:'**argue**.' }
        ]
      },
      {
        title: 'Лексика: способи говорити',
        intro: 'Обери слово.',
        items: [
          { type:'choice', q:'She ___ something in my ear so nobody else could hear.', options:['whispered','shouted','argued'], answer:0, explain:'**whisper** — шепотіти.' },
          { type:'choice', q:'Don\'t ___ — speak clearly!', options:['mumble','shout','warn'], answer:0, explain:'**mumble** — бурмотіти.' },
          { type:'choice', q:'It was just an ordinary ___.', options:['mix-up','mix','mixing'], answer:0, explain:'**mix-up** — плутанина.' },
          { type:'choice', q:'It ___ that he wasn\'t a guest at all.', options:['turned out','came out','found out'], answer:0, explain:'**It turned out that**.' },
          { type:'choice', q:'He went for a walk and got ___.', options:['lost','missing','lose'], answer:0, explain:'**get lost**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Розкажи уголос про непорозуміння. Переказуй розмови непрямою мовою, вживай різні reporting verbs.',
      questions: [
        'Has a misunderstanding ever happened to you? What happened?',
        'Which situation from the podcast was the most embarrassing?',
        'Are there English words you often make mistakes with?',
        'Tell me about a funny conversation you had recently. What did people say?',
        'Retell a phone or text message conversation in reported speech.',
        'Have you ever been to the wrong place or at the wrong time? What happened?'
      ],
      phrases: [
        'Something funny happened a few days ago …',
        'She asked me if …',
        'He told me that …',
        'I explained / replied / mentioned that …',
        'It turned out that …',
        'Funny thing is, …'
      ]
    }
  },
  {
    level: 'B1+',
    lesson: '7B',
    title: "B1+ · 7B Oversharing",
    rules: [
      {
        title: 'Пасив: be + 3-тя форма',
        text: 'Фокус на тому, **з ким / чим** відбувається дія, а не хто робить.',
        examples: [
          'Present simple: *English **is spoken** in most cities.*',
          'Present continuous: *His profile **is being analysed**.*',
          'Past simple: *It **was made** a thousand years ago.*',
          'Present perfect: *Her photo **has been posted** 5,000 times.*',
          'Future: *The school **will be completed** next year. / We\'re **going to be met** at the station.*'
        ]
      },
      {
        title: 'Коли вживаємо пасив',
        text: 'Коли виконавець **очевидний, невідомий або неважливий**. Якщо важливий — **by**.',
        examples: [
          '*Jude **was arrested** at the festival.* (очевидно — поліція)',
          '*The museum **was built** in the 1980s.* (невідомо, хто)',
          '*The play was written **by** Shakespeare.*'
        ]
      },
      {
        title: 'just, yet, still, already у пасиві',
        text: 'Позиція прислівників.',
        examples: [
          '*My train **has just been** cancelled.*',
          '*The report **has already been** signed, but it **hasn\'t been sent yet**.*',
          '*I **still haven\'t been** paid.*'
        ]
      },
      {
        title: 'get + 3-тя форма',
        text: 'Розмовно, коли щось **неочікуване або погане**.',
        examples: [
          '*He ended up **getting fired**.*',
          '*I **got stopped** by the police last night!*'
        ]
      }
    ],
    sections: [
      {
        title: 'Лексика: комп\'ютер',
        intro: 'Обери слово.',
        items: [
          { type:'choice', q:'Unwanted emails with advertisements are called ___.', options:['spam','pop-ups','tags'], answer:0, explain:'**spam**.' },
          { type:'choice', q:'I ___ my files to a hard drive every week.', options:['back up','forward','tag'], answer:0, explain:'**back up** — резервна копія.' },
          { type:'choice', q:'A small window with an advert that suddenly appears is a ___.', options:['pop-up','profile','username'], answer:0, explain:'**pop-up**.' },
          { type:'choice', q:'When I see something funny online, I ___ it to all my friends.', options:['forward','back up','post up'], answer:0, explain:'**forward** — переслати.' },
          { type:'choice', q:'I never use my real name as my ___.', options:['username','profile','spam'], answer:0, explain:'**username**.' },
          { type:'choice', q:'It annoys me when someone ___ me in a photo without asking.', options:['tags','posts','forwards'], answer:0, explain:'**tag**.' },
          { type:'choice', q:'Think twice before you ___ a photo online.', options:['post','back up','enquire'], answer:0, explain:'**post**.' },
          { type:'choice', q:'Employers often look at your social media ___.', options:['profile','username','spam'], answer:0, explain:'**profile**.' }
        ]
      },
      {
        title: 'Граматика: active чи passive?',
        intro: 'Обери правильну форму.',
        items: [
          { type:'choice', q:'By now her photo ___ 5,000 times online.', options:['has already been posted','has already posted'], answer:0, explain:'Фото публікують → **passive**.' },
          { type:'choice', q:'At this very moment, his profile ___ by his future employer.', options:['is being analysed','is analysing'], answer:0, explain:'**is being analysed**.' },
          { type:'choice', q:'These days children ___ plenty of information about oversharing.', options:['are given','give'], answer:0, explain:'**are given**.' },
          { type:'choice', q:'No one in the UK ___ to court yet.', options:['has been taken','was taken'], answer:0, explain:'**yet** → present perfect: **has been taken**.' },
          { type:'choice', q:'He took two days off and ended up ___.', options:['getting fired','get fired'], answer:0, explain:'**end up + -ing**: getting fired.' },
          { type:'choice', q:'She ___ this email to me last night.', options:['forwarded','was forwarded','has been forwarded'], answer:0, explain:'Вона зробила → active, past simple.' },
          { type:'choice', q:'Nadya\'s wedding ___ next June.', options:['will be held','will hold','is going to hold'], answer:0, explain:'**will be held**.' },
          { type:'choice', q:'That desk ___ at the moment.', options:['is being used','is using','has used'], answer:0, explain:'**is being used**.' },
          { type:'choice', q:'A lot of work ___ since 2010 to develop a cure.', options:['has been done','has done','was done'], answer:0, explain:'**since** → **has been done**.' }
        ]
      },
      {
        title: 'Граматика: впиши пасив',
        intro: 'Поставь дієслово в пасив.',
        items: [
          { type:'gap', q:'The water ___ exactly before it is added to the mixture.', hint:'measure', answer:['is measured'], explain:'**is measured**.' },
          { type:'gap', q:'A new formula has recently ___.', hint:'discover', answer:['been discovered'], explain:'**has recently been discovered**.' },
          { type:'gap', q:'Tests ___ out at the moment.', hint:'carry', answer:['are being carried'], explain:'**are being carried out**.' },
          { type:'gap', q:'The results ___ in a paper next year.', hint:'publish', answer:['will be published'], explain:'**will be published**.' },
          { type:'gap', q:'I\'m in a bad mood. I\'ve just ___ a spam email.', hint:'send', answer:['been sent'], explain:'**I\'ve just been sent**.' },
          { type:'gap', q:'All my work ___ in the cloud.', hint:'store', answer:['is stored'], explain:'**is stored**.' },
          { type:'gap', q:'Last week a friend of mine ___ and lost a lot of money.', hint:'trick', answer:['was tricked','got tricked'], explain:'**was / got tricked**.' }
        ]
      },
      {
        title: 'Стаття: Share with care',
        intro: 'Обери слово.',
        items: [
          { type:'choice', q:'Think ___ before you post something.', options:['twice','two','double'], answer:0, explain:'**think twice**.' },
          { type:'choice', q:'If in ___, don\'t post it.', options:['doubt','danger','consent'], answer:0, explain:'**If in doubt**.' },
          { type:'choice', q:'In France children can take their parents to ___ for oversharing.', options:['court','police','law'], answer:0, explain:'**take to court**.' },
          { type:'choice', q:'He was on ___ because of a shoulder injury.', options:['leave','holiday off','break'], answer:0, explain:'**on leave**.' },
          { type:'choice', q:'In many countries ___ is required to share a photo of someone.', options:['consent','privacy','permit'], answer:0, explain:'**consent** — згода.' }
        ]
      }
    ],
    speaking: {
      intro: 'Обговори уголос, вживай пасив і фрази для дискусії (That\'s a good point, but … / Don\'t you think …?).',
      questions: [
        'What are the dangers of posting photos of yourself and others online?',
        'Should parents ask their children before posting photos of them?',
        'Is it OK for employers to look at job applicants\' social media?',
        'Have you ever been tagged in a photo you didn\'t like?',
        'Do you back up your files? How?',
        'What laws should be made to protect people online?'
      ],
      phrases: [
        'That\'s a good point, but …',
        'Another thing is …',
        'Actually, …',
        'Don\'t you think that …?',
        'And the key thing is …',
        'Photos are often posted / shared without …'
      ]
    }
  },
  {
    level: 'B1+',
    lesson: '7C',
    title: "B1+ · 7C Conversation savers",
    rules: [
      {
        title: 'Почати розмову або нову тему',
        text: 'Фрази для старту.',
        examples: [
          '***How do you know** Philomena?*',
          '***Are you at all interested in** cooking?*',
          '***Can you recommend / Do you know** any good cafés near here?*',
          '***That\'s such a great** T-shirt! / **Nice** ring!*'
        ]
      },
      {
        title: 'Короткі уточнюючі питання',
        text: 'Інтонація в коротких питаннях зазвичай **йде вниз**.',
        examples: [
          '**приклад:** *Such as? / For instance? / Like what?*',
          '**причина:** *Why\'s that? / Why not? / How come? / Because?*',
          '**що далі:** *And then? / And after that?*'
        ]
      },
      {
        title: 'Інші питання і реакції',
        text: 'Показуй інтерес.',
        examples: [
          '***How did you get into** that?*',
          '***What do you mean by** "researching new flavours"?*',
          '***How did that make you feel?***',
          '*Oh? / Really? / Did you? / **That sounds** amazing / terrible!*'
        ]
      },
      {
        title: 'Прислівники-підсилювачі',
        text: '**perfectly / totally** = повністю (з normal, fine); **extremely** = дуже; **particularly** = особливо; **fairly** = досить; **slightly** = трохи (часто з негативним).',
        examples: [
          '*It\'s a **perfectly** normal experience.*',
          '*That\'s **totally** fine.*',
          '*That would be **slightly** strange.* ❌ *slightly good*'
        ]
      }
    ],
    sections: [
      {
        title: 'Лексика: прислівники',
        intro: 'Обери прислівник, який підходить.',
        items: [
          { type:'choice', q:'I\'m ___ good at talking to strangers.', options:['extremely','slightly'], answer:0, explain:'**slightly** вживаємо з негативними ідеями.' },
          { type:'choice', q:'It\'s ___ normal to feel awkward sometimes.', options:['perfectly','slightly'], answer:0, explain:'**perfectly normal**.' },
          { type:'choice', q:'I think most people are ___ interesting.', options:['fairly','totally'], answer:0, explain:'**fairly interesting** (totally interesting — неприродно).' },
          { type:'choice', q:'Good body language can be ___ powerful.', options:['extremely','slightly'], answer:0, explain:'**extremely powerful**.' },
          { type:'choice', q:'I find it ___ strange when people don\'t ask me questions.', options:['slightly','perfectly'], answer:0, explain:'**slightly strange**.' },
          { type:'choice', q:'If they ask me a personal question, that\'s ___ fine.', options:['totally','fairly'], answer:0, explain:'**totally / perfectly fine**.' },
          { type:'choice', q:'Listen for a detail that\'s ___ interesting.', options:['particularly','perfectly'], answer:0, explain:'**particularly** — особливо.' }
        ]
      },
      {
        title: 'Фрази: доповни діалог',
        intro: 'Впиши одне слово.',
        items: [
          { type:'gap', q:'Paul: And how do you ___ Celia?', hint:'1 слово', answer:['know'], explain:'**How do you know …?**' },
          { type:'gap', q:'Paul: Oh. How did you ___ into that?', hint:'1 слово', answer:['get'], explain:'**How did you get into …?**' },
          { type:'gap', q:'Denise: It covers all sorts of other things. Paul: ___ as?', hint:'1 слово', answer:['Such','such'], explain:'**Such as?**' },
          { type:'gap', q:'Paul: What do you ___ by "researching new flavours"?', hint:'1 слово', answer:['mean'], explain:'**What do you mean by …?**' },
          { type:'gap', q:'Denise: I once developed a banana-flavoured crisp. Paul: That ___ terrible!', hint:'1 слово', answer:['sounds'], explain:'**That sounds …**' },
          { type:'gap', q:'Paul: I was a waiter there, but I left. Denise: Really? Why\'s ___?', hint:'1 слово', answer:['that'], explain:'**Why\'s that?**' },
          { type:'gap', q:'Denise: How ___? Paul: They were always complaining.', hint:'1 слово', answer:['come'], explain:'**How come?**' },
          { type:'gap', q:'Denise: How did that ___ you feel?', hint:'1 слово', answer:['make'], explain:'**How did that make you feel?**' }
        ]
      },
      {
        title: 'Виправ помилку',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'Which is correct?', options:['How do you know Philomena?','How you know Philomena?'], answer:0, explain:'Потрібне **do**.' },
          { type:'choice', q:'Which is correct?', options:['Did you really?','You did really?'], answer:0, explain:'**Did you really?**' },
          { type:'choice', q:'Which is correct?', options:['Sounds interesting.','Sounds are interesting.'], answer:0, explain:'**Sounds interesting.**' },
          { type:'choice', q:'Which is correct?', options:['What exactly do you mean by that?','What exactly mean you by that?'], answer:0, explain:'**do you mean**.' },
          { type:'choice', q:'Which is correct?', options:['Are you at all interested in design?','Are you all at interested in design?'], answer:0, explain:'**at all interested**.' },
          { type:'choice', q:'Which is correct?', options:['How did that make you feel?','How did that made you felt?'], answer:0, explain:'Після did — інфінітив.' }
        ]
      },
      {
        title: 'Як вести розмову (стаття)',
        intro: 'Обери слово.',
        items: [
          { type:'choice', q:'Don\'t stick with small ___.', options:['talk','chat','speech'], answer:0, explain:'**small talk**.' },
          { type:'choice', q:'Avoid ___ questions.', options:['yes/no','power','open'], answer:0, explain:'Уникай **yes/no** питань.' },
          { type:'choice', q:'Make eye ___, but not too much.', options:['contact','look','touch'], answer:0, explain:'**make eye contact**.' },
          { type:'choice', q:'If the energy really isn\'t there, ___ on.', options:['move','go off','give'], answer:0, explain:'**move on**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Поговори 2 хвилини на кожну тему. Став уточнюючі питання (Such as? Why\'s that? How come?) і вживай прислівники.',
      questions: [
        'Do you enjoy parties where you don\'t know many people? Why?',
        'What do you usually talk about with people you don\'t know?',
        'What do you do to keep a conversation going?',
        'Talk about your job or studies. How did you get into it?',
        'Talk about a recent trip or holiday.',
        'Talk about a book, film or series you\'re particularly interested in.'
      ],
      phrases: [
        'How do you know …?',
        'How did you get into that?',
        'Such as? / How come? / Why\'s that?',
        'What do you mean by …?',
        'That sounds amazing / terrible!',
        'I\'m particularly interested in …',
        'I\'m slightly tired of …'
      ]
    }
  },
  {
    level: 'B1+',
    lesson: '7D',
    title: "B1+ · 7D A good communicator",
    rules: [
      {
        title: 'so і not замість цілого речення',
        text: '**think so, hope so, suppose so, guess so** — «так». Заперечення: **hope not, suppose not, guess not**, але **I don\'t think so**.',
        examples: [
          '*Are you going to the party? — I **think so**.*',
          '*Has Angus gone home? — I **hope not**.*',
          '*Can I borrow your phone? — I **suppose so**.* (неохоче)',
          '*Did Elena finish? — I **don\'t think so**.* (не *I think not*)',
          '*It\'s important. — Yes, I **told her so**.*'
        ]
      },
      {
        title: 'to замість дієслова',
        text: '**want to, would like to, love to, try to** — без повтору дієслова. Заперечення: **don\'t want to, try not to**.',
        examples: [
          '*Would you like to go out? — I**\'d love to**.*',
          '*My parents expected me to go to college, but I **didn\'t want to**.*',
          '*Don\'t work too hard. — I**\'ll try not to**.*',
          'З be: *Do you want to be an actor? — I**\'d like to be**.*'
        ]
      },
      {
        title: 'Допоміжні дієслова',
        text: '**do / does / did** замість дієслова.',
        examples: [
          '*I hardly ever go to the gym, but my wife **does**.*',
          '*She promised she\'d send a video and she **did**.*',
          '*I didn\'t see John, but Mary **did**.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: короткі відповіді',
        intro: 'Обери правильну відповідь.',
        items: [
          { type:'choice', q:'Are you a good communicator? — I hope ___.', options:['so','it','yes'], answer:0, explain:'**I hope so.**' },
          { type:'choice', q:'Do you want to be a better communicator? — I\'d like ___.', options:['to','it','so'], answer:0, explain:'**I\'d like to (be).**' },
          { type:'choice', q:'Do you think it\'s impossible to improve? — I hope ___.', options:['not','no','don\'t'], answer:0, explain:'**I hope not.**' },
          { type:'choice', q:'Is it going to rain? — I ___.', options:['don\'t think so','think not so','not think so'], answer:0, explain:'**I don\'t think so.**' },
          { type:'choice', q:'Don\'t be late tomorrow. — I\'ll try ___.', options:['not to','to not','don\'t'], answer:0, explain:'**try not to**.' },
          { type:'choice', q:'Shall we invite Terry? — I don\'t really ___, but I suppose we must.', options:['want to','want','want it'], answer:0, explain:'**don\'t want to**.' },
          { type:'choice', q:'Sometimes you\'re too strict. — OK, I\'ll try not ___.', options:['to be','to','be'], answer:0, explain:'З be: **try not to be**.' },
          { type:'choice', q:'Can I borrow your car? — I ___, but bring it back by six.', options:['suppose so','suppose','suppose it'], answer:0, explain:'**I suppose so**.' }
        ]
      },
      {
        title: 'Граматика: впиши слово',
        intro: 'Слова: does, did, so, to, be.',
        items: [
          { type:'gap', q:'I hardly ever go to the gym, but my wife ___. She goes every day.', hint:'1 слово', answer:['does'], explain:'**does**.' },
          { type:'gap', q:'Megan promised she\'d send me a video of the wedding and she ___.', hint:'1 слово', answer:['did'], explain:'**did**.' },
          { type:'gap', q:'Do you think it\'ll snow? — I really hope ___. I have to drive.', hint:'1 слово', answer:['not'], explain:'**hope not**.' },
          { type:'gap', q:'I didn\'t take up running. I really wanted ___, but I didn\'t have time.', hint:'1 слово', answer:['to'], explain:'**wanted to**.' },
          { type:'gap', q:'Are you buying that car? — I suppose ___, even though it\'s expensive.', hint:'1 слово', answer:['so'], explain:'**I suppose so**.' },
          { type:'gap', q:'You seem calm in every situation. — Well, I\'d like to ___, but I\'m not.', hint:'1 слово', answer:['be'], explain:'**I\'d like to be**.' },
          { type:'gap', q:'Did you back it up? — I don\'t think ___.', hint:'1 слово', answer:['so'], explain:'**I don\'t think so**.' },
          { type:'gap', q:'Stay calm! — I\'m trying ___!', hint:'1 слово', answer:['to'], explain:'**I\'m trying to**.' }
        ]
      },
      {
        title: 'Лексика: спілкування',
        intro: 'Обери слово.',
        items: [
          { type:'choice', q:'It\'s easier to work face to ___ with people.', options:['face','person','eye'], answer:0, explain:'**face to face**.' },
          { type:'choice', q:'Practice makes ___.', options:['perfect','better','good'], answer:0, explain:'**Practice makes perfect.**' },
          { type:'choice', q:'I\'m not thinking about how I\'m coming ___ to other people.', options:['across','over','out'], answer:0, explain:'**come across** — справляти враження.' },
          { type:'choice', q:'When you\'re under ___, choosing the right words can be difficult.', options:['pressure','stress on','press'], answer:0, explain:'**under pressure**.' },
          { type:'choice', q:'Singing lessons helped me ___ my voice.', options:['project','throw','put'], answer:0, explain:'**project my voice**.' },
          { type:'choice', q:'Take a dancing class to build your ___.', options:['confidence','confident','communication'], answer:0, explain:'**build your confidence**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос, починай з короткої відповіді (I think so / I hope so / I\'d like to / I try not to), а потім поясни.',
      questions: [
        'Are you a good communicator?',
        'In what situations do you have difficulty communicating?',
        'Do you think you\'re good at giving a speech?',
        'Would you like to get better at talking on the phone in English?',
        'Do you avoid talking to people sometimes?',
        'Which is harder for you: face to face or video meetings? Why?',
        'Give advice to a friend who is nervous about giving a speech.'
      ],
      phrases: [
        'I (don\'t) think so.',
        'I hope so. / I hope not.',
        'I guess so. / I suppose so.',
        'I\'d like to. / I want to.',
        'I\'m going to try (to).',
        'I try not to.',
        'Practice makes perfect.'
      ]
    }
  },
  {
    level: 'B1+',
    lesson: '8A',
    title: "B1+ · 8A Wise words",
    rules: [
      {
        title: 'Third conditional',
        text: 'Уявна ситуація в **минулому** (її вже не змінити), часто — жаль. **If + past perfect, would have + 3-тя форма**.',
        examples: [
          '*If I **had woken up** on time, I **wouldn\'t have missed** the bus.*',
          '*If I**\'d realised** this, I **would have had** more fun at school.*',
          '*We **would have left** early if we**\'d known** about the traffic.*',
          'Менш певно: **could have / might have**: *If I\'d known she was there, I **might have** come.*'
        ]
      },
      {
        title: 'should have / shouldn\'t have',
        text: 'Жаль про минуле: треба було / не треба було.',
        examples: [
          '*I **should have studied** more.* (не вчився — шкодую)',
          '*I **shouldn\'t have eaten** so much. Now I feel ill.*',
          '*I **should have bought** my ticket yesterday.*'
        ]
      },
      {
        title: 'Вимова',
        text: 'У швидкому мовленні **have** звучить слабко.',
        examples: [
          '*should have* → /ʃʊdəv/ («шудев»)',
          '*would have* → /wʊdəv/; *wouldn\'t have* → /wʊdntəv/',
          '*If I\'d known* — I\'d = I had'
        ]
      },
      {
        title: 'Фрази для порад',
        text: 'Зі списку девізів.',
        examples: [
          '**Be careful not to** … / **Stop worrying about** … / **Don\'t be afraid to** … / **Don\'t take life too seriously.**',
          '**Take time to** think … — не поспішай',
          '**Pay attention to** … — зосередься',
          '**Be ready to** … — будь готовий',
          '**Make the most of** … — використай максимально'
        ]
      }
    ],
    sections: [
      {
        title: 'Лексика: поради',
        intro: 'Обери правильне слово.',
        items: [
          { type:'choice', q:'Be careful ___ to always take the safest option.', options:['not','no','don\'t'], answer:0, explain:'**Be careful not to …**' },
          { type:'choice', q:'Stop ___ about where you\'ll be in the future.', options:['worrying','to worry','worry'], answer:0, explain:'**stop + -ing**.' },
          { type:'choice', q:'Take ___ to think before you give your opinions.', options:['time','care','a moment of'], answer:0, explain:'**Take time to …**' },
          { type:'choice', q:'Make the ___ of your time on Earth.', options:['most','best of','more'], answer:0, explain:'**make the most of**.' },
          { type:'choice', q:'Don\'t be ___ to do something new.', options:['afraid','scared of','fear'], answer:0, explain:'**Don\'t be afraid to …**' },
          { type:'choice', q:'Don\'t take life too ___.', options:['seriously','serious','hard'], answer:0, explain:'**take life seriously**.' },
          { type:'choice', q:'Be ___ to act even if it seems too late.', options:['ready','prepare','careful'], answer:0, explain:'**Be ready to …**' },
          { type:'choice', q:'Pay ___ to the world around you.', options:['attention','interest','care'], answer:0, explain:'**pay attention to**.' }
        ]
      },
      {
        title: 'Граматика: third conditional',
        intro: 'Обери правильну форму.',
        items: [
          { type:'choice', q:'You ___ your exams if you\'d studied more.', options:['would have passed','had passed'], answer:0, explain:'Результат → **would have passed**.' },
          { type:'choice', q:'If they ___ to their parents, they wouldn\'t have got into trouble.', options:['had listened','listened'], answer:0, explain:'Після if → **had listened**.' },
          { type:'choice', q:'If I\'d known where you were, I ___ worried!', options:['wouldn\'t have been','didn\'t be'], answer:0, explain:'**wouldn\'t have been**.' },
          { type:'choice', q:'If you ___ the job offer, what would you have done?', options:['had received','would have received'], answer:0, explain:'**had received**.' },
          { type:'choice', q:'They ___ if she hadn\'t told them.', options:['wouldn\'t have known','knew'], answer:0, explain:'**wouldn\'t have known**.' },
          { type:'choice', q:'If I ___ my keys, I would have been home earlier.', options:['hadn\'t lost','didn\'t lose'], answer:0, explain:'**hadn\'t lost**.' },
          { type:'choice', q:'She ___ that car if she\'d had enough money.', options:['might have bought','had bought'], answer:0, explain:'**might have bought**.' },
          { type:'choice', q:'If we\'d known you needed help, we ___ earlier.', options:['could have come','could come'], answer:0, explain:'**could have come**.' }
        ]
      },
      {
        title: 'Граматика: should have',
        intro: 'Впиши одне слово.',
        items: [
          { type:'gap', q:'You didn\'t listen to the teacher. → You should have ___ to the teacher\'s advice.', hint:'listen', answer:['listened'], explain:'**should have listened**.' },
          { type:'gap', q:'I\'m tired. I went to bed at 4 a.m. → I ___ have gone to bed so late.', hint:'1 слово', answer:['shouldn\'t','should not'], explain:'**shouldn\'t have gone**.' },
          { type:'gap', q:'If I ___ been awake, I would have seen the wave coming.', hint:'1 слово', answer:['had','\'d'], explain:'**If I had been …**' },
          { type:'gap', q:'I shouldn\'t ___ taken that book to the beach.', hint:'1 слово', answer:['have'], explain:'**shouldn\'t have taken**.' },
          { type:'gap', q:'If I\'d got her earlier, she ___ have been such a bad dog.', hint:'1 слово', answer:['wouldn\'t','would not'], explain:'**wouldn\'t have been**.' },
          { type:'gap', q:'If I\'d known it would get so cold, I ___ have brought the plants inside.', hint:'1 слово', answer:['would','\'d'], explain:'**would have brought**.' }
        ]
      },
      {
        title: 'Поради різних поколінь',
        intro: 'Обери слово з тексту.',
        items: [
          { type:'choice', q:'John (19): Make the ___ of your schooldays.', options:['most','best','more'], answer:0, explain:'**make the most of**.' },
          { type:'choice', q:'Indira (28): Spend less time ___ about stuff.', options:['worrying','worry','to worry'], answer:0, explain:'**spend time + -ing**.' },
          { type:'choice', q:'Alexandra (40): You don\'t have to ___ every argument.', options:['win','won','beat'], answer:0, explain:'**win an argument**.' },
          { type:'choice', q:'Lisbeth (65): Be ___ and don\'t compare your life to others.', options:['grateful','great','gratitude'], answer:0, explain:'**be grateful**.' },
          { type:'choice', q:'Lee (100): ___ yourself and everyone else.', options:['Forgive','Forget','Regret'], answer:0, explain:'**Forgive**.' },
          { type:'choice', q:'Lee: Don\'t waste your energy on ___.', options:['what-ifs','regrets of','would-haves'], answer:0, explain:'**what-ifs**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос. Вживай third conditional, should have і фрази порад.',
      questions: [
        'Do you have a favourite motto? What does it mean to you?',
        'Which advice from the article do you like best? Why?',
        'Last night / last week, what should you have done differently?',
        'When you were younger, what shouldn\'t you have done?',
        'If you had known then what you know now, what would you have done differently?',
        'Describe a decision you regret. What advice would you give someone in that situation?',
        'Do our views on the past change as we get older?'
      ],
      phrases: [
        'If I\'d known …, I would have …',
        'I should have … / I shouldn\'t have …',
        'My advice would be to make the most of …',
        'Don\'t be afraid to …',
        'Stop worrying about …',
        'Maybe. But if you\'d …, you wouldn\'t have …'
      ]
    }
  },
  {
    level: 'B1+',
    lesson: '8B',
    title: "B1+ · 8B Life lessons",
    rules: [
      {
        title: 'would — звичка в минулому',
        text: '**would + інфінітив** — про те, що регулярно робили в минулому. **\'d** тут = would.',
        examples: [
          '*My father **would read** to me every night.*',
          '*Pappa **would bring** these things home and tell me a story.*',
          '*We**\'d play** for hours and hours.*'
        ]
      },
      {
        title: 'would ≠ стан',
        text: 'Для **станів** (be, love, have, think, live …) would не вживаємо — тільки **used to** або past simple.',
        examples: [
          '✅ *As a child, I **used to love** reading.* / *I **loved** reading.*',
          '❌ *As a child, I would be very curious.* → ✅ *I **was** very curious.*',
          '❌ *I would live in New York.* → ✅ *I **used to live** in New York.*'
        ]
      },
      {
        title: 'Порядок слів з always, often',
        text: '**would** стоїть **перед** прислівником, **used to** — **після**.',
        examples: [
          '*We **would always** see them in the afternoon.*',
          '*We **always used to** see them in the afternoon.*'
        ]
      },
      {
        title: 'Слова-зв\'язки: причина і наслідок',
        text: 'У біографії.',
        examples: [
          '**наслідок:** *so, consequently, as a result (of this), as a consequence*',
          '**причина:** *because (of this), as, for this reason*',
          '*They fell in love and, **as a result of this**, Olga moved to Canada.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Лексика: навчання',
        intro: 'Обери слово.',
        items: [
          { type:'choice', q:'Playing the piano has been my ___ passion.', options:['lifelong','longlife','whole'], answer:0, explain:'**lifelong passion**.' },
          { type:'choice', q:'My grandmother always ___ me to study hard.', options:['encouraged','inspired to','motivated by'], answer:0, explain:'**encourage sb to do**.' },
          { type:'choice', q:'I look at other people\'s work to ___ me.', options:['inspire','encourage to','master'], answer:0, explain:'**inspire** — надихати.' },
          { type:'choice', q:'I\'m trying to ___ the art of baking perfect bread.', options:['master','deepen','achieve to'], answer:0, explain:'**master** — опанувати.' },
          { type:'choice', q:'A holiday in Athens ___ his interest in archaeology.', options:['deepened','mastered','motivated'], answer:0, explain:'**deepen interest**.' },
          { type:'choice', q:'In my work, I am ___ by wanting to help people.', options:['motivated','encouraged','fascinated to'], answer:0, explain:'**motivated by**.' },
          { type:'choice', q:'At school I worked hard and ___ good grades.', options:['achieved','made','did'], answer:0, explain:'**achieve good grades**.' },
          { type:'choice', q:'Priscilla made good ___ in school.', options:['progress','progresses','advance'], answer:0, explain:'**make good progress** (незлічуване).' }
        ]
      },
      {
        title: 'Фразові дієслова',
        intro: 'Впиши частку: up або down.',
        items: [
          { type:'gap', q:'She hopes to inspire others to dream ___ ideas to solve the world\'s problems.', hint:'1 слово', answer:['up'], explain:'**dream up**.' },
          { type:'gap', q:'She wanted to pass her knowledge ___ to the next generation.', hint:'1 слово', answer:['down'], explain:'**pass down**.' },
          { type:'gap', q:'She grew ___ without free primary education.', hint:'1 слово', answer:['up'], explain:'**grow up**.' },
          { type:'gap', q:'This coin turned ___ inside a sack from Santos.', hint:'1 слово', answer:['up'], explain:'**turn up** — знайтися.' },
          { type:'gap', q:'I picked ___ some Spanish when I lived in Madrid.', hint:'1 слово', answer:['up'], explain:'**pick up** — навчитися.' }
        ]
      },
      {
        title: 'Граматика: would чи used to?',
        intro: 'Обери варіант, який підходить. (Якщо можливі обидва — обирай would.)',
        items: [
          { type:'choice', q:'People ___ go to the bank in person and queue.', options:['would','used'], answer:0, explain:'Дія-звичка → **would**.' },
          { type:'choice', q:'It ___ be really difficult to find someone at a concert.', options:['used to','would'], answer:0, explain:'Стан (be) → **used to**.' },
          { type:'choice', q:'We ___ get really bored waiting for the doctor.', options:['would always','always would'], answer:0, explain:'**would always**.' },
          { type:'choice', q:'As a child I ___ eating ice cream.', options:['used to love','would love'], answer:0, explain:'love — стан → **used to love**.' },
          { type:'choice', q:'I ___ in New York.', options:['used to live','would live'], answer:0, explain:'Стан → **used to live**.' },
          { type:'choice', q:'When I was six, I ___ the bus to school every day.', options:['would take','would took'], answer:0, explain:'**would take**.' },
          { type:'choice', q:'When he was a teenager, Frank ___ he would become a lawyer.', options:['used to think','would think'], answer:0, explain:'think (думка) — стан → **used to think**.' },
          { type:'choice', q:'We ___ visit our grandparents twice a month.', options:['would often','often would'], answer:0, explain:'**would often**.' }
        ]
      },
      {
        title: 'Історія Ганса Рослінга',
        intro: 'Впиши would / \'d + дієслово.',
        items: [
          { type:'gap', q:'I ___ the same question every time: "Did you find anything today?"', hint:'ask', answer:['would ask','\'d ask'], explain:'**would ask**.' },
          { type:'gap', q:'Pappa ___ these things home and tell me a story.', hint:'bring', answer:['would bring','\'d bring'], explain:'**would bring**.' },
          { type:'gap', q:'He ___ me sit on his lap and open the world atlas.', hint:'let', answer:['would let','\'d let'], explain:'**would let**.' },
          { type:'gap', q:'"This coin turned up inside a sack," he ___, pointing at the map.', hint:'say', answer:['would say','\'d say'], explain:'**would say**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос. Вживай would для звичок у минулому і слова з уроку.',
      questions: [
        'Do you have an interest that you\'ve had since you were a child? How did it start?',
        'Who encouraged or inspired you when you were young? What would they do?',
        'Tell me three things you and your family would do when you were younger.',
        'What qualities are important in a mentor?',
        'Is it ever too late to learn something new? Give an example.',
        'Tell me about your childhood hero.'
      ],
      phrases: [
        'When I was younger, we would always …',
        'My grandmother would …',
        'I used to love …',
        'She encouraged me to …',
        'It\'s been my lifelong passion.',
        'As a result of this, I decided to …'
      ]
    }
  },
  {
    level: 'B1+',
    lesson: '8C',
    title: "B1+ · 8C One thing I know…",
    rules: [
      {
        title: 'Початок презентації',
        text: 'Привітай, назви тему, залучи аудиторію.',
        examples: [
          '***Thanks for coming / joining me.***',
          '***Today I\'m going to / I plan to talk about** …*',
          '***To begin with,** I\'ll describe …*',
          '***Can I just get a show of hands** for all the people who …?*'
        ]
      },
      {
        title: 'Основні пункти',
        text: 'Фрази-«дороговкази» допомагають слухачам.',
        examples: [
          '***This brings me to my first point.***',
          '***Moving on to my next point,** …*',
          '***Turning now to** …*',
          '***As a final point,** …*'
        ]
      },
      {
        title: 'Кінець і складні питання',
        text: 'Підсумуй і запроси питання.',
        examples: [
          '***I\'d like to end with** … / **To sum up,** … / **Just to recap,** …*',
          '***Does anyone have any comments or questions?***',
          '***That\'s a good / tricky question.** I\'m not sure I can answer that now.*',
          '***Let me get back to you on that.***'
        ]
      },
      {
        title: 'Слова про презентації',
        text: 'Що робить виступ хорошим.',
        examples: [
          '**outline** — план; **key points** — головні думки; **slides** — слайди',
          '**subject matter** — тема; **field** — галузь; **facts and figures**',
          '**delivery** — подача; **engage** the audience; **illustrate** your points; **call to action**'
        ]
      }
    ],
    sections: [
      {
        title: 'Лексика: презентації',
        intro: 'Обери слово.',
        items: [
          { type:'choice', q:'A good ___ always has a clear message.', options:['talk','field','delivery'], answer:0, explain:'**talk** — виступ.' },
          { type:'choice', q:'Present lots of facts and ___ to show you\'re an expert.', options:['figures','outlines','slides'], answer:0, explain:'**facts and figures**.' },
          { type:'choice', q:'He was clearly an expert in his ___.', options:['field','point','outline'], answer:0, explain:'**field** — галузь.' },
          { type:'choice', q:'If the ___ is bad — the speaker doesn\'t speak clearly — key points are lost.', options:['delivery','talk','subject matter'], answer:0, explain:'**delivery** — подача.' },
          { type:'choice', q:'It\'s not essential to use ___, but images help some people.', options:['slides','subject matter','presenters'], answer:0, explain:'**slides**.' },
          { type:'choice', q:'Write a good ___ so that you have a clear beginning, middle and end.', options:['outline','delivery','key point'], answer:0, explain:'**outline** — план.' },
          { type:'choice', q:'Give examples to ___ your key points.', options:['illustrate','engage','argument'], answer:0, explain:'**illustrate**.' },
          { type:'choice', q:'Jokes can help to ___ an audience.', options:['engage','illustrate','talk'], answer:0, explain:'**engage** — залучити.' }
        ]
      },
      {
        title: 'Фрази: доповни',
        intro: 'Впиши одне слово.',
        items: [
          { type:'gap', q:'Hi, everyone! Thanks ___ coming.', hint:'1 слово', answer:['for'], explain:'**Thanks for coming.**' },
          { type:'gap', q:'Today I intend to talk ___ my favourite story, Frankenstein.', hint:'1 слово', answer:['about'], explain:'**talk about**.' },
          { type:'gap', q:'Can I just get a ___ of hands?', hint:'1 слово', answer:['show'], explain:'**a show of hands**.' },
          { type:'gap', q:'I\'m going to begin ___ the story of how it was written.', hint:'1 слово', answer:['with'], explain:'**begin with**.' },
          { type:'gap', q:'The next point I\'m ___ to talk about is a common misunderstanding.', hint:'1 слово', answer:['going'], explain:'**I\'m going to talk about**.' },
          { type:'gap', q:'Moving ___ to my next point, the book was published in 1818.', hint:'1 слово', answer:['on'], explain:'**Moving on to**.' },
          { type:'gap', q:'As ___ final point, I want to mention how popular the book is.', hint:'1 слово', answer:['a'], explain:'**As a final point**.' },
          { type:'gap', q:'Does ___ have any comments or questions?', hint:'1 слово', answer:['anyone'], explain:'**Does anyone have …?**' },
          { type:'gap', q:'That\'s a good question. Let me ___ back to you on that.', hint:'1 слово', answer:['get'], explain:'**Let me get back to you on that.**' }
        ]
      },
      {
        title: 'Виправ помилку',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'Which is correct?', options:['Thanks for joining me.','Thanks for join me.'], answer:0, explain:'**for + -ing**.' },
          { type:'choice', q:'Which is correct?', options:['Moving on to the next point, …','Moving in to the next point, …'], answer:0, explain:'**Moving on to**.' },
          { type:'choice', q:'Which is correct?', options:['Turning now to the main problems, …','Turning now on the main problems, …'], answer:0, explain:'**Turning now to**.' },
          { type:'choice', q:'Which is correct?', options:['To sum up, …','To sum over, …'], answer:0, explain:'**To sum up**.' },
          { type:'choice', q:'Which is correct?', options:['I\'d like to end with a summary.','I\'d like for to end with a summary.'], answer:0, explain:'**I\'d like to end with**.' },
          { type:'choice', q:'Which is correct?', options:['That\'s a tricky question.','That\'s a question tricky.'], answer:0, explain:'Прикметник перед іменником.' }
        ]
      }
    ],
    speaking: {
      intro: 'Підготуй і проговори уголос коротку (2–3 хв) презентацію на тему, яка тобі цікава. Вживай фрази з уроку.',
      questions: [
        'Do you have to give presentations for work or study? On what subjects?',
        'Describe a time when you had to speak in public. How did it go?',
        'What makes a good or bad presentation?',
        'Give a short presentation about your hobby: start, three key points, finish.',
        'How will you engage your audience at the beginning?',
        'Give feedback on a presentation you saw: one thing you liked, one thing to improve.'
      ],
      phrases: [
        'Thanks for coming.',
        'Today I\'m going to talk about …',
        'This brings me to my first point.',
        'Moving on to …',
        'As a final point, …',
        'Just to recap, …',
        'That\'s a good question. Let me get back to you on that.'
      ]
    }
  },
  {
    level: 'B1+',
    lesson: '8D',
    title: "B1+ · 8D Dragons' Den",
    rules: [
      {
        title: 'Як презентувати бізнес-ідею',
        text: 'Key phrases для пітчу.',
        examples: [
          '***We run a business called** …*',
          '***What\'s special about** our business **is that we** …*',
          '***We offer** … / Our products **offer** … / **Examples include** …*',
          '***The market for** coconut water **is worth** …*',
          '***We\'d like to expand** our business **to cover** …*',
          '***Our long-term plan is to** …*',
          '***We\'re asking for** 50,000 euros **for a** 10 **per cent share** of the business.*'
        ]
      },
      {
        title: 'Робочий лист з новинами',
        text: 'Чіткий заголовок, позитивний тон, що сталося, які подальші дії, можливість відповісти.',
        examples: [
          '***We are delighted to** provide an update on some exciting news.*',
          '***I\'m pleased to announce that** …*',
          '*We will organise a meeting next week to …*',
          '***Please let me know if you have any questions or concerns.***'
        ]
      }
    ],
    sections: [
      {
        title: 'Лексика: Dragons\' Den',
        intro: 'Обери слово.',
        items: [
          { type:'choice', q:'People who organise and run their own business are ___.', options:['entrepreneurs','investors','shares'], answer:0, explain:'**entrepreneurs**.' },
          { type:'choice', q:'People who put money into a business and hope to get more back are ___.', options:['investors','entrepreneurs','customers'], answer:0, explain:'**investors**.' },
          { type:'choice', q:'A description of a business idea to get people interested is a ___.', options:['pitch','share','turnover'], answer:0, explain:'**pitch**.' },
          { type:'choice', q:'The equal parts a company\'s value is divided into are ___.', options:['shares','pitches','offers'], answer:0, explain:'**shares**.' },
          { type:'choice', q:'If an investor likes the idea, they ___ an offer.', options:['make','do','give to'], answer:0, explain:'**make an offer**.' },
          { type:'choice', q:'The business had a ___ of £1 million.', options:['turnover','share','pitch'], answer:0, explain:'**turnover** — обіг.' },
          { type:'choice', q:'We\'d like to ___ our business to cover Europe.', options:['expand','invest','offer'], answer:0, explain:'**expand**.' }
        ]
      },
      {
        title: 'Key phrases: пітч',
        intro: 'Впиши одне слово.',
        items: [
          { type:'gap', q:'We ___ a business called Happy Paws.', hint:'1 слово', answer:['run','have'], explain:'**We run a business called …**' },
          { type:'gap', q:'What\'s special ___ our business is that we deliver in one hour.', hint:'1 слово', answer:['about'], explain:'**What\'s special about …**' },
          { type:'gap', q:'The market for pet food is ___ millions.', hint:'1 слово', answer:['worth'], explain:'**is worth**.' },
          { type:'gap', q:'Our long-___ plan is to open shops in every city.', hint:'1 слово', answer:['term'], explain:'**long-term plan**.' },
          { type:'gap', q:'We\'re asking ___ 50,000 euros for a 10% share.', hint:'1 слово', answer:['for'], explain:'**asking for**.' },
          { type:'gap', q:'… for a 10 per cent ___ of the business.', hint:'1 слово', answer:['share'], explain:'**share**.' }
        ]
      },
      {
        title: 'Лист з новинами',
        intro: 'Обери правильне слово.',
        items: [
          { type:'choice', q:'We are ___ to provide an update on some exciting news.', options:['delighted','delightful','delight'], answer:0, explain:'**We are delighted to …**' },
          { type:'choice', q:'I\'m pleased to ___ that we have accepted the offer.', options:['announce','advertise','tell'], answer:0, explain:'**announce** — повідомити.' },
          { type:'choice', q:'This allows us to start ___ more staff.', options:['hiring','hire','to hiring'], answer:0, explain:'**start + -ing**.' },
          { type:'choice', q:'Please let me know if you have any questions or ___.', options:['concerns','concerned','worrying'], answer:0, explain:'**concerns**.' },
          { type:'choice', q:'Which advice is NOT good for a work email?', options:['use a negative tone','have a clear heading','describe follow-up actions'], answer:0, explain:'Тон має бути **позитивним**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Уяви, що ти на Dragons\' Den. Презентуй бізнес-ідею уголос (2 хвилини), вживаючи key phrases.',
      questions: [
        'What might be difficult about pitching an idea to wealthy investors?',
        'Is there a programme like Dragons\' Den in your country?',
        'Do you think Jacob made the right decision? Why?',
        'Pitch your idea: a food product, an app, a delivery service or an educational tool.',
        'What advice would you give someone before a business pitch?',
        'Would you like to run your own business? What kind?'
      ],
      phrases: [
        'We run a business called …',
        'What\'s special about our business is that …',
        'The market for … is worth …',
        'Our long-term plan is to …',
        'We\'re asking for … for a … per cent share.',
        'I\'m pleased to announce that …'
      ]
    }
  }
);
