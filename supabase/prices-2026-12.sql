-- =====================================================================
--  НОВІ ЦІНИ З 1 ГРУДНЯ 2026
--  Supabase → SQL Editor → New query → встав увесь файл → Run.
--  Індивідуально 450 грн/60 хв, пара 300 грн/60 хв з людини (Masha — 600 за двох).
--  Уроки до 30.11 рахуються за старими цінами. Скрипт можна запускати повторно.
--  Правила: Masha → 600, Valeria → 450, усі, хто платив 400 → 450.
--  Решта (пари по 300 і ті, в кого вже 450) не змінюються.
-- =====================================================================

with np as (
  select id,
         case when id = 'smasha'   then 600
              when id = 'svaleria' then 450
              when (data->>'price')::numeric = 400 then 450
         end as p
  from public.crm_students
)
update public.crm_students s
set data = s.data || jsonb_build_object(
             'prices', jsonb_build_array(jsonb_build_object('from', '2026-12-01', 'price', np.p))),
    updated_at = now()
from np
where np.id = s.id and np.p is not null;

update public.crm_students
set data = data || '{"note": "Пара: 2 × 300 грн з грудня 2026"}'::jsonb, updated_at = now()
where id = 'smasha' and coalesce(data->>'note', '') = '';

-- Перевірка: хто скільки платить до і після 1 грудня
select data->>'name' as "Студент",
       data->>'price' as "До грудня",
       coalesce(data->'prices'->-1->>'price', data->>'price') as "З 1 грудня"
from public.crm_students
order by 1;
