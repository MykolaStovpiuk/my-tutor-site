/* ==================================================================
   БІБЛІОТЕКА СЛІВ ЗА ТЕМАМИ (A1–A2, B1, B2)
   Кожна тема: рядки «слово | переклад | приклад».
   Учень або викладач додає тему в словник — слова потрапляють
   у тренажер (картки, тест, інтервальне повторення).
================================================================== */
const TOPIC_LEVELS = ['A1–A2', 'B1', 'B2'];

const TOPIC_LIBRARY_RAW = [
/* ------------------------------ A1–A2 ------------------------------ */
['a2-family', 'A1–A2', '👨‍👩‍👧', 'Family', 'Сім\'я', `
parents | батьки | My parents live in Lviv.
husband | чоловік (у шлюбі) | Her husband is a doctor.
wife | дружина | His wife works in a bank.
son | син | Their son is five years old.
daughter | донька | I have one daughter.
grandparents | бабуся й дідусь | I visit my grandparents every Sunday.
aunt | тітка | My aunt lives in Canada.
uncle | дядько | My uncle has a big dog.
cousin | двоюрідний брат / сестра | My cousin is the same age as me.
only child | єдина дитина в сім'ї | I'm an only child.
twins | близнюки | Anna and Maria are twins.
get married | одружитися | They got married last summer.
look like | бути схожим на | You look like your mother.
get on well with | ладнати з | I get on well with my brother.
relatives | родичі | All our relatives came to the wedding.`],
['a2-food', 'A1–A2', '🍝', 'Food and drink', 'Їжа та напої', `
breakfast | сніданок | I usually have breakfast at 8.
lunch | обід | Let's have lunch together.
dinner | вечеря | We have dinner at 7 p.m.
vegetables | овочі | Eat more vegetables!
fruit | фрукти | I buy fruit at the market.
meat | м'ясо | She doesn't eat meat.
fish | риба | We often have fish on Fridays.
bread | хліб | Can you buy some bread?
cheese | сир (твердий) | I'd like a cheese sandwich.
spicy | гострий | This soup is too spicy for me.
sweet | солодкий | I don't like sweet drinks.
delicious | дуже смачний | The cake was delicious!
hungry | голодний | I'm hungry. Let's eat.
thirsty | спраглий, хочеться пити | Can I have some water? I'm thirsty.
cook | готувати їжу | My dad cooks dinner every day.`],
['a2-house', 'A1–A2', '🏠', 'House and home', 'Дім і квартира', `
flat | квартира | We live in a small flat.
living room | вітальня | We watch TV in the living room.
bedroom | спальня | My bedroom is upstairs.
kitchen | кухня | The kitchen is very modern.
bathroom | ванна кімната | There's a mirror in the bathroom.
sofa | диван | The cat is sleeping on the sofa.
wardrobe | шафа для одягу | My clothes are in the wardrobe.
shelf | полиця | Put the books on the shelf.
fridge | холодильник | The milk is in the fridge.
washing machine | пральна машина | Our washing machine is broken.
neighbour | сусід | Our neighbours are very friendly.
rent | орендувати; орендна плата | We rent a flat in the centre.
tidy | охайний; прибирати | Please tidy your room.
upstairs | нагорі, на верхньому поверсі | The bathroom is upstairs.
downstairs | внизу, на нижньому поверсі | Breakfast is ready — come downstairs!`],
['a2-routine', 'A1–A2', '⏰', 'Daily routine', 'Розпорядок дня', `
wake up | прокидатися | I wake up at 7 o'clock.
get up | вставати з ліжка | I get up five minutes later.
have a shower | приймати душ | I have a shower every morning.
get dressed | одягатися | She gets dressed very quickly.
brush your teeth | чистити зуби | Brush your teeth twice a day.
go to work | йти на роботу | He goes to work by bus.
start work | починати роботу | I start work at 9.
finish work | закінчувати роботу | We finish work at 6.
have a break | робити перерву | Let's have a break.
do the shopping | робити покупки | I do the shopping on Saturdays.
do the housework | робити хатні справи | We do the housework together.
go to bed | лягати спати | I usually go to bed at 11.
fall asleep | засинати | I fell asleep in front of the TV.
always | завжди | I always drink coffee in the morning.
usually | зазвичай | We usually eat at home.`],
['a2-clothes', 'A1–A2', '👕', 'Clothes', 'Одяг', `
jacket | куртка, піджак | Take your jacket — it's cold.
coat | пальто | I need a warm coat for winter.
jeans | джинси | These jeans are too long.
trousers | штани | He's wearing black trousers.
dress | сукня | What a beautiful dress!
skirt | спідниця | She often wears a long skirt.
shirt | сорочка | I'm wearing a white shirt.
jumper | светр | This jumper is very soft.
shoes | взуття, туфлі | I need new shoes.
trainers | кросівки | I wear trainers at the gym.
boots | черевики, чоботи | My boots are wet.
hat | капелюх, шапка | Don't forget your hat!
put on | вдягати | Put on your coat.
take off | знімати (одяг) | Please take off your shoes.
try on | приміряти | Can I try on this jacket?`],
['a2-weather', 'A1–A2', '⛅', 'Weather', 'Погода', `
sunny | сонячно | It's sunny today.
cloudy | хмарно | It was cloudy all day.
rainy | дощовий | I don't like rainy days.
windy | вітряно | It's very windy at the sea.
foggy | туманно | It's foggy this morning — drive carefully.
snow | сніг; падати (про сніг) | It often snows in January.
rain | дощ; йти (про дощ) | It's raining. Take an umbrella.
storm | шторм, гроза | There was a big storm last night.
hot | спекотно | It's too hot to go outside.
warm | тепло | It's warm and sunny today.
cool | прохолодно | Evenings are cool in September.
cold | холодно | It's cold. Close the window.
umbrella | парасолька | I forgot my umbrella!
temperature | температура | The temperature is 25 degrees.
forecast | прогноз | The forecast says it will rain.`],
['a2-town', 'A1–A2', '🏙', 'Town and city', 'Місто', `
city centre | центр міста | We live near the city centre.
square | площа | Let's meet in the main square.
bridge | міст | Walk across the bridge.
traffic lights | світлофор | Turn left at the traffic lights.
crossroads | перехрестя | The bank is at the crossroads.
chemist's | аптека | Is there a chemist's near here?
library | бібліотека | I study at the library.
post office | пошта | The post office is closed on Sunday.
museum | музей | The museum is free on Mondays.
bus stop | автобусна зупинка | The bus stop is opposite the bank.
next to | поруч з | The cafe is next to the cinema.
opposite | навпроти | The shop is opposite the school.
between | між | The bank is between the cafe and the hotel.
turn left | повернути ліворуч | Turn left after the bridge.
go straight on | іти прямо | Go straight on for 200 metres.`],
['a2-shopping', 'A1–A2', '🛍', 'Shopping', 'Покупки', `
price | ціна | What's the price of this bag?
cheap | дешевий | This T-shirt is really cheap.
expensive | дорогий | The restaurant is too expensive.
cost | коштувати | How much does it cost?
pay | платити | Can I pay by card?
cash | готівка | I don't have any cash.
receipt | чек | Can I have a receipt, please?
size | розмір | What size are you?
sale | розпродаж | These shoes were in the sale.
discount | знижка | Is there a student discount?
change | решта | Here's your change.
queue | черга | There was a long queue.
shop assistant | продавець-консультант | Ask the shop assistant.
fitting room | примірочна | Where's the fitting room?
afford | могти собі дозволити | I can't afford a new car.`],
['a2-travel', 'A1–A2', '✈️', 'Travel and holidays', 'Подорожі й відпочинок', `
holiday | відпустка, канікули | We're on holiday in Spain.
trip | поїздка | How was your trip?
abroad | за кордоном | I want to travel abroad.
passport | паспорт (закордонний) | Don't forget your passport!
ticket | квиток | I bought a train ticket.
luggage | багаж | How much luggage do you have?
suitcase | валіза | My suitcase is very heavy.
book | бронювати | I booked a hotel online.
hotel | готель | Our hotel was near the beach.
beach | пляж | We spent all day on the beach.
sightseeing | огляд пам'яток | We went sightseeing in Rome.
souvenir | сувенір | I bought souvenirs for my friends.
arrive | прибувати | The train arrives at 10.
leave | від'їжджати | We leave tomorrow morning.
miss | пропустити, не встигнути | Hurry or we'll miss the bus!`],
['a2-hobbies', 'A1–A2', '🎨', 'Free time and hobbies', 'Вільний час і хобі', `
free time | вільний час | What do you do in your free time?
hobby | хобі | Photography is my hobby.
go for a walk | піти на прогулянку | Let's go for a walk in the park.
go swimming | ходити плавати | I go swimming twice a week.
play the guitar | грати на гітарі | My son plays the guitar.
read | читати | I read before bed.
draw | малювати (олівцем) | She draws very well.
take photos | фотографувати | I love taking photos.
watch films | дивитися фільми | We watch films at the weekend.
play computer games | грати в комп'ютерні ігри | He plays computer games too much.
go to the gym | ходити в спортзал | I go to the gym after work.
meet friends | зустрічатися з друзями | I meet friends on Fridays.
be interested in | цікавитися | I'm interested in history.
be good at | добре вміти | She's good at tennis.
enjoy | отримувати задоволення від | I enjoy cooking.`],
['a2-body', 'A1–A2', '🩺', 'Body and health', 'Тіло і здоров\'я', `
head | голова | I have a headache.
back | спина | My back hurts.
stomach | живіт, шлунок | I have a stomach ache.
throat | горло | I've got a sore throat.
arm | рука (від плеча) | He broke his arm.
leg | нога | My legs are tired after the run.
ill | хворий | I was ill last week.
have a cold | бути застудженим | I have a cold, so I'm staying at home.
have a temperature | мати температуру (жар) | She has a temperature of 38.
cough | кашель; кашляти | I can't stop coughing.
medicine | ліки | Take this medicine three times a day.
doctor's appointment | запис до лікаря | I have a doctor's appointment at 3.
feel better | почуватися краще | I hope you feel better soon!
rest | відпочивати; відпочинок | You need to rest.
healthy | здоровий | Vegetables are healthy.`],
['a2-work', 'A1–A2', '💼', 'Jobs and work', 'Професії та робота', `
job | робота, посада | I love my job.
office | офіс | I work in an office.
boss | начальник | My boss is very nice.
colleague | колега | My colleagues are friendly.
salary | зарплата | The salary is good.
full-time | повний робочий день | She works full-time.
part-time | неповний робочий день | I have a part-time job.
nurse | медсестра / медбрат | My sister is a nurse.
engineer | інженер | He's an engineer.
waiter | офіціант | The waiter brought the menu.
earn | заробляти | How much do you earn?
work from home | працювати з дому | I work from home on Mondays.
day off | вихідний | Tomorrow is my day off.
busy | зайнятий | I'm very busy this week.
retired | на пенсії | My grandad is retired.`],
['a2-feelings', 'A1–A2', '😊', 'Feelings', 'Почуття', `
happy | щасливий | I'm so happy to see you!
sad | сумний | Why are you sad?
angry | злий, сердитий | My boss was angry with me.
tired | втомлений | I'm tired after work.
bored | якому нудно | I'm bored. Let's do something.
excited | радісно схвильований | I'm excited about the trip!
nervous | знервований | I'm nervous before exams.
worried | стурбований | Don't be worried. It's OK.
scared | наляканий | My son is scared of dogs.
surprised | здивований | I was surprised to see him.
relaxed | розслаблений | I feel relaxed on holiday.
proud | гордий | I'm proud of you!
lonely | самотній | She felt lonely in the new city.
upset | засмучений | He was upset about the result.
calm down | заспокоїтися | Calm down, everything is fine.`],

/* ------------------------------- B1 -------------------------------- */
['b1-education', 'B1', '🎓', 'Education', 'Освіта', `
subject | шкільний предмет | Maths was my favourite subject.
degree | вчений ступінь, диплом | She has a degree in law.
take an exam | складати іспит | I'm taking an exam on Friday.
pass an exam | скласти іспит (успішно) | Did you pass the exam?
fail | провалити | He failed his driving test.
revise | повторювати (перед іспитом) | I need to revise for the test.
homework | домашнє завдання | Have you done your homework?
mark | оцінка | I got a good mark in English.
course | курс | I'm doing an online course.
graduate | закінчити ВНЗ | She graduated in 2020.
qualification | кваліфікація | You need the right qualifications.
improve | покращувати | I want to improve my English.
make progress | робити успіхи | You're making great progress!
memorise | вивчати напам'ять | I memorise ten new words a day.
skip a class | прогуляти заняття | He often skipped classes.`],
['b1-work', 'B1', '📈', 'Work and career', 'Робота і кар\'єра', `
apply for | подавати заявку на | I applied for a job in marketing.
job interview | співбесіда | I have a job interview tomorrow.
CV | резюме | Send us your CV.
experience | досвід | Do you have any experience?
hire | наймати | They hired five new people.
fire | звільняти | He was fired for being late.
quit | звільнитися (самому) | She quit her job last month.
promotion | підвищення | I got a promotion!
deadline | крайній термін | The deadline is Friday.
meeting | нарада, зустріч | I'm in a meeting until 3.
responsible for | відповідальний за | I'm responsible for sales.
career | кар'єра | She wants a career in IT.
work overtime | працювати понаднормово | We worked overtime all week.
take time off | взяти відгул / відпустку | I'm taking two days off.
self-employed | самозайнятий | My father is self-employed.`],
['b1-health', 'B1', '🏃', 'Health and fitness', 'Здоров\'я і фітнес', `
work out | тренуватися | I work out three times a week.
get fit | прийти у форму | I want to get fit this summer.
lose weight | схуднути | He lost five kilos.
put on weight | набрати вагу | I put on weight over the holidays.
diet | раціон; дієта | A healthy diet is important.
junk food | шкідлива їжа, фастфуд | Try to eat less junk food.
injury | травма | He has a knee injury.
recover | одужувати | She recovered quickly.
prescription | рецепт (на ліки) | You need a prescription for this.
symptoms | симптоми | What are your symptoms?
stressed | у стресі | I feel stressed at work.
get enough sleep | висипатися | Are you getting enough sleep?
give up | кинути (звичку) | He gave up smoking.
painful | болючий | The injection wasn't painful.
check-up | медогляд | I go for a check-up every year.`],
['b1-technology', 'B1', '💻', 'Technology', 'Технології', `
device | пристрій | Turn off all devices, please.
download | завантажувати | Download the app for free.
upload | вивантажувати | I uploaded the photos.
log in | увійти (в акаунт) | I can't log in to my account.
password | пароль | Don't share your password.
update | оновлення; оновлювати | Update the app to the latest version.
battery | батарея, акумулятор | My battery is low.
charge | заряджати | I need to charge my phone.
screen | екран | The screen is broken.
search for | шукати (в інтернеті) | Search for it online.
social media | соцмережі | I spend too much time on social media.
post | публікувати; допис | She posted a photo.
delete | видаляти | I deleted the message by mistake.
connection | з'єднання | The Wi-Fi connection is slow.
crash | зависати, "вилітати" | My laptop crashed again.`],
['b1-environment', 'B1', '🌍', 'Environment', 'Довкілля', `
pollution | забруднення | Air pollution is a big problem.
recycle | переробляти (відходи) | We recycle plastic and paper.
rubbish | сміття | Don't leave rubbish on the beach.
climate change | зміна клімату | Climate change affects everyone.
global warming | глобальне потепління | Global warming is melting the ice.
waste | марнувати; відходи | Don't waste water.
save energy | економити енергію | Turn off the lights to save energy.
plastic bag | пластиковий пакет | I never use plastic bags.
public transport | громадський транспорт | Use public transport more.
endangered | під загрозою зникнення | Tigers are an endangered species.
protect | захищати | We must protect nature.
reduce | зменшувати | Reduce, reuse, recycle.
environmentally friendly | екологічний | It's an environmentally friendly car.
flood | повінь | The flood destroyed many houses.
drought | посуха | The drought lasted two years.`],
['b1-money', 'B1', '💳', 'Money', 'Гроші', `
save | заощаджувати | I'm saving for a new car.
spend | витрачати | I spend too much on clothes.
borrow | позичати (в когось) | Can I borrow 100 hryvnias?
lend | позичати (комусь) | Can you lend me your pen?
owe | бути винним | I owe you 50 hryvnias.
pay back | повертати борг | I'll pay you back tomorrow.
bill | рахунок | Can we have the bill, please?
bank account | банківський рахунок | I opened a bank account.
loan | кредит, позика | We took a loan for the flat.
budget | бюджет | We're on a tight budget.
waste money | марнувати гроші | Don't waste money on that.
worth | вартий | Is it worth the money?
bargain | вигідна покупка | It was a real bargain!
income | дохід | Their income is quite low.
cost of living | вартість життя | The cost of living is rising.`],
['b1-relationships', 'B1', '🤝', 'Relationships', 'Стосунки', `
get to know | знайомитися ближче | I want to get to know you better.
make friends | заводити друзів | It's easy to make friends at school.
fall in love | закохатися | They fell in love in Paris.
go out with | зустрічатися з | She's going out with Tom.
break up | розійтися | They broke up last year.
get divorced | розлучитися | His parents got divorced.
argue | сваритися | They argue about money.
make up | помиритися | They argued but made up quickly.
trust | довіряти; довіра | I trust my best friend.
support | підтримувати | My family always supports me.
rely on | покладатися на | You can rely on me.
keep in touch | підтримувати зв'язок | Let's keep in touch!
lose touch | втратити зв'язок | We lost touch after school.
close friend | близький друг | She's my close friend.
get along | ладнати | We get along really well.`],
['b1-media', 'B1', '📺', 'Films and media', 'Кіно і медіа', `
series | серіал | I'm watching a new series.
episode | серія | The last episode was amazing.
plot | сюжет | The plot is very complicated.
main character | головний герой | The main character is a teacher.
cast | акторський склад | The film has a great cast.
review | рецензія, відгук | The film got good reviews.
documentary | документальний фільм | I watched a documentary about whales.
news | новини | Did you see the news?
headline | заголовок | I only read the headlines.
subtitles | субтитри | I watch films with English subtitles.
be set in | відбуватися (про дію) | The story is set in London.
recommend | рекомендувати | Can you recommend a good book?
spoiler | спойлер | No spoilers, please!
advert | реклама | There are too many adverts on TV.
stream | дивитися онлайн | I stream films at home.`],
['b1-phrasal', 'B1', '🔗', 'Everyday phrasal verbs', 'Фразові дієслова на щодень', `
find out | дізнатися | I found out the truth.
look for | шукати | I'm looking for my keys.
look after | доглядати | Can you look after my cat?
turn on | вмикати | Turn on the light, please.
turn off | вимикати | Turn off your phone.
turn down | відхилити; зробити тихіше | Turn down the music!
pick up | підібрати; заїхати за | I'll pick you up at 7.
set off | вирушати | We set off early in the morning.
run out of | закінчитися (про запас) | We've run out of milk.
come back | повертатися | When will you come back?
carry on | продовжувати | Carry on, I'm listening.
put off | відкладати | Don't put it off until tomorrow.
get over | оговтатися від | She got over the flu.
fill in | заповнити (форму) | Fill in this form, please.
figure out | з'ясувати, зрозуміти | I can't figure out this problem.`],

/* ------------------------------- B2 -------------------------------- */
['b2-work', 'B2', '🏢', 'Business and workplace', 'Бізнес і робоче середовище', `
negotiate | вести переговори | We negotiated a better price.
launch | запускати (продукт) | They launched a new app.
profit | прибуток | The company made a big profit.
loss | збиток | We made a loss this year.
competitor | конкурент | Our competitors are cheaper.
run a business | вести бізнес | She runs a small business.
target | ціль, план | We met our sales target.
feedback | зворотний зв'язок | Thanks for your feedback.
delegate | делегувати | A good manager delegates tasks.
workload | навантаження | My workload is huge this month.
take on | брати на себе | I can't take on more work.
meet a deadline | встигнути до терміну | We met the deadline just in time.
burnout | вигорання | He left the job because of burnout.
outsource | передати на аутсорс | We outsource our IT support.
headhunt | переманювати (фахівця) | She was headhunted by Google.`],
['b2-society', 'B2', '🏛', 'Society and issues', 'Суспільство і проблеми', `
inequality | нерівність | Inequality is growing.
unemployment | безробіття | Unemployment fell last year.
poverty | бідність | Millions live in poverty.
crime rate | рівень злочинності | The crime rate is low here.
community | громада | It's a friendly community.
volunteer | волонтер; волонтерити | I volunteer at an animal shelter.
charity | благодійна організація | They gave money to charity.
raise awareness | привертати увагу до | The campaign raises awareness of the problem.
take part in | брати участь у | Thousands took part in the protest.
government | уряд | The government made new laws.
issue | проблема, питання | It's a serious issue.
tackle | братися за (проблему) | We must tackle climate change.
affect | впливати | The crisis affected everyone.
policy | політика, правила | The company has a new policy.
make a difference | змінити щось на краще | Small actions can make a difference.`],
['b2-opinions', 'B2', '💬', 'Expressing opinions', 'Висловлення думки', `
in my view | на мою думку | In my view, it's a good idea.
as far as I'm concerned | як на мене | As far as I'm concerned, it's fine.
I'd argue that | я б сказав, що | I'd argue that it's too expensive.
to be honest | чесно кажучи | To be honest, I didn't like it.
on the one hand | з одного боку | On the one hand, it's cheap.
on the other hand | з іншого боку | On the other hand, it's slow.
I see your point | я розумію, що ти маєш на увазі | I see your point, but I disagree.
that's a fair point | слушне зауваження | That's a fair point.
I'm not so sure | я не впевнений | I'm not so sure about that.
it depends | залежить від обставин | It depends on the price.
point of view | точка зору | Let's look at it from a different point of view.
convince | переконати | You've convinced me.
have a point | мати рацію (частково) | She has a point.
be in favour of | бути за | I'm in favour of the plan.
be against | бути проти | Most people are against the idea.`],
['b2-personality', 'B2', '🧠', 'Personality', 'Характер', `
reliable | надійний | He's very reliable.
ambitious | амбітний | She's ambitious and hard-working.
easy-going | легкий у спілкуванні | My boss is easy-going.
stubborn | впертий | Don't be so stubborn!
sensible | розсудливий | That's a sensible decision.
sensitive | чутливий | He's sensitive to criticism.
outgoing | товариський | She's outgoing and loves parties.
self-confident | впевнений у собі | You need to be more self-confident.
generous | щедрий | It was generous of you.
mean | скупий; злий | Don't be mean to your sister.
moody | з мінливим настроєм | Teenagers can be moody.
bossy | командирський | My older sister is bossy.
thoughtful | уважний, турботливий | What a thoughtful present!
open-minded | відкритий до нового | Try to be open-minded.
down-to-earth | приземлений, простий | He's famous but down-to-earth.`],
['b2-travel', 'B2', '🧭', 'Travel experiences', 'Враження від подорожей', `
off the beaten track | далеко від туристичних маршрутів | We found a village off the beaten track.
breathtaking | захопливий (про вид) | The view was breathtaking.
crowded | переповнений | The beach was too crowded.
itinerary | маршрут, план поїздки | Our itinerary is very busy.
jet lag | джетлаг | I still have jet lag.
backpacking | подорож з рюкзаком | We went backpacking in Asia.
accommodation | житло (на час поїздки) | We booked accommodation online.
get lost | загубитися | We got lost in the old town.
local | місцевий; місцевий житель | Ask a local for directions.
destination | пункт призначення | Italy is a popular destination.
delay | затримка | There was a two-hour delay.
cancel | скасувати | Our flight was cancelled.
check in | зареєструватися | Check in two hours before the flight.
explore | досліджувати | We explored the city on foot.
unforgettable | незабутній | It was an unforgettable trip.`],
['b2-idioms', 'B2', '✨', 'Common idioms', 'Поширені ідіоми', `
a piece of cake | простіше простого | The test was a piece of cake.
break the ice | розрядити атмосферу | He told a joke to break the ice.
cost an arm and a leg | коштувати шалених грошей | That car cost an arm and a leg.
hit the books | сісти за книжки | I need to hit the books tonight.
once in a blue moon | дуже рідко | I eat fast food once in a blue moon.
under the weather | нездужати | I'm feeling under the weather.
on the same page | розуміти одне одного | Let's make sure we're on the same page.
get the hang of | набити руку, приловчитися | You'll get the hang of it.
call it a day | закінчити на сьогодні | Let's call it a day.
the last straw | остання крапля | That was the last straw!
sit on the fence | займати нейтральну позицію | Stop sitting on the fence and decide.
in the long run | у перспективі | It will save money in the long run.
keep an eye on | наглядати за | Keep an eye on my bag, please.
learn by heart | вивчити напам'ять | I learnt the poem by heart.
up to you | вирішувати тобі | It's up to you.`],
['b2-linkers', 'B2', '🧩', 'Linking words', 'Слова-зв\'язки', `
however | однак | It was cheap. However, it was slow.
although | хоча | Although it rained, we went out.
despite | незважаючи на | Despite the rain, we went out.
whereas | тоді як | I love tea, whereas my wife loves coffee.
therefore | тому, отже | It's late; therefore, we should go.
as a result | у результаті | He didn't study. As a result, he failed.
moreover | крім того | It's cheap. Moreover, it's fast.
in addition | на додачу | In addition, we offer free delivery.
on top of that | до того ж | On top of that, it started to rain.
unless | якщо не | We'll go unless it rains.
as long as | за умови, що | You can go as long as you're back by 10.
in order to | для того, щоб | I study in order to get a better job.
due to | через, внаслідок | The flight was delayed due to fog.
eventually | зрештою | Eventually, we found the hotel.
in contrast | на противагу | In contrast, the second plan is cheaper.`]
];

const TOPIC_LIBRARY = TOPIC_LIBRARY_RAW.map(([id, level, emoji, title, titleUa, text]) => ({
  id, level, emoji, title, titleUa,
  words: text.trim().split('\n').map(line => {
    const [en, ua, example] = line.split('|').map(s => (s || '').trim());
    return { en, ua, example: example || '' };
  }).filter(w => w.en && w.ua)
}));

/* Рівень учня → рівень бібліотеки */
function topicLevelFor(studentLevel){
  const L = String(studentLevel || '').toUpperCase();
  if(/A1|A2/.test(L)) return 'A1–A2';
  if(/B1/.test(L)) return 'B1';
  if(/B2|C1|C2/.test(L)) return 'B2';
  return 'A1–A2';
}
/* Скільки слів теми вже є у словнику */
function topicOwned(topic, words){
  const have = new Set(words.map(w => w.en.toLowerCase()));
  return topic.words.filter(w => have.has(w.en.toLowerCase())).length;
}
