-- My Media Studio — PostgreSQL Schema
-- Run on Supabase: paste into SQL Editor or use as initial migration
-- All tables use RLS. Enable it per table as shown.

-- ─────────────────────────────────────────────
-- EXTENSIONS
-- ─────────────────────────────────────────────
create extension if not exists "uuid-ossp";
create extension if not exists "pg_trgm"; -- for text search on channel names / niches

-- ─────────────────────────────────────────────
-- USERS (extends Supabase auth.users)
-- ─────────────────────────────────────────────
create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  avatar_url text,
  timezone text not null default 'UTC',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.users enable row level security;
create policy "owner only" on public.users
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Auto-create user row on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.users (id, email, full_name, avatar_url)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ─────────────────────────────────────────────
-- NICHES
-- ─────────────────────────────────────────────
create table public.niches (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  description text,
  is_preset boolean not null default false,
  ad_rate_low numeric(6,2),
  ad_rate_high numeric(6,2),
  created_at timestamptz not null default now()
);
alter table public.niches enable row level security;
create policy "presets public read" on public.niches
  for select using (is_preset = true);

-- Seed preset niches
insert into public.niches (label, description, is_preset, ad_rate_low, ad_rate_high) values
  ('Scary stories',         'Scary stories that give you goosebumps',                            true, 2.6, 2.8),
  ('History',               'Viral videos about history spanning from ancient times to today',   true, 3.0, 3.2),
  ('Greek Mythology',       'Shocking and dramatic stories from Greek mythology',                true, 3.0, 3.2),
  ('Historical Figures',    'Life story videos about the most important historical figures',     true, 3.0, 3.2),
  ('True Crime',            'Viral videos about true crime stories',                             true, 3.0, 3.2),
  ('Stoic Motivation',      'Viral videos about stoic philosophy and life lessons',              true, 2.8, 3.1),
  ('Good Morals',           'Viral videos that teach people good morals and life lessons',       true, 2.8, 3.1),
  ('Children Stories',      'Heartwarming animal stories with a lesson, perfect for kids',       true, 1.6, 1.8),
  ('Science & Space',       'Documentary-style science and space explainers',                    true, 3.0, 3.2),
  ('Psychology',            'Educational videos about psychology and human behaviour',           true, 3.0, 3.2),
  ('ChatGPT & AI',          'How-to and news videos about AI tools',                             true, 3.2, 3.5),
  ('Side Hustle',           'Actionable videos about making money online',                       true, 3.3, 3.5),
  ('Animal Facts',          'Fascinating and surprising facts about animals',                    true, 2.8, 3.0),
  ('Vikings',               'Epic stories and history from the Viking age',                      true, 3.0, 3.2),
  ('Urban Legends',         'Creepy and unexplained urban legend stories',                       true, 2.8, 3.1);

-- ─────────────────────────────────────────────
-- VOICES
-- ─────────────────────────────────────────────
create table public.voices (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  gender text not null check (gender in ('male', 'female', 'neutral')),
  style_tag text,
  language text not null default 'en',
  provider text not null check (provider in ('elevenlabs', 'openai', 'google')),
  provider_voice_id text not null,
  sample_url text,
  created_at timestamptz not null default now()
);
alter table public.voices enable row level security;
create policy "voices public read" on public.voices for select using (true);

