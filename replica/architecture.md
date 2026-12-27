# Architecture — My Media Studio

**Date:** 2026-12-27
**Input:** replica/recon.md · replica/features.csv
**Next step:** /replica-design

---

## Stack

| Layer | Choice | Why |
|-------|--------|-----|
| **Web app** | Next.js 15 (App Router) + TypeScript | Server components handle dashboard data fetching cleanly; file-based routing maps 1:1 to screen inventory |
| **Styling** | Tailwind CSS + shadcn/ui | Dark dashboard aesthetic (like both reference apps); shadcn gives us pre-built accessible components to customise |
| **Database** | PostgreSQL on Supabase | Auth, database, storage and real-time in one managed service — zero infra to run for personal use |
| **ORM** | Drizzle ORM | Lighter than Prisma, type-safe, generates clean SQL, plays well with Supabase |
| **Auth** | Supabase Auth | Google OAuth built-in; single-user so no multi-tenant complexity needed |
| **Background jobs** | Inngest | Multi-step async functions with retries — exactly what the AI video pipeline needs (5-step job: script → images → voice → captions → assemble) |
| **File storage** | Cloudflare R2 | Cheap for large files (MP4s, scene images, audio); no egress fees |
| **Video assembly** | Creatomate API | Managed video rendering — composites scenes + audio + captions into MP4 without running FFmpeg ourselves |
| **AI — Script** | Anthropic Claude API (claude-sonnet-4-6) | Best narrative quality for storytelling scripts; supports prompt caching to cut costs |
| **AI — Images** | fal.ai (Flux 1.1 Pro) | Fast, high-quality scene image generation; pay-per-image, no GPU to manage |
| **AI — Voiceover** | ElevenLabs API | 60+ voices already mapped in recon; natural pacing; supports SSML for timing control |
| **AI — Captions** | OpenAI Whisper (via fal.ai) | Generate word-level timestamps from audio for auto-timed captions |
| **YouTube posting** | YouTube Data API v3 | Official; handles upload, metadata, scheduling |
| **Instagram posting** | Instagram Graph API | Official; requires Business/Creator account per channel |
| **Trend data** | SerpAPI (Google Trends endpoint) | Returns structured trend data without scraping; $50/mo covers personal use |
| **Channel research data** | YouTube Data API v3 (search + channels) | Build and refresh the Faceless Finder database ourselves |
| **Email** | Resend | For job failure alerts and scheduled post receipts |
| **Hosting** | Vercel | Zero config for Next.js; edge functions for lightweight API routes |

**One rule:** No microservices. Everything runs in one Next.js app + one Inngest worker. Add a service only when a limit is actually hit.

---

## Database Schema

### Design decisions
- Supabase Postgres with Row Level Security (RLS) on all user-owned tables
- Single `user_id` on every owned table — owner-only access enforced at RLS level
- UUIDs everywhere (Supabase default)
- All times in `timestamptz` stored UTC
- Enum values as `text` with `check` constraints (easier to migrate than Postgres ENUMs)
- Soft-delete via `archived_at` on channels; hard delete elsewhere
- No money stored — no billing in V1

