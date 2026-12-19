-- =====================================================================
--  TELEGRAM-БОТ — сповіщення учням і викладачу
--  Запускати ПІСЛЯ того, як функцію telegram-bot розгорнуто в
--  Supabase → Edge Functions і додано секрет TELEGRAM_BOT_TOKEN.
--  Supabase → SQL Editor → New query → встав увесь цей файл → Run.
--  Скрипт можна запускати повторно.
-- =====================================================================

-- 0. Розширення: HTTP-запити з бази і розклад (щоденні нагадування)
create extension if not exists pg_net;
create extension if not exists pg_cron;

-- 1. Telegram у профілі
alter table public.profiles add column if not exists telegram_chat_id bigint;
alter table public.profiles add column if not exists telegram_linked_at timestamptz;

-- 2. Налаштування бота (бачить лише сама база і функція бота)
create table if not exists public.bot_config (
  id            int primary key default 1 check (id = 1),
  function_url  text not null,
  hook_secret   text not null,
  bot_username  text
);
alter table public.bot_config enable row level security;   -- без політик: з сайту не прочитати

insert into public.bot_config (id, function_url, hook_secret)
values (1, 'https://lkvactsotpbkwuacepgq.supabase.co/functions/v1/telegram-bot',
        replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''))
on conflict (id) do update set function_url = excluded.function_url;

-- 3. Одноразові коди для підключення (учень натискає кнопку в кабінеті)
create table if not exists public.telegram_link_codes (
  code        text primary key,
  user_id     uuid not null references public.profiles(id) on delete cascade,
  created_at  timestamptz not null default now()
);
alter table public.telegram_link_codes enable row level security;  -- без політик

create or replace function public.telegram_new_link_code()
returns jsonb language plpgsql security definer set search_path = public as $$
declare c text; bot text;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  delete from telegram_link_codes where user_id = auth.uid() or created_at < now() - interval '1 day';
  c := replace(gen_random_uuid()::text, '-', '');
  insert into telegram_link_codes(code, user_id) values (c, auth.uid());
  select bot_username into bot from bot_config where id = 1;
  return jsonb_build_object('code', c, 'bot', bot);
end $$;

create or replace function public.telegram_unlink()
returns void language sql security definer set search_path = public as $$
  update profiles set telegram_chat_id = null, telegram_linked_at = null where id = auth.uid();
$$;

grant execute on function public.telegram_new_link_code() to authenticated;
grant execute on function public.telegram_unlink() to authenticated;

-- 4. Відправка події у функцію бота
create or replace function public.tg_notify(payload jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare cfg bot_config;
begin
  select * into cfg from bot_config where id = 1;
  if cfg is null then return; end if;
  perform net.http_post(
    url     := cfg.function_url,
    body    := payload,
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-hook-secret', cfg.hook_secret)
  );
exception when others then
  raise warning 'tg_notify: %', sqlerrm;   -- сповіщення ніколи не ламає збереження
end $$;
revoke execute on function public.tg_notify(jsonb) from public, anon, authenticated;

-- 5. Тригери
-- 5a. Нове завдання → учню
create or replace function public.tg_on_task() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  perform tg_notify(jsonb_build_object('type', 'task_new', 'student_id', new.student_id, 'title', new.title));
  return new;
end $$;
drop trigger if exists tg_task_new on public.cabinet_tasks;
create trigger tg_task_new after insert on public.cabinet_tasks
  for each row execute function public.tg_on_task();

-- 5b. Коментар викладача → учню
create or replace function public.tg_on_comment() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if coalesce(new.teacher_comment, '') <> '' and new.teacher_comment is distinct from old.teacher_comment then
    perform tg_notify(jsonb_build_object('type', 'comment', 'student_id', new.student_id,
                                         'title', new.title, 'comment', new.teacher_comment));
  end if;
  return new;
end $$;
drop trigger if exists tg_attempt_comment on public.cabinet_attempts;
create trigger tg_attempt_comment after update of teacher_comment on public.cabinet_attempts
  for each row execute function public.tg_on_comment();

-- 5c. Учень завершив завдання / повторення → викладачу
create or replace function public.tg_on_attempt() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.completed then
    perform tg_notify(jsonb_build_object('type', 'attempt', 'student_id', new.student_id, 'title', new.title,
      'score', new.score, 'total', new.total, 'open_count', new.open_count, 'is_task', new.task_id is not null));
  end if;
  return new;
end $$;
drop trigger if exists tg_attempt_done on public.cabinet_attempts;
create trigger tg_attempt_done after insert on public.cabinet_attempts
  for each row execute function public.tg_on_attempt();

-- 6. Щоденне нагадування о 18:00 за Києвом (16:00 UTC взимку)
do $$ begin perform cron.unschedule('tg-daily'); exception when others then null; end $$;
select cron.schedule('tg-daily', '0 16 * * *', $$ select public.tg_notify('{"type":"daily"}'::jsonb) $$);

-- 7. Підключити бота до Telegram (функція сама налаштує webhook і запам'ятає ім'я бота)
select public.tg_notify('{"type":"setup"}'::jsonb);

-- Готово. Зачекайте 5 секунд і запустіть перевірку окремо:
--   select bot_username from public.bot_config;
-- Має показати ім'я вашого бота. Якщо порожньо — див. інструкцію (крок «Якщо не спрацювало»).