-- ─────────────────────────────────────────────
-- CHANNELS
-- ─────────────────────────────────────────────
create table public.channels (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  name text not null,
  niche_id uuid references public.niches(id) on delete set null,
  custom_niche_label text,
  voice_id uuid references public.voices(id) on delete set null,
  art_style text,
  caption_style text,
  language text not null default 'en',
  video_duration text not null default '30-40s'
    check (video_duration in ('30-40s', '60-70s')),
  music_preset_ids uuid[],
  effect_glitch boolean not null default false,
  autopilot_enabled boolean not null default false,
  autopilot_topics text[],
  autopilot_frequency text check (autopilot_frequency in ('daily', '3x_week', 'weekly')),
  autopilot_publish_time time,
  status text not null default 'active'
    check (status in ('active', 'paused', 'archived')),
  archived_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.channels enable row level security;
create policy "owner only" on public.channels
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
create index on public.channels (user_id);
create index on public.channels (niche_id);

-- ─────────────────────────────────────────────
-- SOCIAL ACCOUNTS
-- ─────────────────────────────────────────────
create table public.social_accounts (
  id uuid primary key default gen_random_uuid(),
  channel_id uuid not null references public.channels(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  platform text not null check (platform in ('youtube', 'instagram')),
  platform_account_id text not null,
  account_name text not null,
  account_handle text,
  avatar_url text,
  access_token text not null,           -- encrypt before insert (app layer)
  refresh_token text,                   -- encrypt before insert (app layer)
  token_expires_at timestamptz,
  status text not null default 'connected'
    check (status in ('connected', 'expired', 'error', 'disconnected')),
  connected_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (channel_id, platform)
);
alter table public.social_accounts enable row level security;
create policy "owner only" on public.social_accounts
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
create index on public.social_accounts (channel_id);
create index on public.social_accounts (user_id, platform);

-- ─────────────────────────────────────────────
-- VIDEOS
-- ─────────────────────────────────────────────
create table public.videos (
  id uuid primary key default gen_random_uuid(),
  channel_id uuid not null references public.channels(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  topic text not null,
  format text not null check (format in ('long_form', 'short', 'podcast', 'single_scene', 'drag_drop')),
  voice_id uuid references public.voices(id) on delete set null,
  art_style text,
  caption_style text,
  music_preset_id uuid references public.music_presets(id) on delete set null,
  effect_glitch boolean not null default false,
  script text,
  title text,
  description text,
  voiceover_url text,
  captions_url text,
  final_video_url text,
  thumbnail_urls text[],
  duration_seconds integer,
  status text not null default 'pending'
    check (status in (
      'pending', 'generating_script', 'generating_images',
      'generating_voice', 'generating_captions', 'assembling', 'ready', 'failed'
    )),
  inngest_run_id text,
  error_message text,
  generation_started_at timestamptz,
  generation_completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.videos enable row level security;
create policy "owner only" on public.videos
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
create index on public.videos (channel_id, created_at desc);
create index on public.videos (user_id, status);

-- ─────────────────────────────────────────────
-- VIDEO SCENES
-- ─────────────────────────────────────────────
create table public.video_scenes (
  id uuid primary key default gen_random_uuid(),
  video_id uuid not null references public.videos(id) on delete cascade,
  position integer not null,
  narration text not null,
  image_url text,
  image_prompt text,
  duration_seconds numeric(5,2),
  regenerated_at timestamptz,
  created_at timestamptz not null default now(),
  unique (video_id, position)
);
alter table public.video_scenes enable row level security;
create policy "owner via video" on public.video_scenes
  using (exists (
    select 1 from public.videos v
    where v.id = video_id and v.user_id = auth.uid()
  ));
create index on public.video_scenes (video_id, position);

-- ─────────────────────────────────────────────
-- MUSIC PRESETS
-- ─────────────────────────────────────────────
create table public.music_presets (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  audio_url text not null,
  duration_seconds integer,
  mood_tags text[],
  created_at timestamptz not null default now()
);
alter table public.music_presets enable row level security;
create policy "public read" on public.music_presets for select using (true);

-- ─────────────────────────────────────────────
-- SCHEDULED POSTS
-- ─────────────────────────────────────────────
create table public.scheduled_posts (
  id uuid primary key default gen_random_uuid(),
  video_id uuid not null references public.videos(id) on delete cascade,
  channel_id uuid not null references public.channels(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  platforms text[] not null,
  title text not null,
  caption text,
  scheduled_at timestamptz,
  posted_at timestamptz,
  youtube_post_id text,
  youtube_status text not null default 'pending'
    check (youtube_status in ('pending', 'posting', 'posted', 'failed', 'skipped')),
  youtube_error text,
  instagram_post_id text,
  instagram_status text not null default 'pending'
    check (instagram_status in ('pending', 'posting', 'posted', 'failed', 'skipped')),
  instagram_error text,
  status text not null default 'scheduled'
    check (status in ('scheduled', 'posting', 'posted', 'partial', 'failed', 'cancelled')),
  inngest_run_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.scheduled_posts enable row level security;
create policy "owner only" on public.scheduled_posts
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
create index on public.scheduled_posts (channel_id, scheduled_at);
create index on public.scheduled_posts (user_id, status);
create index on public.scheduled_posts (scheduled_at) where status = 'scheduled';

-- ─────────────────────────────────────────────
-- TREND DATA
-- ─────────────────────────────────────────────
create table public.trend_data (
  id uuid primary key default gen_random_uuid(),
  keyword text not null,
  region text not null default 'worldwide',
  platform text not null default 'youtube',
  growth_pct integer,
  direction text check (direction in ('rising', 'steady', 'fading')),
  chart_data jsonb not null default '[]',
  related_keywords jsonb not null default '[]',
  is_preset boolean not null default false,
  refreshed_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (keyword, region, platform)
);
alter table public.trend_data enable row level security;
create policy "public read" on public.trend_data for select using (true);
create index on public.trend_data (direction, growth_pct desc);
create index on public.trend_data (refreshed_at);

-- ─────────────────────────────────────────────
-- FACELESS CHANNELS (reference database)
-- ─────────────────────────────────────────────
create table public.faceless_channels (
  id uuid primary key default gen_random_uuid(),
  platform text not null check (platform in ('youtube', 'instagram')),
  platform_channel_id text not null,
  channel_name text not null,
  handle text,
  subscribers bigint,
  monthly_views bigint,
  upload_frequency text,
  avg_video_length_seconds integer,
  total_videos integer,
  niche_label text,
  ad_rate_low numeric(5,2),
  ad_rate_high numeric(5,2),
  shorts_count integer,
  shorts_avg_views bigint,
  affiliates text[],
  sells_digital_products boolean not null default false,
  monetization_confirmed boolean not null default false,
  has_instagram boolean not null default false,
  last_upload_at timestamptz,
  channel_started_at timestamptz,
  last_synced_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (platform, platform_channel_id)
);
alter table public.faceless_channels enable row level security;
create policy "public read" on public.faceless_channels for select using (true);
create index on public.faceless_channels (platform, subscribers desc);
create index on public.faceless_channels (niche_label);
create index on public.faceless_channels (monthly_views desc);
create index on public.faceless_channels using gin (channel_name gin_trgm_ops);

-- ─────────────────────────────────────────────
-- API KEYS
-- ─────────────────────────────────────────────
create table public.api_keys (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  name text not null,
  key_hash text not null unique,
  key_prefix text not null,
  last_used_at timestamptz,
  expires_at timestamptz,
  revoked_at timestamptz,
  created_at timestamptz not null default now()
);
alter table public.api_keys enable row level security;
create policy "owner only" on public.api_keys
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
create index on public.api_keys (user_id);
create index on public.api_keys (key_hash);
