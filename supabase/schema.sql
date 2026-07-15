-- =============================================================================
-- YachtieGig — Supabase Database Schema
-- Run this entire script in: Supabase Dashboard → SQL Editor → New query
-- =============================================================================

-- ---------------------------------------------------------------------------
-- Custom types
-- ---------------------------------------------------------------------------

create type public.user_role as enum ('captain', 'crew');

create type public.crew_position as enum (
  'deckhand',
  'stew',
  'chef',
  'engineer',
  'bosun',
  'first_officer',
  'captain',
  'other'
);

-- ---------------------------------------------------------------------------
-- Profiles table (linked 1:1 with auth.users)
-- ---------------------------------------------------------------------------

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  updated_at timestamptz not null default now(),
  full_name text,
  avatar_url text,
  phone text,
  role public.user_role not null,

  -- Crew-specific fields (nullable — only populated when role = 'crew')
  position public.crew_position,
  daily_rate numeric(10, 2),
  bio text,
  skills text[] default '{}',
  availability_status boolean not null default false,

  -- Captain-specific fields (nullable — only populated when role = 'captain')
  yacht_name text,
  yacht_size numeric(6, 2), -- meters
  company_name text,

  -- Ensure role-specific fields are only set for the matching role
  constraint profiles_role_fields_check check (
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
    )
  )
);

comment on table public.profiles is 'Extended user profiles for captains and crew, linked to Supabase Auth.';
comment on column public.profiles.yacht_size is 'Yacht length in meters.';

-- ---------------------------------------------------------------------------
-- Auto-update updated_at on row change
-- ---------------------------------------------------------------------------

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at
before update on public.profiles
for each row
execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Auto-create profile when a new auth user signs up
-- ---------------------------------------------------------------------------

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  selected_role public.user_role;
begin
  selected_role := coalesce(
    (new.raw_user_meta_data->>'role')::public.user_role,
    'crew'::public.user_role
  );

  insert into public.profiles (id, full_name, role)
  values (
    new.id,
    new.raw_user_meta_data->>'full_name',
    selected_role
  );

  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row
execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------

alter table public.profiles enable row level security;

-- Anyone can browse public crew/captain profiles (marketplace listings)
create policy "Public profiles are viewable by everyone"
on public.profiles
for select
using (true);

-- Users can insert their own profile (fallback if trigger fails)
create policy "Users can insert their own profile"
on public.profiles
for insert
with check (auth.uid() = id);

-- Users can update only their own profile
create policy "Users can update their own profile"
on public.profiles
for update
using (auth.uid() = id)
with check (auth.uid() = id);

-- Users can delete their own profile
create policy "Users can delete their own profile"
on public.profiles
for delete
using (auth.uid() = id);

-- ---------------------------------------------------------------------------
-- Indexes
-- ---------------------------------------------------------------------------

create index profiles_role_idx on public.profiles (role);
create index profiles_availability_idx on public.profiles (availability_status)
  where role = 'crew';
create index profiles_position_idx on public.profiles (position)
  where role = 'crew';
