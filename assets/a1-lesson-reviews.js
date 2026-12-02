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
  }
);
