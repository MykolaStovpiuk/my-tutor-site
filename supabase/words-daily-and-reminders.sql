-- =====================================================================
--  1) РОЗПОДІЛ НАКОПИЧЕНИХ СЛІВ: не більше 20 на день кожному учню
--  2) ДЕННА ПОРЦІЯ СЛІВ У БОТІ (20 + кнопка «Ще 10»)
--  3) НАГАДУВАННЯ ПРО УРОК ЗА ГОДИНУ
--  Supabase → SQL Editor → New query → встав увесь файл → Run.
--  Запускати ОДИН раз (розподіл слів при повторному запуску лише ще раз розкладе ті, що «на сьогодні»).
-- =====================================================================

-- ---------- 1. Розподіл слів ----------
-- Резервна копія дат повторення (на випадок, якщо захочете повернути як було)
create table if not exists public.cabinet_words_due_backup_20261231 as
  select id, student_id, box, due from public.cabinet_words;

-- Усі слова, які «на сьогодні або раніше», розкладаємо по 20 на день:
-- спершу ті, що учень уже вчив (box > 0), далі — за порядком уроків.
with q as (
  select id,
         row_number() over (partition by student_id order by box desc, added, lesson_id nulls last, id) as rn
  from public.cabinet_words
  where due <= current_date
)
update public.cabinet_words w
set due = current_date + ((q.rn - 1) / 20)::int
from q
where q.id = w.id;

-- ---------- 2. Скільки слів учень повторив сьогодні в боті ----------
create table if not exists public.bot_daily (
  profile_id uuid not null references public.profiles(id) on delete cascade,
  day        date not null,
  words      int  not null default 0,
  extra      int  not null default 0,
  primary key (profile_id, day)
);
alter table public.bot_daily enable row level security;

-- ---------- 3. Нагадування про урок за годину ----------
create table if not exists public.bot_reminders_sent (
  id      text primary key,
  sent_at timestamptz not null default now()
);
alter table public.bot_reminders_sent enable row level security;

do $$ begin perform cron.unschedule('tg-lesson-remind'); exception when others then null; end $$;
select cron.schedule('tg-lesson-remind', '*/5 * * * *', $$ select public.tg_notify('{"type":"lesson_remind"}'::jsonb) $$);

-- старі записи про надіслані нагадування прибираємо раз на тиждень
do $$ begin perform cron.unschedule('tg-reminders-cleanup'); exception when others then null; end $$;
select cron.schedule('tg-reminders-cleanup', '30 3 * * 1',
  $$ delete from public.bot_reminders_sent where sent_at < now() - interval '14 days';
     delete from public.bot_daily where day < current_date - 30 $$);

-- ---------- Перевірка ----------
select p.full_name as "Учень",
       count(*) filter (where w.due <= current_date) as "Слів на сьогодні",
       max(w.due) as "Останнє слово заплановано на"
from public.cabinet_words w join public.profiles p on p.id = w.student_id
group by p.full_name order by p.full_name;

-- Повернути старі дати (якщо раптом потрібно):
-- update public.cabinet_words w set due = b.due from public.cabinet_words_due_backup_20261231 b where b.id = w.id;
