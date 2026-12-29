-- =====================================================================
--  РОЗШИФРОВКА ГОЛОСОВИХ ВІДПОВІДЕЙ + ПОШУК ПОМИЛОК (Groq)
--  1) Спершу додайте секрет GROQ_API_KEY у Supabase → Edge Functions → Secrets.
--  2) Потім запустіть цей файл: SQL Editor → New query → встав → Run.
--  Скрипт можна запускати повторно.
-- =====================================================================

-- Сповіщення про виконану роботу тепер передає ще й id спроби,
-- щоб бот міг розшифрувати голосові саме в ній.
create or replace function public.tg_on_attempt() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.completed then
    perform tg_notify(jsonb_build_object('type', 'attempt', 'id', new.id, 'student_id', new.student_id, 'title', new.title,
      'score', new.score, 'total', new.total, 'open_count', new.open_count, 'is_task', new.task_id is not null));
  end if;
  return new;
end $$;

select 'готово' as status;

-- Перевірка на вже існуючій роботі (необов'язково):
-- знайти останню спробу з голосовими відповідями…
--   select id, title, created_at from public.cabinet_attempts
--   where answers::text like '%"type": "voice"%' order by id desc limit 5;
-- …і розшифрувати її (підставте id):
--   select public.tg_notify('{"type":"transcribe","id":123}'::jsonb);
