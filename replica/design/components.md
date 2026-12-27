# My Media Studio — Component Specs

**Design direction:** operational, editorial, precise — broadcast control room
**World:** warm dark, signal monitors, editorial newsroom
**Accent:** amber (#c97d2e) — broadcast LIVE/ON AIR light
**Rules:** No glows. No gradient text. No emoji labels. No "NEW ✨" badges. Quiet chrome. Sentence case everywhere.

---

## SidebarNav

**Layout:** 240px wide, full height, bg-surface, border-r border-border
**Header:** 52px tall. Logo = wordmark "Media Studio" in font-ui weight-semibold text-md text-text. No gradient logo. No sparkle. Simple mark if needed: a solid amber square 12×12.
**Nav items:** height 36px, gap 2px between items. Icon 16px lucide, 1.5 stroke, text-muted. Label text-sm text-secondary. Active: bg-surface-raised text-text, icon text-accent, left border-l-2 border-accent.
**Section labels:** text-xs text-muted uppercase tracking-wide mb-2 mt-6 px-4. Wait — per unslop rule: sentence case, not uppercase tracked labels. Use text-xs text-muted px-4 mt-6 mb-1, sentence case.
**Bottom area:** Avatar + name text-sm, Settings and Help as ghost icon buttons.
**States:** default, hover (bg-surface-raised transition-colors duration-fast), active (see above), collapsed (icon-only 52px wide).
**Tokens:** bg surface, border border, text secondary/muted, accent for active, radius none on nav rows, radius-sm on collapsed icon buttons.
**A11y:** `<nav>`, `aria-current="page"` on active, `aria-label="Main navigation"`, keyboard traversable.
**Used on:** all app screens

```
Slop guards:
  ✗ No purple gradient on sidebar background
  ✗ No glow behind active item
  ✗ No emoji before each nav label
  ✗ No "NEW" badge pill on Social Scheduler
  ✓ Active state = surface step + 2px accent left border, nothing else
```

---

## Button

**Variants:**
- `primary` — bg-accent text-on-accent hover:bg-accent-hover, font-medium text-sm
- `secondary` — bg-surface-raised text-text border border-border hover:bg-surface-raised/80
- `ghost` — bg-transparent text-secondary hover:bg-surface hover:text-text
- `danger` — bg-danger-surface text-danger border border-danger/20 hover:border-danger/40

**Sizes:**
- `sm` — h-8 (32px) px-3 text-xs radius-sm
- `md` — h-9 (36px) px-4 text-sm radius-md (default)
- `lg` — h-11 (44px) px-5 text-md radius-md

**States:** default, hover (transition-colors duration-fast), active (scale-[0.98] transition-transform duration-fast), focus-visible (ring-2 ring-accent ring-offset-2 ring-offset-bg), disabled (opacity-40 cursor-not-allowed pointer-events-none), loading (spinner left of label — label stays for screen readers, aria-busy="true")

**Rules:**
- Real `<button>` element always
- No icon-only button without `aria-label`
- Loading state keeps label text visible alongside spinner
- No gradient fills, no glow on hover

**Used on:** S05, S07, S08, S09, S16, S17, S19, S20

---

## Input

**Height:** 36px. Border: border-border-input radius-md. bg-surface.
**Text:** text-sm text-text. Placeholder: text-muted.
**States:** default, focus (border-accent ring-1 ring-accent/20), error (border-danger ring-1 ring-danger/20), disabled (opacity-50 cursor-not-allowed bg-bg).
**Label:** text-sm text-secondary mb-1 font-medium. Never floating. Never inside the input.
**Helper text:** text-xs text-muted mt-1.
**Error text:** text-xs text-danger mt-1 with lucide `AlertCircle` 12px inline.
**A11y:** `<label>` always associated via `htmlFor`. `aria-describedby` for helper/error. `aria-invalid="true"` on error.

**Variants:**
- `text` — default
- `textarea` — min-h-[80px] resize-y, same border/radius treatment
- `search` — lucide `Search` 14px left-pad, clear button when filled

**Used on:** S05, S08, S12, S14, S19

---

## Select / Combobox

**Trigger:** same height and border as Input. Lucide `ChevronDown` 14px right, text-muted.
**Dropdown:** bg-surface-raised border border-border radius-lg shadow-md. Opens below, z-50.
**Option:** h-9 px-3 text-sm. Hover: bg-surface. Selected: text-accent font-medium + lucide `Check` 14px right.
**Empty:** text-muted text-sm px-3 py-2 "No results".
**A11y:** Radix Select or native `<select>` with custom styling. Keyboard navigable. `aria-expanded`, `aria-activedescendant`.

**Used on:** S09 (voice/language), S12 (niche/style/sort), S17 (channel)

---

## ChannelCard

**Size:** full-width in grid. bg-surface radius-lg border border-border p-5.
**Header row:** Channel name text-md font-semibold. Niche badge (see Badge). Status dot (see StatusDot).
**Stats row:** 3–4 stat pairs in mono text-sm. Label text-xs text-muted. Value text-sm font-medium tabular-nums.
**Social row:** PlatformBadge for each connected account.
**Footer:** "Next post: Thu 6pm" in text-xs text-muted. Or "No posts scheduled" text-muted.
**Air bar (signature):** When a post is scheduled within 24h, a 2px amber line (`bg-accent`) runs across the full bottom of the card inside the border-radius — `absolute bottom-0 left-4 right-4 h-0.5 bg-accent rounded-full`. Nowhere else in the app.
**States:** default, hover (border-border-input transition-colors duration-normal), active-channel (border-accent/40), paused (opacity-60), archived (hidden from main list)
**Hover:** border brightens slightly. No glow. No scale. No shadow change.
**A11y:** entire card is a link `<a>` to channel detail. `aria-label="channel name, niche, status"`.

**Used on:** S03

---

## VideoCard

**Size:** in grid. bg-surface radius-lg border border-border overflow-hidden.
**Thumbnail:** 16:9 ratio top. bg-surface-raised when no thumbnail. Overlay on hover: play icon centered, bg-overlay.
**Body:** p-4. Title text-sm font-medium. Channel name text-xs text-muted.
**Footer:** format badge + status badge, left; duration text-xs mono text-muted, right.
**States:**
- `generating` — thumbnail is an animated progress indicator (see GenerationProgress), no overlay
- `ready` — full thumbnail, play overlay on hover
- `scheduled` — amber dot top-right inside thumbnail
- `published` — green dot top-right
- `failed` — red border, error message in body
**A11y:** link to video detail. Status communicated via `aria-label`.

**Used on:** S04, S11, S16

---

## NichePickerGrid

**Layout:** 2-column grid on desktop, 1-column on mobile. Each cell: bg-surface radius-lg border border-border p-4 cursor-pointer.
**Selected:** border-accent bg-accent/5. Lucide `Check` 16px top-right text-accent.
**Hover:** border-border-input transition-colors duration-fast.
**Label:** text-sm font-medium. Description: text-xs text-muted mt-1.
**Custom tab:** single text input full-width, same Input spec.
**A11y:** `role="radiogroup"`, each option `role="radio"` with `aria-checked`. Keyboard: arrow keys cycle options, Space selects.

**Used on:** S05, S08

---

## VoicePicker

**Layout:** filter tabs (All N / Male N / Female N) above. Grid of voice cards below.
**Voice card:** h-10 px-3 flex items-center gap-2. bg-surface radius-md border border-border.
  - Play button: lucide `Play` / `Square` 14px text-muted. Click plays 5s sample.
  - Name: text-sm. Style tag: text-xs text-muted.
  - Selected: border-accent bg-accent/5. Radio dot right: 10px filled amber circle.
**Playing state:** play button becomes `Square`, subtle left border pulse (single 2px accent line, not a glow).
**A11y:** `role="radiogroup"`. Each card `role="radio"` aria-checked. Play button separate `aria-label="Play sample for Adam"`.

**Used on:** S05, S09

---

## ArtStyleGrid

**Layout:** 3-column grid. Each cell: 16:9 image card, label below.
**Image:** real preview image of the style (not a placeholder). radius-md overflow-hidden.
**Label:** text-xs text-secondary mt-2 text-center.
**Selected:** 2px amber ring `ring-2 ring-accent ring-offset-1 ring-offset-bg`.
**Hover:** ring-1 ring-border-input.
**A11y:** `role="radiogroup"`, each `role="radio"`.

**Used on:** S05, S09

---

## CaptionStyleGrid

**Layout:** 3-column grid. Each cell: dark preview card showing the caption style on a mock frame.
**Selected:** ring-2 ring-accent ring-offset-1 ring-offset-bg.
**Label:** text-xs text-secondary mt-2 text-center.

**Used on:** S05, S09

---

## GenerationProgress (the moment)

**Layout:** full-width inside S10. Steps listed horizontally on desktop.
**Steps:** Script → Scenes → Voice → Captions → Assemble
**Step indicator:** Each step is a segment in a horizontal bar.
  - Pending: bg-surface-raised h-1.5
  - Active: bg-accent h-1.5 with a slow fill animation (not pulse, not glow — a smooth left-to-right fill within the segment using `transition-[width]`)
  - Complete: bg-success h-1.5
**Step label:** text-xs text-muted below each segment.
**Active step detail:** text-sm text-secondary below the bar "Generating scene 3 of 7…"
**Error:** step turns bg-danger, error message below.
**This is the one rich moment on S10. Everything else on that screen is quiet.**

**Used on:** S10

---

## ChannelStatCard (Faceless Finder)

**Layout:** full-width card. bg-surface radius-lg border border-border p-5.
**Header:** channel name text-md font-semibold + handle text-sm text-muted.
**Stats grid:** 2×2 or 1×4 grid. Each stat: label text-xs text-muted, value text-md font-semibold tabular-nums font-mono.
**Tags:** NicheTag + ad rate text-xs text-muted. Affiliate tag if present: text-xs text-muted "via ElevenLabs".
**CTA:** ghost button "Make a video in this niche →" text-sm text-accent.
**States:** default, expanded (shows shorts stats).

**Slop guard:**
- ✗ No "Monetization confirmed 🟢" pill with glow
- ✓ Just a small lucide `CheckCircle` 12px text-success inline, no background

**Used on:** S12, S13

---

## TrendRow

**Layout:** horizontal row in a ranked list. h-12 flex items-center gap-3.
**Rank:** text-xs text-muted tabular-nums mono w-6 text-right.
**Icon:** lucide icon for niche category 16px text-muted.
**Label:** text-sm text-text flex-1.
**Growth badge:** `+89%` text-sm font-semibold text-success (rising) | text-muted (steady) | text-danger (fading). No background pill. Just colored text.
**NEW tag:** When a niche is newly tracked: text-xs text-muted ml-1 "(new)" — no pill, no emoji.
**Hover:** bg-surface-raised transition-colors duration-fast cursor-pointer.
**CTA on hover:** "Make a video →" appears right, text-xs text-accent.

**Slop guard:**
- ✗ No colored pill background on growth badge
- ✗ No "🔥 Rising" with flame emoji
- ✓ Growth is just colored text, no background

**Used on:** S14

---

## TrendChart

**Layout:** full-width inside S15. 12-month line chart.
**Chart:** single line, color accent (#c97d2e). Smooth curve (`tension: 0.3`). No fill under the line (too heavy). Muted grid lines. Mono labels on axes text-xs text-muted.
**Tooltip:** bg-surface-raised border border-border radius-md p-2 shadow-md. text-sm value, text-xs text-muted date.
**Related keywords:** below chart as a compact list (use TrendRow component, smaller).
**This is the moment on S14/S15. The chart gets the accent color. Everything else is quiet.**

**Used on:** S14, S15

---

## CalendarGrid

**Views:** Week / Month / List — tab group above, text-sm.
**Week grid:** 7 columns. Time slots on left in mono text-xs text-muted. Post slot: bg-surface radius-md border border-border p-2.
**Post slot content:** Platform badge + title text-xs truncate.
**Scheduled:** border-l-2 border-accent (not a full colored card — just a left accent line).
**Posted:** border-l-2 border-success.
**Failed:** border-l-2 border-danger.
**Empty slot:** bg-transparent dashed border border-border/40 on hover to indicate droppability.
**Drag:** dragging card has shadow-md, opacity-90.

**Slop guard:**
- ✗ No fully colored card backgrounds per platform
- ✓ Color lives in the 2px left border only

**Used on:** S16

---

## PlatformBadge

**Variants:** youtube, instagram
**Size:** h-5 px-2 radius-sm. Icon 12px + platform name text-xs.
**States:**
- `connected` — icon text-success, label text-secondary
- `disconnected` — icon text-muted, label text-muted, dashed border border-border
- `posting` — icon text-posting animated with a single opacity pulse (connected→not)
- `posted` — icon text-success + lucide `Check` 10px
- `failed` — icon text-danger + lucide `AlertTriangle` 10px

**No colored pill backgrounds. Status is in the icon color only.**

**Used on:** S04, S17, S18, S21

---

## Badge / Tag

**Niche tag:** text-xs text-muted bg-surface-raised px-2 py-0.5 radius-sm. Sentence case. No emoji.
**Status tag:** same styling, color from semantic palette (text only, no bg color shift).
**Format tag:** text-xs text-muted bg-surface-raised px-2 py-0.5 radius-sm. "Long form", "Short", "Podcast".

**All badges:**
- Sentence case
- No colored backgrounds (surface-raised only)
- No emoji
- No "PRO" / "NEW ✨" / "BETA 🚀" — if something is unavailable, say so in a tooltip

**Used on:** S04, S12, S13, S16, S17

---

## Modal / Dialog

**Overlay:** bg-overlay backdrop-blur-sm.
**Panel:** bg-surface radius-xl border border-border shadow-lg. Max-w-lg w-full mx-4. p-6.
**Header:** title text-lg font-semibold + close button (lucide `X` 16px ghost).
**Footer:** right-aligned button row. Primary + optional secondary.
**Animation:** fade + translateY(8px→0) duration-normal ease-smooth on open. Reverse on close.
**A11y:** `role="dialog"` `aria-modal="true"` `aria-labelledby`. Focus trap. Escape closes.

**Used on:** S13, S15, S17

---

## ProgressStepper (wizard)

**Layout:** horizontal step bar at the top of wizard screens (S05, S10).
**Step segments:** thin bars (h-1), one per step. bg-surface-raised default. bg-accent for complete + current. bg-surface-raised for pending. No labels on the bar itself.
**Step label:** below the bar, text-xs text-muted. Current step label text-xs text-secondary font-medium.
**Step counter:** "Step 2 of 8" text-xs text-muted above the bar.

**Slop guard:**
- ✗ No numbered circles with colored fills for each step
- ✗ No checkmark animations that bounce
- ✓ Thin bar, clean, operational

**Used on:** S05 (8 steps), S07–S10 (9 steps)

---

## SettingsTabs

**Layout:** horizontal tab bar, border-b border-border. Each tab: h-10 px-4 text-sm.
**Active:** text-text border-b-2 border-accent -mb-px.
**Inactive:** text-secondary hover:text-text transition-colors duration-fast.
**A11y:** `role="tablist"`, each `role="tab"` with `aria-selected`, controlled panel via `aria-controls`.

**Used on:** S19–S23

---

## APIKeyRow

**Layout:** table row or list row. h-12.
**Columns:** Name text-sm | Prefix text-xs font-mono text-muted | Created text-xs text-muted | Last used text-xs text-muted | Revoke button (ghost danger sm).
**Revoked:** full row opacity-50, strikethrough on name.
**A11y:** table with proper `<th>` headers, `scope="col"`.

**Used on:** S20

---

## EmptyState

**Layout:** centered in content area. icon 32px text-muted. Heading text-md font-medium text-secondary. Subtext text-sm text-muted max-w-xs text-center. CTA button below.
**Variants:**
- no channels: "No channels yet" + "Create your first channel" primary button
- no videos: "No videos for this channel" + "Make a video" primary button
- no posts: "Nothing scheduled" + "Schedule a video" ghost button
- finder no results: "No channels match these filters" + "Clear filters" ghost button

**Slop guard:**
- ✗ No illustration with floating orbs or sparkles
- ✗ No "🚀 Get started!" exclamation
- ✓ Simple icon, plain copy, one action

**Used on:** S03, S04, S12, S16

---

## Toast / Notification

**Position:** bottom-right, stacked, z-50.
**Size:** max-w-sm w-full bg-surface-raised border border-border radius-lg shadow-md p-4.
**Content:** icon 16px + title text-sm font-medium + optional description text-xs text-muted.
**Variants:** default (lucide `Info`), success (lucide `Check` text-success), danger (lucide `AlertTriangle` text-danger), warning (lucide `AlertTriangle` text-warning).
**Duration:** 4s auto-dismiss. Manual dismiss X button.
**Animation:** slide in from right + fade. Slide out right + fade.
**A11y:** `role="alert"` `aria-live="polite"` for info/success. `aria-live="assertive"` for danger.

---

## Unslop checklist applied to this system

- [x] One accent (amber) used for active nav, selected state, primary action, air bar. Nowhere else as decoration.
- [x] No purple, no gradient surfaces, no glow behind anything
- [x] No emoji in any interface label. Lucide icons at 16px 1.5 stroke only.
- [x] No "NEW ✨", "PRO", "BETA 🚀" badges — unavailable features show a tooltip
- [x] Sentence case everywhere. No UPPERCASE tracked section labels.
- [x] Growth in TrendRow = colored text only. No pill background.
- [x] PlatformBadge status in icon color only. No colored card backgrounds.
- [x] CalendarGrid posts = 2px left border color. Not a colored card.
- [x] GenerationProgress is the one rich moment on S10. Plain everywhere else.
- [x] TrendChart is the one rich moment on S14/S15. Plain everywhere else.
- [x] Air bar (signature) = 2px amber line, bottom of channel card, only when post is due today. Nowhere else.
- [x] No looping animations. No `animate-pulse` on anything static. No hover-scale on cards.
- [x] One easing curve (0.16, 1, 0.3, 1). fast/normal/slow durations only.
- [x] Numbers in font-mono tabular-nums everywhere.
- [x] Template test: swap "Media Studio" for another product name — does it still fit? No: the air bar, the broadcast-room tint, and the signal-meter generation screen are specific to this product.
