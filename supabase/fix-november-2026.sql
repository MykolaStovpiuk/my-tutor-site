-- =====================================================================
--  ВИПРАВЛЕННЯ ЛИСТОПАДА 2026 (запускати ПІСЛЯ students-2026-12.sql)
--  Supabase → SQL Editor → New query → встав увесь файл → Run.
--  1) Повертає студентам листопадовий розклад (з резервної копії),
--     а новий розклад ставить з 1 грудня.
--  2) Прибирає тих, хто не займався в листопаді: студентів не зі списку,
--     у яких немає жодного проведеного/оплаченого уроку й жодної оплати
--     (наприклад, ті, кого старий скрипт повернув після видалення).
--  Перед змінами робить копії таблиць. Скрипт можна запускати повторно.
-- =====================================================================
create table if not exists public.crm_lessons_backup_20261130 as
  select * from public.crm_lessons;
alter table public.crm_lessons_backup_20261130 enable row level security;
create table if not exists public.crm_students_backup2_20261130 as
  select * from public.crm_students;
alter table public.crm_students_backup2_20261130 enable row level security;

-- 1) листопад за старим розкладом, з 1 грудня — новий
update public.crm_students s
set data = s.data
        || jsonb_build_object('slots', b.data->'slots',
             'schedule', jsonb_build_array(jsonb_build_object('from', '2026-12-01', 'slots', s.data->'slots'))),
    updated_at = now()
from public.crm_students_backup_20261130 b
where b.id = s.id
  and coalesce(s.data->>'end', '') = ''
  and not (s.data ? 'schedule')
  and coalesce(b.data->>'end', '') = ''
  and b.data->'slots' is distinct from s.data->'slots';

-- Ціна Yevhenii з грудня — 425 (на випадок, якщо інший запит поставив 450)
update public.crm_students
set data = data || '{"prices": [{"from": "2026-12-01", "price": 425}]}'::jsonb, updated_at = now()
where data->>'name' = 'Yevhenii Sova'
  and data->'prices' is distinct from '[{"from": "2026-12-01", "price": 425}]'::jsonb;

-- 2) зайві студенти без жодного проведеного уроку й оплати
drop table if exists public.tmp_ghosts;
create table public.tmp_ghosts as
select s.id
from public.crm_students s
where coalesce(s.data->>'end', '') <> '' and s.data->>'end' <= '2026-11-30'
  and not exists (select 1 from public.crm_lessons l
                  where l.data->>'studentId' = s.id
                    and l.data->>'status' in ('done', 'cancelled_paid'))
  and not exists (select 1 from public.crm_payments p where p.data->>'studentId' = s.id);

delete from public.crm_lessons where data->>'studentId' in (select id from public.tmp_ghosts);
delete from public.crm_students where id in (select id from public.tmp_ghosts);
drop table public.tmp_ghosts;

-- Перевірка: хто є в листопаді і скільки уроків уже відмічено
select s.data->>'name' as "Студент",
       coalesce(nullif(s.data->>'end', ''), 'займається') as "До",
       (select count(*) from public.crm_lessons l
         where l.data->>'studentId' = s.id and l.data->>'date' like '2026-11-%'
           and l.data->>'status' in ('done', 'cancelled_paid')) as "Проведено в листопаді"
from public.crm_students s
order by 2 desc, 1;
