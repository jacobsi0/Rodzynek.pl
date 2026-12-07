alter table public.site_settings
  add column if not exists instagram_posts jsonb;
