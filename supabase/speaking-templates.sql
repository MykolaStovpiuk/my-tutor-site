-- =====================================================================
--  ПИТАННЯ ДЛЯ SPEAKING (голосові відповіді в боті) — A2, B1, B1+, B2
--  Додає 143 шаблонів у «Бібліотеку завдань» (Мої шаблони).
--  Supabase → SQL Editor → New query → встав увесь цей файл → Run.
--  Можна запускати повторно: шаблон з такою самою назвою не дублюється.
--  Потрібно, щоб уже був запущений task-templates.sql.
-- =====================================================================

insert into public.cabinet_task_templates (title, description, level, text)
select v.title, v.description, v.level, v.text
from (values
('A2 1A · Speaking: Hi!', 'Питання для голосових відповідей у Telegram-боті (6)', 'A1–A2', '# Speaking: Hi!
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: Hi, my name''s … / Hi, I''m … · Nice to meet you. — And you. · Where do you live? — I live in … · What do you do? — I''m a … / I work for … / I study … · How do you know each other? — We work together. · I''d like to be a … because …
@ Introduce yourself: your name, where you live, what you do.
@ What''s your favourite café / colour / day of the week?
@ What do you do? Do you like your job or studies?
@ Which three jobs would you like to do? Why?
@ Think of a friend. How do you know each other?
@ Play ''Guess who'': think of a famous person. What yes/no questions can people ask you?'),
('A2 1B · Speaking: Same but different', 'Питання для голосових відповідей у Telegram-боті (6)', 'A1–A2', '# Speaking: Same but different
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: My person is … I know him/her from work / school. · He/She lives in … and works for … · He/She gets up at … and goes to bed … · He/She doesn''t have a car / like cooking. · We both like … / We have a lot in common. · He likes jazz, but I prefer rock.
@ Who is the person? How do you know him or her?
@ Where does he or she live? What does he or she do?
@ What time does he or she get up? What does he or she do in the evenings?
@ Say two things this person doesn''t do.
@ What do you have in common? How are you different?
@ Ask about a friend''s family member: Does he/she …? Where does he/she …?'),
('A2 1C · Speaking: Let''s meet', 'Питання для голосових відповідей у Telegram-боті (6)', 'A1–A2', '# Speaking: Let''s meet
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: How are things? — I''m all right, thanks. You? · I''m bored. Do you want to do something today? · Let''s … / Can we …? / Would you like to …? · How about ten? / What about Saturday? · Sorry, I can''t. Another time? · Sure, that''s fine. / Perfect! / I''d love to!
@ Say hi and ask ''How are things?''
@ Say how you feel today (tired, bored, hungry…).
@ Suggest doing something together.
@ Suggest a time. Your friend can''t — suggest a different time.
@ Suggest a place and finish the call.
@ Which emojis do you use most in messages? Why?'),
('A2 1D · Speaking: Family and friends', 'Питання для голосових відповідей у Telegram-боті (6)', 'A1–A2', '# Speaking: Family and friends
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: Arielle''s my sister / a good friend / my manager. · Ellen is my brother''s wife / a friend from work. · We''re friends from work / school. / We''re in a class together. · How do you know him/her? · My parents'' names are … and … · She''s married with two kids. / He''s single.
@ Introduce yourself in one minute: name, nationality, where you live, job, family, hobbies.
@ Tell me about your family. What are your parents'' names?
@ Who is the first person on your page? How do you know him or her?
@ Is he or she married or single? Any children?
@ Are you very good friends? How often do you meet?
@ Write a short email to a friend about your family, like Jasmine''s.'),
('A2 2A · Speaking: Can''t live without it', 'Питання для голосових відповідей у Telegram-боті (6)', 'A1–A2', '# Speaking: Can''t live without it
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I really like … / I don''t like … / I can''t live without … · Me too! / Me neither. · We always have some … at home. · We never have any … · Can I have some …, please? / Would you like something to drink? · My favourite comfort food is … I eat it when I feel …
@ What do you have for breakfast every morning?
@ Who does the food shopping in your home? And who does the cooking?
@ Where do you like buying food: in big shops, small shops or at a market? Why?
@ What food do you always have at home?
@ What food do you like but never have at home? Why not?
@ What is your favourite comfort food? When do you eat it?'),
('A2 2B · Speaking: Your lifestyle and you', 'Питання для голосових відповідей у Telegram-боті (6)', 'A1–A2', '# Speaking: Your lifestyle and you
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I always / usually / often / sometimes … · I hardly ever / never … · … once a week / twice a month / every day. · … is very important to me. / … isn''t important to me. · I check my messages more. And you? — Me too. · She sleeps ten hours, but I usually sleep six.
@ What do you usually do first in the morning?
@ How often do you see your friends?
@ How often do you exercise?
@ Do you spend a lot of time online?
@ How do you meet new people?
@ Which do you do more: check emails or check messages? Go shopping or shop online?'),
('A2 2C · Speaking: Eating out', 'Питання для голосових відповідей у Telegram-боті (6)', 'A1–A2', '# Speaking: Eating out
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: We have a table for two for half past seven. · Could we have a table near the window? · For a starter, I''d like … / Can I have …, please? · Could I have some sparkling water, please? · It''s very good, thanks. · Could we have the bill, please?
@ What is your favourite type of restaurant? Do you know any good local restaurants?
@ Do you ever take photos of your food? Do you post them online?
@ You arrive at a restaurant. Say you have a reservation.
@ Order a starter, a main course and a side dish.
@ Order a drink and a dessert.
@ Ask for the bill. Then be the waiter: answer politely.'),
('A2 2D · Speaking: The Indian Relay', 'Питання для голосових відповідей у Telegram-боті (6)', 'A1–A2', '# Speaking: The Indian Relay
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: Let me tell you about … · It happens in [place] in [month]. · At this time we always … · The [event] lasts [number] days. · It''s one of the best things all year. · My favourite thing is …
@ What''s the special event? When and where does it happen?
@ How long does it last?
@ What do you like doing at this event? Describe three activities.
@ What''s your favourite thing about the event?
@ Say four things you like, love, enjoy or hate doing — and why.
@ Write a description of your event (80–100 words).'),
('A2 3A · Speaking: Come in', 'Питання для голосових відповідей у Telegram-боті (6)', 'A1–A2', '# Speaking: Come in
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: Come in! This is the living room. · These keys here are for the front door. · Do you see that desk over there? · The towels are in the wardrobe, next to the mirror. · The bathroom is upstairs, opposite the bedroom. · The wifi password is on the fridge.
@ Describe your home. How many rooms are there? Which rooms are upstairs or downstairs?
@ Describe your living room. What''s on the wall? What''s in front of the window?
@ What''s your favourite room? Why?
@ When you stay in a holiday apartment, what is most important: extra keys, a local map, the wifi password…?
@ Show a guest around: ''This is the kitchen. These are the keys…''
@ Write a short online description of a home for visitors.'),
('A2 3B · Speaking: Too much stuff', 'Питання для голосових відповідей у Telegram-боті (6)', 'A1–A2', '# Speaking: Too much stuff
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I''ve got … / I haven''t got any … · Have you got …? — Yes, I have. / No, I haven''t. · It''s quite / very / really … · I''d like to keep the … because it''s very useful. · I don''t need the … because I always use my phone. · Let''s keep it. / It needs to go.
@ Describe your bedroom. What have you got in it? What haven''t you got?
@ Is it easy to find things in your bag, on your desk, in your bedroom?
@ Have you got a lot of clutter? Where?
@ You can keep only five things from your home. What are they? Why?
@ Find someone who has got: a bicycle, a pet, a garden, a friend from another country.
@ Describe the home of a friend or family member. What has it got?'),
('A2 3C · Speaking: What can I bring?', 'Питання для голосових відповідей у Telegram-боті (6)', 'A1–A2', '# Speaking: What can I bring?
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: Would you like to come to dinner on Friday? — I''d love to! · Hi! Great to see you! — You too. · These are for you. — How nice of you! · Let me take your coat. / Can I get you something to drink? · No thanks, I''m fine. / I''m full. That was delicious! · Thank you for a lovely evening! — Have a safe journey home.
@ How often do you invite people to your home? For a meal, coffee or something else?
@ What do you usually bring when you visit someone?
@ The invitation says 7 p.m. When do you arrive? Why?
@ In your country, do guests take off their shoes?
@ What do you say when you don''t like the food?
@ Invite a friend for dinner. Then be the host: welcome the guest, offer a drink, say goodbye.'),
('A2 3D · Speaking: Your neighbourhood', 'Питання для голосових відповідей у Telegram-боті (6)', 'A1–A2', '# Speaking: Your neighbourhood
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: It''s very quiet / busy / loud / interesting. · There''s a … close by. · There are lots of / a lot of … · There isn''t much … / There aren''t many … · It''s got a / a lot of … · My neighbours are …
@ Do you live in an apartment or a house? Where is it?
@ What can you see from your window?
@ Is there a park, a market or a cinema in your neighbourhood?
@ Is there a lot of traffic or noise?
@ What are your neighbours like?
@ What is one thing you like and one thing you don''t like about your area? Write an email to a friend about it.'),
('A2 4A · Speaking: What a decade!', 'Питання для голосових відповідей у Telegram-боті (6)', 'A1–A2', '# Speaking: What a decade!
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: My special time was … It was … years ago, in … · I was with my family / friends. · We were there for a week. · It was really fun! / It wasn''t very expensive. · There were a lot of people. · My birthday is on the … of …
@ Where were you? Who was with you?
@ How long were you there?
@ Was it good, fun, easy, hard, noisy or expensive?
@ Were you happy? Were any other people there?
@ Where were you in 2010? Where were you last weekend?
@ When is your birthday? Say the date.'),
('A2 4B · Speaking: What''s in a number?', 'Питання для голосових відповідей у Telegram-боті (7)', 'A1–A2', '# Speaking: What''s in a number?
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: About seven. / Nearly eight. / Just over two hours. · Exactly three. · Not much. / Not many. / Not far. / Not long. · A lot! · Sorry, how many? / Sorry, how much? / Sorry, how far? · Sorry, could you say that again?
@ How many hours do you usually sleep?
@ How much coffee or tea do you drink a day?
@ How much time do you study English every week?
@ How far do you walk every day? How many steps?
@ How many text messages do you send a day?
@ How far is it from your home to your work or school? How long does it take?
@ Find three interesting numbers or statistics on the internet and say them out loud.'),
('A2 4C · Speaking: Where can I get it?', 'Питання для голосових відповідей у Telegram-боті (6)', 'A1–A2', '# Speaking: Where can I get it?
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: Excuse me. Could you help me? · Can I see those shoes in the window? · Can I try them on? — What size are you? · They''re too small. Have you got them in a bigger size? · How much are they? — I''ll take them. · Can I pay by card? Could I have a receipt?
@ Ask a shop assistant for help.
@ Ask to see some shoes in the window and try them on.
@ Say your size. They are too small — ask for another size.
@ Ask the price and say you''ll take them.
@ Ask to pay by card and ask for a receipt.
@ Where can you get these in your town: bread, medicine, a phone charger, new shoes?'),
('A2 4D · Speaking: Sakura time', 'Питання для голосових відповідей у Telegram-боті (6)', 'A1–A2', '# Speaking: Sakura time
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: You should come in spring / summer / autumn / winter. · It''s beautiful / lovely / very cold at this time. · You can go running / swim in the lake / eat in restaurants. · It''s usually hot in the daytime / at night. · You should also bring some sunglasses / warm clothes. · You shouldn''t come in … — there are too many tourists.
@ What''s the weather like today?
@ What''s your favourite season? Why?
@ When is the best time to visit your town or country? Why?
@ What can visitors do there?
@ What clothes should they bring?
@ Would you like to visit Japan at sakura time? Why / Why not?'),
('A2 5A · Speaking: Then and now', 'Питання для голосових відповідей у Telegram-боті (6)', 'A1–A2', '# Speaking: Then and now
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: When I was a child, I … · I lived in … from 2015 to 2020. · Before I was twenty, I … · Two years later, I started … · When did you last …? — About a month ago. · I can''t remember. / I didn''t …
@ Who were your favourite stars when you were a child?
@ How is your life different now from in the past?
@ Did you have a mobile when you were eight years old?
@ What school did you go to from five to twelve years old?
@ When did you last post a photo on social media? Do you often do it now?
@ When did you last cook for other people / play a board game / relax on a beach?'),
('A2 5B · Speaking: What went wrong?', 'Питання для голосових відповідей у Telegram-боті (6)', 'A1–A2', '# Speaking: What went wrong?
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I was born in … in … · I spent my childhood in … · I left school / passed my exams when I was … · Then I got a job as … · After that I met … / We got married in … · Really? When did you …?
@ Do you enjoy parties? Why / Why not?
@ When did you learn to drive / swim?
@ Where did you meet your best friend?
@ Choose an event in your life. What did you do? Who was there?
@ How did you feel? Did anything funny or interesting happen?
@ Write a short mini-bio about yourself with after that, then, next.'),
('A2 5C · Speaking: Sorry I''m late', 'Питання для голосових відповідей у Telegram-боті (6)', 'A1–A2', '# Speaking: Sorry I''m late
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I''m so sorry I''m late. · The bus was late. / I missed the train. · I had the wrong time / room. · There was a problem with my computer. · I left my laptop at home. · That''s all right. / It''s OK. / No problem.
@ Are you often late? Why / Why not?
@ Have you got a friend who is often late? How do you feel about that?
@ You are late for a meeting. Apologise and make an excuse.
@ You don''t have your report. Apologise and make another excuse.
@ In your country, is it very bad to be late for a business meeting?
@ Think of a real situation when you made an excuse. What happened?'),
('A2 5D · Speaking: How was your weekend?', 'Питання для голосових відповідей у Telegram-боті (7)', 'A1–A2', '# Speaking: How was your weekend?
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: It was a really great / fun / interesting weekend. · It was a bit boring / cold / hot. · Nothing special / much. · I stayed at home / spent time with my family / met a friend for coffee. · I went to the gym / for a walk / to a party / shopping. · With some friends / my family / my colleagues.
@ How was your weekend?
@ What did you do on Saturday? And on Sunday?
@ Who did you go with?
@ When did you get home?
@ What was the best part of your weekend? Was anything a bit boring or too crowded?
@ Describe a perfect weekend for you.
@ Think of a restaurant or café in your town. Is it good? Why? Use at least three modifiers.'),
('A2 6A · Speaking: Meet me in town', 'Питання для голосових відповідей у Telegram-боті (6)', 'A1–A2', '# Speaking: Meet me in town
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: This person is a woman. She''s tall and she''s wearing … · He''s got short dark hair and a beard. · She''s smiling at the photographer. · He''s making a joke. · She''s standing behind my dad. · I''m wearing … today.
@ What are you wearing today?
@ What clothes do you wear at work or in class? And at home?
@ What do you wear to a wedding or a formal dinner?
@ Describe someone in your family: hair, height, clothes.
@ Look out of the window. What are people doing right now?
@ Describe a group photo of your family or friends.'),
('A2 6C · Speaking: Getting around', 'Питання для голосових відповідей у Telegram-боті (6)', 'A1–A2', '# Speaking: Getting around
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: Excuse me. How do I get to …? · Go straight on / Turn left at the crossroads. · Walk along the river for about five minutes. · Go past the car park. · It''s on your right / on the corner of … and … · It''s in front of you. You can''t miss it.
@ In your town, is it better to walk, drive or take public transport? Why?
@ Which places are there in your town: statues, a pedestrian bridge, a big square?
@ Give directions from the bus stop to your home.
@ Give directions from your home to your favourite café.
@ A tourist asks you the way to the station. What do you say?
@ Someone gives you the wrong street name. Correct them politely.'),
('A2 6D · Speaking: Cities: nature''s new wild', 'Питання для голосових відповідей у Telegram-боті (6)', 'A1–A2', '# Speaking: Cities: nature''s new wild
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: This happened last year, early in the morning. · I walked out of my building and along the road. · I got off the bus and walked across the square. · Suddenly, I saw … · It walked towards me, then it ran away. · I was very scared / surprised.
@ Which wild animals do you find in your city?
@ Can people and animals live together in cities? Which animals are OK in cities?
@ Describe your way from home to work or school. Use at least four movement words.
@ When did it happen? Where were you?
@ What happened suddenly? How did you feel?
@ How did the story end?'),
('A2 7A · Speaking: Odd jobs', 'Питання для голосових відповідей у Telegram-боті (6)', 'A1–A2', '# Speaking: Odd jobs
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: Are you good with animals? — It depends. I''m good with cats. · Can you type? — Yes, but not very well. · Do you work well with people? · Would you like to work outside? · I''m a … / I work in a … · You need to be relaxed in front of people.
@ What job did you want to do when you were a child?
@ Would you like to be a professional sleeper or a TV runner? Why / Why not?
@ Are you good with people / animals / numbers / languages?
@ Can you work long hours? Do you like working alone or with people?
@ What can you do well? Can you type, drive, play an instrument?
@ Choose a job (shop assistant, hotel manager, translator…). What skills do you need for it?'),
('A2 7B · Speaking: An extra day', 'Питання для голосових відповідей у Telegram-боті (6)', 'A1–A2', '# Speaking: An extra day
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I usually work / study from … to … · On my extra day I''d like to … · I''m good with children / at sports, so … · This one is really important in my country. · I think he''s working / she''s sitting at home now. · What do you think? / What about you?
@ How many days is a working or school week in your country? Should it be shorter?
@ What would you like to do on an extra free day?
@ Which volunteer job would you like to do: plant trees, teach a skill, look after animals? Why?
@ Think of a person you know. What does he or she do? What is he or she doing now, do you think?
@ Where do you look up new words in English?
@ Do you ever look after someone''s pet? Do you turn off your phone in the evening?'),
('A2 7C · Speaking: Phone for information', 'Питання для голосових відповідей у Telegram-боті (7)', 'A1–A2', '# Speaking: Phone for information
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: Hello, this is … You''re speaking to … · How can I help you? · I''m calling about … / I''m phoning to ask about … · Could you tell me the opening times? · Let me check. Did you say …? · Sorry, could you hold on a minute? / Thank you for waiting.
@ How do you usually contact a gym, a hairdresser''s or a cinema: personally, on the phone, online or by text?
@ When was the last time you phoned a company? Why did you call?
@ Do you like automated messages when you call a company? Why / Why not?
@ You are the caller. Phone a leisure centre and ask about swimming classes today: times, price, do you need to book?
@ You are the receptionist. Answer the call, ask the caller to wait, and end the call politely.
@ Phone a cinema. Ask about film times and ticket prices. Check one number: "Did you say …?"
@ Say your phone number (or an invented one) in English, using "oh" and "double".'),
('A2 7D · Speaking: Skills', 'Питання для голосових відповідей у Telegram-боті (7)', 'A1–A2', '# Speaking: Skills
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I need to … because … · I plan to use English for … · I''d love / like to learn to … · I can …, but I want to do it better. · It''s important for me to … · I can …, but not very well.
@ What do you do? Do you work or study?
@ In your work or studies, what do you need to do well?
@ In the future, where do you plan to use English?
@ What can you do well? What can you do, but not very well?
@ What skills would you like to learn? Why?
@ What would you hate to do as a job?
@ Ask a friend or family member: "What skills do you have and what would you like to learn?" Then say a short summary of their answers.'),
('A2 8A · Speaking: Trip advice', 'Питання для голосових відповідей у Telegram-боті (6)', 'A1–A2', '# Speaking: Trip advice
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: It''s about a hundred kilometres west of here. · It''s got a lovely beach and pretty shops. · The best time to visit is in … · The most beautiful building is … · The cheapest way to get there is by train. · I disagree. I think you should …
@ When you plan to visit a new place, where do you get information?
@ What''s the best time to visit your town? What''s the worst time?
@ What''s the most important thing to see there?
@ What''s the easiest way to get there and to get around?
@ What''s the best place to stay? Where''s the best view?
@ Describe a place you know with five words from the lesson. Don''t say its name.'),
('A2 8B · Speaking: Surprise travel', 'Питання для голосових відповідей у Telegram-боті (6)', 'A1–A2', '# Speaking: Surprise travel
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I''m going to … this summer. · We aren''t going to stay in a hotel. We''re going to camp. · When I''m on holiday, I don''t enjoy … because … · I chose … for you. When you are there, you can … · That sounds great! The best three ideas are … · I like trying the local food and taking photos.
@ Do you prefer a weekend break or a two-week holiday? A small island or a big city?
@ What''s important to you on holiday: culture, shopping, sightseeing, food, nightlife, relaxing?
@ Which two holiday activities do you NOT enjoy? Why not?
@ What are you going to do this summer?
@ Plan a surprise trip for a friend. List five things they can do.
@ What are you going to do next weekend? Next year?'),
('A2 8C · Speaking: At a hotel', 'Питання для голосових відповідей у Telegram-боті (6)', 'A1–A2', '# Speaking: At a hotel
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: Hello, this is … in room 231. · I''d like to … / Could someone help me? · I''m sorry about that. I''ll send someone up. · I''m afraid that''s not possible. · That''s kind of you. / That''s great, thank you. · Is there anything else? — No, that''s all, thanks.
@ Which things do you usually do in a hotel: check in early, take the lift, order room service, pay in cash?
@ What''s the most important thing for you in a hotel room?
@ Which hotel facilities do you use: gym, spa, swimming pool, restaurant?
@ Roleplay: there''s no soap in your shower and the lamp is broken. Call reception.
@ Roleplay: ask reception to book an airport transfer for tomorrow at 6.30 in the morning.
@ Tell a story about a problem you had in a hotel.'),
('A2 8D · Speaking: Arctic Academy', 'Питання для голосових відповідей у Telegram-боті (6)', 'A1–A2', '# Speaking: Arctic Academy
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: A few years ago I went on a trip to … · First, the good things … · The best thing was the scenery. The worst thing was the weather. · I had some problems, though. · In the end, I enjoyed the experience. · I''d love to do it again, but not …!
@ Do you think the Arctic expedition was a good experience for the teenagers? Why/Why not?
@ Do you think it''s good to try very difficult things?
@ Think of a difficult trip. Where did you go? Who with?
@ What were the good things? What was the best thing?
@ What problems did you have? What was the worst thing?
@ Would you like to do it again?'),
('A2 Unit 1 Review · Speaking', 'Питання для голосових відповідей у Telegram-боті (4)', 'A1–A2', '# Speaking: Unit 1 Review
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: Hi, my name''s … / Hi, I''m … · Nice to meet you. — And you. · My person is … I know him/her from work / school. · He/She lives in … and works for … · How are things? — I''m all right, thanks. You? · I''m bored. Do you want to do something today?
@ Introduce yourself: your name, where you live, what you do.
@ Who is the person? How do you know him or her?
@ Say hi and ask ''How are things?''
@ Introduce yourself in one minute: name, nationality, where you live, job, family, hobbies.'),
('A2 Unit 2 Review · Speaking', 'Питання для голосових відповідей у Telegram-боті (4)', 'A1–A2', '# Speaking: Unit 2 Review
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I really like … / I don''t like … / I can''t live without … · Me too! / Me neither. · I always / usually / often / sometimes … · I hardly ever / never … · We have a table for two for half past seven. · Could we have a table near the window?
@ What do you have for breakfast every morning?
@ What do you usually do first in the morning?
@ What is your favourite type of restaurant? Do you know any good local restaurants?
@ What''s the special event? When and where does it happen?'),
('A2 Unit 3 Review · Speaking', 'Питання для голосових відповідей у Telegram-боті (4)', 'A1–A2', '# Speaking: Unit 3 Review
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: Come in! This is the living room. · These keys here are for the front door. · I''ve got … / I haven''t got any … · Have you got …? — Yes, I have. / No, I haven''t. · Would you like to come to dinner on Friday? — I''d love to! · Hi! Great to see you! — You too.
@ Describe your home. How many rooms are there? Which rooms are upstairs or downstairs?
@ Describe your bedroom. What have you got in it? What haven''t you got?
@ How often do you invite people to your home? For a meal, coffee or something else?
@ Do you live in an apartment or a house? Where is it?'),
('A2 Unit 4 Review · Speaking', 'Питання для голосових відповідей у Telegram-боті (4)', 'A1–A2', '# Speaking: Unit 4 Review
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: My special time was … It was … years ago, in … · I was with my family / friends. · About seven. / Nearly eight. / Just over two hours. · Exactly three. · Excuse me. Could you help me? · Can I see those shoes in the window?
@ Where were you? Who was with you?
@ How many hours do you usually sleep?
@ Ask a shop assistant for help.
@ What''s the weather like today?'),
('A2 Unit 5 Review · Speaking', 'Питання для голосових відповідей у Telegram-боті (4)', 'A1–A2', '# Speaking: Unit 5 Review
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: When I was a child, I … · I lived in … from 2015 to 2020. · I was born in … in … · I spent my childhood in … · I''m so sorry I''m late. · The bus was late. / I missed the train.
@ Who were your favourite stars when you were a child?
@ Do you enjoy parties? Why / Why not?
@ Are you often late? Why / Why not?
@ How was your weekend?'),
('A2 Unit 6 Review · Speaking', 'Питання для голосових відповідей у Telegram-боті (3)', 'A1–A2', '# Speaking: Unit 6 Review
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: This person is a woman. She''s tall and she''s wearing … · He''s got short dark hair and a beard. · Excuse me. How do I get to …? · Go straight on / Turn left at the crossroads. · This happened last year, early in the morning. · I walked out of my building and along the road.
@ What are you wearing today?
@ In your town, is it better to walk, drive or take public transport? Why?
@ Which wild animals do you find in your city?'),
('A2 Unit 7 Review · Speaking', 'Питання для голосових відповідей у Telegram-боті (4)', 'A1–A2', '# Speaking: Unit 7 Review
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: Are you good with animals? — It depends. I''m good with cats. · Can you type? — Yes, but not very well. · I usually work / study from … to … · On my extra day I''d like to … · Hello, this is … You''re speaking to … · How can I help you?
@ What job did you want to do when you were a child?
@ How many days is a working or school week in your country? Should it be shorter?
@ How do you usually contact a gym, a hairdresser''s or a cinema: personally, on the phone, online or by text?
@ What do you do? Do you work or study?'),
('A2 Unit 8 Review · Speaking', 'Питання для голосових відповідей у Telegram-боті (4)', 'A1–A2', '# Speaking: Unit 8 Review
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: It''s about a hundred kilometres west of here. · It''s got a lovely beach and pretty shops. · I''m going to … this summer. · We aren''t going to stay in a hotel. We''re going to camp. · Hello, this is … in room 231. · I''d like to … / Could someone help me?
@ When you plan to visit a new place, where do you get information?
@ Do you prefer a weekend break or a two-week holiday? A small island or a big city?
@ Which things do you usually do in a hotel: check in early, take the lift, order room service, pay in cash?
@ Do you think the Arctic expedition was a good experience for the teenagers? Why/Why not?'),
('B1 1A · Speaking: Who are you?', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: Who are you?
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I get on really well with … · I look up to … because … · I hardly ever … / I occasionally … · At the moment, we''re planning … · She''s really funny and a bit crazy sometimes. · I see her every week, and we often …
@ What different groups of people are there in your life (work, college, family, hobbies)?
@ How often do you see each group? What do you do together?
@ Who do you look up to? Why?
@ Who do you take after in your family?
@ How good are you at staying in touch with old friends and family?
@ Describe three important people in your life: how do you know them, what are they like, what are you doing with them at the moment?
@ What do you usually do at the weekend? What are you doing this month that is different?
@ Which personality adjectives describe you best?'),
('B1 1B · Speaking: Good people', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: Good people
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I''d like to be a … because … · I''m responsible for … · After leaving school, I decided to … · I really enjoy …-ing · I hope to … · Helping people is …
@ Name five jobs that involve helping other people. Which jobs help people the most?
@ Which job would you like to do? Why?
@ What are you responsible for at work or at home?
@ Have you ever had a part-time job or worked as a volunteer?
@ Which person do you admire the most? Why?
@ What makes someone a good person?
@ Invent a news story: ''100-year-old walks his dog and raises €1,000,000 for hospital''. Where, who, why, what problems?
@ What do you enjoy doing after work? What do you need to do this week?'),
('B1 1C · Speaking: Let''s talk!', 'Питання для голосових відповідей у Telegram-боті (7)', 'B1', '# Speaking: Let''s talk!
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: Excuse me, is anyone sitting here? · Is this your first time here? · Do you mind if I …? · It''s a lovely day, isn''t it? · Not at all. / Go ahead. / Be my guest. · How about you? / What about you?
@ How often do you talk to people you don''t know? In what places?
@ Would a "Happy to chat bench" be a good idea where you live? Why / why not?
@ Which topics are good for small talk with strangers? Which topics are better to avoid? Why?
@ Role-play: it''s your first day at work. Start a conversation with a colleague in the kitchen.
@ Role-play: you are on a train and want to charge your phone. Ask the person next to you, chat and end the conversation.
@ Role-play: you meet a friend at the bus stop on Monday morning. Ask about the weekend.
@ Role-play: you sit on a "Happy to chat bench" in a park. Someone sits next to you. Keep the conversation going for 2 minutes.'),
('B1 1D · Speaking: Lifestyle', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: Lifestyle
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I think I''m quite / relatively / fairly healthy because … · My lifestyle is quite normal / alternative because … · I spend quite a lot of time … · I''d like to … a bit more. · Something I''d like to do is travel more / work less / be a bit more healthy. · On a typical day, my alarm goes off at …
@ How would you describe your lifestyle: busy or relaxed, quiet or social, normal or alternative, healthy or unhealthy? Why?
@ Is there anything you would like to change about your lifestyle?
@ Do you spend your free time with friends or with family?
@ What does your social media tell us about your lifestyle?
@ Describe a typical day: what time does your alarm go off? How do you get to work or college? What do you have for lunch?
@ What do you enjoy doing in the evenings?
@ Would you like to live in a tiny house? Why / why not?
@ Would you prefer to work less and earn less, or work more and earn more?'),
('B1 2A · Speaking: Personal stories', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: Personal stories
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: This happened when I was … · I was … when suddenly … · I realised I had … · The next thing I knew, … · I felt really embarrassed / excited / frightened. · In the end, …
@ Do you share stories on social media? What types of story?
@ What stories do you enjoy telling friends and family?
@ What were you doing at this time yesterday?
@ How many places had you lived in by the time you were fifteen?
@ Talk about a time when you visited an amazing place.
@ Talk about a time when something went wrong (you lost or forgot something).
@ Talk about a time when you saw or met someone famous or interesting.
@ What''s the most embarrassing thing that has ever happened to you?'),
('B1 2B · Speaking: Films and stories', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: Films and stories
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: Yes, I have. I saw it last year. · No, I haven''t. But I''d love to. · It''s about … · The plot is really exciting. · It has a happy / sad ending. · I''d definitely recommend it.
@ Have you ever watched a really frightening horror film? When? What was it like?
@ Have you been to the cinema recently? What did you see?
@ What''s the best book you''ve ever read?
@ Have you ever met a famous writer, actor or YouTuber?
@ Have you ever cried at the end of a film?
@ Can you think of an example of each type of film? Which types do you like best?
@ Tell me about a film you''ve seen more than once.
@ Did your family tell you fairytales when you were a child?'),
('B1 2C · Speaking: Sorry I''m late', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: Sorry I''m late
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: Sorry I''m late! My train was delayed. · I got the time wrong. · It was my fault. · I''ll be there as soon as possible. · Don''t worry. Is everything OK? · Never mind. You''re here now.
@ You''re 20 minutes late for an English lesson. Apologise.
@ You forgot to send your teacher your homework.
@ You missed your friend''s birthday party because you got the day wrong.
@ You can''t hear your boss on the phone.
@ Your friend arrives late for dinner. Accept the apology and ask if everything is OK.
@ When was the last time you got lost? What happened?
@ What''s the best excuse for being late you''ve ever heard?
@ What mistakes do you often make in English?'),
('B1 2D · Speaking: Places then and now', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: Places then and now
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: When I first visited …, it was … · … is well known for its … · The city has changed a lot. · Before …, it was … · Nowadays, … · I really recommend it.
@ Do you know any places which have changed a lot? What is changing?
@ Talk about a place that is special to you: when did you first go there? What was it like then?
@ How has your town or city changed in the last ten years?
@ What is your city well known for?
@ What do you usually do at the weekend? In the summer? On your birthday?
@ Would you like to stay in a cave hotel like in Matera? Why / why not?
@ Which place in your country would you recommend to tourists? Why?
@ What did you do before this lesson? What are you doing after it?'),
('B1 3A · Speaking: Facts and figures', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: Facts and figures
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: By the way, … · Moving on to the next one, … · That reminds me: … · This is completely off-topic, but … · I''m pretty sure it''s … / I''m not sure, I''ll guess! · Really? When was that? / Why is it important to you?
@ Do you enjoy watching quiz shows? Are they popular in your country?
@ What do you think you know a lot about? What don''t you know much about?
@ Do you have a good memory for names?
@ Did you always revise for tests at school? How do you revise now?
@ Do you note down new English words? Where?
@ What do you do in a test if you don''t know the answer?
@ My personal quiz: think of one person, one object, one date and one place that are important to you. Your partner asks questions to find out why.
@ Write three general knowledge questions (one with Who…? without did, one with What did…?, one with a preposition at the end) and test a friend.'),
('B1 3B · Speaking: Decisions', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: Decisions
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I''m going to … · I''m meeting … on Friday. · I haven''t decided yet. I might … · It depends on … · I can''t make up my mind. · It makes sense to …
@ What are you doing after this lesson?
@ Are you going to have a holiday soon?
@ What are you planning to do next year?
@ Are you good or bad at making decisions?
@ Who do you talk to when you have an important decision to make?
@ What''s the biggest decision you made last year?
@ Do you think you might change your job or studies in the future?
@ Your friend got two job offers. What advice would you give?'),
('B1 3C · Speaking: Study abroad', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: Study abroad
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: Could you tell me where …? · Do you know if / whether …? · I''d like to know how much … · Can I ask what time …? · Can you tell me if I need …? · Is there a … near here?
@ Have you ever worked or studied abroad? Would you like to? Why / why not?
@ Where would you choose to go to study or work? Why?
@ What are the advantages and disadvantages of studying in another country?
@ When was the last time you went to a stadium, a shopping mall or a police station? Why did you go there?
@ What facilities are there in your town? What is missing?
@ Roleplay: you are at a language school. Ask politely: how many hours you study a day, if you get a certificate, if there is free wifi.
@ Roleplay: you are at a sports centre. Ask politely about opening times, prices and the swimming pool.
@ Give a friend advice about where to study English: in your country or abroad?'),
('B1 3D · Speaking: What matters most?', 'Питання для голосових відповідей у Telegram-боті (10)', 'B1', '# Speaking: What matters most?
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: The things that are important in my life are … · Spending time with … is important. · It''s important to look after … · I''m not interested in … at all. · I don''t care about … that much. · I''m not really into …
@ What three things or activities are most important in your life? Why?
@ What three things are NOT important to you? Why not?
@ Is it important for you to follow trends or buy brands? Why / why not?
@ How do you keep a balance between work or study and free time?
@ What song do you put on when you need a good mood?
@ Do you need structure in your day, or do you prefer to be spontaneous?
@ Who looks out for you? Who do you look after?
@ Tell me about a hobby you started and stuck with. When did you first become interested in it?
@ What is a good reason to get out of bed in the morning?
@ What would you never throw away? Why?'),
('B1 4A · Speaking: Rules for success', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: Rules for success
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: If you want to …, you have to / need to … · You mustn''t give up. · You don''t have to be the most talented, but you should … · I think the best advice is that she should … · I''m not sure about that. You needn''t … · Why not try …? / How about …-ing?
@ Are you stricter in some areas of your life than others? Can you give examples?
@ What things do you think you are most talented at?
@ Were you competitive when you were a child? Are you competitive now?
@ What successes are you proud of in your life so far?
@ Give three rules for success: run a marathon / start a business / learn a language fluently / be an online influencer.
@ A friend has joined a new company and wants a senior job in ten years. What advice would you give her?
@ What goals do you have for the next ten years? What do you need to do to achieve them?
@ Your friend is fed up with their job and wants to change careers. Give three pieces of advice (Firstly… Next… Lastly…).'),
('B1 4B · Speaking: Famous firsts', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: Famous firsts
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: The first time I … was … · I use … to find information about … · I downloaded an app called … · It went viral. · The best website for … is … · I think the most important invention is …
@ What social media do you use and why?
@ Do you take pictures or make videos on your phone? Do you post them?
@ Can you remember the first time you downloaded an app or shared a video?
@ What are your favourite websites for news, shopping, studying?
@ Which apps do you use to learn English?
@ Tell me about an important ''first'' in your life: first day at school, first flight, first home.
@ Which invention changed the world the most?
@ How have mobile phones changed the way we communicate?'),
('B1 4C · Speaking: Sports and games', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: Sports and games
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: The aim of the game is to … · There are … players in each team. · It is played on a court / outdoors. · To start, … Then, … After that, … · You score by …-ing. · You mustn''t …
@ Do you take part in any sports? Which ones?
@ Are you a fan of any teams or players?
@ Do you think chess and e-sports are sports? Why?
@ What video games or board games do you play?
@ Explain the rules of your favourite sport or game.
@ Explain the rules of a game from your childhood.
@ Invent a new sport: a mixture of two sports. How do you play it?
@ Which sport would you like to try? Why?'),
('B1 4D · Speaking: Memorable journeys', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: Memorable journeys
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: The most memorable journey I''ve ever been on was … · It was my first time in … · It was one of the most amazing … · It was memorable because … · The journey took … days. · … is definitely the most interesting place I''ve been to.
@ What''s the most memorable journey you''ve ever been on?
@ What''s the best holiday you''ve ever had?
@ What''s the worst hotel you''ve ever stayed in?
@ What''s the most interesting place you''ve ever been to?
@ Have you ever got lost or run out of petrol? What happened?
@ Would you like to do a difficult road trip? Why / why not?
@ What''s the best film you''ve ever seen?
@ Who is the most interesting person you''ve ever met?'),
('B1 5A · Speaking: Fake news', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: Fake news
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I read a story which … · It''s about a man who … · It happened in a town where … · I usually read the headlines first, but … · I think it''s fake news because … · Before I share a story, I check …
@ What was the last news story you discussed with someone? Where did you read or hear it?
@ How do you decide if something you see online is real or fake?
@ In what ways can fake news be dangerous?
@ How do you think social media sites should deal with fake news?
@ Would you prefer to be a fake news writer or a fact checker? Why?
@ Do you read whole articles or only the headlines?
@ Finish the sentences: I know someone who … / I''d like to go to a place where … / I remember a time when … / I am someone whose …
@ Retell a strange news story you know. Is it true or fake? Use: This story is about a man who …'),
('B1 5B · Speaking: Social issues', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: Social issues
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: The problem is that … · Unfortunately, … · One idea is to … · It would also be good to … · I agree that big companies should … · My friend told me that he was going to …
@ What problems are there in your town or city? What changes could improve them?
@ Do you have problems with rubbish, traffic jams or pollution where you live?
@ Do you recycle? What do you recycle?
@ Have you ever donated money or collected money for charity?
@ Do you know any young activists or campaigns in the news?
@ What community projects happen where you live? What projects are needed?
@ Plan a campaign: what is the issue, what is your goal, who will help you?
@ Report a conversation you had this week: My friend told me that … / She said that …'),
('B1 5C · Speaking: Good news, bad news', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: Good news, bad news
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: Guess what! · I''ve got some amazing news. · Bad news, I''m afraid. · You won''t believe this, but … · That''s wonderful news! I''m so pleased for you. · Oh no! I''m sorry to hear that.
@ Has anything exciting happened to you in the last month?
@ When was the last time you had an argument? What was it about?
@ How did you celebrate your last birthday?
@ Have you ever broken your phone or laptop? What happened?
@ Have you ever won a competition?
@ Tell a friend a piece of good news. How do they react?
@ Tell a friend a piece of bad news. How do they react?
@ What is the best news you''ve heard this year?'),
('B1 5D · Speaking: News in the future', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: News in the future
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: It will definitely have … · It''s going to … · It probably won''t have … · Users will be able to … · It might have … · People will probably use it …
@ What kind of news interests you the most?
@ How do you think news will change in the future?
@ Will print media disappear? Why / why not?
@ Where do you get your news from?
@ Plan a news app: what will it be called? What will it include? Who will use it?
@ What will your life be like in ten years?
@ What will English lessons be like in the future?
@ Will people still read books in 50 years?'),
('B1 6A · Speaking: The two Pablos', 'Питання для голосових відповідей у Telegram-боті (6)', 'B1', '# Speaking: The two Pablos
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I used to … · I didn''t use to … · When I was younger, … · Now I … · My favourite artist is …
@ What did you use to do in your free time when you were a child?
@ Did you use to play an instrument or draw?
@ What music did you use to listen to as a teenager?
@ What didn''t you use to like, but you like now?
@ Who is your favourite artist, musician or photographer? Why?
@ When did you last go to an art gallery or a concert?'),
('B1 6B · Speaking: Be creative', 'Питання для голосових відповідей у Telegram-боті (6)', 'B1', '# Speaking: Be creative
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I''m more … than … · The most creative person I know is … · It isn''t as … as … · I would recommend it because of … · Although …, …
@ In what ways are you creative?
@ Who is the most creative person you know?
@ Is it better to be talented or hard-working? Why?
@ Which is more creative: cooking, drawing or writing?
@ Describe a great restaurant, film or album you''d recommend.
@ Is your city more interesting than it was ten years ago?'),
('B1 6C · Speaking: Why do you think that?', 'Питання для голосових відповідей у Telegram-боті (5)', 'B1', '# Speaking: Why do you think that?
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: In my view, … · For me, … · I would say … · What makes you say that? · The reason is, … · It was absolutely …
@ What did you think of the last film you saw?
@ Describe a building in your city that you think is fantastic or horrible.
@ What''s an essential thing you take on holiday?
@ Have you ever been to a fascinating museum or exhibition?
@ Talk about a piece of modern art. Do you like it? What makes you say that?'),
('B1 6D · Speaking: An artist at work', 'Питання для голосових відповідей у Telegram-боті (5)', 'B1', '# Speaking: An artist at work
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I''ve lived here for / since … · I''ve known … since … · I haven''t … yet. · I''d like to nominate … · He / She deserves the award because …
@ How long have you lived in your town?
@ How long have you known your best friend?
@ How long have you studied English?
@ Is there anything you haven''t done yet this week?
@ Who would you nominate for a ''creative genius'' award? Why?'),
('B1 7A · Speaking: Good tourists', 'Питання для голосових відповідей у Telegram-боті (6)', 'B1', '# Speaking: Good tourists
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: If I …, I''ll … · If I could …, I''d … · A good tourist … · I''d rather … · I''d probably …
@ What will you do if the weather is nice this weekend?
@ If you could go anywhere in the world, where would you go?
@ What makes a good tourist? What do bad tourists do?
@ Would you prefer a city break or a beach resort? Why?
@ What would you do if you lost your luggage?
@ What souvenirs do you usually buy?'),
('B1 7B · Speaking: Globetrotters', 'Питання для голосових відповідей у Telegram-боті (5)', 'B1', '# Speaking: Globetrotters
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: There are plenty of … · There aren''t enough … · There are too many … · I came across … · I''d love to explore …
@ Is there enough to do in your town? Are there too many tourists?
@ Would you like to live in another country? Where?
@ Describe a time you came across something surprising when travelling.
@ Do you prefer the coast, the countryside or the mountains?
@ What''s the most beautiful natural place you''ve visited?'),
('B1 7C · Speaking: Recommendations', 'Питання для голосових відповідей у Telegram-боті (5)', 'B1', '# Speaking: Recommendations
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: You absolutely have to … · You must … · Make sure you … · Don''t leave without … · It''s famous for … · It''s one of the best things to do …
@ Recommend three places a tourist must see in your city.
@ Describe the most beautiful street or square you know.
@ What food should visitors definitely try in your country?
@ Is your town ancient, modern, peaceful or vibrant?
@ What''s one of the best things to do on a weekend in your area?'),
('B1 7D · Speaking: Why travel?', 'Питання для голосових відповідей у Telegram-боті (5)', 'B1', '# Speaking: Why travel?
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I prefer travelling by myself because … · I taught myself to … · We really enjoyed ourselves in … · Travel helps us … · The scenery was …
@ Do you prefer travelling by yourself or with others? Why?
@ Why do people travel? Why do you travel?
@ Have you ever taught yourself something?
@ Where did you really enjoy yourself on holiday?
@ Does travel open our minds? How?'),
('B1 8A · Speaking: Practical skills', 'Питання для голосових відповідей у Telegram-боті (5)', 'B1', '# Speaking: Practical skills
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I can … · I couldn''t … when I was … · I''d like to be able to … · I was able to … · I picked up … quickly.
@ What practical things can you do? (fix, repair, cook, put up shelves …)
@ What could you do when you were a child that you can''t do now?
@ What would you like to be able to do in five years?
@ Have you ever picked up a skill very quickly?
@ Would you like to set up your own business? What kind?'),
('B1 8B · Speaking: Video', 'Питання для голосових відповідей у Telegram-боті (5)', 'B1', '# Speaking: Video
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I usually watch … · It was made by … · It''s watched by … · I learn better from … because … · First you …, then you …
@ What kind of videos do you watch? Where?
@ Do you ever make, edit or share videos?
@ Do you learn better from videos or from books? Why?
@ Describe a video that went viral. Who was it made by?
@ How do you charge your phone and how long does it last?'),
('B1 8C · Speaking: Technical problems', 'Питання для голосових відповідей у Telegram-боті (5)', 'B1', '# Speaking: Technical problems
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: There''s a problem with … · It keeps … · It won''t … · Have you tried …? · Maybe you need to … · Great, it''s working now!
@ What technical problems have you had recently?
@ What do you do when your computer keeps crashing?
@ Have you ever deleted something important by mistake?
@ Roleplay: your phone won''t charge. Ask for help. / Give advice.
@ Which gadget could you not live without?'),
('B1 8D · Speaking: Learning languages', 'Питання для голосових відповідей у Telegram-боті (6)', 'B1', '# Speaking: Learning languages
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I enjoy …ing · I recommend …ing · I can''t stand …ing · I wouldn''t mind …ing · It takes a long time to … · I''m looking forward to …ing
@ What do you enjoy doing in English?
@ What do you recommend doing to learn new words?
@ Can you imagine speaking five languages? Which ones?
@ What can''t you stand doing in lessons?
@ Which do you prefer: one-to-one lessons, apps or classes?
@ What language would you like to learn next?'),
('B1 Unit 1 Review · Speaking', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: Unit 1 Review
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I get on really well with … · I look up to … because … · I''d like to be a … because … · I''m responsible for … · Excuse me, is anyone sitting here? · Is this your first time here?
@ What different groups of people are there in your life (work, college, family, hobbies)?
@ Who do you look up to? Why?
@ Have you ever had a part-time job or worked as a volunteer?
@ Which job would you like to do? Why?
@ Would a "Happy to chat bench" be a good idea where you live? Why / why not?
@ Role-play: you are on a train and want to charge your phone. Ask the person next to you, chat and end the conversation.
@ Is there anything you would like to change about your lifestyle?
@ How would you describe your lifestyle: busy or relaxed, quiet or social, normal or alternative, healthy or unhealthy? Why?'),
('B1 Unit 2 Review · Speaking', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: Unit 2 Review
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: This happened when I was … · I was … when suddenly … · Yes, I have. I saw it last year. · No, I haven''t. But I''d love to. · Sorry I''m late! My train was delayed. · I got the time wrong.
@ How many places had you lived in by the time you were fifteen?
@ Talk about a time when something went wrong (you lost or forgot something).
@ Have you ever cried at the end of a film?
@ Can you think of an example of each type of film? Which types do you like best?
@ You''re 20 minutes late for an English lesson. Apologise.
@ You missed your friend''s birthday party because you got the day wrong.
@ Talk about a place that is special to you: when did you first go there? What was it like then?
@ What is your city well known for?'),
('B1 Unit 3 Review · Speaking', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: Unit 3 Review
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: By the way, … · Moving on to the next one, … · I''m going to … · I''m meeting … on Friday. · Could you tell me where …? · Do you know if / whether …?
@ Do you enjoy watching quiz shows? Are they popular in your country?
@ What do you think you know a lot about? What don''t you know much about?
@ What are you doing after this lesson?
@ Your friend got two job offers. What advice would you give?
@ What are the advantages and disadvantages of studying in another country?
@ When was the last time you went to a stadium, a shopping mall or a police station? Why did you go there?
@ Do you need structure in your day, or do you prefer to be spontaneous?
@ What three things are NOT important to you? Why not?'),
('B1 Unit 4 Review · Speaking', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: Unit 4 Review
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: If you want to …, you have to / need to … · You mustn''t give up. · The first time I … was … · I use … to find information about … · The aim of the game is to … · There are … players in each team.
@ Your friend is fed up with their job and wants to change careers. Give three pieces of advice (Firstly… Next… Lastly…).
@ Were you competitive when you were a child? Are you competitive now?
@ Which apps do you use to learn English?
@ What are your favourite websites for news, shopping, studying?
@ Do you take part in any sports? Which ones?
@ Are you a fan of any teams or players?
@ What''s the worst hotel you''ve ever stayed in?
@ What''s the best holiday you''ve ever had?'),
('B1 Unit 5 Review · Speaking', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: Unit 5 Review
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I read a story which … · It''s about a man who … · The problem is that … · Unfortunately, … · Guess what! · I''ve got some amazing news.
@ Do you read whole articles or only the headlines?
@ How do you decide if something you see online is real or fake?
@ Do you recycle? What do you recycle?
@ Report a conversation you had this week: My friend told me that … / She said that …
@ Tell a friend a piece of good news. How do they react?
@ Have you ever broken your phone or laptop? What happened?
@ What kind of news interests you the most?
@ What will your life be like in ten years?'),
('B1 Unit 6 Review · Speaking', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: Unit 6 Review
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I used to … · I didn''t use to … · I''m more … than … · The most creative person I know is … · In my view, … · For me, …
@ Did you use to play an instrument or draw?
@ What music did you use to listen to as a teenager?
@ Who is the most creative person you know?
@ Is it better to be talented or hard-working? Why?
@ Have you ever been to a fascinating museum or exhibition?
@ Talk about a piece of modern art. Do you like it? What makes you say that?
@ Is there anything you haven''t done yet this week?
@ How long have you studied English?'),
('B1 Unit 7 Review · Speaking', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: Unit 7 Review
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: If I …, I''ll … · If I could …, I''d … · There are plenty of … · There aren''t enough … · You absolutely have to … · You must …
@ What makes a good tourist? What do bad tourists do?
@ If you could go anywhere in the world, where would you go?
@ Do you prefer the coast, the countryside or the mountains?
@ Describe a time you came across something surprising when travelling.
@ What food should visitors definitely try in your country?
@ Describe the most beautiful street or square you know.
@ Where did you really enjoy yourself on holiday?
@ Do you prefer travelling by yourself or with others? Why?'),
('B1 Unit 8 Review · Speaking', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: Unit 8 Review
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I can … · I couldn''t … when I was … · I usually watch … · It was made by … · There''s a problem with … · It keeps …
@ What practical things can you do? (fix, repair, cook, put up shelves …)
@ Have you ever picked up a skill very quickly?
@ How do you charge your phone and how long does it last?
@ Do you ever make, edit or share videos?
@ Which gadget could you not live without?
@ What technical problems have you had recently?
@ Which do you prefer: one-to-one lessons, apps or classes?
@ What do you recommend doing to learn new words?'),
('B1+ 1A · Speaking: The story of me', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: The story of me
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: This … belonged to my … · I inherited it from … · It''s not worth a lot, but it''s really special to me. · I got it when I was living / studying in … · I bought it to replace the one I''d lost. · It''s a bit damaged now, but I still love it.
@ Choose three objects that say something about you. What are they and what are they made of?
@ Where did you get each object? What were you doing at that time of your life?
@ Do you have anything that belonged to your parents or grandparents? What''s its story?
@ Do you own something that isn''t worth a lot but is very special to you? Why is it special?
@ Tell me about a time you lost something important. What had happened? Did you find it?
@ Is there something you would never throw away? Why not?
@ Have you ever bought or sold something online? What happened?
@ Describe one thing you could sell online today, as if you were writing the advert.'),
('B1+ 1B · Speaking: Less is more?', 'Питання для голосових відповідей у Telegram-боті (9)', 'B1', '# Speaking: Less is more?
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I''m definitely a … person. · I really look forward to …ing … · I''m not a big fan of … — it''s not for me. · I can''t do without … · … gives me a lot of pleasure. · I always put off …ing …
@ Minimalism or maximalism — which is more "you"? Describe your ideal room.
@ Social butterfly or stay-at-home: is your ideal evening spent alone or with other people?
@ Messy or tidy: does it give you pleasure to keep things tidy?
@ How long could you give up checking your phone? What can''t you do without?
@ Do you prefer to concentrate on one thing at a time, or are you a multitasker?
@ Do you dream about big things (a dream job, a new country) or do you appreciate what you have now?
@ Do you follow your family''s traditions, or do you have different tastes?
@ Are you a planner? What do you usually put off doing?
@ What possessions would you never throw away? Which ones could you easily do without?'),
('B1+ 1C · Speaking: Don''t forget to …', 'Питання для голосових відповідей у Telegram-боті (7)', 'B1', '# Speaking: Don''t forget to …
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: Hi, it''s … here. / This is … · I''m calling about … / I was ringing to see if … · Do you think you could …? · I wonder if you''d mind …ing … · You''ll find it on/in/next to … · You''ll need to …
@ Which household tasks do you do? Which do you hate the most? Are there any you like?
@ You''re going away for the winter. Leave a message for your neighbour: ask them to water the plants and pick up your post.
@ You''re organising a party. Leave a message for a friend: ask them to pick up the cake and some snacks on the way.
@ You left your laptop at home. Leave a message for your flatmate: explain where it is and ask them to bring it to your office.
@ You can''t come to your English lesson. Leave a polite message for your teacher and ask to move the lesson.
@ Record your own voicemail greeting for your phone.
@ Do you prefer leaving voice messages or writing texts? Why?'),
('B1+ 1D · Speaking: Your gadgets', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: Your gadgets
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: Apart from my phone/laptop, I''d say that … · I could easily live without … · One thing I''d love to have / I could do without is … · In my honest opinion, … · I would say I definitely … · I even use it …
@ Are you a technophile or a technophobe? Why?
@ List all the gadgets you use on an average day, in the order you use them.
@ How old were you when you got your first phone? What do you remember about it?
@ Apart from your phone, what gadgets do you love, and which could you live without?
@ Is there a gadget you think is a waste of money? Why?
@ What gadget would you like to have that hasn''t been invented yet? What problem would it solve?
@ Do you think people spend too much time looking at screens? What about you?
@ Could you do a digital detox for a weekend? What would be the hardest part?'),
('B1+ 2A · Speaking: Change of habit', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: Change of habit
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I''ve been … for years. Now I''d like to … · I''ve been trying to stop / start … and now it''s time to … · I haven''t been making an effort to … · I''d like to take up … · I''ve set myself a goal of … and I''m going to try to stick to it. · I keep on …ing, even though …
@ What bad habit have you been trying to break? How long have you had it?
@ What good habit would you like to start? What steps can you take?
@ Have you ever taken up a sport or hobby and then given it up? Why?
@ What do you often put off doing? Why?
@ What can''t you resist?
@ What have you been doing lately to stay healthy?
@ Are you good at setting goals and sticking to them? Give an example.
@ Which tip from the article do you think is the most useful? Why?'),
('B1+ 2B · Speaking: People pleaser', 'Питання для голосових відповідей у Telegram-боті (9)', 'B1', '# Speaking: People pleaser
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I''m (not) someone who … · I try to avoid people who … · I don''t feel comfortable …ing … · I feel guilty when … · I''m happy to … , but … · I''m sorry, but I can''t make …
@ What is a "people pleaser"? Are you one? Give examples.
@ When you get dressed, do you think about the comments people will make?
@ Do you get upset when your posts on social media don''t get many likes?
@ Do you avoid arguments? What do you do when you disagree with everyone in a group?
@ Is it easy for you to say no when a friend asks you to do them a favour?
@ Do you feel guilty when someone near you is in a bad mood?
@ Finish the sentences about you: "I try to avoid people who …", "I love places where …", "I remember a time when …".
@ Which tips for saying no would work for you? Which wouldn''t? Why?
@ A friend invites you to a party you don''t want to go to. Say no politely: reason + alternative.'),
('B1+ 2C · Speaking: That''s annoying!', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: That''s annoying!
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I can''t stand it when … · It really gets on my nerves when … · It drives me crazy when … · Don''t get me started on …! · He''s always / forever …ing … · Yes, so annoying! / That annoys me, too.
@ What''s your biggest pet hate about people''s behaviour in public?
@ What annoys you about people on public transport?
@ Talk about three things that annoy you on social media.
@ What gets on your nerves in a cinema or a restaurant?
@ Have you ever had a neighbour or flatmate who was always doing something annoying? What was it?
@ What annoys you on online video calls?
@ What bad habits do you have that might annoy other people?
@ Which "pet hates" don''t bother you at all? Why not?'),
('B1+ 2D · Speaking: Planet Earth II: Jungles', 'Питання для голосових відповідей у Telegram-боті (7)', 'B1', '# Speaking: Planet Earth II: Jungles
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: That''s a tricky one. · I''d like to say that I''d …, but … · I think that in real life I''d hesitate. · Oh, no question in my mind. I would definitely … · How do you mean? / Why''s that? · Could you say more about that?
@ Do you like wildlife programmes? Why do people enjoy them?
@ What would you do if you saw a snake in your bedroom: fight, flight or freeze?
@ You''re alone at a friend''s house at night and someone knocks on the door. What do you do?
@ A big dog is growling and coming towards you. What would you do?
@ Someone on a train drops an empty can on the floor. Would you say something?
@ Tell a story about a difficult or scary situation you were in. How did you feel?
@ Have you ever seen a pickpocket or a thief? What happened?'),
('B1+ 3A · Speaking: Working from home', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: Working from home
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I keep to a routine and work from … to … · I never switch off my phone in case … · I can''t work unless … · Even if I''m tired, I … · I try to get difficult tasks out of the way first. · I''m (not) very good at meeting deadlines.
@ Do you work or study at home? What are the main challenges?
@ Do you usually get a lot done in the morning?
@ How do you feel when you fall behind schedule?
@ Do you easily lose concentration? What steps do you take to avoid distractions?
@ Are you good at meeting deadlines? Give an example.
@ Which writer''s routine is most like yours?
@ What do you always take with you in case something happens?
@ What would you never do, even if someone paid you a lot of money?'),
('B1+ 3B · Speaking: Gig work', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: Gig work
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I''d (not) like to be my own boss because … · At my school/work we''re not allowed to … · I''ve got to … today. · I''m supposed to …, but … · I think it''s essential to … · I agree up to a point, but don''t you think that …?
@ Would you like to be your own boss? Why / why not?
@ What are the advantages and disadvantages of gig work?
@ Is gig work common where you live? What sort?
@ Tell me two things you''re not allowed to do at work or school.
@ Tell me two things you''ve got to do today.
@ What are you supposed to do this week, but probably won''t?
@ Should people be allowed to work flexibly? Why?
@ Do people work better if they are paid more?'),
('B1+ 3C · Speaking: Good question', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: Good question
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: Where should I start? · How do you mean? · Are you asking …? · I''ve done some research about the company. · One of my main strengths is that I … · I think I have a lot to offer.
@ Tell me a bit about yourself.
@ Why are you interested in this job?
@ What are your main strengths?
@ What''s your biggest weakness?
@ How would a colleague or classmate describe you?
@ Tell me about a time that you learnt from a mistake.
@ How well do you deal with stressful situations?
@ What are your long-term goals?'),
('B1+ 3D · Speaking: This or that?', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: This or that?
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I''d much rather … than … · I''d prefer to … · I prefer … to … · I''d go for … · If I had to choose, I would say … · It just suits me more.
@ What did you want to be when you were growing up?
@ Which would you rather be, a teacher or a chef? Why?
@ An actor or a journalist?
@ A farmer or a politician?
@ City or country? Where would you rather live?
@ Mountain or beach holiday?
@ Driver or passenger — which do you prefer?
@ Would you prefer to work alone or in a team?'),
('B1+ 4A · Speaking: Hoax!', 'Питання для голосових відповідей у Telegram-боті (8)', 'B1', '# Speaking: Hoax!
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: When I was a child, I planned to …, but … · Years ago I thought I would …, but of course … · I wasn''t expecting to … · I was going to …, but … · The interesting / funny thing was … · In the end, they came clean.
@ Do you know of any hoaxes? Why do you think people create them?
@ What do you think of Gavin and Billy? Was it bad or just funny?
@ Retell the story of The Shed at Dulwich or Anna Sorokin.
@ When you were a child, what did you plan to be? What happened?
@ Years ago, what did you think you would do by now?
@ When you started learning English, what weren''t you expecting?
@ What did you intend to do last year, but didn''t?
@ Have you ever made up a story or an excuse? What happened?'),
('B1+ 4B · Speaking: Documentary', 'Питання для голосових відповідей у Telegram-боті (7)', 'B1', '# Speaking: Documentary
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: Could you tell me what … is about? · Do you know where I can …? · Can I ask what you think of …? · Wasn''t it the film that …? · Don''t you think …? · I found it really powerful / a bit disappointing.
@ Do you like watching documentaries? Which types?
@ What''s your favourite documentary or film? Could you tell me what it''s about?
@ Tell me about a film you found disappointing. Why?
@ Describe a powerful or shocking film you have seen.
@ Are documentaries a good way to learn about the world? Why?
@ Pitch an idea for a documentary: what is it about, where will you film it?
@ Don''t you think social media is changing documentaries?'),
('B1+ 4C · Speaking: News', 'Питання для голосових відповідей у Telegram-боті (6)', 'B1', '# Speaking: News
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: Did you hear the news about …? · Are you following the story about …? · So, basically, what happened was … · Apparently, … / It seems that … · I saw it on the news. It''s all over the news. · Really? I had no idea! / I can hardly believe it.
@ Do you watch or listen to the news regularly? Where do you get your news?
@ What are the latest news stories in your country or city?
@ Tell me about a funny or cute news story that went viral.
@ Tell me about a current sports or celebrity news story.
@ Do you share news stories on social media? Which types?
@ Why do you think bad news travels fast?'),
('B1+ 4D · Speaking: Fake friends', 'Питання для голосових відповідей у Telegram-боті (6)', 'B1', '# Speaking: Fake friends
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: How amazing to see you! · How long is it since we''ve seen each other? · I thought you were living in … · Are you still …? · Did you ever …? · Did you know …? / Wow, that''s amazing!
@ Are you good or bad at keeping secrets? Give an example.
@ Why do you think Holly created a "secret life"? Was it a good idea?
@ Is it ever OK to post untrue information on social media?
@ Have you ever bumped into an old friend unexpectedly? What happened?
@ What has changed in your life in the last few years (work, home, hobbies, skills)?
@ Who would you like to get together with and catch up?'),
('B1+ 5A · Speaking: The customer is always right?', 'Питання для голосових відповідей у Telegram-боті (7)', 'B1', '# Speaking: The customer is always right?
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I''m phoning to make a complaint about … · I know it''s not your fault, but this isn''t good enough. · I''m really not happy with the situation. · What should we do next? · I try to stay calm so as not to … · I keep receipts so that …
@ Do you ever complain about products or services? Are you successful?
@ What kind of complainer are you: aggressive, shy or effective?
@ Is it useful to show anger when complaining? Why / why not?
@ Tell me about a time you complained. What happened?
@ What do you do in order not to lose your temper?
@ What would you do if a hotel room wasn''t clean?
@ What can go wrong in a restaurant? What do you do about it?'),
('B1+ 5B · Speaking: Too good to be true', 'Питання для голосових відповідей у Telegram-боті (7)', 'B1', '# Speaking: Too good to be true
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I''m (not) a bargain hunter. · It''s (not) worth buying … · The more …, the more … · … is getting more and more … · … is by far the best … · It''s one of the most … I''ve ever seen.
@ How would you describe yourself as a consumer?
@ Are you a bargain hunter? What was your best ever bargain?
@ Which brands are you loyal to? Why?
@ Which marketing trick do you think is the most unfair: the decoy effect, hidden fees or scarcity marketing?
@ Have you ever paid more than you intended because of a trick?
@ What''s the best advert you''ve ever seen?
@ Invent a tag line for a gym or a phone package.'),
('B1+ 5C · Speaking: Which should I buy?', 'Питання для голосових відповідей у Telegram-боті (6)', 'B1', '# Speaking: Which should I buy?
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: According to the reviews, … · From what my friend says, … · Long story short, … · It all comes down to … · Just because it''s cheap, it doesn''t mean … · The only thing is that …
@ Where do you get information before you buy something?
@ Tell me about something you bought recently. Was it a good buy?
@ Do you trust online reviews? Why / why not?
@ Which features of a good backpack (or phone) are most important for you?
@ What''s more important for you: price or quality?
@ Summarise what people say about a product you know.'),
('B1+ 5D · Speaking: I do it myself', 'Питання для голосових відповідей у Telegram-боті (6)', 'B1', '# Speaking: I do it myself
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I always … myself because … · I get my … done / cut / cleaned … · I get someone to … · We should do it ourselves. · It''s better if we get someone to do it. · It''s more professional / personal if …
@ What kind of things do you always do yourself?
@ What do you pay someone to do for you?
@ How often do you get your hair cut? Where?
@ Have you ever had something repaired? What happened?
@ Would you rather decorate a room yourself or get someone to do it? Why?
@ Plan a surprise party: what will you do yourselves and what will you get done?'),
('B1+ 6A · Speaking: In the city', 'Питання для голосових відповідей у Telegram-боті (6)', 'B1', '# Speaking: In the city
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: It''s such a … place. · It''s so … that … · It''s famous for its … · It has a great sense of community. · The easiest way to get there is to … · It''s on the corner of … / just opposite …
@ What is your favourite part of your city? Why do you like it?
@ Where would you recommend a tourist to go first? Why?
@ Which area is best for going out with friends?
@ Is there a run-down area in your city? What is it like?
@ Describe a neighbourhood you visited in another city.
@ Explain how to get from the station to your favourite café.'),
('B1+ 6B · Speaking: Great journeys', 'Питання для голосових відповідей у Telegram-боті (7)', 'B1', '# Speaking: Great journeys
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: When I …, I had to get used to … · After a while, I got used to … · I''m now completely used to … · I''m still not used to … · It was tough, but really rewarding. · It took me out of my comfort zone.
@ Have you ever made a long or difficult journey? What was challenging?
@ What is the best thing about travelling? What is the worst?
@ Which journey sounds more challenging: walking across Asia or sailing across an ocean?
@ When you started school or a new job, what did you have to get used to?
@ What are you completely used to now that was difficult at first?
@ Do you like going out of your comfort zone? Give an example.
@ Is there a special journey you have set your mind on?'),
('B1+ 6C · Speaking: City transport', 'Питання для голосових відповідей у Telegram-боті (6)', 'B1', '# Speaking: City transport
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: Could you just go through those options again? · Sorry, can you say that last bit again? · I didn''t catch what you said about … · So let me just check … · Have I got this right? · In other words, …
@ What is the best way to travel around your city? Why?
@ Have you ever used an e-scooter, a bike-share or a tuk-tuk?
@ What problems are there with transport in your city?
@ Do you avoid rush hour? How?
@ Recommend a tour or a trip in a city you know.
@ Should cities have more cycle lanes? Why?'),
('B1+ 6D · Speaking: A city of tomorrow', 'Питання для голосових відповідей у Telegram-боті (6)', 'B1', '# Speaking: A city of tomorrow
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: … is famous for its … · It''s well-known for its … · One of the best-known … is … · Another speciality of the region is … · When it comes to … · For example, … / For instance, …
@ What might be interesting about living in Shenzhen? What might you dislike?
@ How has the place where you grew up changed in your lifetime?
@ What is your city or region famous for (food, architecture, traditions)?
@ Which city in your country is a "city of tomorrow"? Why?
@ Think of a business idea for your city. What would the company do and why there?
@ What would your company motto be?'),
('B1+ 7A · Speaking: Mix-up', 'Питання для голосових відповідей у Telegram-боті (6)', 'B1', '# Speaking: Mix-up
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: Something funny happened a few days ago … · She asked me if … · He told me that … · I explained / replied / mentioned that … · It turned out that … · Funny thing is, …
@ Has a misunderstanding ever happened to you? What happened?
@ Which situation from the podcast was the most embarrassing?
@ Are there English words you often make mistakes with?
@ Tell me about a funny conversation you had recently. What did people say?
@ Retell a phone or text message conversation in reported speech.
@ Have you ever been to the wrong place or at the wrong time? What happened?'),
('B1+ 7B · Speaking: Oversharing', 'Питання для голосових відповідей у Telegram-боті (6)', 'B1', '# Speaking: Oversharing
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: That''s a good point, but … · Another thing is … · Actually, … · Don''t you think that …? · And the key thing is … · Photos are often posted / shared without …
@ What are the dangers of posting photos of yourself and others online?
@ Should parents ask their children before posting photos of them?
@ Is it OK for employers to look at job applicants'' social media?
@ Have you ever been tagged in a photo you didn''t like?
@ Do you back up your files? How?
@ What laws should be made to protect people online?'),
('B1+ 7C · Speaking: Conversation savers', 'Питання для голосових відповідей у Telegram-боті (6)', 'B1', '# Speaking: Conversation savers
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: How do you know …? · How did you get into that? · Such as? / How come? / Why''s that? · What do you mean by …? · That sounds amazing / terrible! · I''m particularly interested in …
@ Do you enjoy parties where you don''t know many people? Why?
@ What do you usually talk about with people you don''t know?
@ What do you do to keep a conversation going?
@ Talk about your job or studies. How did you get into it?
@ Talk about a recent trip or holiday.
@ Talk about a book, film or series you''re particularly interested in.'),
('B1+ 7D · Speaking: A good communicator', 'Питання для голосових відповідей у Telegram-боті (7)', 'B1', '# Speaking: A good communicator
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I (don''t) think so. · I hope so. / I hope not. · I guess so. / I suppose so. · I''d like to. / I want to. · I''m going to try (to). · I try not to.
@ Are you a good communicator?
@ In what situations do you have difficulty communicating?
@ Do you think you''re good at giving a speech?
@ Would you like to get better at talking on the phone in English?
@ Do you avoid talking to people sometimes?
@ Which is harder for you: face to face or video meetings? Why?
@ Give advice to a friend who is nervous about giving a speech.'),
('B1+ 8A · Speaking: Wise words', 'Питання для голосових відповідей у Telegram-боті (7)', 'B1', '# Speaking: Wise words
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: If I''d known …, I would have … · I should have … / I shouldn''t have … · My advice would be to make the most of … · Don''t be afraid to … · Stop worrying about … · Maybe. But if you''d …, you wouldn''t have …
@ Do you have a favourite motto? What does it mean to you?
@ Which advice from the article do you like best? Why?
@ Last night / last week, what should you have done differently?
@ When you were younger, what shouldn''t you have done?
@ If you had known then what you know now, what would you have done differently?
@ Describe a decision you regret. What advice would you give someone in that situation?
@ Do our views on the past change as we get older?'),
('B1+ 8B · Speaking: Life lessons', 'Питання для голосових відповідей у Telegram-боті (6)', 'B1', '# Speaking: Life lessons
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: When I was younger, we would always … · My grandmother would … · I used to love … · She encouraged me to … · It''s been my lifelong passion. · As a result of this, I decided to …
@ Do you have an interest that you''ve had since you were a child? How did it start?
@ Who encouraged or inspired you when you were young? What would they do?
@ Tell me three things you and your family would do when you were younger.
@ What qualities are important in a mentor?
@ Is it ever too late to learn something new? Give an example.
@ Tell me about your childhood hero.'),
('B1+ 8C · Speaking: One thing I know…', 'Питання для голосових відповідей у Telegram-боті (6)', 'B1', '# Speaking: One thing I know…
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: Thanks for coming. · Today I''m going to talk about … · This brings me to my first point. · Moving on to … · As a final point, … · Just to recap, …
@ Do you have to give presentations for work or study? On what subjects?
@ Describe a time when you had to speak in public. How did it go?
@ What makes a good or bad presentation?
@ Give a short presentation about your hobby: start, three key points, finish.
@ How will you engage your audience at the beginning?
@ Give feedback on a presentation you saw: one thing you liked, one thing to improve.'),
('B1+ 8D · Speaking: Dragons'' Den', 'Питання для голосових відповідей у Telegram-боті (6)', 'B1', '# Speaking: Dragons'' Den
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: We run a business called … · What''s special about our business is that … · The market for … is worth … · Our long-term plan is to … · We''re asking for … for a … per cent share. · I''m pleased to announce that …
@ What might be difficult about pitching an idea to wealthy investors?
@ Is there a programme like Dragons'' Den in your country?
@ Do you think Jacob made the right decision? Why?
@ Pitch your idea: a food product, an app, a delivery service or an educational tool.
@ What advice would you give someone before a business pitch?
@ Would you like to run your own business? What kind?'),
('B2 1A · Speaking: My ID', 'Питання для голосових відповідей у Telegram-боті (8)', 'B2', '# Speaking: My ID
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I would say that I''m … · I would like to think that … · In my personal life, … · In my work, I''m very … · I love nothing more than … · You will often find me …
@ How would you usually describe yourself to someone you''ve never met?
@ What has shaped your personality the most: family, language, where you live or your experiences?
@ Do you feel your personality changes when you speak a different language?
@ What have you been doing recently that you''re proud of?
@ How long have you been learning English, and what has helped you most?
@ Which family member are you most similar to? In what ways?
@ Are you more ambitious or more relaxed about work and studies?
@ What new hobby have you taken up recently — or would like to?'),
('B2 1B · Speaking: Memory', 'Питання для голосових відповідей у Telegram-боті (6)', 'B2', '# Speaking: Memory
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I clearly remember …ing … · It brings back memories of … · It totally slipped my mind. · It''s on the tip of my tongue … · My memory may be playing tricks on me, but … · I''ve tried …ing, and it really works.
@ Which is better — your short-term memory or your long-term memory? Give an example.
@ Are you good or bad at learning things by heart? What did you have to learn by heart at school?
@ Is there a song, smell or place that brings back memories for you? Describe it.
@ What do you do to remember things — notes, apps, songs, visualisation? What else would you like to try?
@ Tell a short story from your childhood: when, where, who was there, what happened? Add funny or unusual details.
@ Do you trust your memory? Has your family ever remembered the same event differently?'),
('B2 1C · Speaking: I''d much rather …', 'Питання для голосових відповідей у Telegram-боті (8)', 'B2', '# Speaking: I''d much rather …
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I''m really into … / I''m passionate about … · I''m (not) keen on … · I''m not a big fan of … · What I love about … is … · The thing I like about … is … · I''d prefer to … because …
@ What are you really into at the moment?
@ What kinds of activities are you not very keen on when you travel?
@ Would you rather visit museums or wander around the streets? Why?
@ What do you love about your city? What are you fed up of?
@ Is there anything you''re terrified of? How do you deal with it?
@ Plan a perfect day in your town for a visitor. What would you recommend?
@ Would you prefer to travel alone or with a group?
@ When was the last time you were thrilled by something?'),
('B2 1D · Speaking: Personality', 'Питання для голосових відповідей у Telegram-боті (8)', 'B2', '# Speaking: Personality
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I''d describe myself as … · I''m a bit of a … / I''m quite … · While I''m …, I can also be … · At work I''m …, whereas with friends I''m … · I try to make the best of … · It depends on the situation.
@ How would you describe your personality in three words?
@ How does your personality change at work or school compared to with friends?
@ Are you more of an introvert or an extrovert? Give examples.
@ Which of your personality traits would you like to change?
@ Describe a family member whose personality is very different from yours.
@ Are you a people person? Why/Why not?
@ When are you at your most positive — and when are you grumpy?
@ What qualities do you look for in a friend?'),
('B2 2A · Speaking: Real or virtual?', 'Питання для голосових відповідей у Telegram-боті (8)', 'B2', '# Speaking: Real or virtual?
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: … is certain to / bound to … · … is likely to … · … could / might … · … is unlikely to … · … probably won''t … · I''d say there''s a good chance that …
@ How do you think virtual reality will change education?
@ Are robots likely to replace people in your job or future job?
@ Which technology is bound to become popular in the next five years?
@ Will people ever travel in VR instead of real life? Why/Why not?
@ What gadget do you think will definitely disappear soon?
@ Is social media likely to become more or less important?
@ Would you have surgery from a doctor working remotely?
@ What do you think your life will probably look like in 2040?'),
('B2 2B · Speaking: Closer to nature', 'Питання для голосових відповідей у Telegram-боті (8)', 'B2', '# Speaking: Closer to nature
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: The majority of people … · Very few / Very little … · There''s a lack of … · There''s plenty of … · Although …, … · Despite the fact that …
@ How much time do you spend in nature each week?
@ Where do you go when you want to switch off?
@ Are there enough green spaces where you live?
@ What are the pros and cons of living in the countryside?
@ Describe your favourite natural place.
@ Should schools teach more lessons outdoors? Why?
@ What could your town do to encourage people to spend time outside?
@ Would you rather live by the sea, in the mountains or in a forest?'),
('B2 2C · Speaking: Amazing lives!', 'Питання для голосових відповідей у Telegram-боті (8)', 'B2', '# Speaking: Amazing lives!
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I''d guess / I''d imagine … · I''d have thought … · I reckon … · I get the impression that … · She''s clearly … · He''s bound to …
@ Imagine an astronaut on a six-month mission. What do you think is the hardest part?
@ What might a long-distance runner''s daily life be like?
@ Would you like an unusual life or an ordinary one? Why?
@ Which job do you think is the most rewarding?
@ What do you think your favourite celebrity is like in real life?
@ Which jobs do you imagine are the most tedious?
@ Would you spend a year living in a remote place? Why/Why not?
@ Who has the most amazing life that you know of?'),
('B2 2D · Speaking: The time traveller', 'Питання для голосових відповідей у Telegram-боті (8)', 'B2', '# Speaking: The time traveller
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: To start with, … · So, what would I do? · With that in mind, I''d … · What else? · Another possibility would be to … · And last but not least, I''d …
@ If you could travel back in time, which period would you choose and why?
@ Which famous person from history would you like to meet? What would you ask them?
@ Name a magnificent work of art and say why you like it.
@ What is the most astonishing scientific achievement in your opinion?
@ What is something precious in your country''s history or culture?
@ Would you prefer to travel to the past or the future?
@ What would you take with you on a trip back in time?
@ Is there an event in history you''d like to change?'),
('B2 3A · Speaking: Festival', 'Питання для голосових відповідей у Telegram-боті (8)', 'B2', '# Speaking: Festival
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: One idea we could consider is … · How about / What about …? · Why don''t we …? · What does everybody think about …? · Are you all happy with …? · I see your point, but …
@ Would you prefer a big, famous festival or a small local one? Why?
@ What makes a good festival atmosphere?
@ Should festivals ban single-use plastic completely?
@ How can festival-goers reduce their carbon footprint?
@ Plan a festival: agree on the name, venue, dates and three acts.
@ What eco-friendly ideas would you include at your festival?
@ Describe a festival or event you have been to. Use at least two relative clauses.
@ Should local authorities allow festivals in city parks?'),
('B2 3B · Speaking: Performers', 'Питання для голосових відповідей у Telegram-боті (8)', 'B2', '# Speaking: Performers
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: What I love about … is … · What I find difficult is … · What works for me is … · What you need to do is … · It was … that … · The thing that … is …
@ Have you ever performed in front of people? How did it feel?
@ What do you find hardest about speaking in public?
@ What works for you when you feel nervous?
@ Has a show or concert ever not lived up to your expectations?
@ Who is the best performer you have ever seen live?
@ What advice would you give someone with stage fright?
@ What is it that makes a speaker interesting to listen to?
@ Would you like a job where you perform? Why/Why not?'),
('B2 3C · Speaking: Binge-watch', 'Питання для голосових відповідей у Telegram-боті (8)', 'B2', '# Speaking: Binge-watch
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: It''s set in … around … · It''s based on … · It''s sort of a … / kind of … · It''s like a … or something. · … and that kind of thing / and stuff · The acting is …
@ What''s the last series you binge-watched? What was it about?
@ Where and when is your favourite film or series set?
@ What makes a series ''binge-worthy''?
@ Do you prefer films or series? Why?
@ Do you watch things in English? With or without subtitles?
@ Which series had the best plot twist you''ve ever seen?
@ Is binge-watching good or bad for us?
@ Describe a character you love — without saying their name.'),
('B2 3D · Speaking: Music lover?', 'Питання для голосових відповідей у Telegram-боті (10)', 'B2', '# Speaking: Music lover?
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I absolutely love … · I''m really into … · I''m a big fan of … · I couldn''t live without … · I''m not very keen on … · I can''t stand …
@ Have your music tastes changed since you were younger? How?
@ Can you play an instrument? If not, which instrument would you most like to learn?
@ Have you ever sung karaoke? What did you think of the experience?
@ Do you listen to music to motivate yourself or to help you concentrate? What type of music?
@ Which genres do you love, and which can''t you stand? Why?
@ Do you ever go to gigs or concerts? Who was the last act you saw live?
@ Who is the most famous musician from your country? What do you think of them?
@ What does it mean when someone says music is "the soundtrack to my life"? Is that true for you?
@ How important do you think music is to society in general? Is it essential or a luxury?
@ What is the first song you ever remember?'),
('B2 4A · Speaking: Making changes', 'Питання для голосових відповідей у Telegram-боті (8)', 'B2', '# Speaking: Making changes
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: This time next year, I''ll be … · By then, I''ll have … · In five years'' time, I hope I''ll … · I''m trying to cut down on … · I''d like to transform my … · To stay in shape, I …
@ Where will you be living in five years'' time?
@ What will you have achieved by the end of this year?
@ What will you be doing this time next week?
@ What healthy change would you like to make to your lifestyle?
@ What do you need to cut down on?
@ How do you stay in shape and keep mentally active?
@ Have you ever transformed your lifestyle? What happened?
@ By the time you''re sixty, what will you have done?'),
('B2 4B · Speaking: Sleep', 'Питання для голосових відповідей у Telegram-боті (8)', 'B2', '# Speaking: Sleep
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: It is often said that … · It is thought / believed that … · I''m a heavy / light sleeper. · I usually drop off … · What keeps me awake is … · What is more, …
@ Are you a heavy sleeper or a light sleeper?
@ How many hours do you usually sleep? Is it enough?
@ Do you ever have naps during the day?
@ What keeps you awake at night?
@ Do you remember your dreams? Tell me about a strange one.
@ It is thought that screens before bed are bad for us. Do you agree?
@ What advice would you give an insomniac?
@ Is sleep a waste of time? Why/Why not?'),
('B2 4C · Speaking: Keep moving', 'Питання для голосових відповідей у Telegram-боті (8)', 'B2', '# Speaking: Keep moving
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I couldn''t agree more. · That''s a fair point, but … · I see your point, but … · I agree up to a point. · On the other hand, … · As far as I''m concerned, …
@ All children should do sport at school at least once a day. Do you agree?
@ Some sports, like boxing and rugby, are too dangerous and should be banned.
@ It''s the government''s duty to provide free gyms for everyone.
@ What motivates you to exercise? What stops you?
@ Is it better to exercise alone or in a team?
@ Which is more important: strength, stamina or flexibility?
@ Do professional athletes earn too much money?
@ How can people make exercise a daily habit?'),
('B2 4D · Speaking: Ancient traditions', 'Питання для голосових відповідей у Telegram-боті (8)', 'B2', '# Speaking: Ancient traditions
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I would say that my lifestyle is different from … · Nowadays …, whereas in the past … · Traditionally / In the old days, … · They used to / would … · We still have …, but it''s … · These days, it seems like …
@ What traditions does your family preserve?
@ How has life changed between your grandparents'' generation and yours?
@ Which old traditions are under threat in your country? Why?
@ Is our modern-day lifestyle better or worse than in the past?
@ What would your grandparents do that people don''t do nowadays?
@ Which traditions do you think the next generation will keep?
@ What do you think is the biggest change caused by technology?
@ Is there a tradition you would like to bring back?'),
('B2 5A · Speaking: First day!', 'Питання для голосових відповідей у Telegram-боті (8)', 'B2', '# Speaking: First day!
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I''d been looking forward to it for ages. · By the time I arrived, … · I''d never … before. · Up to that point, … · I was so embarrassed I wanted the earth to swallow me up. · I had some time to kill, so …
@ Tell me about your first day at a new job or school. How did you feel?
@ Had you prepared for it? What had you been worried about?
@ Have you ever had an embarrassing moment with someone important?
@ What''s the best way to make a good first impression?
@ Do you find small talk easy or difficult?
@ What had you expected before you started your current job or course? Was it true?
@ Tell a story about a time when everything went wrong.
@ What advice would you give someone on their first day at work?'),
('B2 5B · Speaking: Change of plan', 'Питання для голосових відповідей у Telegram-боті (8)', 'B2', '# Speaking: Change of plan
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I was going to …, but … · I was supposed to … · I was thinking of …-ing · I was planning on …-ing · I was hoping to … · In the end, I decided to …
@ What did you want to be when you were a child? What happened to that plan?
@ Have you ever changed your plans at the last minute? Why?
@ Would you like a portfolio career with several part-time jobs?
@ Would you ever retrain for a completely different job?
@ What are the pros and cons of being an entrepreneur?
@ Which area of work would you never choose? Why?
@ Tell me about something you were going to do last year but didn''t.
@ Is it better to stay in one job or to switch often?'),
('B2 5C · Speaking: You''re on mute!', 'Питання для голосових відповідей у Telegram-боті (8)', 'B2', '# Speaking: You''re on mute!
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I can''t get … to work. · There''s something wrong with … · It keeps …-ing. · Every time I …, it … · Have you tried …-ing? · It might be worth …-ing.
@ What problems do you often have with video calls?
@ Describe a time when technology went wrong at an important moment.
@ What do you do when your internet connection keeps dropping?
@ Do you prefer online meetings or face-to-face ones? Why?
@ What are the rules of good video call behaviour?
@ Your friend''s laptop keeps crashing. Give them advice.
@ Your microphone isn''t working in an online lesson. Explain the problem.
@ Have you ever said something embarrassing when you thought you were on mute?'),
('B2 5D · Speaking: Are you a team player?', 'Питання для голосових відповідей у Telegram-боті (8)', 'B2', '# Speaking: Are you a team player?
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I''m definitely a team player. · Working alone suits me because … · I like to bounce ideas off … · We supported each other, which … · …, which was incredibly frustrating. · …, which was really fun.
@ Do you prefer working alone or in a team? Why?
@ Are you a team player? Give an example.
@ Describe a good experience of working in a team.
@ Describe a bad experience of working in a group.
@ What makes a good team leader?
@ Are you a bit of a perfectionist? Is that good or bad in a team?
@ What kind of people do you find hard to work with?
@ Should schools give more group projects? Why/Why not?'),
('B2 6A · Speaking: Pay attention!', 'Питання для голосових відповідей у Telegram-боті (8)', 'B2', '# Speaking: Pay attention!
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: My biggest distraction is … · We weren''t allowed to … · Our teachers let us … · … needs doing / needs to be done. · I think phones should be … · One thing that helps me focus is …
@ What distracts you most when you study or work?
@ How often do you check your phone? What triggers it?
@ What rules did you have to follow at school? What weren''t you allowed to do?
@ Should phones be forbidden in classrooms?
@ What jobs at home need doing at the moment?
@ Are you good at multitasking?
@ What do you do when you procrastinate?
@ What tips would you give someone who can''t concentrate?'),
('B2 6B · Speaking: Quiet', 'Питання для голосових відповідей у Telegram-боті (8)', 'B2', '# Speaking: Quiet
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I''d say I''m quite introverted / extroverted. · My teacher once told me to … · My parents always advised me not to … · She asked me to … · He insisted on …-ing. · I regret …-ing.
@ Are you more of an introvert or an extrovert?
@ Do you prefer working in an open-plan office or a quiet room?
@ What do you think of team-building activities?
@ What''s the best advice anyone has ever given you? Report it.
@ Has a teacher or boss ever told you to do something you didn''t want to do?
@ Have you ever apologised for something you didn''t do?
@ Do schools and workplaces favour extroverts? Why?
@ How do you recharge after a busy day?'),
('B2 6C · Speaking: Here''s my advice', 'Питання для голосових відповідей у Telegram-боті (8)', 'B2', '# Speaking: Here''s my advice
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: Can I ask your advice about …? · What would you advise me to do? · Have you considered …-ing? · It might be a good idea to … · If I were you, I''d … · Don''t take this the wrong way, but …
@ Your friend wants to quit university to play in a band, but isn''t very good. What do you say?
@ Your friend needs a new car but spends all their money on clothes. Advise them.
@ A colleague is always late for meetings. How would you tell them?
@ Who do you usually ask for advice? Why?
@ What''s the worst advice you''ve ever been given?
@ Do you find it easy to take advice?
@ Is it better to be honest or kind when giving advice?
@ What helps you take your mind off stress?'),
('B2 6D · Speaking: Would I lie to you?', 'Питання для голосових відповідей у Telegram-боті (8)', 'B2', '# Speaking: Would I lie to you?
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: Let me think. · That''s a good question. · That''s an interesting question. · I''ll have to think about this. · I''m just trying to remember. · That''s a difficult question for me to answer.
@ Tell a story about meeting someone famous — true or false?
@ Tell a story about the strangest thing you have ever eaten.
@ Tell a story about a time you got lost.
@ Tell a story about an unusual talent or hobby you have.
@ Tell a story about the most embarrassing moment of your life.
@ Are you good at telling when someone is lying? How?
@ Is it ever OK to lie? When?
@ What gives people away when they''re lying?'),
('B2 7A · Speaking: An unexpected passion', 'Питання для голосових відповідей у Telegram-боті (8)', 'B2', '# Speaking: An unexpected passion
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: It must have been … · He might / could have … · She can''t have … · It came like a bolt from the blue. · By chance, … · It was a real stroke of luck.
@ What are your passions? How did you become interested in them?
@ Have you ever suddenly developed an interest in something new?
@ If you could suddenly develop any skill, what would it be?
@ Tell me about a chance event that changed your life.
@ Your friend didn''t come to your party and didn''t call. What might have happened?
@ A famous singer cancelled a concert at the last minute. Speculate why.
@ What was the most life-changing decision you''ve made?
@ Do you believe in luck or in hard work?'),
('B2 7B · Speaking: I wish!', 'Питання для голосових відповідей у Telegram-боті (8)', 'B2', '# Speaking: I wish!
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I wish I''d … · If only I hadn''t … · I should have … · I shouldn''t have … · I wish I could … · It turned out to be a blessing in disguise.
@ Is there anything you wish you had done differently at school?
@ What''s something you should have done last year but didn''t?
@ Have you ever missed the boat with an opportunity?
@ Tell me about something that turned out to be a blessing in disguise.
@ What''s something people think is fun, but isn''t your cup of tea?
@ Have you ever thought the grass was greener on the other side?
@ What skill do you wish you had right now?
@ Is it useful to have regrets? Why/Why not?'),
('B2 7C · Speaking: Let me explain', 'Питання для голосових відповідей у Telegram-боті (8)', 'B2', '# Speaking: Let me explain
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: To begin with, you''ll want to … · The next step is to … · Once you''ve done that, … · I would recommend …-ing · It''s essential that you … · If you want, you can …
@ Explain how to make your favourite dish.
@ Explain how you make tea or coffee — exactly the way you like it.
@ Explain how to use an app you use every day.
@ Explain how to plan a trip abroad.
@ Explain a task you do in your job or studies.
@ What is the most difficult thing you''ve ever had to explain to someone?
@ Who is good at explaining things in your life? Why?
@ Do you prefer learning from videos, books or people?'),
('B2 7D · Speaking: Hard work or talent?', 'Питання для голосових відповідей у Telegram-боті (8)', 'B2', '# Speaking: Hard work or talent?
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: On the one hand, … On the other hand, … · However, … · …, though … · Even so, … · Having said that, … · You can''t get far on talent alone.
@ What are you good at? Is it talent or practice?
@ Which is more important: talent or hard work?
@ Which talents run in your family?
@ What do you have to work really hard at?
@ Name three talents you wish you had and say why.
@ Can anyone become an expert with 10,000 hours of practice?
@ Are there any negative sides to being very talented?
@ Who do you know who succeeded through hard work alone?'),
('B2 8A · Speaking: A new way of living', 'Питання для голосових відповідей у Telegram-боті (8)', 'B2', '# Speaking: A new way of living
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: Having lived in …, I … · Living with …, you … · The main advantage is … · The downside is … · Can you go into a bit more detail? · Can you give us an example?
@ What are the pros and cons of living with other people?
@ Would you like to live in a co-living space? Why/Why not?
@ Do you feel part of a community where you live?
@ What can go wrong in shared accommodation?
@ What do you have in common with the people you live with?
@ If you could live anywhere in any kind of home, what would you choose?
@ How does where you live affect your life?
@ Is privacy or community more important to you?'),
('B2 8B · Speaking: If the world …', 'Питання для голосових відповідей у Telegram-боті (8)', 'B2', '# Speaking: If the world …
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: Unless …, … · As long as …, … · Provided that …, … · Even if …, … · If everyone …, there would … · This would lead to …
@ What world issues worry you most? Why?
@ What if everyone spoke the same language?
@ What if all work was done by robots?
@ What if housing was free?
@ What if cars were banned in cities?
@ What if money hadn''t been invented?
@ Is it important to save endangered languages? Why?
@ Which world problem could we solve in the next 20 years, provided that we work together?'),
('B2 8C · Speaking: Online communities', 'Питання для голосових відповідей у Telegram-боті (8)', 'B2', '# Speaking: Online communities
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: I''d like to start off by saying … · The first point I''d like to make is … · This is true for three main reasons. Firstly, … · A good example of this is … · For instance, … · The evidence suggests that …
@ Online communities are the best way to connect with people like you.
@ Social media has killed the art of conversation.
@ The online world makes us only mix with people who share our world view.
@ Online education is better than being in a physical classroom.
@ Social media is the best way to make friends.
@ The internet encourages us to spend too much time alone.
@ Which online communities do you belong to?
@ Do you know your neighbours? Can social media help?'),
('B2 8D · Speaking: Second shot', 'Питання для голосових відповідей у Telegram-боті (8)', 'B2', '# Speaking: Second shot
> Відповідай голосом, 30–60 секунд на питання. Спробуй вжити фрази: One of the biggest problems is … · According to our research, … · On top of this, … · One solution to the problem could be … · The purpose of our project is to … · The project is run by …
@ What situations can lead to people becoming homeless?
@ What kinds of things could help homeless people back into society?
@ What do you think of the ''pay it forward'' idea?
@ Plan a project to help people in need: what problem does it solve?
@ Who will run your project and what do you need to make it happen?
@ Have you ever volunteered? What did you do?
@ Who has helped you get to where you are now?
@ Do you believe everyone deserves a second chance?')
) as v(title, description, level, text)
where not exists (select 1 from public.cabinet_task_templates t where t.title = v.title);

select count(*) as speaking_templates from public.cabinet_task_templates where title like '%Speaking%';
