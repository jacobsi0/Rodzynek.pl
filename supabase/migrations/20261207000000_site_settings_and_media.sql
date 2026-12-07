create table if not exists public.site_settings (
  id text primary key default 'main' check (id = 'main'),
  booked_workshop_slots integer not null default 2 check (booked_workshop_slots between 0 and 3),
  image_urls jsonb not null default '{}'::jsonb,
  instagram_posts jsonb,
  updated_at timestamptz not null default now()
);

insert into public.site_settings (id, booked_workshop_slots)
values ('main', 2)
on conflict (id) do nothing;

alter table public.site_settings enable row level security;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site-images', 'site-images', true, 10485760, array['image/webp'])
on conflict (id) do update set public = true, file_size_limit = 10485760,
  allowed_mime_types = array['image/webp'];
