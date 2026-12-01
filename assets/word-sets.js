/* ==================================================================
   ГОТОВІ НАБОРИ СЛІВ ДО УРОКІВ
   Коли у вчительській панелі відмічаєш урок із такою ж назвою
   (наприклад «6B»), панель пропонує одразу додати ці слова учневі.

   Формат слова: { en, ua, example }
   • example — речення, де слово en стоїть ТОЧНО в такій формі:
     з нього кабінет робить вправу «Встав у речення».
   • Кілька перекладів — через кому: 'швидкий, швидко'.
   • Альтернатива англійською — у дужках: 'lorry (truck)'.
================================================================== */
const WORD_SETS = [
  {
    level: 'A2',
    lesson: '6B',
    title: 'A2 · 6B My way',
    parts: [
      {
        title: 'Прикметники (common adjectives 2)',
        words: [
          { en: 'cheap', ua: 'дешевий', example: 'The bus is cheap, but the taxi is expensive.' },
          { en: 'expensive', ua: 'дорогий', example: 'A taxi to the airport is very expensive.' },
          { en: 'comfortable', ua: 'зручний', example: 'The seats on the train are really comfortable.' },
          { en: 'uncomfortable', ua: 'незручний', example: 'This chair is uncomfortable — can I sit in that one?' },
          { en: 'easy', ua: 'легкий, простий', example: 'The underground is easy to use.' },
          { en: 'difficult', ua: 'складний, важкий', example: 'The journey is difficult in winter.' },
          { en: 'interesting', ua: 'цікавий', example: 'The river is slower, but it is more interesting.' },
          { en: 'boring', ua: 'нудний', example: 'A 12-hour plane journey can be boring.' },
          { en: 'long', ua: 'довгий', example: 'My journey to work is long — ninety minutes!' },
          { en: 'short', ua: 'короткий', example: 'It is a short journey, only five minutes.' },
          { en: 'safe', ua: 'безпечний', example: 'Is it safe to ride a bike in the city centre?' },
          { en: 'dangerous', ua: 'небезпечний', example: 'Please don\'t drive so fast — it\'s dangerous.' },
          { en: 'slow', ua: 'повільний', example: 'The bus is very slow when there\'s a lot of traffic.' },
          { en: 'fast', ua: 'швидкий, швидко', example: 'Flying is fast — only four minutes.' },
          { en: 'quiet', ua: 'тихий', example: 'He loves the river because it is quiet.' },
          { en: 'noisy', ua: 'шумний, галасливий', example: 'Sorry, it\'s very noisy in here and I can\'t hear you.' }
        ]
      },
      {
        title: 'Види транспорту',
        words: [
          { en: 'plane', ua: 'літак', example: 'He built his own plane and flies to work.' },
          { en: 'motorbike', ua: 'мотоцикл', example: 'My brother goes to work by motorbike.' },
          { en: 'scooter', ua: 'скутер, моторолер', example: 'A scooter is great for short journeys in the city.' },
          { en: 'van', ua: 'фургон, мікроавтобус', example: 'We moved house in a big white van.' },
          { en: 'hovercraft', ua: 'судно на повітряній подушці', example: 'The sisters built a hovercraft from garden machines.' },
          { en: 'lorry (truck)', ua: 'вантажівка', example: 'A big lorry is on the motorway.' },
          { en: 'boat', ua: 'човен, катер', example: 'He travels to work by boat.' },
          { en: 'ship', ua: 'корабель, судно', example: 'A big ship is in the port.' },
          { en: 'rowing boat', ua: 'весловий човен', example: 'We hired a rowing boat on the lake.' },
          { en: 'ferry', ua: 'пором', example: 'We took the ferry to the island.' },
          { en: 'tram', ua: 'трамвай', example: 'The tram stops in front of my house.' },
          { en: 'underground', ua: 'метро', example: 'The underground is the fastest way to get around London.' }
        ]
      },
      {
        title: 'Сполучення з транспортом (collocations)',
        words: [
          { en: 'take a taxi', ua: 'їхати на таксі, взяти таксі', example: 'Let\'s take a taxi to the train station.' },
          { en: 'get on', ua: 'сісти (в автобус, потяг, на велосипед)', example: 'You touch the card machine when you get on the bus.' },
          { en: 'get off', ua: 'вийти (з автобуса, потяга), злізти', example: 'We get off the train at the next station.' },
          { en: 'get into', ua: 'сісти (в машину, таксі, човен)', example: 'Get into the car — we\'re late!' },
          { en: 'get out of', ua: 'вийти (з машини, таксі)', example: 'The car didn\'t start, so I decided to get out of the car and take the bus.' },
          { en: 'ride a bike', ua: 'їздити на велосипеді', example: 'I prefer to ride a bike when it\'s warm.' },
          { en: 'go by train', ua: 'їхати потягом', example: 'It\'s cheaper to go by train than by plane.' },
          { en: 'on foot', ua: 'пішки', example: 'I go to school on foot — it\'s only ten minutes.' },
          { en: 'journey', ua: 'поїздка, подорож (дорога кудись)', example: 'The journey to work takes ninety minutes.' },
          { en: 'workplace', ua: 'місце роботи', example: 'His workplace is fifteen minutes by car.' },
          { en: 'motorway', ua: 'автомагістраль, траса', example: 'The river is more beautiful than the motorway.' },
          { en: 'car park', ua: 'автостоянка, парковка', example: 'The car park is full in the morning.' },
          { en: 'traffic', ua: 'дорожній рух, затори', example: 'There\'s always a lot of traffic in the city centre.' }
        ]
      }
    ]
  },
  {
    level: 'B2',
    lesson: '1B',
    title: 'B2 · 1B Memory',
    parts: [
      {
        title: 'Сполучення про пам\'ять (collocations about memory)',
        words: [
          { en: 'remember every detail', ua: 'пам\'ятати кожну дрібницю', example: 'I remember every detail of my first day at school.' },
          { en: 'learn things by heart', ua: 'вчити напам\'ять', example: 'At school we had to learn things by heart.' },
          { en: 'bring back memories', ua: 'навівати спогади, пробуджувати спогади', example: 'Old family photos always bring back memories.' },
          { en: 'short-term memory', ua: 'короткочасна пам\'ять', example: 'My short-term memory is terrible — I can\'t remember what I had for breakfast!' },
          { en: 'long-term memory', ua: 'довготривала пам\'ять', example: 'My long-term memory is pretty good.' },
          { en: 'perfect recall', ua: 'бездоганна пам\'ять, здатність точно все відтворити', example: 'I definitely don\'t have perfect recall when it comes to appointments.' },
          { en: 'childhood memories', ua: 'дитячі спогади', example: 'We love sharing our childhood memories with the family.' },
          { en: 'have a good memory', ua: 'мати хорошу пам\'ять', example: 'Do you have a good memory for names?' },
          { en: 'forgetful', ua: 'забудькуватий', example: 'My dad is so forgetful — he loses his keys every day.' },
          { en: 'recall', ua: 'пригадувати, згадувати', example: 'Can you recall the name of your first teacher?' }
        ]
      },
      {
        title: 'Ідіоми про пам\'ять (idioms: memory)',
        words: [
          { en: 'go in one ear and out the other', ua: 'в одне вухо влетіло, в інше вилетіло', example: 'Everything I tell him seems to go in one ear and out the other.' },
          { en: 'slipped my mind', ua: 'вилетіло з голови, я забув(-ла)', example: 'I forgot the milk! Sorry, it totally slipped my mind.' },
          { en: 'refresh my memory', ua: 'нагадати мені, освіжити пам\'ять', example: 'Can you refresh my memory — what time are we starting tomorrow?' },
          { en: 'on the tip of my tongue', ua: 'крутиться на язиці', example: 'Her name is on the tip of my tongue — don\'t tell me!' },
          { en: 'ring a bell', ua: 'здаватися знайомим, щось нагадувати', example: 'Does the name Jill Price ring a bell?' },
          { en: 'memory is playing tricks on me', ua: 'пам\'ять мене підводить (я щось неправильно запам\'ятав)', example: 'I was sure the café was here — my memory is playing tricks on me.' }
        ]
      },
      {
        title: 'Слова зі статей (reading)',
        words: [
          { en: 'relive', ua: 'знову переживати', example: 'She began to relive everything that had happened on that day.' },
          { en: 'daydreaming', ua: 'мріяння, витання в хмарах', example: 'He spends hours daydreaming instead of doing his homework.' },
          { en: 'reliable', ua: 'надійний', example: 'Our memories may not be as reliable as we think.' },
          { en: 'false memories', ua: 'хибні спогади', example: 'Sometimes we create false memories from family stories.' },
          { en: 'fill in the gaps', ua: 'заповнювати прогалини', example: 'If we can\'t remember small details, we fill in the gaps ourselves.' },
          { en: 'bring to mind', ua: 'пригадати, відновити в пам\'яті', example: 'I can\'t bring to mind the name of that film.' },
          { en: 'emotional connection', ua: 'емоційний зв\'язок', example: 'We remember things better when we have an emotional connection with them.' },
          { en: 'focus on', ua: 'зосереджуватися на', example: 'You remember more if you focus on one task at a time.' },
          { en: 'stamina', ua: 'витривалість', example: 'Running up and down the stairs improved my stamina.' }
        ]
      }
    ]
  },
  {
    level: 'B1',
    lesson: '3D',
    title: 'B1 · 3D What matters most?',
    parts: [
      {
        title: 'Фразові дієслова (phrasal verbs)',
        words: [
          { en: 'get up', ua: 'вставати (з ліжка)', example: 'I usually get up at 6.15 on weekdays.' },
          { en: 'go off', ua: 'спрацювати (про будильник)', example: 'My alarm didn\'t go off this morning, so I was late.' },
          { en: 'put on', ua: 'вдягнути; увімкнути (пісню)', example: 'When I feel sad, I put on my favourite song.' },
          { en: 'take off', ua: 'зняти (одяг); злетіти (про літак)', example: 'Please take off your shoes before you come in.' },
          { en: 'pick up', ua: 'підняти, взяти в руки', example: 'Can you pick up that pen for me, please?' },
          { en: 'put away', ua: 'прибрати на місце', example: 'Put away your toys before dinner!' },
          { en: 'throw away', ua: 'викинути', example: 'Don\'t throw away old photos — they\'re memories.' },
          { en: 'switch off', ua: 'вимкнути', example: 'Don\'t forget to switch off the lights.' },
          { en: 'write down', ua: 'записати', example: 'Let me write down your phone number.' },
          { en: 'look up', ua: 'знайти (слово в словнику)', example: 'I don\'t know this word, so I need to look up the meaning.' },
          { en: 'try on', ua: 'приміряти', example: 'Can I try on these jeans, please?' },
          { en: 'shut down', ua: 'вимкнути (комп\'ютер)', example: 'Shut down your laptop before you leave the office.' },
          { en: 'look after', ua: 'доглядати, піклуватися', example: 'I look after my friend\'s son on Saturdays.' },
          { en: 'look out for', ua: 'підтримувати, оберігати (одне одного)', example: 'It\'s important to look out for each other.' },
          { en: 'come across', ua: 'випадково знайти, натрапити', example: 'You sometimes come across old letters when you clean the house.' },
          { en: 'stick with', ua: 'не кидати, продовжувати', example: 'I\'m enjoying my Spanish lessons, so I\'m going to stick with them.' },
          { en: 'log onto', ua: 'увійти (в систему, акаунт)', example: 'I need to log onto the computer first.' },
          { en: 'break into', ua: 'вломитися, проникнути', example: 'Someone tried to break into our house last week.' },
          { en: 'get on', ua: 'сісти (в автобус, потяг)', example: 'We get on the bus outside the school.' },
          { en: 'break down', ua: 'зламатися (про техніку, авто)', example: 'Our old car can break down at any moment.' },
          { en: 'go out', ua: 'піти кудись (розважитися)', example: 'We go out with friends every Friday.' },
          { en: 'go away', ua: 'піти геть; поїхати', example: 'Please go away, I\'m busy!' }
        ]
      },
      {
        title: 'Що для нас важливо (what matters)',
        words: [
          { en: 'creative activities', ua: 'творчі заняття', example: 'Painting and singing are my favourite creative activities.' },
          { en: 'socialise', ua: 'спілкуватися, проводити час з людьми', example: 'I love to socialise with my friends at the weekend.' },
          { en: 'trends', ua: 'тренди, модні тенденції', example: 'I don\'t care about new trends that much.' },
          { en: 'brands', ua: 'бренди', example: 'I\'m not really into brands at all.' },
          { en: 'current events', ua: 'поточні події, новини', example: 'I\'m more interested in current events.' },
          { en: 'opinions', ua: 'думки', example: 'Other people\'s opinions are not very important to me.' },
          { en: 'mood', ua: 'настрій', example: 'Natalia sings to change her mood.' },
          { en: 'uplift', ua: 'підбадьорити, підняти настрій', example: 'Putting on a certain song can uplift you.' },
          { en: 'balance', ua: 'баланс, рівновага', example: 'I need a good balance between my work and my free time.' },
          { en: 'structure', ua: 'структура, чіткий розпорядок', example: 'Structure is really important to me.' },
          { en: 'relaxed', ua: 'розслаблений, спокійний', example: 'Good friends make us feel more relaxed.' },
          { en: 'annoyed', ua: 'роздратований', example: 'When we\'re very tired, we get annoyed more often.' },
          { en: 'jealous', ua: 'заздрісний; ревнивий', example: 'I feel a bit jealous when my sister travels without me.' },
          { en: 'be into', ua: 'захоплюватися (чимось)', example: 'My kids seem to be into computer games.' },
          { en: 'care about', ua: 'дбати про; хвилювати (когось)', example: 'I really care about my family.' },
          { en: 'make the right choices', ua: 'робити правильний вибір', example: 'Learning helps us make the right choices.' },
          { en: 'a reason to get out of bed', ua: 'причина вставати зранку', example: 'My dog gives me a reason to get out of bed.' },
          { en: 'local ingredients', ua: 'місцеві продукти', example: 'I try to buy local ingredients at the market.' },
          { en: 'experiment with', ua: 'експериментувати з', example: 'I like to experiment with new dishes.' },
          { en: 'worth it', ua: 'варте того', example: 'Some dishes take two hours, but it\'s worth it!' }
        ]
      }
    ]
  }
  ,
  {
    level: 'B1+',
    lesson: '1A',
    title: 'B1+ · 1A The story of me',
    parts: [
      {
        title: 'Описуємо речі (describing possessions)',
        words: [
          { en: 'belong to', ua: 'належати (комусь)', example: 'This old watch used to belong to my grandfather.' },
          { en: 'inherit', ua: 'успадкувати', example: 'She will inherit the house from her aunt.' },
          { en: 'not worth a lot', ua: 'не дуже цінний, коштує небагато', example: 'It\'s not worth a lot, but it\'s very special to me.' },
          { en: 'valuable', ua: 'цінний, коштовний', example: 'The painting is very valuable — keep it safe.' },
          { en: 'special', ua: 'особливий, дорогий (для когось)', example: 'This old photo is really special to me.' },
          { en: 'leather', ua: 'шкіряний; шкіра', example: 'He always wears a black leather jacket.' },
          { en: 'genuine', ua: 'справжній, оригінальний', example: 'It\'s a genuine 1980s jacket, not a copy.' },
          { en: 'damaged', ua: 'пошкоджений', example: 'The suitcase is a bit damaged now, but I still use it.' },
          { en: 'cool', ua: 'класний, стильний', example: 'I always thought that jacket looked really cool.' },
          { en: 'possessions', ua: 'речі, особисте майно', example: 'Our possessions remind us of people and places.' },
          { en: 'throw away', ua: 'викинути', example: 'I would never throw away my first guitar.' },
          { en: 'remind', ua: 'нагадувати', example: 'These boots remind me of my trip to New Zealand.' }
        ]
      },
      {
        title: 'Матеріали (materials) — It\'s made of …',
        words: [
          { en: 'stone', ua: 'камінь', example: 'The statue in the garden is made of stone.' },
          { en: 'rubber', ua: 'гума', example: 'Car tyres are made of rubber.' },
          { en: 'diamond', ua: 'діамант', example: 'Her engagement ring has a huge diamond in it.' },
          { en: 'iron', ua: 'залізо', example: 'The old gates are made of iron.' },
          { en: 'cotton', ua: 'бавовна', example: 'I love sleeping in clean cotton sheets.' },
          { en: 'silver', ua: 'срібло, срібний', example: 'I\'ve worn silver rings all my life.' },
          { en: 'denim', ua: 'джинсова тканина, денім', example: 'She was wearing a light blue denim jacket.' },
          { en: 'wood', ua: 'дерево (матеріал)', example: 'Our kitchen table is made of wood.' },
          { en: 'steel', ua: 'сталь', example: 'These steel knives are really sharp.' },
          { en: 'plastic', ua: 'пластик, пластиковий', example: 'I always recycle my plastic bottles.' },
          { en: 'gold', ua: 'золото, золотий', example: 'She finished first and won a gold medal.' },
          { en: 'glass', ua: 'скло, скляний', example: 'I dropped a glass bottle and it smashed.' }
        ]
      },
      {
        title: 'Оголошення про продаж (an advert to sell an item)',
        words: [
          { en: 'brand new', ua: 'абсолютно новий', example: 'Brand new bike, never used.' },
          { en: 'used', ua: 'вживаний; використаний', example: 'Bought last year but never used.' },
          { en: 'in perfect condition', ua: 'в ідеальному стані', example: 'Vintage denim jacket in perfect condition.' },
          { en: 'as new', ua: 'як новий', example: 'Condition: as new.' },
          { en: 'slightly damaged', ua: 'трохи пошкоджений', example: 'Spanish guitar, back slightly damaged.' },
          { en: 'includes', ua: 'включає', example: 'Price includes front and back lights.' },
          { en: 'in good condition', ua: 'в доброму стані', example: 'Leather sofa in good condition.' },
          { en: 'original box', ua: 'оригінальна коробка', example: 'New walking boots in original box.' },
          { en: 'collection only', ua: 'лише самовивіз', example: 'Free piano. Collection only.' }
        ]
      }
    ]
  }
  ,
  {
    level: 'B1+',
    lesson: '1B',
    title: 'B1+ · 1B Less is more?',
    parts: [
      {
        title: 'Особисті вподобання (personal preferences)',
        words: [
          { en: 'ideal', ua: 'ідеальний, саме те, що треба', example: 'A small flat is ideal for a student.' },
          { en: 'dream job', ua: 'робота мрії', example: 'Being a travel writer would be my dream job.' },
          { en: 'appreciate', ua: 'цінувати, бути вдячним за', example: 'I really appreciate quiet mornings with a cup of coffee.' },
          { en: 'do without', ua: 'обходитися без', example: 'I could easily do without a TV, but not without my books.' },
          { en: 'give pleasure', ua: 'приносити задоволення, радувати', example: 'Old photos always give pleasure to my grandparents.' },
          { en: 'tastes', ua: 'смаки, вподобання', example: 'My sister and I have very different tastes in music.' },
          { en: 'not for me', ua: 'не для мене, мені не підходить', example: 'Camping in the rain? Sorry, it\'s not for me.' },
          { en: 'not a big fan of', ua: 'не великий шанувальник, не дуже люблю', example: 'I\'m not a big fan of crowded shopping centres.' }
        ]
      },
      {
        title: 'Мінімалізм vs. максималізм (зі статті)',
        words: [
          { en: 'minimalism', ua: 'мінімалізм', example: 'For Zuleya, minimalism is a way of life.' },
          { en: 'maximalism', ua: 'максималізм (багато кольорів і речей)', example: 'Richard\'s love of maximalism started on a trip to Mozambique.' },
          { en: 'possessions', ua: 'речі, майно', example: 'We moved to a smaller flat, so we sold half of our possessions.' },
          { en: 'stuff', ua: 'речі, мотлох (розм.)', example: 'My garage is full of old stuff I never use.' },
          { en: 'useless', ua: 'непотрібний, марний', example: 'Stop buying useless things just because they\'re cheap!' },
          { en: 'treasures', ua: 'скарби, дорогі серцю речі', example: 'Her shelves are full of little treasures from her travels.' },
          { en: 'elegant', ua: 'елегантний, витончений', example: 'The hotel room was simple but elegant.' },
          { en: 'crowded', ua: 'переповнений, тісний', example: 'The living room felt crowded with all that furniture.' },
          { en: 'store', ua: 'зберігати', example: 'Where do you store your winter clothes in summer?' },
          { en: 'shelves', ua: 'полиці', example: 'We put up shelves to make the room look bigger.' },
          { en: 'patterns', ua: 'візерунки', example: 'I love bright colours and bold patterns on cushions.' },
          { en: 'bring back memories', ua: 'навівати спогади', example: 'These shells bring back memories of our holiday in Greece.' }
        ]
      },
      {
        title: 'Дієслова з прийменниками + -ing (verb patterns)',
        words: [
          { en: 'succeed in', ua: 'досягти успіху в, зуміти', example: 'I hope you succeed in finding a good job.' },
          { en: 'believe in', ua: 'вірити в', example: 'I believe in giving everyone a second chance.' },
          { en: 'look forward to', ua: 'з нетерпінням чекати', example: 'I look forward to seeing you next week!' },
          { en: 'concentrate on', ua: 'зосередитися на', example: 'Turn off your phone and concentrate on finishing your homework.' },
          { en: 'dream about', ua: 'мріяти про', example: 'I often dream about living by the sea.' },
          { en: 'care about', ua: 'дбати про, перейматися', example: 'Young people really care about protecting the planet.' },
          { en: 'apologise for', ua: 'вибачатися за', example: 'He didn\'t even apologise for breaking my cup.' },
          { en: 'think about', ua: 'думати про (щоб зробити)', example: 'I sometimes think about moving abroad.' },
          { en: 'struggle with', ua: 'мати труднощі з', example: 'Many students struggle with getting up early.' },
          { en: 'give up', ua: 'кинути (звичку), припинити', example: 'My dad decided to give up smoking last year.' },
          { en: 'put off', ua: 'відкладати (на потім)', example: 'Don\'t put off cleaning your room until the weekend.' },
          { en: 'carry on', ua: 'продовжувати', example: 'They decided to carry on walking even though it was raining.' },
          { en: 'turn out', ua: 'виявитися', example: 'Cheap hotels sometimes turn out to be really nice.' },
          { en: 'go on to', ua: 'згодом (досягти, стати)', example: 'Many child actors go on to become directors.' },
          { en: 'grow up', ua: 'вирости, дорослішати', example: 'Kids who grow up reading books usually write well.' }
        ]
      }
    ]
  },
  {
    level: 'B1',
    lesson: '1C',
    title: 'B1 · 1C Let\'s talk!',
    parts: [
      {
        title: 'Теми для розмови (conversation topics)',
        words: [
          { en: 'small talk', ua: 'світська бесіда, легка розмова', example: 'It isn\'t always easy to make small talk with people you don\'t know.' },
          { en: 'stranger', ua: 'незнайомець, незнайома людина', example: 'Talking to a stranger can make you feel happier.' },
          { en: 'the weather', ua: 'погода', example: 'One thing we all have in common is the weather.' },
          { en: 'the news', ua: 'новини', example: 'You might want to avoid talking about the news because it is often sad.' },
          { en: 'politics', ua: 'політика', example: 'It\'s best not to discuss politics with someone you\'ve just met.' },
          { en: 'clothes and fashion', ua: 'одяг і мода', example: 'She loves talking about clothes and fashion.' },
          { en: 'food and eating out', ua: 'їжа і походи в ресторани', example: 'Food and eating out is a great topic — everyone has an opinion.' },
          { en: 'free-time activities', ua: 'заняття у вільний час', example: 'What free-time activities do you enjoy?' },
          { en: 'hobbies', ua: 'хобі, захоплення', example: 'Astrid tells me your hobbies are painting and reading.' },
          { en: 'holiday experiences', ua: 'враження з відпустки, подорожі', example: 'He told me about his holiday experiences in Corfu.' },
          { en: 'event', ua: 'подія, захід', example: 'It\'s a big music event — are you going?' },
          { en: 'work or studies', ua: 'робота або навчання', example: 'Ask people about their work or studies — most of us have a lot to say.' },
          { en: 'have in common', ua: 'мати спільне', example: 'Strangers often have in common more than they think.' },
          { en: 'start an argument', ua: 'почати сварку, суперечку', example: 'Talking about politics might start an argument.' },
          { en: 'bring in', ua: 'додати (тему) в розмову', example: 'You can bring in a new topic if the conversation stops.' }
        ]
      },
      {
        title: 'Фрази: почати, підтримати, закінчити розмову',
        words: [
          { en: 'Is anyone sitting here?', ua: 'Тут хтось сидить?', example: 'Excuse me, is anyone sitting here?' },
          { en: 'Do you mind if', ua: 'Ви не проти, якщо…', example: 'Do you mind if I charge my phone here?' },
          { en: 'Is this your first time', ua: 'Ви тут уперше?', example: 'Is this your first time at this festival?' },
          { en: 'by the way', ua: 'до речі', example: 'I\'m Matt, by the way.' },
          { en: 'isn\'t it', ua: 'чи не так? (розділове питання)', example: 'It\'s a lovely morning, isn\'t it?' },
          { en: 'Did you hear about', ua: 'Ти чув(ла) про…?', example: 'Did you hear about the fire in town?' },
          { en: 'Go ahead', ua: 'Будь ласка, прошу (дозвіл)', example: 'No, go ahead — nobody is sitting here.' },
          { en: 'Not at all', ua: 'Зовсім ні, анітрохи (не проти)', example: 'Do you mind if I open the window? — Not at all.' },
          { en: 'Help yourself', ua: 'Пригощайтеся, беріть', example: 'There\'s coffee in the kitchen. Help yourself.' },
          { en: 'Be my guest', ua: 'Будь ласка, прошу (будь моїм гостем)', example: 'Can I use this chair? — Sure, be my guest.' },
          { en: 'No problem', ua: 'Без проблем', example: 'Thanks for your help! — No problem.' },
          { en: 'How about you', ua: 'А ви? А ти?', example: 'I go every year. How about you?' },
          { en: 'I\'ve got to go', ua: 'Мені треба йти', example: 'Sorry, but I\'ve got to go. My bus is here.' },
          { en: 'Nice talking to you', ua: 'Приємно було поговорити', example: 'Oh, that\'s my train. Nice talking to you!' },
          { en: 'Have fun', ua: 'Гарно провести час!', example: 'Are you going to the concert tonight? Have fun!' },
          { en: 'Safe journey home', ua: 'Щасливої дороги додому', example: 'Bye, and safe journey home!' }
        ]
      }
    ]
  }
  ,
  {
    level: 'B1+',
    lesson: '1C',
    title: 'B1+ · 1C Don\'t forget to …',
    parts: [
      {
        title: 'Фразові дієслова: хатні справи (housework)',
        words: [
          { en: 'throw out', ua: 'викинути', example: 'Can you throw out the old milk? It smells bad.' },
          { en: 'take out', ua: 'винести (сміття)', example: 'It\'s your turn to take out the rubbish.' },
          { en: 'tidy up', ua: 'прибрати, навести лад', example: 'Let\'s tidy up the kitchen before Mum gets home.' },
          { en: 'hang up', ua: 'повісити (одяг); покласти слухавку', example: 'Please hang up your coat in the hall.' },
          { en: 'pick up', ua: 'забрати; купити дорогою', example: 'Could you pick up some bread on your way home?' },
          { en: 'turn up', ua: 'зробити гучніше/сильніше (опалення, музику)', example: 'It\'s freezing! Can I turn up the heating?' },
          { en: 'turn down', ua: 'зробити тихіше/слабше', example: 'Please turn down the music — the baby is sleeping.' },
          { en: 'go over', ua: 'пояснити ще раз, переглянути', example: 'Let\'s go over the instructions one more time.' },
          { en: 'lock up', ua: 'замкнути (все, перед виходом)', example: 'Don\'t forget to lock up when you leave.' },
          { en: 'clear up', ua: 'прибрати (після чогось)', example: 'Can you stay behind and help me clear up after the party?' },
          { en: 'put away', ua: 'покласти на місце, прибрати', example: 'Put away your toys before dinner, please.' },
          { en: 'sweep the floor', ua: 'підмітати підлогу', example: 'I need to sweep the floor — there are crumbs everywhere.' },
          { en: 'set the alarm', ua: 'поставити сигналізацію / будильник', example: 'Remember to set the alarm before you go to bed.' },
          { en: 'pack', ua: 'пакувати (речі)', example: 'I always pack my suitcase the night before a trip.' },
          { en: 'rubbish', ua: 'сміття', example: 'The bin is full of rubbish again.' }
        ]
      },
      {
        title: 'Телефонне повідомлення (phone messages)',
        words: [
          { en: 'you\'ve reached', ua: 'ви зателефонували до …', example: 'Hi, you\'ve reached Olena. Please leave a message.' },
          { en: 'leave a message', ua: 'залишити повідомлення', example: 'She didn\'t answer, so I decided to leave a message.' },
          { en: 'take your call', ua: 'відповісти на ваш дзвінок', example: 'Sorry, I can\'t take your call right now.' },
          { en: 'get back to', ua: 'передзвонити, відповісти пізніше', example: 'I\'ll get back to you as soon as I can.' },
          { en: 'call back', ua: 'передзвонити', example: 'Could you call back after six?' },
          { en: 'reach', ua: 'зв\'язатися (з кимось)', example: 'You can reach me on this number all day.' },
          { en: 'calling about', ua: 'телефоную щодо …', example: 'Hi, this is Max. I\'m calling about the flat.' },
          { en: 'ringing to', ua: 'телефоную, щоб …', example: 'I was ringing to find out if you\'re free on Friday.' },
          { en: 'do me a favour', ua: 'зробити мені послугу', example: 'Could you do me a favour and feed my cat?' }
        ]
      },
      {
        title: 'Ввічливі прохання (polite requests)',
        words: [
          { en: 'Could you', ua: 'Чи могли б ви …?', example: 'Could you send me the address, please?' },
          { en: 'Would you', ua: 'Чи не могли б ви …? (прохання)', example: 'Would you close the window, please?' },
          { en: 'Do you think you could', ua: 'Як думаєш, ти б міг …?', example: 'Do you think you could help me with my bags?' },
          { en: 'I wonder if you could', ua: 'Цікаво, чи не могли б ви …', example: 'I wonder if you could check my essay.' },
          { en: 'would mind', ua: 'чи не заперечували б ви … (+ -ing)', example: 'I wonder if you would mind waiting a few minutes.' }
        ]
      }
    ]
  }
  ,
  {
    level: 'A2',
    lesson: '7D',
    title: 'A2 · 7D Skills',
    parts: [
      {
        title: 'Вміння (skills)',
        words: [
          { en: 'cook', ua: 'готувати (їжу)', example: 'Can you cook? Yes, I can, but not very well.' },
          { en: 'dance salsa', ua: 'танцювати сальсу', example: 'My sister can dance salsa really well.' },
          { en: 'drive', ua: 'водити машину', example: 'I learnt to drive when I was seventeen.' },
          { en: 'paint', ua: 'малювати фарбами', example: 'Three people want to learn to draw and paint.' },
          { en: 'draw', ua: 'малювати (олівцем)', example: 'My son can draw animals very well.' },
          { en: 'make good videos', ua: 'знімати гарні відео', example: 'Two people said they can make good videos.' },
          { en: 'play chess', ua: 'грати в шахи', example: 'One person wants to learn to play chess.' },
          { en: 'speak another language', ua: 'розмовляти іншою мовою', example: 'Can you speak another language?' },
          { en: 'play the guitar', ua: 'грати на гітарі', example: 'I\'m trying to learn to play the guitar as a hobby.' },
          { en: 'sing', ua: 'співати', example: 'Two people can sing and they often act in the local theatre.' },
          { en: 'photography', ua: 'фотографія (вміння фотографувати)', example: 'I would like to learn more about photography.' },
          { en: 'music production', ua: 'створення музики, музичний продакшн', example: 'I plan to do a course in music production.' }
        ]
      },
      {
        title: 'Дієслова + to (verbs + to infinitive)',
        words: [
          { en: 'want to', ua: 'хотіти (щось зробити)', example: 'Do you want to come shopping with me?' },
          { en: 'need to', ua: 'треба, потрібно (щось зробити)', example: 'Can you wait a minute? I need to call Sam.' },
          { en: 'decide to', ua: 'вирішити (щось зробити)', example: 'When did Joe decide to become a pilot?' },
          { en: 'plan to', ua: 'планувати (щось зробити)', example: 'I plan to use English at work.' },
          { en: 'learn to', ua: 'навчитися (щось робити)', example: 'I want to learn to cook Thai food.' },
          { en: 'would like to', ua: 'хотів би, хотіла б', example: 'One person would like to learn to cook Thai food.' },
          { en: 'would love to', ua: 'дуже хотів би, з радістю', example: 'One person would love to learn to dance the tango!' },
          { en: 'would hate to', ua: 'дуже не хотів би', example: 'I would hate to be a doctor.' }
        ]
      },
      {
        title: 'Слова з уроку (study and work)',
        words: [
          { en: 'skill', ua: 'вміння, навичка', example: 'What skills would you like to learn?' },
          { en: 'hobby', ua: 'хобі', example: 'I am trying to learn the guitar as a hobby.' },
          { en: 'course', ua: 'курс (навчання)', example: 'I plan to do a course in music production.' },
          { en: 'future', ua: 'майбутнє', example: 'It\'s really important for the future of my business.' },
          { en: 'designer', ua: 'дизайнер', example: 'I work for a website as a designer.' },
          { en: 'survey', ua: 'опитування', example: 'We did a survey about skills in our class.' },
          { en: 'summary', ua: 'короткий підсумок', example: 'Write a summary of the answers.' },
          { en: 'surprising', ua: 'дивовижний, несподіваний', example: 'Their answers were surprising.' },
          { en: 'foreign language', ua: 'іноземна мова', example: 'I\'d like to learn a foreign language.' },
          { en: 'give presentations', ua: 'робити презентації', example: 'I often give presentations in English at work.' }
        ]
      }
    ]
  }
  ,
  {
    level: 'B1+',
    lesson: '1D',
    title: 'B1+ · 1D Your gadgets',
    parts: [
      {
        title: 'Гаджети (gadgets)',
        words: [
          { en: 'gadget', ua: 'гаджет, пристрій', example: 'My favourite gadget is my e-book reader.' },
          { en: 'coffee maker', ua: 'кавоварка', example: 'The first thing I use in the morning is my coffee maker.' },
          { en: 'gaming console', ua: 'ігрова приставка', example: 'My brother spends every evening on his gaming console.' },
          { en: 'smart speaker', ua: 'розумна колонка', example: 'I ask my smart speaker about the weather every morning.' },
          { en: 'smartwatch', ua: 'смарт-годинник', example: 'My smartwatch counts my steps.' },
          { en: 'VR headset', ua: 'VR-окуляри, шолом віртуальної реальності', example: 'I tried a VR headset and felt a bit sick.' },
          { en: 'headphones', ua: 'навушники', example: 'I can\'t go to the gym without my headphones.' },
          { en: 'laptop', ua: 'ноутбук', example: 'I do all my work on my laptop.' },
          { en: 'invented', ua: 'винайдений; винайшли', example: 'The first smartphone was invented in the 1990s.' },
          { en: 'at the push of a button', ua: 'одним натисканням кнопки', example: 'You can order food at the push of a button.' }
        ]
      },
      {
        title: 'Технології та екранний час',
        words: [
          { en: 'technophile', ua: 'технофіл, любитель технологій', example: 'He\'s a real technophile — he buys every new phone.' },
          { en: 'technophobe', ua: 'технофоб, той, хто не любить технології', example: 'My grandad is a technophobe and still uses an old radio.' },
          { en: 'up-to-date', ua: 'сучасний, в курсі новинок', example: 'I try to keep my apps up-to-date.' },
          { en: 'a waste of money', ua: 'марна трата грошей', example: 'I think a smartwatch is a waste of money.' },
          { en: 'screen time', ua: 'час перед екраном', example: 'Children\'s screen time should be limited.' },
          { en: 'face-to-face', ua: 'наживо, віч-на-віч', example: 'I prefer talking face-to-face, not by text.' },
          { en: 'addicted to', ua: 'залежний від', example: 'Some teenagers are addicted to social media.' },
          { en: 'rely on', ua: 'покладатися на, залежати від', example: 'We rely on technology far too much these days.' },
          { en: 'live without', ua: 'жити без', example: 'I couldn\'t live without my phone.' },
          { en: 'digital detox', ua: 'цифровий детокс (перерва від гаджетів)', example: 'I did a digital detox for a whole weekend.' },
          { en: 'distracted', ua: 'відволікається, неуважний', example: 'I get distracted by notifications when I study.' },
          { en: 'anxious', ua: 'тривожний, неспокійний', example: 'I feel anxious when my phone battery is low.' }
        ]
      },
      {
        title: 'Граматика й ключові фрази',
        words: [
          { en: 'except for', ua: 'крім, за винятком', example: 'I could live without all my gadgets except for my laptop.' },
          { en: 'apart from', ua: 'окрім, крім', example: 'Apart from my phone, I don\'t really need any gadgets.' },
          { en: 'even', ua: 'навіть', example: 'I use my phone all the time — I even use it in the shower!' },
          { en: 'not even', ua: 'навіть не', example: 'Not even my dad knows how to fix it.' },
          { en: 'I could easily live without', ua: 'я легко прожив би без', example: 'I could easily live without a TV.' },
          { en: 'In my honest opinion', ua: 'чесно кажучи, на мою думку', example: 'In my honest opinion, VR headsets are a bit boring.' },
          { en: 'Are you sure', ua: 'Ти впевнений?', example: 'Really? Are you sure that\'s a good idea?' }
        ]
      }
    ]
  },
  {
    level: 'B2',
    lesson: '3D',
    title: 'B2 · 3D Music lover?',
    parts: [
      {
        title: 'Музичні жанри (types of music)',
        words: [
          { en: 'classical', ua: 'класична (музика)', example: 'My grandad listens to classical music every evening.' },
          { en: 'contemporary R&B', ua: 'сучасний R&B, ритм-енд-блюз', example: 'She sings contemporary R&B with a lot of soul.' },
          { en: 'film scores', ua: 'музика до фільмів, саундтреки', example: 'I love film scores — they make me feel like I\'m in a movie.' },
          { en: 'folk', ua: 'фолк, народна музика', example: 'In the Carpathians you can hear traditional folk music.' },
          { en: 'hip hop', ua: 'хіп-хоп', example: 'My younger brother only listens to hip hop.' },
          { en: 'jazz', ua: 'джаз', example: 'Some people find jazz confusing because there are no clear tunes.' },
          { en: 'opera', ua: 'опера', example: 'I can\'t stand opera, but I do like classical music.' },
          { en: 'rap', ua: 'реп', example: 'I listen to rap while I\'m doing exercise.' },
          { en: 'rock', ua: 'рок', example: 'I like rock because of the guitars and drums.' },
          { en: 'soul', ua: 'соул', example: 'Soul music always puts me in a good mood.' }
        ]
      },
      {
        title: 'Музика й концерти (music and gigs)',
        words: [
          { en: 'gig', ua: 'концерт, виступ (неформально)', example: 'We went to a small gig in a bar last Friday.' },
          { en: 'act', ua: 'виконавець, гурт (на концерті)', example: 'Who was the last act you saw live?' },
          { en: 'live', ua: 'наживо', example: 'I\'d love to see Okean Elzy live one day.' },
          { en: 'venue', ua: 'місце проведення (концерту)', example: 'The venue was too small for so many people.' },
          { en: 'lyrics', ua: 'слова пісні, текст', example: 'I like the lyrics and the beat behind the music.' },
          { en: 'beat', ua: 'ритм, біт', example: 'This song has a great beat for dancing.' },
          { en: 'tune', ua: 'мелодія', example: 'I can\'t stop humming this tune.' },
          { en: 'improvise', ua: 'імпровізувати', example: 'Jazz musicians often improvise while they are playing.' },
          { en: 'sing along', ua: 'підспівувати', example: 'I always sing along when I\'m listening in the car.' },
          { en: 'soundtrack to my life', ua: 'саундтрек мого життя (музика супроводжує все життя)', example: 'Music is the soundtrack to my life.' },
          { en: 'background music', ua: 'фонова музика', example: 'I put on some background music when I\'m cooking.' },
          { en: 'music tastes', ua: 'музичні смаки', example: 'My music tastes have changed a lot since I was a teenager.' },
          { en: 'play an instrument', ua: 'грати на музичному інструменті', example: 'Can you play an instrument?' }
        ]
      },
      {
        title: 'Як сказати, що подобається (key phrases)',
        words: [
          { en: 'I absolutely love', ua: 'я просто обожнюю', example: 'I absolutely love old rock songs from the 70s.' },
          { en: 'I\'m really into', ua: 'я дуже захоплююся', example: 'I\'m really into hip hop at the moment.' },
          { en: 'I\'m a big fan of', ua: 'я великий шанувальник', example: 'I\'m a big fan of Jamala.' },
          { en: 'I couldn\'t live without', ua: 'я не зміг(-ла) би жити без', example: 'I couldn\'t live without music in the morning.' },
          { en: 'I\'m not very keen on', ua: 'я не дуже люблю, мені не дуже до вподоби', example: 'I\'m not very keen on opera.' },
          { en: 'I can\'t stand', ua: 'я терпіти не можу', example: 'I can\'t stand loud music in cafés.' },
          { en: 'I do like', ua: 'а от … мені таки подобається (з наголосом)', example: 'I don\'t like rap, but I do like hip hop.' }
        ]
      },
      {
        title: 'Думка на форумі (forum comment)',
        words: [
          { en: 'One thing I know is that', ua: 'одне я знаю точно', example: 'One thing I know is that music connects people.' },
          { en: 'One thing is for certain', ua: 'одне можна сказати напевно', example: 'One thing is for certain, music brings us enjoyment.' },
          { en: 'I\'d say', ua: 'я б сказав(-ла)', example: 'I\'d say it\'s a luxury, not a necessity.' },
          { en: 'it\'s definitely not', ua: 'це точно не', example: 'Music is nice, but it\'s definitely not as important as food.' },
          { en: 'I do think', ua: 'я таки вважаю, я справді думаю', example: 'I don\'t play an instrument, but I do think music is important.' },
          { en: 'essential', ua: 'необхідний, дуже важливий', example: 'Music is essential for society.' },
          { en: 'improve our mood', ua: 'покращувати настрій', example: 'Music can improve our mood when we feel down.' }
        ]
      }
    ]
  }
  ,
  {
    level: 'A2',
    lesson: '5D',
    title: 'A2 · 5D How was your weekend?',
    parts: [
      {
        title: 'Прикметники (adjectives)',
        words: [
          { en: 'all right', ua: 'нормальний, нормально', example: 'My weekend was all right, thanks.' },
          { en: 'boring', ua: 'нудний', example: 'Saturdays are great, but Sundays are boring.' },
          { en: 'busy', ua: 'зайнятий; людний', example: 'It was very nice, a bit busy but good.' },
          { en: 'fun', ua: 'веселий, веселощі', example: 'It was a really fun weekend.' },
          { en: 'lovely', ua: 'чудовий, приємний', example: 'We had a lovely day at the beach.' },
          { en: 'crowded', ua: 'переповнений (людьми)', example: 'The place was a bit crowded and very loud.' },
          { en: 'loud', ua: 'гучний', example: 'The music was too loud.' },
          { en: 'amazing', ua: 'неймовірний', example: 'The band was really amazing.' },
          { en: 'excellent', ua: 'відмінний', example: 'You missed an excellent concert!' },
          { en: 'delicious', ua: 'смачний', example: 'The food at the Greek place is delicious.' },
          { en: 'tired', ua: 'втомлений', example: 'I\'m so tired after that long walk.' },
          { en: 'relaxed', ua: 'розслаблений', example: 'I feel really relaxed today.' }
        ]
      },
      {
        title: 'Модифікатори (modifiers)',
        words: [
          { en: 'very', ua: 'дуже', example: 'My weekend was very nice.' },
          { en: 'really', ua: 'справді, дуже', example: 'It was a really great weekend.' },
          { en: 'so', ua: 'такий, так (дуже)', example: 'I\'m so happy!' },
          { en: 'quite', ua: 'досить', example: 'It was quite good.' },
          { en: 'a bit', ua: 'трохи (з негативним)', example: 'It was a bit boring.' },
          { en: 'too', ua: 'занадто (проблема)', example: 'This city is too noisy. I can\'t sleep.' }
        ]
      },
      {
        title: 'Що ми робимо на вихідних (weekend activities)',
        words: [
          { en: 'go for a walk', ua: 'піти на прогулянку', example: 'On Saturday I want to go for a walk in the park.' },
          { en: 'spend time with', ua: 'проводити час з', example: 'I spend time with my family at the weekend.' },
          { en: 'take the dog for a walk', ua: 'вигулювати собаку', example: 'Every morning I take the dog for a walk.' },
          { en: 'go to a museum', ua: 'піти в музей', example: 'Let\'s go to a museum on Saturday.' },
          { en: 'stay at home', ua: 'залишатися вдома', example: 'I usually stay at home on Sundays.' },
          { en: 'meet a friend for coffee', ua: 'зустрітися з другом на каву', example: 'I want to meet a friend for coffee tomorrow.' },
          { en: 'go to a party', ua: 'піти на вечірку', example: 'I want to go to a party on Saturday.' },
          { en: 'have fun', ua: 'веселитися, гарно провести час', example: 'I always have fun with my cousins.' },
          { en: 'Nothing special', ua: 'Нічого особливого', example: 'What did you do? Nothing special.' },
          { en: 'after midnight', ua: 'після півночі', example: 'We got home after midnight.' }
        ]
      }
    ]
  }
  ,
  {
    level: 'A2',
    lesson: '4B',
    title: 'A2 · 4B What\'s in a number?',
    parts: [
      {
        title: 'Кількість (amounts)',
        words: [
          { en: 'exactly', ua: 'рівно, точно', example: 'There were exactly twelve people in class.' },
          { en: 'about', ua: 'приблизно, близько', example: 'It\'s about one kilometre from here to my home.' },
          { en: 'nearly', ua: 'майже', example: 'I have nearly 200 Instagram followers.' },
          { en: 'almost', ua: 'майже', example: 'My phone is almost two years old.' },
          { en: 'just under', ua: 'трохи менше ніж', example: '99 is just under a hundred.' },
          { en: 'just over', ua: 'трохи більше ніж', example: 'I know just over 100 English words.' },
          { en: 'under', ua: 'менше ніж', example: 'A five-minute shower uses under 100 litres of water.' },
          { en: 'over', ua: 'понад, більше ніж', example: 'Today over 5 billion people have a phone.' },
          { en: 'average', ua: 'середній, пересічний', example: 'The average person takes about 7,500 steps a day.' },
          { en: 'per', ua: 'на (кожен), за', example: 'They eat 350 slices of pizza per second!' }
        ]
      },
      {
        title: 'Числа (numbers)',
        words: [
          { en: 'a hundred', ua: 'сто', example: 'A bath uses about a hundred litres of water.' },
          { en: 'a thousand', ua: 'тисяча', example: '998 is just under a thousand.' },
          { en: 'a million', ua: 'мільйон', example: 'Over a million people live in this city.' },
          { en: 'a billion', ua: 'мільярд', example: 'There are about a billion bicycles in the world.' },
          { en: 'point', ua: 'кома (у десяткових числах)', example: 'Americans eat ten point four kilograms of pizza a year.' },
          { en: 'a quarter', ua: 'чверть', example: 'The Sahara Desert covers over a quarter of Africa.' },
          { en: 'half', ua: 'половина', example: 'I walked for an hour and a half.' },
          { en: 'litre', ua: 'літр', example: 'To make a car uses 148,000 litres of water.' },
          { en: 'kilogram', ua: 'кілограм', example: 'She eats about one kilogram of fruit a week.' },
          { en: 'kilometre', ua: 'кілометр', example: 'It\'s ten kilometres from the city centre to the airport.' },
          { en: 'steps', ua: 'кроки', example: 'I usually take about 7,500 steps a day.' },
          { en: 'lifetime', ua: '(усе) життя', example: 'An average person drinks 75,900 cups of tea in their lifetime!' }
        ]
      },
      {
        title: 'Питання з How (how + adjective)',
        words: [
          { en: 'How much', ua: 'Скільки (незлічуване; ціна)?', example: 'How much water do we use to make a pair of jeans?' },
          { en: 'How many', ua: 'Скільки (злічуване)?', example: 'How many hours do you usually sleep?' },
          { en: 'How old', ua: 'Скільки років?', example: 'How old is your son now?' },
          { en: 'How tall', ua: 'Якого зросту? Яка висота?', example: 'How tall is the Eiffel Tower?' },
          { en: 'How far', ua: 'Як далеко?', example: 'How far is it from the station to your house?' },
          { en: 'How long', ua: 'Як довго? Скільки часу?', example: 'How long do you wait at a traffic light?' },
          { en: 'How big', ua: 'Наскільки великий?', example: 'How big is your car?' },
          { en: 'How high', ua: 'Яка висота?', example: 'How high is that building?' },
          { en: 'Not much', ua: 'Небагато (незлічуване)', example: 'How much money do we need? Not much.' },
          { en: 'Not many', ua: 'Небагато (злічуване)', example: 'How many people were there? Not many.' }
        ]
      }
    ]
  }
  ,
  {
    level: 'A2',
    lesson: '7C',
    title: 'A2 · 7C Phone for information',
    parts: [
      {
        title: 'Телефонуємо (phoning)',
        words: [
          { en: 'call', ua: 'дзвонити, телефонувати', example: 'I need to call the leisure centre.' },
          { en: 'phone', ua: 'телефонувати', example: 'I need to phone the bank, but I can\'t find the number.' },
          { en: 'ring', ua: 'дзвонити (брит.)', example: 'I\'ll ring you tomorrow.' },
          { en: 'call back', ua: 'передзвонити', example: 'She\'s busy now. Can you call back later?' },
          { en: 'mobile', ua: 'мобільний телефон', example: 'Call me on my mobile.' },
          { en: 'smartphone', ua: 'смартфон', example: 'I bought a new smartphone because my other one stopped working.' },
          { en: 'landline', ua: 'стаціонарний телефон', example: 'The sound is really bad. Can you call me on the landline?' },
          { en: 'hold on', ua: 'зачекати (на лінії)', example: 'Could you hold on a minute?' },
          { en: 'leave a message', ua: 'залишити повідомлення', example: 'Please leave a message after the tone.' },
          { en: 'send', ua: 'надіслати', example: 'Just send a message to 9813 for more information.' },
          { en: 'delete', ua: 'видалити', example: 'Sorry, I deleted your last message by mistake.' },
          { en: 'voicemail', ua: 'голосова пошта', example: 'I almost never leave messages on voicemail.' },
          { en: 'double', ua: 'дві однакові цифри поспіль', example: 'My number is six nine three oh double two.' },
          { en: 'oh', ua: 'нуль (у номері телефону)', example: 'It\'s oh nine seven, four five six.' }
        ]
      },
      {
        title: 'Місця (places)',
        words: [
          { en: 'leisure centre', ua: 'спортивно-розважальний центр', example: 'The leisure centre opens at 7 a.m.' },
          { en: 'ticket office', ua: 'каса', example: 'You can buy tickets online or at the ticket office.' },
          { en: 'hairdresser\'s', ua: 'перукарня', example: 'I need to call the hairdresser\'s to book a time.' },
          { en: 'spa', ua: 'спа', example: 'Do I need to book the spa before I come?' },
          { en: 'gym', ua: 'спортзал', example: 'The gym is open from six in the morning.' },
          { en: 'repair company', ua: 'ремонтна компанія', example: 'My washing machine stopped working, so I phoned a repair company.' }
        ]
      },
      {
        title: 'Фрази для дзвінка',
        words: [
          { en: 'How can I help', ua: 'Чим можу допомогти?', example: 'Hello, this is the leisure centre. How can I help you?' },
          { en: 'You\'re speaking to', ua: 'З вами говорить…', example: 'You\'re speaking to Simon.' },
          { en: 'I\'m calling about', ua: 'Я телефоную щодо…', example: 'I\'m calling about the swimming classes.' },
          { en: 'Could you tell me', ua: 'Чи не могли б ви сказати…', example: 'Could you tell me the opening times?' },
          { en: 'Just a moment', ua: 'Хвилинку', example: 'Just a moment, please.' },
          { en: 'Let me check', ua: 'Дайте перевірю', example: 'Three and six. Let me check.' },
          { en: 'Did you say', ua: 'Ви сказали…?', example: 'Did you say 9.30?' },
          { en: 'Sorry about that', ua: 'Вибачте за це', example: 'Sorry about that. Yes, we have some tickets.' },
          { en: 'Thank you for waiting', ua: 'Дякую, що зачекали', example: 'Hello? Thank you for waiting.' },
          { en: 'anything else', ua: 'ще щось', example: 'Can I help you with anything else?' },
          { en: 'that\'s all', ua: 'це все', example: 'No, that\'s all. Thank you for your help.' }
        ]
      }
    ]
  }
  ,
  {
    level: 'B1',
    lesson: '1D',
    title: 'B1 · 1D Lifestyle',
    parts: [
      {
        title: 'Прикметники про спосіб життя',
        words: [
          { en: 'lifestyle', ua: 'спосіб життя', example: 'How would you describe your lifestyle?' },
          { en: 'busy', ua: 'зайнятий, насичений', example: 'My lifestyle is pretty busy — I work and study.' },
          { en: 'relaxed', ua: 'спокійний, розслаблений', example: 'I have a relaxed lifestyle because I work from home.' },
          { en: 'quiet', ua: 'тихий, спокійний', example: 'I live a quiet life in a small village.' },
          { en: 'social', ua: 'компанійський, соціальний', example: 'My life is very social — I see friends every evening.' },
          { en: 'normal', ua: 'звичайний', example: 'I would describe my lifestyle as quite normal.' },
          { en: 'alternative', ua: 'альтернативний, нетиповий', example: 'They live an alternative lifestyle in a tiny house.' },
          { en: 'healthy', ua: 'здоровий', example: 'I have a fairly healthy breakfast.' },
          { en: 'unhealthy', ua: 'нездоровий', example: 'Eating takeaways every day is unhealthy.' },
          { en: 'comfortable', ua: 'комфортний, заможний', example: 'I guess my life is fairly comfortable.' },
          { en: 'conservative', ua: 'консервативний, традиційний', example: 'My lifestyle is relatively normal and conservative.' },
          { en: 'productive', ua: 'продуктивний', example: 'I\'d like to be a bit more productive with my days.' },
          { en: 'easy-going', ua: 'невимушений, легкий у спілкуванні', example: 'She\'s quite an easy-going person.' }
        ]
      },
      {
        title: 'Модифікатори',
        words: [
          { en: 'quite', ua: 'досить, доволі', example: 'My flat is quite small.' },
          { en: 'pretty', ua: 'досить, доволі (розмовне)', example: 'My life is pretty good at the moment.' },
          { en: 'fairly', ua: 'досить, порівняно', example: 'He is fairly happy with his lifestyle.' },
          { en: 'relatively', ua: 'відносно', example: 'This area is relatively cheap to live in.' },
          { en: 'reasonably', ua: 'достатньо, помірно', example: 'It\'s reasonably cheap to live in an area like this.' },
          { en: 'a bit more', ua: 'трохи більше', example: 'I\'d like to travel a bit more.' },
          { en: 'a lot less', ua: 'набагато менше', example: 'She\'d like to spend a lot less.' }
        ]
      },
      {
        title: 'Звичайний день',
        words: [
          { en: 'goes off', ua: 'дзвонить (про будильник)', example: 'On a typical day, my alarm goes off at 6 a.m.' },
          { en: 'cycle to work', ua: 'їздити на роботу велосипедом', example: 'I cycle to work — it takes about twenty minutes.' },
          { en: 'switch on', ua: 'вмикати', example: 'At work, the first thing I do is switch on my computer.' },
          { en: 'meet up with', ua: 'зустрічатися з', example: 'After work I like to meet up with friends for dinner.' },
          { en: 'go out', ua: 'кудись піти, розважитися', example: 'On Friday evenings we usually go out.' },
          { en: 'time to myself', ua: 'час для себе', example: 'I\'d like to have a bit more time to myself.' },
          { en: 'looking after', ua: 'доглядати', example: 'I spend a lot of time looking after my family.' },
          { en: 'part-time', ua: 'неповний робочий день', example: 'I\'d like to get a part-time job.' },
          { en: 'explore', ua: 'досліджувати', example: 'I would like to explore the country a bit more.' },
          { en: 'takeaways', ua: 'їжа на винос', example: 'We eat too many takeaways.' }
        ]
      }
    ]
  }
  ,
  {
    level: 'B1',
    lesson: '3A',
    title: 'B1 · 3A Facts and figures',
    parts: [
      {
        title: 'Знання (knowledge)',
        words: [
          { en: 'general knowledge', ua: 'загальні знання, ерудиція', example: 'My general knowledge is fine, although I don\'t know much about sport.' },
          { en: 'memory', ua: 'пам\'ять', example: 'I have a good memory, so I remember what I\'ve read about.' },
          { en: 'mind', ua: 'розум', example: 'I love to solve problems. I think my mind works that way.' },
          { en: 'data', ua: 'дані', example: 'At work, I need to understand data.' },
          { en: 'solve', ua: 'розв\'язати, вирішити', example: 'I love to do quizzes and solve problems.' },
          { en: 'note down', ua: 'записати', example: 'I note down new information.' },
          { en: 'revise', ua: 'повторювати (перед іспитом)', example: 'I use my notes to revise for exams.' },
          { en: 'option', ua: 'варіант', example: 'With multiple-choice exams, I try to choose the best option.' },
          { en: 'guess', ua: 'вгадувати, відповідати навмання', example: 'If I don\'t know the answer, I just guess!' },
          { en: 'score', ua: 'рахунок, бали', example: 'Even if I get a good score, I forget everything afterwards.' },
          { en: 'quiz', ua: 'вікторина', example: 'Do you enjoy watching quiz shows?' }
        ]
      },
      {
        title: 'Дієслова та іменники',
        words: [
          { en: 'knowledge', ua: 'знання (know — знати)', example: 'My knowledge of geography is terrible.' },
          { en: 'revision', ua: 'повторення (revise — повторювати)', example: 'I\'ve got an exam tomorrow, so I need to do some revision tonight.' },
          { en: 'inform', ua: 'повідомляти, інформувати (information — інформація)', example: 'We are sorry to inform you that this flight has been cancelled.' },
          { en: 'preparation', ua: 'підготовка (prepare — готувати)', example: 'This is a lovely dish, but it takes a lot of preparation!' },
          { en: 'solution', ua: 'рішення (solve — вирішити)', example: 'I\'m not sure how we can find a solution to this problem.' },
          { en: 'understanding', ua: 'розуміння (understand — розуміти)', example: 'Thank you for your patience and understanding.' },
          { en: 'memorise', ua: 'запам\'ятовувати, вивчити напам\'ять (memory — пам\'ять)', example: 'It took me ages to memorise the whole poem.' }
        ]
      },
      {
        title: 'Фрази для розмови та листа',
        words: [
          { en: 'By the way', ua: 'до речі', example: 'By the way, there are about fifty types of fish that can live out of water.' },
          { en: 'Moving on', ua: 'переходимо далі', example: 'Moving on to the next one…' },
          { en: 'That reminds me', ua: 'це мені нагадало', example: 'That reminds me: I think I have a Sherlock Holmes book at home.' },
          { en: 'off-topic', ua: 'не по темі', example: 'This is completely off-topic, but have you seen Tom?' },
          { en: 'I am writing to', ua: 'я пишу, щоб… (офіційно)', example: 'I am writing to ask for some information about the course.' },
          { en: 'Could you tell me', ua: 'Чи не могли б ви сказати…', example: 'Could you tell me how much the course costs?' },
          { en: 'I would like to know', ua: 'Я хотів би дізнатися', example: 'I would like to know the type of work involved.' },
          { en: 'Yours faithfully', ua: 'З повагою (кінець офіційного листа)', example: 'Thank you for your attention. Yours faithfully, Andrea Boesman' }
        ]
      }
    ]
  }
  ,
  {
    level: 'B1',
    lesson: '5A',
    title: 'B1 · 5A Fake news',
    parts: [
      {
        title: 'Новини та соцмережі',
        words: [
          { en: 'publishes', ua: 'публікує', example: 'He invents news stories and publishes them online.' },
          { en: 'journalist', ua: 'журналіст', example: 'He isn\'t a journalist who writes articles for a newspaper.' },
          { en: 'find out', ua: 'дізнатися, з\'ясувати', example: 'Schenk is a man who likes to find out the truth.' },
          { en: 'posts', ua: 'викладає, публікує (в інтернеті)', example: 'He posts his story online and watches the likes begin.' },
          { en: 'headline', ua: 'заголовок', example: 'First, he writes a headline which will get attention.' },
          { en: 'fake news', ua: 'фейкові новини', example: 'The story is completely invented. It\'s fake news.' },
          { en: 'details', ua: 'подробиці, деталі', example: 'Then, he adds a few details.' },
          { en: 'blog post', ua: 'допис у блозі', example: 'Before long, he has written a blog post.' },
          { en: 'content', ua: 'контент, вміст', example: 'They were writing content that people wanted to read.' },
          { en: 'online', ua: 'в інтернеті, онлайн', example: 'I sometimes post my own ideas online.' },
          { en: 'going viral', ua: 'швидко поширюватися в мережі', example: 'The story that\'s currently going viral is completely invented.' },
          { en: 'shared', ua: 'поширений (share — ділитися, поширювати)', example: 'There\'s a news story which is being shared by lots of people.' },
          { en: 'fact-checking', ua: 'перевірка фактів', example: 'He does some fact-checking and goes to his website.' },
          { en: 'spreading', ua: 'поширення (spread — поширювати)', example: 'Schenk is often unable to stop a fake story from spreading.' }
        ]
      },
      {
        title: 'Відносні займенники',
        words: [
          { en: 'who', ua: 'який, яка (про людей)', example: 'He\'s the man who took my bag.' },
          { en: 'which', ua: 'який, що (про речі)', example: 'This is the bank card which she was looking for.' },
          { en: 'where', ua: 'де (про місця)', example: 'This is the building where we got married.' },
          { en: 'when', ua: 'коли (про час)', example: 'That was the day when I graduated from university.' },
          { en: 'whose', ua: 'чий, чия (про належність)', example: 'Is that the man whose phone you picked up?' },
          { en: 'that', ua: 'який, що (замість who / which)', example: 'This is the bank card that she was looking for.' }
        ]
      }
    ]
  }
  ,
  {
    level: 'B1',
    lesson: '4A',
    title: 'B1 · 4A Rules for success',
    parts: [
      {
        title: 'Успіх (success)',
        words: [
          { en: 'success', ua: 'успіх', example: 'You can\'t have success in life without working hard.' },
          { en: 'successful', ua: 'успішний', example: 'She\'s working hard, so I\'m sure she\'ll be successful.' },
          { en: 'working hard', ua: 'наполегливо працювати', example: 'You can\'t do well without working hard.' },
          { en: 'talented', ua: 'талановитий', example: 'She\'s a really talented dancer — she\'s so good!' },
          { en: 'lucky', ua: 'щасливий, везучий', example: 'You can\'t have success in life without being lucky.' },
          { en: 'do well', ua: 'досягати успіху, мати добрі результати', example: 'You need to work hard to do well at school.' },
          { en: 'strict', ua: 'суворий, вимогливий', example: 'He works from home, so he needs to be strict about when he starts work.' },
          { en: 'bad loser', ua: 'той, хто не вміє програвати', example: 'He hates it when his team doesn\'t win. He\'s a bad loser.' },
          { en: 'failure', ua: 'невдача, провал', example: 'When you lose, do you accept failure?' },
          { en: 'competitive', ua: 'який прагне перемагати, азартний', example: 'The brothers are very competitive. They always want to win.' },
          { en: 'give up', ua: 'здаватися, кидати', example: 'You mustn\'t give up.' },
          { en: 'carry on', ua: 'продовжувати', example: 'Carry on playing and don\'t stop until you win.' },
          { en: 'achieve', ua: 'досягати', example: 'You have to know what you want to achieve.' },
          { en: 'set goals', ua: 'ставити цілі', example: 'You need to set goals.' },
          { en: 'make an effort', ua: 'докладати зусиль', example: 'You have to make an effort every day.' }
        ]
      },
      {
        title: 'Модальні дієслова',
        words: [
          { en: 'have to', ua: 'мусити, треба (немає вибору)', example: 'We have to pay tax on the money we earn.' },
          { en: 'need to', ua: 'потрібно', example: 'I need to get up early to catch my flight tomorrow.' },
          { en: 'must', ua: 'мусити, обов\'язково', example: 'You must talk to your manager about the problem.' },
          { en: 'mustn\'t', ua: 'не можна, заборонено', example: 'You mustn\'t use your mobile phone on the plane.' },
          { en: 'don\'t have to', ua: 'не обов\'язково', example: 'You don\'t have to finish that report today.' },
          { en: 'needn\'t', ua: 'не потрібно', example: 'You needn\'t worry too much about that.' },
          { en: 'should', ua: 'варто, слід (порада)', example: 'You should ask Helen for some advice.' },
          { en: 'shouldn\'t', ua: 'не варто (порада)', example: 'You shouldn\'t arrive late to meetings.' }
        ]
      },
      {
        title: 'Фрази для порад (лист)',
        words: [
          { en: 'Firstly', ua: 'по-перше', example: 'Firstly, you need to work out what you really want to do.' },
          { en: 'work out', ua: 'з\'ясувати, зрозуміти', example: 'You need to work out what it is you really want to do.' },
          { en: 'why not try', ua: 'чому б не спробувати', example: 'Why not try talking to people doing the job?' },
          { en: 'How about', ua: 'як щодо', example: 'How about doing some work experience?' },
          { en: 'make sure', ua: 'переконайся, обов\'язково', example: 'Make sure you think carefully before making a big change.' },
          { en: 'Don\'t be afraid of', ua: 'не бійся', example: 'Don\'t be afraid of change.' },
          { en: 'get in touch', ua: 'зв\'язатися', example: 'If you want to talk about it, just get in touch.' }
        ]
      }
    ]
  }
  ,
  {
    level: 'B1+',
    lesson: '2B',
    title: 'B1+ · 2B People pleaser',
    parts: [
      {
        title: 'Колокації: почуття й поведінка',
        words: [
          { en: 'people pleaser', ua: 'людина, яка завжди намагається всім догодити', example: 'I\'m a real people pleaser — I never say no.' },
          { en: 'make a comment', ua: 'зробити зауваження, прокоментувати', example: 'My aunt always has to make a comment about my hair.' },
          { en: 'get upset', ua: 'засмутитися, образитися', example: 'Don\'t get upset — it was only a joke.' },
          { en: 'avoid an argument', ua: 'уникнути суперечки', example: 'I changed the subject to avoid an argument.' },
          { en: 'do a favour', ua: 'зробити послугу', example: 'Could you do a favour for me and feed my cat?' },
          { en: 'in a bad mood', ua: 'у поганому настрої', example: 'Leave him alone — he\'s in a bad mood today.' },
          { en: 'in a good mood', ua: 'у гарному настрої', example: 'The boss is in a good mood, so ask her now!' },
          { en: 'feel guilty', ua: 'почуватися винним', example: 'I feel guilty when I eat a whole pizza alone.' },
          { en: 'my fault', ua: 'моя провина', example: 'Sorry, it\'s my fault that we missed the train.' },
          { en: 'feel comfortable', ua: 'почуватися комфортно', example: 'I don\'t feel comfortable speaking in front of big groups.' },
          { en: 'feel like', ua: 'хотіти, мати настрій (+ -ing)', example: 'I don\'t feel like going out tonight.' },
          { en: 'happy to', ua: 'охоче, з радістю (зробити)', example: 'I\'m happy to help you with your homework.' },
          { en: 'say no', ua: 'відмовити, сказати «ні»', example: 'It\'s hard for me to say no to my friends.' },
          { en: 'give a lift', ua: 'підвезти (когось)', example: 'She offered to give a lift to everyone after the party.' },
          { en: 'lend', ua: 'позичити (комусь)', example: 'Could you lend me some money for lunch?' }
        ]
      },
      {
        title: 'Як сказати «ні» (saying no)',
        words: [
          { en: 'decline', ua: 'відхилити (запрошення)', example: 'I had to decline the invitation to the wedding.' },
          { en: 'invitation', ua: 'запрошення', example: 'Thanks for the invitation — it sounds fun!' },
          { en: 'in advance', ua: 'заздалегідь', example: 'Plan what you want to say in advance.' },
          { en: 'alternative', ua: 'альтернатива, інший варіант', example: 'If you say no, suggest an alternative.' },
          { en: 'gentle but firm', ua: 'м\'яко, але твердо', example: 'Be gentle but firm when you refuse.' },
          { en: 'take no for an answer', ua: 'приймати відмову', example: 'My brother won\'t take no for an answer.' },
          { en: 'convenient', ua: 'зручний', example: 'Is Friday convenient for you?' },
          { en: 'make', ua: 'встигнути, змогти прийти', example: 'Sorry, I can\'t make Wednesday evening.' },
          { en: 'something else on', ua: 'інші плани', example: 'I\'m afraid I have something else on that day.' },
          { en: 'put off', ua: 'перенести, відкласти', example: 'Could we put off the meeting until next week?' },
          { en: 'arrange', ua: 'домовитися, організувати', example: 'Let\'s arrange it for Monday instead.' },
          { en: 'out of the office', ua: 'не в офісі', example: 'I\'m out of the office all day tomorrow.' }
        ]
      }
    ]
  }
  ,
  {
    level: 'B1',
    lesson: '5B',
    title: 'B1 · 5B Social issues',
    parts: [
      {
        title: 'Соціальні проблеми',
        words: [
          { en: 'levels of pollution', ua: 'рівень забруднення', example: 'Scientists report high levels of pollution in many cities.' },
          { en: 'protect the environment', ua: 'захищати довкілля', example: 'Children removed waste from a beach to protect the environment.' },
          { en: 'activists', ua: 'активісти', example: 'Activists start a campaign against the killing of elephants.' },
          { en: 'campaign', ua: 'кампанія', example: 'They started a campaign to ban plastic bags.' },
          { en: 'collect', ua: 'збирати', example: 'Teenagers collect coins for charity.' },
          { en: 'charity', ua: 'благодійна організація', example: 'They raised over €2,500 for a charity that helps children.' },
          { en: 'donate', ua: 'жертвувати', example: 'Big companies should donate money to protect the environment.' },
          { en: 'recycle', ua: 'переробляти', example: 'There should be a law that makes people recycle their waste.' },
          { en: 'waste', ua: 'відходи, сміття', example: 'Schoolchildren remove waste from a beach.' },
          { en: 'raise money', ua: 'збирати кошти', example: 'They raise money for children in need.' }
        ]
      },
      {
        title: 'Довкілля',
        words: [
          { en: 'rubbish', ua: 'сміття', example: 'People leave their rubbish on the beach.' },
          { en: 'traffic jams', ua: 'затори', example: 'Traffic jams block the roads and cause pollution.' },
          { en: 'public transport', ua: 'громадський транспорт', example: 'Let\'s take public transport rather than drive.' },
          { en: 'climate change', ua: 'зміна клімату', example: 'Climate change means the world is getting hotter.' },
          { en: 'natural disasters', ua: 'стихійні лиха', example: 'There are more natural disasters like fires and hurricanes now.' },
          { en: 'rainforest', ua: 'тропічний ліс', example: 'The Amazon rainforest in Brazil is disappearing.' },
          { en: 'factory smoke', ua: 'дим від заводів', example: 'Factory smoke pollutes the air.' },
          { en: 'natural resources', ua: 'природні ресурси', example: 'We need to stop using natural resources like oil.' },
          { en: 'pollutes', ua: 'забруднює', example: 'Factory smoke pollutes the air.' }
        ]
      },
      {
        title: 'Фрази: проблема і рішення',
        words: [
          { en: 'The problem is that', ua: 'Проблема в тому, що', example: 'The problem is that the beach has become polluted.' },
          { en: 'The issue is that', ua: 'Справа в тому, що', example: 'The issue is that our town has very little for young people to do.' },
          { en: 'Unfortunately', ua: 'На жаль', example: 'Unfortunately, people leave a lot of plastic on the beach.' },
          { en: 'One idea is to', ua: 'Одна з ідей — …', example: 'One idea is to organise clean-up projects.' },
          { en: 'Another suggestion is to', ua: 'Ще одна пропозиція — …', example: 'Another suggestion is to ask for more rubbish bins.' },
          { en: 'It would also be good to', ua: 'Також було б добре …', example: 'It would also be good to start a recycling project.' },
          { en: 'We could', ua: 'Ми могли б', example: 'We could organise a group to clean the beach.' }
        ]
      }
    ]
  }
  ,
  {
    level: 'B1+',
    lesson: '2C',
    title: 'B1+ · 2C That\'s annoying!',
    parts: [
      {
        title: 'Pet hates: поведінка на людях',
        words: [
          { en: 'pet hate', ua: 'те, що найбільше дратує', example: 'My biggest pet hate is people who are always late.' },
          { en: 'in a hurry', ua: 'поспішати, у поспіху', example: 'Sorry, I can\'t talk — I\'m in a hurry.' },
          { en: 'in a rush', ua: 'поспішати, у метушні', example: 'I\'m always in a rush in the morning.' },
          { en: 'get in the way', ua: 'заважати, ставати на заваді', example: 'Tourists with huge suitcases always get in the way.' },
          { en: 'get out of the way', ua: 'відійти, звільнити дорогу', example: 'Please get out of the way — I need to pass!' },
          { en: 'public announcements', ua: 'оголошення (на вокзалі, в аеропорту)', example: 'I can never understand public announcements at the station.' },
          { en: 'ignore', ua: 'ігнорувати', example: 'Some people ignore the cashier and talk on the phone.' },
          { en: 'jump the queue', ua: 'пролізти без черги', example: 'It drives me mad when people jump the queue.' },
          { en: 'join the queue', ua: 'стати в чергу', example: 'If you want tickets, join the queue over there.' },
          { en: 'drop litter', ua: 'кидати сміття на землю', example: 'Why do people drop litter right next to a bin?' },
          { en: 'behave badly', ua: 'погано поводитися', example: 'The kids behave badly and their parents do nothing.' },
          { en: 'react to', ua: 'реагувати на', example: 'Nobody seemed to react to the situation.' },
          { en: 'respond to', ua: 'реагувати, відповідати на', example: 'She always tries to respond to problems calmly.' },
          { en: 'argue with', ua: 'сперечатися з', example: 'He loves to argue with people on the internet.' },
          { en: 'rude', ua: 'грубий, неввічливий', example: 'It\'s rude to look at your phone when someone is talking to you.' }
        ]
      },
      {
        title: 'Як сказати, що тебе дратує',
        words: [
          { en: 'I can\'t stand', ua: 'терпіти не можу', example: 'I can\'t stand it when people chew loudly.' },
          { en: 'I can\'t bear', ua: 'не виношу', example: 'I can\'t bear it when the train is late.' },
          { en: 'annoys me', ua: 'мене дратує', example: 'It really annoys me when people don\'t say thank you.' },
          { en: 'gets on my nerves', ua: 'діє мені на нерви', example: 'Loud music late at night gets on my nerves.' },
          { en: 'bugs me', ua: 'бісить мене (розм.)', example: 'It bugs me when people don\'t reply to messages.' },
          { en: 'drives me crazy', ua: 'зводить мене з розуму', example: 'My neighbour\'s barking dog drives me crazy.' },
          { en: 'don\'t get me started on', ua: 'краще не починай про … (мені є що сказати)', example: 'And don\'t get me started on people who talk in the cinema!' },
          { en: 'so annoying', ua: 'так дратує!', example: 'Yes, that\'s so annoying!' },
          { en: 'I don\'t mind', ua: 'я не проти, мене це не турбує', example: 'I don\'t mind waiting a few minutes.' },
          { en: 'doesn\'t bother me', ua: 'мене не турбує', example: 'Noise in the office doesn\'t bother me.' },
          { en: 'constantly', ua: 'постійно', example: 'He\'s constantly checking his phone.' },
          { en: 'forever', ua: 'вічно (про дратівливу звичку)', example: 'My brother is forever borrowing my clothes.' }
        ]
      }
    ]
  }
  ,
  {
    level: 'B1',
    lesson: '3C',
    title: 'B1 · 3C Study abroad',
    parts: [
      {
        title: 'Університет і зручності (facilities)',
        words: [
          { en: 'facilities', ua: 'зручності, інфраструктура', example: 'The university campus offers all the facilities you need.' },
          { en: 'campus', ua: 'кампус, територія університету', example: 'The university campus is on the south side of the city.' },
          { en: 'language schools', ua: 'мовні школи', example: 'You can register for a course at one of the many language schools.' },
          { en: 'employment office', ua: 'служба зайнятості', example: 'You need to apply for a work permit from the employment office.' },
          { en: 'theatres', ua: 'лекційні зали; театри', example: 'Lecture theatres are located in beautiful, historical buildings.' },
          { en: 'study areas', ua: 'зони для навчання', example: 'There are outside study areas where students can study together.' },
          { en: 'library', ua: 'бібліотека', example: 'The main library has a huge selection of books.' },
          { en: 'halls of residence', ua: 'гуртожиток', example: 'You can stay in university halls of residence.' },
          { en: 'sports centre', ua: 'спортивний центр', example: 'The campus also has a sports centre with a swimming pool.' },
          { en: 'gym', ua: 'спортзал', example: 'You can join the university gym.' },
          { en: 'register for', ua: 'записатися на', example: 'Can I register for an English course?' },
          { en: 'work permit', ua: 'дозвіл на роботу', example: 'People from outside the EU need to apply for a work permit.' }
        ]
      },
      {
        title: 'Місця в місті',
        words: [
          { en: 'tourist information centre', ua: 'туристичний інформаційний центр', example: 'Go to the tourist information centre to find information about the city.' },
          { en: 'taxi rank', ua: 'стоянка таксі', example: 'You can find a taxi at the taxi rank.' },
          { en: 'stadium', ua: 'стадіон', example: 'We went to the stadium to watch a football match.' },
          { en: 'shopping mall', ua: 'торговий центр', example: 'Let\'s go to the shopping mall — it has lots of shops.' },
          { en: 'car rental office', ua: 'пункт прокату авто', example: 'You can hire a car at the car rental office.' },
          { en: 'doctor\'s surgery', ua: 'кабінет лікаря, амбулаторія', example: 'Is there a doctor\'s surgery around here?' },
          { en: 'police station', ua: 'поліцейська дільниця', example: 'Go to the police station to report a crime.' },
          { en: 'petrol station', ua: 'заправка', example: 'If you get to the petrol station, you\'ve gone too far!' },
          { en: 'guesthouse', ua: 'гостьовий будинок', example: 'We stayed for a night in a small guesthouse.' },
          { en: 'chemist', ua: 'аптека (UK)', example: 'You can buy medicines at the chemist\'s.' },
          { en: 'town square', ua: 'центральна площа', example: 'Let\'s meet our friends in the town square.' },
          { en: 'cycle lane', ua: 'велодоріжка', example: 'Keep going along this cycle lane.' }
        ]
      },
      {
        title: 'Ввічливі запитання',
        words: [
          { en: 'Could you tell me', ua: 'Чи не могли б ви сказати', example: 'Could you tell me where the sports centre is?' },
          { en: 'Can you tell me', ua: 'Можете сказати', example: 'Can you tell me what time the gym closes?' },
          { en: 'Do you know', ua: 'Ви не знаєте', example: 'Do you know what time the library opens?' },
          { en: 'I\'d like to know', ua: 'Я хотів би дізнатися', example: 'I\'d like to know if the facilities are free.' },
          { en: 'Can I ask', ua: 'Можна запитати', example: 'Can I ask if you\'re going to register for an English course?' },
          { en: 'whether', ua: 'чи', example: 'Do you know whether I can pay by credit card?' }
        ]
      }
    ]
  }
  ,
  {
    "level": "B1",
    "lesson": "1A",
    "title": "B1 · 1A Who are you?",
    "parts": [
      {
        "title": "Люди та стосунки",
        "words": [
          {
            "en": "teammates",
            "ua": "товариші по команді",
            "example": "I get on well with my teammates."
          },
          {
            "en": "colleagues",
            "ua": "колеги",
            "example": "I'm friendly with most of my colleagues."
          },
          {
            "en": "manager",
            "ua": "керівник",
            "example": "I have a really good manager."
          },
          {
            "en": "partner",
            "ua": "партнер, кохана людина",
            "example": "I would say my partner is my best friend."
          },
          {
            "en": "close friends",
            "ua": "близькі друзі",
            "example": "I have a group of close friends."
          },
          {
            "en": "grandparents",
            "ua": "бабуся й дідусь",
            "example": "My grandparents were very important to me."
          },
          {
            "en": "get on well with",
            "ua": "добре ладнати з",
            "example": "I get on well with my teammates."
          },
          {
            "en": "look up to",
            "ua": "поважати, рівнятися на",
            "example": "I look up to my manager."
          },
          {
            "en": "stay in touch with",
            "ua": "підтримувати зв'язок з",
            "example": "I like to stay in touch with my parents by video call."
          },
          {
            "en": "takes after",
            "ua": "схожий на (батьків, родичів)",
            "example": "My daughter takes after my mother."
          }
        ]
      },
      {
        "title": "Риси характеру",
        "words": [
          {
            "en": "easy-going",
            "ua": "невимушений, спокійний",
            "example": "My parents are pretty easy-going and relaxed."
          },
          {
            "en": "generous",
            "ua": "щедрий",
            "example": "It's very generous of him to donate so much money."
          },
          {
            "en": "rude",
            "ua": "грубий",
            "example": "Jack never says please or thank you. He's so rude!"
          },
          {
            "en": "serious",
            "ua": "серйозний",
            "example": "My dad is a very serious man. He doesn't joke very much."
          },
          {
            "en": "crazy",
            "ua": "божевільний, шалений",
            "example": "My parents thought I was crazy when I told them my plans."
          },
          {
            "en": "patient",
            "ua": "терплячий",
            "example": "I'm not very patient. I hate waiting for things."
          },
          {
            "en": "polite",
            "ua": "ввічливий",
            "example": "It isn't very polite to leave without saying thank you."
          },
          {
            "en": "tidy",
            "ua": "охайний",
            "example": "My brother is really messy and I'm very tidy."
          },
          {
            "en": "helpful",
            "ua": "готовий допомогти",
            "example": "The teacher was very helpful and gave me good advice."
          },
          {
            "en": "noisy",
            "ua": "галасливий",
            "example": "My neighbours are too noisy."
          },
          {
            "en": "kind",
            "ua": "добрий",
            "example": "She is such a kind lady."
          },
          {
            "en": "bossy",
            "ua": "владний, командир",
            "example": "My sister is really bossy. She's always telling me what to do!"
          },
          {
            "en": "funny",
            "ua": "смішний, кумедний",
            "example": "I laugh so much with Tom — he's really funny."
          },
          {
            "en": "reliable",
            "ua": "надійний",
            "example": "If I ask Chloe to do the job, she will do it well. She's very reliable."
          },
          {
            "en": "cheerful",
            "ua": "життєрадісний",
            "example": "She's always cheerful."
          },
          {
            "en": "hard-working",
            "ua": "працьовитий",
            "example": "They are hard-working and very reliable."
          }
        ]
      },
      {
        "title": "Частотність",
        "words": [
          {
            "en": "hardly ever",
            "ua": "майже ніколи",
            "example": "I hardly ever eat out in a restaurant."
          },
          {
            "en": "occasionally",
            "ua": "іноді, зрідка",
            "example": "I occasionally see my aunt."
          },
          {
            "en": "once in a while",
            "ua": "час від часу",
            "example": "Once in a while he sends flowers."
          },
          {
            "en": "nowadays",
            "ua": "нині, сьогодні",
            "example": "Nowadays I work from home."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "B1",
    "lesson": "1B",
    "title": "B1 · 1B Good people",
    "parts": [
      {
        "title": "Професії",
        "words": [
          {
            "en": "financial consultant",
            "ua": "фінансовий консультант",
            "example": "I'd like to be a financial consultant because they earn a good salary."
          },
          {
            "en": "assistant",
            "ua": "помічник, асистент",
            "example": "She works as an assistant in a big company."
          },
          {
            "en": "journalist",
            "ua": "журналіст",
            "example": "My brother is a journalist."
          },
          {
            "en": "mechanic",
            "ua": "механік",
            "example": "The mechanic helped to repair my car."
          },
          {
            "en": "musician",
            "ua": "музикант",
            "example": "He's a musician and plays in a band."
          },
          {
            "en": "plumber",
            "ua": "сантехнік",
            "example": "We called a plumber to fix the shower."
          },
          {
            "en": "chef",
            "ua": "шеф-кухар",
            "example": "A chef is responsible for planning the menu."
          },
          {
            "en": "gardener",
            "ua": "садівник",
            "example": "The gardener looks after the park."
          }
        ]
      },
      {
        "title": "Робота",
        "words": [
          {
            "en": "part-time",
            "ua": "неповний робочий день",
            "example": "I have a part-time job in a supermarket."
          },
          {
            "en": "full-time",
            "ua": "повний робочий день",
            "example": "It's a full-time job."
          },
          {
            "en": "career",
            "ua": "кар'єра",
            "example": "I'd like a career as a banker one day."
          },
          {
            "en": "wages",
            "ua": "заробітна плата (тижнева)",
            "example": "The wages are good."
          },
          {
            "en": "salary",
            "ua": "зарплата (місячна, річна)",
            "example": "They earn a good salary."
          },
          {
            "en": "run",
            "ua": "керувати (компанією)",
            "example": "I run a small company that makes furniture."
          },
          {
            "en": "responsible for",
            "ua": "відповідальний за",
            "example": "I'm responsible for the designs."
          },
          {
            "en": "out of work",
            "ua": "без роботи",
            "example": "Unfortunately, I'm out of work at the moment."
          },
          {
            "en": "profession",
            "ua": "професія",
            "example": "Singing is a very difficult profession."
          },
          {
            "en": "qualifications",
            "ua": "кваліфікація, документи про освіту",
            "example": "I have no qualifications because I left school early."
          },
          {
            "en": "volunteer",
            "ua": "волонтер; працювати волонтером",
            "example": "I volunteer at a shelter for homeless people."
          }
        ]
      },
      {
        "title": "Слова з тексту",
        "words": [
          {
            "en": "kindness",
            "ua": "доброта",
            "example": "There is no money involved, only kindness."
          },
          {
            "en": "income",
            "ua": "дохід",
            "example": "A lot of people in the city have low incomes."
          },
          {
            "en": "catch on",
            "ua": "стати популярним",
            "example": "She hopes to see her idea catch on all over Australia."
          },
          {
            "en": "make sure",
            "ua": "переконатися, подбати",
            "example": "She wants to make sure they always leave with a smile."
          },
          {
            "en": "give away",
            "ua": "віддавати безкоштовно",
            "example": "She decided to give away the extra vegetables."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "B1",
    "lesson": "2A",
    "title": "B1 · 2A Personal stories",
    "parts": [
      {
        "title": "Почуття: -ed / -ing",
        "words": [
          {
            "en": "bored",
            "ua": "якому нудно",
            "example": "We were bored, so we went into the garage."
          },
          {
            "en": "boring",
            "ua": "нудний",
            "example": "The film was really boring."
          },
          {
            "en": "excited",
            "ua": "схвильований (радісно)",
            "example": "We were really excited when we found all the paints."
          },
          {
            "en": "exciting",
            "ua": "захопливий",
            "example": "It was an exciting journey."
          },
          {
            "en": "embarrassing",
            "ua": "незручний, соромний",
            "example": "He found it a bit embarrassing."
          },
          {
            "en": "embarrassed",
            "ua": "якому соромно",
            "example": "I felt so embarrassed!"
          },
          {
            "en": "annoyed",
            "ua": "роздратований",
            "example": "Your dad is going to be really annoyed!"
          },
          {
            "en": "annoying",
            "ua": "дратівливий",
            "example": "What sorts of things do you find annoying?"
          },
          {
            "en": "frightened",
            "ua": "наляканий",
            "example": "My sister and I were frightened."
          },
          {
            "en": "surprised",
            "ua": "здивований",
            "example": "I'm surprised you chose blue."
          },
          {
            "en": "amazing",
            "ua": "дивовижний",
            "example": "It's amazing that he was so calm."
          },
          {
            "en": "disappointed",
            "ua": "розчарований",
            "example": "He was probably disappointed with us."
          }
        ]
      },
      {
        "title": "Інші почуття",
        "words": [
          {
            "en": "calm",
            "ua": "спокійний",
            "example": "By Sunday evening I felt very calm."
          },
          {
            "en": "exhausted",
            "ua": "виснажений",
            "example": "I was exhausted after the long journey."
          },
          {
            "en": "jealous",
            "ua": "заздрісний, ревнивий",
            "example": "He's probably just jealous of your success."
          },
          {
            "en": "nervous",
            "ua": "схвильований, нервовий",
            "example": "She was so nervous about her exams that she couldn't sleep."
          },
          {
            "en": "proud",
            "ua": "гордий",
            "example": "I'm so proud of you!"
          },
          {
            "en": "silly",
            "ua": "дурнуватий, легковажний",
            "example": "He can be very silly sometimes."
          },
          {
            "en": "sleepy",
            "ua": "сонний",
            "example": "I got up early, so I'm feeling a bit sleepy."
          },
          {
            "en": "terrified",
            "ua": "нажаханий",
            "example": "I'm always terrified when I'm in the car with him!"
          },
          {
            "en": "upset",
            "ua": "засмучений",
            "example": "Tim is upset because his team lost."
          },
          {
            "en": "worried",
            "ua": "стурбований",
            "example": "She is very worried about her exam results."
          },
          {
            "en": "in love",
            "ua": "закоханий",
            "example": "They are very much in love with each other."
          }
        ]
      },
      {
        "title": "Слова для історії",
        "words": [
          {
            "en": "At first",
            "ua": "спочатку",
            "example": "At first, I decided to visit one of the small islands."
          },
          {
            "en": "One day",
            "ua": "одного дня",
            "example": "One day, I decided to visit a small island."
          },
          {
            "en": "As soon as",
            "ua": "щойно, як тільки",
            "example": "As soon as we arrived, the driver left me on the beach."
          },
          {
            "en": "While",
            "ua": "поки, у той час як",
            "example": "While I was walking around, I got lost."
          },
          {
            "en": "By the time",
            "ua": "на той час, коли",
            "example": "By the time I found the right place, the driver had already left."
          },
          {
            "en": "After that",
            "ua": "після цього",
            "example": "After that, I tried to call his mobile."
          },
          {
            "en": "In the end",
            "ua": "зрештою",
            "example": "In the end, I was saved by a passing boat."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "B1",
    "lesson": "2B",
    "title": "B1 · 2B Films and stories",
    "parts": [
      {
        "title": "Історії",
        "words": [
          {
            "en": "plot",
            "ua": "сюжет",
            "example": "The plot is exciting from start to finish."
          },
          {
            "en": "characters",
            "ua": "персонажі",
            "example": "I liked all the characters."
          },
          {
            "en": "hero",
            "ua": "головний герой",
            "example": "The hero saves the city at the end."
          },
          {
            "en": "ending",
            "ua": "кінцівка",
            "example": "I love a happy ending."
          },
          {
            "en": "storyteller",
            "ua": "оповідач",
            "example": "My grandfather was a great storyteller."
          },
          {
            "en": "fairytales",
            "ua": "казки",
            "example": "My grandmother read me fairytales every night."
          },
          {
            "en": "performances",
            "ua": "гра акторів, виступи",
            "example": "The actors' performances were amazing."
          },
          {
            "en": "TV shows",
            "ua": "телешоу, серіали",
            "example": "We watch a lot of TV shows at the weekend."
          }
        ]
      },
      {
        "title": "Жанри фільмів",
        "words": [
          {
            "en": "documentary",
            "ua": "документальний фільм",
            "example": "A documentary tells a true story."
          },
          {
            "en": "comedy",
            "ua": "комедія",
            "example": "A comedy has jokes and makes us laugh."
          },
          {
            "en": "horror film",
            "ua": "фільм жахів",
            "example": "A horror film is frightening."
          },
          {
            "en": "adventure film",
            "ua": "пригодницький фільм",
            "example": "An adventure film often has heroes who travel."
          },
          {
            "en": "drama",
            "ua": "драма",
            "example": "A drama is a serious film with realistic characters."
          },
          {
            "en": "action film",
            "ua": "бойовик",
            "example": "An action film usually has fights, escapes and chases."
          },
          {
            "en": "romantic comedy",
            "ua": "романтична комедія",
            "example": "A romantic comedy is a funny film about people falling in love."
          },
          {
            "en": "mystery",
            "ua": "детектив, містика",
            "example": "A mystery has a big secret or a problem to solve."
          },
          {
            "en": "biopic",
            "ua": "фільм-біографія",
            "example": "A biopic tells the true story of a famous person."
          },
          {
            "en": "animation",
            "ua": "мультфільм",
            "example": "An animation is often for children."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "B1",
    "lesson": "2C",
    "title": "B1 · 2C Sorry I'm late",
    "parts": [
      {
        "title": "Вибачення",
        "words": [
          {
            "en": "Sorry to keep you waiting",
            "ua": "вибач, що змусив чекати",
            "example": "Sorry to keep you waiting! My train was delayed."
          },
          {
            "en": "I apologise",
            "ua": "перепрошую (офіційно)",
            "example": "I apologise. It was our fault."
          },
          {
            "en": "delayed",
            "ua": "затриманий",
            "example": "My train was delayed by thirty minutes."
          },
          {
            "en": "cancelled",
            "ua": "скасований",
            "example": "My flight got cancelled."
          },
          {
            "en": "fault",
            "ua": "провина",
            "example": "It was my fault."
          },
          {
            "en": "as soon as possible",
            "ua": "якнайшвидше",
            "example": "I'll be there as soon as possible."
          },
          {
            "en": "call you back",
            "ua": "передзвонити",
            "example": "I'll call you back."
          },
          {
            "en": "Never mind",
            "ua": "нічого страшного",
            "example": "Never mind. You can come to the next one."
          },
          {
            "en": "Don't worry",
            "ua": "не хвилюйся",
            "example": "Don't worry. Is everything OK?"
          }
        ]
      },
      {
        "title": "Get і make",
        "words": [
          {
            "en": "get lost",
            "ua": "заблукати",
            "example": "Sorry, I didn't want to get lost, but I did!"
          },
          {
            "en": "get held up",
            "ua": "затриматися",
            "example": "I didn't want to get held up at work, but I did."
          },
          {
            "en": "get off",
            "ua": "виходити (з транспорту)",
            "example": "Remember to get off at the next bus stop."
          },
          {
            "en": "got the date wrong",
            "ua": "переплутав дату",
            "example": "I got the date wrong. I thought the party was next week."
          },
          {
            "en": "make a mistake",
            "ua": "зробити помилку",
            "example": "Everybody can make a mistake with the time."
          },
          {
            "en": "make a call",
            "ua": "зателефонувати",
            "example": "I need to make a call to my boss."
          },
          {
            "en": "make plans",
            "ua": "будувати плани",
            "example": "Let's make plans for the weekend."
          },
          {
            "en": "make a mess",
            "ua": "влаштувати безлад",
            "example": "Please don't make a mess in the kitchen."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "B1",
    "lesson": "2D",
    "title": "B1 · 2D Places then and now",
    "parts": [
      {
        "title": "Прийменники часу",
        "words": [
          {
            "en": "before",
            "ua": "перед, до",
            "example": "We need to be there before 6 p.m."
          },
          {
            "en": "after",
            "ua": "після",
            "example": "After breakfast, she left for school."
          },
          {
            "en": "during",
            "ua": "протягом, під час",
            "example": "The changes happened during the 1950s."
          },
          {
            "en": "until",
            "ua": "до (якогось моменту)",
            "example": "She worked there until 2004."
          },
          {
            "en": "between",
            "ua": "між",
            "example": "They lived in New York between 2005 and 2008."
          },
          {
            "en": "in",
            "ua": "у (місяць, рік, сезон; через)",
            "example": "I'll see you in ten minutes."
          },
          {
            "en": "at",
            "ua": "о (час); на (вихідних)",
            "example": "Let's go there at the weekend."
          },
          {
            "en": "on",
            "ua": "у (день, дата)",
            "example": "My birthday is on 12 July."
          }
        ]
      },
      {
        "title": "Розповідь про місце",
        "words": [
          {
            "en": "well known for",
            "ua": "відомий завдяки",
            "example": "Cornwall is well known for its beaches and surfing."
          },
          {
            "en": "has changed a lot",
            "ua": "дуже змінився",
            "example": "The city has changed a lot."
          },
          {
            "en": "atmosphere",
            "ua": "атмосфера",
            "example": "It has a wonderful atmosphere."
          },
          {
            "en": "has a lot to offer",
            "ua": "може багато запропонувати",
            "example": "The city has a lot to offer."
          },
          {
            "en": "explore",
            "ua": "досліджувати",
            "example": "There are lots of places you can explore."
          },
          {
            "en": "Nowadays",
            "ua": "нині",
            "example": "Nowadays, Cornwall is one of the most popular destinations."
          },
          {
            "en": "recommend",
            "ua": "рекомендувати",
            "example": "I really recommend it for families."
          },
          {
            "en": "tourist destinations",
            "ua": "туристичні місця",
            "example": "It's one of the most popular tourist destinations in the UK."
          },
          {
            "en": "in advance",
            "ua": "заздалегідь",
            "example": "You have to book months in advance."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "B1",
    "lesson": "3B",
    "title": "B1 · 3B Decisions",
    "parts": [
      {
        "title": "Рішення",
        "words": [
          {
            "en": "make up your mind",
            "ua": "вирішити, визначитися",
            "example": "I can't make up your mind for you — it's your choice."
          },
          {
            "en": "make a decision",
            "ua": "прийняти рішення",
            "example": "I need to make a decision by Friday."
          },
          {
            "en": "choose",
            "ua": "обирати",
            "example": "Why did you choose the blue dress?"
          },
          {
            "en": "choice",
            "ua": "вибір",
            "example": "You made the right choice."
          },
          {
            "en": "option",
            "ua": "варіант",
            "example": "There are three options: pizza, sushi or burgers."
          },
          {
            "en": "consider",
            "ua": "обдумувати, розглядати",
            "example": "We considered all the options before we booked."
          },
          {
            "en": "focus on",
            "ua": "зосередитися на",
            "example": "Let's focus on the main problem."
          },
          {
            "en": "make sense",
            "ua": "мати сенс",
            "example": "It doesn't make sense to wait. Let's book now."
          },
          {
            "en": "advantages",
            "ua": "переваги",
            "example": "Think about the advantages and disadvantages."
          },
          {
            "en": "disadvantages",
            "ua": "недоліки",
            "example": "What are the disadvantages of living in the city?"
          },
          {
            "en": "select",
            "ua": "обирати (офіційно)",
            "example": "Please select one answer from the list."
          }
        ]
      },
      {
        "title": "Плани на майбутнє",
        "words": [
          {
            "en": "I'm going to",
            "ua": "я збираюся",
            "example": "I'm going to start university next year."
          },
          {
            "en": "I'm meeting",
            "ua": "я зустрічаюся (домовлено)",
            "example": "I'm meeting Anna at 7 tonight."
          },
          {
            "en": "I might",
            "ua": "можливо, я",
            "example": "I might go out later."
          },
          {
            "en": "I think I'll",
            "ua": "думаю, я (рішення зараз)",
            "example": "I'm tired. I think I'll go to bed."
          },
          {
            "en": "I haven't decided yet",
            "ua": "я ще не вирішив",
            "example": "I haven't decided yet. We'll see."
          },
          {
            "en": "It depends on",
            "ua": "це залежить від",
            "example": "It depends on the weather."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "B1",
    "lesson": "4B",
    "title": "B1 · 4B Famous firsts",
    "parts": [
      {
        "title": "Технології: стійкі вирази",
        "words": [
          {
            "en": "launch a website",
            "ua": "запустити вебсайт",
            "example": "When we launch a website, we hope people will visit it."
          },
          {
            "en": "go viral",
            "ua": "швидко поширитися в мережі",
            "example": "Some of her videos go viral and get millions of views."
          },
          {
            "en": "send a message",
            "ua": "надіслати повідомлення",
            "example": "I'll send a message to Jenny."
          },
          {
            "en": "make a call",
            "ua": "зателефонувати",
            "example": "Can I borrow your phone? I need to make a call."
          },
          {
            "en": "go live",
            "ua": "запрацювати, з'явитися онлайн",
            "example": "My new website will go live tomorrow!"
          },
          {
            "en": "take a photo",
            "ua": "зробити фото",
            "example": "The food looked amazing, so I had to take a photo."
          },
          {
            "en": "receive a message",
            "ua": "отримати повідомлення",
            "example": "Did you receive a message from the bank?"
          },
          {
            "en": "create an account",
            "ua": "створити обліковий запис",
            "example": "It's easy to create an account on their website."
          },
          {
            "en": "set up a website",
            "ua": "створити вебсайт",
            "example": "I'm going to set up a website to sell my products."
          },
          {
            "en": "find information",
            "ua": "знаходити інформацію",
            "example": "I use this website to find information about history."
          },
          {
            "en": "share videos",
            "ua": "ділитися відео",
            "example": "I share videos with my friends on Instagram."
          },
          {
            "en": "download an app",
            "ua": "завантажити застосунок",
            "example": "Why don't you download an app to track your fitness?"
          }
        ]
      },
      {
        "title": "Утворення слів",
        "words": [
          {
            "en": "invention",
            "ua": "винахід (invent)",
            "example": "The invention weighed more than 1 kg."
          },
          {
            "en": "inventor",
            "ua": "винахідник",
            "example": "My uncle is an inventor."
          },
          {
            "en": "creator",
            "ua": "творець (create)",
            "example": "Tim Berners-Lee was the creator of the first webpage."
          },
          {
            "en": "education",
            "ua": "освіта (educate)",
            "example": "I've spent fifteen years in education."
          },
          {
            "en": "introduction",
            "ua": "знайомство, вступ (introduce)",
            "example": "Thanks for the introduction!"
          },
          {
            "en": "development",
            "ua": "розвиток (develop)",
            "example": "The new development grew quickly."
          },
          {
            "en": "developer",
            "ua": "розробник",
            "example": "She works as a software developer."
          },
          {
            "en": "discovery",
            "ua": "відкриття (discover)",
            "example": "It was an important discovery."
          },
          {
            "en": "leader",
            "ua": "лідер (lead)",
            "example": "Our president is a good leader."
          },
          {
            "en": "success",
            "ua": "успіх (succeed)",
            "example": "The party was a success."
          },
          {
            "en": "employee",
            "ua": "працівник (employ)",
            "example": "Martin Cooper was an employee of Motorola."
          },
          {
            "en": "competitor",
            "ua": "конкурент (compete)",
            "example": "He made a call to a competitor."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "B1",
    "lesson": "4C",
    "title": "B1 · 4C Sports and games",
    "parts": [
      {
        "title": "Спорт та ігри",
        "words": [
          {
            "en": "take part in",
            "ua": "брати участь у",
            "example": "Do you take part in any sports?"
          },
          {
            "en": "video games",
            "ua": "відеоігри",
            "example": "What video games do you play?"
          },
          {
            "en": "fan",
            "ua": "фанат, вболівальник",
            "example": "Are you a fan of any teams?"
          },
          {
            "en": "support",
            "ua": "вболівати за",
            "example": "I support Manchester United."
          },
          {
            "en": "win",
            "ua": "перемагати, вигравати",
            "example": "Does your favourite team usually win?"
          },
          {
            "en": "lose",
            "ua": "програвати",
            "example": "We hate it when we lose."
          },
          {
            "en": "rules",
            "ua": "правила",
            "example": "I don't understand the rules of rugby."
          },
          {
            "en": "score points",
            "ua": "набирати очки",
            "example": "How do you score points in this game?"
          },
          {
            "en": "board games",
            "ua": "настільні ігри",
            "example": "Do you have any board games at home?"
          },
          {
            "en": "team sports",
            "ua": "командні види спорту",
            "example": "I love team sports and I play basketball."
          },
          {
            "en": "champions",
            "ua": "чемпіони",
            "example": "We're the champions!"
          }
        ]
      },
      {
        "title": "Спорт: обладнання, люди, місця",
        "words": [
          {
            "en": "bat",
            "ua": "бита",
            "example": "In baseball, you hit the ball with a bat."
          },
          {
            "en": "racquet",
            "ua": "ракетка",
            "example": "In tennis, you hit the ball with a racquet."
          },
          {
            "en": "stick",
            "ua": "ключка",
            "example": "In hockey, every player uses a stick."
          },
          {
            "en": "goalkeeper",
            "ua": "воротар",
            "example": "The goalkeeper stopped the ball."
          },
          {
            "en": "referee",
            "ua": "суддя",
            "example": "The referee stopped the match."
          },
          {
            "en": "court",
            "ua": "корт, майданчик",
            "example": "Basketball is played on a court."
          },
          {
            "en": "pitch",
            "ua": "футбольне поле",
            "example": "The players ran onto the pitch."
          },
          {
            "en": "draw",
            "ua": "нічия",
            "example": "The match ended in a draw."
          },
          {
            "en": "shoot",
            "ua": "бити по воротах",
            "example": "Anyone in the team can shoot."
          },
          {
            "en": "pass",
            "ua": "пас; передавати",
            "example": "Pass the ball to me!"
          }
        ]
      },
      {
        "title": "Пояснити правила",
        "words": [
          {
            "en": "The aim of the game is to",
            "ua": "мета гри —",
            "example": "The aim of the game is to score goals."
          },
          {
            "en": "It is played",
            "ua": "у неї грають",
            "example": "It is played on a court."
          },
          {
            "en": "It lasts",
            "ua": "вона триває",
            "example": "It lasts one hour."
          },
          {
            "en": "You score by",
            "ua": "очки отримуєш, коли",
            "example": "You score by shooting the ball into the goal."
          },
          {
            "en": "You mustn't",
            "ua": "не можна",
            "example": "You mustn't touch the ball with your hands."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "B1",
    "lesson": "4D",
    "title": "B1 · 4D Memorable journeys",
    "parts": [
      {
        "title": "Подорож",
        "words": [
          {
            "en": "journey",
            "ua": "поїздка, подорож",
            "example": "It was a difficult journey with lots of traffic."
          },
          {
            "en": "memorable",
            "ua": "незабутній",
            "example": "It was memorable because the views were amazing."
          },
          {
            "en": "bumpy",
            "ua": "вибоїстий",
            "example": "Outside the city the roads are bumpy."
          },
          {
            "en": "get stuck",
            "ua": "застрягти",
            "example": "His car can get stuck in the water."
          },
          {
            "en": "camp",
            "ua": "ставати табором, ночувати в наметі",
            "example": "They camp for the night."
          },
          {
            "en": "road trip",
            "ua": "подорож автомобілем",
            "example": "We went on a road trip across Spain."
          },
          {
            "en": "hikes",
            "ua": "піші походи",
            "example": "We accept stories about all kinds of journeys: road trips, hikes, flights."
          },
          {
            "en": "run out of",
            "ua": "закінчитися (про запас)",
            "example": "We'd run out of gas."
          },
          {
            "en": "got lost",
            "ua": "заблукали",
            "example": "We got lost several times."
          }
        ]
      },
      {
        "title": "Найкращий досвід",
        "words": [
          {
            "en": "the best",
            "ua": "найкращий (… I've ever …)",
            "example": "This is the best holiday I've ever had!"
          },
          {
            "en": "the worst",
            "ua": "найгірший (… I've ever …)",
            "example": "It's the worst road I've ever driven on."
          },
          {
            "en": "the most memorable",
            "ua": "найбільш незабутній",
            "example": "The most memorable journey I've ever been on was to Nepal."
          },
          {
            "en": "It was my first time",
            "ua": "це був мій перший раз",
            "example": "It was my first time in Asia."
          },
          {
            "en": "The journey took",
            "ua": "подорож тривала",
            "example": "The journey took three days."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "B1",
    "lesson": "5C",
    "title": "B1 · 5C Good news, bad news",
    "parts": [
      {
        "title": "Події",
        "words": [
          {
            "en": "pass your exams",
            "ua": "скласти іспити",
            "example": "I hope you pass your exams!"
          },
          {
            "en": "fail your exams",
            "ua": "провалити іспити",
            "example": "Don't worry if you fail your exams — you can try again."
          },
          {
            "en": "have a baby",
            "ua": "народити дитину",
            "example": "My sister is going to have a baby."
          },
          {
            "en": "get promoted",
            "ua": "отримати підвищення",
            "example": "I want to get promoted this year."
          },
          {
            "en": "get engaged",
            "ua": "заручитися",
            "example": "They want to get engaged in the summer."
          },
          {
            "en": "get married",
            "ua": "одружитися",
            "example": "We're going to get married in June."
          },
          {
            "en": "celebrate",
            "ua": "святкувати",
            "example": "How did you celebrate your last birthday?"
          },
          {
            "en": "graduate",
            "ua": "закінчити університет",
            "example": "She will graduate from university next year."
          },
          {
            "en": "move house",
            "ua": "переїхати",
            "example": "I'm going to move house tomorrow."
          },
          {
            "en": "lose your job",
            "ua": "втратити роботу",
            "example": "Don't worry, you won't lose your job."
          },
          {
            "en": "break your phone",
            "ua": "розбити телефон",
            "example": "Have you ever had to break your phone? I did it by accident!"
          },
          {
            "en": "have an argument",
            "ua": "посваритися",
            "example": "I don't want to have an argument with you."
          },
          {
            "en": "win a competition",
            "ua": "виграти конкурс",
            "example": "Have you ever won a competition? I want to win a competition this year."
          }
        ]
      },
      {
        "title": "Повідомити новини і відреагувати",
        "words": [
          {
            "en": "Guess what",
            "ua": "уяви собі",
            "example": "Guess what! I'm moving house tomorrow."
          },
          {
            "en": "I've got some amazing news",
            "ua": "у мене чудові новини",
            "example": "I've got some amazing news: I'm going to have a baby!"
          },
          {
            "en": "Bad news, I'm afraid",
            "ua": "на жаль, погані новини",
            "example": "Bad news, I'm afraid. I lost my wallet."
          },
          {
            "en": "You won't believe this",
            "ua": "ти не повіриш",
            "example": "You won't believe this, but I got a promotion!"
          },
          {
            "en": "I'm so pleased for you",
            "ua": "я так за тебе радий",
            "example": "That's wonderful news! I'm so pleased for you."
          },
          {
            "en": "Congratulations",
            "ua": "вітаю",
            "example": "Congratulations! Well done!"
          },
          {
            "en": "What a shame",
            "ua": "як шкода",
            "example": "You failed? What a shame."
          },
          {
            "en": "I'm sorry to hear that",
            "ua": "мені шкода це чути",
            "example": "You lost your job? I'm sorry to hear that."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "B1",
    "lesson": "5D",
    "title": "B1 · 5D News in the future",
    "parts": [
      {
        "title": "Новини",
        "words": [
          {
            "en": "print media",
            "ua": "друковані ЗМІ",
            "example": "I think print media will disappear."
          },
          {
            "en": "celebrities",
            "ua": "знаменитості",
            "example": "Celebrities are going to be more prominent in the news."
          },
          {
            "en": "influencers",
            "ua": "інфлюенсери",
            "example": "Influencers will probably share more news."
          },
          {
            "en": "local news",
            "ua": "місцеві новини",
            "example": "I'm really interested in local news."
          },
          {
            "en": "subscribe",
            "ua": "підписатися",
            "example": "Click here to subscribe."
          },
          {
            "en": "fake news",
            "ua": "фейкові новини",
            "example": "It's hard to distinguish real news from fake news."
          },
          {
            "en": "advertising",
            "ua": "реклама",
            "example": "We won't use advertising."
          }
        ]
      },
      {
        "title": "Прогнози",
        "words": [
          {
            "en": "will definitely",
            "ua": "точно буде",
            "example": "It will definitely have a section for sport."
          },
          {
            "en": "probably won't",
            "ua": "мабуть, не",
            "example": "It probably won't have adverts."
          },
          {
            "en": "might",
            "ua": "можливо",
            "example": "It might have a quiz every day."
          },
          {
            "en": "going to",
            "ua": "збирається (є ознаки)",
            "example": "Look at those clouds — it's going to rain!"
          },
          {
            "en": "Users will be able to",
            "ua": "користувачі зможуть",
            "example": "Users will be able to share stories."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "B1",
    "lesson": "6A",
    "title": "B1 · 6A The two Pablos",
    "parts": [
      {
        "title": "Мистецтво",
        "words": [
          {
            "en": "the arts",
            "ua": "мистецтво (музика, література, живопис, кіно)",
            "example": "In the arts, Picasso and Casals are world famous."
          },
          {
            "en": "painter",
            "ua": "художник",
            "example": "Picasso was possibly the greatest painter of the twentieth century."
          },
          {
            "en": "musician",
            "ua": "музикант",
            "example": "Casals was one of Spain's greatest musicians."
          },
          {
            "en": "composer",
            "ua": "композитор",
            "example": "He later became famous for his performances of this composer's music."
          },
          {
            "en": "performer",
            "ua": "виконавець",
            "example": "Casals was a great performer."
          },
          {
            "en": "recordings",
            "ua": "записи",
            "example": "His recordings continue to influence musicians today."
          },
          {
            "en": "works of art",
            "ua": "твори мистецтва",
            "example": "Picasso produced thousands of works of art."
          },
          {
            "en": "style",
            "ua": "стиль",
            "example": "He painted in many different styles."
          },
          {
            "en": "subjects",
            "ua": "теми, сюжети",
            "example": "He painted many different subjects."
          },
          {
            "en": "image",
            "ua": "зображення",
            "example": "He created some of the most famous images of the century."
          }
        ]
      },
      {
        "title": "Мистецтво: люди, місця, речі",
        "words": [
          {
            "en": "dancer",
            "ua": "танцівник",
            "example": "She was a dancer in the 1920s."
          },
          {
            "en": "architect",
            "ua": "архітектор",
            "example": "The architect was working on the plan for years."
          },
          {
            "en": "photographer",
            "ua": "фотограф",
            "example": "It's showing photos by my favourite photographer."
          },
          {
            "en": "audience",
            "ua": "глядачі, публіка",
            "example": "The show had hundreds of people in the audience every night."
          },
          {
            "en": "studio",
            "ua": "студія, майстерня",
            "example": "You can visit the artist's studio."
          },
          {
            "en": "art gallery",
            "ua": "художня галерея",
            "example": "I went to the art gallery yesterday."
          },
          {
            "en": "venues",
            "ua": "місця проведення (концертів, вистав)",
            "example": "She danced in lots of famous venues in Paris."
          },
          {
            "en": "show",
            "ua": "шоу, вистава",
            "example": "The show became famous because of its great music."
          },
          {
            "en": "drawings",
            "ua": "малюнки",
            "example": "You can see many of her drawings in pencil there."
          },
          {
            "en": "sketches",
            "ua": "ескізи",
            "example": "He drew over fifty sketches before he chose the best design."
          }
        ]
      },
      {
        "title": "used to",
        "words": [
          {
            "en": "used to",
            "ua": "колись (звичка в минулому)",
            "example": "He used to draw at school."
          },
          {
            "en": "didn't use to",
            "ua": "раніше не",
            "example": "I didn't use to like vegetables."
          },
          {
            "en": "Did you use to",
            "ua": "Ти раніше …?",
            "example": "Did you use to play an instrument?"
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "B1",
    "lesson": "6B",
    "title": "B1 · 6B Be creative",
    "parts": [
      {
        "title": "Творчість: споріднені слова",
        "words": [
          {
            "en": "talent",
            "ua": "талант",
            "example": "You don't have to have more talent than everyone else."
          },
          {
            "en": "talented",
            "ua": "талановитий",
            "example": "In what ways are you talented?"
          },
          {
            "en": "imagination",
            "ua": "уява",
            "example": "All you need is a little imagination."
          },
          {
            "en": "imaginative",
            "ua": "з багатою уявою",
            "example": "He's a skilful and imaginative cook."
          },
          {
            "en": "imagine",
            "ua": "уявляти",
            "example": "It is easy to imagine that creativity is important."
          },
          {
            "en": "create",
            "ua": "створювати",
            "example": "You can create something new and exciting."
          },
          {
            "en": "creative",
            "ua": "творчий, креативний",
            "example": "All of these are creative activities."
          },
          {
            "en": "creativity",
            "ua": "креативність",
            "example": "Creativity is perhaps the most important skill for the future."
          },
          {
            "en": "artistic",
            "ua": "художній, творчий",
            "example": "You might not be very artistic."
          },
          {
            "en": "photography",
            "ua": "фотографія (заняття)",
            "example": "Perhaps you are keen on photography."
          },
          {
            "en": "photographic",
            "ua": "фотографічний",
            "example": "Use your photographic abilities to take pictures."
          },
          {
            "en": "skill",
            "ua": "вміння, навичка",
            "example": "Your painting skills may not be brilliant."
          },
          {
            "en": "skilful",
            "ua": "вправний",
            "example": "She's a skilful cook."
          },
          {
            "en": "original",
            "ua": "оригінальний",
            "example": "He enjoys creating new and original recipes."
          }
        ]
      },
      {
        "title": "Відгук: слова-зв'язки",
        "words": [
          {
            "en": "although",
            "ua": "хоча",
            "example": "The food was delicious, although the service was slow."
          },
          {
            "en": "while",
            "ua": "хоча; тоді як",
            "example": "While it is busy, the atmosphere is friendly."
          },
          {
            "en": "unless",
            "ua": "якщо не",
            "example": "Don't buy this album unless you're already a fan."
          },
          {
            "en": "because of",
            "ua": "через, завдяки",
            "example": "I would recommend it because of the food."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "B1",
    "lesson": "6C",
    "title": "B1 · 6C Why do you think that?",
    "parts": [
      {
        "title": "Сильні прикметники",
        "words": [
          {
            "en": "terrible",
            "ua": "жахливий (дуже поганий)",
            "example": "It's terrible. It takes up loads of memory!"
          },
          {
            "en": "horrible",
            "ua": "огидний, жахливий",
            "example": "I think it looks horrible."
          },
          {
            "en": "fantastic",
            "ua": "фантастичний (дуже добрий)",
            "example": "It was fantastic! The acting was really good."
          },
          {
            "en": "outstanding",
            "ua": "видатний",
            "example": "It was really outstanding. All the flavours were amazing!"
          },
          {
            "en": "fascinating",
            "ua": "захопливий (дуже цікавий)",
            "example": "The curved walls are fascinating when the sun shines."
          },
          {
            "en": "huge",
            "ua": "величезний",
            "example": "It's in the city centre and it's huge."
          },
          {
            "en": "tiny",
            "ua": "крихітний",
            "example": "It's tiny! I could hardly see it."
          },
          {
            "en": "essential",
            "ua": "необхідний (дуже важливий)",
            "example": "It's essential if you want to get fit."
          },
          {
            "en": "impossible",
            "ua": "неможливий (дуже складний)",
            "example": "The plot was impossible to understand."
          },
          {
            "en": "absolutely",
            "ua": "абсолютно (з сильними прикметниками)",
            "example": "It was absolutely fantastic!"
          }
        ]
      },
      {
        "title": "Думки та причини",
        "words": [
          {
            "en": "What did you think of",
            "ua": "що ти думаєш про",
            "example": "What did you think of the film?"
          },
          {
            "en": "In my view",
            "ua": "на мою думку",
            "example": "In my view, it's a really new and exciting design."
          },
          {
            "en": "For me",
            "ua": "як на мене",
            "example": "For me, it has no meaning."
          },
          {
            "en": "I would say",
            "ua": "я б сказав",
            "example": "I would say it's his best one."
          },
          {
            "en": "What makes you say that",
            "ua": "чому ти так вважаєш",
            "example": "Really? What makes you say that?"
          },
          {
            "en": "The reason is",
            "ua": "причина в тому, що",
            "example": "The reason is, I don't like black and white photos."
          },
          {
            "en": "we're all different",
            "ua": "ми всі різні",
            "example": "I suppose we're all different."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "B1",
    "lesson": "6D",
    "title": "B1 · 6D An artist at work",
    "parts": [
      {
        "title": "Present perfect: for, since, yet",
        "words": [
          {
            "en": "for",
            "ua": "протягом (період)",
            "example": "I've lived in Berlin for eighteen years."
          },
          {
            "en": "since",
            "ua": "з (момент)",
            "example": "He's worked here since 2021."
          },
          {
            "en": "yet",
            "ua": "ще (не); вже (в питаннях)",
            "example": "Rosa hasn't arrived yet."
          }
        ]
      },
      {
        "title": "Художник і нагорода",
        "words": [
          {
            "en": "contemporary",
            "ua": "сучасний",
            "example": "He is one of the top contemporary artists."
          },
          {
            "en": "sculpture",
            "ua": "скульптура",
            "example": "The sculpture goes to a costume maker."
          },
          {
            "en": "sketch",
            "ua": "робити ескіз",
            "example": "Yinka likes to sketch his idea on paper first."
          },
          {
            "en": "genius",
            "ua": "геній",
            "example": "I'd like to nominate him for the creative genius award."
          },
          {
            "en": "nominate",
            "ua": "номінувати",
            "example": "I'm going to nominate my friend Marco."
          },
          {
            "en": "deserves",
            "ua": "заслуговує",
            "example": "I think Marco deserves the award."
          },
          {
            "en": "award",
            "ua": "нагорода",
            "example": "He deserves the award because he is so creative."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "B1",
    "lesson": "7A",
    "title": "B1 · 7A Good tourists",
    "parts": [
      {
        "title": "Подорожі та туризм",
        "words": [
          {
            "en": "tourist destinations",
            "ua": "туристичні місця",
            "example": "Spain and Japan are popular tourist destinations."
          },
          {
            "en": "out of season",
            "ua": "не в сезон",
            "example": "Travel out of season when there are not so many tourists."
          },
          {
            "en": "customs",
            "ua": "звичаї",
            "example": "It's important to respect local customs."
          },
          {
            "en": "culture",
            "ua": "культура",
            "example": "Family life is very important in Italian culture."
          },
          {
            "en": "celebrations",
            "ua": "свята, святкування",
            "example": "It's a time for family celebrations."
          },
          {
            "en": "festivals",
            "ua": "фестивалі, свята",
            "example": "Chinese New Year is one of China's most important festivals."
          },
          {
            "en": "weekend trip",
            "ua": "поїздка на вихідні",
            "example": "We're going on a weekend trip to the Lake District."
          },
          {
            "en": "go sightseeing",
            "ua": "оглядати визначні місця",
            "example": "I'd prefer not to go sightseeing today."
          },
          {
            "en": "tourist attractions",
            "ua": "туристичні пам'ятки",
            "example": "We saw all the main tourist attractions."
          },
          {
            "en": "queues",
            "ua": "черги",
            "example": "I hate standing in queues."
          },
          {
            "en": "traffic jams",
            "ua": "затори",
            "example": "There are often traffic jams on the way to the beach."
          }
        ]
      },
      {
        "title": "Подорожі: Vocabulary Bank",
        "words": [
          {
            "en": "accommodation",
            "ua": "житло",
            "example": "It's not easy to find cheap accommodation."
          },
          {
            "en": "luggage",
            "ua": "багаж",
            "example": "You can't take all that luggage on the plane!"
          },
          {
            "en": "check-in",
            "ua": "реєстрація",
            "example": "I'll meet you at the check-in desk."
          },
          {
            "en": "backpacker",
            "ua": "бекпекер",
            "example": "I travelled around Europe with another backpacker."
          },
          {
            "en": "exchange rate",
            "ua": "курс обміну",
            "example": "Is the exchange rate better here or in the hotel?"
          },
          {
            "en": "city break",
            "ua": "коротка поїздка в місто",
            "example": "We've booked a city break to Venice."
          },
          {
            "en": "souvenir",
            "ua": "сувенір",
            "example": "I'd like to buy a souvenir to take home."
          },
          {
            "en": "monument",
            "ua": "пам'ятник",
            "example": "I took photos of the historical monuments."
          },
          {
            "en": "resort",
            "ua": "курорт",
            "example": "It's a beautiful resort on the Pacific coast."
          },
          {
            "en": "nightlife",
            "ua": "нічне життя",
            "example": "The resort has a great nightlife."
          },
          {
            "en": "book a tour",
            "ua": "замовити екскурсію",
            "example": "Let's book a tour of the historical centre."
          },
          {
            "en": "rent bicycles",
            "ua": "орендувати велосипеди",
            "example": "We should rent bicycles and cycle around the island."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "B1",
    "lesson": "7B",
    "title": "B1 · 7B Globetrotters",
    "parts": [
      {
        "title": "Кількість",
        "words": [
          {
            "en": "hardly any",
            "ua": "майже жодних",
            "example": "I have hardly any friends here."
          },
          {
            "en": "a few",
            "ua": "декілька (злічувані)",
            "example": "She knows a few actors."
          },
          {
            "en": "a bit of",
            "ua": "трохи (незлічувані)",
            "example": "I need a bit of help."
          },
          {
            "en": "plenty of",
            "ua": "багато, достатньо",
            "example": "We have plenty of time."
          },
          {
            "en": "too much",
            "ua": "занадто багато (незлічувані)",
            "example": "There's too much salt on this meat."
          },
          {
            "en": "too many",
            "ua": "занадто багато (злічувані)",
            "example": "There are too many people here."
          },
          {
            "en": "enough",
            "ua": "достатньо",
            "example": "There isn't enough time."
          },
          {
            "en": "lots of",
            "ua": "багато",
            "example": "Lots of people my age travel abroad."
          }
        ]
      },
      {
        "title": "Нові враження",
        "words": [
          {
            "en": "surprising",
            "ua": "дивовижний, несподіваний",
            "example": "Everything was surprising to me."
          },
          {
            "en": "strange",
            "ua": "дивний",
            "example": "It was strange to see a mango tree in my garden."
          },
          {
            "en": "heard of",
            "ua": "чув про",
            "example": "A shop sold lots of fruits I'd never heard of."
          },
          {
            "en": "realise",
            "ua": "усвідомити",
            "example": "It was strange to realise this heat was normal."
          },
          {
            "en": "explored",
            "ua": "досліджував",
            "example": "I explored the town."
          },
          {
            "en": "came across",
            "ua": "випадково натрапив на",
            "example": "I came across a few cafés."
          },
          {
            "en": "notice",
            "ua": "помічати",
            "example": "They didn't seem to notice the stranger."
          },
          {
            "en": "accepted",
            "ua": "прийняли (до свого кола)",
            "example": "They accepted me."
          },
          {
            "en": "expected",
            "ua": "очікував",
            "example": "I'd expected to be lonely."
          }
        ]
      },
      {
        "title": "Природа",
        "words": [
          {
            "en": "coast",
            "ua": "узбережжя",
            "example": "I walked along the coast every morning."
          },
          {
            "en": "countryside",
            "ua": "сільська місцевість",
            "example": "I prefer the countryside now."
          },
          {
            "en": "jungle",
            "ua": "джунглі",
            "example": "I'd like to explore a jungle."
          },
          {
            "en": "mountain range",
            "ua": "гірський хребет",
            "example": "The Alps are a famous mountain range."
          },
          {
            "en": "national park",
            "ua": "національний парк",
            "example": "I saw elephants in the Kruger National Park."
          },
          {
            "en": "rainforest",
            "ua": "тропічний ліс",
            "example": "The Amazon is the world's largest rainforest."
          },
          {
            "en": "seaside",
            "ua": "морське узбережжя",
            "example": "As a child, I loved going to the seaside."
          },
          {
            "en": "stream",
            "ua": "струмок",
            "example": "I used to go fishing by a small stream."
          },
          {
            "en": "valley",
            "ua": "долина",
            "example": "We live at the bottom of a valley."
          },
          {
            "en": "waterfall",
            "ua": "водоспад",
            "example": "Angel Falls is the biggest waterfall in Venezuela."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "B1",
    "lesson": "7C",
    "title": "B1 · 7C Recommendations",
    "parts": [
      {
        "title": "Описати місце",
        "words": [
          {
            "en": "ancient",
            "ua": "стародавній",
            "example": "This ancient bridge is over 800 years old."
          },
          {
            "en": "modern",
            "ua": "сучасний",
            "example": "Shanghai is a vibrant, exciting and modern city."
          },
          {
            "en": "narrow",
            "ua": "вузький",
            "example": "The streets are so narrow you can't drive down them."
          },
          {
            "en": "wide",
            "ua": "широкий",
            "example": "The river is 500 m wide."
          },
          {
            "en": "peaceful",
            "ua": "спокійний, мирний",
            "example": "I love sitting in the park — it's so peaceful."
          },
          {
            "en": "wooden",
            "ua": "дерев'яний",
            "example": "Cross the narrow, wooden bridges."
          },
          {
            "en": "colourful",
            "ua": "барвистий",
            "example": "I prefer cities where the buildings are colourful."
          },
          {
            "en": "famous",
            "ua": "відомий",
            "example": "It's famous for its beautiful views."
          },
          {
            "en": "traditional",
            "ua": "традиційний",
            "example": "Enjoy looking at the traditional buildings."
          },
          {
            "en": "historical",
            "ua": "історичний",
            "example": "Walk along the Bund and see the historical buildings."
          },
          {
            "en": "vibrant",
            "ua": "яскравий, енергійний",
            "example": "It's a vibrant, exciting city."
          }
        ]
      },
      {
        "title": "Рекомендації",
        "words": [
          {
            "en": "You absolutely have to",
            "ua": "тобі обов'язково треба",
            "example": "You absolutely have to see the Great Wall."
          },
          {
            "en": "You must",
            "ua": "ти мусиш",
            "example": "You must visit Trastevere."
          },
          {
            "en": "You should definitely",
            "ua": "тобі точно варто",
            "example": "You should definitely visit the museum."
          },
          {
            "en": "Make sure you",
            "ua": "обов'язково",
            "example": "Make sure you try a pastel de nata."
          },
          {
            "en": "one of the best things to do",
            "ua": "одна з найкращих речей",
            "example": "It's one of the best things to do in Mexico."
          },
          {
            "en": "Don't leave without",
            "ua": "не їдь, не",
            "example": "Don't leave without seeing the palace at night."
          },
          {
            "en": "That sounds good",
            "ua": "звучить добре",
            "example": "That sounds good, thanks."
          },
          {
            "en": "How exciting",
            "ua": "як цікаво",
            "example": "Oh, wow! How exciting!"
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "B1",
    "lesson": "7D",
    "title": "B1 · 7D Why travel?",
    "parts": [
      {
        "title": "Зворотні займенники",
        "words": [
          {
            "en": "myself",
            "ua": "себе (я)",
            "example": "I like travelling by myself."
          },
          {
            "en": "yourself",
            "ua": "себе (ти)",
            "example": "Help yourself!"
          },
          {
            "en": "himself",
            "ua": "себе (він)",
            "example": "He made a coffee for himself."
          },
          {
            "en": "herself",
            "ua": "себе (вона)",
            "example": "She works best by herself."
          },
          {
            "en": "itself",
            "ua": "себе (воно)",
            "example": "The light switched itself on."
          },
          {
            "en": "ourselves",
            "ua": "себе (ми)",
            "example": "We made the cake ourselves."
          },
          {
            "en": "yourselves",
            "ua": "себе (ви)",
            "example": "Can you two introduce yourselves?"
          },
          {
            "en": "themselves",
            "ua": "себе (вони)",
            "example": "They introduced themselves."
          },
          {
            "en": "by myself",
            "ua": "сам, на самоті",
            "example": "I prefer going by myself."
          },
          {
            "en": "Enjoy yourself",
            "ua": "гарно провести час",
            "example": "Enjoy yourself at the party!"
          }
        ]
      },
      {
        "title": "Навіщо подорожувати",
        "words": [
          {
            "en": "diverse",
            "ua": "різноманітний",
            "example": "It's such a fantastic, big, diverse country."
          },
          {
            "en": "scenery",
            "ua": "краєвид, пейзаж",
            "example": "The scenery was amazing."
          },
          {
            "en": "a wide variety of",
            "ua": "широкий вибір",
            "example": "There's a wide variety of food to try."
          },
          {
            "en": "lively",
            "ua": "жвавий",
            "example": "It just feels so lively."
          },
          {
            "en": "open our minds",
            "ua": "розширити світогляд",
            "example": "Travel can open our minds."
          },
          {
            "en": "routine",
            "ua": "рутина",
            "example": "When we travel, our routine changes."
          },
          {
            "en": "escape",
            "ua": "втекти, вирватися",
            "example": "We escape from everyday life."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "B1",
    "lesson": "8A",
    "title": "B1 · 8A Practical skills",
    "parts": [
      {
        "title": "Практичні вміння",
        "words": [
          {
            "en": "repair",
            "ua": "ремонтувати",
            "example": "He sometimes has to repair things that go wrong."
          },
          {
            "en": "replace",
            "ua": "замінювати",
            "example": "He has to replace old parts."
          },
          {
            "en": "upload",
            "ua": "завантажувати (в інтернет)",
            "example": "He uploads the videos to YouTube."
          },
          {
            "en": "put up",
            "ua": "повісити, встановити",
            "example": "They put up shelves."
          },
          {
            "en": "arrange",
            "ua": "організувати, домовитися",
            "example": "They arranged access to running water."
          },
          {
            "en": "calculate",
            "ua": "обчислювати",
            "example": "He calculated what size it should be."
          },
          {
            "en": "design",
            "ua": "проектувати",
            "example": "With an architect, he designed the house."
          },
          {
            "en": "install",
            "ua": "встановлювати",
            "example": "He installed electricity in the van."
          },
          {
            "en": "turn into",
            "ua": "перетворити на",
            "example": "Slowly, his hobby began to turn into a real job."
          },
          {
            "en": "solve a problem",
            "ua": "розв'язати проблему",
            "example": "They had to solve a problem with the water."
          }
        ]
      },
      {
        "title": "Фразові дієслова: вміння",
        "words": [
          {
            "en": "pick up",
            "ua": "швидко вивчити",
            "example": "It was easy for her to pick up Portuguese."
          },
          {
            "en": "set up",
            "ua": "заснувати (бізнес)",
            "example": "I'm going to set up my own business."
          },
          {
            "en": "make up",
            "ua": "вигадувати",
            "example": "I can make up songs or stories."
          },
          {
            "en": "work out",
            "ua": "зрозуміти, з'ясувати",
            "example": "I can't work out what it means."
          },
          {
            "en": "look after",
            "ua": "доглядати",
            "example": "I have to look after my little cousin."
          },
          {
            "en": "get on with",
            "ua": "ладнати з",
            "example": "I don't get on with my boss."
          },
          {
            "en": "take up",
            "ua": "почати займатися",
            "example": "She decided to take up the guitar."
          },
          {
            "en": "come up with",
            "ua": "придумати",
            "example": "We need someone who can come up with great ideas."
          }
        ]
      },
      {
        "title": "can, could, be able to",
        "words": [
          {
            "en": "can",
            "ua": "можу, вмію",
            "example": "I can fix a roof."
          },
          {
            "en": "could",
            "ua": "міг, умів",
            "example": "I could draw quite well."
          },
          {
            "en": "be able to",
            "ua": "бути здатним",
            "example": "I'd like to be able to install a washing machine."
          },
          {
            "en": "was able to",
            "ua": "зміг (конкретний раз)",
            "example": "When the boat sank, we were able to swim to safety. I was able to help."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "B1",
    "lesson": "8B",
    "title": "B1 · 8B Video",
    "parts": [
      {
        "title": "Відео",
        "words": [
          {
            "en": "clip",
            "ua": "кліп, уривок",
            "example": "A video clip is a short piece from a longer video."
          },
          {
            "en": "share",
            "ua": "поширювати",
            "example": "If you share a video, you send it to other people."
          },
          {
            "en": "edit",
            "ua": "редагувати, монтувати",
            "example": "When you edit a video, you keep the best parts."
          },
          {
            "en": "like",
            "ua": "вподобати",
            "example": "You might like the video."
          },
          {
            "en": "comment on",
            "ua": "коментувати",
            "example": "Do you ever comment on videos online?"
          },
          {
            "en": "make videos",
            "ua": "знімати відео",
            "example": "A lot of people make videos for marketing."
          },
          {
            "en": "video podcast",
            "ua": "відеоподкаст",
            "example": "A video podcast is often called a vlog."
          },
          {
            "en": "viewer",
            "ua": "глядач",
            "example": "The host chats to the viewer."
          },
          {
            "en": "host",
            "ua": "ведучий",
            "example": "The host is filmed eating a large meal."
          },
          {
            "en": "appealing",
            "ua": "привабливий",
            "example": "Videos are naturally appealing."
          },
          {
            "en": "absorb",
            "ua": "засвоювати",
            "example": "We absorb information more quickly from videos."
          },
          {
            "en": "stay focused",
            "ua": "залишатися зосередженим",
            "example": "Students feel more motivated to stay focused."
          },
          {
            "en": "influence",
            "ua": "впливати",
            "example": "Videos can influence people."
          }
        ]
      },
      {
        "title": "Техніка 1",
        "words": [
          {
            "en": "plug it in",
            "ua": "увімкнути в розетку",
            "example": "First, plug it in at the wall."
          },
          {
            "en": "switch it on",
            "ua": "увімкнути",
            "example": "Then switch it on."
          },
          {
            "en": "press the button",
            "ua": "натиснути кнопку",
            "example": "Press the button to start it."
          },
          {
            "en": "unplug",
            "ua": "вимкнути з розетки",
            "example": "Always unplug it before you do anything else."
          },
          {
            "en": "switch off",
            "ua": "вимкнути",
            "example": "Please switch off the lights."
          },
          {
            "en": "shut it down",
            "ua": "вимкнути (комп'ютер)",
            "example": "Shut it down and then restart it."
          },
          {
            "en": "restart",
            "ua": "перезапустити",
            "example": "Shut it down and then restart it."
          },
          {
            "en": "charge",
            "ua": "заряджати",
            "example": "Is there somewhere I can charge it?"
          },
          {
            "en": "ran out of charge",
            "ua": "розрядився",
            "example": "My phone ran out of charge."
          },
          {
            "en": "install an update",
            "ua": "встановити оновлення",
            "example": "It says I need to install an update."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "B1",
    "lesson": "8C",
    "title": "B1 · 8C Technical problems",
    "parts": [
      {
        "title": "Технічні проблеми",
        "words": [
          {
            "en": "isn't working",
            "ua": "не працює",
            "example": "My phone isn't working."
          },
          {
            "en": "deleted",
            "ua": "видалив",
            "example": "I've just deleted the files by mistake."
          },
          {
            "en": "out of order",
            "ua": "не працює (про апарат)",
            "example": "The photocopier is out of order."
          },
          {
            "en": "crashing",
            "ua": "зависати, вилітати",
            "example": "My computer keeps crashing."
          },
          {
            "en": "attachment",
            "ua": "вкладення",
            "example": "I can't open the attachment."
          },
          {
            "en": "password",
            "ua": "пароль",
            "example": "I've forgotten my password."
          },
          {
            "en": "internet connection",
            "ua": "інтернет-з'єднання",
            "example": "I have a slow internet connection."
          },
          {
            "en": "broken",
            "ua": "зламаний",
            "example": "The printer is broken."
          },
          {
            "en": "cut off",
            "ua": "роз'єднати (дзвінок)",
            "example": "We got cut off after a few minutes."
          }
        ]
      },
      {
        "title": "Техніка 2",
        "words": [
          {
            "en": "socket",
            "ua": "розетка",
            "example": "There's a socket next to the TV."
          },
          {
            "en": "keyboard",
            "ua": "клавіатура",
            "example": "The keyboard is fine but the screen is broken."
          },
          {
            "en": "screen",
            "ua": "екран",
            "example": "How much time do you spend in front of a screen?"
          },
          {
            "en": "PIN",
            "ua": "PIN-код",
            "example": "Just type in your PIN."
          },
          {
            "en": "files",
            "ua": "файли",
            "example": "Do you have the electronic files in a folder?"
          },
          {
            "en": "USB storage device",
            "ua": "флешка",
            "example": "I put them all on this USB storage device."
          },
          {
            "en": "cable",
            "ua": "кабель",
            "example": "Is this the right cable?"
          },
          {
            "en": "credit card",
            "ua": "кредитна картка",
            "example": "Can I pay by credit card?"
          }
        ]
      },
      {
        "title": "Описати проблему і порадити",
        "words": [
          {
            "en": "There's a problem with",
            "ua": "є проблема з",
            "example": "There's a problem with my laptop."
          },
          {
            "en": "It keeps",
            "ua": "він постійно",
            "example": "It keeps crashing."
          },
          {
            "en": "It won't",
            "ua": "він не хоче",
            "example": "It won't save the file."
          },
          {
            "en": "Have you tried",
            "ua": "ти пробував",
            "example": "Have you tried switching it off and on again?"
          },
          {
            "en": "Have you checked",
            "ua": "ти перевірив",
            "example": "Have you checked that it's plugged in?"
          },
          {
            "en": "Maybe you need to",
            "ua": "можливо, тобі треба",
            "example": "Maybe you need to replace the batteries."
          },
          {
            "en": "It's working now",
            "ua": "тепер працює",
            "example": "Great, it's working now!"
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "B1",
    "lesson": "8D",
    "title": "B1 · 8D Learning languages",
    "parts": [
      {
        "title": "Дієслова + -ing",
        "words": [
          {
            "en": "enjoy",
            "ua": "отримувати задоволення",
            "example": "I enjoy learning Chinese."
          },
          {
            "en": "practise",
            "ua": "практикувати",
            "example": "She practises listening to English every day."
          },
          {
            "en": "recommend",
            "ua": "рекомендувати",
            "example": "I recommend using an app."
          },
          {
            "en": "suggest",
            "ua": "пропонувати",
            "example": "I suggest doing a course."
          },
          {
            "en": "keep",
            "ua": "продовжувати",
            "example": "Keep working!"
          },
          {
            "en": "imagine",
            "ua": "уявляти",
            "example": "Can you imagine speaking eleven languages?"
          },
          {
            "en": "can't stand",
            "ua": "терпіти не можу",
            "example": "I can't stand doing housework."
          },
          {
            "en": "look forward to",
            "ua": "з нетерпінням чекати",
            "example": "I look forward to hearing from you."
          },
          {
            "en": "wouldn't mind",
            "ua": "був би не проти",
            "example": "I wouldn't mind trying that."
          }
        ]
      },
      {
        "title": "Вивчення мов",
        "words": [
          {
            "en": "pick up",
            "ua": "засвоювати",
            "example": "We pick up over 1,000 new words every year."
          },
          {
            "en": "joining a class",
            "ua": "записатися на курс",
            "example": "Joining a class is a good way to start."
          },
          {
            "en": "one-to-one lessons",
            "ua": "індивідуальні уроки",
            "example": "I take one-to-one lessons twice a week."
          },
          {
            "en": "language-learning apps",
            "ua": "застосунки для вивчення мов",
            "example": "I use language-learning apps every day."
          },
          {
            "en": "podcasts",
            "ua": "подкасти",
            "example": "I listen to podcasts in English."
          },
          {
            "en": "the basics",
            "ua": "основи",
            "example": "You need to know the basics."
          },
          {
            "en": "It takes a long time to",
            "ua": "потрібно багато часу, щоб",
            "example": "It takes a long time to learn a language."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "A2",
    "lesson": "1A",
    "title": "A2 · 1A Hi!",
    "parts": [
      {
        "title": "Роботи (jobs)",
        "words": [
          {
            "en": "doctor",
            "ua": "лікар",
            "example": "My sister is a doctor in a big hospital."
          },
          {
            "en": "nurse",
            "ua": "медсестра / медбрат",
            "example": "He works as a nurse at night."
          },
          {
            "en": "actor",
            "ua": "актор",
            "example": "Sam is an actor and he works in a theatre."
          },
          {
            "en": "police officer",
            "ua": "поліцейський",
            "example": "My uncle is a police officer."
          },
          {
            "en": "shop assistant",
            "ua": "продавець-консультант",
            "example": "Susie works as a shop assistant in a ski shop."
          },
          {
            "en": "engineer",
            "ua": "інженер",
            "example": "She's an engineer. She works for a big company."
          },
          {
            "en": "lawyer",
            "ua": "юрист",
            "example": "My cousin is a lawyer in the city centre."
          },
          {
            "en": "pilot",
            "ua": "пілот",
            "example": "On Saturdays he's a pilot and flies a small plane."
          },
          {
            "en": "scientist",
            "ua": "науковець",
            "example": "A scientist works in a laboratory."
          },
          {
            "en": "writer",
            "ua": "письменник",
            "example": "My favourite writer lives in London."
          },
          {
            "en": "digital designer",
            "ua": "цифровий дизайнер",
            "example": "I'm a digital designer and I work from home."
          },
          {
            "en": "retired",
            "ua": "на пенсії",
            "example": "My grandad is retired. He doesn't work now."
          },
          {
            "en": "unemployed",
            "ua": "безробітний",
            "example": "I'm unemployed. I don't have a job at the moment."
          }
        ]
      },
      {
        "title": "Слова-павутинки (word webs)",
        "words": [
          {
            "en": "football player",
            "ua": "футболіст",
            "example": "He wants to be a football player."
          },
          {
            "en": "hotel manager",
            "ua": "менеджер готелю",
            "example": "Xavier is a hotel manager."
          },
          {
            "en": "bus driver",
            "ua": "водій автобуса",
            "example": "My dad is a bus driver."
          },
          {
            "en": "taxi driver",
            "ua": "таксист",
            "example": "Maybe a taxi driver, not a train driver."
          },
          {
            "en": "university student",
            "ua": "студент університету",
            "example": "I'm a university student. I study Law."
          },
          {
            "en": "law student",
            "ua": "студент-юрист",
            "example": "My brother is a law student."
          },
          {
            "en": "farm worker",
            "ua": "працівник ферми",
            "example": "A farm worker gets up very early."
          }
        ]
      },
      {
        "title": "Знайомство (meeting people)",
        "words": [
          {
            "en": "Nice to meet you",
            "ua": "Приємно познайомитися",
            "example": "Hi, I'm Anita. Nice to meet you."
          },
          {
            "en": "How do you know each other",
            "ua": "Звідки ви знаєте одне одного?",
            "example": "How do you know each other? Our children go to the same school."
          },
          {
            "en": "What do you do",
            "ua": "Ким ти працюєш?",
            "example": "What do you do? I'm a waiter."
          },
          {
            "en": "work together",
            "ua": "працювати разом",
            "example": "Do you work with Pietro? Yes, we work together."
          },
          {
            "en": "nationality",
            "ua": "національність",
            "example": "What's your nationality? I'm Ukrainian."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "A2",
    "lesson": "1B",
    "title": "A2 · 1B Same but different",
    "parts": [
      {
        "title": "Дієслівні вирази (verb phrases)",
        "words": [
          {
            "en": "work from home",
            "ua": "працювати з дому",
            "example": "I work from home, from my flat near the city centre."
          },
          {
            "en": "work for a company",
            "ua": "працювати в компанії",
            "example": "Does she work for a company?"
          },
          {
            "en": "get up early",
            "ua": "рано вставати",
            "example": "I get up early for video calls."
          },
          {
            "en": "live alone",
            "ua": "жити самому",
            "example": "My grandma doesn't want to live alone."
          },
          {
            "en": "live in a village",
            "ua": "жити в селі",
            "example": "I'd love to live in a village."
          },
          {
            "en": "have a lot of money",
            "ua": "мати багато грошей",
            "example": "He doesn't have a lot of money."
          },
          {
            "en": "study hard",
            "ua": "старанно вчитися",
            "example": "You need to study hard every day."
          },
          {
            "en": "go out a lot",
            "ua": "часто кудись ходити",
            "example": "I go out a lot to local restaurants."
          },
          {
            "en": "go to bed late",
            "ua": "пізно лягати спати",
            "example": "Students often go to bed late."
          },
          {
            "en": "teach students",
            "ua": "навчати студентів",
            "example": "I teach students at a university."
          },
          {
            "en": "play the guitar",
            "ua": "грати на гітарі",
            "example": "Can you play the guitar?"
          },
          {
            "en": "play in a band",
            "ua": "грати в гурті",
            "example": "My brother wants to play in a band."
          }
        ]
      },
      {
        "title": "Слова з тексту (twins)",
        "words": [
          {
            "en": "twin",
            "ua": "близнюк",
            "example": "My twin brother and I are very different."
          },
          {
            "en": "businessman",
            "ua": "бізнесмен",
            "example": "I'm the businessman in the family."
          },
          {
            "en": "vegetarian",
            "ua": "вегетаріанець",
            "example": "Sam is a vegetarian and he cooks at home."
          },
          {
            "en": "have in common",
            "ua": "мати спільне",
            "example": "What do they have in common?"
          },
          {
            "en": "both",
            "ua": "обидва",
            "example": "We both like music."
          },
          {
            "en": "each other",
            "ua": "одне одного",
            "example": "The brothers like each other."
          },
          {
            "en": "crazy",
            "ua": "божевільний",
            "example": "I think his work is crazy."
          },
          {
            "en": "prefer",
            "ua": "надавати перевагу",
            "example": "He likes jazz, but I prefer indie concerts."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "A2",
    "lesson": "1C",
    "title": "A2 · 1C Let's meet",
    "parts": [
      {
        "title": "Почуття (adjectives for feelings)",
        "words": [
          {
            "en": "all right",
            "ua": "нормально, в порядку",
            "example": "I'm all right, thanks. You?"
          },
          {
            "en": "angry",
            "ua": "злий, сердитий",
            "example": "I'm really angry at my manager."
          },
          {
            "en": "bored",
            "ua": "якому нудно",
            "example": "I'm bored. Do you want to do something today?"
          },
          {
            "en": "hungry",
            "ua": "голодний",
            "example": "I'm really hungry. Let's have something to eat."
          },
          {
            "en": "ill",
            "ua": "хворий",
            "example": "Greg is at the doctor's because he's ill."
          },
          {
            "en": "relaxed",
            "ua": "розслаблений",
            "example": "I always feel relaxed after a hot bath."
          },
          {
            "en": "thirsty",
            "ua": "спраглий (хоче пити)",
            "example": "Can I have some water? I'm thirsty."
          },
          {
            "en": "tired",
            "ua": "втомлений",
            "example": "I feel really tired. What about tomorrow morning?"
          }
        ]
      },
      {
        "title": "Часові вирази (time phrases)",
        "words": [
          {
            "en": "at noon",
            "ua": "опівдні",
            "example": "Do we have a class today? Yes, it's at noon."
          },
          {
            "en": "at the weekend",
            "ua": "на вихідних",
            "example": "Let's play football at the weekend."
          },
          {
            "en": "on Saturday",
            "ua": "у суботу",
            "example": "Can we meet for a coffee on Saturday?"
          },
          {
            "en": "this evening",
            "ua": "сьогодні ввечері",
            "example": "Can we do something this evening?"
          },
          {
            "en": "next week",
            "ua": "наступного тижня",
            "example": "Do we have a class next week?"
          },
          {
            "en": "tomorrow morning",
            "ua": "завтра вранці",
            "example": "I'm busy today. What about tomorrow morning?"
          },
          {
            "en": "tonight",
            "ua": "сьогодні ввечері / вночі",
            "example": "I need to study for a test tonight."
          }
        ]
      },
      {
        "title": "Пропозиції (suggestions)",
        "words": [
          {
            "en": "Let's",
            "ua": "Давай…",
            "example": "Let's try that new café near me."
          },
          {
            "en": "Can we",
            "ua": "Можемо ми…?",
            "example": "Can we meet for a coffee?"
          },
          {
            "en": "Would you like to",
            "ua": "Хочеш…?",
            "example": "Would you like to see a film?"
          },
          {
            "en": "How about",
            "ua": "Як щодо…?",
            "example": "What time? How about ten?"
          },
          {
            "en": "What about",
            "ua": "Як щодо…?",
            "example": "Sorry, I'm busy. What about six o'clock?"
          },
          {
            "en": "Sure, that's fine",
            "ua": "Так, добре",
            "example": "Sure, that's fine. See you there."
          },
          {
            "en": "Another time",
            "ua": "Іншим разом",
            "example": "Sorry, I can't. Another time?"
          },
          {
            "en": "I'd love to",
            "ua": "Із задоволенням",
            "example": "Would you like to play tennis? I'd love to!"
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "A2",
    "lesson": "1D",
    "title": "A2 · 1D Family and friends",
    "parts": [
      {
        "title": "Родина (family)",
        "words": [
          {
            "en": "parents",
            "ua": "батьки",
            "example": "My parents' names are Daniel and Monica."
          },
          {
            "en": "grandparents",
            "ua": "бабуся й дідусь",
            "example": "My grandparents live in a village."
          },
          {
            "en": "grandmother",
            "ua": "бабуся",
            "example": "My grandmother is eighty years old."
          },
          {
            "en": "grandfather",
            "ua": "дідусь",
            "example": "My grandfather is retired."
          },
          {
            "en": "aunt",
            "ua": "тітка",
            "example": "Hanna is my father's sister, so she's my aunt."
          },
          {
            "en": "uncle",
            "ua": "дядько",
            "example": "My uncle lives in Canada."
          },
          {
            "en": "cousin",
            "ua": "двоюрідний брат / сестра",
            "example": "My cousin is my aunt's son."
          },
          {
            "en": "nephew",
            "ua": "племінник",
            "example": "My sister's son is my nephew."
          },
          {
            "en": "niece",
            "ua": "племінниця",
            "example": "My brother's daughter is my niece."
          },
          {
            "en": "husband",
            "ua": "чоловік (у шлюбі)",
            "example": "Her husband's name is Marcel."
          },
          {
            "en": "wife",
            "ua": "дружина",
            "example": "I'm married and my wife's name is Rachel."
          },
          {
            "en": "kids",
            "ua": "діти (розм.)",
            "example": "My sister is married with two kids."
          },
          {
            "en": "married",
            "ua": "одружений, заміжня",
            "example": "Marcella is married and has one child."
          },
          {
            "en": "single",
            "ua": "неодружений",
            "example": "Greta is a lawyer and she's single."
          },
          {
            "en": "only child",
            "ua": "єдина дитина",
            "example": "I don't have brothers or sisters. I'm an only child."
          },
          {
            "en": "mother-in-law",
            "ua": "свекруха / теща",
            "example": "My mother-in-law cooks very well."
          }
        ]
      },
      {
        "title": "Люди у твоєму житті",
        "words": [
          {
            "en": "a good friend",
            "ua": "хороший друг",
            "example": "Arielle's a good friend. She's a doctor now."
          },
          {
            "en": "a friend from work",
            "ua": "друг з роботи",
            "example": "Ellen is a friend from work."
          },
          {
            "en": "manager",
            "ua": "керівник",
            "example": "Dan is my manager."
          },
          {
            "en": "my age",
            "ua": "мого віку",
            "example": "How old is she? She's my age."
          },
          {
            "en": "in a class together",
            "ua": "в одному класі / групі",
            "example": "We're in a class together."
          },
          {
            "en": "originally from",
            "ua": "родом з",
            "example": "I'm originally from Poland, but I live in London."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "A2",
    "lesson": "2A",
    "title": "A2 · 2A Can't live without it",
    "parts": [
      {
        "title": "Фрукти й овочі",
        "words": [
          {
            "en": "apple",
            "ua": "яблуко",
            "example": "I have an apple for breakfast every day."
          },
          {
            "en": "avocado",
            "ua": "авокадо",
            "example": "I eat an avocado every day."
          },
          {
            "en": "grapes",
            "ua": "виноград",
            "example": "They don't have any black grapes here."
          },
          {
            "en": "lemon",
            "ua": "лимон",
            "example": "We don't have any lemons."
          },
          {
            "en": "strawberries",
            "ua": "полуниця",
            "example": "I love strawberries with yoghurt."
          },
          {
            "en": "broccoli",
            "ua": "броколі",
            "example": "My kids don't like broccoli."
          },
          {
            "en": "beans",
            "ua": "квасоля",
            "example": "Let's buy some beans."
          },
          {
            "en": "tomatoes",
            "ua": "помідори",
            "example": "Do we have any tomatoes?"
          },
          {
            "en": "potatoes",
            "ua": "картопля",
            "example": "I need some potatoes for tonight."
          },
          {
            "en": "onion",
            "ua": "цибуля",
            "example": "I have a carrot, an onion and some potatoes."
          },
          {
            "en": "mushrooms",
            "ua": "гриби",
            "example": "I don't eat mushrooms."
          },
          {
            "en": "cucumber",
            "ua": "огірок",
            "example": "Can I have a cucumber, please?"
          }
        ]
      },
      {
        "title": "М'ясо, риба та інше",
        "words": [
          {
            "en": "salmon",
            "ua": "лосось",
            "example": "We have salmon on Fridays."
          },
          {
            "en": "chicken",
            "ua": "курка",
            "example": "Noodles with chicken is my comfort food."
          },
          {
            "en": "prawns",
            "ua": "креветки",
            "example": "I love prawns, but they're expensive."
          },
          {
            "en": "cheese",
            "ua": "сир",
            "example": "We always have some cheese at home."
          },
          {
            "en": "eggs",
            "ua": "яйця",
            "example": "Oh no, we don't have any eggs."
          },
          {
            "en": "rice",
            "ua": "рис",
            "example": "We eat a lot of rice in my family."
          },
          {
            "en": "yoghurt",
            "ua": "йогурт",
            "example": "I have yoghurt and fruit for breakfast."
          },
          {
            "en": "butter",
            "ua": "вершкове масло",
            "example": "We just need some butter."
          },
          {
            "en": "orange juice",
            "ua": "апельсиновий сік",
            "example": "Do you have any orange juice?"
          },
          {
            "en": "comfort food",
            "ua": "їжа для душі (що втішає)",
            "example": "What is your favourite comfort food?"
          },
          {
            "en": "home-made",
            "ua": "домашній",
            "example": "My mother's home-made pierogi are the best."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "A2",
    "lesson": "2B",
    "title": "A2 · 2B Your lifestyle and you",
    "parts": [
      {
        "title": "Щоденні справи (everyday activities)",
        "words": [
          {
            "en": "go shopping",
            "ua": "ходити по магазинах",
            "example": "We often go shopping together."
          },
          {
            "en": "go running",
            "ua": "бігати",
            "example": "I usually get up early and go running."
          },
          {
            "en": "go online",
            "ua": "виходити в інтернет",
            "example": "I always go online and check my messages."
          },
          {
            "en": "go to a party",
            "ua": "піти на вечірку",
            "example": "Do you want to go to a party on Saturday?"
          },
          {
            "en": "go to a meeting",
            "ua": "піти на нараду",
            "example": "I need to go to a meeting at ten."
          },
          {
            "en": "go to the gym",
            "ua": "ходити у спортзал",
            "example": "I go to the gym every day."
          },
          {
            "en": "get up early",
            "ua": "рано вставати",
            "example": "I usually get up early."
          },
          {
            "en": "get up late",
            "ua": "пізно вставати",
            "example": "I like to get up late on Sundays."
          },
          {
            "en": "check your messages",
            "ua": "перевіряти повідомлення",
            "example": "Do you check your messages first in the morning?"
          },
          {
            "en": "check emails",
            "ua": "перевіряти пошту",
            "example": "Which do you do more, check emails or check messages?"
          },
          {
            "en": "meet someone for lunch",
            "ua": "зустрітися з кимось на обід",
            "example": "I want to meet someone for lunch."
          },
          {
            "en": "meet friends for coffee",
            "ua": "зустрітися з друзями на каву",
            "example": "I often meet friends for coffee."
          },
          {
            "en": "spend time with your family",
            "ua": "проводити час із родиною",
            "example": "It's important to spend time with your family."
          },
          {
            "en": "spend time online",
            "ua": "проводити час в інтернеті",
            "example": "Do you spend time online every day?"
          },
          {
            "en": "spend time alone",
            "ua": "проводити час на самоті",
            "example": "I like to spend time alone."
          }
        ]
      },
      {
        "title": "Як часто (frequency)",
        "words": [
          {
            "en": "always",
            "ua": "завжди",
            "example": "I always make something healthy!"
          },
          {
            "en": "usually",
            "ua": "зазвичай",
            "example": "What do you usually do first in the morning?"
          },
          {
            "en": "often",
            "ua": "часто",
            "example": "I often meet friends for coffee."
          },
          {
            "en": "sometimes",
            "ua": "іноді",
            "example": "Sometimes I meet people at the gym."
          },
          {
            "en": "hardly ever",
            "ua": "майже ніколи",
            "example": "We hardly ever meet, maybe once a month."
          },
          {
            "en": "never",
            "ua": "ніколи",
            "example": "I'm never online at the weekend."
          },
          {
            "en": "once a week",
            "ua": "раз на тиждень",
            "example": "I do some sport once a week."
          },
          {
            "en": "twice a month",
            "ua": "двічі на місяць",
            "example": "Sometimes we go twice a month."
          },
          {
            "en": "every day",
            "ua": "щодня",
            "example": "I go to the gym every day."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "A2",
    "lesson": "2C",
    "title": "A2 · 2C Eating out",
    "parts": [
      {
        "title": "У ресторані (restaurant words)",
        "words": [
          {
            "en": "starter",
            "ua": "закуска",
            "example": "For a starter, I'd like the soup of the day."
          },
          {
            "en": "main course",
            "ua": "основна страва",
            "example": "And for the main course I'd like the steak."
          },
          {
            "en": "side dish",
            "ua": "гарнір",
            "example": "Would you like a side dish with that?"
          },
          {
            "en": "dessert",
            "ua": "десерт",
            "example": "Would you like to look at the dessert menu?"
          },
          {
            "en": "bill",
            "ua": "рахунок",
            "example": "Could we have the bill, please?"
          },
          {
            "en": "waiter",
            "ua": "офіціант",
            "example": "Ask your waiter about our daily specials!"
          },
          {
            "en": "service charge",
            "ua": "плата за обслуговування",
            "example": "A 15% service charge will be added to the bill."
          },
          {
            "en": "dinner for two",
            "ua": "вечеря на двох",
            "example": "Every month we give a free dinner for two for the best photo."
          },
          {
            "en": "reservation",
            "ua": "бронювання",
            "example": "Good evening. Do you have a reservation?"
          },
          {
            "en": "soup of the day",
            "ua": "суп дня",
            "example": "Can I have the soup of the day, please?"
          },
          {
            "en": "still water",
            "ua": "негазована вода",
            "example": "A bottle of still water, please."
          },
          {
            "en": "sparkling water",
            "ua": "газована вода",
            "example": "Could I have some sparkling water, please?"
          },
          {
            "en": "menu",
            "ua": "меню",
            "example": "Can we see the menu, please?"
          }
        ]
      },
      {
        "title": "Фрази в ресторані",
        "words": [
          {
            "en": "a table for two",
            "ua": "столик на двох",
            "example": "We have a table for two for half past seven."
          },
          {
            "en": "Are you ready to order",
            "ua": "Ви готові замовити?",
            "example": "Are you ready to order? Yes, we are."
          },
          {
            "en": "I'd like",
            "ua": "Я б хотів / хотіла",
            "example": "I'd like the chocolate ice cream, please."
          },
          {
            "en": "Could I have",
            "ua": "Чи можна мені…?",
            "example": "Could I have a glass of water, please?"
          },
          {
            "en": "How is your meal",
            "ua": "Як вам страва?",
            "example": "How is your meal? It's very good, thanks."
          },
          {
            "en": "Yes, certainly",
            "ua": "Так, звісно",
            "example": "Could we have the bill? Yes, certainly."
          },
          {
            "en": "I'm afraid",
            "ua": "На жаль",
            "example": "I'm afraid we don't have any green tea."
          },
          {
            "en": "colourful",
            "ua": "яскравий, барвистий",
            "example": "Fruit juice is colourful and looks good in a photo."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "A2",
    "lesson": "2D",
    "title": "A2 · 2D The Indian Relay",
    "parts": [
      {
        "title": "Подобається чи ні (likes and dislikes)",
        "words": [
          {
            "en": "love",
            "ua": "дуже любити",
            "example": "I love talking to people."
          },
          {
            "en": "like",
            "ua": "подобатися",
            "example": "I like studying English."
          },
          {
            "en": "enjoy",
            "ua": "отримувати задоволення",
            "example": "I enjoy swimming in the sea."
          },
          {
            "en": "all right",
            "ua": "нормально (50/50)",
            "example": "Shopping for clothes is all right."
          },
          {
            "en": "don't like",
            "ua": "не подобатися",
            "example": "I don't like making mistakes."
          },
          {
            "en": "hate",
            "ua": "ненавидіти",
            "example": "I hate living in a city."
          }
        ]
      },
      {
        "title": "Свята й події (events)",
        "words": [
          {
            "en": "special event",
            "ua": "особлива подія",
            "example": "Think of a special event, like a festival."
          },
          {
            "en": "festival",
            "ua": "фестиваль",
            "example": "In Quebec we have a big festival every winter."
          },
          {
            "en": "national holiday",
            "ua": "національне свято",
            "example": "Independence Day is a national holiday."
          },
          {
            "en": "tradition",
            "ua": "традиція",
            "example": "This race is a tradition for American Indians."
          },
          {
            "en": "way of life",
            "ua": "спосіб життя",
            "example": "For Oliver, the relay isn't only a race, it's a way of life."
          },
          {
            "en": "race",
            "ua": "перегони, змагання",
            "example": "I always watch the canoe race."
          },
          {
            "en": "parade",
            "ua": "парад",
            "example": "My favourite thing is the evening parade."
          },
          {
            "en": "fair",
            "ua": "ярмарок",
            "example": "Every year the people of Okanogan County have a fair."
          },
          {
            "en": "celebrate",
            "ua": "святкувати",
            "example": "They have a fair to celebrate the end of summer."
          },
          {
            "en": "ice sculpture",
            "ua": "льодова скульптура",
            "example": "I love looking at the ice sculptures."
          },
          {
            "en": "ride a horse",
            "ua": "їздити верхи",
            "example": "Can you ride a horse?"
          },
          {
            "en": "team",
            "ua": "команда",
            "example": "The horses are also part of the team."
          },
          {
            "en": "winner",
            "ua": "переможець",
            "example": "There can only be one winner."
          },
          {
            "en": "exciting",
            "ua": "захопливий",
            "example": "They race on the icy river and it's very exciting."
          },
          {
            "en": "lasts",
            "ua": "триває",
            "example": "The carnival lasts seventeen days."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "A2",
    "lesson": "3A",
    "title": "A2 · 3A Come in",
    "parts": [
      {
        "title": "Кімнати (rooms)",
        "words": [
          {
            "en": "bathroom",
            "ua": "ванна кімната",
            "example": "Where's the bathroom? It's over there."
          },
          {
            "en": "bedroom",
            "ua": "спальня",
            "example": "My glasses are in the bedroom."
          },
          {
            "en": "dining room",
            "ua": "їдальня",
            "example": "We eat in the dining room on Sundays."
          },
          {
            "en": "garage",
            "ua": "гараж",
            "example": "Our car is in the garage."
          },
          {
            "en": "hall",
            "ua": "передпокій",
            "example": "Leave your shoes in the hall."
          },
          {
            "en": "home office",
            "ua": "домашній кабінет",
            "example": "I work in my home office."
          },
          {
            "en": "kitchen",
            "ua": "кухня",
            "example": "The bottles are on the counter in the kitchen."
          },
          {
            "en": "living room",
            "ua": "вітальня",
            "example": "This is the living room."
          },
          {
            "en": "upstairs",
            "ua": "нагорі",
            "example": "The bedrooms are upstairs."
          },
          {
            "en": "downstairs",
            "ua": "внизу",
            "example": "The kitchen is downstairs."
          }
        ]
      },
      {
        "title": "Меблі та речі (furniture)",
        "words": [
          {
            "en": "armchair",
            "ua": "крісло",
            "example": "Sit in the armchair and relax."
          },
          {
            "en": "carpet",
            "ua": "килим (на всю підлогу)",
            "example": "The bedroom has a blue carpet."
          },
          {
            "en": "cupboard",
            "ua": "шафа (кухонна)",
            "example": "The cups are in the cupboard."
          },
          {
            "en": "desk",
            "ua": "письмовий стіл",
            "example": "That desk over there is where I work."
          },
          {
            "en": "fridge",
            "ua": "холодильник",
            "example": "Put the milk in the fridge."
          },
          {
            "en": "mirror",
            "ua": "дзеркало",
            "example": "There's a picture opposite the mirror."
          },
          {
            "en": "lamp",
            "ua": "лампа",
            "example": "There's a lamp next to the bed."
          },
          {
            "en": "oven",
            "ua": "духовка",
            "example": "The pizza is in the oven."
          },
          {
            "en": "shelves",
            "ua": "полиці",
            "example": "The books are on the shelves."
          },
          {
            "en": "sink",
            "ua": "мийка, раковина",
            "example": "There's a window above the sink."
          },
          {
            "en": "sofa",
            "ua": "диван",
            "example": "The TV remote is on the sofa."
          },
          {
            "en": "wardrobe",
            "ua": "шафа для одягу",
            "example": "The towels are in the wardrobe."
          },
          {
            "en": "towels",
            "ua": "рушники",
            "example": "Do you see those towels over there?"
          }
        ]
      },
      {
        "title": "Де? (prepositions of place)",
        "words": [
          {
            "en": "in front of",
            "ua": "перед",
            "example": "There's a chair in front of the window."
          },
          {
            "en": "behind",
            "ua": "позаду",
            "example": "The papers are behind the laptop."
          },
          {
            "en": "between",
            "ua": "між",
            "example": "The TV is between the windows."
          },
          {
            "en": "next to",
            "ua": "поруч із",
            "example": "The chair is next to the desk."
          },
          {
            "en": "opposite",
            "ua": "навпроти",
            "example": "The picture is opposite the mirror."
          },
          {
            "en": "above",
            "ua": "над",
            "example": "The window is above the sink."
          },
          {
            "en": "under",
            "ua": "під",
            "example": "The table is under the orange light."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "A2",
    "lesson": "3B",
    "title": "A2 · 3B Too much stuff",
    "parts": [
      {
        "title": "Прикметники-антоніми (common adjectives)",
        "words": [
          {
            "en": "soft",
            "ua": "м'який",
            "example": "Sit in a soft chair and relax."
          },
          {
            "en": "hard",
            "ua": "твердий",
            "example": "This chair is very hard."
          },
          {
            "en": "large",
            "ua": "великий",
            "example": "It's too large, and you haven't got any space for it."
          },
          {
            "en": "small",
            "ua": "маленький",
            "example": "My flat is small but quiet."
          },
          {
            "en": "difficult",
            "ua": "складний",
            "example": "It's difficult, but you CAN do it!"
          },
          {
            "en": "easy",
            "ua": "легкий",
            "example": "It's easy to cook pasta."
          },
          {
            "en": "loud",
            "ua": "гучний",
            "example": "Open the windows and play some loud music!"
          },
          {
            "en": "quiet",
            "ua": "тихий",
            "example": "Our street is very quiet."
          },
          {
            "en": "short",
            "ua": "короткий",
            "example": "So spend a short time every day."
          },
          {
            "en": "long",
            "ua": "довгий",
            "example": "It's a long film."
          },
          {
            "en": "the same",
            "ua": "однаковий",
            "example": "You have got two of the same thing."
          },
          {
            "en": "different",
            "ua": "різний",
            "example": "My brother and I are very different."
          }
        ]
      },
      {
        "title": "Прибираємо безлад (clutter)",
        "words": [
          {
            "en": "clutter",
            "ua": "безлад, мотлох",
            "example": "Many people have a problem with clutter."
          },
          {
            "en": "keep",
            "ua": "залишати собі",
            "example": "Keep one and give the other to a friend."
          },
          {
            "en": "pick up",
            "ua": "піднімати, прибирати",
            "example": "Please pick up your rubbish."
          },
          {
            "en": "put away",
            "ua": "класти на місце",
            "example": "Please put away your toys."
          },
          {
            "en": "miss",
            "ua": "пропустити, запізнитися на",
            "example": "Don't miss the bus!"
          },
          {
            "en": "turn off",
            "ua": "вимикати",
            "example": "Turn off your phone and always finish the job."
          },
          {
            "en": "useful",
            "ua": "корисний",
            "example": "Is this useful? Do I love this?"
          },
          {
            "en": "space",
            "ua": "місце, простір",
            "example": "You haven't got any space for it."
          },
          {
            "en": "energy",
            "ua": "енергія",
            "example": "Choose a time when you've got a lot of energy."
          },
          {
            "en": "a place for everything",
            "ua": "місце для кожної речі",
            "example": "Have a place for everything."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "A2",
    "lesson": "3C",
    "title": "A2 · 3C What can I bring?",
    "parts": [
      {
        "title": "Запрошення та пропозиції",
        "words": [
          {
            "en": "invitation",
            "ua": "запрошення",
            "example": "Thank you for the invitation!"
          },
          {
            "en": "invite",
            "ua": "запрошувати",
            "example": "How often do you invite people to your home?"
          },
          {
            "en": "host",
            "ua": "господар (для гостей)",
            "example": "Your host says, 'Don't bring anything!'"
          },
          {
            "en": "guest",
            "ua": "гість",
            "example": "What is a good guest?"
          },
          {
            "en": "Would you like to come",
            "ua": "Хочеш прийти…?",
            "example": "Would you like to come to dinner on Friday?"
          },
          {
            "en": "I'd love to",
            "ua": "Із задоволенням",
            "example": "Thanks! I'd love to come."
          },
          {
            "en": "Can I get you something to drink",
            "ua": "Принести тобі щось попити?",
            "example": "Come in! Can I get you something to drink?"
          },
          {
            "en": "Let me take your coat",
            "ua": "Дай я візьму твоє пальто",
            "example": "Let me take your coat."
          },
          {
            "en": "No thanks, I'm fine",
            "ua": "Ні, дякую, все добре",
            "example": "Would you like some tea? No thanks, I'm fine."
          },
          {
            "en": "directions",
            "ua": "як дістатися",
            "example": "I'll message you with directions."
          },
          {
            "en": "customs",
            "ua": "звичаї",
            "example": "It's a good idea to check their customs."
          }
        ]
      },
      {
        "title": "Фрази в гостях (social phrases)",
        "words": [
          {
            "en": "Sorry I'm late",
            "ua": "Вибач, що запізнився",
            "example": "Sorry I'm late. No problem."
          },
          {
            "en": "Great to see you",
            "ua": "Радий тебе бачити",
            "example": "Great to see you! You too."
          },
          {
            "en": "These are for you",
            "ua": "Це тобі",
            "example": "These are for you. Oh, thank you. How nice of you!"
          },
          {
            "en": "How nice of you",
            "ua": "Як мило з твого боку",
            "example": "Flowers! How nice of you!"
          },
          {
            "en": "I'm full",
            "ua": "Я вже наївся",
            "example": "I'm full. That was delicious!"
          },
          {
            "en": "Glad you liked it",
            "ua": "Радий, що сподобалось",
            "example": "That was delicious! Glad you liked it!"
          },
          {
            "en": "Thank you for a lovely evening",
            "ua": "Дякую за чудовий вечір",
            "example": "It's late. Thank you for a lovely evening!"
          },
          {
            "en": "Have a safe journey home",
            "ua": "Щасливої дороги додому",
            "example": "Bye! Have a safe journey home."
          },
          {
            "en": "take off your shoes",
            "ua": "зняти взуття",
            "example": "Shall I take off my shoes? Yes, please take off your shoes."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "A2",
    "lesson": "3D",
    "title": "A2 · 3D Your neighbourhood",
    "parts": [
      {
        "title": "Дім (home)",
        "words": [
          {
            "en": "apartment",
            "ua": "квартира (амер.)",
            "example": "I live in an apartment in South West London."
          },
          {
            "en": "flat",
            "ua": "квартира (брит.)",
            "example": "It's a one-bedroom flat with a small kitchen."
          },
          {
            "en": "ground floor",
            "ua": "перший поверх",
            "example": "We've got a kitchen on the ground floor."
          },
          {
            "en": "lounge",
            "ua": "вітальня",
            "example": "It has a lounge, a big kitchen and four bedrooms."
          },
          {
            "en": "garden at the back",
            "ua": "сад позаду будинку",
            "example": "There's a garden at the front and a garden at the back."
          },
          {
            "en": "spacious",
            "ua": "просторий",
            "example": "It has a nice living room and a spacious bedroom."
          }
        ]
      },
      {
        "title": "Район (neighbourhood)",
        "words": [
          {
            "en": "neighbourhood",
            "ua": "район, околиця",
            "example": "Is there a park in your neighbourhood?"
          },
          {
            "en": "neighbours",
            "ua": "сусіди",
            "example": "My neighbours are friendly and quiet."
          },
          {
            "en": "local area",
            "ua": "місцевість, район",
            "example": "Write back and tell me about your local area."
          },
          {
            "en": "close by",
            "ua": "поруч",
            "example": "There's a small food store close by."
          },
          {
            "en": "open spaces",
            "ua": "відкриті простори",
            "example": "There are lots of open spaces."
          },
          {
            "en": "traffic",
            "ua": "рух транспорту",
            "example": "It's a busy area. There's a lot of traffic."
          },
          {
            "en": "noise",
            "ua": "шум",
            "example": "There isn't very much noise at night."
          },
          {
            "en": "nightlife",
            "ua": "нічне життя",
            "example": "The nightlife here is great: cinemas, clubs and theatres."
          },
          {
            "en": "playground",
            "ua": "дитячий майданчик",
            "example": "Is there a playground for the children?"
          },
          {
            "en": "post office",
            "ua": "пошта",
            "example": "We've got a bank, a cinema and a post office."
          },
          {
            "en": "market",
            "ua": "ринок",
            "example": "There's a great market on Sundays."
          },
          {
            "en": "busy",
            "ua": "жвавий, людний",
            "example": "It's a busy area."
          },
          {
            "en": "The only problem is",
            "ua": "Єдина проблема в тому, що…",
            "example": "The only problem is that the traffic is loud."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "A2",
    "lesson": "4A",
    "title": "A2 · 4A What a decade!",
    "parts": [
      {
        "title": "Часові вирази (time phrases)",
        "words": [
          {
            "en": "in 2010",
            "ua": "у 2010 році",
            "example": "The first Instagram photo was in 2010."
          },
          {
            "en": "in the summer",
            "ua": "влітку",
            "example": "We were at the sea in the summer."
          },
          {
            "en": "on 16 July",
            "ua": "16 липня",
            "example": "It was on 16 July."
          },
          {
            "en": "on Saturday",
            "ua": "у суботу",
            "example": "There was a big party on Saturday."
          },
          {
            "en": "after the lesson",
            "ua": "після уроку",
            "example": "We were at the café after the lesson."
          },
          {
            "en": "this morning",
            "ua": "сьогодні вранці",
            "example": "I was very tired this morning."
          },
          {
            "en": "last night",
            "ua": "минулої ночі / учора ввечері",
            "example": "Last night I was at a concert."
          },
          {
            "en": "last weekend",
            "ua": "минулих вихідних",
            "example": "Last weekend, I was at home."
          },
          {
            "en": "a week ago",
            "ua": "тиждень тому",
            "example": "I was in Lviv a week ago."
          },
          {
            "en": "a long time ago",
            "ua": "давно",
            "example": "It feels like a long time ago."
          },
          {
            "en": "yesterday",
            "ua": "учора",
            "example": "Were you at work yesterday?"
          },
          {
            "en": "decade",
            "ua": "десятиліття",
            "example": "Her album was the bestselling album of the decade."
          }
        ]
      },
      {
        "title": "Дати (dates)",
        "words": [
          {
            "en": "the first of January",
            "ua": "перше січня",
            "example": "My birthday is on the first of January."
          },
          {
            "en": "the tenth of June",
            "ua": "десяте червня",
            "example": "10/06 is the tenth of June."
          },
          {
            "en": "twenty ten",
            "ua": "дві тисячі десятий (рік)",
            "example": "In twenty ten I was a student."
          },
          {
            "en": "nineteen ninety-eight",
            "ua": "тисяча дев'ятсот дев'яносто восьмий",
            "example": "She was born in nineteen ninety-eight."
          },
          {
            "en": "February",
            "ua": "лютий",
            "example": "It was cold in February."
          },
          {
            "en": "August",
            "ua": "серпень",
            "example": "We were on holiday in August."
          },
          {
            "en": "twelfth",
            "ua": "дванадцятий",
            "example": "Today is the twelfth of May."
          },
          {
            "en": "twentieth",
            "ua": "двадцятий",
            "example": "It was the twentieth of March."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "A2",
    "lesson": "4C",
    "title": "A2 · 4C Where can I get it?",
    "parts": [
      {
        "title": "Магазини (shops)",
        "words": [
          {
            "en": "baker's",
            "ua": "пекарня",
            "example": "You can buy fresh bread at the baker's."
          },
          {
            "en": "bookshop",
            "ua": "книгарня",
            "example": "Is there a bookshop near here?"
          },
          {
            "en": "butcher's",
            "ua": "м'ясна крамниця",
            "example": "What can you get at a butcher's? You can get lamb."
          },
          {
            "en": "clothes shop",
            "ua": "магазин одягу",
            "example": "She needs to find a clothes shop."
          },
          {
            "en": "department store",
            "ua": "універмаг",
            "example": "You can buy everything in a department store."
          },
          {
            "en": "dry cleaner's",
            "ua": "хімчистка",
            "example": "Take your suit to the dry cleaner's."
          },
          {
            "en": "electronics shop",
            "ua": "магазин електроніки",
            "example": "I need a phone charger from an electronics shop."
          },
          {
            "en": "greengrocer's",
            "ua": "овочева крамниця",
            "example": "I buy fruit at the greengrocer's."
          },
          {
            "en": "pharmacy",
            "ua": "аптека",
            "example": "Get some painkillers at the pharmacy."
          },
          {
            "en": "stationer's",
            "ua": "канцтовари",
            "example": "You can get pens at the stationer's."
          },
          {
            "en": "shoe shop",
            "ua": "взуттєвий магазин",
            "example": "There's a good shoe shop near here."
          },
          {
            "en": "sports shop",
            "ua": "спортивний магазин",
            "example": "I bought trainers at the sports shop."
          }
        ]
      },
      {
        "title": "У магазині (shopping)",
        "words": [
          {
            "en": "Could you help me",
            "ua": "Чи не могли б ви мені допомогти?",
            "example": "Excuse me. Could you help me?"
          },
          {
            "en": "Do you sell",
            "ua": "Чи продаєте ви…?",
            "example": "Do you sell phone chargers for this phone?"
          },
          {
            "en": "How much is it",
            "ua": "Скільки це коштує?",
            "example": "I like this bag. How much is it?"
          },
          {
            "en": "I'll take it",
            "ua": "Я візьму це",
            "example": "Good, I'll take it."
          },
          {
            "en": "pay by card",
            "ua": "платити карткою",
            "example": "Can I pay by card?"
          },
          {
            "en": "receipt",
            "ua": "чек",
            "example": "Could I have a receipt, please?"
          },
          {
            "en": "try it on",
            "ua": "приміряти",
            "example": "Can I try it on?"
          },
          {
            "en": "changing rooms",
            "ua": "примірочні",
            "example": "Where are the changing rooms?"
          },
          {
            "en": "What size are you",
            "ua": "Який у вас розмір?",
            "example": "What size are you? I'm a medium."
          },
          {
            "en": "in a different colour",
            "ua": "іншого кольору",
            "example": "Have you got it in a different colour?"
          },
          {
            "en": "painkillers",
            "ua": "знеболювальні",
            "example": "I have a terrible headache. I need some painkillers."
          },
          {
            "en": "I'll leave it",
            "ua": "Я не буду брати",
            "example": "It's not right. I'll leave it, thank you."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "A2",
    "lesson": "4D",
    "title": "A2 · 4D Sakura time",
    "parts": [
      {
        "title": "Погода й пори року (weather and seasons)",
        "words": [
          {
            "en": "spring",
            "ua": "весна",
            "example": "Many people's favourite season is spring."
          },
          {
            "en": "summer",
            "ua": "літо",
            "example": "It's usually hot in summer."
          },
          {
            "en": "autumn",
            "ua": "осінь",
            "example": "I think you should come in autumn."
          },
          {
            "en": "winter",
            "ua": "зима",
            "example": "They shouldn't come in winter."
          },
          {
            "en": "season",
            "ua": "пора року",
            "example": "What's your favourite season? Why?"
          },
          {
            "en": "sunny",
            "ua": "сонячно",
            "example": "It's sunny today."
          },
          {
            "en": "cloudy",
            "ua": "хмарно",
            "example": "It's cloudy, but it isn't cold."
          },
          {
            "en": "rainy",
            "ua": "дощово",
            "example": "Autumn here is often rainy."
          },
          {
            "en": "windy",
            "ua": "вітряно",
            "example": "It's very windy by the sea."
          },
          {
            "en": "snow",
            "ua": "сніг",
            "example": "There's a lot of snow in the mountains."
          },
          {
            "en": "warm clothes",
            "ua": "теплий одяг",
            "example": "You should bring some warm clothes."
          },
          {
            "en": "weather forecast",
            "ua": "прогноз погоди",
            "example": "Check the weather forecast before you go."
          }
        ]
      },
      {
        "title": "Слова з уроку (sakura)",
        "words": [
          {
            "en": "cherry blossom",
            "ua": "цвіт вишні",
            "example": "People buy cherry blossom tea and cakes."
          },
          {
            "en": "blossoms open",
            "ua": "квіти розпускаються",
            "example": "In spring the blossoms open on the cherry trees."
          },
          {
            "en": "travel from south to north",
            "ua": "рухатися з півдня на північ",
            "example": "The blossoms travel from south to north."
          },
          {
            "en": "traditional clothes",
            "ua": "традиційний одяг",
            "example": "Some women wear traditional clothes."
          },
          {
            "en": "the best time to visit",
            "ua": "найкращий час для відвідин",
            "example": "When is the best time to visit Japan?"
          },
          {
            "en": "tourists",
            "ua": "туристи",
            "example": "There aren't so many tourists at that time."
          },
          {
            "en": "It depends",
            "ua": "Залежить від…",
            "example": "When should you come? Well, it depends."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "A2",
    "lesson": "5A",
    "title": "A2 · 5A Then and now",
    "parts": [
      {
        "title": "Правильні дієслова (regular verbs)",
        "words": [
          {
            "en": "worked",
            "ua": "працював(ла)",
            "example": "She worked hard all her life."
          },
          {
            "en": "cooked",
            "ua": "готував(ла)",
            "example": "As a teenager, she cooked and cleaned for all the family."
          },
          {
            "en": "changed",
            "ua": "змінився",
            "example": "When she was seventy, her life changed completely."
          },
          {
            "en": "posted",
            "ua": "опублікував(ла)",
            "example": "Yura posted her grandmother's holiday video on YouTube."
          },
          {
            "en": "watched",
            "ua": "дивився(лась)",
            "example": "Three million people watched it!"
          },
          {
            "en": "started",
            "ua": "почав(ла)",
            "example": "He started running regularly."
          },
          {
            "en": "decided",
            "ua": "вирішив(ла)",
            "example": "He decided to become a serious runner."
          },
          {
            "en": "studied",
            "ua": "вчив(ла)",
            "example": "I studied English every day."
          },
          {
            "en": "stopped",
            "ua": "зупинився",
            "example": "Ken stopped in front of the café."
          },
          {
            "en": "travelled",
            "ua": "подорожував(ла)",
            "example": "He travelled with his family."
          },
          {
            "en": "stayed",
            "ua": "зупинявся (в готелі)",
            "example": "Last year I stayed in a hotel."
          },
          {
            "en": "visited",
            "ua": "відвідав(ла)",
            "example": "I visited friends in another country."
          }
        ]
      },
      {
        "title": "Часові вирази (time phrases 2)",
        "words": [
          {
            "en": "all her life",
            "ua": "усе життя",
            "example": "She worked hard all her life."
          },
          {
            "en": "when I was a teenager",
            "ua": "коли я був підлітком",
            "example": "I played football when I was a teenager."
          },
          {
            "en": "from 4 a.m. to 10 p.m.",
            "ua": "з 4 ранку до 10 вечора",
            "example": "She worked from 4 a.m. to 10 p.m."
          },
          {
            "en": "before he was twenty",
            "ua": "до двадцяти років",
            "example": "Before he was twenty, he played a lot of football."
          },
          {
            "en": "two years later",
            "ua": "через два роки",
            "example": "About two years later, he started running."
          },
          {
            "en": "for many years",
            "ua": "протягом багатьох років",
            "example": "He worked as a refuse collector for many years."
          },
          {
            "en": "stay up all night",
            "ua": "не спати всю ніч",
            "example": "Do you ever stay up all night?"
          },
          {
            "en": "subscribers",
            "ua": "підписники",
            "example": "She has over 1 million subscribers."
          },
          {
            "en": "followers",
            "ua": "підписники (фоловери)",
            "example": "Her followers think she's very funny."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "A2",
    "lesson": "5B",
    "title": "A2 · 5B What went wrong?",
    "parts": [
      {
        "title": "Події життя (life events)",
        "words": [
          {
            "en": "get married",
            "ua": "одружитися",
            "example": "My sister's son got married last summer. They want to get married in May."
          },
          {
            "en": "get a job",
            "ua": "отримати роботу",
            "example": "I want to get a job in a bank."
          },
          {
            "en": "leave school",
            "ua": "закінчити школу",
            "example": "When did you leave school?"
          },
          {
            "en": "leave a job",
            "ua": "звільнитися з роботи",
            "example": "It was a party because I wanted to leave a job I didn't like."
          },
          {
            "en": "meet your best friend",
            "ua": "познайомитися з найкращим другом",
            "example": "Where did you meet your best friend?"
          },
          {
            "en": "learn to drive",
            "ua": "навчитися водити",
            "example": "I learnt to drive when I was nineteen. When did you learn to drive?"
          },
          {
            "en": "learn to swim",
            "ua": "навчитися плавати",
            "example": "Children often learn to swim at five or six."
          },
          {
            "en": "become a doctor",
            "ua": "стати лікарем",
            "example": "Paola wanted to become a doctor."
          },
          {
            "en": "pass your exams",
            "ua": "скласти іспити",
            "example": "Did you pass your exams?"
          },
          {
            "en": "pass your driving test",
            "ua": "скласти іспит з водіння",
            "example": "We had a party when I passed my driving test. It's hard to pass your driving test."
          },
          {
            "en": "was born",
            "ua": "народився",
            "example": "I was born on 8 August 1993."
          },
          {
            "en": "childhood",
            "ua": "дитинство",
            "example": "I spent my childhood in that diner."
          }
        ]
      },
      {
        "title": "Неправильні дієслова (irregular verbs)",
        "words": [
          {
            "en": "went",
            "ua": "пішов (go)",
            "example": "Her husband went to the supermarket."
          },
          {
            "en": "got",
            "ua": "отримав, купив (get)",
            "example": "He got some frozen desserts."
          },
          {
            "en": "drove",
            "ua": "їхав (drive)",
            "example": "I drove all day to get to the party."
          },
          {
            "en": "had",
            "ua": "мав (have)",
            "example": "My parents had a restaurant in the centre of town."
          },
          {
            "en": "left",
            "ua": "пішов, залишив (leave)",
            "example": "We left the party at midnight."
          },
          {
            "en": "said",
            "ua": "сказав (say)",
            "example": "People said goodbye to me."
          },
          {
            "en": "took",
            "ua": "взяв (take)",
            "example": "We took a taxi to a small restaurant."
          },
          {
            "en": "met",
            "ua": "зустрів (meet)",
            "example": "We met in an online game."
          },
          {
            "en": "gave",
            "ua": "дав, подарував (give)",
            "example": "He gave me a present."
          },
          {
            "en": "became",
            "ua": "став (become)",
            "example": "We became friends."
          },
          {
            "en": "knew",
            "ua": "знав (know)",
            "example": "We only knew three people at the party."
          },
          {
            "en": "surprise party",
            "ua": "вечірка-сюрприз",
            "example": "It was a surprise party for me."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "A2",
    "lesson": "5C",
    "title": "A2 · 5C Sorry I'm late",
    "parts": [
      {
        "title": "Виправдання (excuses)",
        "words": [
          {
            "en": "excuse",
            "ua": "виправдання, відмовка",
            "example": "'A dog ate my homework' was never a good excuse."
          },
          {
            "en": "I missed my train",
            "ua": "я запізнився на потяг",
            "example": "Sorry, I missed my train."
          },
          {
            "en": "My bus was late",
            "ua": "мій автобус запізнився",
            "example": "I'm so sorry. My bus was late."
          },
          {
            "en": "My wifi was down",
            "ua": "у мене не працював інтернет",
            "example": "Sorry, my wifi was down."
          },
          {
            "en": "I didn't hear my alarm",
            "ua": "я не почув будильник",
            "example": "I'm late because I didn't hear my alarm."
          },
          {
            "en": "I lost all my work",
            "ua": "я втратив усю роботу",
            "example": "There was a problem with my computer and I lost all my work."
          },
          {
            "en": "I left my bag in a taxi",
            "ua": "я залишив сумку в таксі",
            "example": "Oh no, I left my bag in a taxi!"
          },
          {
            "en": "I had the wrong time",
            "ua": "я переплутав час",
            "example": "I'm so sorry. I had the wrong time!"
          },
          {
            "en": "My daughter was ill",
            "ua": "моя донька захворіла",
            "example": "Sorry I wasn't there. My daughter was ill."
          },
          {
            "en": "feel sorry for",
            "ua": "співчувати",
            "example": "Your friends will feel sorry for you."
          }
        ]
      },
      {
        "title": "Вибачення (apologising)",
        "words": [
          {
            "en": "I'm really sorry",
            "ua": "мені дуже шкода",
            "example": "I'm really sorry I'm late."
          },
          {
            "en": "So sorry I'm late",
            "ua": "вибач, що запізнився",
            "example": "So sorry I'm late. The train was late."
          },
          {
            "en": "That's all right",
            "ua": "все гаразд",
            "example": "I'm sorry. That's all right."
          },
          {
            "en": "It's OK",
            "ua": "нічого страшного",
            "example": "It's OK. Come in."
          },
          {
            "en": "No problem",
            "ua": "без проблем",
            "example": "No problem. Let's start."
          }
        ]
      },
      {
        "title": "Котра година (saying the time)",
        "words": [
          {
            "en": "seven o'clock",
            "ua": "сьома година",
            "example": "The meeting starts at seven o'clock."
          },
          {
            "en": "quarter past",
            "ua": "чверть на (… : 15)",
            "example": "It's quarter past three."
          },
          {
            "en": "half past",
            "ua": "пів на (… : 30)",
            "example": "It's half past four."
          },
          {
            "en": "quarter to",
            "ua": "за чверть (… : 45)",
            "example": "It's quarter to eight."
          },
          {
            "en": "ten to eleven",
            "ua": "за десять одинадцята",
            "example": "The bus leaves at ten to eleven."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "A2",
    "lesson": "6A",
    "title": "A2 · 6A Meet me in town",
    "parts": [
      {
        "title": "Одяг (clothes)",
        "words": [
          {
            "en": "jumper",
            "ua": "светр",
            "example": "One man is wearing a pink jumper."
          },
          {
            "en": "T-shirt",
            "ua": "футболка",
            "example": "I'm wearing a red T-shirt."
          },
          {
            "en": "shirt",
            "ua": "сорочка",
            "example": "One child is wearing a checked shirt."
          },
          {
            "en": "jacket",
            "ua": "куртка, піджак",
            "example": "She's wearing a black jacket."
          },
          {
            "en": "jeans",
            "ua": "джинси",
            "example": "I usually wear jeans at home."
          },
          {
            "en": "trousers",
            "ua": "штани",
            "example": "He's wearing grey trousers."
          },
          {
            "en": "suit",
            "ua": "костюм",
            "example": "He wears a suit to work."
          },
          {
            "en": "tie",
            "ua": "краватка",
            "example": "Do you wear a tie at work?"
          },
          {
            "en": "skirt",
            "ua": "спідниця",
            "example": "She's wearing her favourite skirt and top."
          },
          {
            "en": "dress",
            "ua": "сукня",
            "example": "She's wearing a long dress."
          },
          {
            "en": "shorts",
            "ua": "шорти",
            "example": "The children are wearing shorts."
          },
          {
            "en": "coat",
            "ua": "пальто",
            "example": "It's cold. Wear your coat!"
          },
          {
            "en": "socks",
            "ua": "шкарпетки",
            "example": "Where are my socks?"
          },
          {
            "en": "top",
            "ua": "топ, кофтинка",
            "example": "She's wearing a white top."
          }
        ]
      },
      {
        "title": "Зовнішність (appearance)",
        "words": [
          {
            "en": "tall",
            "ua": "високий",
            "example": "He's tall and he's got a beard."
          },
          {
            "en": "short",
            "ua": "низький; короткий",
            "example": "The boy with his mother is short."
          },
          {
            "en": "straight hair",
            "ua": "пряме волосся",
            "example": "She's got long straight hair."
          },
          {
            "en": "curly hair",
            "ua": "кучеряве волосся",
            "example": "He's got curly hair."
          },
          {
            "en": "blonde hair",
            "ua": "світле волосся",
            "example": "She's got long blonde hair."
          },
          {
            "en": "dark hair",
            "ua": "темне волосся",
            "example": "My brother has got dark hair."
          },
          {
            "en": "bald",
            "ua": "лисий",
            "example": "My grandad is bald."
          },
          {
            "en": "beard",
            "ua": "борода",
            "example": "He's got a beard and a moustache."
          },
          {
            "en": "moustache",
            "ua": "вуса",
            "example": "My dad has got a moustache."
          },
          {
            "en": "smiling",
            "ua": "усміхається",
            "example": "She's smiling at the photographer."
          },
          {
            "en": "making a joke",
            "ua": "жартує",
            "example": "I think he's making a joke."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "A2",
    "lesson": "6C",
    "title": "A2 · 6C Getting around",
    "parts": [
      {
        "title": "Місця в місті (places)",
        "words": [
          {
            "en": "crossroads",
            "ua": "перехрестя",
            "example": "At the crossroads, go straight on."
          },
          {
            "en": "pedestrian bridge",
            "ua": "пішохідний міст",
            "example": "Cross the pedestrian bridge. The park is just after that."
          },
          {
            "en": "corner",
            "ua": "ріг (вулиці)",
            "example": "Turn left at the next corner."
          },
          {
            "en": "square",
            "ua": "площа",
            "example": "Cross the square and the statue is in front of you."
          },
          {
            "en": "statue",
            "ua": "статуя",
            "example": "There are lots of statues in Dublin."
          },
          {
            "en": "traffic lights",
            "ua": "світлофор",
            "example": "Turn right at the traffic lights."
          },
          {
            "en": "car park",
            "ua": "автостоянка",
            "example": "Go past the car park and the café is on your right."
          },
          {
            "en": "bus stop",
            "ua": "автобусна зупинка",
            "example": "The bus stop is on the right."
          },
          {
            "en": "the end of the road",
            "ua": "кінець дороги",
            "example": "Go to the end of the road."
          },
          {
            "en": "sights",
            "ua": "визначні місця",
            "example": "Why not walk and enjoy the sights?"
          },
          {
            "en": "places of interest",
            "ua": "цікаві місця",
            "example": "What places of interest do you pass?"
          }
        ]
      },
      {
        "title": "Як пояснити дорогу (directions)",
        "words": [
          {
            "en": "How do I get to",
            "ua": "Як мені дістатися до…?",
            "example": "How do I get to Ha'penny Bridge from here?"
          },
          {
            "en": "Can you tell me the way",
            "ua": "Підкажете дорогу…?",
            "example": "Can you tell me the way to the station?"
          },
          {
            "en": "go straight on",
            "ua": "іти прямо",
            "example": "Go straight on here."
          },
          {
            "en": "turn left",
            "ua": "повернути ліворуч",
            "example": "Then turn left onto Parliament Street."
          },
          {
            "en": "turn right",
            "ua": "повернути праворуч",
            "example": "Turn right just after the traffic lights."
          },
          {
            "en": "cross the road",
            "ua": "перейти дорогу",
            "example": "Just before the traffic lights, cross the road."
          },
          {
            "en": "walk along the river",
            "ua": "іти вздовж річки",
            "example": "Then walk along the river for about five minutes."
          },
          {
            "en": "go past",
            "ua": "пройти повз",
            "example": "Go past the supermarket."
          },
          {
            "en": "on your right",
            "ua": "праворуч від вас",
            "example": "The café is on your right."
          },
          {
            "en": "in front of you",
            "ua": "перед вами",
            "example": "The station is in front of you. You can't miss it."
          },
          {
            "en": "on the corner of",
            "ua": "на розі (вулиць)",
            "example": "The statue is on the corner of First and Second Street."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "A2",
    "lesson": "6D",
    "title": "A2 · 6D Cities: nature's new wild",
    "parts": [
      {
        "title": "Рух (prepositions of movement)",
        "words": [
          {
            "en": "up",
            "ua": "вгору",
            "example": "If you walk up the hill, you can see the sea."
          },
          {
            "en": "down",
            "ua": "вниз",
            "example": "I love riding a bike fast down a big hill."
          },
          {
            "en": "into",
            "ua": "в, всередину",
            "example": "This penguin's going into a house."
          },
          {
            "en": "out of",
            "ua": "з, назовні",
            "example": "I walked out of my building."
          },
          {
            "en": "across",
            "ua": "через, на інший бік",
            "example": "She walked across the square."
          },
          {
            "en": "along",
            "ua": "вздовж",
            "example": "Go along this road for 500 metres."
          },
          {
            "en": "past",
            "ua": "повз",
            "example": "She walked straight past me in the street."
          },
          {
            "en": "through",
            "ua": "крізь",
            "example": "We can't get the sofa through the door."
          },
          {
            "en": "towards",
            "ua": "у напрямку до",
            "example": "It walked towards me."
          },
          {
            "en": "away from",
            "ua": "геть від",
            "example": "He walked away from me and didn't say goodbye."
          },
          {
            "en": "over",
            "ua": "над, через (зверху)",
            "example": "We are now flying over Baku."
          },
          {
            "en": "under",
            "ua": "під",
            "example": "I walked under a bridge."
          },
          {
            "en": "get off the bus",
            "ua": "вийти з автобуса",
            "example": "Get off the bus at the third stop."
          },
          {
            "en": "get out of the taxi",
            "ua": "вийти з таксі",
            "example": "I saw you when you got out of the taxi. Please get out of the taxi here."
          },
          {
            "en": "come back",
            "ua": "повертатися",
            "example": "She's waiting for him to come back."
          }
        ]
      },
      {
        "title": "Природа в місті (nature in the city)",
        "words": [
          {
            "en": "wild animals",
            "ua": "дикі тварини",
            "example": "Are there any wild animals in your city?"
          },
          {
            "en": "penguin",
            "ua": "пінгвін",
            "example": "This female African penguin lives near Cape Town."
          },
          {
            "en": "safer",
            "ua": "безпечніше",
            "example": "It's safer to travel together."
          },
          {
            "en": "partner for life",
            "ua": "партнер на все життя",
            "example": "African penguins choose one partner for life."
          },
          {
            "en": "nature",
            "ua": "природа",
            "example": "Animals are moving out of nature and into the cities."
          },
          {
            "en": "suddenly",
            "ua": "раптом",
            "example": "Suddenly I saw a big dog at the end of the road."
          },
          {
            "en": "turn the corner",
            "ua": "завернути за ріг",
            "example": "Then it turned the corner and was gone. Watch it turn the corner!"
          },
          {
            "en": "scared",
            "ua": "наляканий",
            "example": "I was safe inside my car, but I was very scared."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "A2",
    "lesson": "7A",
    "title": "A2 · 7A Odd jobs",
    "parts": [
      {
        "title": "Вміння (skills)",
        "words": [
          {
            "en": "play a musical instrument",
            "ua": "грати на музичному інструменті",
            "example": "Can you play a musical instrument?"
          },
          {
            "en": "make clothes",
            "ua": "шити одяг",
            "example": "He can make clothes."
          },
          {
            "en": "sell things",
            "ua": "продавати речі",
            "example": "A shop assistant needs to sell things."
          },
          {
            "en": "design furniture",
            "ua": "проєктувати меблі",
            "example": "She can design furniture."
          },
          {
            "en": "write a report",
            "ua": "писати звіт",
            "example": "Sometimes he has to write a report on each bed."
          },
          {
            "en": "drive a lorry",
            "ua": "водити вантажівку",
            "example": "She can drive a lorry."
          },
          {
            "en": "translate",
            "ua": "перекладати",
            "example": "A translator can translate documents."
          },
          {
            "en": "type",
            "ua": "друкувати на клавіатурі",
            "example": "Can you type? Yes, but not very well."
          },
          {
            "en": "fix a computer",
            "ua": "лагодити комп'ютер",
            "example": "She can fix a computer."
          },
          {
            "en": "read music",
            "ua": "читати ноти",
            "example": "He can read music."
          }
        ]
      },
      {
        "title": "Якості (qualities)",
        "words": [
          {
            "en": "relaxed in front of people",
            "ua": "спокійний перед людьми",
            "example": "A singer needs to be relaxed in front of people."
          },
          {
            "en": "work well with people",
            "ua": "добре працювати з людьми",
            "example": "Do you work well with people?"
          },
          {
            "en": "remember people's names",
            "ua": "запам'ятовувати імена людей",
            "example": "A hotel manager should remember people's names."
          },
          {
            "en": "work long hours",
            "ua": "працювати довго",
            "example": "Can you work long hours?"
          },
          {
            "en": "work with your hands",
            "ua": "працювати руками",
            "example": "In this job you need to work with your hands."
          },
          {
            "en": "work alone",
            "ua": "працювати самостійно",
            "example": "Would you like to work alone?"
          },
          {
            "en": "good with animals",
            "ua": "вміє поводитися з тваринами",
            "example": "Are you good with animals?"
          },
          {
            "en": "work outside",
            "ua": "працювати на вулиці",
            "example": "I'd like to work outside."
          },
          {
            "en": "professional sleeper",
            "ua": "професійний сплюх",
            "example": "Stefano is a professional sleeper."
          },
          {
            "en": "TV runner",
            "ua": "помічник на телебаченні",
            "example": "Being a TV runner is very different from making videos."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "A2",
    "lesson": "7B",
    "title": "A2 · 7B An extra day",
    "parts": [
      {
        "title": "Фразові дієслова (phrasal verbs)",
        "words": [
          {
            "en": "clean up",
            "ua": "прибирати",
            "example": "Today most of us are cleaning up the woods. Let's clean up the park."
          },
          {
            "en": "pick up",
            "ua": "збирати, піднімати",
            "example": "Do you ever pick up rubbish on the beach?"
          },
          {
            "en": "give up",
            "ua": "кинути (роботу, звичку)",
            "example": "What is a good reason to give up a good job?"
          },
          {
            "en": "look after",
            "ua": "доглядати",
            "example": "The elephants come here and we look after them."
          },
          {
            "en": "turn off",
            "ua": "вимикати",
            "example": "Do you usually turn off your mobile in the evening?"
          },
          {
            "en": "turn on",
            "ua": "вмикати",
            "example": "Someone wanted to know how to turn on their new phone!"
          },
          {
            "en": "look up",
            "ua": "шукати (інформацію)",
            "example": "Where do you look up new words in English?"
          }
        ]
      },
      {
        "title": "Волонтерство (volunteering)",
        "words": [
          {
            "en": "volunteer",
            "ua": "волонтер",
            "example": "We need a volunteer for just one day a week."
          },
          {
            "en": "extra day",
            "ua": "додатковий день",
            "example": "What would you like to do on the extra day?"
          },
          {
            "en": "working week",
            "ua": "робочий тиждень",
            "example": "How many days is a working week in your country?"
          },
          {
            "en": "plant trees",
            "ua": "садити дерева",
            "example": "This weekend we plant trees in the park."
          },
          {
            "en": "build homes",
            "ua": "будувати житло",
            "example": "Help build homes for families."
          },
          {
            "en": "serve food",
            "ua": "подавати їжу",
            "example": "We serve food to homeless people."
          },
          {
            "en": "homeless people",
            "ua": "безхатьки",
            "example": "Some volunteers help homeless people."
          },
          {
            "en": "train a sports team",
            "ua": "тренувати спортивну команду",
            "example": "I'm good at sports, so I'd like to train a sports team."
          },
          {
            "en": "day trips",
            "ua": "одноденні поїздки",
            "example": "Take old people on day trips."
          },
          {
            "en": "forest fires",
            "ua": "лісові пожежі",
            "example": "There were terrible forest fires last year."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "A2",
    "lesson": "8A",
    "title": "A2 · 8A Trip advice",
    "parts": [
      {
        "title": "Опис місць (describing places)",
        "words": [
          {
            "en": "hills",
            "ua": "пагорби",
            "example": "Sintra sits in the middle of beautiful hills."
          },
          {
            "en": "west of",
            "ua": "на захід від",
            "example": "It's just 21 km west of Lisbon."
          },
          {
            "en": "the coast",
            "ua": "узбережжя",
            "example": "It's 20 minutes from the coast."
          },
          {
            "en": "the capital city",
            "ua": "столиця",
            "example": "Lisbon is the capital city of Portugal."
          },
          {
            "en": "palace",
            "ua": "палац",
            "example": "There's the Pena Palace at the top of one of the hills."
          },
          {
            "en": "castle",
            "ua": "замок",
            "example": "The Moorish Castle is nearby."
          },
          {
            "en": "nearby",
            "ua": "неподалік",
            "example": "There's a lovely beach nearby."
          },
          {
            "en": "ocean",
            "ua": "океан",
            "example": "You can see the Atlantic Ocean from up there."
          },
          {
            "en": "forest",
            "ua": "ліс",
            "example": "You can walk in the forest past large rocks."
          },
          {
            "en": "rocks",
            "ua": "скелі, каміння",
            "example": "There are rocks the size of a small house."
          },
          {
            "en": "old town",
            "ua": "старе місто",
            "example": "Walk around the old town and stop for coffee."
          },
          {
            "en": "pretty",
            "ua": "гарненький",
            "example": "The old town has pretty shops and cafés."
          },
          {
            "en": "wonderful",
            "ua": "чудовий",
            "example": "There are lots of wonderful old buildings."
          }
        ]
      },
      {
        "title": "Найвищий ступінь (superlatives)",
        "words": [
          {
            "en": "the cheapest",
            "ua": "найдешевший",
            "example": "The train is the cheapest way to get to Sintra."
          },
          {
            "en": "the most beautiful",
            "ua": "найкрасивіший",
            "example": "The Pena Palace is the most beautiful place in Sintra."
          },
          {
            "en": "the best",
            "ua": "найкращий",
            "example": "What's the best thing to do near Lisbon?"
          },
          {
            "en": "the worst",
            "ua": "найгірший",
            "example": "When is the worst time to visit?"
          },
          {
            "en": "the quickest",
            "ua": "найшвидший",
            "example": "A taxi is the quickest way, but it's the most expensive."
          },
          {
            "en": "the highest",
            "ua": "найвищий",
            "example": "It's the highest place in the old town!"
          },
          {
            "en": "the easiest",
            "ua": "найлегший",
            "example": "That's the easiest thing to do."
          },
          {
            "en": "the busiest",
            "ua": "найжвавіший",
            "example": "It's the busiest road in the area."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "A2",
    "lesson": "8B",
    "title": "A2 · 8B Surprise travel",
    "parts": [
      {
        "title": "Активності в подорожі (travel activities)",
        "words": [
          {
            "en": "taking photos",
            "ua": "фотографувати",
            "example": "I love taking photos when I travel."
          },
          {
            "en": "visiting famous places",
            "ua": "відвідування відомих місць",
            "example": "Sightseeing means visiting famous places."
          },
          {
            "en": "trying the local food",
            "ua": "куштувати місцеву їжу",
            "example": "Trying the local food is important to me."
          },
          {
            "en": "doing a class",
            "ua": "відвідувати заняття (курс)",
            "example": "On holiday I like doing a class, for example cooking."
          },
          {
            "en": "going on an organised tour",
            "ua": "їхати на організовану екскурсію",
            "example": "I don't enjoy going on an organised tour."
          },
          {
            "en": "looking around the town",
            "ua": "оглядати місто",
            "example": "On day one they're looking around the town."
          },
          {
            "en": "using a guidebook",
            "ua": "користуватися путівником",
            "example": "I like using a guidebook, and even getting lost."
          },
          {
            "en": "going with a local guide",
            "ua": "ходити з місцевим гідом",
            "example": "I prefer going with a local guide."
          },
          {
            "en": "sightseeing",
            "ua": "огляд пам'яток",
            "example": "What's important to you: shopping or sightseeing?"
          },
          {
            "en": "nightlife",
            "ua": "нічне життя",
            "example": "I love the nightlife: clubs and dancing."
          }
        ]
      },
      {
        "title": "Відпочинок (holidays)",
        "words": [
          {
            "en": "surprise holiday",
            "ua": "відпочинок-сюрприз",
            "example": "What do you think a surprise holiday is?"
          },
          {
            "en": "weekend break",
            "ua": "відпочинок на вихідних",
            "example": "Do you prefer a weekend break or a two-week holiday?"
          },
          {
            "en": "island",
            "ua": "острів",
            "example": "Crete is an island in Greece."
          },
          {
            "en": "five-star hotel",
            "ua": "п'ятизірковий готель",
            "example": "A simple room or a five-star hotel?"
          },
          {
            "en": "boat trip",
            "ua": "прогулянка на човні",
            "example": "When you are there, you can take a boat trip."
          },
          {
            "en": "hiking",
            "ua": "піші походи",
            "example": "Being active means hiking, surfing or skiing."
          },
          {
            "en": "staycation",
            "ua": "відпочинок удома / у своїй країні",
            "example": "I'm going to have a staycation with a friend."
          },
          {
            "en": "camp",
            "ua": "жити в наметі",
            "example": "We're not going to stay in hotels. We're going to camp."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "A2",
    "lesson": "8C",
    "title": "A2 · 8C At a hotel",
    "parts": [
      {
        "title": "Мова готелю (hotel language)",
        "words": [
          {
            "en": "book a room",
            "ua": "забронювати номер",
            "example": "First, you book a room online or by phone."
          },
          {
            "en": "check in",
            "ua": "заселитися",
            "example": "Can I check in early?"
          },
          {
            "en": "check out",
            "ua": "виселитися",
            "example": "Can I check out before I check in?"
          },
          {
            "en": "order room service",
            "ua": "замовити обслуговування в номер",
            "example": "Can I order room service in the restaurant?"
          },
          {
            "en": "pay your bill",
            "ua": "оплатити рахунок",
            "example": "You pay your bill when you check out."
          },
          {
            "en": "keep something in the safe",
            "ua": "тримати щось у сейфі",
            "example": "I'd like to keep something in the safe: my passport."
          },
          {
            "en": "take the lift",
            "ua": "їхати ліфтом",
            "example": "I always take the lift, not the stairs."
          },
          {
            "en": "print your boarding pass",
            "ua": "роздрукувати посадковий талон",
            "example": "You can print your boarding pass at reception."
          },
          {
            "en": "leave your luggage",
            "ua": "залишити багаж",
            "example": "You can leave your luggage at reception."
          },
          {
            "en": "book an airport transfer",
            "ua": "замовити трансфер до аеропорту",
            "example": "Can you book an airport transfer for me?"
          },
          {
            "en": "reception desk",
            "ua": "стійка реєстрації",
            "example": "Where's the reception desk?"
          },
          {
            "en": "key card",
            "ua": "ключ-картка",
            "example": "Let me give you another key card."
          }
        ]
      },
      {
        "title": "Номери та послуги (hotel rooms)",
        "words": [
          {
            "en": "single room",
            "ua": "одномісний номер",
            "example": "I'd like a single room for two nights."
          },
          {
            "en": "double room",
            "ua": "номер з двоспальним ліжком",
            "example": "We booked a double room."
          },
          {
            "en": "twin room",
            "ua": "номер з двома ліжками",
            "example": "A twin room has two beds."
          },
          {
            "en": "room with a balcony",
            "ua": "номер з балконом",
            "example": "Can I have a room with a balcony?"
          },
          {
            "en": "view of the sea",
            "ua": "вид на море",
            "example": "Our room has a view of the sea."
          },
          {
            "en": "air conditioning",
            "ua": "кондиціонер",
            "example": "The air conditioning makes a lot of noise."
          },
          {
            "en": "car park",
            "ua": "парковка",
            "example": "Is there a car park at the hotel?"
          },
          {
            "en": "gym",
            "ua": "спортзал",
            "example": "The hotel has a gym and a spa."
          },
          {
            "en": "gift shop",
            "ua": "сувенірна крамниця",
            "example": "There's a gift shop near reception."
          },
          {
            "en": "hairdresser's",
            "ua": "перукарня",
            "example": "Is there a hairdresser's in the hotel?"
          },
          {
            "en": "swimming pool",
            "ua": "басейн",
            "example": "The swimming pool is open until 10 p.m."
          }
        ]
      }
    ]
  }
  ,
  {
    "level": "A2",
    "lesson": "8D",
    "title": "A2 · 8D Arctic Academy",
    "parts": [
      {
        "title": "Експедиція (Arctic Academy)",
        "words": [
          {
            "en": "explorer",
            "ua": "дослідник",
            "example": "Craig Mathieson is an Arctic explorer."
          },
          {
            "en": "expedition",
            "ua": "експедиція",
            "example": "He takes them on a ten-day expedition to the Arctic."
          },
          {
            "en": "life-changing experience",
            "ua": "досвід, що змінює життя",
            "example": "It is a life-changing experience for these teenagers."
          },
          {
            "en": "backpack",
            "ua": "рюкзак",
            "example": "Put your water in your backpack."
          },
          {
            "en": "skis",
            "ua": "лижі",
            "example": "They ski down the mountain on their skis."
          },
          {
            "en": "sunglasses",
            "ua": "сонцезахисні окуляри",
            "example": "You need sunglasses in the snow."
          },
          {
            "en": "tent",
            "ua": "намет",
            "example": "They sleep in a tent every night."
          },
          {
            "en": "equipment",
            "ua": "спорядження",
            "example": "Each person is pulling 45 kilograms of equipment."
          },
          {
            "en": "leader",
            "ua": "керівник",
            "example": "The teenagers are having a meeting with their leader."
          },
          {
            "en": "camp",
            "ua": "табір",
            "example": "After eight hours, they finally arrive at their next camp."
          }
        ]
      },
      {
        "title": "Розповідь про поїздку (key phrases)",
        "words": [
          {
            "en": "scenery",
            "ua": "краєвиди",
            "example": "The best thing was the scenery."
          },
          {
            "en": "hiker",
            "ua": "турист (пішохід)",
            "example": "The other hikers were very friendly."
          },
          {
            "en": "guided tour",
            "ua": "екскурсія з гідом",
            "example": "People usually take a guided tour to the site."
          },
          {
            "en": "rent a bicycle",
            "ua": "взяти велосипед напрокат",
            "example": "I decided to rent a bicycle near my hostel."
          },
          {
            "en": "sunburn",
            "ua": "сонячний опік",
            "example": "I got terrible sunburn."
          },
          {
            "en": "thirsty",
            "ua": "спраглий",
            "example": "I was thirsty all day."
          },
          {
            "en": "reach",
            "ua": "дістатися",
            "example": "After a few hours I reached the site."
          },
          {
            "en": "in the end",
            "ua": "зрештою",
            "example": "In the end, I enjoyed the experience."
          },
          {
            "en": "I had some problems, though",
            "ua": "Але в мене були проблеми",
            "example": "The scenery was beautiful. I had some problems, though."
          }
        ]
      },
      {
        "title": "Прислівники способу дії (adverbs of manner)",
        "words": [
          {
            "en": "slowly",
            "ua": "повільно",
            "example": "They climb slowly."
          },
          {
            "en": "safely",
            "ua": "безпечно",
            "example": "They arrive safely, tired but happy."
          },
          {
            "en": "badly",
            "ua": "погано",
            "example": "For Kim, the day is starting badly."
          },
          {
            "en": "quickly",
            "ua": "швидко",
            "example": "I drank my water quickly in the morning."
          },
          {
            "en": "well",
            "ua": "добре",
            "example": "Do you speak Italian well?"
          },
          {
            "en": "hard",
            "ua": "наполегливо, важко",
            "example": "I worked very hard all weekend."
          },
          {
            "en": "loudly",
            "ua": "голосно",
            "example": "He speaks loudly."
          },
          {
            "en": "quietly",
            "ua": "тихо",
            "example": "I'm speaking quietly because the baby is sleeping."
          }
        ]
      }
    ]
  }
];

/* Ключ набору: «A2 6B» */
function wordSetKey(set){ return `${set.level} ${set.lesson}`; }

/* Знайти набір за назвою уроку: «A2 Lesson 6B», «A2 6B», «6B».
   Рівень береться з назви уроку; якщо його там немає — з рівня учня
   (поле «Рівень» у налаштуваннях учня). Без рівня набір знаходиться,
   лише якщо урок із такою назвою є тільки в одному наборі. */
function findWordSet(lessonTitle, studentLevel){
  const t = String(lessonTitle || '').toUpperCase();
  const m = t.match(/(?:^|[^A-Z0-9])(\d{1,2}[A-E])(?![A-Z0-9])/);
  if(!m) return null;
  const sameLesson = WORD_SETS.filter(s => s.lesson.toUpperCase() === m[1]);
  const lv = (t.match(/(?:^|[^A-Z0-9])([ABC][12]\+?)(?![0-9])/) || String(studentLevel || '').toUpperCase().match(/([ABC][12]\+?)/) || [])[1];
  if(lv) return sameLesson.find(s => s.level.toUpperCase() === lv) || null;
  return sameLesson.length === 1 ? sameLesson[0] : null;
}
