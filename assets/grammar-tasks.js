/* ==================================================================
   ГОТОВІ ГРАМАТИЧНІ ТЕМИ ДЛЯ ЗАВДАНЬ У КАБІНЕТАХ
   Викладач обирає тему в teacher.html → «Завдання» → «Готова тема»,
   текст вставляється у поле вправ (формат — див. task-results.js).
================================================================== */
const GRAMMAR_TASKS = [
  {
    id: 'present-perfect-continuous',
    level: 'B1',
    title: 'Present Perfect і Present Perfect Continuous',
    desc: 'Пояснення двох часів і різниці між ними, потім вправи.',
    text: `!! Present Perfect — результат
! **have / has + V3**. Щось сталося в минулому, але *важливо зараз*: результат, досвід або новина. Точний час не називаємо.
!- *I've lost* my keys. (і зараз не можу зайти додому)
!- *Have you ever been* to London? (досвід)
!- *She's just arrived.* (новина)
!- *I've read* three books this month. (скільки)
!! Present Perfect: + / − / ?
!| | I / you / we / they | he / she / it
!| + | have done = I've finished my work. | has done = She's finished her work.
!| − | haven't done = I haven't finished yet. | hasn't done = He hasn't called me.
!| ? | Have … done? = Have you seen this film? | Has … done? = Has she arrived yet?
!! Слова-підказки
! З Present Perfect часто вживаємо **ever, never, before, just, already, yet** і кількість (**three times, twice**).
! Але якщо є конкретний час у минулому — **yesterday, last week, in 2020, two days ago** — це **Past Simple**!
!? I've seen this film last Friday. = ✗ Помилка! last Friday → Past Simple: I saw this film last Friday.
!? Have you finished yet? = ✓ Правильно: yet → Present Perfect
!? I've been to Paris twice. = ✓ Правильно: досвід, скільки разів
!! Present Perfect Continuous — процес
! **have / has + been + V-ing**. Дія почалася в минулому і *триває досі* або *щойно закінчилася* (видно сліди). Нас цікавить **як довго**.
!- *I've been learning* English for two years. (і досі вчу)
!- How long *have you been waiting*?
!- You look tired. — *I've been running.* (щойно закінчив)
!- *It's been raining.* The streets are wet.
!! Present Perfect Continuous: + / − / ?
!| | I / you / we / they | he / she / it
!| + | have been doing = I've been working all day. | has been doing = It's been raining since morning.
!| − | haven't been doing = I haven't been sleeping well. | hasn't been doing = He hasn't been feeling well.
!| ? | Have … been doing? = Have you been waiting long? | Has … been doing? = How long has she been studying?
!! Різниця: результат чи процес?
! **Present Perfect** — що зроблено, скільки (**How many?**). **Present Perfect Continuous** — чим займався, як довго (**How long?**).
!| | Present Perfect | PP Continuous
!| фокус | результат = I've written three emails. (листи готові) | процес = I've been writing emails all morning. (увесь ранок цим займаюсь)
!| питання | How many? = How many pages have you read? | How long? = How long have you been reading?
!| дія | завершена = I've read your book. (дочитав) | може ще тривати = I've been reading your book. (ще читаю)
!! Дієслова стану і for / since
! Дієслова стану — **know, like, love, want, need, believe, understand, have** (= мати) — не бувають у Continuous, тільки Present Perfect.
!- *I've known* him for ten years. (а не been knowing)
! **for** + період (for two hours, for ages), **since** + точка відліку (since Monday, since 2020, since I was a child).
!? I've been waiting ___ 9 o'clock. = since — 9 o'clock — точка відліку
!? We've had this car ___ five years. = for — five years — період
!? I've been knowing her since school. = ✗ know — дієслово стану: I've known her since school.

# Present Perfect or Present Perfect Continuous?
> Є кількість / результат → Present Perfect. Є тривалість / процес → Present Perfect Continuous.
I ___ three emails this morning. {have written* | have been writing} // three → кількість, результат
I ___ emails all morning. {have written | have been writing*} // all morning → тривалість процесу
How long ___ English? {have you learned | have you been learning*} // How long + дієслово дії → Continuous
I ___ Mark since we were kids. {have known* | have been knowing} // know — дієслово стану
Your hands are dirty! What ___? {have you done | have you been doing*} // видно сліди процесу
She ___ her keys. She can't open the door. {has lost* | has been losing} // результат зараз
It ___ all day. The streets are wet. {has rained | has been raining*} // all day + сліди → Continuous
How many cups of coffee ___ today? {have you drunk* | have you been drinking} // How many → Present Perfect
We ___ this flat since 2021. {have had* | have been having} // have = мати — дієслово стану
Sorry I'm late! ___ long? {Have you waited | Have you been waiting*} // тривалість очікування → Continuous

# for or since?
I've lived here ___ 2018. {for | since*} // 2018 — точка відліку
She's been working ___ six hours. {for* | since} // six hours — період
We haven't seen him ___ Christmas. {for | since*}
They've been talking ___ ages. {for* | since}
He's been ill ___ last Monday. {for | since*}
I've had this phone ___ two years. {for* | since}

# Present Perfect or Past Simple?
> Конкретний час у минулому → Past Simple.
I ___ this film last week. {saw* | have seen} // last week → Past Simple
I ___ this film three times. {saw | have seen*} // скільки разів, без часу → Present Perfect
___ you ever ___ to Spain? {Did … go | Have … been*} // ever → досвід
She ___ to Spain in 2019. {went* | has been} // in 2019 → Past Simple

# Put the verbs in the correct form
> Можна писати скорочено: I've, she's, hasn't.
She ___ (just / finish) her homework. = has just finished | 's just finished // just → Present Perfect
I ___ (wait) for the bus for 30 minutes. = have been waiting | 've been waiting // for 30 minutes + процес → Continuous
They ___ (not / decide) yet. = haven't decided | have not decided // yet → Present Perfect
He looks tired. He ___ (work) in the garden. = has been working | 's been working // видно сліди → Continuous
How many countries ___ you ___ (visit)? = have visited // How many → Present Perfect

# Put the words in the correct order
> Напиши речення повністю.
how / long / have / you / been / living / here = How long have you been living here
I / have / never / seen / snow = I have never seen snow | I've never seen snow
she / has / been / studying / since / morning = She has been studying since morning | She's been studying since morning
have / you / finished / your / report / yet = Have you finished your report yet

# Speaking practice — write your answers
? How long have you been learning English? = I've been learning English for three years.
? What have you been doing lately? = Lately I've been reading a lot and going to the gym.
? Name 3 things you have never done. = I've never been to Japan. I've never tried surfing. I've never seen snow in May.`
  },
  {
    id: 'to-be-present-past',
    level: 'A1–A2',
    title: 'To be: Present і Past Simple',
    desc: 'Схема am/is/are – was/were, слова-підказки, потім вправи.',
    text: `!! Головна схема
! Дієслово **to be** = бути / знаходитися. У **Present** (зараз) у нього три форми, у **Past** (минуле) лише дві. Натисни на форму в таблиці й подивись приклад.
!| | Present 🕒 зараз | Past ⏪ минуле
!| I | am = I *am* at home now. | was = I *was* tired last night.
!| he / she / it | is = She *is* a doctor. | was = She *was* a student in 2015.
!| you / we / they | are = We *are* good friends. | were = They *were* at school yesterday.

!! Present: am / is / are
! Говоримо про те, що є **зараз** або **завжди**: хто ти, звідки, який, де.
! Заперечення: додаємо **not** → *I'm not*, *isn't*, *aren't*. Питання: **to be** стає першим → ***Is** she…?*
!- *I'**m** from Ukraine.* (I'm = I am)
!- *My brother **isn't** at home.* (isn't = is not)
!- ***Are** you tired?* — *Yes, I am.* / *No, I'm not.*
!? She ___ a teacher. = is — she → is
!? My parents ___ at work now. = are — parents = they → are
!? ___ you hungry? = Are — у питанні to be стоїть першим

!! Past: was / were
! Говоримо про **минуле**: де були, якими були, що було.
! **was** — для I, he, she, it. **were** — для you, we, they. Заперечення: **wasn't**, **weren't**. Питання: ***Were** you…?*
!- *I **was** at the cinema yesterday.*
!- *The film **wasn't** very good.* (wasn't = was not)
!- ***Were** they at the party?* — *Yes, they were.* / *No, they weren't.*
!? We ___ in Lviv last summer. = were — we → were
!? It ___ cold yesterday. = was — it → was
!? ___ he at school on Monday? = Was — he → was, у питанні на початку

!! Як обрати: зараз чи минуле?
! Дивись на **слова-підказки** в реченні. Натисни на клітинку.
!| | слова-підказки
!| Present 🕒 | now, today, every day, usually = I *am* busy **today**.
!| Past ⏪ | yesterday, last week, ago, in 2020 = I *was* busy **yesterday**.
!? My sister ___ 20 years old now. = is — now → present
!? The shop ___ closed two days ago. = was — ago → past
!? You ___ late again today! = are — today → present
!? We ___ very happy last weekend. = were — last weekend → past

# Choose the correct form
I ___ a student now. {am* | is | was} // I + now → am
My friends ___ at the cafe yesterday. {was | were* | are} // friends = they + yesterday → were
Kyiv ___ the capital of Ukraine. {are | is* | was} // завжди правда, it → is
I ___ ill last week, but now I'm OK. {am | was* | were} // last week → was
___ your parents at home now? {Is | Are* | Were} // parents = they + now → Are

# Complete with am, is, are, was or were
This coffee ___ really hot! Be careful. = is
Where ___ you yesterday evening? = were
I ___ in London in 2019. = was
Tom and Anna ___ married. They have two kids. = are
The weather ___ terrible last Saturday. = was

# Make it negative
She is at work. → She ___ at work. = isn't | is not
They were at home. → They ___ at home. = weren't | were not
I am hungry. → I ___ hungry. = am not | 'm not
The test was easy. → The test ___ easy. = wasn't | was not

# Short answers
Are you from Ukraine? — Yes, ___. = I am
Was the film good? — No, ___. = it wasn't | it was not
Were they at the party? — Yes, ___. = they were
Is your sister a doctor? — No, ___. = she isn't | she's not | she is not

# Put the words in the correct order
were / where / you / yesterday = Where were you yesterday
is / my / not / brother / tall = My brother is not tall
was / birthday / when / your = When was your birthday

# Writing
? Write 4 sentences: where you are now, how you are today, where you were yesterday and what the weather was like last weekend.`
  },
  {
    id: 'this-that-these-those',
    level: 'A1–A2',
    title: 'this / that / these / those, here / there',
    desc: 'Схема «поруч / далеко × одне / багато», картки, потім вправи.',
    text: `!! Головна схема
! Усе залежить від двох питань: **скільки** (одне чи багато) і **де** (поруч чи далеко). Натисни на слово в таблиці й подивись приклад.
!| | одне ☝️ | багато 🖐
!| поруч 👇 | this = *This* is my phone. (у мене в руці) | these = *These* are my keys. (тут, на столі)
!| далеко 👉 | that = *That* is our school. (там, через дорогу) | those = *Those* birds are beautiful. (там, на дереві)

!! this / these — поруч
! **this** — одна річ або людина поруч. **these** — кілька речей поруч.
!- *This* is my brother. (стоїть біля мене)
!- *These* shoes are new. (на мені)
!- *Is this* your bag?
!? I like ___ jeans. (на мені) = these — jeans завжди множина
!? ___ is my cup. (у руці) = This — одна річ, поруч

!! that / those — далеко
! **that** — одна річ далеко. **those** — кілька речей далеко.
!- Who is *that* man over there?
!- Look at *those* stars!
!- *That* car is very expensive.
!? Can you see ___ house on the hill? = that — один будинок, далеко
!? ___ people over there are my friends. = Those — багато людей, далеко

!! here / there
! **here** — тут, біля мене. **there** — там, далеко від мене. Часто разом: *this … here*, *that … over there*.
!| | де? 
!| поруч 👇 | here = Come *here*! Sit next to me.
!| далеко 👉 | there = My car is over *there*, near the shop.
!? I'm ___! Can you see me? (махаю рукою біля тебе) = here
!? Put the box over ___, by the door. = there

# Choose the correct word
___ is my brother, here next to me. {This* | These | Those} // одна людина поруч → this
Look at ___ stars in the sky! {this | that | those*} // багато, далеко → those
___ apples on my plate are delicious. {This | These* | That} // багато, поруч → these
Who is ___ man over there? {this | that* | these} // одна людина, далеко → that
I don't like ___ jeans I'm wearing. {these* | those | this} // jeans — завжди множина, на мені → these

# Complete with this, that, these or those
___ is my cup, here in my hand. = This
Can you see ___ house on the hill? = that
___ books here on the desk are new. = These
___ cars over there are very expensive. = Those
Is ___ your pen? (in my hand) = this

# here / there
Come ___! Sit next to me. {here* | there} // here — тут, біля мене
My car is over ___, near the shop. {here | there*} // there — там

# Writing
? Look around your room. Write 4 sentences with this, that, these and those.`
  },
  {
    id: 'articles-b1',
    level: 'B1',
    title: 'Articles: a / an / the / no article',
    desc: 'Коли a/an, the або без артикля, стійкі вирази, пастки, потім вправи.',
    text: `!! Головна схема
! Перед іменником ставимо **a/an**, **the** або нічого (**—**). Усе залежить від двох питань: **який саме?** і **одне чи багато?** Натисни на клітинку й подивись приклад.
!| | одне (злічуване) | багато / незлічуване
!| нове, будь-яке 🆕 | a / an = I watched *a* film yesterday. (якийсь фільм, вперше згадую) | — = I bought *apples* and *milk*. (без артикля)
!| відомо, яке саме 👉 | the = *The* film was really good. (той самий фільм) | the = *The* apples were very sweet. (ті, що я купив)
!| загалом, про всіх 🌍 | a / an = *A* dog needs a lot of attention. (будь-який собака) | — = *Dogs* are loyal. *Music* makes me happy.

!! a / an — один із багатьох
! **a/an** = «один, якийсь». Лише з **однією злічуваною** річчю: *a book*, але не *a books*, не *a water*.
! Вживаємо, коли: згадуємо **вперше**; кажемо про **професію**; кажемо **як часто** (*twice a week*).
! **a** чи **an** — залежить від **звуку**, а не літери: *an hour* (h не читається), *a university* (звучить «ю»).
!- There's *a* new cafe near my house.
!- My sister is *an* engineer.
!- I go to the gym three times *a* week.
!? ___ honest man (h не читається) = an — honest звучить [ˈɒnɪst], з голосного звуку
!? ___ European country = a — European звучить «ю», це приголосний звук [j]
!? She's ___ architect. = an — професія + голосний звук
!? I have English classes twice ___ week. = a — як часто: twice a week

!! the — саме цей, відомий
! **the** = «той самий, про який ми обидва знаємо». Підходить і для однини, і для множини.
! Вживаємо, коли: уже **згадували** це; воно **єдине** (*the sun, the internet*); з **найвищим ступенем** (*the best*); з **музичними інструментами** (*play the piano*); з **морями, річками, океанами** і країнами-«союзами» (*the USA, the UK*).
!- I bought a dress and a bag. *The* dress was cheap.
!- Can you close *the* door, please? (двері в цій кімнаті)
!- It's *the* best restaurant in town.
!? I saw a dog and a cat. ___ dog was black. = The — собаку вже згадали
!? ___ moon is very bright tonight. = The — місяць один
!? He plays ___ guitar in a band. = the — музичний інструмент
!? We swam in ___ Black Sea. = the — море

!! Без артикля (—)
! Артикль **не потрібен**, коли говоримо **загалом** про множину або незлічуване: *I love music. Cats are clever.*
! Також без артикля: **їжа за днем** (*have breakfast*), **спорт** (*play football*), **мови** (*speak English*), більшість **країн, міст, вулиць** (*Ukraine, Lviv*), а ще стійкі вирази.
!| | стійкі вирази без артикля
!| місце 📍 | at home = I'm *at home* now. Also: *at work, at school, in bed*
!| дія 🚶 | go to bed = I *go to bed* at 11. Also: *go to work, go to school, go home*
!| транспорт 🚌 | by bus = I go *by bus*. Also: *by car, by train, on foot*
!| час ⏰ | next week = See you *next week*. Also: *last year, at night*
!? I love ___ coffee. (загалом) = — без артикля: незлічуване, загалом
!? Let's have ___ lunch together. = — без артикля: прийом їжі
!? She speaks ___ French. = — без артикля: мова
!? I usually go to work ___ bus. = by — by bus, без артикля

!! Пастки ⚠️
! **Загалом** чи **конкретно?** *People are friendly.* (люди загалом) — *The people in my office are friendly.* (конкретні люди)
! *go to school* (вчитися, як учень) — *go to the school* (прийти в будівлю, наприклад на збори батьків).
! *the cinema, the theatre* — з артиклем, навіть коли кажемо загалом: *I often go to the cinema.*
!? I don't like ___ horror films. (загалом) = — без артикля: множина, загалом
!? ___ films we saw last week were boring. = The — конкретні фільми
!? Do you often go to ___ theatre? = the — the theatre завжди з артиклем
!? My son is 7. He goes to ___ school near our house. = a — «одна зі шкіл»: a school near our house

# a or an?
She works as ___ nurse in a big hospital. {a* | an | the} // професія → a, nurse з приголосного звуку
We waited for ___ hour at the airport. {a | an* | the} // hour — h не читається → an
He studies at ___ university in Kyiv. {a* | an | the} // university звучить «ю» → a
It was ___ interesting film. {a | an* | —} // interesting з голосного звуку → an

# a, an, the or no article?
___ sun rises in the east. {A | The* | —} // сонце одне → the
I'm reading ___ great book at the moment. {a* | the | —} // згадую вперше, одна з багатьох → a
___ water is important for our health. {A | The | —*} // незлічуване, загалом → без артикля
Could you pass me ___ salt, please? {a | the* | —} // сіль на столі, обидва знаємо яка → the
My grandmother plays ___ piano beautifully. {a | the* | —} // музичний інструмент → the
We usually have ___ dinner at 7. {a | the | —*} // прийом їжі → без артикля
Kyiv is ___ capital of Ukraine. {a | the* | —} // столиця одна → the
I'm going to ___ bed. I'm so tired! {a | the | —*} // go to bed → без артикля
She was born in ___ Netherlands. {— | the*} // the Netherlands, the UK, the USA → з the
He was born in ___ Poland. {—* | the} // більшість країн → без артикля

# Complete with a, an or the
I bought a jacket and a hat. ___ jacket was on sale. = The
Have you ever been to ___ USA? = the
It's ___ best pizza I've ever had. = the
She has ___ idea for a new project. = an
I go swimming three times ___ week. = a
Who is ___ man in the red coat? = the

# Is the sentence correct? Choose the right version
I love the music. I listen to it every day. {I love music.* | I love a music. | Correct as it is.} // загалом про музику → без артикля
She is teacher at my school. {She is a teacher at my school.* | She is an teacher at my school. | Correct as it is.} // професія → a teacher
We went to the cinema last weekend. {We went to cinema last weekend. | We went to the cinema the last weekend. | Correct as it is.*} // the cinema і last weekend — усе правильно

# Put the words in the correct order
the / is / best / this / film / of / year / the = This is the best film of the year
a / she / doctor / is / not = She is not a doctor
car / go / by / we / work / to = We go to work by car

# Writing
? Write 5 sentences about your town. Use a/an, the and no article. Example: There's a big park in my town. The park is very old.`
  }
];
