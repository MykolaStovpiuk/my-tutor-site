-- =====================================================================
--  БОТ: 🎲 ВИПАДКОВІ ПИТАННЯ, 📚 ПОВТОРЕННЯ СЛІВ, ➕ СВОЇ СЛОВА
--  Запускати після voice-answers.sql.
--  Supabase → SQL Editor → New query → встав увесь цей файл → Run.
--  Скрипт можна запускати повторно.
-- =====================================================================

-- 1. Сесія бота тепер буває двох видів: завдання ('task') або випадкове питання ('random')
alter table public.bot_sessions add column if not exists kind  text not null default 'task';
alter table public.bot_sessions add column if not exists extra jsonb;

-- 2. Оновити команди бота (меню /random, /words, /add)
select public.tg_notify('{"type":"setup"}'::jsonb);

select 'готово' as status;

-- 3. (Необов'язково, запускати окремо, коли захочете) — розіслати всім підключеним учням
--    повідомлення про нові кнопки разом з оновленою клавіатурою:
-- select public.tg_notify('{"type":"announce"}'::jsonb);