```sql
-- ─────────────────────────────────────────────
-- USERS (managed by Supabase Auth — extended here)
-- ─────────────────────────────────────────────
create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.users enable row level security;
create policy "owner only" on public.users
  using (auth.uid() = id);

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
-- Presets are public; custom niches are owned
-- RLS: presets visible to all; custom rows scoped to creator (handled via user_id null = preset)
alter table public.niches enable row level security;
create policy "presets public, custom owner only" on public.niches
  using (is_preset = true or auth.uid()::text = (select user_id::text from channels where niche_id = niches.id limit 1));

-- ─────────────────────────────────────────────
-- VOICES (catalog — not user-owned)
-- ─────────────────────────────────────────────
create table public.voices (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  gender text not null check (gender in ('male', 'female', 'neutral')),
  style_tag text,                        -- 'Confident', 'Storyteller', 'Chill' etc.
  language text not null default 'en',
  provider text not null check (provider in ('elevenlabs', 'openai', 'google')),
  provider_voice_id text not null,       -- ElevenLabs voice ID or OpenAI voice name
  sample_url text,
  created_at timestamptz not null default now()
);
-- Public read, no write for users
alter table public.voices enable row level security;
create policy "voices public read" on public.voices for select using (true);

-- ─────────────────────────────────────────────
-- CHANNELS (a faceless channel persona)
-- ─────────────────────────────────────────────
create table public.channels (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  name text not null,
  niche_id uuid references public.niches(id) on delete set null,
  custom_niche_label text,               -- if niche_id is null (fully custom)

  -- Video defaults for this channel
  voice_id uuid references public.voices(id) on delete set null,
  art_style text,                        -- 'Comic','Disney','Anime','Realistic' etc.
  caption_style text,                    -- 'Bold Stroke','Karaoke','Clarity' etc.
  language text not null default 'en',
  video_duration text not null default '30-40s'
    check (video_duration in ('30-40s', '60-70s')),
  music_preset_ids uuid[],              -- selected background music tracks
  effect_glitch boolean not null default false,

  -- Autopilot
  autopilot_enabled boolean not null default false,
  autopilot_topics text[],
  autopilot_frequency text check (autopilot_frequency in ('daily','3x_week','weekly')),
  autopilot_publish_time time,          -- local time of day to post

  status text not null default 'active'
    check (status in ('active', 'paused', 'archived')),
  archived_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.channels enable row level security;
create policy "owner only" on public.channels using (auth.uid() = user_id);
create index on public.channels (user_id);
create index on public.channels (niche_id);

-- ─────────────────────────────────────────────
-- SOCIAL ACCOUNTS (connected platform per channel)
-- ─────────────────────────────────────────────
create table public.social_accounts (
  id uuid primary key default gen_random_uuid(),
  channel_id uuid not null references public.channels(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  platform text not null check (platform in ('youtube', 'instagram')),
  platform_account_id text not null,    -- YouTube channel ID or Instagram user ID
  account_name text not null,
  account_handle text,
  avatar_url text,
  access_token text not null,           -- store encrypted (Supabase Vault or encrypt in app)
  refresh_token text,
  token_expires_at timestamptz,
  status text not null default 'connected'
    check (status in ('connected', 'expired', 'error', 'disconnected')),
  connected_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (channel_id, platform)
);
alter table public.social_accounts enable row level security;
create policy "owner only" on public.social_accounts using (auth.uid() = user_id);
create index on public.social_accounts (channel_id);
create index on public.social_accounts (user_id, platform);

-- ─────────────────────────────────────────────
-- VIDEOS
-- ─────────────────────────────────────────────
create table public.videos (
  id uuid primary key default gen_random_uuid(),
  channel_id uuid not null references public.channels(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,

  -- Input
  topic text not null,
  format text not null check (format in ('long_form', 'short', 'podcast', 'single_scene', 'drag_drop')),

  -- Settings used (snapshot at generation time — channel defaults may change)
  voice_id uuid references public.voices(id) on delete set null,
  art_style text,
  caption_style text,
  music_preset_id uuid,
  effect_glitch boolean not null default false,

  -- Generated output
  script text,                          -- generated script
  title text,                           -- generated title
  description text,                     -- generated YouTube description
  voiceover_url text,                   -- R2 URL
  captions_url text,                    -- R2 URL (SRT or JSON)
  final_video_url text,                 -- R2 URL (MP4)
  thumbnail_urls text[],               -- up to 3 generated thumbnails
  duration_seconds integer,

  -- Pipeline state
  status text not null default 'pending'
    check (status in ('pending','generating_script','generating_images','generating_voice',
                      'generating_captions','assembling','ready','failed')),
  inngest_run_id text,                  -- for tracking the job
  error_message text,
  generation_started_at timestamptz,
  generation_completed_at timestamptz,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.videos enable row level security;
create policy "owner only" on public.videos using (auth.uid() = user_id);
create index on public.videos (channel_id, created_at desc);
create index on public.videos (user_id, status);

-- ─────────────────────────────────────────────
-- VIDEO SCENES (individual scenes within a video)
-- ─────────────────────────────────────────────
create table public.video_scenes (
  id uuid primary key default gen_random_uuid(),
  video_id uuid not null references public.videos(id) on delete cascade,
  position integer not null,
  narration text not null,
  image_url text,                        -- R2 URL
  image_prompt text,                     -- prompt used to generate it
  duration_seconds numeric(5,2),
  regenerated_at timestamptz,            -- if the scene was manually re-generated
  created_at timestamptz not null default now(),
  unique (video_id, position)
);
-- RLS inherited via video_id join — enforce in app layer for performance
alter table public.video_scenes enable row level security;
create policy "owner via video" on public.video_scenes
  using (exists (select 1 from public.videos v where v.id = video_id and v.user_id = auth.uid()));
create index on public.video_scenes (video_id, position);

-- ─────────────────────────────────────────────
-- SCHEDULED POSTS
-- ─────────────────────────────────────────────
create table public.scheduled_posts (
  id uuid primary key default gen_random_uuid(),
  video_id uuid not null references public.videos(id) on delete cascade,
  channel_id uuid not null references public.channels(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,

  platforms text[] not null,            -- ['youtube','instagram']
  title text not null,
  caption text,
  scheduled_at timestamptz,            -- null = post now
  posted_at timestamptz,

  -- Per-platform results
  youtube_post_id text,
  youtube_status text default 'pending'
    check (youtube_status in ('pending','posting','posted','failed','skipped')),
  youtube_error text,
  instagram_post_id text,
  instagram_status text default 'pending'
    check (instagram_status in ('pending','posting','posted','failed','skipped')),
  instagram_error text,

  status text not null default 'scheduled'
    check (status in ('scheduled','posting','posted','partial','failed','cancelled')),
  inngest_run_id text,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.scheduled_posts enable row level security;
create policy "owner only" on public.scheduled_posts using (auth.uid() = user_id);
create index on public.scheduled_posts (channel_id, scheduled_at);
create index on public.scheduled_posts (user_id, status);
create index on public.scheduled_posts (scheduled_at) where status = 'scheduled';

-- ─────────────────────────────────────────────
-- TREND DATA (cached, refreshed weekly)
-- ─────────────────────────────────────────────
create table public.trend_data (
  id uuid primary key default gen_random_uuid(),
  keyword text not null,
  region text not null default 'worldwide',
  platform text not null default 'youtube',
  growth_pct integer,
  direction text check (direction in ('rising', 'steady', 'fading')),
  chart_data jsonb not null default '[]', -- [{date, value}]
  related_keywords jsonb not null default '[]', -- [{keyword, growth_pct}]
  is_preset boolean not null default false,
  refreshed_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (keyword, region, platform)
);
-- Public read (no user data)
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
  platform_channel_id text not null,    -- YouTube channel ID or IG user ID
  channel_name text not null,
  handle text,
  subscribers bigint,
  monthly_views bigint,
  upload_frequency text,               -- '3x/week', '1x/month' etc.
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
-- Public read
alter table public.faceless_channels enable row level security;
create policy "public read" on public.faceless_channels for select using (true);
create index on public.faceless_channels (platform, subscribers desc);
create index on public.faceless_channels (niche_label);
create index on public.faceless_channels (monthly_views desc);

-- ─────────────────────────────────────────────
-- BACKGROUND MUSIC (preset track catalog)
-- ─────────────────────────────────────────────
create table public.music_presets (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  audio_url text not null,             -- R2 URL
  duration_seconds integer,
  mood_tags text[],
  created_at timestamptz not null default now()
);
alter table public.music_presets enable row level security;
create policy "public read" on public.music_presets for select using (true);

-- ─────────────────────────────────────────────
-- API KEYS (for Claude MCP / external tools)
-- ─────────────────────────────────────────────
create table public.api_keys (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  name text not null,
  key_hash text not null unique,        -- bcrypt hash of the actual key
  key_prefix text not null,             -- first 8 chars shown in UI (e.g. "dmai_abc")
  last_used_at timestamptz,
  expires_at timestamptz,
  revoked_at timestamptz,
  created_at timestamptz not null default now()
);
alter table public.api_keys enable row level security;
create policy "owner only" on public.api_keys using (auth.uid() = user_id);
create index on public.api_keys (user_id);
```

