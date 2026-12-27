# Replica Recon Map — My Media Studio

**Date:** 2026-12-27
**Owner:** Nizamudeen Abdulkharim (personal use, potential to scale)
**Reference apps:** FacelessReels (facelessreels.com) · Digital Maker AI (digitalmaker.ai)
**Platform:** Web app
**Scope:** Faceless YouTube + Instagram channel management — Video Maker, Faceless Finder, Trend Finder, Social Scheduler. Multi-channel persona management from a single owner dashboard.

---

## Core Loop (in their words, adapted)

> Pick a niche → research what's working → generate a faceless video → schedule it to YouTube and Instagram → repeat on auto-pilot across multiple channels.

One owner. Many channels. Each channel has its own niche, voice, style and social accounts.

---

## Sources Used

| Source | What it gave |
|--------|-------------|
| facelessreels.com/dashboard/create | Full 8-step series creation wizard (live, logged in) |
| digitalmaker.ai/faceless-finder | Full channel database UI, filters, 60 top channels with stats |
| digitalmaker.ai/trend-finder | 20 fastest-growing niches, search interest charts |
| digitalmaker.ai/free-video | Full video format selection (9 formats, step 1 of 9) |
| digitalmaker.ai/content-calendar | Social Scheduler UI and flow |
| digitalmaker.ai/tools | Prompt Maker — 10 AI tools |
| digitalmaker.ai/settings | All 11 settings tabs captured |
| digitalmaker.ai (marketing) | Pricing, feature matrix, positioning |

---

## Screen Inventory

### Auth
| ID | Screen | Route | Purpose | Key Components | States |
|----|--------|-------|---------|----------------|--------|
| S01 | Login | `/login` | Authenticate owner | Google OAuth button, email/password form | default, error, loading |
| S02 | Register | `/register` | First-time setup | Google OAuth, email form, T&C | default, error |

### Dashboard
| ID | Screen | Route | Purpose | Key Components | States |
|----|--------|-------|---------|----------------|--------|
| S03 | Dashboard Home | `/dashboard` | Overview of all channels | Channel cards, quick stats (videos made, posts scheduled, niche), quick-create button | empty (no channels), populated |
| S04 | Channel Detail | `/dashboard/channels/[id]` | Single channel overview | Videos list, schedule preview, niche badge, connected accounts status | empty, active, paused |

### Channel Management
| ID | Screen | Route | Purpose | Key Components | States |
|----|--------|-------|---------|----------------|--------|
| S05 | Create Channel | `/channels/new` | Set up a new channel persona | Name, niche picker, platform connections (YouTube/Instagram), voice, art style, caption style | step 1–3 wizard |
| S06 | Channel Settings | `/channels/[id]/settings` | Edit existing channel | Same fields as create, plus danger zone (delete) | default, saving, error |

### Video Maker
| ID | Screen | Route | Purpose | Key Components | States |
|----|--------|-------|---------|----------------|--------|
| S07 | Video Format Picker | `/video/new` | Choose video type | Format cards with preview images and descriptions | default |
| S08 | Video Topic Input | `/video/new/topic` | Enter topic / script prompt | Text area, niche tag, channel selector | empty, filled |
| S09 | Video Settings | `/video/new/settings` | Pick voice, style, captions, music | Voice picker (tabs: All/Male/Female), art style grid, caption style grid, music picker, effects toggles | loading voices, configured |
| S10 | Video Generation | `/video/new/generating` | Show progress while AI makes the video | Step-by-step progress bar (Script → Scenes → Voice → Captions → Export), estimated time | generating, done, error |
| S11 | Video Preview & Edit | `/video/[id]` | Review finished video, download or schedule | Video player, scene editor, title/description editor, Share button, Schedule button, Download button | preview, editing, scheduling |

### Faceless Finder
| ID | Screen | Route | Purpose | Key Components | States |
|----|--------|-------|---------|----------------|--------|
| S12 | Faceless Finder | `/faceless-finder` | Research existing faceless channels | Platform tabs (YouTube/Instagram), search box, niche filter, video style filter, format filter, sort (subs high→low), tag filters, channel cards | loading, populated, filtered, empty results |
| S13 | Channel Detail Card | modal on S12 | Deep dive on one channel | Channel stats (subs, monthly views, upload freq, avg length, shorts stats), niche badge, ad rate, affiliate tags, "Make a video in this niche" CTA | default |

