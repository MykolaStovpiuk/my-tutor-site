-- =====================================================================
--  РОЗКЛАД ДЛЯ УЧНІВ + ЗАПИТИ НА ПЕРЕНЕСЕННЯ + СПОВІЩЕННЯ В TELEGRAM
--  Запускати після schedule-setup.sql, task-results.sql і telegram-setup.sql.
--  Supabase → SQL Editor → New query → встав увесь цей файл → Run.
--  Скрипт можна запускати повторно.
--
--  Звʼязок «учень у розкладі ↔ кабінет на сайті» — поле «Кабінет учня»
--  у картці студента на сторінці «Розклад і оплати».
-- =====================================================================

-- ---------- 1. Запити учнів на перенесення / скасування ----------
create table if not exists public.lesson_requests (
  id              bigint generated always as identity primary key,
  profile_id      uuid not null references public.profiles(id) on delete cascade,
  crm_student_id  text not null,
  lesson_id       text not null,
  lesson_date     date not null,
  lesson_time     text not null,
  kind            text not null check (kind in ('move','cancel')),
  new_date        date,
  new_time        text,
  note            text not null default '',
  status          text not null default 'pending' check (status in ('pending','approved','declined','withdrawn')),
  decision        text,
  created_at      timestamptz not null default now(),
  decided_at      timestamptz
);
create index if not exists lesson_requests_status_idx on public.lesson_requests(status);
alter table public.lesson_requests enable row level security;

drop policy if exists "requests: read own or teacher" on public.lesson_requests;
create policy "requests: read own or teacher" on public.lesson_requests
  for select to authenticated using (profile_id = auth.uid() or public.is_teacher());
-- додавати й змінювати — лише через функції нижче

-- Мінімальний час до уроку, коли ще можна попросити перенесення
create or replace function public.lesson_request_min_hours() returns int
language sql immutable as $$ select 1 $$;

-- ---------- 2. Розклад учня (без цін, оплат і нотаток) ----------
create or replace function public.my_schedule()
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare sid text; s jsonb;
begin
  if auth.uid() is null then return null; end if;
  select id, data into sid, s from crm_students where data->>'profileId' = auth.uid()::text order by id limit 1;
  if sid is null then return null; end if;
  return jsonb_build_object(
    'student', jsonb_build_object(
      'id', sid,
      'slots',    coalesce(s->'slots', '[]'::jsonb),
      'schedule', coalesce(s->'schedule', '[]'::jsonb),
      'pauses',   coalesce(s->'pauses', '[]'::jsonb),
      'start',    coalesce(s->>'start', ''),
      'end',      coalesce(s->>'end', '')),
    'lessons', coalesce((
      select jsonb_agg(jsonb_build_object('id', l.id) || (l.data - 'price'))
      from crm_lessons l
      where l.data->>'studentId' = sid
        and l.data->>'date' >= to_char(current_date - 31, 'YYYY-MM-DD')
        and l.data->>'date' <= to_char(current_date + 62, 'YYYY-MM-DD')), '[]'::jsonb),
    'requests', coalesce((
      select jsonb_agg(to_jsonb(r) order by r.created_at desc)
      from lesson_requests r
      where r.profile_id = auth.uid() and r.created_at > now() - interval '30 days'), '[]'::jsonb),
    'min_hours', lesson_request_min_hours());
end $$;
grant execute on function public.my_schedule() to authenticated;

-- ---------- 3. Учень надсилає запит ----------
create or replace function public.request_lesson_change(
  p_lesson_id text, p_kind text, p_new_date date default null, p_new_time text default null, p_note text default '')
