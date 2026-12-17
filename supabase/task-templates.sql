-- =====================================================================
--  БІБЛІОТЕКА ЗАВДАНЬ — ваші власні шаблони завдань
--  Supabase → SQL Editor → New query → встав увесь цей файл → Run.
--  Скрипт можна запускати повторно: він нічого не зламає і не видалить.
--  (Потрібно, щоб уже був запущений cabinet-setup.sql.)
-- =====================================================================

create table if not exists public.cabinet_task_templates (
  id           bigint generated always as identity primary key,
  title        text not null,
  description  text not null default '',
  level        text not null default '',
  text         text not null default '',      -- пояснення і вправи у форматі завдань
  url          text not null default '',
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

alter table public.cabinet_task_templates enable row level security;

-- Бачить і змінює шаблони лише викладач
drop policy if exists "templates: teacher only" on public.cabinet_task_templates;
create policy "templates: teacher only" on public.cabinet_task_templates
  for all to authenticated
  using (public.is_teacher()) with check (public.is_teacher());

-- Готово. Перевірка: має показати 0 (таблиця створена й поки порожня)
select count(*) as templates from public.cabinet_task_templates;
