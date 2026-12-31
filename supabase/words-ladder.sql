-- =====================================================================
--  «ДРАБИНА» В ПОВТОРЕННІ СЛІВ: речення учнів зі словами (перевіряє AI)
--  Supabase → SQL Editor → New query → встав → Run. Можна запускати повторно.
--  Потрібен секрет GROQ_API_KEY (уже додано для розшифровки голосових).
-- =====================================================================

create table if not exists public.word_sentences (
  id          bigint generated always as identity primary key,
  student_id  uuid not null references public.profiles(id) on delete cascade,
  word_id     bigint references public.cabinet_words(id) on delete set null,
  en          text not null default '',
  ua          text not null default '',
  sentence    text not null,
  ok          boolean,
  feedback    text not null default '',
  corrected   text not null default '',
  source      text not null default 'bot',
  created_at  timestamptz not null default now()
);
create index if not exists word_sentences_student_idx on public.word_sentences(student_id, created_at desc);
alter table public.word_sentences enable row level security;

-- учень бачить свої речення, викладач — усі; пише в таблицю лише сервер (бот)
drop policy if exists "word_sentences read" on public.word_sentences;
create policy "word_sentences read" on public.word_sentences
  for select to authenticated using (student_id = auth.uid() or public.is_teacher());

drop policy if exists "word_sentences teacher delete" on public.word_sentences;
create policy "word_sentences teacher delete" on public.word_sentences
  for delete to authenticated using (public.is_teacher());

select 'готово' as status;
