/* ==================================================================
   ГОТОВІ ГРАМАТИЧНІ ТЕМИ ДЛЯ ЗАВДАНЬ У КАБІНЕТАХ
   Викладач обирає тему в teacher.html → «Завдання» → «Готова тема»,
   текст вставляється у поле вправ (формат — див. task-results.js).
================================================================== */
const GRAMMAR_TASKS = [
  {
    id: 'present-perfect-continuous',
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
  }
];