**Tables: 11** (users, niches, voices, channels, social_accounts, videos, video_scenes, scheduled_posts, trend_data, faceless_channels, music_presets, api_keys)

---

## API Routes

### Auth
| Route | What | Who | Input | Output |
|-------|------|-----|-------|--------|
| `GET /auth/callback` | Supabase OAuth callback | public | Supabase token | redirect to `/dashboard` |
| `POST /auth/logout` | Sign out | owner | — | redirect to `/login` |

### Channels
| Route | What | Who | Input | Output |
|-------|------|-----|-------|--------|
| `GET /api/channels` | List all channels | owner | — | `Channel[]` with niche + social account status |
| `POST /api/channels` | Create channel | owner | name, niche_id, voice_id, art_style, caption_style | `Channel` |
| `GET /api/channels/[id]` | Get channel detail | owner | — | `Channel` + recent videos + upcoming posts |
| `PATCH /api/channels/[id]` | Update channel settings | owner | any channel field | `Channel` |
| `DELETE /api/channels/[id]` | Archive channel | owner | — | 204 |
| `PATCH /api/channels/[id]/autopilot` | Toggle + configure autopilot | owner | enabled, topics[], frequency, publish_time | `Channel` |

### Social Accounts
| Route | What | Who | Input | Output |
|-------|------|-----|-------|--------|
| `GET /api/channels/[id]/social-accounts` | List connected accounts | owner | — | `SocialAccount[]` |
| `GET /auth/youtube/connect?channel_id=` | Start YouTube OAuth | owner | channel_id | redirect to Google OAuth |
| `GET /auth/youtube/callback` | YouTube OAuth callback | owner | code, state | upsert social_account, redirect |
| `GET /auth/instagram/connect?channel_id=` | Start Instagram OAuth | owner | channel_id | redirect to Meta OAuth |
| `GET /auth/instagram/callback` | Instagram OAuth callback | owner | code, state | upsert social_account, redirect |
| `DELETE /api/social-accounts/[id]` | Disconnect an account | owner | — | 204 |
| `POST /api/social-accounts/[id]/refresh` | Refresh expired token | owner | — | updated `SocialAccount` |