returns bigint language plpgsql security definer set search_path = public as $$
declare sid text; cur jsonb; d date; t text; m text[]; rid bigint;
begin
  if auth.uid() is null then raise exception 'Потрібно увійти'; end if;
  select id into sid from crm_students where data->>'profileId' = auth.uid()::text order by id limit 1;
  if sid is null then raise exception 'Ваш кабінет ще не повʼязаний з розкладом'; end if;
  if p_kind not in ('move','cancel') then raise exception 'Невідомий тип запиту'; end if;

  select data into cur from crm_lessons where id = p_lesson_id;
  if cur is not null then
    if cur->>'studentId' <> sid then raise exception 'Це не ваш урок'; end if;
    if coalesce(cur->>'status','planned') <> 'planned' then raise exception 'Цей урок уже не заплановано'; end if;
    d := (cur->>'date')::date; t := cur->>'time';
  else
    m := regexp_match(p_lesson_id, '^r_' || sid || '_(\d{4}-\d{2}-\d{2})_(\d{2})(\d{2})$');
    if m is null then raise exception 'Урок не знайдено'; end if;
    d := m[1]::date; t := m[2] || ':' || m[3];
  end if;

  if ((d::text || ' ' || t)::timestamp at time zone 'Europe/Kyiv') < now() + make_interval(hours => lesson_request_min_hours()) then
    raise exception 'До уроку менше % год — напишіть викладачу напряму', lesson_request_min_hours();
  end if;
  if exists (select 1 from lesson_requests where lesson_id = p_lesson_id and status = 'pending') then
    raise exception 'Запит щодо цього уроку вже надіслано';
  end if;
  if p_kind = 'move' then
    if p_new_date is null or coalesce(p_new_time, '') !~ '^\d{2}:\d{2}$' then raise exception 'Вкажіть нову дату й час'; end if;
    if ((p_new_date::text || ' ' || p_new_time)::timestamp at time zone 'Europe/Kyiv') < now() then raise exception 'Нова дата вже минула'; end if;
    if p_new_date > current_date + 60 then raise exception 'Можна перенести не далі ніж на 2 місяці'; end if;
  end if;

  insert into lesson_requests(profile_id, crm_student_id, lesson_id, lesson_date, lesson_time, kind, new_date, new_time, note)
  values (auth.uid(), sid, p_lesson_id, d, t, p_kind,
          case when p_kind = 'move' then p_new_date end, case when p_kind = 'move' then p_new_time end,
          left(coalesce(p_note, ''), 500))
  returning id into rid;
  return rid;
end $$;
grant execute on function public.request_lesson_change(text, text, date, text, text) to authenticated;

-- Учень відкликає свій запит
create or replace function public.withdraw_lesson_request(p_id bigint)
returns void language sql security definer set search_path = public as $$
  update lesson_requests set status = 'withdrawn', decided_at = now()
  where id = p_id and profile_id = auth.uid() and status = 'pending';
$$;
grant execute on function public.withdraw_lesson_request(bigint) to authenticated;

-- ---------- 4. Викладач (або бот) приймає рішення ----------
create or replace function public.crm_rate(s jsonb, d text) returns numeric
language plpgsql immutable as $$
declare p numeric := coalesce((s->>'price')::numeric, 0); best text := ''; c jsonb;
begin
  for c in select * from jsonb_array_elements(coalesce(s->'prices', '[]'::jsonb)) loop
    if coalesce(c->>'from','') <> '' and c->>'from' <= d and c->>'from' >= best then best := c->>'from'; p := (c->>'price')::numeric; end if;
  end loop;
  return p;
end $$;

