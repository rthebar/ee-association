-- EE Association · CET — Supabase setup
-- Run this in Supabase Dashboard -> SQL Editor, then create an admin user in
-- Authentication -> Users and add their email to public.admin_users below.

create table if not exists public.admin_users (
  email text primary key
);

-- Add your admin login email (must match the Auth user exactly):
-- insert into public.admin_users (email) values ('you@example.com') on conflict do nothing;

create or replace function public.ee_is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_users
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

create table if not exists public.site_content (
  id integer primary key check (id = 1),
  data jsonb not null default '{}'::jsonb,
  published boolean not null default false,
  updated_at timestamptz not null default now()
);

alter table public.site_content enable row level security;
alter table public.admin_users enable row level security;

drop policy if exists "Public reads published content" on public.site_content;
create policy "Public reads published content"
  on public.site_content for select
  to anon, authenticated
  using (published = true or public.ee_is_admin());

drop policy if exists "Admins insert content" on public.site_content;
create policy "Admins insert content"
  on public.site_content for insert
  to authenticated
  with check (public.ee_is_admin());

drop policy if exists "Admins update content" on public.site_content;
create policy "Admins update content"
  on public.site_content for update
  to authenticated
  using (public.ee_is_admin())
  with check (public.ee_is_admin());

-- Storage for event and placement poster images
insert into storage.buckets (id, name, public)
values ('site-assets', 'site-assets', true)
on conflict (id) do nothing;

drop policy if exists "Public reads site assets" on storage.objects;
create policy "Public reads site assets"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'site-assets');

drop policy if exists "Admins upload site assets" on storage.objects;
create policy "Admins upload site assets"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'site-assets' and public.ee_is_admin());

drop policy if exists "Admins replace site assets" on storage.objects;
create policy "Admins replace site assets"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'site-assets' and public.ee_is_admin());

drop policy if exists "Admins delete site assets" on storage.objects;
create policy "Admins delete site assets"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'site-assets' and public.ee_is_admin());
