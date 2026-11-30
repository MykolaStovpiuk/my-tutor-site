-- =====================================================================
--  АКТУАЛЬНИЙ СПИСОК СТУДЕНТІВ З 1 ГРУДНЯ 2026 (18 студентів)
--  Supabase → SQL Editor → New query → встав увесь файл → Run.
--  Що робить:
--   1) робить резервну копію таблиці студентів (crm_students_backup_20261130);
--   2) кожному студенту зі списку знаходить його запис (перевага — запис,
--      привʼязаний до кабінету на сайті) і ставить розклад та ціну з 1 грудня;
--   3) тих, кого немає у списку, і дублі завершує 30.11.2026 — з грудня
--      їхніх уроків більше не буде, а листопад і оплати лишаються як були;
--   4) кого не знайшлося — додає новим записом з 1 грудня.
--  Нічого не видаляє. Скрипт можна запускати повторно.
-- =====================================================================
create table if not exists public.crm_students_backup_20261130 as
  select * from public.crm_students;
alter table public.crm_students_backup_20261130 enable row level security;

drop table if exists public.tmp_roster;
drop table if exists public.tmp_cand;
create table public.tmp_roster (k int, name text, legacy text, pats text[], slots jsonb, price numeric, note text);
insert into public.tmp_roster values
  (1, 'Valeria Hracheva', 'svaleria', array['valeria%', 'lera%', '%hrachev%'], '[{"wd": 2, "time": "21:30"}, {"wd": 4, "time": "21:30"}]'::jsonb, 450, ''),
  (2, 'Nazar Kucher', 'snazar', array['nazar%', '%kucher%'], '[{"wd": 1, "time": "19:00"}, {"wd": 5, "time": "19:00"}]'::jsonb, 450, ''),
  (3, 'Anna Sotruta', 'sannasoruta', array['%sotruta%', '%soruta%'], '[{"wd": 3, "time": "21:30"}, {"wd": 5, "time": "21:30"}]'::jsonb, 450, ''),
  (4, 'Nadia', 'snadia', array['nadia%', 'nadiia%', 'nadya%'], '[{"wd": 1, "time": "20:00"}, {"wd": 5, "time": "20:00"}]'::jsonb, 450, ''),
  (5, 'Victor', 'svictor', array['victor%', 'viktor%'], '[{"wd": 2, "time": "14:00"}, {"wd": 4, "time": "14:00"}]'::jsonb, 450, ''),
  (6, 'Mila', '', array['mila', 'mila %'], '[{"wd": 3, "time": "11:00"}, {"wd": 5, "time": "11:00"}]'::jsonb, 450, ''),
  (7, 'Yulia Halesa', 'syuliah', array['yulia%', 'julia%', '%hales%'], '[{"wd": 3, "time": "12:00"}]'::jsonb, 450, ''),
  (8, 'Vasil Pozhivotenko', '', array['vasil%', 'vasyl%', '%pozhivot%'], '[{"wd": 2, "time": "10:00"}, {"wd": 4, "time": "10:00"}, {"wd": 6, "time": "17:00"}]'::jsonb, 450, ''),
  (9, 'Meri', 'smeri', array['meri', 'meri %'], '[{"wd": 2, "time": "20:00"}, {"wd": 4, "time": "20:00"}]'::jsonb, 450, ''),
  (10, 'Kate Arkhangelska', '', array['kate%', 'katherine%', 'kateryna%', '%arkhangel%'], '[{"wd": 2, "time": "08:00"}, {"wd": 4, "time": "08:00"}]'::jsonb, 450, ''),
  (11, 'Lada Popadiuk', 'slada', array['lada%', '%popadiuk%'], '[{"wd": 6, "time": "11:00"}]'::jsonb, 300, 'Пара з Olha Ostapenko, сб 11:00 (по 300 грн кожна)'),
  (12, 'Diana Ustinova', 'sdiana', array['diana%', '%ustinova%'], '[{"wd": 3, "time": "19:00"}, {"wd": 6, "time": "18:00"}]'::jsonb, 450, ''),
  (13, 'Olha Ostapenko', '', array['%ostapenko%'], '[{"wd": 6, "time": "11:00"}]'::jsonb, 300, 'Пара з Lada Popadiuk, сб 11:00 (по 300 грн кожна)'),
  (14, 'Yevhenii Sova', 'syevhenii', array['yevhen%', 'evhen%', 'yevgen%', '% sova'], '[{"wd": 2, "time": "10:00"}, {"wd": 4, "time": "10:00"}]'::jsonb, 425, ''),
  (15, 'Mariana Puhach', '', array['mariana%', '%puhach%'], '[{"wd": 2, "time": "11:00"}]'::jsonb, 450, ''),
  (16, 'Olha Frolia', 'solhafrolia', array['%frolia%'], '[{"wd": 3, "time": "10:00"}, {"wd": 6, "time": "10:00"}]'::jsonb, 450, ''),
  (17, 'Maria Mezhenova', 'smasha', array['masha%', 'maria', 'maria %', '%mezhen%'], '[{"wd": 3, "time": "08:50"}, {"wd": 5, "time": "08:50"}]'::jsonb, 600, 'Пара: 2 × 300 грн'),
  (18, 'Anna Zhueva', 'sanna', array['%zhueva%'], '[{"wd": 5, "time": "10:00"}]'::jsonb, 450, '');