-- p_decision: 'approve' (перенести), 'cancel', 'cancel_paid', 'decline'
create or replace function public.apply_lesson_request(p_id bigint, p_decision text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare r lesson_requests; cur jsonb; base jsonb; mid text; st text; sdata jsonb;
begin
  if not (public.is_teacher() or coalesce(auth.role(), '') = 'service_role') then raise exception 'Лише викладач'; end if;
  select * into r from lesson_requests where id = p_id for update;
  if r.id is null then return jsonb_build_object('ok', false, 'reason', 'not_found'); end if;
  if r.status <> 'pending' then return jsonb_build_object('ok', false, 'reason', r.status); end if;

  if p_decision = 'decline' then
    update lesson_requests set status = 'declined', decision = 'declined', decided_at = now() where id = p_id;
    return jsonb_build_object('ok', true, 'decision', 'declined');
  end if;

  select data into cur from crm_lessons where id = r.lesson_id;
  if cur is not null and coalesce(cur->>'status','planned') <> 'planned' then
    update lesson_requests set status = 'declined', decision = 'outdated', decided_at = now() where id = p_id;
    return jsonb_build_object('ok', false, 'reason', 'lesson_changed');
  end if;
  base := jsonb_strip_nulls(jsonb_build_object(
    'studentId', r.crm_student_id, 'date', r.lesson_date::text, 'time', r.lesson_time,
    'kind', coalesce(cur->>'kind', 'regular'), 'origin', cur->'origin', 'originDate', cur->'originDate'));

  if r.kind = 'move' and p_decision = 'approve' then
    mid := 'm_' || substr(md5(random()::text || clock_timestamp()::text), 1, 12);
    insert into crm_lessons(id, data, updated_at) values (mid, jsonb_build_object(
      'studentId', r.crm_student_id, 'date', r.new_date::text, 'time', r.new_time, 'kind', 'makeup',
      'origin', r.lesson_id, 'originDate', r.lesson_date::text, 'status', 'planned', 'viaRequest', true), now());
    insert into crm_lessons(id, data, updated_at)
    values (r.lesson_id, base || jsonb_build_object('status', 'moved', 'movedTo',
            jsonb_build_object('date', r.new_date::text, 'time', r.new_time), 'makeupId', mid, 'viaRequest', true), now())
    on conflict (id) do update set data = excluded.data, updated_at = now();
    update lesson_requests set status = 'approved', decision = 'moved', decided_at = now() where id = p_id;
    return jsonb_build_object('ok', true, 'decision', 'moved');
  elsif p_decision in ('cancel', 'cancel_paid') then
    st := case when p_decision = 'cancel_paid' then 'cancelled_paid' else 'cancelled' end;
    base := base || jsonb_build_object('status', st, 'viaRequest', true);
    if st = 'cancelled_paid' then
      select data into sdata from crm_students where id = r.crm_student_id;
      base := base || jsonb_build_object('price', crm_rate(sdata, r.lesson_date::text));
    end if;
    insert into crm_lessons(id, data, updated_at) values (r.lesson_id, base, now())
    on conflict (id) do update set data = excluded.data, updated_at = now();
    update lesson_requests set status = 'approved', decision = st, decided_at = now() where id = p_id;
    return jsonb_build_object('ok', true, 'decision', st);
  end if;
  raise exception 'Невідоме рішення';
end $$;
grant execute on function public.apply_lesson_request(bigint, text) to authenticated;

-- ---------- 5. Сповіщення ----------
-- 5a. Новий запит → викладачу; рішення → учню; відкликання → викладачу
create or replace function public.tg_on_request() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    perform tg_notify(jsonb_build_object('type', 'lesson_request', 'id', new.id));
  elsif new.status is distinct from old.status then
    if new.status in ('approved', 'declined') then
      perform tg_notify(jsonb_build_object('type', 'request_decided', 'id', new.id));
    elsif new.status = 'withdrawn' then
      perform tg_notify(jsonb_build_object('type', 'request_withdrawn', 'id', new.id));
    end if;
  end if;
  return new;
end $$;
drop trigger if exists tg_request on public.lesson_requests;
create trigger tg_request after insert or update of status on public.lesson_requests
  for each row execute function public.tg_on_request();

-- 5b. Викладач переніс / скасував / додав / повернув урок → учню
create or replace function public.tg_on_crm_lesson() returns trigger
language plpgsql security definer set search_path = public as $$
declare n jsonb; o jsonb; ch text; today text := to_char((now() at time zone 'Europe/Kyiv')::date, 'YYYY-MM-DD');
begin
  n := case when tg_op = 'DELETE' then null else new.data end;
  o := case when tg_op = 'INSERT' then null else old.data end;
  if n is not null and coalesce(n->>'viaRequest', '') = 'true' then return null; end if;  -- уже повідомлено через запит

  if tg_op = 'DELETE' then
    if coalesce(o->>'kind','regular') = 'regular' and o->>'status' in ('moved','cancelled','cancelled_paid') and o->>'date' >= today then
      ch := 'restored';
    end if;
  elsif n->>'status' = 'moved' and n ? 'movedTo'
        and (o is null or o->>'status' is distinct from 'moved' or o->'movedTo' is distinct from n->'movedTo') then
    if n->>'date' >= today or n->'movedTo'->>'date' >= today then ch := 'moved'; end if;
  elsif n->>'status' in ('cancelled','cancelled_paid') and (o is null or coalesce(o->>'status','') not in ('cancelled','cancelled_paid')) then
    if n->>'date' >= today then ch := 'cancelled'; end if;
  elsif tg_op = 'INSERT' and n->>'kind' = 'extra' and coalesce(n->>'status','planned') = 'planned' and n->>'date' >= today then
    ch := 'extra';
  end if;

  if ch is not null then
    perform tg_notify(jsonb_build_object('type', 'lesson_change', 'change', ch, 'lesson', coalesce(n, o)));
  end if;
  return null;
end $$;
drop trigger if exists tg_crm_lesson on public.crm_lessons;
create trigger tg_crm_lesson after insert or update or delete on public.crm_lessons
  for each row execute function public.tg_on_crm_lesson();

-- ---------- 6. Оновити налаштування бота (кнопки й нові типи повідомлень) ----------
select public.tg_notify('{"type":"setup"}'::jsonb);

select 'готово' as status,
  (select count(*) from public.crm_students where data ? 'profileId') as students_linked_to_cabinet,
  (select count(*) from public.crm_students) as students_total;