### Video Maker
| Route | What | Who | Input | Output |
|-------|------|-----|-------|--------|
| `POST /api/videos` | Start video generation | owner | channel_id, topic, format, overrides{} | `Video` (status: pending) — fires Inngest job |
| `GET /api/videos` | List videos | owner | channel_id?, status?, page | `Video[]` paginated |
| `GET /api/videos/[id]` | Get video + scenes | owner | — | `Video` + `VideoScene[]` |
| `GET /api/videos/[id]/status` | Poll generation progress | owner | — | `{status, step, pct}` |
| `POST /api/videos/[id]/scenes/[pos]/regenerate` | Re-generate one scene | owner | — | updated `VideoScene` |
| `DELETE /api/videos/[id]` | Delete video + R2 assets | owner | — | 204 |

### Inngest Functions (background jobs)
| Function | Trigger | Steps |
|----------|---------|-------|
| `video/generate` | `POST /api/videos` | 1. Generate script (Claude) → 2. Generate scene images in parallel (fal.ai Flux) → 3. Generate voiceover (ElevenLabs) → 4. Transcribe + timestamp captions (Whisper) → 5. Assemble video (Creatomate) → 6. Upload to R2 → update video.status = ready |
| `post/schedule` | `POST /api/scheduled-posts` or `scheduled_at` reached | 1. Refresh OAuth tokens if needed → 2. Post to YouTube → 3. Post to Instagram → update post status |
| `autopilot/tick` | Inngest cron (every hour) | For each channel with autopilot_enabled, check if a post is due → pick next topic from pool → trigger `video/generate` → trigger `post/schedule` |
| `trend-data/refresh` | Inngest cron (weekly, Monday 00:00 UTC) | Fetch growth data from SerpAPI for all preset niches + recent user searches → upsert trend_data |
| `faceless-channels/sync` | Inngest cron (weekly, Sunday 02:00 UTC) | For each channel in faceless_channels, fetch fresh stats from YouTube Data API → update |
| `token/refresh-check` | Inngest cron (daily) | Find social_accounts where token_expires_at < now() + 7 days → refresh tokens proactively |

