# Build Log

## Shell & Primitives — 2026-12-27
Scaffolded Next.js 16 (App Router, TypeScript). Installed: Supabase, Inngest, Radix UI, Lucide React, CVA, clsx, tailwind-merge.

Design tokens wired via CSS custom properties in `globals.css` using Tailwind v4 `@theme` mapping (no tailwind.config.ts — Tailwind v4 is CSS-first).

Primitives built:
- `Button` — 4 variants (primary/secondary/ghost/danger), 3 sizes, loading state
- `Input` — with error state
- `Badge` — 6 variants (default/accent/success/danger/posting/warning)
- `Separator` — Radix primitive
- `Sidebar` — navigation with active state via `usePathname()` (wrapped in `<Suspense>` in layout for Next.js 16 SSR compatibility)
- `Header` — fixed header with title + action slots

Seed data layer (`/lib/seed-data.ts`): 15 niches, 10 voices, 3 channels, 3 videos, 6 faceless channels, 6 trend entries.

---

## Screen builds

| ID | Screen | Route | Date | Status | Notes |
|----|--------|-------|------|--------|-------|
| — | Login | `/login` | 2026-12-27 | Done | Google OAuth + email/pass UI; links to /dashboard (no real auth yet) |
| S03 | Dashboard | `/dashboard` | 2026-12-27 | Done | Channel cards with air bar, stats row, recent videos list |
| S05 | Create Channel | `/channels/new` | 2026-12-27 | Done | 3-step wizard: name+niche, voice+style, connect platforms |
| S07 | Video Format Picker | `/video/new` | 2026-12-27 | Done | 5 format cards with icons and descriptions |
| S08 | Topic Input | `/video/new/topic` | 2026-12-27 | Done | Channel selector, textarea, quick prompts, language picker |
| S09 | Video Settings | `/video/new/settings` | 2026-12-27 | Done | Voice tabs, art style grid, caption style grid, music presets, glitch toggle |
| S10 | Generation | `/video/new/generating` | 2026-12-27 | Done | Animated 5-step progress (simulated), auto-redirect on completion |
| S11 | Video Preview | `/video/[id]` | 2026-12-27 | Done | Player placeholder, scene list with regen hover, download/schedule CTAs |
| S12 | Faceless Finder | `/faceless-finder` | 2026-12-27 | Done | Channel grid with stats, niche/sort filters |
| S14 | Trend Finder | `/trend-finder` | 2026-12-27 | Done | Ranked list with sparkline bars, Make video CTA |
| S16 | Scheduler | `/scheduler` | 2026-12-27 | Done | Week grid with day/time slots, sample scheduled posts |
| S19 | Settings – Profile | `/settings` | 2026-12-27 | Done | Name, email, timezone, password fields |
| S20 | Settings – API Keys | `/settings/api` | 2026-12-27 | Done | Key list with copy/revoke, create button |
| S21 | Settings – Connections | `/settings/connections` | 2026-12-27 | Done | Per-channel platform connect/disconnect |
| S22 | Settings – AI Tools | `/settings/ai-connector` | 2026-12-27 | Done | API key inputs for all 6 AI services |
| S23 | Settings – Usage | `/settings/usage` | 2026-12-27 | Done | Progress bars per quota category |
| S06 | Channel Settings | `/channels/[id]/settings` | 2026-12-27 | Done | Edit + danger zone |
| S18 | Post Detail | `/scheduler/posts/[id]` | 2026-12-27 | Done | Stub with metadata and actions |

---

## Missing / Partial
- S04 (Channel Detail) — not built yet; `/channels/[id]/settings` covers settings; a full timeline view still needed
- S13 (Channel Detail modal on Faceless Finder) — no modal wired yet
- S15 (Niche Chart Detail modal on Trend Finder) — no chart or modal yet
- S17 (Schedule Post modal) — not built
- Real auth — links go straight to /dashboard; Supabase Auth not wired
- Real AI pipeline — Inngest functions not wired; generation is simulated

## Next step
`/replica-backend` — wire Supabase schema, real auth, Inngest job functions for video generation.
