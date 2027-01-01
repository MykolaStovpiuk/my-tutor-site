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
  },
  {
    id: 'past-simple-a2',
    level: 'A1–A2',
    title: 'Past Simple',
    desc: 'Правильні й неправильні дієслова, заперечення, питання, потім вправи.',
    text: `!! Коли вживаємо Past Simple
! **Past Simple** — для дій, які **почалися і закінчилися в минулому**. Часто ми знаємо, *коли* це було.
! Слова-підказки: **yesterday, last week / month / year, ago, in 2020, when I was a child**.
!- *I **watched** a film yesterday.*
!- *We **went** to Lviv last summer.*
!- *She **called** me two hours ago.*

!! Правильні дієслова: + ed
! Більшість дієслів у минулому отримують закінчення **-ed**. Форма однакова для всіх: I, you, he, she, we, they. Натисни на клітинку.
!| | приклад 1 | приклад 2
!| + ed | work → worked = I *worked* a lot yesterday. | play → played = We *played* football.
!| -e → + d | live → lived = They *lived* in Kyiv. | like → liked = I *liked* the film.
!| y → ied | study → studied = She *studied* English. | try → tried = He *tried* sushi.
!| подвоєння | stop → stopped = The bus *stopped*. | plan → planned = We *planned* a trip.
! **y → ied** — тільки після приголосної (study → studied, але play → played). **Подвоюємо** останню літеру в коротких словах: голосна + приголосна (stop → stopped).

!! Неправильні дієслова
! Деякі дієслова мають **свою форму** (V2) — її треба запам'ятати. Натисни на картку.
!? go = went — *I went to the shop.*
!? have = had — *We had a great time.*
!? see = saw — *I saw Anna yesterday.*
!? buy = bought — *She bought a new phone.*
!? eat = ate — *They ate pizza.*
!? make = made — *He made a cake.*
!? get = got — *I got up at 7.*
!? take = took — *We took a taxi.*

!! Заперечення і питання
! У запереченні й питанні допомагає **did**, а основне дієслово повертається в **першу форму** (без -ed і без V2).
!| | будова | приклад
!| + | V2 / -ed = I *went* to school. | V2 / -ed = She *worked* yesterday.
!| − | didn't + V1 = I *didn't go* to school. | didn't + V1 = She *didn't work* yesterday.
!| ? | Did … + V1? = *Did* you *go* to school? | Did … + V1? = Where *did* she *work*?
!- ***Did** you like the film?* — *Yes, I **did**.* / *No, I **didn't**.*

!! Найчастіша помилка
! Після **did / didn't** — тільки **перша форма** дієслова! Знайди помилку — натисни на картку.
!? I didn't went to work. = ✗ → I didn't **go** to work.
!? Did you saw my keys? = ✗ → Did you **see** my keys?
!? She didn't like the soup. = ✓ Правильно!
!? Where you went yesterday? = ✗ → Where **did** you **go** yesterday?

# Regular verbs — write the past form
> Напиши форму з -ed.
work → ___ = worked
live → ___ = lived
study → ___ = studied // приголосна + y → ied
stop → ___ = stopped // коротке слово → подвоюємо p
play → ___ = played // голосна + y → просто + ed
dance → ___ = danced

# Irregular verbs — choose the correct form
I ___ to the cinema last night. {goed | went* | gone} // go → went
We ___ a great time at the party. {had* | haved | has} // have → had
She ___ a new dress yesterday. {buyed | bought* | buys} // buy → bought
I ___ my friend in the park. {saw* | seed | see} // see → saw
They ___ breakfast at 8 o'clock. {eated | ate* | eat} // eat → ate
He ___ a taxi to the airport. {taked | took* | take} // take → took

# Complete the story
> Постав дієслово в дужках у Past Simple.
Last Saturday I ___ (get) up at 9 o'clock. = got
I ___ (have) breakfast with my family. = had
Then we ___ (visit) my grandparents. = visited
My grandma ___ (cook) a delicious dinner. = cooked
In the evening we ___ (watch) a film. = watched
I ___ (go) to bed very late. = went

# Make it negative
> Можна писати didn't або did not.
I went to school yesterday. → I ___ to school yesterday. = didn't go | did not go
She liked the book. → She ___ the book. = didn't like | did not like
We saw the film. → We ___ the film. = didn't see | did not see
He bought a car. → He ___ a car. = didn't buy | did not buy

# Questions — choose the correct option
___ you go to the party? {Did* | Do | Was} // питання в минулому → Did
Did she ___ the test? {passed | pass* | passes} // після did → V1
Where ___ you last summer? {did go | did you go* | you went} // Where + did + you + V1
What ___ you have for lunch? {did* | do | was}

# Short answers
Did you call Tom? — Yes, ___. = I did
Did they win the match? — No, ___. = they didn't | they did not
Did she like the present? — Yes, ___. = she did

# Put the words in the correct order
yesterday / did / what / you / do = What did you do yesterday
didn't / I / TV / watch / last night = I didn't watch TV last night
you / did / where / go / on holiday = Where did you go on holiday
moved / we / to Kyiv / two years ago = We moved to Kyiv two years ago

# Writing
? Write 4–5 sentences about your last weekend: where you went, what you did, what you didn't do. = Last weekend I went to the park with my friends. We played football and had a picnic. I didn't do my homework!
? Write 3 questions to your friend about their last holiday. = Where did you go? Did you like the hotel? What did you eat?`
  },
  {
    id: 'past-simple-irregular-a2',
    level: 'A1–A2',
    title: 'Past Simple: неправильні дієслова',
    desc: 'Найчастіші неправильні дієслова в минулому часі: картки, потім вправи.',
    text: `!! Що таке неправильні дієслова
! Правильні дієслова в минулому отримують **-ed** (work → worked). **Неправильні** мають власну другу форму (**V2**), яку треба запам'ятати.
! Форма V2 однакова для всіх: *I went, she went, they went*.
! Їх легше вчити **групами** — натисни на клітинку.
!| | дієслова | ще дієслова
!| однакові 😎 | put → put, cut → cut = I *put* my bag on the table. | cost → cost, let → let = The ticket *cost* 10 dollars.
!| -ought / -aught | buy → bought, think → thought = I *bought* some bread. | bring → brought, teach → taught = She *brought* a cake.
!| i → a | drink → drank, swim → swam = We *drank* coffee. | begin → began, sing → sang = The lesson *began* at 10.
!| -ew | know → knew, fly → flew = I *knew* the answer. | grow → grew, draw → drew = They *flew* to Rome.

!! Найважливіші — частина 1
! Натисни на картку, щоб побачити форму минулого часу.
!? go = went — *We went to the beach.*
!? have = had — *I had a sandwich.*
!? do = did — *She did her homework.*
!? see = saw — *I saw a great film.*
!? get = got — *He got a new job.*
!? make = made — *Mum made pancakes.*
!? come = came — *My friends came at 6.*
!? say = said — *He said hello.*

!! Найважливіші — частина 2
!? eat = ate — *We ate pizza.*
!? drink = drank — *I drank some tea.*
!? take = took — *She took a photo.*
!? give = gave — *He gave me a present.*
!? write = wrote — *I wrote a letter.*
!? read = read [red] — *I read a book.* (пишеться так само, але звучить «ред»)
!? meet = met — *We met at the cafe.*
!? leave = left — *They left at 9.*
!? sleep = slept — *I slept well.*
!? feel = felt — *She felt tired.*
!? speak = spoke — *We spoke English.*
!? tell = told — *He told me a story.*

!! Обережно: did + V1
! У запереченні й питанні неправильне дієслово повертається в **першу форму**: *did* уже показує минуле.
!| | + | − / ?
!| go | went = I *went* home. | didn't go = I *didn't go* home. *Did* you *go* home?
!| see | saw = She *saw* Tom. | didn't see = She *didn't see* Tom. *Did* she *see* Tom?
!| buy | bought = We *bought* milk. | didn't buy = We *didn't buy* milk. *Did* you *buy* milk?
!? He didn't came to the party. = ✗ → He didn't **come** to the party.
!? Did you buy a ticket? = ✓ Правильно!

# Write the past form
> Напиши другу форму (V2).
go → ___ = went
see → ___ = saw
buy → ___ = bought
eat → ___ = ate
write → ___ = wrote
take → ___ = took
come → ___ = came
give → ___ = gave
think → ___ = thought
meet → ___ = met
sleep → ___ = slept
speak → ___ = spoke

# Choose the correct form
I ___ a strange dream last night. {haved | had* | have} // have → had
She ___ me a nice present. {gave* | gived | give} // give → gave
We ___ to the station by bus. {goed | gone | went*} // go → went
He ___ the answer, but he didn't say it. {knowed | knew* | know} // know → knew
They ___ a lot of photos in Paris. {took* | taked | takes} // take → took
I ___ my keys on the table. {putted | put* | puts} // put → put (не змінюється)
The lesson ___ at 9 o'clock. {began* | begun | beginned} // begin → began
My dad ___ me how to swim. {teached | taught* | thought} // teach → taught (thought — це think)

# Complete the story
> Постав дієслова в Past Simple.
Last summer my family ___ (go) to the sea. = went
We ___ (leave) home very early in the morning. = left
We ___ (drive) for six hours. = drove
When we ___ (get) there, it was very hot. = got
We ___ (feel) very tired after the trip. = felt
In the evening we ___ (eat) fish at a small restaurant. = ate
I ___ (swim) in the sea every day. = swam
At night I ___ (sleep) very well. = slept
We ___ (have) a wonderful holiday. = had

# Make it negative
> Після didn't — перша форма.
I saw Anna yesterday. → I ___ Anna yesterday. = didn't see | did not see
He bought a new car. → He ___ a new car. = didn't buy | did not buy
We ate meat. → We ___ meat. = didn't eat | did not eat
She wrote the email. → She ___ the email. = didn't write | did not write

# Make questions
> Did + підмет + перша форма.
you / go / to the party? → ___ to the party? = Did you go
she / make / the cake? → ___ the cake? = Did she make
what / you / buy? → What ___? = did you buy
where / they / meet? → Where ___? = did they meet

# Which sentence is correct?
{I didn't went to school. | I didn't go to school.* | I not went to school.} // didn't + V1
{Did you saw the film? | Did you see the film?* | You did see the film?} // Did + V1
{She drank a glass of water.* | She drinked a glass of water. | She drunk a glass of water.} // drink → drank
{We meeted at 7. | We met at 7.* | We did met at 7.} // meet → met

# Put the words in the correct order
went / we / to the cinema / last night = We went to the cinema last night
did / what / you / eat / for breakfast = What did you eat for breakfast
didn't / I / my homework / do = I didn't do my homework

# Writing
? Write 5 sentences about yesterday. Use at least 5 irregular verbs (got up, had, went, saw, came…). = Yesterday I got up at 7. I had coffee and went to work. In the evening I saw my friend. We ate pizza and I came home late.`
  },
  {
    id: 'used-to-b1',
    level: 'B1',
    title: 'Used to',
    desc: 'Звички і стани в минулому, яких уже немає: пояснення, потім вправи, переклад і голосові відповіді.',
    text: `!! Що означає used to
! **used to + V1** — про **звички** або **стани в минулому**, яких **зараз уже немає**. Українською часто: *раніше…, колись…, бувало…*
!- *I **used to play** football every weekend.* (раніше грав, тепер — ні)
!- *She **used to have** long hair.* (а тепер коротке)
!- *We **used to live** in Kharkiv.* (тепер живемо в іншому місті)
! Форма **used to** однакова для всіх осіб: *I / he / they used to*.

!! + / − / ?
! У запереченні й питанні є **did**, тому пишемо **use to** — без **d**!
!| | будова | приклад
!| + | used to + V1 = I *used to watch* cartoons every morning. | used to + V1 = He *used to smoke*.
!| − | didn't use to + V1 = I *didn't use to like* coffee. | never used to + V1 = She *never used to* eat vegetables.
!| ? | Did … use to + V1? = *Did* you *use to* play the piano? | Where did … use to? = Where *did* you *use to* live?
!- ***Did** you **use to** go to summer camp?* — *Yes, I **did**.* / *No, I **didn't**.*

!! used to чи Past Simple?
! **used to** — повторювані дії та довгі стани в минулому. **Past Simple** — одна дія або коли сказано, **скільки разів** / **коли саме**.
!| | used to | Past Simple
!| дія | звичка = I *used to go* to the gym three times a week. | один раз = I *went* to the gym yesterday.
!| скільки | не кажемо = We *used to visit* Grandma in summer. | кажемо = We *visited* Grandma five times last year.
! Якщо звичка є і зараз — **usually** + Present Simple: *I **usually** get up at 7.* (а не *I use to…*)
!? I used to go to Paris last year. = ✗ один раз, конкретний час → I **went** to Paris last year.
!? Did you used to play chess? = ✗ після did — без d → Did you **use to** play chess?
!? I use to drink tea every morning. = ✗ теперішня звичка → I **usually** drink tea every morning.
!? My dad used to work in a bank. = ✓ Правильно: колись працював, тепер ні

!! Не плутай: be / get used to
! **be used to + -ing / іменник** = *бути звиклим до чогось*. **get used to** = *звикати*. Це інший вираз, не про минулі звички!
!? I used to get up early. = раніше я рано вставав (а тепер ні)
!? I'm used to getting up early. = я звик рано вставати (мені це не важко)
!? I'm getting used to my new job. = я звикаю до нової роботи

# Choose the correct option
> Звичка / стан у минулому → used to. Одна дія, конкретний час або кількість разів → Past Simple.
When I was a child, I ___ sweets every day. {used to eat* | use to eat | was used to eat} // звичка в дитинстві → used to + V1
I ___ my old school friend last Saturday. {used to meet | met*} // один раз, last Saturday → Past Simple
My grandparents ___ in a small village, but now they live in Kyiv. {used to live* | use to live | are used to live} // стан у минулому, тепер інакше
We ___ to Spain three times. {used to go | went*} // кількість разів → Past Simple
She ___ glasses, but now she wears contact lenses. {used to wear* | uses to wear | is used to wear} // раніше — так, тепер — ні
He ___ his leg in 2015. {used to break | broke*} // одна подія, конкретний рік

# Complete with used to + verb
> Використай used to і дієслово в дужках.
I ___ (be) afraid of dogs, but now I love them. = used to be
My brother ___ (have) a motorbike. = used to have
We ___ (watch) cartoons every Saturday morning. = used to watch
This café ___ (be) a bookshop. = used to be
My mum ___ (read) me stories before bed. = used to read
They ___ (go) camping every summer. = used to go

# Negatives and questions
> Пам'ятай: didn't use to / Did … use to — без d.
I liked school. (−) → I ___ school. = didn't use to like | did not use to like | never used to like
She ate meat. (−) → She ___ meat. = didn't use to eat | did not use to eat | never used to eat
you / play / any sport? → ___ any sport? = Did you use to play
where / you / live? → Where ___? = did you use to live
your dad / work / at night? → ___ at night? = Did your dad use to work
Did you use to have a pet? — Yes, ___. = I did

# Which sentence is correct?
{I didn't used to like fish. | I didn't use to like fish.* | I not used to like fish.} // didn't + use to (без d)
{Did she use to dance?* | Did she used to dance? | Used she to dance?} // Did + use to
{I use to get up at 6 every day. | I usually get up at 6 every day.* | I'm use to get up at 6.} // зараз → usually
{We used to go to the sea every summer.* | We used to go to the sea last summer. | We were used to go to the sea.} // звичка, багато разів

# Put the words in the correct order
used / I / to / long hair / have = I used to have long hair
didn't / we / use / to / a car / have = We didn't use to have a car
did / you / use / to / where / work = Where did you use to work

# Translate into English
> Використай used to.
~ Раніше я жив у Львові. = I used to live in Lviv.
~ Колись вона багато читала. = She used to read a lot.
~ Ми раніше не їли фастфуд. = We didn't use to eat fast food. | We did not use to eat fast food. | We never used to eat fast food.
~ Ти раніше займався спортом? = Did you use to do sport? | Did you use to do sports? | Did you use to play sport? | Did you use to play sports?

# Speaking — record your answers
@ What did you use to do when you were a child? Tell me about 3 things. = When I was a child, I used to play outside every day. I used to watch cartoons in the morning, and I used to collect stickers.
@ How is your life different now from 10 years ago? Use used to and didn't use to. = Ten years ago I used to live with my parents. I didn't use to cook, but now I cook every day.

# Writing
? Write 4–5 sentences about your town or school in the past: what was there, what people used to do, what has changed. = There used to be a small cinema in the centre. People used to meet there on Fridays. Now it's a supermarket.`
  },
  {
    id: 'past-perfect-b1',
    level: 'B1',
    title: 'Past Perfect',
    desc: 'Минуле в минулому: had + V3. Пояснення, потім вправи, переклад і голосова відповідь.',
    text: `!! Що таке Past Perfect
! **Past Perfect** — «минуле в минулому». Ми вже розповідаємо про минуле і хочемо показати, що одна дія сталася **ще раніше**, до іншої дії або до певного моменту.
! Формула: **had + V3** (третя форма: *finished, gone, seen, written*).
!- *When I arrived at the station, the train **had** already **left**.* (спочатку поїзд поїхав, потім я прийшов)
!- *She was tired because she **had worked** all night.*
!- *By 10 o'clock we **had finished** the test.* (до 10-ї вже закінчили)

!! + / − / ?
! **had** однакове для всіх: I, you, he, she, we, they. Скорочено: **'d** (I'd, she'd).
!| | будова | приклад
!| + | had + V3 = I *had seen* this film before. | 'd + V3 = They*'d left* by 8 o'clock.
!| − | hadn't + V3 = She *hadn't finished* her work. | never … before = I *had never been* abroad before.
!| ? | Had … + V3? = *Had* you *met* him before? | Why had …? = Why *had* she *cried*?
!- ***Had** they **eaten**?* — *Yes, they **had**.* / *No, they **hadn't**.*

!! Слова-підказки
! Часто з Past Perfect: **already, just, never … before, by the time, by (+ час), when, after, before, because**. Натисни на картку.
!? already = *When we got there, the show **had already started**.*
!? just = *She **had just left** when I called.*
!? never … before = *I **had never seen** snow before that winter.*
!? by the time = *By the time the police came, the thief **had run** away.*
!? by + час = *By 2020 he **had visited** 30 countries.*
!? because = *I was hungry because I **hadn't eaten** all day.*

!! Обережно: 'd
! **'d** може бути **had** або **would**. Дивись, що після нього: **V3** → had, **V1** → would.
!? I'd finished. = had — після 'd стоїть V3 (finished)
!? I'd like a coffee. = would — після 'd стоїть V1 (like)
!? She'd never seen it. = had — seen = V3
!? We'd go if we could. = would — go = V1

# Write the third form (V3)
go → ___ = gone
see → ___ = seen
write → ___ = written
eat → ___ = eaten
leave → ___ = left
forget → ___ = forgotten
buy → ___ = bought
take → ___ = taken

# Complete with the Past Perfect
> had + V3. Можна скорочено: 'd.
When I got home, my sister ___ (cook) dinner. = had cooked | 'd cooked
I couldn't pay because I ___ (lose) my wallet. = had lost | 'd lost
By the time we arrived, the concert ___ (start). = had started
He was nervous because he ___ (never / fly) before. = had never flown | 'd never flown
She ___ (just / finish) the report when the boss called. = had just finished | 'd just finished
They ___ (already / sell) all the tickets. = had already sold | 'd already sold

# Negatives and questions
I had seen the film. (−) → I ___ the film. = hadn't seen | had not seen
They had booked a table. (−) → They ___ a table. = hadn't booked | had not booked
you / meet / Tom / before? → ___ Tom before? = Had you met
she / finish / her work? → ___ her work? = Had she finished
Had you been to Italy before? — No, ___. = I hadn't | I had not

# Choose the correct option
When I woke up, it ___ snowing. {had stopped* | has stopped | had stop} // had + V3
I didn't recognise him because he ___ a lot. {had changed* | has changed | changed already} // спочатку змінився, потім я не впізнав
By the end of the day, we ___ 20 km. {walked | had walked* | have walked} // by + момент у минулому
I'd like a glass of water, please. Here 'd means ___. {would* | had} // після 'd стоїть like (V1) → would
{She had never been to London before.* | She had never went to London before. | She has never been to London before 2015.} // had + V3 (been)

# Put the words in the correct order
had / the film / started / already = The film had already started
never / I / had / sushi / tried / before = I had never tried sushi before
had / you / your homework / finished = Had you finished your homework

# Translate into English
> Використай Past Perfect.
~ Коли я прийшов, вони вже пішли. = When I came, they had already left. | When I arrived, they had already left. | When I came they had already gone. | When I arrived, they had already gone.
~ Я ніколи раніше не бачив моря. = I had never seen the sea before.
~ Вона була втомлена, бо не спала всю ніч. = She was tired because she hadn't slept all night. | She was tired because she had not slept all night.

# Speaking — record your answer
@ Tell me about a day when everything went wrong. What had happened before? Use the Past Perfect at least twice. = Last Monday I was late for work because I had forgotten to set my alarm. When I got to the office, the meeting had already started.

# Writing
? Finish the sentences: 1) When I got home yesterday, … 2) I was so happy because … 3) By the age of 10, I … = When I got home yesterday, my family had already had dinner. I was so happy because I had passed my exam. By the age of 10, I had learned to swim.`
  },
  {
    id: 'past-perfect-past-simple-b1',
    level: 'B1',
    title: 'Past Perfect чи Past Simple?',
    desc: 'Яка дія сталася раніше? Порівняння двох часів, потім вправи, переклад і голосова відповідь.',
    text: `!! Дві дії в минулому
! Коли розповідаємо про минуле, **Past Simple** — основна історія. **Past Perfect** — те, що сталося **ще раніше**.
!| | час | форма
!| ⏪ раніше | Past Perfect = The train *had left* … | had + V3 = I *had forgotten* my keys …
!| ⏩ пізніше | Past Simple = … when I *got* to the station. | V2 / -ed = … so I *couldn't* get in.
! **Порівняй** — зміна часу змінює зміст! Натисни на картку.
!? When I arrived, the film started. = Я прийшов → і тоді фільм почався (я встиг!)
!? When I arrived, the film had started. = Фільм почався ще до мого приходу (я запізнився)

!! Коли Past Perfect НЕ потрібен
! Якщо дії йдуть **по черзі, у тому порядку, як сталися** — тільки Past Simple.
!- *I **got up**, **had** a shower and **left** the house.* (1 → 2 → 3)
! З **after / before** порядок і так зрозумілий, тому часто можна обидва варіанти:
!- *After I **finished** / **had finished** work, I went home.*
! Але з **when** вибір часу змінює зміст. А після **by the time** у головному реченні майже завжди Past Perfect: *By the time she arrived, we **had eaten**.*
!| | Past Simple | Past Perfect
!| when | дія одразу після = When he called, I *left*. (подзвонив → я пішов) | дія раніше = When he called, I *had left*. (я вже пішов)

!! Знайди помилку
!? I had got up at 7, had breakfast and went to work. = ✗ дії по черзі → I **got** up at 7, **had** breakfast and went to work.
!? When we arrived, the party already finished. = ✗ вечірка закінчилась раніше → the party **had already finished**.
!? She was sad because she had lost her phone. = ✓ Правильно: спочатку загубила → потім сумна
!? By the time I found the keys, the taxi left. = ✗ by the time → the taxi **had left**.

# Past Simple or Past Perfect?
> Яка дія сталася раніше? Раніша → Past Perfect.
When I got to the airport, my plane ___. {had already left* | has already left} // літак полетів раніше, ніж я приїхав
I ___ the door, turned on the light and sat down. {opened* | had opened} // дії по черзі → Past Simple
She didn't come to the party because she ___ ill. {fell | had fallen*} // спочатку захворіла → потім не прийшла
When the phone rang, I ___ it immediately. {answered* | had answered} // задзвонив → одразу відповів
By the time we got home, the kids ___ asleep. {fell | had fallen*} // by the time → Past Perfect
I ___ him at once because I had seen his photo. {recognised* | had recognised} // пізніша дія → Past Simple
We ___ the house before the storm started. {had left* | have left} // спочатку пішли, потім буря
He told me he ___ the film twice. {had seen* | has seen} // розповідь про минуле → had + V3

# Which happened first?
> Обери дію, яка сталася раніше.
When we got to the cinema, the film had started. {We got to the cinema. | The film started.*} // had started → раніше
I had finished my homework when Mum came home. {I finished my homework.* | Mum came home.}
When I called her, she left. {I called her.* | She left.} // Past Simple + when → спочатку дзвінок, потім вона пішла
She cried because she had lost her dog. {She cried. | She lost her dog.*}

# Join the sentences
> Зроби одне речення. Ранішу дію постав у Past Perfect.
I finished work. Then I went to the gym. → After I ___ work, I went to the gym. = had finished
The guests left. Then we arrived. → When we arrived, the guests ___. = had left | had already left
I saved money for a year. Then I bought a car. → I bought a car after I ___ money for a year. = had saved
She read the book. Then she saw the film. → She saw the film after she ___ the book. = had read
The match started. Then I turned on the TV. → When I turned on the TV, the match ___. = had started | had already started

# Complete the story
> Постав дієслова в Past Simple або Past Perfect.
Last Friday I ___ (arrive) at the office at 9. = arrived
But the meeting ___ (already / start) at 8:30! = had already started
I ___ (forget) about the new time. = had forgotten
My boss ___ (look) at me angrily. = looked
I ___ (feel) terrible all day. = felt

# Translate into English
~ Коли ми приїхали на вокзал, поїзд уже поїхав. = When we arrived at the station, the train had already left. | When we got to the station, the train had already left. | When we came to the station, the train had already left.
~ Я встав, поснідав і пішов на роботу. = I got up, had breakfast and went to work. | I got up, had breakfast and left for work.
~ Він був щасливий, бо склав іспит. = He was happy because he had passed the exam. | He was happy because he had passed his exam.

# Speaking — record your answers
@ Tell me about a time you were late for something. What had already happened when you arrived? = Once I was late for my friend's birthday. When I arrived, everyone had already eaten the cake and the party had almost finished.
@ What had you done before you started learning English with me? = Before I started learning with you, I had studied English at school and I had tried some apps.

# Writing
? Write a short story (5–6 sentences) that starts: "When I woke up that morning, I realised that…" Use both Past Simple and Past Perfect. = When I woke up that morning, I realised that I had overslept. My alarm hadn't rung. I jumped out of bed and ran to the bus stop, but the bus had already left.`
  },
  {
    id: 'to-be-present-past-a2',
    level: 'A1–A2',
    title: 'To be: Present і Past (A2, розширене)',
    desc: 'am/is/are – was/were, there is / there was, I was born, питання з where/when/how. Потім вправи, переклад і голосові відповіді.',
    text: `!! Повторимо схему
! **to be** = бути, знаходитися. Present (зараз) — **am / is / are**, Past (минуле) — **was / were**. Натисни на клітинку.
!| | Present 🕒 | Past ⏪
!| I | am = I *am* 25 now. | was = I *was* at home yesterday.
!| he / she / it | is = It *is* sunny today. | was = It *was* rainy last week.
!| you / we / they | are = We *are* in Kyiv. | were = We *were* in Odesa last summer.
! Заперечення: **isn't, aren't, wasn't, weren't**, але **I'm not** (не *amn't*). Питання: to be стоїть **першим** — ***Were** you tired?*

!! Питання зі словами where, when, how…
! Схема: **питальне слово + to be + підмет**. Натисни на картку.
!? Where ___ you yesterday? = were — Where were you yesterday?
!? How ___ your weekend? = was — How was your weekend? (weekend = it)
!? Why ___ they late? = were — Why were they late?
!? What ___ your name? = is — What is your name?
!? How old ___ your kids? = are — How old are your kids?
!? Who ___ your first teacher? = was — Who was your first teacher?

!! There is / there was
! **There is / are** — щось **є** (зараз). **There was / were** — щось **було** (у минулому). Форму обираємо за **першим** іменником після неї.
!| | одне | багато
!| зараз 🕒 | there is = There *is* a park near my house. | there are = There *are* two cafés in our street.
!| минуле ⏪ | there was = There *was* a cinema here. | there were = There *were* many people at the party.
!- ***Was there** a TV in the hotel room?* — *Yes, **there was**.* / *No, **there wasn't**.*

!! I was born + корисні вирази
! Народився — **I was born** (завжди Past!). Не кажемо *I am born* чи *I born*.
!? Я народився у 1995 році. = I *was* born in 1995.
!? Де ти народився? = Where *were* you born?
!? Мені 30 років. = I *am* 30. (не *I have 30*)
!? Мені було холодно. = I *was* cold.
!? Ти був правий. = You *were* right.

# Choose the correct form
Where ___ you born? {was | were* | are} // you → were; born → завжди минуле
My grandparents ___ born in a small village. {was | were* | are} // grandparents = they → were
How ___ the concert last night? {is | was* | were} // concert = it + last night → was
There ___ a lot of snow last winter. {was* | were | is} // snow — незлічуване → was
There ___ two bedrooms in my flat. {is | are* | was} // two bedrooms + зараз → are
I ___ cold, can you close the window? {am* | was | have} // зараз, «мені холодно» → I am cold

# Complete with am, is, are, was or were
I ___ born in Lviv in 1998. = was
How ___ your holiday? Did you like it? = was
My children ___ at school now. = are
There ___ many people at the market yesterday. = were
Why ___ you angry with me yesterday? = were
The museum ___ open every day except Monday. = is

# There is / are / was / were
> Обери форму за часом і за першим іменником.
There ___ a big supermarket near my home. = is
There ___ no buses at night when I was a student. = were
There ___ a problem with my phone yesterday. = was
There ___ some apples in the fridge — take one! = are

# Make questions
> Питальне слово + to be + підмет.
you / where / last night? → ___ last night? = Where were you
the weather / how / yesterday? → ___ yesterday? = How was the weather
your brother / how old? → ___? = How old is your brother
they / why / late? → ___ late? = Why were they
there / a TV / in your room? (past) → ___ in your room? = Was there a TV

# Find the correct sentence
{I am born in 2000. | I was born in 2000.* | I born in 2000.} // народився → was born
{I have 20 years. | I am 20 years old.* | I was 20 years now.} // вік → to be
{There was many cars. | There were many cars.* | There is many cars.} // cars — багато → were
{She wasn't at work yesterday.* | She weren't at work yesterday. | She not was at work yesterday.} // she → wasn't

# Put the words in the correct order
born / where / you / were = Where were you born
was / there / a / cinema / here = There was a cinema here
weren't / at home / we / yesterday = We weren't at home yesterday

# Translate into English
~ Де ти був учора ввечері? = Where were you yesterday evening? | Where were you last night?
~ Я народився в Києві. = I was born in Kyiv.
~ Раніше тут був парк. = There was a park here. | There used to be a park here.
~ Мені 25 років. = I am 25. | I'm 25. | I am 25 years old. | I'm 25 years old.

# Speaking — record your answers
@ Where and when were you born? Where are you now? = I was born in Vinnytsia in 1995. Now I am in Kyiv, I am at home.
@ How was your last weekend? Where were you and who were you with? = My last weekend was great. I was at my parents' house with my sister. The weather was cold but sunny.

# Writing
? Describe your town now and 10 years ago (4–5 sentences). Use there is / there are / there was / there were. = Now there is a big shopping centre in my town. Ten years ago there was a small market there. There were not many cafés, but now there are a lot.`
  },
  {
    id: 'reported-speech-b1',
    level: 'B1',
    title: 'Reported Speech',
    desc: 'Непряма мова: зсув часів, say / tell, питання і прохання. Потім вправи, переклад і голосові відповіді.',
    text: `!! Що таке Reported Speech
! **Пряма мова** — точні слова людини: *"I'm tired," Anna said.* **Непряма мова** — ми **переказуємо**, що хтось сказав: *Anna said (that) she **was** tired.*
! Якщо дієслово **said / told** у минулому, час у переказі зазвичай робить **крок назад** у минуле. Слово **that** можна пропустити.
!- *"I **live** in Kyiv."* → *He said he **lived** in Kyiv.*
!- *"I **am** working."* → *She said she **was** working.*

!! Крок назад: таблиця часів
! Натисни на клітинку, щоб побачити приклад.
!| | пряма мова | непряма мова
!| Present Simple | like = "I like it." | liked = He said he *liked* it.
!| Present Continuous | am reading = "I'm reading." | was reading = She said she *was reading*.
!| Present Perfect | have finished = "I've finished." | had finished = He said he *had finished*.
!| Past Simple | saw = "I saw it." | had seen = She said she *had seen* it.
!| will | will call = "I'll call you." | would call = He said he *would call* me.
!| can | can swim = "I can swim." | could swim = She said she *could swim*.
! Не забувай змінювати **займенники**: *"I love **my** job." → She said **she** loved **her** job.*

!! Слова часу і місця теж змінюються
!? today = that day — *"I'm busy today." → He said he was busy that day.*
!? tomorrow = the next day / the following day
!? yesterday = the day before / the previous day
!? now = then / at that moment
!? here = there
!? this = that — *"I like this song." → She said she liked that song.*
!? next week = the following week
!? last week = the week before

!! say чи tell?
! **tell** — завжди з **кому**: *told **me**, told **Anna***. **say** — без людини, або **say to** someone.
!| | ✓ правильно | ✗ неправильно
!| say | said = He *said* (that) he was ill. | said me = He said me he was ill. — після said не ставимо me
!| tell | told me = He *told me* (that) he was ill. | told that = He told that he was ill. — після told потрібна людина

!! Питання і прохання
! **Питання** → звичайний порядок слів (як у ствердженні), без do/did і без знака питання.
!- Так/ні: *"Are you OK?"* → *She asked **if** I **was** OK.* (if / whether)
!- Wh-: *"Where do you live?"* → *He asked where I **lived**.* (не *where did I live*)
! **Прохання і накази** → **asked / told + someone + (not) to + V1**.
!- *"Please help me."* → *She **asked me to help** her.*
!- *"Don't be late!"* → *The teacher **told us not to be** late.*
!? He asked where did I work. = ✗ порядок слів → He asked where I worked.
!? She asked me if I was hungry. = ✓ Правильно!
!? Mum told me don't touch it. = ✗ → Mum told me not to touch it.

# Choose the correct option
"I'm tired." → She said she ___ tired. {is | was* | has been} // am → was
"I'll help you." → He said he ___ me. {will help | would help* | helps} // will → would
"I've lost my keys." → She said she ___ her keys. {has lost | had lost* | lost} // have lost → had lost
"We can come." → They said they ___ come. {could* | can | would can} // can → could
He ___ me that he was busy. {said | told* | asked} // told + кому
She ___ that she didn't like coffee. {said* | told | asked} // said без людини
"Do you speak English?" → He asked ___. {if I spoke English* | do I speak English | did I speak English} // так/ні → if + звичайний порядок
"Don't open the window." → She told me ___ the window. {not to open* | don't open | to not opening} // told + me + not to + V1

# Report the sentences
> Почни з He said / She said. that можна не писати.
"I live in London." → He said he ___ in London. = lived
"I'm watching TV." → She said she ___ TV. = was watching
"I have never been to Spain." → He said he ___ to Spain. = had never been
"I bought a new car." → She said she ___ a new car. = had bought | bought
"I will be late." → He said he ___ late. = would be
"I can't find my phone." → She said she ___ her phone. = couldn't find | could not find

# Time and place words
"I'm busy today." → He said he was busy ___. = that day
"I'll call you tomorrow." → She said she would call me ___. = the next day | the following day
"I saw him yesterday." → He said he had seen him ___. = the day before | the previous day
"I live here." → She said she lived ___. = there
"I'm leaving now." → He said he was leaving ___. = then | at that moment

# Report the questions
> Звичайний порядок слів, без do / did.
"Where do you work?" → She asked me where I ___. = worked
"Are you married?" → He asked me ___ married. = if I was | whether I was
"What time is it?" → She asked what time ___. = it was
"Have you finished?" → The teacher asked ___ finished. = if I had | whether I had | if we had | whether we had
"Why are you crying?" → Mum asked me why I ___. = was crying

# Report the requests and orders
"Please close the door." → She asked me ___ the door. = to close
"Don't be late." → The boss told us ___ late. = not to be
"Sit down, please." → The teacher asked us ___ down. = to sit
"Don't touch my phone!" → He told me ___ his phone. = not to touch

# Put the words in the correct order
he / said / was / tired / he = He said he was tired
asked / me / she / I / where / lived = She asked me where I lived
told / us / not / to / he / be / late = He told us not to be late

# Translate into English
~ Вона сказала, що втомилася. = She said she was tired. | She said that she was tired.
~ Він сказав мені, що подзвонить завтра. = He told me he would call the next day. | He told me that he would call the next day. | He told me he would call me the next day. | He told me he would call the following day.
~ Вчитель запитав, чи я зробив домашнє завдання. = The teacher asked if I had done my homework. | The teacher asked whether I had done my homework. | The teacher asked me if I had done my homework.
~ Мама попросила мене не запізнюватися. = Mum asked me not to be late. | My mum asked me not to be late. | Mom asked me not to be late.

# Speaking — record your answers
@ Think of a conversation you had this week. What did the other person say to you? Use said, told and asked. = Yesterday my friend told me that she had a new job. She said she was very happy. She asked me if I wanted to celebrate with her.
@ Remember your last lesson. What did your teacher ask you and tell you to do? = My teacher asked me how my week was. He told me to do the exercises in the cabinet and he asked me not to forget the new words.

# Writing
? Report this dialogue in 4–5 sentences. Tom: "I'm moving to Canada next month." Kate: "Why are you moving?" Tom: "I've found a great job there." Kate: "Don't forget to write to me!" = Tom said he was moving to Canada the following month. Kate asked him why he was moving. Tom said he had found a great job there. Kate told him not to forget to write to her.`
  },
  {
    id: 'present-continuous-a2',
    level: 'A1–A2',
    title: 'Present Continuous',
    desc: 'Що відбувається зараз: am / is / are + -ing, правопис -ing, порівняння з Present Simple. Потім вправи, переклад і голосові відповіді.',
    text: `!! Коли вживаємо Present Continuous
! **Present Continuous** — дія відбувається **зараз**, у цей момент, або **в цей період** (сьогодні, цього тижня).
! Слова-підказки: **now, right now, at the moment, today, this week, Look! Listen!**
!- *I**'m reading** a book now.*
!- *Look! It**'s raining**.*
!- *She**'s working** from home this week.* (тимчасово)
!- *We**'re meeting** Anna tomorrow.* (домовленість на майбутнє)

!! Як утворюємо: am / is / are + -ing
! Натисни на клітинку, щоб побачити приклад.
!| | + | − | ?
!| I | am = I*'m working* now. | am not = I*'m not working* today. | Am I? = *Am I* talking too fast?
!| he / she / it | is = She*'s cooking* dinner. | isn't = He *isn't listening*. | Is…? = *Is* it *raining*?
!| you / we / they | are = They*'re playing* football. | aren't = We *aren't watching* TV. | Are…? = What *are* you *doing*?
!- ***Are** you **working**?* — *Yes, I **am**.* / *No, I**'m not**.*

!! Правопис -ing
!| | приклад 1 | приклад 2
!| + ing | read → reading = I'm *reading* a book. | play → playing = They're *playing* chess.
!| -e → -ing | make → making = She's *making* a cake. | write → writing = I'm *writing* an email.
!| подвоєння | swim → swimming = He's *swimming* in the pool. | sit → sitting = We're *sitting* in a café.
!| ie → ying | lie → lying = The cat is *lying* on the sofa. | die → dying = My plant is *dying*!
! **Подвоюємо** останню літеру в коротких словах: голосна + приголосна (run → running, stop → stopping).
! **y** не змінюється: *study → studying, play → playing*.

!! Present Simple чи Present Continuous?
! **Present Simple** — звички, регулярно, завжди. **Present Continuous** — зараз, у цей період.
!| | Present Simple | Present Continuous
!| коли | зазвичай, завжди = I *work* in an office. | зараз, тимчасово = I*'m working* from home this week.
!| підказки | usually, every day, often = She *drinks* tea every morning. | now, at the moment, today = She*'s drinking* coffee now.
!| питання | What do you do? = — I'm a teacher. (професія) | What are you doing? = — I'm cooking. (зараз)

!! Дієслова стану
! Деякі дієслова **зазвичай не вживаються** з -ing, навіть якщо йдеться про «зараз»: **like, love, hate, want, need, know, understand, believe, remember, have** (= мати).
!? I'm wanting a coffee now. = ✗ → I **want** a coffee now.
!? Do you understand me? = ✓ Правильно!
!? She's knowing the answer. = ✗ → She **knows** the answer.
!? I'm having lunch now. = ✓ Правильно: have lunch = обідати — це дія, тут можна -ing

# Write the -ing form
work → ___ = working
make → ___ = making
swim → ___ = swimming
study → ___ = studying
write → ___ = writing
run → ___ = running
lie → ___ = lying
watch → ___ = watching

# Complete with am, is or are
I ___ waiting for the bus. = am | 'm
My parents ___ travelling in Italy this month. = are
Listen! The baby ___ crying. = is
We ___ not going out tonight. = are
___ you listening to me? = Are
It ___ snowing outside. = is

# Complete with the Present Continuous
> am / is / are + -ing. Можна скорочено: I'm, she's, aren't.
Look! The children ___ (play) in the garden. = are playing | 're playing
Be quiet! I ___ (talk) on the phone. = am talking | 'm talking
Tom ___ (not / work) today, he's ill. = isn't working | is not working | 's not working
What ___ (you / do) right now? = are you doing
She ___ (learn) to drive this month. = is learning | 's learning
We ___ (have) dinner at the moment. = are having | 're having

# Present Simple or Present Continuous?
I usually ___ to work by bus. {go* | am going} // usually → звичка → Present Simple
Today I ___ to work by taxi. {go | am going*} // today, незвично → Present Continuous
Look! Your phone ___. {rings | is ringing*} // Look! → зараз
She ___ three languages. {speaks* | is speaking} // факт про неї, а не зараз
Shh! Dad ___. {sleeps | is sleeping*} // Shh! → зараз
I ___ this song. It's great! {love* | am loving} // love — дієслово стану
What ___ you usually ___ at the weekend? {do … do* | are … doing} // usually → Present Simple
Why ___ you ___ a coat? It's hot today! {do … wear | are … wearing*} // зараз на тобі пальто

# Make questions and short answers
you / watch / TV? → ___ TV? = Are you watching
she / cook / dinner? → ___ dinner? = Is she cooking
they / play / tennis? → ___ tennis? = Are they playing
Is it raining? — No, ___. = it isn't | it's not | it is not
Are you working today? — Yes, ___. = I am

# Which sentence is correct?
{She is play the piano. | She is playing the piano.* | She playing the piano.} // is + -ing
{I'm knowing the answer. | I know the answer.* | I knowing the answer.} // know — дієслово стану
{They are swiming in the sea. | They are swimming in the sea.* | They swimming in the sea.} // swim → swimming
{Are you liking this film? | Do you like this film?* | You like this film?} // like — дієслово стану; питання з do

# Put the words in the correct order
is / she / now / reading = She is reading now
you / what / doing / are = What are you doing
aren't / we / TV / watching = We aren't watching TV

# Translate into English
~ Що ти зараз робиш? = What are you doing now? | What are you doing right now? | What are you doing at the moment?
~ Я зараз не працюю, я відпочиваю. = I'm not working now, I'm resting. | I am not working now, I am resting. | I'm not working now, I'm relaxing. | I'm not working at the moment, I'm resting.
~ Подивись! Йде сніг. = Look! It's snowing. | Look! It is snowing.
~ Вона цього тижня живе в готелі. = She's living in a hotel this week. | She is living in a hotel this week. | She's staying in a hotel this week. | She is staying in a hotel this week.

# Speaking — record your answers
@ What are you doing right now? What are the people around you doing? = Right now I'm sitting at home and I'm doing my English homework. My wife is cooking dinner and my son is playing a game.
@ Look out of the window and describe what is happening. = It's raining a bit. A man is walking his dog and two children are going to school. Some cars are waiting at the traffic lights.

# Writing
? Write 5 sentences about what you usually do on Saturdays and what you are doing this Saturday. Use both Present Simple and Present Continuous. = On Saturdays I usually get up late and go to the market. But this Saturday I'm visiting my parents. We're having lunch together.`
  },
];