### Faceless Finder
| Route | What | Who | Input | Output |
|-------|------|-----|-------|--------|
| `GET /api/faceless-channels` | Search + filter | owner | platform, niche, sort, page, q | `FacelessChannel[]` paginated |
| `POST /api/faceless-channels/seed` | Admin: seed DB from YouTube API | owner | niche_keywords[], max_per_niche | queues a batch sync job |

### Trend Finder
| Route | What | Who | Input | Output |
|-------|------|-----|-------|--------|
| `GET /api/trends` | Get ranked trending niches | owner | region?, timeframe? | `TrendData[]` ordered by growth_pct desc |
| `GET /api/trends/search` | Search a specific keyword | owner | q, region | `TrendData` with chart_data + related |

### Social Scheduler
| Route | What | Who | Input | Output |
|-------|------|-----|-------|--------|
| `GET /api/scheduled-posts` | Get posts for calendar | owner | channel_id?, from, to | `ScheduledPost[]` |
| `POST /api/scheduled-posts` | Create a scheduled post | owner | video_id, channel_id, platforms[], title, caption, scheduled_at? | `ScheduledPost` |
| `PATCH /api/scheduled-posts/[id]` | Edit a scheduled post | owner | title?, caption?, scheduled_at?, platforms[]? | `ScheduledPost` |
| `DELETE /api/scheduled-posts/[id]` | Cancel a post | owner | — | 204 |
| `POST /api/scheduled-posts/[id]/retry` | Retry a failed post | owner | — | triggers `post/schedule` job |

### Settings
| Route | What | Who | Input | Output |
|-------|------|-----|-------|--------|
| `PATCH /api/settings/profile` | Update name/email/password | owner | full_name?, email?, password? | `User` |
| `GET /api/settings/api-keys` | List API keys | owner | — | `APIKey[]` (hash hidden) |
| `POST /api/settings/api-keys` | Create API key | owner | name | `{key: "mms_...", id}` — only time full key shown |
| `DELETE /api/settings/api-keys/[id]` | Revoke key | owner | — | 204 |
| `GET /api/settings/usage` | Get usage summary | owner | — | `{videos_made, posts_scheduled, channels_count}` |

**Total routes: ~35** (auth: 2, channels: 6, social: 7, videos: 6, finder: 2, trends: 2, scheduler: 5, settings: 5)

---

## Parts That Bite

**1. AI video pipeline (the hardest one)**
The pipeline is 5 sequential + parallel steps. Any step can fail halfway through, leaving orphaned R2 assets. Strategy:
- Inngest handles retries automatically per step
- Each step updates `videos.status` before it starts — resume from last successful step on retry
- Scene images generated in parallel (all scenes at once) — if one fails, retry only that scene
- Store Creatomate render ID so the assembly step can poll for completion (async webhook)
- Cap video generation at 10 minutes; fail and notify if exceeded

**2. YouTube + Instagram OAuth + posting**
- YouTube: OAuth 2.0, access tokens expire in 1 hour, refresh tokens long-lived. Quota: 10,000 units/day on free tier — a single video upload costs 1,600 units, so ~6 uploads/day on free. Apply for quota increase for personal use.
- Instagram: Graph API requires a Facebook Page + Instagram Business/Creator account linked to it. Posting a Reel costs two API calls (upload container → publish). 200 calls/hour per token.
- Token storage: encrypt access_token and refresh_token at rest using Supabase Vault before writing to DB.
- Race condition: Inngest `post/schedule` job checks token freshness at step 1 before posting. Stale token → refresh → retry step 1.

**3. Faceless channel database (sourcing)**
- YouTube Data API v3 quota: 10,000 units/day free. A `channels.list` call costs 1 unit. Can fetch ~10,000 channels/day.
- Strategy: seed with curated list of known channels (start with the 60 from Digital Maker AI recon), then expand weekly by searching YouTube for channels in each niche keyword.
- Refresh stats weekly (not daily) to stay within quota.
- If quota becomes a bottleneck: RapidAPI has unofficial YouTube stats APIs at low cost.

**4. SerpAPI / Trend data**
- SerpAPI Google Trends endpoint returns structured JSON. 100 searches/month on free, $50/mo for 5,000. For weekly refresh of 20 niches = 20 calls/week = ~80/month → $50 plan is enough.
- Cache results aggressively in `trend_data` table. Only re-fetch if `refreshed_at < now() - 7 days`.

