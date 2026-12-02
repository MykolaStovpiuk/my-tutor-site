/* ==================================================================
   ПОВТОРЕННЯ УРОКІВ — SPEAKOUT A1 (3rd edition)
   Додаються до загального списку LESSON_REVIEWS (assets/lesson-reviews.js).
   Назва уроку в кабінеті: «A1 Lesson 1A».
================================================================== */
LESSON_REVIEWS.push(
  {
    level: 'A1',
    lesson: '1A',
    title: 'A1 · 1A Hello',
    rules: [
      {
        title: 'Дієслово be: I і you',
        text: 'З **I** вживаємо **am** (коротко **\'m**), з **you** — **are** (коротко **\'re**).',
        examples: [
          '**+** *I\'m Ben.* · *You\'re Japanese.*',
          '**−** *I\'m **not** from the UK.* · *You **aren\'t** a student.*',
          '**?** ***Are** you a student?* — *Yes, I **am**. / No, I\'m **not**.*',
          'У короткій відповіді «так» — без скорочення: *Yes, I am.* ❌ *Yes, I\'m.*'
        ]
      },
      {
        title: 'Звідки ти?',
        text: 'Питаємо **Where are you from?** Відповідаємо **I\'m from** + країна/місто.',
        examples: [
          '*Where are you from?* — *I\'m from Germany.* — *Oh, where in Germany?* — *From Berlin.*',
          '*I\'m from Japan. I\'m Japanese.* (країна → національність)'
        ]
      },
      {
        title: 'Країна і національність',
        text: 'Країна відповідає на «звідки?», національність — «хто ти?». Обидва слова пишемо **з великої літери**.',
        examples: [
          '*Brazil → Brazilian*, *Italy → Italian*, *Ukraine → Ukrainian*',
          '*Japan → Japanese*, *China → Chinese*',
          '*Poland → Polish*, *Turkey → Turkish*, *Spain → Spanish*, *the UK → British*'
        ]
      },
      {
        title: 'Привітання за часом доби',
        text: '**Good morning** — до 12:00, **Good afternoon** — з 12:00 до ~18:00, **Good evening** — увечері. **Good night** — тільки перед сном або прощаючись увечері.',
        examples: [
          '*Hi / Hello / Hey* — привіт; *Bye / Goodbye / See you* — бувай',
          '*Nice to meet you.* — *You too.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: am чи are?',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'Hello, I ___ Shanaya.', options:['am','are','is'], answer:0, explain:'З I — **am**.' },
          { type:'choice', q:'Where ___ you from?', options:['am','are','is'], answer:1, explain:'З you — **are**.' },
          { type:'choice', q:'___ you a student here?', options:['Am','Is','Are'], answer:2, explain:'Питання: **Are you…?**' },
          { type:'choice', q:'Are you from Tokyo? — No, I ___.', options:['am not','\'m not','aren\'t'], answer:1, explain:'**No, I\'m not.**' },
          { type:'choice', q:'Are you a student? — Yes, I ___.', options:['\'m','am','are'], answer:1, explain:'У короткій відповіді «так» без скорочення: **Yes, I am.**' },
          { type:'choice', q:'You ___ Japanese. You\'re Chinese.', options:['aren\'t','am not','not'], answer:0, explain:'Заперечення з you: **aren\'t**.' },
          { type:'choice', q:'I ___ from India.', options:['\'m','\'re','is'], answer:0, explain:'**I\'m** from India.' }
        ]
      },
      {
        title: 'Розмова: доповни',
        intro: 'Впиши одне слово.',
        items: [
          { type:'gap', q:'A: Hello, I\'m Shanaya. B: Hi, Shanaya, ___ Ben.', hint:'I + am коротко', answer:['I\'m','I am'], explain:'**I\'m** Ben.' },
          { type:'gap', q:'Nice to ___ you.', hint:'познайомитися', answer:['meet'], explain:'**Nice to meet you.**' },
          { type:'gap', q:'Nice to meet you. — You ___.', hint:'теж', answer:['too'], explain:'**You too.**' },
          { type:'gap', q:'Where are you ___?', hint:'звідки', answer:['from'], explain:'**Where are you from?**' },
          { type:'gap', q:'___ you from the UK?', hint:'питання', answer:['Are'], explain:'**Are** you from the UK?' },
          { type:'gap', q:'No, I\'m ___. I\'m from India.', hint:'заперечення', answer:['not'], explain:'**I\'m not.**' }
        ]
      },
      {
        title: 'Лексика: країна чи національність?',
        intro: 'Обери слово, яке підходить у речення.',
        items: [
          { type:'choice', q:'I\'m from ___.', options:['Japan','Japanese'], answer:0, explain:'Після from — країна: **Japan**.' },
          { type:'choice', q:'Oh, you\'re ___!', options:['Japan','Japanese'], answer:1, explain:'Після you\'re — національність: **Japanese**.' },
          { type:'choice', q:'Berna is ___.', options:['Turkey','Turkish'], answer:1, explain:'**Turkish**.' },
          { type:'choice', q:'Francisca is from ___.', options:['Brazil','Brazilian'], answer:0, explain:'**from Brazil**.' },
          { type:'choice', q:'Is he ___?', options:['Poland','Polish'], answer:1, explain:'**Polish**.' },
          { type:'choice', q:'Toronto is in ___.', options:['Canada','Canadian'], answer:0, explain:'**in Canada**.' },
          { type:'choice', q:'Kevin is a ___ name.', options:['UK','British'], answer:1, explain:'Прикметник: **British**.' },
          { type:'choice', q:'I\'m from Ukraine. I\'m ___.', options:['Ukraine','Ukrainian'], answer:1, explain:'**Ukrainian**.' }
        ]
      },
      {
        title: 'Лексика: привітання',
        intro: 'Яка фраза підходить?',
        items: [
          { type:'choice', q:'9 a.m. Ти заходиш в офіс: «___!»', options:['Good morning','Good night','Good evening'], answer:0, explain:'Ранок — **Good morning**.' },
          { type:'choice', q:'3 p.m. Ти зустрічаєш клієнта: «___!»', options:['Good evening','Good afternoon','Good night'], answer:1, explain:'Після обіду — **Good afternoon**.' },
          { type:'choice', q:'8 p.m. Ти приходиш у ресторан: «___!»', options:['Good evening','Good night','Good morning'], answer:0, explain:'Вітаємось увечері — **Good evening**.' },
          { type:'choice', q:'11 p.m. Ти йдеш спати: «___!»', options:['Good evening','Good night','Hello'], answer:1, explain:'Перед сном — **Good night**.' },
          { type:'choice', q:'Друг іде додому. Ви побачитесь у понеділок: «___ on Monday!»', options:['See you','Nice to meet you','Hello'], answer:0, explain:'**See you on Monday!**' },
          { type:'choice', q:'Нова людина каже «Nice to meet you». Ти відповідаєш: «___»', options:['You too.','Goodbye.','Good night.'], answer:0, explain:'**You too.**' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос повними реченнями (можна записати на телефон).',
      questions: [
        'Hello! What\'s your name?',
        'Where are you from?',
        'Where in your country are you from?',
        'Are you a student?',
        'What\'s your nationality?',
        'Say hello and goodbye to a new friend. What do you say in the morning? In the evening?'
      ],
      phrases: [
        'Hello, I\'m … Nice to meet you.',
        'I\'m from … , from … (city).',
        'I\'m Ukrainian / Polish / …',
        'Yes, I am. / No, I\'m not.',
        'Good morning / afternoon / evening.',
        'Bye! See you!'
      ]
    }
  },
  {
    level: 'A1',
    lesson: '1B',
    title: 'A1 · 1B Two jobs',
    rules: [
      {
        title: 'Дієслово be: he, she, it',
        text: 'З **he, she, it** вживаємо **is** (коротко **\'s**).',
        examples: [
          '**+** *She**\'s** a doctor.* · *The job **is** good.*',
          '**−** *She **isn\'t** Doctor Harris at the weekend.* · *It **isn\'t** in China.*',
          '**?** ***Is** he happy?* — *Yes, he **is**. / No, he **isn\'t**.*',
          '*Where**\'s** she from?* — *She\'s from Canberra.*'
        ]
      },
      {
        title: 'a чи an перед професією',
        text: 'Перед професією ставимо **a**, а якщо слово починається з голосного звуку — **an**.',
        examples: [
          '*She\'s **a** doctor.* · *He\'s **a** taxi driver.*',
          '*He\'s **an** engineer.* · *She\'s **an** actor.*',
          '❌ *She\'s doctor.* → ✅ *She\'s **a** doctor.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: is, isn\'t чи \'s?',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'Carol Harris ___ a doctor.', options:['is','are','am'], answer:0, explain:'Вона — **is**.' },
          { type:'choice', q:'At the weekend she ___ Doctor Harris. She\'s a singer.', options:['isn\'t','aren\'t','not'], answer:0, explain:'**isn\'t**.' },
          { type:'choice', q:'___ he happy with two jobs?', options:['Are','Is','Am'], answer:1, explain:'**Is he…?**' },
          { type:'choice', q:'Is Busan in China? — No, it ___.', options:['isn\'t','is','not'], answer:0, explain:'**No, it isn\'t.**' },
          { type:'choice', q:'Is he a friend? — Yes, he ___.', options:['\'s','is','are'], answer:1, explain:'**Yes, he is.** — без скорочення.' },
          { type:'choice', q:'Where ___ she from?', options:['is','are','am'], answer:0, explain:'**Where\'s / Where is she from?**' },
          { type:'choice', q:'New York ___ a great city.', options:['is','are','am'], answer:0, explain:'Місто = it → **is**.' }
        ]
      },
      {
        title: 'Граматика: порядок слів',
        intro: 'Склади речення або питання.',
        items: [
          { type:'gap', q:'he / is / a / waiter', hint:'питання ?', answer:['Is he a waiter'], explain:'**Is he a waiter?**' },
          { type:'gap', q:'from / she / is / where', hint:'питання ?', answer:['Where is she from'], explain:'**Where is she from?**' },
          { type:'gap', q:'isn\'t / a / he / student', hint:'речення', answer:['He isn\'t a student'], explain:'**He isn\'t a student.**' },
          { type:'gap', q:'a / she\'s / nurse', hint:'речення', answer:['She\'s a nurse'], explain:'**She\'s a nurse.**' },
          { type:'gap', q:'Australia / in / it\'s', hint:'речення', answer:['It\'s in Australia'], explain:'**It\'s in Australia.**' }
        ]
      },
      {
        title: 'Текст «Weekend work»: доповни',
        intro: 'Впиши одне слово.',
        items: [
          { type:'gap', q:'From Monday to Friday, Carol is a ___ at a hospital.', hint:'лікар', answer:['doctor'], explain:'**a doctor**.' },
          { type:'gap', q:'At the weekend she\'s a ___ at a club.', hint:'співачка', answer:['singer'], explain:'**a singer**.' },
          { type:'gap', q:'Silvio is a taxi ___ in New York.', hint:'водій', answer:['driver'], explain:'**a taxi driver**.' },
          { type:'gap', q:'On Saturday and Sunday, Silvio is a ___ at a restaurant.', hint:'офіціант', answer:['waiter'], explain:'**a waiter**.' },
          { type:'gap', q:'\'The job is good, but it\'s ___,\' says Carol.', hint:'важкий', answer:['difficult'], explain:'**difficult**.' },
          { type:'gap', q:'\'I\'m very ___,\' Silvio says.', hint:'щасливий', answer:['happy'], explain:'**happy**.' }
        ]
      },
      {
        title: 'Лексика: професії',
        intro: 'Хто це?',
        items: [
          { type:'choice', q:'She works in a hospital and helps doctors.', options:['a nurse','a waiter','a singer'], answer:0, explain:'**a nurse** — медсестра.' },
          { type:'choice', q:'He works at a school.', options:['a chef','a teacher','a taxi driver'], answer:1, explain:'**a teacher**.' },
          { type:'choice', q:'He brings food in a restaurant.', options:['a waiter','a doctor','an engineer'], answer:0, explain:'**a waiter**.' },
          { type:'choice', q:'She cooks in a restaurant.', options:['a chef','a nurse','a police officer'], answer:0, explain:'**a chef**.' },
          { type:'choice', q:'He\'s ___ engineer.', options:['a','an'], answer:1, explain:'Голосний звук → **an** engineer.' },
          { type:'choice', q:'She\'s ___ football player.', options:['a','an'], answer:0, explain:'**a** football player.' },
          { type:'choice', q:'He\'s ___ actor.', options:['a','an'], answer:1, explain:'**an** actor.' }
        ]
      }
    ],
    speaking: {
      intro: 'Розкажи вголос про людей, яких ти знаєш. Використовуй he\'s / she\'s / isn\'t.',
      questions: [
        'What\'s your job?',
        'Think of a friend. What\'s his/her name?',
        'Where\'s he/she from?',
        'What\'s his/her job? Is the job good or difficult?',
        'Is he/she happy with the job?',
        'Think of a famous person. Who is it? Where is he/she from? What\'s his/her job?'
      ],
      phrases: [
        'This is my friend … .',
        'He\'s / She\'s from … .',
        'He\'s a … / She\'s an … .',
        'He isn\'t a … . He\'s a … .',
        'The job is good, but it\'s difficult.',
        'He\'s / She\'s very happy.'
      ]
    }
  },
  {
    level: 'A1',
    lesson: '1C',
    title: 'A1 · 1C Checking in',
    rules: [
      {
        title: 'Алфавіт: однакові звуки',
        text: 'Літери в групах звучать схоже. Особливо уважно: **A** /eɪ/ і **E** /iː/, **I** /aɪ/, **G** /dʒiː/ і **J** /dʒeɪ/.',
        examples: [
          '/eɪ/ — **A H J K**',
          '/iː/ — **B C D E G P T V**',
          '/e/ — **F L M N S X Z**',
          '/aɪ/ — **I Y** · /əʊ/ — **O** · /uː/ — **Q U W** · /ɑː/ — **R**'
        ]
      },
      {
        title: 'Прості питання',
        text: 'Фрази, щоб спитати особисту інформацію.',
        examples: [
          '*What\'s your **name / first name / surname**?* — *It\'s Clarke.*',
          '*How do you **spell** your surname?* — *M-E-N-Z-I-E.*',
          '*What\'s your **phone number**?* — *It\'s 9-1-3…*',
          '*Sorry, can you **repeat** that, please?*'
        ]
      },
      {
        title: 'Короткі фрази',
        text: 'Ці фрази роблять розмову природною.',
        examples: [
          '*Just a moment.* — хвилинку',
          '*That\'s right.* — саме так · *Perfect!* — чудово',
          '*Thank you!* — *No problem.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Як сказати: обери',
        intro: 'Обери правильне слово.',
        items: [
          { type:'choice', q:'How do you ___ your surname?', options:['spell','say','repeat'], answer:0, explain:'**How do you spell…?**' },
          { type:'choice', q:'What\'s your phone ___?', options:['name','number','address'], answer:1, explain:'**phone number**.' },
          { type:'choice', q:'Sorry, can you ___ that, please?', options:['spell','repeat','meet'], answer:1, explain:'**repeat** — повторити.' },
          { type:'choice', q:'What\'s your ___? — It\'s Clarke.', options:['first name','surname','city'], answer:1, explain:'Clarke — прізвище: **surname**.' },
          { type:'choice', q:'What\'s your ___? — Amelia.', options:['first name','surname','phone number'], answer:0, explain:'Amelia — ім\'я: **first name**.' },
          { type:'choice', q:'What\'s your ___? — 7 River Road.', options:['address','phone number','surname'], answer:0, explain:'**address**.' }
        ]
      },
      {
        title: 'На рецепції: доповни',
        intro: 'Слова: moment, right, Perfect, problem, Sorry.',
        items: [
          { type:'gap', q:'Receptionist: Just a ___. L-O-P-A-Z?', hint:'хвилинку', answer:['moment'], explain:'**Just a moment.**' },
          { type:'gap', q:'Eduardo: No, L-O-P-E-Z. Receptionist: ___, L-O-P-E-Z?', hint:'перепрошую', answer:['Sorry'], explain:'**Sorry**.' },
          { type:'gap', q:'Eduardo: ___.', hint:'чудово', answer:['Perfect'], explain:'**Perfect.**' },
          { type:'gap', q:'Receptionist: E-D-U-A-R-D-O? Eduardo: That\'s ___.', hint:'правильно', answer:['right'], explain:'**That\'s right.**' },
          { type:'gap', q:'Eduardo: Thank you! Receptionist: No ___.', hint:'нема за що', answer:['problem'], explain:'**No problem.**' }
        ]
      },
      {
        title: 'Алфавіт: який звук?',
        intro: 'Яка літера звучить так само, як перша?',
        items: [
          { type:'choice', q:'A /eɪ/ — ...', options:['K','E','I'], answer:0, explain:'**A, H, J, K** — /eɪ/.' },
          { type:'choice', q:'E /iː/ — ...', options:['I','G','A'], answer:1, explain:'**B, C, D, E, G, P, T, V** — /iː/.' },
          { type:'choice', q:'I /aɪ/ — ...', options:['E','Y','A'], answer:1, explain:'**I, Y** — /aɪ/.' },
          { type:'choice', q:'J /dʒeɪ/ — ...', options:['G','H','E'], answer:1, explain:'J звучить як **A, H, K**. G — це /dʒiː/.' },
          { type:'choice', q:'U /juː/ — ...', options:['W','O','A'], answer:0, explain:'**Q, U, W** — /uː/.' },
          { type:'choice', q:'F /ef/ — ...', options:['E','S','V'], answer:1, explain:'**F, L, M, N, S, X, Z** — /e/.' }
        ]
      }
    ],
    speaking: {
      intro: 'Уяви, що ти на рецепції в готелі або школі. Відповідай уголос і промовляй по буквах.',
      questions: [
        'What\'s your first name? How do you spell it?',
        'What\'s your surname? How do you spell it?',
        'What\'s your phone number?',
        'What\'s your address?',
        'What city are you from? How do you spell it?',
        'Spell these: BBC, USA, VIP, www.'
      ],
      phrases: [
        'It\'s … .',
        'How do you spell … ?',
        'Sorry, can you repeat that, please?',
        'Just a moment.',
        'That\'s right. / Perfect!',
        'Thank you! — No problem.'
      ]
    }
  },
  {
    level: 'A1',
    lesson: '1D',
    title: 'A1 · 1D What\'s your name?',
    rules: [
      {
        title: 'a чи an',
        text: '**a** — перед приголосним звуком, **an** — перед голосним звуком (a, e, i, o, u). Тільки з одниною!',
        examples: [
          '***a** phone, **a** notebook, **a** banana, **a** bottle of water*',
          '***an** umbrella, **an** apple, **an** orange*',
          '❌ *a books* → ✅ *two books / books*'
        ]
      },
      {
        title: 'Множина іменників',
        text: 'Зазвичай додаємо **-s**. Після s, ss, sh, ch, x — **-es**. Приголосний + y → **-ies**.',
        examples: [
          '*a key → two key**s***, *a pen → three pen**s***',
          '*a sandwich → sandwich**es***, *a box → box**es***',
          '*a diary → diar**ies***',
          'Неправильні: *a person → people*, *a child → children*, *a man → men*, *a woman → women*'
        ]
      },
      {
        title: 'have чи has',
        text: '**I, you, we, they + have**; **he, she, it + has**.',
        examples: [
          '*I **have** an umbrella and my purse.*',
          '*Biba **has** a phone and a wallet.*',
          '*I **don\'t have** a bag.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: a чи an?',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'I have ___ umbrella.', options:['a','an'], answer:1, explain:'**an** umbrella — голосний звук.' },
          { type:'choice', q:'I have ___ notebook.', options:['a','an'], answer:0, explain:'**a** notebook.' },
          { type:'choice', q:'I have ___ banana.', options:['a','an'], answer:0, explain:'**a** banana.' },
          { type:'choice', q:'She has ___ apple.', options:['a','an'], answer:1, explain:'**an** apple.' },
          { type:'choice', q:'He has ___ laptop.', options:['a','an'], answer:0, explain:'**a** laptop.' },
          { type:'choice', q:'I have ___ keys.', options:['a','two'], answer:1, explain:'З множиною a не вживаємо: **two keys**.' }
        ]
      },
      {
        title: 'Граматика: множина',
        intro: 'Напиши множину.',
        items: [
          { type:'gap', q:'one book → two ___', hint:'множина', answer:['books'], explain:'**books**.' },
          { type:'gap', q:'one key → three ___', hint:'множина', answer:['keys'], explain:'**keys** — перед y голосний, тому просто -s.' },
          { type:'gap', q:'one sandwich → two ___', hint:'множина', answer:['sandwiches'], explain:'Після ch → **-es**: sandwiches.' },
          { type:'gap', q:'one watch → two ___', hint:'множина', answer:['watches'], explain:'**watches**.' },
          { type:'gap', q:'one diary → two ___', hint:'множина', answer:['diaries'], explain:'Приголосний + y → **-ies**.' },
          { type:'gap', q:'one person → two ___', hint:'неправильна множина', answer:['people'], explain:'**people**.' },
          { type:'gap', q:'one child → three ___', hint:'неправильна множина', answer:['children'], explain:'**children**.' }
        ]
      },
      {
        title: 'Граматика: have чи has?',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'I ___ a bottle of water.', options:['have','has'], answer:0, explain:'I **have**.' },
          { type:'choice', q:'Biba ___ a phone and a wallet.', options:['have','has'], answer:1, explain:'Вона — **has**.' },
          { type:'choice', q:'Luis ___ a laptop.', options:['have','has'], answer:1, explain:'Він — **has**.' },
          { type:'choice', q:'We all ___ a photo.', options:['have','has'], answer:0, explain:'We **have**.' },
          { type:'choice', q:'Jim, you ___ my keys!', options:['have','has'], answer:0, explain:'You **have**.' },
          { type:'choice', q:'It ___ a credit card and about €5.', options:['have','has'], answer:1, explain:'It **has**.' }
        ]
      },
      {
        title: 'Оголошення: доповни',
        intro: 'Впиши одне слово.',
        items: [
          { type:'gap', q:'LOST a small black ___. It has a credit card and about €5.', hint:'жіночий гаманець', answer:['purse'], explain:'**purse**.' },
          { type:'gap', q:'FOUND a key ___ with three keys.', hint:'брелок', answer:['ring'], explain:'**key ring**.' },
          { type:'gap', q:'Hi Jim, you have my ___.', hint:'ключі', answer:['keys'], explain:'**keys**.' },
          { type:'gap', q:'I don\'t have a bag, but in my ___ I have my phone.', hint:'кишеня', answer:['pocket'], explain:'**pocket**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Розкажи вголос, що в тебе в сумці, кишені чи гаманці.',
      questions: [
        'What\'s in your bag?',
        'How many things are in your bag?',
        'What\'s in your wallet or purse?',
        'Do you have an umbrella in your bag?',
        'Think of a friend or a family member. What does he/she have in his/her bag?'
      ],
      phrases: [
        'I have five/six things in my bag.',
        'I have a phone, a wallet and my glasses.',
        'I have two keys / three pens.',
        'I don\'t have a bag, but in my pocket I have … .',
        'My friend has a … and an … .',
        'I don\'t know the name in English.'
      ]
    }
  },
  {
    level: 'A1',
    lesson: '2A',
    title: 'A1 · 2A Where are they?',
    rules: [
      {
        title: 'Дієслово be: we, you, they',
        text: 'З **we, you, they** вживаємо **are** (коротко **\'re**).',
        examples: [
          '**+** *We**\'re** in London.* · *They**\'re** beautiful.*',
          '**−** *We **aren\'t** cold.* · *They **aren\'t** from the UK.*',
          '**?** ***Are** you cold?* — *Yes, we **are**. / No, we **aren\'t**.*',
          '***Are** they married?* — *Yes, they **are**.*'
        ]
      },
      {
        title: 'Числа: -teen чи -ty',
        text: 'У **-teen** наголос у кінці (thir**TEEN**), у **-ty** — на початку (**THIR**ty). Десятки й одиниці пишемо через дефіс.',
        examples: [
          '*13 thirteen — 30 thirty*, *15 fifteen — 50 fifty*',
          '*27 twenty-seven*, *49 forty-nine*, *73 seventy-three*',
          'Увага на правопис: ***forty*** (без u), ***fifty***, ***eighty***',
          '*How old is he?* — *He\'s twenty-four (years old).*'
        ]
      },
      {
        title: 'Вік і самопочуття — з be',
        text: 'В англійській мові вік, «холодно», «втомлений» кажемо з **be**, а не з have.',
        examples: [
          '*I\'m 28.* ❌ *I have 28.*',
          '*I\'m cold.* ❌ *I have cold.*',
          '*We\'re tired.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: обери форму be',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'We ___ in London, by Regent\'s Canal.', options:['\'re','is','am'], answer:0, explain:'We **\'re**.' },
          { type:'choice', q:'The mountains? They ___ beautiful.', options:['is','\'re','am'], answer:1, explain:'They **\'re**.' },
          { type:'choice', q:'___ you cold?', options:['Is','Are','Am'], answer:1, explain:'**Are you…?**' },
          { type:'choice', q:'No, we ___ cold, but we\'re tired.', options:['isn\'t','aren\'t','not'], answer:1, explain:'We **aren\'t**.' },
          { type:'choice', q:'Finn and Francisca ___ married.', options:['is','are','am'], answer:1, explain:'Двоє людей = they → **are**.' },
          { type:'choice', q:'Are they from Germany? — No, they ___.', options:['aren\'t','isn\'t','are'], answer:0, explain:'**No, they aren\'t.**' },
          { type:'choice', q:'I ___ 28 years old.', options:['have','am','are'], answer:1, explain:'Вік — з be: **I am 28.**' }
        ]
      },
      {
        title: 'Числа: напиши словами',
        intro: 'Напиши число словами (з дефісом, де треба).',
        items: [
          { type:'gap', q:'13', hint:'словами', answer:['thirteen'], explain:'**thirteen**.' },
          { type:'gap', q:'40', hint:'словами', answer:['forty'], explain:'**forty** — без u!' },
          { type:'gap', q:'15', hint:'словами', answer:['fifteen'], explain:'**fifteen**.' },
          { type:'gap', q:'27', hint:'словами', answer:['twenty-seven','twenty seven'], explain:'**twenty-seven**.' },
          { type:'gap', q:'49', hint:'словами', answer:['forty-nine','forty nine'], explain:'**forty-nine**.' },
          { type:'gap', q:'73', hint:'словами', answer:['seventy-three','seventy three'], explain:'**seventy-three**.' },
          { type:'gap', q:'88', hint:'словами', answer:['eighty-eight','eighty eight'], explain:'**eighty-eight**.' },
          { type:'gap', q:'100', hint:'словами', answer:['a hundred','one hundred'], explain:'**a hundred / one hundred**.' }
        ]
      },
      {
        title: 'Лексика: прикметники',
        intro: 'Обери слово, яке підходить.',
        items: [
          { type:'choice', q:'Tom is ninety-eight. He\'s very ___.', options:['old','new','small'], answer:0, explain:'**old**.' },
          { type:'choice', q:'It\'s only 16 degrees in the classroom. I\'m ___.', options:['hot','cold','friendly'], answer:1, explain:'**cold**.' },
          { type:'choice', q:'It\'s 3 a.m. I\'m ___.', options:['tired','big','new'], answer:0, explain:'**tired**.' },
          { type:'choice', q:'Gina says \'hello\' to everyone! She\'s very ___.', options:['old','friendly','cold'], answer:1, explain:'**friendly**.' },
          { type:'choice', q:'The café only has three tables. It\'s very ___.', options:['big','small','hot'], answer:1, explain:'**small**.' },
          { type:'choice', q:'This is our bike. It isn\'t old, it\'s ___.', options:['new','tired','cold'], answer:0, explain:'**new**.' }
        ]
      },
      {
        title: 'Блог 2OnABikeUK: правда чи ні?',
        intro: 'Обери True або False.',
        items: [
          { type:'choice', q:'Francisca is married to Finn.', options:['True','False'], answer:0, explain:'*We\'re married.*' },
          { type:'choice', q:'Francisca is from the UK.', options:['True','False'], answer:1, explain:'Вона **Brazilian**.' },
          { type:'choice', q:'Finn is from a big city.', options:['True','False'], answer:1, explain:'Він з **small town** (180 людей).' },
          { type:'choice', q:'They have a bike for two people.', options:['True','False'], answer:0, explain:'Francisca at the front, Finn at the back.' },
          { type:'choice', q:'They\'re in a different country every week.', options:['True','False'], answer:1, explain:'**One bike ride each month.**' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос. Використовуй we\'re / they\'re і числа.',
      questions: [
        'How old are you?',
        'Think of three friends. What are their names? How old are they?',
        'Where are you now? Are you at home?',
        'Think of you and your family. Where are you from? Are you in the same city?',
        'Describe your town. Is it big or small? Old or new? Are people friendly?',
        'Say these numbers: 13, 30, 17, 70, 46, 99.'
      ],
      phrases: [
        'I\'m … years old.',
        'My friend is … . He\'s / She\'s … .',
        'We\'re from … . We aren\'t … .',
        'They\'re very friendly.',
        'My town is small but very beautiful.',
        'How old is … ? — He\'s / She\'s … .'
      ]
    }
  },
  {
    level: 'A1',
    lesson: '2B',
    title: 'A1 · 2B Family and friends',
    rules: [
      {
        title: 'Присвійні прикметники',
        text: 'Показують, чиє щось. Стоять **перед іменником**.',
        examples: [
          '*I → **my***: ***My** father is John.*',
          '*you → **your***: *What\'s **your** name?*',
          '*he → **his***: *Mark and **his** sister.*',
          '*she → **her***: *Mia and **her** brother.*',
          '*it → **its***: *The town and **its** people.*',
          '*we → **our***: *This is **our** bike.*',
          '*they → **their***: *Sarah and **their** children.*'
        ]
      },
      {
        title: 'Не плутай',
        text: '**his** — його (він), **her** — її (вона). **their** — їхній, **they\'re** = they are.',
        examples: [
          '*Mark is with **his** brother.* · *Mia is with **her** mother.*',
          '***They\'re** my parents. **Their** names are John and Carol.*',
          '*It\'s a dog. **Its** name is Max.* (its без апострофа!)'
        ]
      },
      {
        title: 'Сім\'я: пари слів',
        text: 'Запам\'ятовуй слова парами.',
        examples: [
          '*mother – father → parents*',
          '*son – daughter → children*',
          '*brother – sister*, *husband – wife*',
          '*grandmother – grandfather*, *aunt – uncle*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: обери присвійний прикметник',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'I have a brother. ___ name is Alek.', options:['His','Her','My'], answer:0, explain:'Брат — він → **His**.' },
          { type:'choice', q:'This is Mia and ___ brother Mark.', options:['his','her','their'], answer:1, explain:'Mia — вона → **her**.' },
          { type:'choice', q:'We have a new bike. ___ bike is very good.', options:['Their','Our','Your'], answer:1, explain:'We → **our**.' },
          { type:'choice', q:'What\'s ___ name? — I\'m Sonia.', options:['your','my','his'], answer:0, explain:'**your name**.' },
          { type:'choice', q:'John and Carol are married. ___ children are Alek and Jeremy.', options:['They\'re','Their','There'], answer:1, explain:'**Their** — їхні.' },
          { type:'choice', q:'Justin is a writer. ___ job is with a magazine.', options:['Her','His','Its'], answer:1, explain:'**His**.' },
          { type:'choice', q:'The dog is happy. ___ name is Max.', options:['It\'s','Its','His'], answer:1, explain:'**Its** — без апострофа.' }
        ]
      },
      {
        title: 'Лексика: сім\'я',
        intro: 'Впиши слово.',
        items: [
          { type:'gap', q:'My mother\'s husband is my ___.', hint:'тато', answer:['father','dad'], explain:'**father**.' },
          { type:'gap', q:'My father\'s wife is my ___.', hint:'мама', answer:['mother','mum','mom'], explain:'**mother**.' },
          { type:'gap', q:'My mother and father are my ___.', hint:'батьки', answer:['parents'], explain:'**parents**.' },
          { type:'gap', q:'My parents\' son is my ___.', hint:'брат', answer:['brother'], explain:'**brother**.' },
          { type:'gap', q:'My parents\' daughter is my ___.', hint:'сестра', answer:['sister'], explain:'**sister**.' },
          { type:'gap', q:'My mother\'s mother is my ___.', hint:'бабуся', answer:['grandmother','grandma'], explain:'**grandmother**.' },
          { type:'gap', q:'My father\'s brother is my ___.', hint:'дядько', answer:['uncle'], explain:'**uncle**.' },
          { type:'gap', q:'A son and a daughter are ___.', hint:'діти', answer:['children'], explain:'**children**.' }
        ]
      },
      {
        title: 'Граматика: виправ помилку',
        intro: 'Обери правильне речення.',
        items: [
          { type:'choice', q:'Мою маму звати Керол.', options:['My mother is Carol.','Mine mother is Carol.','Me mother is Carol.'], answer:0, explain:'**My** mother.' },
          { type:'choice', q:'Це Марк і його сестра.', options:['This is Mark and her sister.','This is Mark and his sister.','This is Mark and he sister.'], answer:1, explain:'Mark — він → **his**.' },
          { type:'choice', q:'Вони мої друзі.', options:['Their my friends.','They\'re my friends.','There my friends.'], answer:1, explain:'**They\'re** = they are.' },
          { type:'choice', q:'Їхній син — лікар.', options:['They son is a doctor.','Their son is a doctor.','Them son is a doctor.'], answer:1, explain:'**Their son**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Розкажи вголос про свою сім\'ю та друзів. Можна дивитися на фото.',
      questions: [
        'Do you have brothers or sisters? What are their names?',
        'What are your parents\' names? Where are they from?',
        'How old is your brother / sister / son / daughter?',
        'Who is your best friend? What\'s his/her job?',
        'Find a family photo. Who are the people in it?'
      ],
      phrases: [
        'My father is … and my mother is … .',
        'I have two brothers / one sister.',
        'His name is … . Her name is … .',
        'Their names are … and … .',
        'In the photo, this is my … and this is … .',
        'He\'s / She\'s … years old.'
      ]
    }
  },
  {
    level: 'A1',
    lesson: '2C',
    title: 'A1 · 2C Small talk',
    rules: [
      {
        title: 'How are you? — відповіді',
        text: 'Від найкращого до найгіршого.',
        examples: [
          '😀 *Great! / Really good. / Very well, thanks.*',
          '🙂 *Fine. / Not bad. / OK.*',
          '🙁 *Not very good. / Not very well.*',
          'Після відповіді питаємо у відповідь: *And you? / How are you?*'
        ]
      },
      {
        title: 'How\'s your…? / How are your…?',
        text: 'Однина → **How\'s** (How is). Множина → **How are**.',
        examples: [
          '***How\'s** your new car?* — *It\'s really good.*',
          '***How\'s** work?* — *It\'s OK.*',
          '***How are** your children?* — *They\'re great, thanks.*'
        ]
      },
      {
        title: 'Корисні фрази',
        text: 'Для короткої розмови з друзями й колегами.',
        examples: [
          '*Coffee? — Yes, please. Black, no sugar.*',
          '*Oh, look at the time! Thanks for the coffee. — No problem.*',
          '*I\'m tired. — Me too.*',
          '*See you later! Say hello to Greg!*'
        ]
      }
    ],
    sections: [
      {
        title: 'Розмови: доповни',
        intro: 'Впиши одне слово.',
        items: [
          { type:'gap', q:'Hey, Jen, how ___ you?', hint:'be', answer:['are'], explain:'**How are you?**' },
          { type:'gap', q:'Not bad, ___. Coffee?', hint:'дякую', answer:['thanks'], explain:'**Not bad, thanks.**' },
          { type:'gap', q:'Yes, ___. Black, no sugar.', hint:'будь ласка', answer:['please'], explain:'**Yes, please.**' },
          { type:'gap', q:'Oh, look ___ the time!', hint:'прийменник', answer:['at'], explain:'**Look at the time!**' },
          { type:'gap', q:'Thanks ___ the coffee.', hint:'прийменник', answer:['for'], explain:'**Thanks for…**' },
          { type:'gap', q:'Here\'s my street. See you ___!', hint:'пізніше', answer:['later'], explain:'**See you later!**' },
          { type:'gap', q:'I\'m really hot and tired. — Me ___.', hint:'теж', answer:['too'], explain:'**Me too.**' }
        ]
      },
      {
        title: 'Граматика: How\'s чи How are?',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'___ your new car?', options:['How\'s','How are'], answer:0, explain:'car — однина → **How\'s**.' },
          { type:'choice', q:'___ your children?', options:['How\'s','How are'], answer:1, explain:'children — множина → **How are**.' },
          { type:'choice', q:'___ work?', options:['How\'s','How are'], answer:0, explain:'**How\'s work?**' },
          { type:'choice', q:'___ your parents?', options:['How\'s','How are'], answer:1, explain:'**How are your parents?**' },
          { type:'choice', q:'___ the weather in your town?', options:['How\'s','How are'], answer:0, explain:'**How\'s the weather?**' },
          { type:'choice', q:'___ you?', options:['How\'s','How are'], answer:1, explain:'**How are you?**' }
        ]
      },
      {
        title: 'Як справи? Обери відповідь',
        intro: 'Яка відповідь підходить до ситуації?',
        items: [
          { type:'choice', q:'Тобі дуже добре, усе чудово. How are you?', options:['Great, thanks!','Not very well.','Not bad.'], answer:0, explain:'**Great!**' },
          { type:'choice', q:'Тобі погано, болить голова. How are you?', options:['Really good.','Not very well.','Fine, thanks.'], answer:1, explain:'**Not very well.**' },
          { type:'choice', q:'Звичайний день, нормально. How are you?', options:['Not bad, thanks.','Great!','Not very good.'], answer:0, explain:'**Not bad / OK / Fine.**' },
          { type:'choice', q:'How\'s your new job? — It\'s great! I\'m really ___ with it.', options:['happy','tired','cold'], answer:0, explain:'**happy with it**.' },
          { type:'choice', q:'It\'s a beautiful day! — Yes, it ___.', options:['is','does','are'], answer:0, explain:'**Yes, it is.**' }
        ]
      },
      {
        title: 'Склади фразу',
        intro: 'Напиши фразу з цих слів.',
        items: [
          { type:'gap', q:'your / how\'s / work', hint:'питання ?', answer:['How\'s your work','how is your work'], explain:'**How\'s your work?**' },
          { type:'gap', q:'are / children / how / your', hint:'питання ?', answer:['How are your children'], explain:'**How are your children?**' },
          { type:'gap', q:'a / day / it\'s / beautiful', hint:'речення', answer:['It\'s a beautiful day'], explain:'**It\'s a beautiful day.**' },
          { type:'gap', q:'hello / say / Greg / to', hint:'речення', answer:['Say hello to Greg'], explain:'**Say hello to Greg!**' }
        ]
      }
    ],
    speaking: {
      intro: 'Потренуй коротку розмову (small talk). Відповідай уголос і став питання у відповідь.',
      questions: [
        'How are you today?',
        'How\'s work / school?',
        'How\'s your English class?',
        'How are your parents / children?',
        'How\'s the weather in your town today?',
        'How\'s your phone / apartment? Is it new?'
      ],
      phrases: [
        'Great / Really good / Fine / Not bad / OK, thanks. And you?',
        'It\'s great! I\'m really happy with it.',
        'It\'s not bad, but it\'s very small.',
        'They\'re great, thanks.',
        'Oh, look at the time!',
        'See you later! Say hello to … !'
      ]
    }
  },
  {
    level: 'A1',
    lesson: '2D',
    title: 'A1 · 2D Best Home Cook',
    rules: [
      {
        title: 'Питання з be + питальне слово',
        text: 'Схема: **питальне слово + is/are + підмет?**',
        examples: [
          '***What** is the name of the programme?*',
          '***Who** is the presenter?*',
          '***Where** is Elisabetta from?* · ***Where** are Sarah and her son from?*',
          '***How old** is Suzie?*'
        ]
      },
      {
        title: 'Скорочення',
        text: 'У розмові **is** після питального слова скорочуємо.',
        examples: [
          '*What\'s his job?* · *Who\'s Judi?* · *Where\'s she from?*',
          'Але: *How old **is** he?* — частіше без скорочення.',
          'З **are** не скорочуємо на письмі: *Where **are** they from?*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: питальне слово',
        intro: 'Who, What, Where чи How?',
        items: [
          { type:'choice', q:'___ is the name of the programme? — Best Home Cook.', options:['What','Who','Where'], answer:0, explain:'**What**.' },
          { type:'choice', q:'___ is the presenter? — Claudia Winkleman.', options:['Where','Who','How'], answer:1, explain:'Людина → **Who**.' },
          { type:'choice', q:'___ old is Suzie? — She\'s 33.', options:['What','How','Who'], answer:1, explain:'**How old**.' },
          { type:'choice', q:'___ is Elisabetta from? — Italy.', options:['Where','What','Who'], answer:0, explain:'**Where … from?**' },
          { type:'choice', q:'___\'s his job? — He\'s a manager.', options:['Who','What','Where'], answer:1, explain:'**What\'s his job?**' },
          { type:'choice', q:'___\'s Kenji? — Someone from work.', options:['Who','Where','How'], answer:0, explain:'**Who\'s Kenji?**' }
        ]
      },
      {
        title: 'Граматика: is чи are?',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'Where ___ Sarah and her son from?', options:['is','are'], answer:1, explain:'Двоє → **are**.' },
          { type:'choice', q:'How old ___ Oli?', options:['is','are'], answer:0, explain:'**is**.' },
          { type:'choice', q:'Who ___ the three winners?', options:['is','are'], answer:1, explain:'winners — множина → **are**.' },
          { type:'choice', q:'What ___ her name?', options:['is','are'], answer:0, explain:'**is**.' },
          { type:'choice', q:'Where ___ your parents?', options:['is','are'], answer:1, explain:'**are**.' }
        ]
      },
      {
        title: 'Склади питання',
        intro: 'Напиши питання з цих слів.',
        items: [
          { type:'gap', q:'is / old / how / Oli', hint:'питання ?', answer:['How old is Oli'], explain:'**How old is Oli?**' },
          { type:'gap', q:'from / where / she / is', hint:'питання ?', answer:['Where is she from'], explain:'**Where is she from?**' },
          { type:'gap', q:'his / what\'s / job', hint:'питання ?', answer:['What\'s his job','What is his job'], explain:'**What\'s his job?**' },
          { type:'gap', q:'he / married / is', hint:'питання ?', answer:['Is he married'], explain:'**Is he married?**' },
          { type:'gap', q:'the / who / presenter / is', hint:'питання ?', answer:['Who is the presenter'], explain:'**Who is the presenter?**' }
        ]
      },
      {
        title: 'Лексика: хто це?',
        intro: 'Обери слово.',
        items: [
          { type:'choice', q:'This person makes bread and cakes.', options:['a baker','a judge','a presenter'], answer:0, explain:'**a baker**.' },
          { type:'choice', q:'This person says who is the best.', options:['a winner','a judge','a competitor'], answer:1, explain:'**a judge**.' },
          { type:'choice', q:'This person is number 1 in the competition.', options:['the winner','the manager','the presenter'], answer:0, explain:'**the winner**.' },
          { type:'choice', q:'This person talks on a TV programme.', options:['a presenter','a baker','a model'], answer:0, explain:'**a presenter**.' },
          { type:'choice', q:'This person is in the competition.', options:['a competitor','a judge','a presenter'], answer:0, explain:'**a competitor**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Подумай про трьох людей: когось із сім\'ї, друга і когось з роботи чи школи. Розкажи про них уголос.',
      questions: [
        'Who is he/she?',
        'Where\'s he/she from?',
        'How old is he/she?',
        'What\'s his/her job?',
        'Is he/she married? Does he/she have children?',
        'Is he/she nice / friendly?'
      ],
      phrases: [
        'Adriana is a good friend. She\'s from … .',
        'He\'s / She\'s 33 years old.',
        'She has a good job in a shop.',
        'He has a wife and two sons.',
        'Kenji is someone from work.',
        'He\'s really nice.'
      ]
    }
  },
  {
    level: 'A1',
    lesson: '3A',
    title: 'A1 · 3A Favourites',
    rules: [
      {
        title: 'Присвійний \'s',
        text: 'Щоб сказати, чиє щось, додаємо до людини **\'s**: **людина + \'s + річ**.',
        examples: [
          '*It\'s my **father\'s** camera.* — фотоапарат мого тата',
          '*my **grandmother\'s** ring*, *my **mother\'s** name*',
          '*It\'s **Theo\'s** coffee machine.*',
          '❌ *the camera of my father* → ✅ *my father\'s camera*'
        ]
      },
      {
        title: '\'s — це «is» чи «чий»?',
        text: '**\'s** після людини перед річчю = чий. **\'s** перед прикметником або a/an = is.',
        examples: [
          '*Pat**\'s** guitar* — гітара Пета',
          '*Pat**\'s** a teacher.* — Пет (є) вчитель',
          '*It**\'s** old and Spanish.* — it is'
        ]
      },
      {
        title: 'and чи but',
        text: '**and** — додаємо схожу інформацію. **but** — протиставляємо.',
        examples: [
          '*It\'s old **and** Spanish.*',
          '*It\'s blue and it isn\'t very big, **but** I love it.*',
          '*It\'s old **but** very good.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: додай \'s',
        intro: 'Перепиши фразу з \'s.',
        items: [
          { type:'gap', q:'the camera of my father → my ___ camera', hint:'father + \'s', answer:['father\'s'], explain:'**my father\'s camera**.' },
          { type:'gap', q:'the ring of my grandmother → my ___ ring', hint:'+ \'s', answer:['grandmother\'s'], explain:'**my grandmother\'s ring**.' },
          { type:'gap', q:'the guitar of Pat → ___ guitar', hint:'+ \'s', answer:['Pat\'s'], explain:'**Pat\'s guitar**.' },
          { type:'gap', q:'the watch of Alice → ___ watch', hint:'+ \'s', answer:['Alice\'s'], explain:'**Alice\'s watch**.' },
          { type:'gap', q:'the bike of David → ___ bike', hint:'+ \'s', answer:['David\'s'], explain:'**David\'s bike**.' },
          { type:'gap', q:'the name of my mother → my ___ name', hint:'+ \'s', answer:['mother\'s'], explain:'**my mother\'s name**.' }
        ]
      },
      {
        title: 'Граматика: виправ помилку',
        intro: 'Обери правильне речення.',
        items: [
          { type:'choice', q:'Це фотоапарат мого тата.', options:['It\'s my father camera.','It\'s my father\'s camera.','It\'s camera my father.'], answer:1, explain:'**my father\'s camera**.' },
          { type:'choice', q:'Годинник має ім\'я моєї мами.', options:['It has my mother\'s name.','It has my mother name.','It has name my mother.'], answer:0, explain:'**my mother\'s name**.' },
          { type:'choice', q:'Pat\'s ___ — це її улюблена річ.', options:['guitar','a teacher'], answer:0, explain:'Pat\'s guitar — гітара Пет.' },
          { type:'choice', q:'It\'s blue and it isn\'t very big, ___ I love it.', options:['and','but'], answer:1, explain:'Протиставлення → **but**.' },
          { type:'choice', q:'It\'s about a hundred years old ___ it\'s from her mother.', options:['and','but'], answer:0, explain:'Додаємо інформацію → **and**.' },
          { type:'choice', q:'My camera is old ___ very good.', options:['and','but'], answer:1, explain:'old, але good → **but**.' }
        ]
      },
      {
        title: 'Лексика: що це?',
        intro: 'Обери річ.',
        items: [
          { type:'choice', q:'You wear it on your finger.', options:['a ring','a watch','a guitar'], answer:0, explain:'**a ring**.' },
          { type:'choice', q:'It tells you the time.', options:['a camera','a watch','a bed'], answer:1, explain:'**a watch**.' },
          { type:'choice', q:'You take photos with it.', options:['a camera','a bike','a car'], answer:0, explain:'**a camera**.' },
          { type:'choice', q:'You sleep in it.', options:['a car','a bed','a ring'], answer:1, explain:'**a bed**.' },
          { type:'choice', q:'It makes coffee.', options:['a coffee machine','a guitar','a watch'], answer:0, explain:'**a coffee machine**.' },
          { type:'choice', q:'You play music on it.', options:['a bike','a guitar','a camera'], answer:1, explain:'**a guitar**.' }
        ]
      },
      {
        title: 'Лексика: кольори',
        intro: 'Який колір?',
        items: [
          { type:'choice', q:'The sky is ___.', options:['blue','green','brown'], answer:0, explain:'**blue**.' },
          { type:'choice', q:'Bananas are ___.', options:['red','yellow','purple'], answer:1, explain:'**yellow**.' },
          { type:'choice', q:'Grass and trees are ___.', options:['green','pink','grey'], answer:0, explain:'**green**.' },
          { type:'choice', q:'Coffee is ___.', options:['white','brown','blue'], answer:1, explain:'**brown**.' },
          { type:'choice', q:'Snow is ___.', options:['black','white','orange'], answer:1, explain:'**white**.' },
          { type:'choice', q:'What ___ is your car?', options:['colour','colours','color is'], answer:0, explain:'**What colour is…?**' }
        ]
      }
    ],
    speaking: {
      intro: 'Розкажи вголос про свої улюблені речі. Використовуй and, but і \'s.',
      questions: [
        'What\'s your favourite thing? What colour is it?',
        'Is it new or old? Where is it from?',
        'Why do you love it?',
        'Do you have something from your family? Is it your mother\'s / father\'s / grandmother\'s?',
        'What\'s your favourite colour?',
        'Talk about two more favourite things.'
      ],
      phrases: [
        'My favourite thing is my … .',
        'It\'s blue / old / new / from Germany.',
        'It\'s old, but I love it.',
        'It\'s my grandmother\'s ring.',
        'It\'s very important to me.',
        'It\'s perfect for … .'
      ]
    }
  },
  {
    level: 'A1',
    lesson: '3B',
    title: 'A1 · 3B What\'s on your desk?',
    rules: [
      {
        title: 'have: ствердження і заперечення',
        text: 'З **I, you, we, they**: **have** / **don\'t have**.',
        examples: [
          '*I **have** a computer and a keyboard.*',
          '*I **don\'t have** any pencils on my desk.*',
          '❌ *I no have* · ❌ *I\'m have* · ❌ *I not have*'
        ]
      },
      {
        title: 'have: питання і короткі відповіді',
        text: 'Питання з **Do**: **Do + you/we/they + have…?**',
        examples: [
          '***Do** you **have** a job?* — *Yes, I **do**.*',
          '***Do** you **have** a photo of your son?* — *No, I **don\'t**.*',
          '❌ *Have you a photo?* ❌ *Do you has…?*',
          '❌ *No, I don\'t have.* → ✅ *No, I don\'t.*'
        ]
      },
      {
        title: 'any',
        text: 'У питаннях і запереченнях з множиною часто вживаємо **any**.',
        examples: [
          '*Do you have **any** headphones with you?*',
          '*I don\'t have **any** plants.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: обери правильний варіант',
        intro: 'Обери правильну форму.',
        items: [
          { type:'choice', q:'I ___ a computer and a keyboard.', options:['have','has','am have'], answer:0, explain:'I **have**.' },
          { type:'choice', q:'I ___ any pencils on my desk.', options:['no have','don\'t have','not have'], answer:1, explain:'**don\'t have**.' },
          { type:'choice', q:'Joe, do you ___ a job?', options:['has','have','having'], answer:1, explain:'Після do — **have**.' },
          { type:'choice', q:'Do you have a job? — Yes, I ___.', options:['do','does','have'], answer:0, explain:'**Yes, I do.**' },
          { type:'choice', q:'___ a photo of your son?', options:['Have you','Do you have','You have'], answer:1, explain:'**Do you have…?**' },
          { type:'choice', q:'Do you have a camera? — No, I ___.', options:['don\'t','don\'t have','haven\'t'], answer:0, explain:'Коротко: **No, I don\'t.**' },
          { type:'choice', q:'We ___ pens and sticky notes.', options:['both have','have both','both has'], answer:0, explain:'**We both have…**' }
        ]
      },
      {
        title: 'Склади питання або речення',
        intro: 'Напиши речення з цих слів.',
        items: [
          { type:'gap', q:'you / do / have / a / camera', hint:'питання ?', answer:['Do you have a camera'], explain:'**Do you have a camera?**' },
          { type:'gap', q:'plants / have / don\'t / any / I', hint:'речення', answer:['I don\'t have any plants'], explain:'**I don\'t have any plants.**' },
          { type:'gap', q:'any / do / have / headphones / you', hint:'питання ?', answer:['Do you have any headphones'], explain:'**Do you have any headphones?**' },
          { type:'gap', q:'they / have / do / a / car', hint:'питання ?', answer:['Do they have a car'], explain:'**Do they have a car?**' },
          { type:'gap', q:'two / I / notebooks / have', hint:'речення', answer:['I have two notebooks'], explain:'**I have two notebooks.**' }
        ]
      },
      {
        title: 'Лексика: що на столі?',
        intro: 'Обери слово.',
        items: [
          { type:'choice', q:'You listen to music with them.', options:['headphones','scissors','sticky notes'], answer:0, explain:'**headphones**.' },
          { type:'choice', q:'You cut paper with them.', options:['glasses','scissors','pencils'], answer:1, explain:'**scissors**.' },
          { type:'choice', q:'You type on it.', options:['a mouse','a keyboard','a plant'], answer:1, explain:'**a keyboard**.' },
          { type:'choice', q:'It\'s green and it needs water.', options:['a plant','a tablet','a pen'], answer:0, explain:'**a plant**.' },
          { type:'choice', q:'Small yellow papers for short notes.', options:['notebooks','sticky notes','books'], answer:1, explain:'**sticky notes**.' },
          { type:'choice', q:'Sorry? I don\'t ___.', options:['understand','repeat','have'], answer:0, explain:'**I don\'t understand.**' }
        ]
      }
    ],
    speaking: {
      intro: 'Опиши свій стіл або робоче місце. Відповідай повними відповідями: Yes, I do / No, I don\'t.',
      questions: [
        'What\'s on your desk or table at home?',
        'Do you have a computer or a laptop?',
        'Do you have any plants in your room?',
        'Do you have a favourite pen or coffee cup?',
        'Do you have any headphones with you now?',
        'What don\'t you have on your desk?'
      ],
      phrases: [
        'I have a computer, a keyboard and a mouse.',
        'Yes, I do. / No, I don\'t.',
        'No, I don\'t, but I have a camera on my phone.',
        'I don\'t have any … .',
        'Sorry? Can you repeat that?',
        'Sorry, I don\'t understand.'
      ]
    }
  },
  {
    level: 'A1',
    lesson: '3C',
    title: 'A1 · 3C How much is it?',
    rules: [
      {
        title: 'Скільки коштує?',
        text: 'Однина → **How much is…?**, множина → **How much are…?**',
        examples: [
          '*How much **is** this jacket?* — *It\'s forty euros.*',
          '*How much **are** these jeans?* — *They\'re thirty dollars.*',
          'jeans, trousers, shoes, glasses — завжди множина!'
        ]
      },
      {
        title: 'this / these',
        text: '**this** — це (одна річ поруч), **these** — ці (кілька речей поруч).',
        examples: [
          '***this** shirt*, ***this** coat*',
          '***these** shoes*, ***these** jeans*'
        ]
      },
      {
        title: 'Фрази в магазині',
        text: 'Продавець і покупець.',
        examples: [
          '*Can I help you?* — *Yes, how much is this shirt?*',
          '*Can I **try it on**?* — *Yes, of course.*',
          '*What **size** are you?* — *Medium. / Large.*',
          '*Where are the changing rooms?* — *Over there.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: is чи are?',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'How much ___ this jacket?', options:['is','are'], answer:0, explain:'jacket — однина → **is**.' },
          { type:'choice', q:'How much ___ these jeans?', options:['is','are'], answer:1, explain:'jeans — множина → **are**.' },
          { type:'choice', q:'How much ___ the shoes?', options:['is','are'], answer:1, explain:'**are**.' },
          { type:'choice', q:'How much ___ this T-shirt?', options:['is','are'], answer:0, explain:'**is**.' },
          { type:'choice', q:'How much is ___ coat?', options:['this','these'], answer:0, explain:'**this coat**.' },
          { type:'choice', q:'How much are ___ trousers?', options:['this','these'], answer:1, explain:'**these trousers**.' }
        ]
      },
      {
        title: 'У магазині: доповни',
        intro: 'Слова: help, much, try, size, Excuse, rooms.',
        items: [
          { type:'gap', q:'___ me? How much is this shirt?', hint:'перепрошую', answer:['Excuse'], explain:'**Excuse me?**' },
          { type:'gap', q:'Can I ___ you?', hint:'допомогти', answer:['help'], explain:'**Can I help you?**' },
          { type:'gap', q:'How ___ is this jacket?', hint:'скільки', answer:['much'], explain:'**How much…?**' },
          { type:'gap', q:'Can I ___ it on?', hint:'приміряти', answer:['try'], explain:'**try it on**.' },
          { type:'gap', q:'What ___ are you? Medium?', hint:'розмір', answer:['size'], explain:'**What size are you?**' },
          { type:'gap', q:'Where are the changing ___?', hint:'примірочні', answer:['rooms'], explain:'**changing rooms**.' }
        ]
      },
      {
        title: 'Склади питання',
        intro: 'Напиши питання з цих слів.',
        items: [
          { type:'gap', q:'help / I / can / you', hint:'питання ?', answer:['Can I help you'], explain:'**Can I help you?**' },
          { type:'gap', q:'much / shirt / how / this / is', hint:'питання ?', answer:['How much is this shirt'], explain:'**How much is this shirt?**' },
          { type:'gap', q:'on / I / can / it / try', hint:'питання ?', answer:['Can I try it on'], explain:'**Can I try it on?**' },
          { type:'gap', q:'size / are / what / you', hint:'питання ?', answer:['What size are you'], explain:'**What size are you?**' }
        ]
      },
      {
        title: 'Лексика: одяг',
        intro: 'Обери слово.',
        items: [
          { type:'choice', q:'Blue trousers from denim are ___.', options:['jeans','a coat','a skirt'], answer:0, explain:'**jeans**.' },
          { type:'choice', q:'A long, warm thing for winter.', options:['a T-shirt','a coat','shoes'], answer:1, explain:'**a coat**.' },
          { type:'choice', q:'Sports shoes are ___.', options:['trainers','trousers','jumpers'], answer:0, explain:'**trainers**.' },
          { type:'choice', q:'Not light blue, but ___ blue.', options:['dark','big','old'], answer:0, explain:'**dark blue**.' },
          { type:'choice', q:'Size M = ___.', options:['small','medium','large'], answer:1, explain:'**medium**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Розіграй уголос розмову в магазині: спочатку ти покупець, потім продавець. Говори привітно.',
      questions: [
        'Excuse me? (Почни розмову з продавцем.)',
        'Ask the price of a shirt and of some jeans.',
        'Ask to try it on.',
        'What size are you?',
        'Ask where the changing rooms are.',
        'Where do you like shopping: in a market, online or in shops? Why?'
      ],
      phrases: [
        'Excuse me? / Can I help you?',
        'How much is this … ? / How much are these … ?',
        'It\'s … euros / dollars.',
        'Can I try it on? — Yes, of course.',
        'What size are you? — Medium / Large.',
        'Where are the changing rooms? — Over there.'
      ]
    }
  },
  {
    level: 'A1',
    lesson: '3D',
    title: 'A1 · 3D Shopping',
    rules: [
      {
        title: 'Подобається — не подобається',
        text: 'Від найсильнішого «так» до найсильнішого «ні».',
        examples: [
          '😍 *I **love** cafés.*',
          '😀 *I **really like** tennis. / I like football **a lot**.*',
          '🙂 *I **like** sports shops.*',
          '🙁 *I **don\'t like** bookshops.*',
          '😡 *I **hate** butcher\'s.*'
        ]
      },
      {
        title: 'Думка: I think',
        text: '**I think + речення** — щоб сказати свою думку.',
        examples: [
          '*I think computer shops **are** great.*',
          '*I think food shops **are** OK.*',
          '*I love Paris. I think **it\'s** really beautiful.*'
        ]
      },
      {
        title: 'Відповісти на чужу думку',
        text: 'Згоден чи ні.',
        examples: [
          '*I like cats. — **Me too.*** (я теж)',
          '*I like football. — **I don\'t.*** (а я ні)',
          '*We **both** like tennis.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: обери варіант',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'I ___ computer shops are great.', options:['think','like','love'], answer:0, explain:'Думка → **I think**.' },
          { type:'choice', q:'I ___ cats. They\'re terrible!', options:['love','hate','really like'], answer:1, explain:'Негатив → **hate**.' },
          { type:'choice', q:'I like football ___.', options:['a lot','very','really'], answer:0, explain:'**a lot** — у кінці речення.' },
          { type:'choice', q:'I ___ tennis.', options:['really like','like really','like very'], answer:0, explain:'**really like**.' },
          { type:'choice', q:'I ___ like bookshops.', options:['no','don\'t','not'], answer:1, explain:'**don\'t like**.' },
          { type:'choice', q:'I like cold weather. — Me ___.', options:['too','also','yes'], answer:0, explain:'**Me too.**' },
          { type:'choice', q:'I like dogs. — I ___. I like cats.', options:['don\'t','not','no'], answer:0, explain:'**I don\'t.**' }
        ]
      },
      {
        title: 'Питання про улюблене',
        intro: 'What\'s, What are, Who\'s чи Do you like?',
        items: [
          { type:'choice', q:'___ your favourite city?', options:['What\'s','What are','Who\'s'], answer:0, explain:'**What\'s your favourite city?**' },
          { type:'choice', q:'___ your three favourite colours?', options:['What\'s','What are','Do you like'], answer:1, explain:'Множина → **What are**.' },
          { type:'choice', q:'___ your favourite singer?', options:['What\'s','Who\'s','Do you like'], answer:1, explain:'Людина → **Who\'s**.' },
          { type:'choice', q:'___ cats or dogs?', options:['Do you like','Who\'s','What are'], answer:0, explain:'**Do you like cats or dogs?**' },
          { type:'choice', q:'___ your two favourite apps?', options:['What\'s','What are','Who\'s'], answer:1, explain:'**What are…?**' }
        ]
      },
      {
        title: 'Лексика: магазини',
        intro: 'Куди йти?',
        items: [
          { type:'choice', q:'You want bread.', options:['baker\'s','butcher\'s','bookshop'], answer:0, explain:'**baker\'s**.' },
          { type:'choice', q:'You want meat.', options:['pet shop','butcher\'s','café'], answer:1, explain:'**butcher\'s**.' },
          { type:'choice', q:'You want a book.', options:['bookshop','sports shop','baker\'s'], answer:0, explain:'**bookshop**.' },
          { type:'choice', q:'You want food for your cat.', options:['pet shop','clothes shop','bookshop'], answer:0, explain:'**pet shop**.' },
          { type:'choice', q:'You want a coffee.', options:['café','butcher\'s','sports shop'], answer:0, explain:'**café**.' },
          { type:'choice', q:'You want trainers and a football.', options:['sports shop','baker\'s','pet shop'], answer:0, explain:'**sports shop**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос: що тобі подобається, а що ні. Використовуй I love / I like / I don\'t like / I hate / I think.',
      questions: [
        'Where do you shop? What do you buy online?',
        'What\'s your favourite type of shop?',
        'Who\'s your favourite singer or actor?',
        'What are your three favourite colours?',
        'Do you like cats or dogs?',
        'Hot or cold weather? Books or e-books? Why?'
      ],
      phrases: [
        'I love / really like / like … .',
        'I don\'t like / hate … .',
        'I think … is / are great.',
        'I like football a lot.',
        'My favourite … is … .',
        'Me too. / I don\'t.'
      ]
    }
  },
  {
    level: 'A1',
    lesson: '4A',
    title: 'A1 · 4A Time for lunch!',
    rules: [
      {
        title: 'Прислівники частоти',
        text: 'Показують, як часто: **always** 100% → **usually** → **often** → **sometimes** → **never** 0%.',
        examples: [
          '*After lunch I **always** drink tea.*',
          '*We **usually** have lunch together.*',
          '*We **often** eat fruit.*',
          '*I **sometimes** go to the park.*',
          '*I **never** drink coffee.*'
        ]
      },
      {
        title: 'Де стоїть прислівник',
        text: '**Перед основним дієсловом**, але **після be**.',
        examples: [
          '*I **often** eat fruit.* ❌ *I eat often fruit.*',
          '*I don\'t **often** eat at home.*',
          '*I\'m **always** hungry.* (після am/is/are)',
          'never — вже заперечення: *I **never** eat chicken.* ❌ *I don\'t never eat*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: порядок слів',
        intro: 'Склади речення з цих слів.',
        items: [
          { type:'gap', q:'fruit / eat / I / often', hint:'речення', answer:['I often eat fruit'], explain:'**I often eat fruit.**' },
          { type:'gap', q:'eat / I / home / don\'t / at / often', hint:'речення', answer:['I don\'t often eat at home'], explain:'**I don\'t often eat at home.**' },
          { type:'gap', q:'have / vegetables / dinner / sometimes / I / for', hint:'речення', answer:['I sometimes have vegetables for dinner'], explain:'**I sometimes have vegetables for dinner.**' },
          { type:'gap', q:'drink / with / I / tea / usually / milk', hint:'речення', answer:['I usually drink tea with milk'], explain:'**I usually drink tea with milk.**' },
          { type:'gap', q:'never / eat / chicken / I', hint:'речення', answer:['I never eat chicken'], explain:'**I never eat chicken.**' },
          { type:'gap', q:'lunch / always / coffee / I / have / after', hint:'речення', answer:['I always have coffee after lunch'], explain:'**I always have coffee after lunch.**' },
          { type:'gap', q:'for / eggs / never / I / breakfast / eat', hint:'речення', answer:['I never eat eggs for breakfast'], explain:'**I never eat eggs for breakfast.**' }
        ]
      },
      {
        title: 'Граматика: обери прислівник',
        intro: 'Обери слово, яке підходить за змістом.',
        items: [
          { type:'choice', q:'I hate coffee. I ___ drink it.', options:['always','never','often'], answer:1, explain:'Ненавиджу → **never**.' },
          { type:'choice', q:'I drink green tea every day. I ___ drink it.', options:['always','sometimes','never'], answer:0, explain:'Щодня → **always**.' },
          { type:'choice', q:'Two or three times a week I eat fish. I ___ eat fish.', options:['never','often','always'], answer:1, explain:'**often**.' },
          { type:'choice', q:'I eat my sandwich at my desk or I ___ go to the park.', options:['sometimes','never','always'], answer:0, explain:'**sometimes**.' },
          { type:'choice', q:'Which is correct?', options:['I am always hungry.','I always am hungry.'], answer:0, explain:'Після be: **I am always hungry.**' },
          { type:'choice', q:'Which is correct?', options:['I usually have lunch at one.','I have usually lunch at one.'], answer:0, explain:'Перед дієсловом: **usually have**.' }
        ]
      },
      {
        title: 'Лексика: їжа і напої',
        intro: 'Обери зайве слово або правильну відповідь.',
        items: [
          { type:'choice', q:'Яке слово — фрукт?', options:['apple','steak','rice'], answer:0, explain:'**apple**.' },
          { type:'choice', q:'Яке слово — м\'ясо?', options:['mushroom','chicken','tomato'], answer:1, explain:'**chicken**.' },
          { type:'choice', q:'Яке слово — напій?', options:['pasta','milk','egg'], answer:1, explain:'**milk**.' },
          { type:'choice', q:'Що їдять уранці?', options:['breakfast','dinner','lunch'], answer:0, explain:'**breakfast**.' },
          { type:'choice', q:'Яке слово — овоч?', options:['banana','tomato','fish'], answer:1, explain:'**tomato** (у кулінарії — овоч).' },
          { type:'choice', q:'Що їдять увечері?', options:['breakfast','dinner'], answer:1, explain:'**dinner**.' }
        ]
      },
      {
        title: 'Лист Стейсі: доповни',
        intro: 'Впиши одне слово.',
        items: [
          { type:'gap', q:'Hi Jade, how ___ you?', hint:'be', answer:['are'], explain:'**How are you?**' },
          { type:'gap', q:'Pete ___ a new job in the city.', hint:'має', answer:['has'], explain:'**has**.' },
          { type:'gap', q:'What do you like ___ breakfast?', hint:'прийменник', answer:['for'], explain:'**for breakfast**.' },
          { type:'gap', q:'Do you eat meat ___ fish?', hint:'і', answer:['and'], explain:'**meat and fish**.' },
          { type:'gap', q:'See you ___, Stacy', hint:'скоро', answer:['soon'], explain:'**See you soon.**' }
        ]
      }
    ],
    speaking: {
      intro: 'Розкажи вголос про свої звички в їжі. Використовуй always, usually, often, sometimes, never.',
      questions: [
        'What do you usually have for breakfast?',
        'In the week, do you have a small lunch or a big lunch?',
        'What do you often eat for dinner?',
        'What do you never eat or drink? Why?',
        'Do you drink tea or coffee? With milk or sugar?',
        'What do you eat on your birthday?'
      ],
      phrases: [
        'I always / usually / often have … for breakfast.',
        'I sometimes eat … in the evening.',
        'I never drink … . I hate it.',
        'I don\'t often eat at home.',
        'Really? Me too.',
        'I usually drink tea with milk.'
      ]
    }
  },
  {
    level: 'A1',
    lesson: '4B',
    title: 'A1 · 4B A day in the life',
    rules: [
      {
        title: 'Present Simple з he, she, it',
        text: 'Додаємо **-s** до дієслова.',
        examples: [
          '*MP **gets** up at six.* · *Tom **loves** my videos.*',
          'Після **o, sh, ch, ss, x** → **-es**: *go → **goes**, finish → **finishes**, watch → **watches***',
          'приголосний + **y** → **-ies**: *study → **studies***',
          'Неправильне: *have → **has***'
        ]
      },
      {
        title: 'Заперечення з he, she, it',
        text: '**doesn\'t + дієслово без -s**.',
        examples: [
          '*She **doesn\'t have** breakfast.* ❌ *She doesn\'t has*',
          '*He **doesn\'t drink** coffee.*'
        ]
      },
      {
        title: 'Котра година?',
        text: 'Кажемо годину так:',
        examples: [
          '*7:00 — seven **o\'clock***',
          '*7:30 — **half past** seven*',
          '*8:15 — **quarter past** eight*',
          '*8:45 — **quarter to** nine*',
          '*What time do you get up?* — *I get up **at** half past seven.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: додай -s / -es',
        intro: 'Напиши форму для he / she.',
        items: [
          { type:'gap', q:'She (get) ___ up at six.', hint:'he / she', answer:['gets'], explain:'**gets**.' },
          { type:'gap', q:'She (go) ___ to a café.', hint:'he / she', answer:['goes'], explain:'go → **goes**.' },
          { type:'gap', q:'She (finish) ___ her video.', hint:'he / she', answer:['finishes'], explain:'sh → **finishes**.' },
          { type:'gap', q:'He (watch) ___ TV after dinner.', hint:'he / she', answer:['watches'], explain:'ch → **watches**.' },
          { type:'gap', q:'She (have) ___ lunch with two friends.', hint:'he / she', answer:['has'], explain:'have → **has**.' },
          { type:'gap', q:'He (study) ___ English.', hint:'he / she', answer:['studies'], explain:'y → **studies**.' },
          { type:'gap', q:'She (make) ___ videos about her life.', hint:'he / she', answer:['makes'], explain:'**makes**.' }
        ]
      },
      {
        title: 'Граматика: обери правильно',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'She ___ have breakfast.', options:['don\'t','doesn\'t','isn\'t'], answer:1, explain:'**doesn\'t have**.' },
          { type:'choice', q:'He doesn\'t ___ coffee.', options:['drink','drinks','drinking'], answer:0, explain:'Після doesn\'t — без -s: **drink**.' },
          { type:'choice', q:'Tom ___ my videos!', options:['love','loves','is love'], answer:1, explain:'**loves**.' },
          { type:'choice', q:'I ___ to bed at 11.', options:['go','goes'], answer:0, explain:'I — без -s: **go**.' },
          { type:'choice', q:'MP ___ to music in the evening.', options:['listen','listens','listenes'], answer:1, explain:'**listens**.' }
        ]
      },
      {
        title: 'Лексика: розпорядок дня',
        intro: 'Слова: get up, leave home, start work, have lunch, get home, make dinner, go to bed.',
        items: [
          { type:'gap', q:'I ___ at 6 a.m. and have breakfast.', hint:'вставати', answer:['get up'], explain:'**get up**.' },
          { type:'gap', q:'I ___ at about 8 a.m.', hint:'виходити з дому', answer:['leave home'], explain:'**leave home**.' },
          { type:'gap', q:'I ___ at 9.', hint:'починати роботу', answer:['start work'], explain:'**start work**.' },
          { type:'gap', q:'I ___ at about 1 p.m.', hint:'обідати', answer:['have lunch'], explain:'**have lunch**.' },
          { type:'gap', q:'I ___ at 6.', hint:'приходити додому', answer:['get home'], explain:'**get home** — без to!' },
          { type:'gap', q:'I ___ at 7 and we eat together.', hint:'готувати вечерю', answer:['make dinner'], explain:'**make dinner**.' },
          { type:'gap', q:'I ___ at 11.', hint:'лягати спати', answer:['go to bed'], explain:'**go to bed**.' }
        ]
      },
      {
        title: 'Котра година?',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'7:30', options:['half past seven','half to seven','seven half'], answer:0, explain:'**half past seven**.' },
          { type:'choice', q:'8:15', options:['quarter to eight','quarter past eight','eight fifteen past'], answer:1, explain:'**quarter past eight**.' },
          { type:'choice', q:'8:45', options:['quarter past nine','quarter to nine','quarter to eight'], answer:1, explain:'**quarter to nine**.' },
          { type:'choice', q:'6:00', options:['six o\'clock','six clock','six hours'], answer:0, explain:'**six o\'clock**.' },
          { type:'choice', q:'What time do you get up? — I get up ___ seven.', options:['in','at','on'], answer:1, explain:'**at** seven.' }
        ]
      }
    ],
    speaking: {
      intro: 'Розкажи вголос про свій день, а потім про день когось із сім\'ї (he/she + -s).',
      questions: [
        'What time do you get up?',
        'Do you have breakfast? What time?',
        'When do you start and finish work or school?',
        'What time do you get home?',
        'What do you do in the evening?',
        'Describe the day of a person in your family. What time does he/she get up?'
      ],
      phrases: [
        'I get up at half past seven.',
        'Monday to Friday I … . At the weekend I … .',
        'I start work at nine and finish at five.',
        'In the evening I watch TV / listen to music.',
        'My mum gets up at six and goes to work at eight.',
        'She doesn\'t have breakfast.'
      ]
    }
  },
  {
    level: 'A1',
    lesson: '4C',
    title: 'A1 · 4C Can I have … ?',
    rules: [
      {
        title: 'Як замовити',
        text: 'Ввічливо просимо: **Can I have + річ, please?**',
        examples: [
          '*Can I have a coffee, **please**?*',
          '*Can I have a tea and a pastry, please?*',
          '❌ *I can have a coffee?* → ✅ ***Can I** have a coffee?*'
        ]
      },
      {
        title: 'Фрази офіціанта',
        text: 'Що ти почуєш у кафе.',
        examples: [
          '*Can I help you?* — чим допомогти?',
          '*Coffee **or** tea? / Still **or** sparkling?*',
          '*Here you are. / Here you go.* — ось, тримайте',
          '*Anything else?* — *No, **thank you** / **thanks**.*',
          '*How much is that?* — *That\'s three pounds.*'
        ]
      }
    ],
    sections: [
      {
        title: 'У кафе: обери',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'Waiter: ___ help you?', options:['Can I','I can'], answer:0, explain:'**Can I help you?**' },
          { type:'choice', q:'Customer: Can I have a coffee, ___?', options:['please','thanks'], answer:0, explain:'Просимо → **please**.' },
          { type:'choice', q:'Waiter: A coffee with milk. Here ___ go.', options:['I','you'], answer:1, explain:'**Here you go.**' },
          { type:'choice', q:'Customer: ___ is that?', options:['What','How much'], answer:1, explain:'**How much is that?**' },
          { type:'choice', q:'Waiter: ___ three pounds.', options:['Is','That\'s'], answer:1, explain:'**That\'s three pounds.**' },
          { type:'choice', q:'Waiter: Yes, just a ___.', options:['moment','time'], answer:0, explain:'**Just a moment.**' },
          { type:'choice', q:'Waiter: ___ else?', options:['Anything','Everything'], answer:0, explain:'**Anything else?**' },
          { type:'choice', q:'Customer: No, ___ you.', options:['thank','thanks'], answer:0, explain:'**thank you** або просто **thanks**.' },
          { type:'choice', q:'Waiter: Just a moment. Let me ___.', options:['check','watch'], answer:0, explain:'**Let me check.**' }
        ]
      },
      {
        title: 'Склади фразу',
        intro: 'Напиши фразу з цих слів.',
        items: [
          { type:'gap', q:'have / can / a / I / tea / please', hint:'питання ?', answer:['Can I have a tea please'], explain:'**Can I have a tea, please?**' },
          { type:'gap', q:'or / coffee / tea', hint:'питання ?', answer:['Coffee or tea'], explain:'**Coffee or tea?**' },
          { type:'gap', q:'is / much / that / how', hint:'питання ?', answer:['How much is that'], explain:'**How much is that?**' },
          { type:'gap', q:'are / here / you', hint:'фраза', answer:['Here you are'], explain:'**Here you are.**' }
        ]
      },
      {
        title: 'Лексика: що потрібно?',
        intro: 'Обери слово.',
        items: [
          { type:'choice', q:'You eat pasta with it.', options:['a fork','a cup','salt'], answer:0, explain:'**a fork**.' },
          { type:'choice', q:'You drink coffee from it.', options:['a knife','a cup','a spoon'], answer:1, explain:'**a cup**.' },
          { type:'choice', q:'It makes coffee sweet.', options:['salt','sugar','toast'], answer:1, explain:'**sugar**.' },
          { type:'choice', q:'Water with bubbles is ___.', options:['still','sparkling'], answer:1, explain:'**sparkling**.' },
          { type:'choice', q:'Water without bubbles is ___.', options:['still','sparkling'], answer:0, explain:'**still**.' },
          { type:'choice', q:'Bread from a toaster is ___.', options:['pastry','toast','cake'], answer:1, explain:'**toast**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Розіграй уголос розмову в кафе: ти — клієнт, потім — офіціант.',
      questions: [
        'Do you often go to cafés? When?',
        'What\'s your favourite café? What do you eat and drink there?',
        'Order a coffee and a pastry.',
        'The waiter asks: «Still or sparkling?» Answer.',
        'Ask for a fork and some sugar.',
        'Ask how much it is.'
      ],
      phrases: [
        'Can I help you?',
        'Can I have a … , please?',
        'Espresso, latte or Americano?',
        'Here you are. / Here you go.',
        'Anything else? — No, thank you.',
        'How much is that? — That\'s … .'
      ]
    }
  },
  {
    level: 'A1',
    lesson: '4D',
    title: 'A1 · 4D Earth From Space',
    rules: [
      {
        title: 'Питання з he, she, it',
        text: 'Схема: **Does + he/she/it + дієслово без -s?**',
        examples: [
          '***Does** he **see** many forest fires?* ❌ *Does he sees…?* ❌ *He sees many…?*',
          '***Does** she **like** animals?* — *Yes, she **does**.*',
          '***Does** he **have** a job?* — *No, he **doesn\'t**.*'
        ]
      },
      {
        title: 'Do чи Does?',
        text: '**Do** — з I, you, we, they. **Does** — з he, she, it.',
        examples: [
          '***Do** you get up early?*',
          '***Does** Billy work outdoors?*',
          '***Does** Joseph live in India?* — *Yes, he does.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: обери правильне питання',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'Чи бачить він багато пожеж?', options:['He sees many forest fires?','Does he see many forest fires?','Is he see many forest fires?'], answer:1, explain:'**Does he see…?**' },
          { type:'choice', q:'___ she like animals?', options:['Do','Does','Is'], answer:1, explain:'she → **Does**.' },
          { type:'choice', q:'___ you work at the weekend?', options:['Do','Does'], answer:0, explain:'you → **Do**.' },
          { type:'choice', q:'Does he ___ in an office?', options:['work','works'], answer:0, explain:'Після does — без -s: **work**.' },
          { type:'choice', q:'Does she drive in her job? — Yes, she ___.', options:['does','drives','is'], answer:0, explain:'**Yes, she does.**' },
          { type:'choice', q:'Does he travel? — No, he ___.', options:['don\'t','doesn\'t','isn\'t'], answer:1, explain:'**No, he doesn\'t.**' }
        ]
      },
      {
        title: 'Склади питання',
        intro: 'Напиши питання з цих слів.',
        items: [
          { type:'gap', q:'get up / does / early / he', hint:'питання ?', answer:['Does he get up early'], explain:'**Does he get up early?**' },
          { type:'gap', q:'she / special clothes / wear / does', hint:'питання ?', answer:['Does she wear special clothes'], explain:'**Does she wear special clothes?**' },
          { type:'gap', q:'live / where / manatees / do', hint:'питання ?', answer:['Where do manatees live'], explain:'**Where do manatees live?**' },
          { type:'gap', q:'in India / Joseph / does / live', hint:'питання ?', answer:['Does Joseph live in India'], explain:'**Does Joseph live in India?**' }
        ]
      },
      {
        title: 'Програма: доповни',
        intro: 'Встав дієслово з -s: makes, comes, watches, sees, live.',
        items: [
          { type:'gap', q:'He gets up at half past five and ___ rice for the parakeets.', hint:'make', answer:['makes'], explain:'**makes**.' },
          { type:'gap', q:'Billy is a fire lookout. He ___ the forest for fires.', hint:'watch', answer:['watches'], explain:'**watches**.' },
          { type:'gap', q:'When he ___ a fire, it\'s his job to call the firefighters.', hint:'see', answer:['sees'], explain:'**sees**.' },
          { type:'gap', q:'Manatees usually ___ in rivers.', hint:'live (вони)', answer:['live'], explain:'Вони — без -s: **live**.' },
          { type:'gap', q:'A lot of parakeets ___ to his home every day.', hint:'come (вони)', answer:['come'], explain:'**come**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Гра «Вгадай професію»: подумай про людину й професію. Постав собі питання Does he/she…? і відповідай уголос.',
      questions: [
        'Does he/she work indoors or outdoors?',
        'Does he/she work in an office, a school or a hospital?',
        'Does he/she work at night or at the weekend?',
        'Does he/she work with computers or with other people?',
        'Does he/she wear special clothes? Does he/she travel?',
        'Which story from the programme do you like best? Why?'
      ],
      phrases: [
        'OK, ask me questions.',
        'Is it a man or a woman?',
        'Does she drive in her job? — Yes, she does.',
        'Let me see …',
        'You\'re right! / You\'re wrong. Guess again.',
        'Now it\'s my turn.'
      ]
    }
  },
  {
    level: 'A1',
    lesson: '5A',
    title: 'A1 · 5A Good colleagues',
    rules: [
      {
        title: 'Займенники-підмети і займенники-додатки',
        text: 'Підмет стоїть **перед** дієсловом, додаток — **після** дієслова або прийменника.',
        examples: [
          '*I → **me***, *you → **you***, *he → **him***, *she → **her***',
          '*it → **it***, *we → **us***, *they → **them***',
          '***He** listens to **us**.* · ***We** all like **him**.*',
          '❌ *He helps I.* → ✅ *He helps **me**.*'
        ]
      },
      {
        title: 'Дієслово + прийменник',
        text: 'Деякі дієслова мають «свій» прийменник — вчи їх разом.',
        examples: [
          '*listen **to** someone* — *He listens **to** us.*',
          '*help someone **with** something* — *She helps people **with** their problems.*',
          '*get coffee **for** someone* — *One of us gets coffee **for** everyone.*',
          '*thank someone **for** something* — *Thank people **for** their help.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: обери займенник',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'Every day one of us gets coffee. I get ___ on Tuesday.', options:['her','it','them'], answer:1, explain:'coffee → **it**.' },
          { type:'choice', q:'Rene is great. We all like ___.', options:['him','us','he'], answer:0, explain:'Rene → **him**.' },
          { type:'choice', q:'He listens to ___. (нас)', options:['we','us','our'], answer:1, explain:'**us**.' },
          { type:'choice', q:'She\'s friendly and I really like ___.', options:['him','her','she'], answer:1, explain:'**her**.' },
          { type:'choice', q:'She never forgets birthdays and always gets ___ something nice.', options:['it','them','they'], answer:1, explain:'people → **them**.' },
          { type:'choice', q:'Our new teacher is Mr Chung. We like ___.', options:['him','he','his'], answer:0, explain:'**him**.' },
          { type:'choice', q:'Can you help ___? (мені)', options:['I','me','my'], answer:1, explain:'**me**.' }
        ]
      },
      {
        title: 'Граматика: заміни слова займенником',
        intro: 'Впиши займенник замість виділених слів.',
        items: [
          { type:'gap', q:'I call **my mum** every day. → I call ___ every day.', hint:'займенник', answer:['her'], explain:'**her**.' },
          { type:'gap', q:'I don\'t like **coffee**. → I don\'t like ___.', hint:'займенник', answer:['it'], explain:'**it**.' },
          { type:'gap', q:'Please thank **your colleagues**. → Please thank ___.', hint:'займенник', answer:['them'], explain:'**them**.' },
          { type:'gap', q:'He sends **my sister and me** emails. → He sends ___ emails.', hint:'займенник', answer:['us'], explain:'**us**.' },
          { type:'gap', q:'I often help **my brother**. → I often help ___.', hint:'займенник', answer:['him'], explain:'**him**.' }
        ]
      },
      {
        title: 'Хороший колега: доповни',
        intro: 'Слова: says, helps, gets, forget, thanks, sends, listens.',
        items: [
          { type:'gap', q:'A good colleague ___ \'good morning\' with a smile.', hint:'say', answer:['says'], explain:'**says**.' },
          { type:'gap', q:'A good colleague ___ people with their work problems.', hint:'help', answer:['helps'], explain:'**helps**.' },
          { type:'gap', q:'A good colleague ___ to their colleagues.', hint:'listen', answer:['listens'], explain:'**listens to**.' },
          { type:'gap', q:'A good colleague sometimes ___ coffee for people.', hint:'get', answer:['gets'], explain:'**gets**.' },
          { type:'gap', q:'A good colleague doesn\'t ___ important dates.', hint:'forget', answer:['forget'], explain:'Після doesn\'t — без -s: **forget**.' },
          { type:'gap', q:'A good colleague ___ people for their help.', hint:'thank', answer:['thanks'], explain:'**thanks**.' },
          { type:'gap', q:'A good colleague never ___ work emails at the weekend.', hint:'send', answer:['sends'], explain:'**sends**.' }
        ]
      },
      {
        title: 'Прийменники після дієслів',
        intro: 'Обери прийменник.',
        items: [
          { type:'choice', q:'He listens ___ us.', options:['to','for','with'], answer:0, explain:'**listen to**.' },
          { type:'choice', q:'She helps people ___ their problems.', options:['for','with','to'], answer:1, explain:'**help with**.' },
          { type:'choice', q:'I get coffee ___ everyone.', options:['for','to','with'], answer:0, explain:'**get for**.' },
          { type:'choice', q:'Thank them ___ their help.', options:['to','for','with'], answer:1, explain:'**thank for**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Розкажи вголос про хорошого колегу, однокласника або друга. Використовуй me, him, her, us, them.',
      questions: [
        'What does a good colleague do? What doesn\'t he/she do?',
        'Think of a colleague or classmate. What\'s his/her name?',
        'Does he/she help you? How?',
        'Do you like him/her? Why?',
        'What does a good parent / flatmate / manager do?',
        'Think of a good friend. What does he/she do on your birthday?'
      ],
      phrases: [
        'A good colleague helps people with their problems.',
        'He always says \'good morning\' with a smile.',
        'She listens to me.',
        'We all like him very much.',
        'He never sends us emails at the weekend.',
        'On my birthday she always gets me something nice.'
      ]
    }
  },
  {
    level: 'A1',
    lesson: '5B',
    title: 'A1 · 5B Yes, I can!',
    rules: [
      {
        title: 'can — вміти, могти',
        text: '**can / can\'t + дієслово** (без to, без -s). Однаково для всіх осіб.',
        examples: [
          '*I **can** sleep in hotels.* · *She **can** play the guitar.*',
          '*I **can\'t** sleep on buses.*',
          '❌ *She cans swim.* ❌ *I can to swim.*'
        ]
      },
      {
        title: 'Питання і короткі відповіді',
        text: '**Can + підмет + дієслово?**',
        examples: [
          '***Can** you dance salsa?* — *Yes, I **can**. / No, I **can\'t**.*',
          '***Can** he read a map?* — *No, he can\'t.*',
          '*Yes, I can, but not very well.*'
        ]
      },
      {
        title: 'Вимова',
        text: 'У ствердженні та питанні **can** — слабке /kən/. У короткій відповіді — сильне /kæn/. **can\'t** — /kɑːnt/, завжди чітко.',
        examples: [
          '*I /kən/ swim.* · *Yes, I /kæn/.* · *I /kɑːnt/ swim.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: обери правильно',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'She ___ play the piano.', options:['can','cans','can to'], answer:0, explain:'**can play** — без -s і без to.' },
          { type:'choice', q:'___ you read a map?', options:['Do','Can','Are'], answer:1, explain:'**Can you…?**' },
          { type:'choice', q:'Can you dance salsa? — No, I ___.', options:['can\'t','don\'t','not'], answer:0, explain:'**No, I can\'t.**' },
          { type:'choice', q:'Can he swim? — Yes, he ___.', options:['can','cans','swims'], answer:0, explain:'**Yes, he can.**' },
          { type:'choice', q:'I can ___ people\'s names.', options:['remember','to remember','remembers'], answer:0, explain:'**can remember**.' },
          { type:'choice', q:'Sybil ___ read a map, but I can.', options:['can\'t','doesn\'t can','not can'], answer:0, explain:'**can\'t**.' }
        ]
      },
      {
        title: 'Склади речення',
        intro: 'Напиши речення з цих слів.',
        items: [
          { type:'gap', q:'can / I / the guitar / play', hint:'речення', answer:['I can play the guitar'], explain:'**I can play the guitar.**' },
          { type:'gap', q:'sleep / can\'t / on buses / I', hint:'речення', answer:['I can\'t sleep on buses'], explain:'**I can\'t sleep on buses.**' },
          { type:'gap', q:'you / can / swim', hint:'питання ?', answer:['Can you swim'], explain:'**Can you swim?**' },
          { type:'gap', q:'can / dance / she / salsa', hint:'питання ?', answer:['Can she dance salsa'], explain:'**Can she dance salsa?**' },
          { type:'gap', q:'Japanese / can / he / read', hint:'речення', answer:['He can read Japanese'], explain:'**He can read Japanese.**' }
        ]
      },
      {
        title: 'Лексика: яке дієслово?',
        intro: 'Обери дієслово.',
        items: [
          { type:'choice', q:'___ the piano', options:['play','dance','read'], answer:0, explain:'**play the piano**.' },
          { type:'choice', q:'___ the tango', options:['play','dance','use'], answer:1, explain:'**dance the tango**.' },
          { type:'choice', q:'___ a map', options:['read','sleep','dance'], answer:0, explain:'**read a map**.' },
          { type:'choice', q:'___ people\'s names', options:['remember','play','sleep'], answer:0, explain:'**remember names**.' },
          { type:'choice', q:'___ a new app', options:['dance','use','swim'], answer:1, explain:'**use an app**.' },
          { type:'choice', q:'___ a person (with a pencil)', options:['draw','drive','sing'], answer:0, explain:'**draw**.' },
          { type:'choice', q:'___ five kilometres', options:['run','read','type'], answer:0, explain:'**run 5 km**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Пройди квіз уголос: відповідай Yes, I can / Yes, I can, but not very well / No, I can\'t і додавай деталі.',
      questions: [
        'Can you say \'thank you\' in five different languages?',
        'Can you swim 1,000 metres? Can you run five kilometres?',
        'Can you remember people\'s birthdays?',
        'Can you draw a person? Can you sing a song in English?',
        'Can you type with your eyes closed?',
        'What other things can you do? What can\'t you do?'
      ],
      phrases: [
        'Yes, I can. / No, I can\'t.',
        'Yes, I can, but not very well.',
        'I can say \'thank you\' in seven languages!',
        'I can play the piano. — Can you? That\'s interesting.',
        'My friend can … , but I can\'t.',
        'I can\'t … , but I can … .'
      ]
    }
  },
  {
    level: 'A1',
    lesson: '5C',
    title: 'A1 · 5C Can you help me?',
    rules: [
      {
        title: 'Прохання',
        text: 'Просимо когось щось зробити: **Can you…? / Could you…?** (could — ввічливіше). Просимо дозволу: **Can I…?**',
        examples: [
          '***Can you** get three big steaks?*',
          '***Could you** get some eggs, please?*',
          '***Can I** use your computer?*',
          'Відповіді: *Of course. / Sure. / OK. / All right. / No problem.*'
        ]
      },
      {
        title: 'Пропозиції',
        text: 'Пропонуємо допомогу: **Can I + дієслово + you…?**',
        examples: [
          '***Can I get you** a cup of tea?*',
          '***Can I make you** a sandwich?*',
          'Відповіді: *Yes, please. / Thank you so much.* — *No thanks, I\'m fine. / I\'m OK, thanks.*'
        ]
      },
      {
        title: 'Прикметники-протилежності',
        text: 'Вчи парами.',
        examples: [
          '*expensive ↔ cheap*',
          '*right ↔ wrong*',
          '*open ↔ closed*',
          '*early ↔ late*'
        ]
      }
    ],
    sections: [
      {
        title: 'Лексика: протилежність',
        intro: 'Напиши протилежне слово.',
        items: [
          { type:'gap', q:'expensive ↔ ___', hint:'дешевий', answer:['cheap'], explain:'**cheap**.' },
          { type:'gap', q:'right ↔ ___', hint:'неправильний', answer:['wrong'], explain:'**wrong**.' },
          { type:'gap', q:'open ↔ ___', hint:'зачинений', answer:['closed'], explain:'**closed**.' },
          { type:'gap', q:'early ↔ ___', hint:'пізно', answer:['late'], explain:'**late**.' }
        ]
      },
      {
        title: 'Лексика: обери прикметник',
        intro: 'Обери слово, яке підходить.',
        items: [
          { type:'choice', q:'It\'s thirty euros for two steaks. It\'s ___!', options:['cheap','expensive','early'], answer:1, explain:'**expensive**.' },
          { type:'choice', q:'Oh no, the café is ___. We can\'t get a coffee!', options:['open','closed','right'], answer:1, explain:'**closed**.' },
          { type:'choice', q:'I\'m sorry I\'m ___. Dinner is cold now.', options:['late','early','wrong'], answer:0, explain:'**late**.' },
          { type:'choice', q:'The capital of China isn\'t Shanghai. That\'s the ___ answer.', options:['right','wrong','cheap'], answer:1, explain:'**wrong**.' },
          { type:'choice', q:'It\'s quarter to nine and the lesson starts at half past nine. I\'m ___.', options:['early','late','closed'], answer:0, explain:'**early**.' }
        ]
      },
      {
        title: 'Прохання чи пропозиція: доповни',
        intro: 'Впиши одне слово.',
        items: [
          { type:'gap', q:'___ you get some eggs? (ввічливо)', hint:'ввічливе прохання', answer:['Could'], explain:'**Could you…?**' },
          { type:'gap', q:'Can you get three big steaks? — All ___.', hint:'гаразд', answer:['right'], explain:'**All right.**' },
          { type:'gap', q:'Susie, could you do it for ___? (мене)', hint:'займенник', answer:['me'], explain:'**for me**.' },
          { type:'gap', q:'Yes, no ___. Give me two minutes.', hint:'проблема', answer:['problem'], explain:'**No problem.**' },
          { type:'gap', q:'Thank you so ___.', hint:'дуже', answer:['much'], explain:'**Thank you so much.**' },
          { type:'gap', q:'Can I ask another question? — Of ___.', hint:'звичайно', answer:['course'], explain:'**Of course.**' },
          { type:'gap', q:'Can I make you a coffee? — No thanks, I\'m ___.', hint:'нормально', answer:['fine','OK','ok'], explain:'**No thanks, I\'m fine.**' }
        ]
      },
      {
        title: 'Склади питання',
        intro: 'Напиши питання з цих слів.',
        items: [
          { type:'gap', q:'I / can / use / your / computer', hint:'питання ?', answer:['Can I use your computer'], explain:'**Can I use your computer?**' },
          { type:'gap', q:'help / could / me / you', hint:'питання ?', answer:['Could you help me'], explain:'**Could you help me?**' },
          { type:'gap', q:'get / can / you / I / a cup of tea', hint:'пропозиція ?', answer:['Can I get you a cup of tea'], explain:'**Can I get you a cup of tea?**' }
        ]
      }
    ],
    speaking: {
      intro: 'Розіграй уголос ситуації: попроси про щось і запропонуй допомогу. Відповідай ввічливо.',
      questions: [
        'You\'re at work. Ask a colleague to help you with a report.',
        'Ask to use your friend\'s phone.',
        'Offer your friend a cup of tea.',
        'You\'re on a plane. Ask the flight attendant for some water.',
        'Your friend offers you a sandwich, but you aren\'t hungry. Answer.',
        'Is food in your town cheap or expensive? Are shops open on Sunday?'
      ],
      phrases: [
        'Could you help me, please?',
        'Can I use your … ?',
        'Can I get you a … ?',
        'Of course. / Sure. / No problem.',
        'Yes, please. Thank you so much.',
        'No thanks, I\'m fine.'
      ]
    }
  },
  {
    level: 'A1',
    lesson: '5D',
    title: 'A1 · 5D Birthday!',
    rules: [
      {
        title: 'Порядкові числа',
        text: 'Зазвичай додаємо **-th**. Винятки треба запам\'ятати.',
        examples: [
          '*1st **first**, 2nd **second**, 3rd **third***',
          '*4th fourth, 6th sixth, 10th tenth*',
          'Особливе написання: *5th **fifth**, 8th **eighth**, 9th **ninth**, 12th **twelfth**, 20th **twentieth***',
          '*21st twenty-**first**, 22nd twenty-**second**, 23rd twenty-**third***'
        ]
      },
      {
        title: 'Дати',
        text: 'Кажемо **the + порядкове + of + місяць**. Прийменник: **on** + дата, **in** + місяць.',
        examples: [
          '*My birthday is **on the fifteenth of September**.*',
          '*Пишемо: 15th September — кажемо: the fifteenth of September*',
          '*My birthday is **in** June.* · *… **on** the ninth of June.*',
          'Місяці завжди з **великої** літери.'
        ]
      }
    ],
    sections: [
      {
        title: 'Порядкові числа: напиши',
        intro: 'Напиши словами.',
        items: [
          { type:'gap', q:'1st', hint:'словами', answer:['first'], explain:'**first**.' },
          { type:'gap', q:'2nd', hint:'словами', answer:['second'], explain:'**second**.' },
          { type:'gap', q:'3rd', hint:'словами', answer:['third'], explain:'**third**.' },
          { type:'gap', q:'5th', hint:'словами', answer:['fifth'], explain:'**fifth** — не fiveth.' },
          { type:'gap', q:'8th', hint:'словами', answer:['eighth'], explain:'**eighth** — одна t.' },
          { type:'gap', q:'9th', hint:'словами', answer:['ninth'], explain:'**ninth** — без e.' },
          { type:'gap', q:'12th', hint:'словами', answer:['twelfth'], explain:'**twelfth**.' },
          { type:'gap', q:'21st', hint:'словами', answer:['twenty-first','twenty first'], explain:'**twenty-first**.' }
        ]
      },
      {
        title: 'Дати: обери',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'My birthday is ___ June.', options:['in','on','at'], answer:0, explain:'Місяць → **in**.' },
          { type:'choice', q:'My birthday is ___ the ninth of June.', options:['in','on','at'], answer:1, explain:'Дата → **on**.' },
          { type:'choice', q:'15/09 — My birthday is the ___ of September.', options:['fifteen','fifteenth','fifteeth'], answer:1, explain:'**fifteenth**.' },
          { type:'choice', q:'Місяць після березня:', options:['April','August','May'], answer:0, explain:'March → **April**.' },
          { type:'choice', q:'Місяць перед грудням:', options:['October','November','September'], answer:1, explain:'**November** → December.' },
          { type:'choice', q:'Перший місяць року:', options:['June','January','July'], answer:1, explain:'**January**.' },
          { type:'choice', q:'Восьмий місяць року:', options:['August','April','October'], answer:0, explain:'**August**.' }
        ]
      },
      {
        title: 'День народження: доповни',
        intro: 'Слова: give, party, meal, special, cake.',
        items: [
          { type:'gap', q:'My friends ___ me presents.', hint:'дарувати', answer:['give'], explain:'**give me presents**.' },
          { type:'gap', q:'I sometimes have a ___ at my apartment.', hint:'вечірка', answer:['party'], explain:'**a party**.' },
          { type:'gap', q:'I always go out for a ___ with my family.', hint:'їжа в ресторані', answer:['meal'], explain:'**go out for a meal**.' },
          { type:'gap', q:'I don\'t do anything ___. It\'s a normal day.', hint:'особливий', answer:['special'], explain:'**anything special**.' },
          { type:'gap', q:'I usually have a big ___ with my friends and family.', hint:'торт', answer:['cake'], explain:'**a big cake**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Розкажи вголос про свій день народження.',
      questions: [
        'When\'s your birthday? (Скажи повну дату.)',
        'When are the birthdays of your family members?',
        'What do you usually do on your birthday?',
        'Who do you spend your birthday with?',
        'Do people give you presents? What?',
        'What\'s the date today?'
      ],
      phrases: [
        'My birthday is on the … of … .',
        'I usually have a big cake with my friends and family.',
        'My friends give me presents.',
        'I often go out for a meal with friends.',
        'I sometimes have a party at my apartment.',
        'I don\'t do anything special. It\'s a normal day.'
      ]
    }
  },
  {
    level: 'A1',
    lesson: '6A',
    title: 'A1 · 6A Lost',
    rules: [
      {
        title: 'Прийменники місця',
        text: 'Кажуть, **де** річ.',
        examples: [
          '***in*** — всередині: *in the box, in the bathroom*',
          '***on*** — на поверхні: *on the shelf, on the floor*',
          '***under*** — під: *under the sofa*',
          '***behind*** — позаду: *behind the door*',
          '***between*** — між двома: *between the cushions*',
          '***next to*** — поруч: *next to the plant*',
          '***in front of*** — перед: *in front of you*',
          '***near*** — недалеко: *near your desk*'
        ]
      },
      {
        title: 'Де мій…?',
        text: 'Однина: **Where\'s my…? — It\'s…** Множина: **Where are my…? — They\'re…**',
        examples: [
          '*Where\'s my phone?* — *It\'s under the sofa.*',
          '*Where are my keys?* — *They\'re on the shelf.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: обери прийменник',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'We often lose small things ___ big things, like a sofa.', options:['under','on','between'], answer:0, explain:'**under**.' },
          { type:'choice', q:'Look ___ the cushions on the sofa.', options:['between','next','in front'], answer:0, explain:'**between** — між.' },
          { type:'choice', q:'Look ___ the shelf.', options:['on','under','between'], answer:0, explain:'**on** the shelf.' },
          { type:'choice', q:'Look ___ furniture. Lost things are often in small places.', options:['behind','on','to'], answer:0, explain:'**behind** — позаду.' },
          { type:'choice', q:'Look ___ plants.', options:['next to','next','near of'], answer:0, explain:'**next to**.' },
          { type:'choice', q:'Sometimes the thing is ___ you and you don\'t see it.', options:['in front of','in front','front of'], answer:0, explain:'**in front of**.' },
          { type:'choice', q:'The keys are ___ my bag.', options:['in','on','between'], answer:0, explain:'Всередині — **in**.' }
        ]
      },
      {
        title: 'Де це? Доповни',
        intro: 'Впиши одне слово.',
        items: [
          { type:'gap', q:'___ my phone? — It\'s under the sofa.', hint:'де (однина)', answer:['Where\'s','Where is'], explain:'**Where\'s my phone?**' },
          { type:'gap', q:'Where are my glasses? — ___ on the table.', hint:'вони є', answer:['They\'re','They are'], explain:'**They\'re on the table.**' },
          { type:'gap', q:'The cat is ___ the bed. I can\'t see it.', hint:'під', answer:['under'], explain:'**under**.' },
          { type:'gap', q:'The lamp is next ___ the bed.', hint:'прийменник', answer:['to'], explain:'**next to**.' },
          { type:'gap', q:'The desk is in front ___ the window.', hint:'прийменник', answer:['of'], explain:'**in front of**.' }
        ]
      },
      {
        title: 'Лексика: кімнати і меблі',
        intro: 'Обери слово.',
        items: [
          { type:'choice', q:'You cook here.', options:['the kitchen','the bedroom','the bathroom'], answer:0, explain:'**the kitchen**.' },
          { type:'choice', q:'You sleep here.', options:['the living room','the bedroom','the kitchen'], answer:1, explain:'**the bedroom**.' },
          { type:'choice', q:'You have a shower here.', options:['the bathroom','the hall','the kitchen'], answer:0, explain:'**the bathroom**.' },
          { type:'choice', q:'A big soft seat for two or three people.', options:['a chair','a sofa','a shelf'], answer:1, explain:'**a sofa**.' },
          { type:'choice', q:'A soft seat for one person.', options:['an armchair','a bed','a desk'], answer:0, explain:'**an armchair**.' },
          { type:'choice', q:'You put books on it.', options:['a shelf','a cushion','a floor'], answer:0, explain:'**a shelf**.' },
          { type:'choice', q:'Множина від shelf:', options:['shelfs','shelves','shelfes'], answer:1, explain:'**shelves**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Опиши вголос свою улюблену кімнату вдома. Використовуй прийменники місця.',
      questions: [
        'What\'s your favourite room at home? Why?',
        'What furniture is in your bedroom / living room?',
        'Where\'s your bed? Where\'s your desk?',
        'What things do you often lose?',
        'Where do you usually find them?',
        'Where are your keys / phone now?'
      ],
      phrases: [
        'My favourite room is … .',
        'There\'s a sofa / a desk / a big bed.',
        'The desk is in front of the window.',
        'The lamp is next to the bed.',
        'I often lose my keys. They\'re usually in my bag / under the sofa.',
        'My phone is on the table.'
      ]
    }
  },
  {
    level: 'A1',
    lesson: '6B',
    title: 'A1 · 6B A great place to live',
    rules: [
      {
        title: 'there is / there are',
        text: 'Кажемо, що **щось є** в якомусь місці. Однина → **There\'s (there is)**, множина → **There are**.',
        examples: [
          '***There\'s** a very good school.*',
          '***There are** two cafés.*',
          '❌ *It has a park in my town.* → ✅ ***There\'s** a park in my town.*'
        ]
      },
      {
        title: 'Заперечення і питання',
        text: 'У запереченнях і питаннях з множиною — **any**.',
        examples: [
          '*There **isn\'t** a swimming pool in the area.*',
          '*There **aren\'t any** cinemas.*',
          '***Is there** a park?* — *Yes, there **is**. / No, there **isn\'t**.*',
          '***Are there any** shops near here?* — *Yes, there **are**. / No, there **aren\'t**.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: is чи are?',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'There ___ two cafés.', options:['is','are'], answer:1, explain:'Множина → **are**.' },
          { type:'choice', q:'There ___ a very good school.', options:['is','are'], answer:0, explain:'Однина → **is**.' },
          { type:'choice', q:'___ there any shops near here?', options:['Is','Are'], answer:1, explain:'**Are there any…?**' },
          { type:'choice', q:'___ there a park?', options:['Is','Are'], answer:0, explain:'**Is there a…?**' },
          { type:'choice', q:'Is there a park? — Yes, there ___.', options:['is','\'s','are'], answer:0, explain:'Без скорочення: **Yes, there is.**' },
          { type:'choice', q:'No, there ___ a swimming pool in the area.', options:['isn\'t','aren\'t','not'], answer:0, explain:'**isn\'t**.' },
          { type:'choice', q:'There aren\'t ___ cinemas in my town.', options:['some','any','a'], answer:1, explain:'Заперечення → **any**.' }
        ]
      },
      {
        title: 'Склади речення',
        intro: 'Напиши речення з цих слів.',
        items: [
          { type:'gap', q:'any / are / there / shops / near here', hint:'питання ?', answer:['Are there any shops near here'], explain:'**Are there any shops near here?**' },
          { type:'gap', q:'a / there\'s / post office / near me', hint:'речення', answer:['There\'s a post office near me'], explain:'**There\'s a post office near me.**' },
          { type:'gap', q:'there / a / is / cinema', hint:'питання ?', answer:['Is there a cinema'], explain:'**Is there a cinema?**' },
          { type:'gap', q:'any / aren\'t / there / restaurants', hint:'речення', answer:['There aren\'t any restaurants'], explain:'**There aren\'t any restaurants.**' }
        ]
      },
      {
        title: 'Лексика: куди піти?',
        intro: 'Обери місце.',
        items: [
          { type:'choice', q:'You want to swim.', options:['a swimming pool','a library','a bank'], answer:0, explain:'**a swimming pool**.' },
          { type:'choice', q:'You want to watch a film.', options:['a cinema','a post office','a school'], answer:0, explain:'**a cinema**.' },
          { type:'choice', q:'You want to send a letter.', options:['a post office','a sports centre','a park'], answer:0, explain:'**a post office**.' },
          { type:'choice', q:'You want to read books for free.', options:['a library','a supermarket','a bank'], answer:0, explain:'**a library**.' },
          { type:'choice', q:'You want to buy food.', options:['a supermarket','a museum','a hospital'], answer:0, explain:'**a supermarket**.' },
          { type:'choice', q:'People who live next to you are your ___.', options:['neighbours','colleagues','classmates'], answer:0, explain:'**neighbours**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Розкажи вголос про свій район. Використовуй There\'s / There are / Is there…?',
      questions: [
        'Where do you live? Is it a nice area?',
        'Is there a supermarket near your home?',
        'Are there any parks or cafés near you?',
        'Is there a cinema or a sports centre in your area?',
        'What isn\'t there in your area?',
        'What is important to you in the place where you live? Why?'
      ],
      phrases: [
        'I live in … . It\'s a great place to live.',
        'There\'s a good supermarket ten minutes from me.',
        'There are two parks and a lot of cafés.',
        'There isn\'t a cinema, but there\'s a sports centre.',
        'There aren\'t any … .',
        'A school is important for our children.'
      ]
    }
  },
  {
    level: 'A1',
    lesson: '6C',
    title: 'A1 · 6C Where are you?',
    rules: [
      {
        title: 'Як пояснити, де місце',
        text: 'Фрази з прийменниками. Зверни увагу на **of** і **to**.',
        examples: [
          '*It\'s **opposite** the sports centre.* (без of!)',
          '*It\'s **next to** the cinema.*',
          '*It\'s **to the left of / to the right of** the supermarket.*',
          '*It\'s **in front of** the bookshop.*',
          '*The bookshop is **on the right / on the left**.*',
          '*I\'m **on the first floor**.*'
        ]
      },
      {
        title: 'Як спитати дорогу',
        text: 'Ввічливо починаємо з **Excuse me**.',
        examples: [
          '*Excuse me, **is there** a good café **near here**?*',
          '***Where\'s** the sports centre?*',
          '***How far** is it?* — *About ten minutes.*',
          '***How do I get** there?*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: обери прийменник',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'The bookshop is ___ the sports centre.', options:['opposite','opposite of','opposite to'], answer:0, explain:'**opposite** — без of/to.' },
          { type:'choice', q:'It\'s next ___ the cinema.', options:['to','of','from'], answer:0, explain:'**next to**.' },
          { type:'choice', q:'It\'s to the left ___ the supermarket.', options:['of','to','from'], answer:0, explain:'**to the left of**.' },
          { type:'choice', q:'Go in the main entrance, and the bookshop is ___ the right.', options:['on','in','at'], answer:0, explain:'**on the right**.' },
          { type:'choice', q:'I\'m ___ the first floor.', options:['in','on','at'], answer:1, explain:'**on the first floor**.' },
          { type:'choice', q:'I\'m in front ___ the bookshop.', options:['to','of','from'], answer:1, explain:'**in front of**.' }
        ]
      },
      {
        title: 'Розмова: доповни',
        intro: 'Впиши одне слово.',
        items: [
          { type:'gap', q:'___ me? Is there a good café near here?', hint:'перепрошую', answer:['Excuse'], explain:'**Excuse me?**' },
          { type:'gap', q:'Is ___ a sports centre near here?', hint:'there', answer:['there'], explain:'**Is there…?**' },
          { type:'gap', q:'___ \'s the shopping centre?', hint:'де', answer:['Where'], explain:'**Where\'s…?**' },
          { type:'gap', q:'How ___ is it? — About ten minutes.', hint:'далеко', answer:['far'], explain:'**How far…?**' },
          { type:'gap', q:'How do I ___ there?', hint:'дістатися', answer:['get'], explain:'**How do I get there?**' },
          { type:'gap', q:'You can take the ___ or there are some stairs.', hint:'ліфт', answer:['lift'], explain:'**lift**.' }
        ]
      },
      {
        title: 'Лексика: що це?',
        intro: 'Обери слово.',
        items: [
          { type:'choice', q:'You get money from it.', options:['a cash machine','a clock','a seat'], answer:0, explain:'**a cash machine**.' },
          { type:'choice', q:'You go out of a building through it.', options:['the entrance','the exit','the lift'], answer:1, explain:'**the exit**.' },
          { type:'choice', q:'You go into a building through it.', options:['the entrance','the exit','the car park'], answer:0, explain:'**the entrance**.' },
          { type:'choice', q:'You wait for a bus here.', options:['a bus stop','a car park','a sign'], answer:0, explain:'**a bus stop**.' },
          { type:'choice', q:'You leave your car here.', options:['a car park','a bus stop','a seat'], answer:0, explain:'**a car park**.' },
          { type:'choice', q:'It tells you the time on the wall of a station.', options:['a clock','a sign','an exit'], answer:0, explain:'**a clock**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Розіграй уголос розмову: спитай, де місце, і поясни дорогу до реального місця у твоєму місті.',
      questions: [
        'Is there a nice park near your home? Where is it?',
        'Where\'s the nearest bank or cash machine?',
        'Is there a good café near here? How far is it?',
        'Where\'s the post office in your town?',
        'Describe the building where you work or study. Is there a lift?'
      ],
      phrases: [
        'Excuse me? Is there a … near here?',
        'Yes, there is. There\'s a good … .',
        'It\'s opposite / next to / in front of the … .',
        'It\'s to the left / right of the … .',
        'How far is it? — About ten minutes.',
        'How do I get there?'
      ]
    }
  },
  {
    level: 'A1',
    lesson: '6D',
    title: 'A1 · 6D The Travel Show',
    rules: [
      {
        title: 'a чи the',
        text: '**a/an** — щось одне з багатьох, вперше згадуємо. **the** — конкретне, єдине або вже відоме.',
        examples: [
          '*Ade gets the help of **a** local tour guide.* (якийсь гід)',
          '*It\'s now **a** park.*',
          '*Then it\'s back to **the** airport.* (той самий аеропорт)',
          '*There\'s just time for **a** photo.*'
        ]
      },
      {
        title: 'the з назвами',
        text: '**the** ставимо перед назвами деяких пам\'яток, річок, морів. **Без the** — міста, країни, більшість вулиць.',
        examples: [
          '***the** Colosseum, **the** Trevi Fountain, **the** Eiffel Tower, **the** River Seine*',
          '*Rome, Paris, Italy, Oxford Street* — без the',
          'Винятки: ***the** UK, **the** USA*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: a чи the?',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'Ade gets the help of ___ local tour guide, Esther.', options:['a','the'], answer:0, explain:'Вперше згадуємо → **a**.' },
          { type:'choice', q:'His first stop is ___ Circus Maximus.', options:['a','the'], answer:1, explain:'Назва пам\'ятки → **the**.' },
          { type:'choice', q:'It\'s now ___ park.', options:['a','the'], answer:0, explain:'Один з багатьох парків → **a**.' },
          { type:'choice', q:'___ Trevi Fountain is many tourists\' favourite place.', options:['A','The'], answer:1, explain:'**The** Trevi Fountain.' },
          { type:'choice', q:'There\'s just time for ___ photo.', options:['a','the'], answer:0, explain:'**a** photo.' },
          { type:'choice', q:'Then it\'s back to ___ airport.', options:['a','the'], answer:1, explain:'Той самий аеропорт → **the**.' },
          { type:'choice', q:'I live in ___ Rome.', options:['the','—'], answer:1, explain:'Міста — без артикля.' },
          { type:'choice', q:'We start at the Pont Neuf on ___ River Seine.', options:['a','the'], answer:1, explain:'Річки — з **the**.' }
        ]
      },
      {
        title: 'Тур Парижем: доповни',
        intro: 'Слова: First, stop, time, Next, Finally, famous.',
        items: [
          { type:'gap', q:'___, I think it\'s a good idea to buy a bus ticket.', hint:'спочатку', answer:['First'], explain:'**First**.' },
          { type:'gap', q:'Your first ___ is the Eiffel Tower.', hint:'зупинка', answer:['stop'], explain:'**first stop**.' },
          { type:'gap', q:'You don\'t have ___ to climb it.', hint:'час', answer:['time'], explain:'**have time to…**' },
          { type:'gap', q:'___ the bus goes to the Arc de Triomphe.', hint:'далі', answer:['Next','Then'], explain:'**Next**.' },
          { type:'gap', q:'The Musée d\'Orsay is a very ___ museum.', hint:'відомий', answer:['famous'], explain:'**famous**.' },
          { type:'gap', q:'___, we come back to our starting point.', hint:'наостанок', answer:['Finally'], explain:'**Finally**.' }
        ]
      },
      {
        title: 'Лексика: туризм',
        intro: 'Обери слово.',
        items: [
          { type:'choice', q:'A person who shows tourists a city.', options:['a tour guide','a presenter','a passenger'], answer:0, explain:'**a tour guide**.' },
          { type:'choice', q:'Very, very old (2000 years).', options:['ancient','famous','local'], answer:0, explain:'**ancient**.' },
          { type:'choice', q:'Everybody knows it.', options:['famous','local','late'], answer:0, explain:'**famous**.' },
          { type:'choice', q:'People throw money in it.', options:['a fountain','a palace','a stadium'], answer:0, explain:'**a fountain**.' },
          { type:'choice', q:'Planes arrive here.', options:['an airport','a train station','a bus stop'], answer:0, explain:'**an airport**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Підготуй і розкажи вголос екскурсію на 6 годин містом, яке ти знаєш. Використовуй First, Next, Then, Finally.',
      questions: [
        'What city do you know well?',
        'What are the tourist attractions there?',
        'What\'s your first stop? Why?',
        'Where can tourists have lunch?',
        'What can they see in the afternoon?',
        'What\'s your favourite place in the city?'
      ],
      phrases: [
        'First, I think it\'s a good idea to buy a bus / metro ticket.',
        'Your first stop is … .',
        'You don\'t have time to go in, but you can take some great photos.',
        'Next, … . Then, … .',
        'Here you can see … .',
        'Finally, … .'
      ]
    }
  },
  {
    level: 'A1',
    lesson: '7A',
    title: 'A1 · 7A The little things',
    rules: [
      {
        title: 'Питання з питальним словом',
        text: 'Схема: **питальне слово + do/does + підмет + дієслово?**',
        examples: [
          '***Where does** she **live**?* — *She lives very near me.*',
          '***What do** you **talk** about?* — *About the family, life, everything.*',
          '***When do** you **get** home?* — *At seven or eight.*',
          '***Who do** you **call**?* — *My sister or a friend.*',
          '***Why do** you **drink** hot water with lemon?* — ***Because** it\'s good for you.*',
          '***How do** you **feel** after that?* — *Really relaxed.*'
        ]
      },
      {
        title: 'do чи does?',
        text: '**does** — з he, she, it. Після does дієслово **без -s**.',
        examples: [
          '*Where **does** she **live**?* ❌ *Where does she lives?* ❌ *Where she lives?*',
          '*What time **do** you go to bed?*'
        ]
      },
      {
        title: 'Сталі вирази з do, have, feed',
        text: 'Вчи цілими фразами.',
        examples: [
          '***do*** *the shopping, my homework, nothing*',
          '***have*** *a bath, a hot drink, a meal*',
          '***feed*** *the cat, the birds, the baby*',
          '***spend*** *an hour, five minutes alone*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: питальне слово',
        intro: 'Обери питальне слово до відповіді.',
        items: [
          { type:'choice', q:'___ does she live? — She lives very near me.', options:['Where','When','Who'], answer:0, explain:'Місце → **Where**.' },
          { type:'choice', q:'___ do you talk about? — About the family, life.', options:['Who','What','How'], answer:1, explain:'**What**.' },
          { type:'choice', q:'___ do you get home? — At seven or eight.', options:['When','Where','Why'], answer:0, explain:'Час → **When**.' },
          { type:'choice', q:'___ do you call? — My sister or a friend.', options:['What','Who','How'], answer:1, explain:'Людина → **Who**.' },
          { type:'choice', q:'___ do you drink hot water with lemon? — Because it\'s healthy.', options:['Why','How','What'], answer:0, explain:'Причина → **Why**.' },
          { type:'choice', q:'___ do you feel after that? — Really good.', options:['What','How','Why'], answer:1, explain:'**How do you feel?**' },
          { type:'choice', q:'___ hours do you sleep? — Seven or eight.', options:['How many','How much','What time'], answer:0, explain:'**How many hours**.' }
        ]
      },
      {
        title: 'Граматика: порядок слів у питанні',
        intro: 'Склади питання.',
        items: [
          { type:'gap', q:'does / where / live / she', hint:'питання ?', answer:['Where does she live'], explain:'**Where does she live?**' },
          { type:'gap', q:'you / who / call / do', hint:'питання ?', answer:['Who do you call'], explain:'**Who do you call?**' },
          { type:'gap', q:'time / you / what / go to bed / do', hint:'питання ?', answer:['What time do you go to bed'], explain:'**What time do you go to bed?**' },
          { type:'gap', q:'music / do / what / listen to / you', hint:'питання ?', answer:['What music do you listen to'], explain:'**What music do you listen to?**' },
          { type:'gap', q:'he / does / why / walk to work', hint:'питання ?', answer:['Why does he walk to work'], explain:'**Why does he walk to work?**' }
        ]
      },
      {
        title: 'Лексика: яке дієслово?',
        intro: 'do, have, feed чи clean?',
        items: [
          { type:'choice', q:'___ the cat', options:['feed','do','have'], answer:0, explain:'**feed the cat**.' },
          { type:'choice', q:'___ the shopping', options:['have','do','feed'], answer:1, explain:'**do the shopping**.' },
          { type:'choice', q:'___ a bath', options:['do','have','clean'], answer:1, explain:'**have a bath**.' },
          { type:'choice', q:'___ my homework', options:['do','make','have'], answer:0, explain:'**do my homework**.' },
          { type:'choice', q:'___ my apartment', options:['clean','feed','have'], answer:0, explain:'**clean my apartment**.' },
          { type:'choice', q:'___ a hot drink', options:['do','have','feed'], answer:1, explain:'**have a hot drink**.' },
          { type:'choice', q:'___ an hour together', options:['spend','do','feed'], answer:0, explain:'**spend an hour**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Відповідай уголос на питання подкасту про здорове і щасливе життя.',
      questions: [
        'What little things do you do every day to be healthy and happy?',
        'What time do you go to bed? How many hours do you sleep?',
        'What music do you listen to?',
        'Who do you call in the evening? What do you talk about?',
        'Where do you read? What do you read?',
        'How do you feel at the end of the day? Why?'
      ],
      phrases: [
        'Every day I … . It\'s good for me.',
        'I go to bed at … . I sleep seven or eight hours.',
        'I usually call my … . We talk about … .',
        'I feel tired but happy.',
        'Because it\'s healthy / relaxing.',
        'I spend an hour with my family / five minutes alone.'
      ]
    }
  },
  {
    level: 'A1',
    lesson: '7B',
    title: 'A1 · 7B Heroes',
    rules: [
      {
        title: 'was / were — минулий час від be',
        text: '**I, he, she, it → was**; **you, we, they → were**.',
        examples: [
          '*She **was** fast and strong.*',
          '*We **weren\'t** rich, but we **were** happy.*',
          '*I **wasn\'t** a very good player.*',
          '*I **was born** in 1990.* — народитися завжди з was/were!'
        ]
      },
      {
        title: 'Питання і короткі відповіді',
        text: '**Was/Were** ставимо на початок.',
        examples: [
          '***Were** you a happy child?* — *Yes, I **was**.*',
          '***Were** your teachers good?* — *Yes, they **were**.*',
          '*Where **were** you born?* — *I was born in Lviv.*',
          '*Who **was** your childhood hero?*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: was чи were?',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'She ___ fast and strong.', options:['was','were'], answer:0, explain:'She → **was**.' },
          { type:'choice', q:'We ___ rich, but we were happy.', options:['wasn\'t','weren\'t'], answer:1, explain:'We → **weren\'t**.' },
          { type:'choice', q:'I ___ a very good player.', options:['wasn\'t','weren\'t'], answer:0, explain:'I → **wasn\'t**.' },
          { type:'choice', q:'Where ___ you born?', options:['was','were'], answer:1, explain:'you → **were**.' },
          { type:'choice', q:'I ___ born in 1990.', options:['am','was','were'], answer:1, explain:'**I was born**.' },
          { type:'choice', q:'___ your teachers good? — Yes, they were.', options:['Was','Were'], answer:1, explain:'teachers → **Were**.' },
          { type:'choice', q:'Were you a happy child? — Yes, I ___.', options:['was','were','did'], answer:0, explain:'**Yes, I was.**' },
          { type:'choice', q:'Carlos ___ the eleventh of eleven children.', options:['was','were'], answer:0, explain:'**was**.' }
        ]
      },
      {
        title: 'Склади речення або питання',
        intro: 'Напиши з цих слів.',
        items: [
          { type:'gap', q:'were / you / where / born', hint:'питання ?', answer:['Where were you born'], explain:'**Where were you born?**' },
          { type:'gap', q:'was / born / I / in Kyiv', hint:'речення', answer:['I was born in Kyiv'], explain:'**I was born in Kyiv.**' },
          { type:'gap', q:'hero / who / your / was / childhood', hint:'питання ?', answer:['Who was your childhood hero'], explain:'**Who was your childhood hero?**' },
          { type:'gap', q:'at home / you / were / yesterday', hint:'питання ?', answer:['Were you at home yesterday'], explain:'**Were you at home yesterday?**' },
          { type:'gap', q:'good at / she / sports / was', hint:'речення', answer:['She was good at sports'], explain:'**She was good at sports.**' }
        ]
      },
      {
        title: 'Лексика: прикметники',
        intro: 'Обери прикметник.',
        items: [
          { type:'choice', q:'Everyone knows her. She\'s ___.', options:['famous','rich','fast'], answer:0, explain:'**famous**.' },
          { type:'choice', q:'He has a lot of money. He\'s ___.', options:['positive','rich','strong'], answer:1, explain:'**rich**.' },
          { type:'choice', q:'She always thinks life and people are good. She\'s ___.', options:['positive','fast','famous'], answer:0, explain:'**positive**.' },
          { type:'choice', q:'She can run 100 metres in twelve seconds. She\'s ___.', options:['slow','fast','poor'], answer:1, explain:'**fast**.' },
          { type:'choice', q:'He\'s number one in the world. He\'s ___.', options:['the best','the slow','the poor'], answer:0, explain:'**the best**.' },
          { type:'choice', q:'Протилежне до rich:', options:['poor','strong','slow'], answer:0, explain:'**poor**.' }
        ]
      },
      {
        title: 'Тексти: правда чи ні?',
        intro: 'Обери True або False.',
        items: [
          { type:'choice', q:'The writer and Carlos Acosta are both from Cuba.', options:['True','False'], answer:0, explain:'*We were both born in Cuba.*' },
          { type:'choice', q:'Carlos Acosta is now the director of a dance company in the USA.', options:['True','False'], answer:1, explain:'Компанія — **in the UK**.' },
          { type:'choice', q:'Luciana Aymar was a football player.', options:['True','False'], answer:1, explain:'Вона — **hockey player**.' },
          { type:'choice', q:'Aymar is retired now.', options:['True','False'], answer:0, explain:'*Now she\'s retired.*' }
        ]
      }
    ],
    speaking: {
      intro: 'Розкажи вголос про своє дитинство і про героя дитинства. Використовуй was / were.',
      questions: [
        'Where were you born? When were you born?',
        'Were you a happy child?',
        'Were your teachers at school good?',
        'Were you good at sports in school?',
        'Who was your childhood hero? Why?',
        'Where were you yesterday at 1 p.m.? Where were you last summer?'
      ],
      phrases: [
        'I was born in … in … .',
        'Yes, I was. I was very happy.',
        'They were amazing. / They weren\'t very good.',
        'My childhood hero was … .',
        'He / She was famous / fast / strong / very positive.',
        'Sorry, where? / Sorry, when?'
      ]
    }
  },
  {
    level: 'A1',
    lesson: '7C',
    title: 'A1 · 7C What\'s wrong?',
    rules: [
      {
        title: 'Біль: -ache',
        text: '**I\'ve got / She\'s got + назва болю**. З **a** — a headache, a stomachache, a cold. Без a — backache, toothache, earache (можна і з a).',
        examples: [
          '*I\'ve got **a** headache.* · *He\'s got **a** stomachache.*',
          '*She\'s got toothache / earache.* · *He\'s got backache.*',
          '*She\'s got **a cold**.* — застуда'
        ]
      },
      {
        title: 'hurt — боліти',
        text: '**частина тіла + hurt(s)**. Одна частина → **hurts**, кілька → **hurt**.',
        examples: [
          '*Her arm **hurts**.* · *My head **hurts**.*',
          '*His eyes **hurt**.* · *My feet **hurt**.*'
        ]
      },
      {
        title: 'Як говорити про хворобу',
        text: 'Фрази для розмови.',
        examples: [
          '*What\'s wrong? / What\'s the problem?*',
          '*I don\'t feel very well. / I feel terrible.*',
          '*Oh, no! **Poor you!*** · ***Get well soon!***',
          '*When I\'ve got a cold, I stay in bed.*',
          '*When your foot hurts, **it\'s a good idea to** put something cold on it.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: hurt чи hurts?',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'My eyes ___.', options:['hurt','hurts'], answer:0, explain:'Множина → **hurt**.' },
          { type:'choice', q:'Her arm ___.', options:['hurt','hurts'], answer:1, explain:'Однина → **hurts**.' },
          { type:'choice', q:'My head ___.', options:['hurt','hurts'], answer:1, explain:'**hurts**.' },
          { type:'choice', q:'My feet ___ after the run.', options:['hurt','hurts'], answer:0, explain:'feet — множина → **hurt**.' },
          { type:'choice', q:'I\'ve got ___ headache.', options:['a','—'], answer:0, explain:'**a headache**.' },
          { type:'choice', q:'She\'s ___ a cold.', options:['got','have','get'], answer:0, explain:'**She\'s got**.' }
        ]
      },
      {
        title: 'Розмова: доповни',
        intro: 'Слова: well, wrong, headache, Poor, eyes, problem.',
        items: [
          { type:'gap', q:'I can\'t come to the cinema tonight. I don\'t feel very ___.', hint:'добре', answer:['well'], explain:'**I don\'t feel very well.**' },
          { type:'gap', q:'What\'s ___?', hint:'що сталося', answer:['wrong'], explain:'**What\'s wrong?**' },
          { type:'gap', q:'I feel terrible. I\'ve got a really bad ___.', hint:'головний біль', answer:['headache'], explain:'**headache**.' },
          { type:'gap', q:'Oh, no! ___ you!', hint:'бідолашний', answer:['Poor'], explain:'**Poor you!**' },
          { type:'gap', q:'My ___ hurt. I just want to sleep.', hint:'очі', answer:['eyes'], explain:'**My eyes hurt.**' },
          { type:'gap', q:'OK. Go to bed. Get ___ soon.', hint:'одужуй', answer:['well'], explain:'**Get well soon.**' },
          { type:'gap', q:'What\'s the ___? — My son isn\'t well.', hint:'проблема', answer:['problem'], explain:'**What\'s the problem?**' }
        ]
      },
      {
        title: 'Лексика: що болить?',
        intro: 'Обери слово.',
        items: [
          { type:'choice', q:'Біль у животі:', options:['a stomachache','a headache','backache'], answer:0, explain:'**a stomachache**.' },
          { type:'choice', q:'Біль у зубі:', options:['earache','toothache','backache'], answer:1, explain:'**toothache**.' },
          { type:'choice', q:'Біль у спині:', options:['backache','headache','earache'], answer:0, explain:'**backache**.' },
          { type:'choice', q:'Множина від tooth:', options:['tooths','teeth','teeths'], answer:1, explain:'**teeth**.' },
          { type:'choice', q:'Множина від foot:', options:['foots','feet','feets'], answer:1, explain:'**feet**.' },
          { type:'choice', q:'You see with them.', options:['ears','eyes','hands'], answer:1, explain:'**eyes**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Розіграй уголос дзвінок другу: ти захворів і не можеш піти в кіно. Потім дай поради.',
      questions: [
        'How are you today?',
        'Call a friend. Say you\'re not well and you can\'t go to the cinema.',
        'What do you usually do when you\'ve got a cold?',
        'What do you do when you\'ve got a headache?',
        'What\'s a good idea when your back hurts?',
        'When do you go to a doctor?'
      ],
      phrases: [
        'I\'m really sorry, but I can\'t come tonight.',
        'I don\'t feel very well. I\'ve got a bad headache.',
        'My eyes hurt.',
        'What\'s wrong? — Poor you! Get well soon.',
        'When I\'ve got a cold, I stay in bed.',
        'It\'s a good idea to take aspirin / go to a doctor.'
      ]
    }
  },
  {
    level: 'A1',
    lesson: '7D',
    title: 'A1 · 7D Focus on fitness',
    rules: [
      {
        title: 'Наказовий спосіб (imperatives)',
        text: 'Для порад та інструкцій беремо **дієслово без підмета**. Заперечення — **Don\'t + дієслово**.',
        examples: [
          '***Drink** lots of water.* · ***Wear** good shoes.*',
          '***Be** positive.*',
          '***Don\'t forget** the tennis balls.* · ***Don\'t wear** jeans.*',
          '***Always** warm up before you start.* · ***Never** eat a big meal before you run.*'
        ]
      },
      {
        title: 'play, go чи do?',
        text: 'Спорт з м\'ячем — **play**, на -ing — **go**, інше — **do**.',
        examples: [
          '***play** football, tennis, basketball*',
          '***go** swimming, running, cycling* · ***go to** the gym*',
          '***do** yoga, exercise, sport*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: поради',
        intro: 'Слова: Drink, Wear, Be, Don\'t, eat.',
        items: [
          { type:'gap', q:'___ lots of water.', hint:'пити', answer:['Drink'], explain:'**Drink lots of water.**' },
          { type:'gap', q:'___ good shoes.', hint:'носити', answer:['Wear'], explain:'**Wear good shoes.**' },
          { type:'gap', q:'___ positive.', hint:'будь', answer:['Be'], explain:'**Be positive.**' },
          { type:'gap', q:'Always ___ a good healthy meal.', hint:'їсти', answer:['eat'], explain:'**eat**.' },
          { type:'gap', q:'___ forget the tennis balls.', hint:'не', answer:['Don\'t','Do not'], explain:'**Don\'t forget…**' }
        ]
      },
      {
        title: 'Граматика: обери правильно',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'___ jeans for running.', options:['Don\'t wear','Not wear','No wear'], answer:0, explain:'**Don\'t wear**.' },
          { type:'choice', q:'___ warm up before you start.', options:['Always','You always'], answer:0, explain:'Без підмета: **Always warm up.**' },
          { type:'choice', q:'___ eat a big meal before you run.', options:['Never','Don\'t never'], answer:0, explain:'**Never eat…**' },
          { type:'choice', q:'I ___ tennis on Saturday.', options:['play','go','do'], answer:0, explain:'**play tennis**.' },
          { type:'choice', q:'I ___ yoga every day.', options:['play','go','do'], answer:2, explain:'**do yoga**.' },
          { type:'choice', q:'We ___ swimming on Sundays.', options:['play','go','do'], answer:1, explain:'**go swimming**.' },
          { type:'choice', q:'I ___ to the gym twice a week.', options:['go','play','do'], answer:0, explain:'**go to the gym**.' }
        ]
      },
      {
        title: 'Хороша чи погана порада?',
        intro: 'Порада для бігу — Good чи Bad?',
        items: [
          { type:'choice', q:'Buy good running shoes.', options:['Good','Bad'], answer:0, explain:'Добра порада.' },
          { type:'choice', q:'Clean your room first.', options:['Good','Bad'], answer:1, explain:'Не стосується бігу — погана.' },
          { type:'choice', q:'Don\'t try and run 10 kilometres the first time.', options:['Good','Bad'], answer:0, explain:'Добра порада.' },
          { type:'choice', q:'Don\'t wash your hair.', options:['Good','Bad'], answer:1, explain:'Погана порада.' },
          { type:'choice', q:'Run with friends.', options:['Good','Bad'], answer:0, explain:'Добра порада.' }
        ]
      }
    ],
    speaking: {
      intro: 'Розкажи вголос про свій спорт, а потім дай 5 порад (Top Tips) — наприклад, як почати бігати або вчити англійську.',
      questions: [
        'What sport or exercise do you do?',
        'When do you do it? On weekdays or only at the weekend?',
        'Where do you do it? In the park? At the gym?',
        'Who do you do it with?',
        'What are your exercise tips?',
        'Give five tips for a hobby you like.'
      ],
      phrases: [
        'I really like football / basketball.',
        'I don\'t do sport, but I exercise a lot. For example, I do yoga.',
        'I go for a walk every day / twice a week.',
        'I only have time at the weekend.',
        'I run in the park with a friend. / I go to the gym alone.',
        'Drink lots of water. Don\'t forget … . Always … .'
      ]
    }
  },
  {
    level: 'A1',
    lesson: '8A',
    title: 'A1 · 8A Weekend break',
    rules: [
      {
        title: 'Past Simple: правильні дієслова',
        text: 'Для всіх осіб додаємо **-ed**.',
        examples: [
          'Більшість: *want → want**ed**, walk → walk**ed**, stay → stay**ed***',
          'Закінчення -e: *arrive → arriv**ed**, like → lik**ed***',
          'Приголосний + y: *try → tr**ied**, study → stud**ied***',
          '*We **wanted** a nice weekend by the sea.* · *An email **arrived** on Friday.*'
        ]
      },
      {
        title: 'Заперечення',
        text: '**didn\'t + дієслово без -ed** (для всіх осіб).',
        examples: [
          '*He **didn\'t answer**.* ❌ *He didn\'t answered.*',
          '*Last summer I **didn\'t travel** to Spain.*'
        ]
      },
      {
        title: 'Вимова -ed',
        text: 'Три варіанти звучання.',
        examples: [
          '/t/ — *walk**ed**, wash**ed**, watch**ed***',
          '/d/ — *arriv**ed**, play**ed**, stay**ed***',
          '/ɪd/ — після t і d: *want**ed**, visit**ed**, start**ed***'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: напиши форму в минулому',
        intro: 'Напиши дієслово в Past Simple.',
        items: [
          { type:'gap', q:'We (want) ___ a nice weekend by the sea.', hint:'Past Simple', answer:['wanted'], explain:'**wanted**.' },
          { type:'gap', q:'An email (arrive) ___ on Friday with the address.', hint:'Past Simple', answer:['arrived'], explain:'-e → **arrived**.' },
          { type:'gap', q:'I (try) ___ to phone the owner.', hint:'Past Simple', answer:['tried'], explain:'y → **tried**.' },
          { type:'gap', q:'This morning I (wash) ___ my hair.', hint:'Past Simple', answer:['washed'], explain:'**washed**.' },
          { type:'gap', q:'Yesterday evening I (cook) ___ dinner at home.', hint:'Past Simple', answer:['cooked'], explain:'**cooked**.' },
          { type:'gap', q:'We (stay) ___ in a beautiful house.', hint:'Past Simple', answer:['stayed'], explain:'голосна + y → просто -ed: **stayed**.' },
          { type:'gap', q:'She (study) ___ English last year.', hint:'Past Simple', answer:['studied'], explain:'**studied**.' }
        ]
      },
      {
        title: 'Граматика: заперечення',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'I phoned the owner, but he ___.', options:['didn\'t answer','didn\'t answered','not answered'], answer:0, explain:'**didn\'t answer**.' },
          { type:'choice', q:'Last summer I ___ to Spain.', options:['didn\'t travel','don\'t travelled','didn\'t travelled'], answer:0, explain:'**didn\'t travel**.' },
          { type:'choice', q:'We ___ our plans.', options:['didn\'t change','didn\'t changed','not change'], answer:0, explain:'**didn\'t change**.' },
          { type:'choice', q:'Yesterday I ___ TV.', options:['watched','watch','watches'], answer:0, explain:'Минуле → **watched**.' },
          { type:'choice', q:'Last weekend we ___ to the sea.', options:['travelled','travel','travels'], answer:0, explain:'**travelled**.' }
        ]
      },
      {
        title: 'Лексика: дієслова',
        intro: 'Слова: book, plan, stay, want, relax, arrive, try, travel.',
        items: [
          { type:'gap', q:'I usually ___ my room online, not by phone.', hint:'бронювати', answer:['book'], explain:'**book**.' },
          { type:'gap', q:'I ___ every minute of my holidays.', hint:'планувати', answer:['plan'], explain:'**plan**.' },
          { type:'gap', q:'I ___ in a small hotel.', hint:'зупинятися', answer:['stay'], explain:'**stay**.' },
          { type:'gap', q:'I don\'t ___ wifi in my room.', hint:'хотіти', answer:['want'], explain:'**want**.' },
          { type:'gap', q:'I can ___ best with no internet.', hint:'відпочивати', answer:['relax'], explain:'**relax**.' },
          { type:'gap', q:'I leave home early so I can ___ early.', hint:'прибувати', answer:['arrive'], explain:'**arrive**.' },
          { type:'gap', q:'I always ___ different types of food.', hint:'пробувати', answer:['try'], explain:'**try**.' },
          { type:'gap', q:'I ___ alone. I can meet new people.', hint:'подорожувати', answer:['travel'], explain:'**travel**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Розкажи вголос про свої минулі вихідні або відпустку. Використовуй правильні дієслова з -ed і didn\'t.',
      questions: [
        'Do you sometimes go away at the weekend? Where?',
        'What did you do yesterday evening?',
        'Did you cook dinner yesterday? Did you watch TV?',
        'What did you do last weekend?',
        'Where did you travel last summer?',
        'Do you book holidays online? Were there any problems?'
      ],
      phrases: [
        'Yesterday evening, I cooked dinner at home.',
        'Last weekend, I stayed at home and relaxed.',
        'I walked in the park with my friend.',
        'Last summer, I travelled to … .',
        'I didn\'t travel / didn\'t watch TV.',
        'We wanted a nice weekend, but … .'
      ]
    }
  },
  {
    level: 'A1',
    lesson: '8B',
    title: 'A1 · 8B Going out, staying in',
    rules: [
      {
        title: 'Past Simple: неправильні дієслова',
        text: 'Форму минулого часу треба запам\'ятати.',
        examples: [
          '*go → **went**, buy → **bought**, do → **did***',
          '*get → **got**, have → **had**, make → **made***',
          '*meet → **met**, see → **saw***',
          '*Last Saturday I **met** some friends and we **saw** a film.*'
        ]
      },
      {
        title: 'Заперечення неправильних дієслів',
        text: 'Так само: **didn\'t + початкова форма**.',
        examples: [
          '*We **didn\'t go** out.* ❌ *We didn\'t went.*',
          '*I **didn\'t sleep** very much.*',
          '*We **didn\'t get** up early.*'
        ]
      },
      {
        title: 'Вирази часу в минулому',
        text: '**last** + день/тиждень/рік, **yesterday** + частина доби, **… ago**, **on** + день.',
        examples: [
          '*last Saturday, last week, last year*',
          '*yesterday morning / afternoon / evening* (але: *last night*)',
          '*two days ago, three weeks ago*',
          '*on Sunday evening*'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: неправильні дієслова',
        intro: 'Напиши форму в Past Simple.',
        items: [
          { type:'gap', q:'On Sunday I (go) ___ to the shops.', hint:'Past Simple', answer:['went'], explain:'**went**.' },
          { type:'gap', q:'I (buy) ___ some food.', hint:'Past Simple', answer:['bought'], explain:'**bought**.' },
          { type:'gap', q:'I stayed in and (do) ___ nothing.', hint:'Past Simple', answer:['did'], explain:'**did**.' },
          { type:'gap', q:'Last Saturday I (meet) ___ some friends.', hint:'Past Simple', answer:['met'], explain:'**met**.' },
          { type:'gap', q:'We went to the cinema and (see) ___ a film.', hint:'Past Simple', answer:['saw'], explain:'**saw**.' },
          { type:'gap', q:'I (get) ___ home late.', hint:'Past Simple', answer:['got'], explain:'**got**.' },
          { type:'gap', q:'We (have) ___ a family barbecue in the park.', hint:'Past Simple', answer:['had'], explain:'**had**.' },
          { type:'gap', q:'Pete (make) ___ lunch for all of us.', hint:'Past Simple', answer:['made'], explain:'**made**.' }
        ]
      },
      {
        title: 'Граматика: обери правильно',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'We ___ out last weekend.', options:['didn\'t go','didn\'t went','don\'t went'], answer:0, explain:'**didn\'t go**.' },
          { type:'choice', q:'I ___ very much.', options:['didn\'t slept','didn\'t sleep','not slept'], answer:1, explain:'**didn\'t sleep**.' },
          { type:'choice', q:'I went there two months ___.', options:['ago','last','before'], answer:0, explain:'**two months ago**.' },
          { type:'choice', q:'___ Saturday I met some friends.', options:['Last','Ago','Yesterday'], answer:0, explain:'**Last Saturday**.' },
          { type:'choice', q:'___ morning we didn\'t get up early.', options:['Yesterday','Last','Ago'], answer:0, explain:'**Yesterday morning**.' },
          { type:'choice', q:'___ Sunday evening I played a video game.', options:['On','In','At'], answer:0, explain:'**On Sunday evening**.' }
        ]
      },
      {
        title: 'Лексика: дозвілля',
        intro: 'Обери дієслово.',
        items: [
          { type:'choice', q:'___ a barbecue', options:['have','play','see'], answer:0, explain:'**have a barbecue**.' },
          { type:'choice', q:'___ to a party', options:['go','do','see'], answer:0, explain:'**go to a party**.' },
          { type:'choice', q:'___ a film', options:['see','do','go'], answer:0, explain:'**see a film**.' },
          { type:'choice', q:'___ a sport', options:['do','see','have'], answer:0, explain:'**do a sport**.' },
          { type:'choice', q:'Залишатися вдома (не виходити):', options:['stay in','go out','get up'], answer:0, explain:'**stay in**.' },
          { type:'choice', q:'Виходити розважатися:', options:['stay in','go out','get home'], answer:1, explain:'**go out**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Розкажи вголос про свої минулі вихідні. Використовуй неправильні дієслова і вирази часу.',
      questions: [
        'At the weekend, do you usually go out or stay in?',
        'What did you do last Saturday?',
        'What did you do on Sunday?',
        'When was the last time you went to a really good party?',
        'When was the last time you met someone new?',
        'When was the last time you did nothing all day?'
      ],
      phrases: [
        'Last Saturday I met some friends and we went to the cinema.',
        'On Sunday I got up early and played tennis.',
        'I stayed in and did nothing.',
        'I didn\'t go out.',
        'Two weeks ago / Last year I went to … .',
        'Erm … Let me think. / Good question!'
      ]
    }
  },
  {
    level: 'A1',
    lesson: '8C',
    title: 'A1 · 8C A ticket to … ?',
    rules: [
      {
        title: 'Як купити квиток',
        text: 'Фрази для вокзалу й автостанції.',
        examples: [
          '*Can I have a **single / return** ticket to Oxford, please?*',
          '*Do you want a single or a return?*',
          '*How much is it?* — *That\'s forty-two pounds fifty.*',
          '*What **platform / gate** is it?* — *Platform six. / It leaves **from** gate twenty-six.*'
        ]
      },
      {
        title: 'Розклад',
        text: 'Питаємо про час відправлення і прибуття.',
        examples: [
          '*When\'s the **next** train to Cambridge?* — *There\'s one at quarter past twelve.*',
          '*When does it **get in** to Cambridge?* — *It gets in at half past one.*',
          '*The train **leaves** at 11.45.*'
        ]
      },
      {
        title: 'Транспорт: by / on foot',
        text: 'Як ти добираєшся: **by + транспорт** (без артикля), але **on foot**.',
        examples: [
          '*by bus, by train, by car, by plane*',
          '*I go to work **on foot**.*'
        ]
      }
    ],
    sections: [
      {
        title: 'Лексика: квитки',
        intro: 'Впиши слово.',
        items: [
          { type:'gap', q:'On a train or bus you\'re a ___.', hint:'пасажир', answer:['passenger'], explain:'**passenger**.' },
          { type:'gap', q:'In a station a train leaves from a ___.', hint:'платформа', answer:['platform'], explain:'**platform**.' },
          { type:'gap', q:'A bus and a plane leave from a ___.', hint:'вихід', answer:['gate'], explain:'**gate**.' },
          { type:'gap', q:'You buy a ___ ticket to travel one way.', hint:'в один бік', answer:['single'], explain:'**single**.' },
          { type:'gap', q:'You buy a ___ ticket to travel to a place and come back.', hint:'туди й назад', answer:['return'], explain:'**return**.' },
          { type:'gap', q:'You travel every day for a month, so you buy a monthly ___.', hint:'проїзний', answer:['pass'], explain:'**monthly pass**.' },
          { type:'gap', q:'You can buy a ticket from a person at a ticket ___.', hint:'каса', answer:['office'], explain:'**ticket office**.' }
        ]
      },
      {
        title: 'Розмови: доповни',
        intro: 'Впиши одне слово.',
        items: [
          { type:'gap', q:'Do you ___ a single or a return?', hint:'хотіти', answer:['want'], explain:'**Do you want…?**' },
          { type:'gap', q:'When\'s the ___ train to Cambridge?', hint:'наступний', answer:['next'], explain:'**next**.' },
          { type:'gap', q:'Let me check. ___\'s one at quarter past twelve.', hint:'there', answer:['There'], explain:'**There\'s one…**' },
          { type:'gap', q:'When does it get ___ to Cambridge?', hint:'прибуває', answer:['in'], explain:'**get in**.' },
          { type:'gap', q:'___ I have a return ticket to Oxford, please?', hint:'можна', answer:['Can','Could'], explain:'**Can I have…?**' },
          { type:'gap', q:'Oxford buses leave ___ gate twenty-six.', hint:'прийменник', answer:['from'], explain:'**leave from**.' }
        ]
      },
      {
        title: 'Ціни: обери',
        intro: 'Як правильно прочитати ціну?',
        items: [
          { type:'choice', q:'£15.50', options:['fifteen pounds fifty','fifty pounds fifteen','fifteen fifty pounds'], answer:0, explain:'**fifteen pounds fifty**.' },
          { type:'choice', q:'£42', options:['forty-two pounds','fourty-two pounds','forty-two pound'], answer:0, explain:'**forty-two pounds**.' },
          { type:'choice', q:'€10.14', options:['ten euros fourteen','ten euros forty','fourteen euros ten'], answer:0, explain:'**ten euros fourteen**.' },
          { type:'choice', q:'Я їду на роботу автобусом.', options:['I go to work by bus.','I go to work by the bus.','I go to work on bus.'], answer:0, explain:'**by bus**.' },
          { type:'choice', q:'Я ходжу до школи пішки.', options:['I go to school by foot.','I go to school on foot.'], answer:1, explain:'**on foot**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Розіграй уголос купівлю квитка на вокзалі, а потім розкажи про транспорт у своєму житті.',
      questions: [
        'What\'s your favourite type of transport for a short distance? And for a long distance?',
        'When was the last time you travelled by train or plane? How was it?',
        'Buy a return ticket to a city in your country.',
        'Ask when the next train leaves and when it gets in.',
        'Ask about the platform and the price.',
        'Do you buy tickets online, from a machine or at a ticket office?'
      ],
      phrases: [
        'Can I have a single / return ticket to … , please?',
        'When\'s the next train / bus to … ?',
        'When does it get in?',
        'What platform / gate is it?',
        'How much is it? — That\'s … .',
        'I usually go to work by bus / on foot.'
      ]
    }
  },
  {
    level: 'A1',
    lesson: '8D',
    title: 'A1 · 8D Kodo drummers',
    rules: [
      {
        title: 'want / would like',
        text: 'Обидва — «хотіти». **would like** (\'d like) — ввічливіше. Після них дієслово з **to**.',
        examples: [
          '*They **want to learn** taiko drumming.*',
          '*They**\'d like to play** with the group.*',
          '*I**\'d like to learn** to dance the tango.*',
          '❌ *I want learn.* ❌ *I\'d like learn.* → ✅ *I want **to** learn.*'
        ]
      },
      {
        title: 'Питання і заперечення',
        text: '**want** — як звичайне дієслово (do/does). **would like** — would на початок.',
        examples: [
          '***Do** you **want to** come alone?* · *She **doesn\'t want to** cook.*',
          '***Would** you **like to** cook for yourself?* — *Yes, I would. / No, thanks.*',
          '***What would** you **like to** do every day?*',
          '*I\'d like **a** coffee.* — would like + іменник теж можна.'
        ]
      }
    ],
    sections: [
      {
        title: 'Граматика: обери правильно',
        intro: 'Обери правильний варіант.',
        items: [
          { type:'choice', q:'They\'d like ___ taiko drumming.', options:['learn','to learn','learning'], answer:1, explain:'**would like to learn**.' },
          { type:'choice', q:'They want ___ the drums with all of the group.', options:['to play','play','playing'], answer:0, explain:'**want to play**.' },
          { type:'choice', q:'___ you like to swim every day?', options:['Do','Would','Are'], answer:1, explain:'**Would you like…?**' },
          { type:'choice', q:'___ you want to come alone?', options:['Do','Would','Are'], answer:0, explain:'**Do you want…?**' },
          { type:'choice', q:'She ___ to cook. She wants to eat in the restaurant.', options:['doesn\'t want','don\'t want','wouldn\'t want'], answer:0, explain:'**doesn\'t want**.' },
          { type:'choice', q:'I ___ like to try something new.', options:['\'d','\'m','do'], answer:0, explain:'**I\'d like** = I would like.' },
          { type:'choice', q:'My husband ___ me to learn the piano.', options:['wants','want','would'], answer:0, explain:'He → **wants**.' }
        ]
      },
      {
        title: 'Склади речення',
        intro: 'Напиши речення з цих слів.',
        items: [
          { type:'gap', q:'like / I\'d / to / learn / the piano', hint:'речення', answer:['I\'d like to learn the piano','I would like to learn the piano'], explain:'**I\'d like to learn the piano.**' },
          { type:'gap', q:'want / I / try / to / something new', hint:'речення', answer:['I want to try something new'], explain:'**I want to try something new.**' },
          { type:'gap', q:'would / what / like / to do / you', hint:'питання ?', answer:['What would you like to do'], explain:'**What would you like to do?**' },
          { type:'gap', q:'want / do / you / to / learn / something new', hint:'питання ?', answer:['Do you want to learn something new'], explain:'**Do you want to learn something new?**' }
        ]
      },
      {
        title: 'Програма: правильний порядок',
        intro: 'Що відбулося? Обери правильний варіант.',
        items: [
          { type:'choice', q:'Nish and Joel are ___.', options:['Kodo drummers','BBC presenters','teachers'], answer:1, explain:'**BBC presenters**.' },
          { type:'choice', q:'They want to ___.', options:['learn drumming','be teachers','make films'], answer:0, explain:'**learn taiko drumming**.' },
          { type:'choice', q:'Kodo drummers usually have years of training. Nish and Joel have ___.', options:['years','just days','a month'], answer:1, explain:'**just days**.' },
          { type:'choice', q:'What did they do first?', options:['arrive at the Kodo school','go home','the big performance'], answer:0, explain:'Спочатку — **arrive at the school**.' },
          { type:'choice', q:'What did they do last?', options:['make drumsticks','exercise','go home'], answer:2, explain:'Наприкінці — **go home**.' }
        ]
      }
    ],
    speaking: {
      intro: 'Розкажи вголос про щось нове, що ти хочеш спробувати. Використовуй want to / would like to.',
      questions: [
        'What new activity would you like to try?',
        'Why do you want to try it?',
        'How and where can you try it?',
        'When would you like to try it?',
        'What would you like to do every day on holiday?',
        'Would you like to stay in a no-wifi zone? Why / why not?'
      ],
      phrases: [
        'I\'d like to learn to play the piano / dance the tango.',
        'I want to learn because I love music.',
        'I\'m not very good — a disaster!',
        'There are some classes in town / near us.',
        'They start next month.',
        'I\'d like to swim every morning and go for a bike ride in the evening.'
      ]
    }
  }
);