### Trend Finder
| ID | Screen | Route | Purpose | Key Components | States |
|----|--------|-------|---------|----------------|--------|
| S14 | Trend Finder | `/trend-finder` | Discover rising YouTube niches | Trends / Outliers tabs, keyword search, region picker, timeframe picker, trending tags row, niche growth list (ranked with %), niche detail chart | loading, populated, search results |
| S15 | Niche Chart Detail | modal/expand on S14 | Full search interest chart for one niche | Line chart (12 months), growth %, related rising searches, "Make a video" CTA | loading, rendered |

### Social Scheduler
| ID | Screen | Route | Purpose | Key Components | States |
|----|--------|-------|---------|----------------|--------|
| S16 | Content Calendar | `/scheduler` | Plan and schedule posts across channels | Channel selector, Week/Month/List view tabs, drag-and-drop video slots, media library sidebar | empty (no posts), populated, dragging |
| S17 | Schedule Post | modal on S16 | Configure a post for publishing | Video picker, platform checkboxes (YouTube/Instagram), title/caption editor, date/time picker, post now vs schedule toggle | default, scheduling, scheduled, error |
| S18 | Post Detail | `/scheduler/posts/[id]` | View or edit a scheduled/published post | Post metadata, platform status badges (pending/published/failed), edit/delete options | pending, published, failed |

### Account & Settings
| ID | Screen | Route | Purpose | Key Components | States |
|----|--------|-------|---------|----------------|--------|
| S19 | Settings — Profile | `/settings` | Edit name, email, password | First name, email, password fields, save button, share page toggle | default, saving, saved |
| S20 | Settings — API Keys | `/settings/api` | Manage API keys for external tools | Key list, create key form, usage hint, curl example | empty, populated |
| S21 | Settings — Connected Accounts | `/settings/connections` | Connect YouTube and Instagram OAuth | Platform rows with connect/disconnect, account name + avatar on connect | disconnected, connected, error |
| S22 | Settings — AI Connector | `/settings/ai-connector` | Connect Claude MCP, ChatGPT, Gemini | Connector cards with setup instructions per tool | default |
| S23 | Settings — Usage | `/settings/usage` | See credit/quota usage | Video minutes used, images used, AI credits, free video quota, resets countdown | populated |

---

## User Flows

```
F01  Create a new channel persona
     S03 Dashboard → S05 Create Channel (niche + voice + style + connect YouTube/Instagram) → S04 Channel Detail
     edge: YouTube not connected yet → prompt to connect in S21 first
     edge: niche not in presets → custom niche input field

F02  Make a faceless video for a channel
     S04 Channel Detail → S07 Format Picker → S08 Topic Input → S09 Settings → S10 Generating → S11 Preview
     edge: generation fails → retry with same settings or change topic
     edge: not happy with a scene → regenerate individual scene from S11
     happy path clicks: 7

F03  Research a niche before making a video
     S03/S14 Trend Finder → find rising niche → S15 Niche Chart → click "Make a video" → S08 Topic Input (pre-filled)
     F03 feeds directly into F02 from step 3 onwards

F04  Find a reference faceless channel to model strategy on
     S12 Faceless Finder → filter by niche → open channel card S13 → note upload freq + ad rate + affiliate → click "Make a video in this niche" → S08
     F04 also feeds into F02

F05  Schedule a finished video to YouTube + Instagram
     S11 Video Preview → Schedule button → S17 Schedule Post (pick channel, platforms, time) → S16 Calendar (slot appears)
     edge: Instagram account not connected → redirect to S21
     edge: YouTube posting fails → retry from S18

F06  Auto-pilot: set a channel to generate and post on a schedule
     S04 Channel Detail → Autopilot tab → set niche topics pool + post frequency + post time → enable → system generates + schedules automatically
     edge: topic pool empty → prompt to add more or use Trend Finder
```

---

## Components

| Component | Variants | States | Used On |
|-----------|----------|--------|---------|
| ChannelCard | compact (dashboard grid), expanded (settings) | active, paused, no-social | S03, S04 |
| VideoCard | grid tile, list row | generating, ready, scheduled, published, failed | S04, S11, S16 |
| NichePickerGrid | presets tab, custom tab | unselected, selected | S05, S08 |
| VoicePicker | All / Male / Female tabs, grid of voice cards with play button | unplayed, playing, selected | S09, S05 |
| ArtStyleGrid | image cards with label | unselected, selected | S09, S05 |
| CaptionStyleGrid | preview card with style name | unselected, selected | S09, S05 |
| MusicPicker | preset tab, custom tab, play button per track | unplayed, playing, selected | S09 |
| ChannelStatCard | subscribers, monthly views, upload freq, ad rate | loading, populated | S13 |
| TrendRow | rank number, niche label, % growth badge, NEW tag | default, selected | S14 |
| TrendChart | line chart, 12-month range | loading, rendered | S15 |
| CalendarGrid | week/month/list view tabs, droppable slots | empty, has-post | S16 |
| PlatformBadge | YouTube, Instagram | connected, disconnected, posting, posted, failed | S17, S18, S21 |
| ProgressStepper | step labels, current step indicator | pending, active, complete, error | S10, S05 wizard |
| SettingsTabs | horizontal tab bar | active tab | S19–S23 |
| APIKeyRow | name, created date, last used, revoke button | active, revoked | S20 |
| SidebarNav | icon + label, active state | collapsed, expanded | all app screens |