**5. Idempotency on posting**
- Inngest delivers events at-least-once. The `post/schedule` function must check `youtube_status = 'posted'` before attempting to re-post. Same for Instagram.
- Store platform post IDs immediately after a successful post to prevent duplicates.

**6. Time zones**
- All `scheduled_at` stored in UTC. The UI converts to user's browser timezone for display. The autopilot `publish_time` is stored as a local `time` and converted to UTC at schedule time using the user's saved timezone (add `timezone text` to `users` table).

---

## Build Order

### Milestone 0 — Vertical Slice (proves the stack, 2–3 days)
Screens: S01, S03, S05, S07, S08, S10, S11
Tables: users, channels, niches (seed data), voices (seed data), videos, video_scenes
Routes: auth callback, POST /api/channels, POST /api/videos, GET /api/videos/[id]/status

**Goal:** Log in → create a channel with a niche → type a topic → watch a real video get generated → see the finished video in preview. No scheduling. No social connect. Proves the AI pipeline end-to-end.

---

### Milestone 1 — Full Video Maker (1 week)
Screens: S07–S11 complete (all states: empty, generating, error, ready, scene regen)
Tables: video_scenes (complete), music_presets (seed)
Routes: all video routes, scene regeneration, thumbnail gen
Jobs: `video/generate` Inngest function fully wired with error handling and status updates

**Done when:** Any format, any niche, any voice, any art style → polished MP4 downloadable.

---

### Milestone 2 — Research Tools (1 week)
Screens: S12, S13, S14, S15
Tables: faceless_channels (seeded with ~100 channels), trend_data (seeded with 20 preset niches)
Routes: GET /api/faceless-channels, GET /api/trends, GET /api/trends/search
Jobs: `trend-data/refresh` cron, `faceless-channels/sync` cron

**Done when:** Faceless Finder shows filterable channel cards. Trend Finder shows ranked niches with charts. Both have "Make a video" CTAs that pre-fill the Video Maker.

---

### Milestone 3 — Social Scheduler (1–2 weeks, hardest milestone)
Screens: S16, S17, S18, S21
Tables: social_accounts, scheduled_posts
Routes: all scheduler + social account routes including YouTube + Instagram OAuth
Jobs: `post/schedule` Inngest function, `token/refresh-check` cron

**Done when:** Connect YouTube + Instagram to a channel → schedule a finished video → it posts at the right time → calendar shows the result.

---

### Milestone 4 — Auto-pilot (3–4 days)
Screens: auto-pilot tab on S04
Tables: channels (autopilot fields already in schema)
Routes: PATCH /api/channels/[id]/autopilot
Jobs: `autopilot/tick` hourly cron

**Done when:** Enable autopilot on a channel → it generates + schedules a video without any manual action.

---

### Milestone 5 — Settings & Polish (3–4 days)
Screens: S19–S23
Tables: api_keys
Routes: all settings routes
Extras: usage tracking, R2 cleanup for deleted videos, error notification emails via Resend

**Done when:** Profile editable, API keys work (can call from Claude), usage visible.

---

## Summary

**Stack in one line:** Next.js 15 + TypeScript → Supabase (Postgres + Auth + Storage) → Inngest (jobs) → Cloudflare R2 (files) → Creatomate (video assembly) → Claude + fal.ai + ElevenLabs (AI) → Vercel (hosting)

**Tables:** 12
**Routes:** ~35
**Inngest functions:** 6 (video/generate, post/schedule, autopilot/tick, trend-data/refresh, faceless-channels/sync, token/refresh-check)

**Three riskiest parts:**
1. AI video pipeline — multi-step async job with 5 external API calls that can each fail independently
2. YouTube + Instagram OAuth + posting — quota limits, token expiry, Instagram Business account requirement
3. Faceless channel database sourcing — YouTube Data API quota management for seeding + weekly refresh

**What is out of scope in V1:** billing, multi-tenant, AI avatars, whiteboard/documentary formats, digital products, Prompt Maker

**Next step:** `/replica-design` — colour system, type scale, component library, dark dashboard aesthetic
