# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

My Media Studio — a media management/editing application. The repository is in its initial state; populate this file with commands and architecture notes as the project is built out.

## Commands

All commands run from `app/`:

```bash
npm run dev      # development server on :3000
npm run build    # production build (TypeScript check included)
npm run lint     # ESLint
```

## Architecture

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind v4 (CSS-first tokens) · Supabase (Postgres + Auth + RLS) · Drizzle ORM · Inngest (async jobs) · Cloudflare R2 (file storage) · Creatomate (video assembly) · Claude API (scripts) · fal.ai Flux (images) · ElevenLabs (voice) · Vercel (hosting)

**Key directories:**
- `app/src/app/(app)/` — authenticated screens (sidebar layout)
- `app/src/app/login/` — auth screen (no sidebar)
- `app/src/components/ui/` — design system primitives (Button, Input, Badge, Separator)
- `app/src/components/layout/` — Sidebar, Header
- `app/src/lib/seed-data.ts` — fake data layer (replace with Supabase queries)
- `replica/` — recon map, architecture doc, schema, build log, design tokens

**Design tokens** live in `app/src/app/globals.css` as CSS custom properties and `@theme` Tailwind v4 mappings. Never use raw hex in components — always `var(--color-*)` or token classes.

**Screen inventory:** 22 routes built. See `replica/build-log.md` for status per screen.

**Next step:** Wire Supabase auth, run `replica/schema.sql`, implement Inngest job functions for real video generation.
