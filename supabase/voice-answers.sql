-- =====================================================================
--  ГОЛОСОВІ ВІДПОВІДІ (сайт і Telegram-бот)
--  Запускати після task-results.sql і telegram-setup.sql.
--  Supabase → SQL Editor → New query → встав увесь цей файл → Run.
--  Скрипт можна запускати повторно.
-- =====================================================================

-- 1. Приватне сховище для аудіо (до 20 МБ на файл)
insert into storage.buckets (id, name, public, file_size_limit)
values ('voice-answers', 'voice-answers', false, 20971520)
on conflict (id) do update set public = false, file_size_limit = 20971520;

-- Учень завантажує лише у свою папку (перша папка шляху = його id)
drop policy if exists "voice: student uploads own" on storage.objects;
create policy "voice: student uploads own" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'voice-answers' and (storage.foldername(name))[1] = auth.uid()::text);

-- Слухати: учень — свої записи, викладач — усі
drop policy if exists "voice: read own or teacher" on storage.objects;
create policy "voice: read own or teacher" on storage.objects
  for select to authenticated
  using (bucket_id = 'voice-answers' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_teacher()));

-- Видаляти — лише викладач
drop policy if exists "voice: teacher deletes" on storage.objects;
create policy "voice: teacher deletes" on storage.objects
  for delete to authenticated
  using (bucket_id = 'voice-answers' and public.is_teacher());

-- 2. Стан розмови з ботом (яке питання учень зараз озвучує)
create table if not exists public.bot_sessions (
  chat_id     bigint primary key,
  profile_id  uuid not null references public.profiles(id) on delete cascade,
  task_id     bigint references public.cabinet_tasks(id) on delete cascade,
  step        int not null default 0,
  answers     jsonb not null default '[]'::jsonb,
  updated_at  timestamptz not null default now()
);
alter table public.bot_sessions enable row level security;   -- без політик: лише бот

-- 3. Сповіщення про нове завдання тепер містить id завдання (для кнопки «Відповісти голосом»)
create or replace function public.tg_on_task() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  perform tg_notify(jsonb_build_object('type', 'task_new', 'student_id', new.student_id, 'title', new.title, 'task_id', new.id));
  return new;
end $$;

-- 4. Оновити налаштування бота
select public.tg_notify('{"type":"setup"}'::jsonb);

select 'готово' as status;
