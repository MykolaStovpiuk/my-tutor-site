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
  }
);