---

## Inferred Data Model

```
User
  id, email, name, avatar_url, created_at
  evidence: S19 profile tab, Google OAuth
  confidence: high

Channel (a persona the user manages)
  id, user_id, name, niche_id, voice_id, art_style, caption_style,
  music_ids[], effects{glitch, animated_hook},
  language, video_duration, publish_time,
  autopilot_enabled, autopilot_topics[], autopilot_frequency,
  created_at, status (active | paused | archived)
  evidence: FacelessReels 8-step wizard, S05 Create Channel
  confidence: high

Niche (preset or custom)
  id, label, description, is_preset, ad_rate_low, ad_rate_high,
  platform (youtube | instagram | both)
  evidence: FacelessReels step 1 presets, Faceless Finder niche filter
  confidence: high

Voice
  id, name, gender, style_tag, language, provider (openai | google | elevenlabs)
  evidence: DigitalMaker 60 voices with gender + style tags
  confidence: high

SocialAccount (one per connected platform per channel)
  id, channel_id, platform (youtube | instagram),
  platform_account_id, account_name, avatar_url,
  access_token (encrypted), refresh_token (encrypted), token_expires_at,
  connected_at, status (connected | expired | error)
  evidence: S21 connected accounts, FacelessReels step 7
  confidence: high

Video
  id, channel_id, topic, format (long_form | short | podcast | single_scene | drag_drop),
  script, scenes[{image_url, narration, duration}],
  voiceover_url, captions_url, final_video_url,
  thumbnail_url, title, description,
  duration_seconds, status (generating | ready | failed),
  created_at, generation_log
  evidence: S07–S11 video maker flow
  confidence: high

ScheduledPost
  id, video_id, channel_id,
  platforms[] (youtube | instagram),
  scheduled_at, posted_at,
  youtube_post_id, instagram_post_id,
  caption, title,
  status (scheduled | posted | failed | cancelled),
  error_message
  evidence: S16–S18 social scheduler, FacelessReels step 8
  confidence: high

TrendData (cached, refreshed weekly)
  id, keyword, region, platform (youtube),
  growth_pct, direction (rising | steady | fading),
  timeframe, related_keywords[{keyword, growth_pct}],
  chart_data (json — weekly data points),
  refreshed_at
  evidence: DigitalMaker Trend Finder
  confidence: medium (data source TBD — YouTube Trends API or scrape)

FacelessChannel (reference database, not user-owned)
  id, platform (youtube | instagram),
  channel_name, handle, subscribers, monthly_views,
  upload_frequency, avg_video_length, total_videos,
  niche_id, ad_rate_low, ad_rate_high,
  shorts_count, shorts_avg_views,
  affiliates[], sells_digital_products, monetization_confirmed,
  last_upload_at, started_at, last_synced_at
  evidence: DigitalMaker Faceless Finder — 3,913 channels
  confidence: high (structure clear; data source is the hard part)

APIKey
  id, user_id, name, key_hash, last_used_at, created_at, revoked_at
  evidence: S20 API tab
  confidence: high
```

---

## Feature Matrix (summary — see features.csv for full list)

