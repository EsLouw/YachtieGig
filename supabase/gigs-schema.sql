-- =============================================================================
-- YachtieGig — Gigs & Applications Schema
-- Run in: Supabase Dashboard → SQL Editor → New query
-- =============================================================================

-- ---------------------------------------------------------------------------
-- Gigs table
-- ---------------------------------------------------------------------------

create table public.gigs (
  id uuid primary key default gen_random_uuid(),
  captain_id uuid not null references public.profiles (id) on delete cascade,
  title text not null,
  description text not null,
  position_required public.crew_position not null,
  day_rate numeric(10, 2) not null,
  start_date date not null,
  duration_days integer not null default 1,
  yacht_name text not null,
  status text not null default 'open',
  created_at timestamptz not null default now(),

  constraint gigs_day_rate_positive check (day_rate > 0),
  constraint gigs_duration_positive check (duration_days >= 1),
  constraint gigs_status_check check (status in ('open', 'filled', 'completed'))
);

comment on table public.gigs is 'Day-work and multi-day gig postings by captains.';

-- ---------------------------------------------------------------------------
-- Applications table
-- ---------------------------------------------------------------------------

create table public.applications (
  id uuid primary key default gen_random_uuid(),
  gig_id uuid not null references public.gigs (id) on delete cascade,
  crew_id uuid not null references public.profiles (id) on delete cascade,
  status text not null default 'pending',
  created_at timestamptz not null default now(),

  constraint applications_status_check check (status in ('pending', 'accepted', 'declined')),
  constraint applications_unique_per_gig unique (gig_id, crew_id)
);

comment on table public.applications is 'Crew applications to gigs.';

-- ---------------------------------------------------------------------------
-- Indexes
-- ---------------------------------------------------------------------------

create index gigs_captain_id_idx on public.gigs (captain_id);
create index gigs_status_idx on public.gigs (status);
create index gigs_position_idx on public.gigs (position_required);
create index gigs_start_date_idx on public.gigs (start_date);
create index applications_gig_id_idx on public.applications (gig_id);
create index applications_crew_id_idx on public.applications (crew_id);

-- ---------------------------------------------------------------------------
-- Row Level Security — gigs
-- ---------------------------------------------------------------------------

alter table public.gigs enable row level security;

-- Anyone authenticated can browse open gigs
create policy "Authenticated users can view open gigs"
on public.gigs
for select
to authenticated
using (status = 'open');

-- Captains can view all their own gigs
create policy "Captains can view their own gigs"
on public.gigs
for select
to authenticated
using (captain_id = auth.uid());

-- Only captains can post gigs (must own the row)
create policy "Captains can create gigs"
on public.gigs
for insert
to authenticated
with check (
  captain_id = auth.uid()
  and exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'captain'
  )
);

-- Captains can update their own gigs
create policy "Captains can update their own gigs"
on public.gigs
for update
to authenticated
using (captain_id = auth.uid())
with check (captain_id = auth.uid());

-- Captains can delete their own gigs
create policy "Captains can delete their own gigs"
on public.gigs
for delete
to authenticated
using (captain_id = auth.uid());

-- ---------------------------------------------------------------------------
-- Row Level Security — applications
-- ---------------------------------------------------------------------------

alter table public.applications enable row level security;

-- Crew can view their own applications
create policy "Crew can view their own applications"
on public.applications
for select
to authenticated
using (crew_id = auth.uid());

-- Captains can view applications for their gigs
create policy "Captains can view applications for their gigs"
on public.applications
for select
to authenticated
using (
  exists (
    select 1 from public.gigs
    where gigs.id = applications.gig_id
      and gigs.captain_id = auth.uid()
  )
);

-- Crew can apply to gigs
create policy "Crew can apply to gigs"
on public.applications
for insert
to authenticated
with check (
  crew_id = auth.uid()
  and exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'crew'
  )
  and exists (
    select 1 from public.gigs
    where gigs.id = gig_id and gigs.status = 'open'
  )
);

-- Captains can update application status on their gigs
create policy "Captains can update applications on their gigs"
on public.applications
for update
to authenticated
using (
  exists (
    select 1 from public.gigs
    where gigs.id = applications.gig_id
      and gigs.captain_id = auth.uid()
  )
)
with check (
  exists (
    select 1 from public.gigs
    where gigs.id = applications.gig_id
      and gigs.captain_id = auth.uid()
  )
);
