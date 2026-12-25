-- ============================================================
-- Abdelrahman Sameh Portfolio — Supabase PostgreSQL Schema
-- Run this in your Supabase SQL Editor when connecting DB.
-- ============================================================

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  project_type text default 'General Inquiry',
  message text not null,
  source text default 'portfolio-web',
  status text default 'new' check (status in ('new', 'read', 'replied', 'archived')),
  created_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  subtitle text not null,
  category text not null,
  year text not null,
  image_url text not null,
  summary text not null,
  stack text[] not null default '{}',
  live_url text,
  repo_url text,
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.paddle_orders (
  id uuid primary key default gen_random_uuid(),
  transaction_id text unique not null,
  customer_email text,
  service_id text,
  amount_cents integer,
  currency text default 'USD',
  status text not null default 'pending',
  raw_event jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  key text primary key check (key ~ '^[a-z0-9_-]{2,80}$'),
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;

alter table public.contact_messages enable row level security;
alter table public.projects enable row level security;
alter table public.paddle_orders enable row level security;

-- Public can read published projects
create policy "Public read projects"
  on public.projects for select
  using (true);

-- Anyone can submit contact messages (validated server-side via service role or anon)
create policy "Public insert contact messages"
  on public.contact_messages for insert
  with check (true);
