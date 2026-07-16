-- =============================================================================
-- YachtieGig — Crew CV Profile Fields
-- Run in: Supabase Dashboard → SQL Editor → New query
-- Safe to run on existing projects (uses IF NOT EXISTS / IF EXISTS)
-- =============================================================================

-- avatar_url already exists on profiles — no change needed.

alter table public.profiles
  add column if not exists cv_url text,
  add column if not exists certifications text[] not null default '{}',
  add column if not exists work_history jsonb not null default '[]'::jsonb;

comment on column public.profiles.cv_url is 'Public URL to uploaded PDF resume/CV.';
comment on column public.profiles.certifications is 'Maritime certifications e.g. STCW, ENG1, Yachtmaster.';
comment on column public.profiles.work_history is 'JSON array of past yacht positions with vessel, role, dates, description.';

-- Refresh role constraint so captain rows keep crew-only CV fields empty
alter table public.profiles drop constraint if exists profiles_role_fields_check;

alter table public.profiles add constraint profiles_role_fields_check check (
  (
    role = 'crew'
    and yacht_name is null
    and yacht_size is null
    and company_name is null
  )
  or (
    role = 'captain'
    and position is null
    and daily_rate is null
    and bio is null
    and skills = '{}'
    and availability_status = false
    and cv_url is null
    and certifications = '{}'
    and work_history = '[]'::jsonb
  )
);

-- Optional: sample work history for testing (uncomment and set your crew user id)
-- update public.profiles
-- set
--   certifications = array['STCW', 'ENG1', 'PDSD'],
--   work_history = '[
--     {
--       "vessel_name": "M/Y Serenity",
--       "vessel_size": 52,
--       "role": "Interior Stew",
--       "start_date": "2024-03-01",
--       "end_date": "2024-11-30",
--       "description": "Seasonal stew on 52m motor yacht in the Mediterranean."
--     },
--     {
--       "vessel_name": "S/Y Horizon",
--       "vessel_size": 38,
--       "role": "Junior Stew",
--       "start_date": "2023-01-15",
--       "end_date": "2023-12-20",
--       "description": "Guest service, housekeeping, and provisioning."
--     }
--   ]'::jsonb
-- where id = 'YOUR-CREW-USER-UUID';