| Feature | Area | Priority | Reference App | Notes |
|---------|------|----------|---------------|-------|
| Google OAuth login | Auth | must | both | Single owner, no signup flow needed initially |
| Multi-channel management | Channels | must | FacelessReels | Each channel = separate niche + voice + style + social accounts |
| Niche preset picker | Channels | must | FacelessReels step 1 | Pre-load 8+ presets, allow custom |
| Voice picker (60 voices) | Video | must | DigitalMaker | Filter by gender + style |
| Art style picker | Video | must | FacelessReels step 4 | 13 styles as image cards |
| Caption style picker | Video | must | FacelessReels step 5 | 9 styles |
| Background music picker | Video | should | FacelessReels step 3 | Preset tracks + custom upload |
| Video format selection | Video | must | DigitalMaker | Long-form, Short, Podcast, Single Scene minimum |
| AI script generation | Video | must | both | Topic → script via LLM |
| AI scene image generation | Video | must | both | Script → scene images via image gen API |
| AI voiceover generation | Video | must | both | Script + voice → audio via ElevenLabs/OpenAI |
| Caption overlay | Video | must | both | Auto-timed to voiceover |
| Video assembly | Video | must | both | Scenes + audio + captions → final MP4 |
| Video preview + download | Video | must | both | Player + download button |
| Faceless Finder | Research | must | DigitalMaker | Channel database, filter by niche/format/subs |
| Channel stats cards | Research | must | DigitalMaker | Subs, monthly views, upload freq, ad rate |
| Trend Finder | Research | must | DigitalMaker | Rising niches with % growth |
| Trend chart per niche | Research | should | DigitalMaker | 12-month interest chart |
| "Make video in this niche" CTA | Research | must | DigitalMaker | Deep link from Finder → Video Maker |
| Content calendar (week/month/list) | Scheduler | must | DigitalMaker | Drag-and-drop scheduling |
| YouTube posting | Scheduler | must | both | OAuth, post now or scheduled |
| Instagram posting | Scheduler | must | both | Business/Creator account required |
| Auto-pilot per channel | Scheduler | should | DigitalMaker | Topic pool + frequency + auto-generate + post |
| Account settings — profile | Settings | must | DigitalMaker | Name, email, password |
| Account settings — connected accounts | Settings | must | both | YouTube + Instagram OAuth per channel |
| Account settings — API keys | Settings | should | DigitalMaker | For Claude MCP / external tools |
| Account settings — usage | Settings | should | DigitalMaker | Video minutes, AI credits used |
| AI Connector (Claude MCP) | Settings | could | DigitalMaker | Later — once core is stable |
| Glitch effect | Video | could | FacelessReels step 6 | Nice to have |
| Animated hook (5s motion) | Video | could | FacelessReels step 6 | Requires video gen API |
| Multiple languages | Video | could | DigitalMaker | V2 |
| AI Avatar | Video | skip | DigitalMaker | Out of scope for now |
| Digital products (ebooks etc.) | Products | skip | DigitalMaker | Out of scope |

---

## What Cannot Be Cloned

| Item | Reason |
|------|--------|
| FacelessReels' 3,913 channel database | Their proprietary data — must source independently (YouTube API, manual curation) |
| DigitalMaker's trend data | Their scraping infra — need own YouTube Trends API integration |
| ElevenLabs voices | Licensed per account — integrate via API key, don't bundle |
| AI-generated scene images | Need own image gen API (DALL-E, Stability, Flux, etc.) |
| Background music tracks | Need licensed tracks (Epidemic Sound API, Pixabay Music, etc.) |
| YouTube/Instagram network effects | The audience is theirs |

---

## Size Estimate

| Area | Screens | Flows | Entities | Hard parts |
|------|---------|-------|----------|------------|
| Auth + settings | 5 | 1 | User, APIKey | OAuth for YT + IG |
| Channel management | 2 | 1 | Channel, Niche | — |
| Video Maker | 5 | 1 | Video, Voice | AI pipeline (script→scenes→voice→assemble) |
| Faceless Finder | 2 | 1 | FacelessChannel | Sourcing + keeping 3K+ channels fresh |
| Trend Finder | 2 | 1 | TrendData | YouTube Trends data source |
| Social Scheduler | 3 | 2 | ScheduledPost, SocialAccount | YouTube + Instagram posting APIs |
| Auto-pilot | 1 (tab in channel) | 1 | — | Background job scheduling |

**Three hardest parts:**
1. **AI video pipeline** — script + image gen + voiceover + assembly is a multi-step async job; needs a queue (BullMQ/Inngest), storage (R2/S3), and reliable error handling
2. **Social account OAuth + posting** — YouTube and Instagram both have tricky OAuth flows, quota limits, and posting restrictions (Instagram needs Business/Creator account)
3. **Faceless channel database** — sourcing and refreshing 1,000+ channels requires a YouTube Data API quota strategy or a third-party data provider

**Size: L** — a few weeks of focused work for the core (Video Maker + Faceless Finder + Trend Finder + Social Scheduler). Autopilot adds another sprint.

**Next step:** `/replica-architect`

---

## Personal-use notes (not in reference apps)

- No billing, plans, or paywalls — it's all yours
- No team seats needed in V1
- No watermarks
- Settings can be simpler — one user, many channels
- The "upgrade to premium" gates in both reference apps are removed — build everything for yourself