create table public.tmp_cand as
select k, id, row_number() over (partition by k order by has_prof desc, is_legacy desc, upd desc) as rn
from (
  select distinct on (s.id) r.k, s.id, (s.data ? 'profileId') as has_prof, (s.id = r.legacy) as is_legacy, s.updated_at as upd
  from public.tmp_roster r
  join public.crm_students s
    on s.id = r.legacy or lower(trim(s.data->>'name')) like any (r.pats)
  order by s.id, r.k
) m;

-- 2) студенти зі списку: розклад, імʼя, ціна з 1 грудня
update public.crm_students s
set data = s.data
        || jsonb_build_object('name', r.name, 'slots', r.slots, 'end', '',
             'prices', jsonb_build_array(jsonb_build_object('from', '2026-12-01', 'price', r.price)))
        || case when r.note <> '' then jsonb_build_object('note', r.note) else '{}'::jsonb end,
    updated_at = now()
from public.tmp_cand c join public.tmp_roster r on r.k = c.k
where c.rn = 1 and s.id = c.id;

-- 4) нові студенти, яких ще немає в базі
insert into public.crm_students (id, data)
select 's' || substr(md5(r.name), 1, 12),
       jsonb_build_object('name', r.name, 'price', r.price, 'currency', 'UAH', 'slots', r.slots,
                          'start', '2026-12-01', 'end', '', 'note', r.note)
from public.tmp_roster r
where not exists (select 1 from public.tmp_cand c where c.k = r.k)
on conflict (id) do nothing;

-- 3) усі інші записи (немає у списку або дубль) — завершити 30.11.2026
update public.crm_students s
set data = s.data || '{"end": "2026-11-30"}'::jsonb, updated_at = now()
where s.id not in (select id from public.tmp_cand where rn = 1)
  and s.id not in (select 's' || substr(md5(name), 1, 12) from public.tmp_roster)
  and (coalesce(s.data->>'end', '') = '' or s.data->>'end' > '2026-11-30');

drop table public.tmp_cand;
drop table public.tmp_roster;

-- Перевірка: хто займається з грудня
select data->>'name' as "Студент",
       (select string_agg((array['пн','вт','ср','чт','пт','сб','нд'])[(x->>'wd')::int] || ' ' || (x->>'time'), ', ')
          from jsonb_array_elements(data->'slots') x) as "Розклад",
       coalesce(data->'prices'->-1->>'price', data->>'price') as "Ціна з 1 грудня",
       case when data ? 'profileId' then 'так' else '' end as "Кабінет"
from public.crm_students
where coalesce(data->>'end', '') = '' or data->>'end' >= '2026-12-01'
order by 1;
