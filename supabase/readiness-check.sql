-- =====================================================================
--  ПЕРЕВІРКА ГОТОВНОСТІ ДО ЗАПУСКУ БОТА
--  Нічого не змінює, лише показує таблицю.
--  Supabase → SQL Editor → New query → встав → Run.
--  Спочатку йдуть учні, яким щось треба налаштувати.
-- =====================================================================

with crm_all as (      -- усі учні в CRM; ended = у картці стоїть дата завершення, яка вже минула
  select id as crm_id,
         data->>'name' as crm_name,
         nullif(data->>'profileId', '') as profile_id,
         nullif(data->>'end', '') as end_date,
         coalesce(data->>'end', '') <> '' and data->>'end' < to_char(current_date, 'YYYY-MM-DD') as ended
  from public.crm_students
),
crm as (               -- активні + завершені, але прив'язані до активного кабінету (можливо, дату забули прибрати)
  select * from crm_all c
  where not c.ended
     or exists (select 1 from public.profiles pp where pp.id::text = c.profile_id and pp.role = 'student' and pp.active)
),
p as (                 -- кабінети учнів
  select id, full_name, email, level, telegram_chat_id
  from public.profiles
  where role = 'student' and active
),
w as (                 -- слова
  select student_id, count(*) as n, count(*) filter (where due <= current_date) as due_now
  from public.cabinet_words group by student_id
),
l as (                 -- уроки в кабінеті
  select student_id, count(*) as n, count(*) filter (where status = 'done') as done
  from public.cabinet_lessons group by student_id
),
t as (                 -- відкриті завдання
  select student_id, count(*) as n from public.cabinet_tasks group by student_id
),
j as (
  select c.crm_id, c.crm_name, c.profile_id as crm_profile, coalesce(c.ended, false) as ended, c.end_date,
         p.id as pid, p.full_name, p.email, p.level, p.telegram_chat_id,
         coalesce(w.n, 0) as words, coalesce(w.due_now, 0) as words_due,
         coalesce(l.n, 0) as lessons, coalesce(l.done, 0) as lessons_done,
         coalesce(t.n, 0) as tasks
  from crm c
  full join p on p.id::text = c.profile_id
  left join w on w.student_id = p.id
  left join l on l.student_id = p.id
  left join t on t.student_id = p.id
)
select
  coalesce(crm_name, full_name, '?') as "Учень",
  case when pid is null then '❌' else '✅' end as "Кабінет",
  case
    when crm_id is null then '— немає в CRM'
    when ended then '⛔ завершено ' || end_date
    when crm_profile is null then '❌ не прив''язаний'
    when pid is null then '⚠️ кабінет не знайдено'
    else '✅'
  end as "Розклад у боті",
  case when pid is null then '—' when telegram_chat_id is not null then '✅' else '⏳' end as "Telegram",
  coalesce(nullif(level, ''), case when pid is null then '—' else '❌' end) as "Рівень",
  words as "Слів", words_due as "Слів на сьогодні",
  lessons_done || ' / ' || lessons as "Уроків пройдено / всього",
  tasks as "Завдань",
  coalesce(nullif(concat_ws('; ',
    case when ended then 'у CRM стоїть дата завершення ' || end_date || ' — прибрати, якщо учень продовжує' end,
    case when crm_id is not null and crm_profile is null then 'створити кабінет або прив''язати існуючий у CRM' end,
    case when crm_id is not null and crm_profile is not null and pid is null then 'перевірити прив''язку в CRM (кабінет видалено або вимкнено)' end,
    case when crm_id is null and pid is not null then 'прив''язати кабінет до учня в CRM (інакше немає розкладу в боті)' end,
    case when pid is not null and coalesce(level, '') = '' then 'вказати рівень (для 🎲 питань)' end,
    case when pid is not null and words = 0 then 'немає слів — додати уроки/слова (для 📚)' end,
    case when pid is not null and telegram_chat_id is null then 'надіслати інструкцію з підключення Telegram' end
  ), ''), '✅ усе готово') as "Що зробити",
  email as "Email кабінету"
from j
order by
  (ended or pid is null or crm_id is null or crm_profile is null or coalesce(level, '') = '' or words = 0) desc,
  "Учень";
