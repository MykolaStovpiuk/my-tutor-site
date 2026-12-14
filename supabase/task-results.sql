-- =====================================================================
--  РЕЗУЛЬТАТИ ЗАВДАНЬ — відповіді учнів, прогрес і коментарі викладача
--  Supabase → SQL Editor → New query → встав увесь цей файл → Run.
--  Скрипт можна запускати повторно: він нічого не зламає і не видалить.
--  (Потрібно, щоб уже був запущений cabinet-setup.sql.)
-- =====================================================================

-- Вправи всередині завдання (якщо порожньо — завдання як і раніше лише посилання)
alter table public.cabinet_tasks add column if not exists content jsonb;

-- Кожна спроба учня: усі відповіді, результат, коментар викладача
create table if not exists public.cabinet_attempts (
  id               bigint generated always as identity primary key,
  student_id       uuid not null references public.profiles(id) on delete cascade,
  task_id          bigint references public.cabinet_tasks(id) on delete cascade,
  review_key       text,                       -- для повторень уроків/юнітів
  title            text not null default '',
  answers          jsonb not null default '[]'::jsonb,
  score            int  not null default 0,    -- правильних відповідей
  total            int  not null default 0,    -- відповідей, які перевіряються автоматично
  open_count       int  not null default 0,    -- відкритих питань (перевіряє викладач)
  completed        boolean not null default false,
  teacher_comment  text not null default '',
  comment_at       timestamptz,
  seen_by_teacher  boolean not null default false,
  created_at       timestamptz not null default now()
);
create index if not exists cabinet_attempts_student_idx on public.cabinet_attempts(student_id);
create index if not exists cabinet_attempts_task_idx    on public.cabinet_attempts(task_id);

alter table public.cabinet_attempts enable row level security;

-- Учень бачить свої спроби, викладач — усі
drop policy if exists "attempts: read own or teacher" on public.cabinet_attempts;
create policy "attempts: read own or teacher" on public.cabinet_attempts
  for select to authenticated
  using (student_id = auth.uid() or public.is_teacher());

-- Учень додає лише свої спроби і не може сам написати коментар викладача
drop policy if exists "attempts: student inserts own" on public.cabinet_attempts;
create policy "attempts: student inserts own" on public.cabinet_attempts
  for insert to authenticated
  with check (
    public.is_teacher()
    or (student_id = auth.uid() and teacher_comment = '' and seen_by_teacher = false)
  );

-- Змінювати (коментар, зарахувати відповідь) і видаляти — лише викладач
drop policy if exists "attempts: teacher updates" on public.cabinet_attempts;
create policy "attempts: teacher updates" on public.cabinet_attempts
  for update to authenticated
  using (public.is_teacher()) with check (public.is_teacher());

drop policy if exists "attempts: teacher deletes" on public.cabinet_attempts;
create policy "attempts: teacher deletes" on public.cabinet_attempts
  for delete to authenticated
  using (public.is_teacher());

-- Готово. Перевірка: має показати 0 (таблиця створена й поки порожня)
select count(*) as attempts from public.cabinet_attempts;
