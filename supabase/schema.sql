-- Pwani Fursa initial database schema
-- Apply in the Supabase SQL Editor. Review before running in production.

create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admin_users
    where user_id = (select auth.uid())
  );
$$;

create table if not exists public.institutions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  county text not null check (county in ('Mombasa','Kilifi','Kwale','Tana River','Lamu','Taita Taveta')),
  town text,
  accreditation_body text,
  website_url text,
  contact_phone text,
  description text,
  is_featured boolean not null default false,
  status text not null default 'draft' check (status in ('draft','published','archived')),
  source_url text,
  last_verified_at date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.opportunities (
  id uuid primary key default gen_random_uuid(),
  institution_id uuid references public.institutions(id) on delete set null,
  title text not null,
  type text not null check (type in ('bursary','tvet_course')),
  county text not null check (county in ('Mombasa','Kilifi','Kwale','Tana River','Lamu','Taita Taveta','All Coastal')),
  description text,
  eligibility_criteria text[] not null default '{}',
  required_documents text[] not null default '{}',
  deadline date,
  application_url text,
  is_featured boolean not null default false,
  status text not null default 'draft' check (status in ('draft','published','archived','expired')),
  source_url text,
  last_verified_at date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.apprenticeships (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  host_organization text not null,
  trade_sector text,
  county text not null check (county in ('Mombasa','Kilifi','Kwale','Tana River','Lamu','Taita Taveta','All Coastal')),
  stipend_provided boolean not null default false,
  duration_months integer check (duration_months is null or duration_months > 0),
  deadline date,
  application_url text,
  description text,
  is_featured boolean not null default false,
  status text not null default 'draft' check (status in ('draft','published','archived','expired')),
  source_url text,
  last_verified_at date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.subscribers (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  whatsapp_number text not null unique,
  email text,
  preferred_county text not null check (preferred_county in ('Mombasa','Kilifi','Kwale','Tana River','Lamu','Taita Taveta','All Coastal')),
  interests text[] not null default '{}',
  consent_to_contact boolean not null default false check (consent_to_contact = true),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists institutions_county_idx on public.institutions(county);
create index if not exists opportunities_county_idx on public.opportunities(county);
create index if not exists opportunities_deadline_idx on public.opportunities(deadline);
create index if not exists opportunities_status_idx on public.opportunities(status);
create index if not exists apprenticeships_county_idx on public.apprenticeships(county);
create index if not exists apprenticeships_deadline_idx on public.apprenticeships(deadline);
create index if not exists apprenticeships_status_idx on public.apprenticeships(status);
create index if not exists subscribers_county_idx on public.subscribers(preferred_county);

alter table public.admin_users enable row level security;
alter table public.institutions enable row level security;
alter table public.opportunities enable row level security;
alter table public.apprenticeships enable row level security;
alter table public.subscribers enable row level security;

-- Public visitors can read published records only.
drop policy if exists "Public can read published institutions" on public.institutions;
create policy "Public can read published institutions" on public.institutions
for select to anon, authenticated using (status = 'published');

drop policy if exists "Admins manage institutions" on public.institutions;
create policy "Admins manage institutions" on public.institutions
for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public can read published opportunities" on public.opportunities;
create policy "Public can read published opportunities" on public.opportunities
for select to anon, authenticated using (status = 'published');

drop policy if exists "Admins manage opportunities" on public.opportunities;
create policy "Admins manage opportunities" on public.opportunities
for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public can read published apprenticeships" on public.apprenticeships;
create policy "Public can read published apprenticeships" on public.apprenticeships
for select to anon, authenticated using (status = 'published');

drop policy if exists "Admins manage apprenticeships" on public.apprenticeships;
create policy "Admins manage apprenticeships" on public.apprenticeships
for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Admin membership is assigned manually by a trusted project owner.
drop policy if exists "Admins can view admin membership" on public.admin_users;
create policy "Admins can view admin membership" on public.admin_users
for select to authenticated using (user_id = (select auth.uid()));

-- Subscription form can insert with explicit consent; records are not publicly readable.
drop policy if exists "Visitors can subscribe with consent" on public.subscribers;
create policy "Visitors can subscribe with consent" on public.subscribers
for insert to anon, authenticated with check (consent_to_contact = true);

drop policy if exists "Admins manage subscribers" on public.subscribers;
create policy "Admins manage subscribers" on public.subscribers
for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- No public sample listings are inserted. Add only verified opportunities with source URLs.
