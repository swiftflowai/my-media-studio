/**
 * Seed data — drives all screens before the real Supabase backend is wired.
 * Function signatures match what the real data layer will expose.
 */

export type Niche = {
  id: string
  label: string
  description: string
  adRateLow: number
  adRateHigh: number
}

export type Voice = {
  id: string
  name: string
  gender: 'male' | 'female' | 'neutral'
  styleTag: string
  language: string
  sampleUrl?: string
}

export type Channel = {
  id: string
  name: string
  niche: Niche
  voiceId: string
  artStyle: string
  captionStyle: string
  language: string
  videoDuration: '30-40s' | '60-70s'
  autopilotEnabled: boolean
  status: 'active' | 'paused' | 'archived'
  videoCount: number
  scheduledCount: number
  youtubeConnected: boolean
  instagramConnected: boolean
  createdAt: Date
}

export type Video = {
  id: string
  channelId: string
  topic: string
  format: 'long_form' | 'short' | 'podcast' | 'single_scene' | 'drag_drop'
  artStyle: string
  captionStyle: string
  status: 'pending' | 'generating_script' | 'generating_images' | 'generating_voice' | 'generating_captions' | 'assembling' | 'ready' | 'failed'
  thumbnailUrl?: string
  finalVideoUrl?: string
  durationSeconds?: number
  createdAt: Date
}

export type FacelessChannel = {
  id: string
  channelName: string
  handle: string
  platform: 'youtube' | 'instagram'
  niche: string
  videoStyle: 'voiceover' | 'animation' | 'screen-record' | 'talking-head' | 'ai-imagery'
  format: 'long-form' | 'shorts' | 'mixed'
  subscribers: number
  monthlyViews: number
  avgLength: string
  uploadsPerWeek: number
  totalVideos: number
  shortsCount?: number
  shortsAvgViews?: number
  estimatedAdRate: number
  lastUploadDaysAgo: number
  startedYear: number
  hasInstagram: boolean
  monetized: boolean
  affiliates: boolean
  sellsProducts: boolean
  tags: string[]
}

export type TrendEntry = {
  id: string
  niche: string
  region: string
  growthPercent: number
  searchInterest: number[]  // 12 months, 0–100
  relatedSearches: string[]
  isNew: boolean
}

// ── Niches ──────────────────────────────────────────────────
export const NICHES: Niche[] = [
  { id: 'n1',  label: 'True Crime',         description: 'Dark, story-driven crime narration',       adRateLow: 4,  adRateHigh: 8  },
  { id: 'n2',  label: 'History',            description: 'Historical events and figures',             adRateLow: 3,  adRateHigh: 6  },
  { id: 'n3',  label: 'Science & Space',    description: 'Universe, physics, biology explained',      adRateLow: 5,  adRateHigh: 10 },
  { id: 'n4',  label: 'Finance & Wealth',   description: 'Money habits, investing, wealth-building',  adRateLow: 8,  adRateHigh: 18 },
  { id: 'n5',  label: 'Motivation',         description: 'Mindset, success principles, discipline',   adRateLow: 3,  adRateHigh: 7  },
  { id: 'n6',  label: 'Luxury Lifestyle',   description: 'Billionaires, jets, watches, real estate',  adRateLow: 6,  adRateHigh: 14 },
  { id: 'n7',  label: 'AI & Technology',    description: 'AI tools, tech news, software trends',      adRateLow: 6,  adRateHigh: 15 },
  { id: 'n8',  label: 'Health & Fitness',   description: 'Nutrition, workouts, longevity science',    adRateLow: 5,  adRateHigh: 12 },
  { id: 'n9',  label: 'Psychology',         description: 'Human behaviour, dark psychology, biases',  adRateLow: 4,  adRateHigh: 9  },
  { id: 'n10', label: 'Business & Startups', description: 'Founder stories, growth playbooks',        adRateLow: 7,  adRateHigh: 16 },
  { id: 'n11', label: 'Mysteries & Myths',  description: 'Unsolved events, paranormal, conspiracy',   adRateLow: 3,  adRateHigh: 6  },
  { id: 'n12', label: 'Sports Stories',     description: 'Athlete journeys, game-changing moments',   adRateLow: 3,  adRateHigh: 7  },
  { id: 'n13', label: 'Nature & Wildlife',  description: 'Animals, ecosystems, planet earth style',   adRateLow: 2,  adRateHigh: 5  },
  { id: 'n14', label: 'Relationships',      description: 'Dating, love, attachment psychology',       adRateLow: 3,  adRateHigh: 7  },
  { id: 'n15', label: 'Self Improvement',   description: 'Habits, productivity, life optimisation',   adRateLow: 4,  adRateHigh: 9  },
]

// ── Voices ──────────────────────────────────────────────────
export const VOICES: Voice[] = [
  { id: 'v1',  name: 'Marcus',   gender: 'male',    styleTag: 'Confident',    language: 'en' },
  { id: 'v2',  name: 'Daniel',   gender: 'male',    styleTag: 'Storyteller',  language: 'en' },
  { id: 'v3',  name: 'James',    gender: 'male',    styleTag: 'Authoritative',language: 'en' },
  { id: 'v4',  name: 'Oliver',   gender: 'male',    styleTag: 'Chill',        language: 'en' },
  { id: 'v5',  name: 'Noah',     gender: 'male',    styleTag: 'Upbeat',       language: 'en' },
  { id: 'v6',  name: 'Sofia',    gender: 'female',  styleTag: 'Warm',         language: 'en' },
  { id: 'v7',  name: 'Emma',     gender: 'female',  styleTag: 'Clear',        language: 'en' },
  { id: 'v8',  name: 'Aria',     gender: 'female',  styleTag: 'Dramatic',     language: 'en' },
  { id: 'v9',  name: 'Lily',     gender: 'female',  styleTag: 'Upbeat',       language: 'en' },
  { id: 'v10', name: 'Nova',     gender: 'neutral',  styleTag: 'Measured',    language: 'en' },
]

// ── Channels ─────────────────────────────────────────────────
export const CHANNELS: Channel[] = [
  {
    id: 'ch1',
    name: 'CrimeVault',
    niche: NICHES[0],
    voiceId: 'v2',
    artStyle: 'Cinematic Dark',
    captionStyle: 'Bold Impact',
    language: 'en',
    videoDuration: '60-70s',
    autopilotEnabled: true,
    status: 'active',
    videoCount: 14,
    scheduledCount: 2,
    youtubeConnected: true,
    instagramConnected: false,
    createdAt: new Date('2026-11-15'),
  },
  {
    id: 'ch2',
    name: 'WealthPulse',
    niche: NICHES[3],
    voiceId: 'v1',
    artStyle: 'Minimal Clean',
    captionStyle: 'Elegant Serif',
    language: 'en',
    videoDuration: '60-70s',
    autopilotEnabled: false,
    status: 'active',
    videoCount: 6,
    scheduledCount: 1,
    youtubeConnected: true,
    instagramConnected: true,
    createdAt: new Date('2026-12-01'),
  },
  {
    id: 'ch3',
    name: 'SpaceFrame',
    niche: NICHES[2],
    voiceId: 'v10',
    artStyle: 'Cosmic Glow',
    captionStyle: 'Typewriter',
    language: 'en',
    videoDuration: '30-40s',
    autopilotEnabled: false,
    status: 'paused',
    videoCount: 3,
    scheduledCount: 0,
    youtubeConnected: false,
    instagramConnected: false,
    createdAt: new Date('2026-12-10'),
  },
]

// ── Videos ───────────────────────────────────────────────────
export const VIDEOS: Video[] = [
  {
    id: 'vid1',
    channelId: 'ch1',
    topic: 'The Zodiac Killer: Why the Case Remains Unsolved',
    format: 'long_form',
    artStyle: 'Cinematic Dark',
    captionStyle: 'Bold Impact',
    status: 'ready',
    thumbnailUrl: undefined,
    durationSeconds: 68,
    createdAt: new Date('2026-12-26'),
  },
  {
    id: 'vid2',
    channelId: 'ch2',
    topic: "Warren Buffett's 5 Rules for Picking Stocks",
    format: 'short',
    artStyle: 'Minimal Clean',
    captionStyle: 'Elegant Serif',
    status: 'ready',
    durationSeconds: 38,
    createdAt: new Date('2026-12-25'),
  },
  {
    id: 'vid3',
    channelId: 'ch1',
    topic: "The Night Stalker: Richard Ramirez's Reign of Terror",
    format: 'long_form',
    artStyle: 'Cinematic Dark',
    captionStyle: 'Bold Impact',
    status: 'generating_images',
    createdAt: new Date('2026-12-27'),
  },
]

// ── Faceless channels ─────────────────────────────────────────
export const FACELESS_CHANNELS: FacelessChannel[] = [
  // YouTube
  { id: 'fc1',  channelName: 'ColdCase Files',     handle: '@coldcasefiles',   platform: 'youtube', niche: 'True Crime',       videoStyle: 'voiceover',     format: 'long-form', subscribers: 2800000, monthlyViews: 18200000, avgLength: '12:30', uploadsPerWeek: 3,  totalVideos: 412, shortsCount: 180,  shortsAvgViews: 920000,  estimatedAdRate: 6.5,  lastUploadDaysAgo: 2,  startedYear: 2020, hasInstagram: true,  monetized: true,  affiliates: false, sellsProducts: false, tags: ['voiceover','stock-footage','documentary'] },
  { id: 'fc2',  channelName: 'MoneyMindset',       handle: '@moneymindset',    platform: 'youtube', niche: 'Finance & Wealth', videoStyle: 'animation',     format: 'mixed',     subscribers: 1200000, monthlyViews: 9100000,  avgLength: '8:15',  uploadsPerWeek: 5,  totalVideos: 890, shortsCount: 441,  shortsAvgViews: 2700000, estimatedAdRate: 14.2, lastUploadDaysAgo: 1,  startedYear: 2021, hasInstagram: true,  monetized: true,  affiliates: true,  sellsProducts: true,  tags: ['animation','infographic','whiteboard'] },
  { id: 'fc3',  channelName: 'UniverseThings',     handle: '@universethings',  platform: 'youtube', niche: 'Science & Space',  videoStyle: 'ai-imagery',    format: 'long-form', subscribers: 4500000, monthlyViews: 32000000, avgLength: '10:45', uploadsPerWeek: 2,  totalVideos: 310, shortsCount: 36,   shortsAvgViews: 10500000,estimatedAdRate: 7.8,  lastUploadDaysAgo: 4,  startedYear: 2019, hasInstagram: false, monetized: true,  affiliates: false, sellsProducts: false, tags: ['ai-imagery','narration','space'] },
  { id: 'fc4',  channelName: 'DailyStockAlerts',   handle: '@dailystockalerts',platform: 'youtube', niche: 'Finance & Wealth', videoStyle: 'screen-record', format: 'shorts',    subscribers: 650000,  monthlyViews: 5200000,  avgLength: '0:58',  uploadsPerWeek: 7,  totalVideos: 1174,shortsCount: 1100, shortsAvgViews: 480000,  estimatedAdRate: 16.0, lastUploadDaysAgo: 0,  startedYear: 2022, hasInstagram: false, monetized: true,  affiliates: true,  sellsProducts: false, tags: ['screen-record','charts','shorts'] },
  { id: 'fc5',  channelName: 'MindControl101',     handle: '@mindcontrol101',  platform: 'youtube', niche: 'Psychology',       videoStyle: 'voiceover',     format: 'long-form', subscribers: 980000,  monthlyViews: 7400000,  avgLength: '9:20',  uploadsPerWeek: 4,  totalVideos: 622, shortsCount: 280,  shortsAvgViews: 740000,  estimatedAdRate: 5.5,  lastUploadDaysAgo: 3,  startedYear: 2021, hasInstagram: true,  monetized: true,  affiliates: false, sellsProducts: true,  tags: ['voiceover','stock-footage','hooks'] },
  { id: 'fc6',  channelName: 'HistoryUncovered',   handle: '@historyuncovered',platform: 'youtube', niche: 'History',          videoStyle: 'ai-imagery',    format: 'long-form', subscribers: 3200000, monthlyViews: 22000000, avgLength: '14:55', uploadsPerWeek: 3,  totalVideos: 290, shortsCount: 55,   shortsAvgViews: 3100000, estimatedAdRate: 5.2,  lastUploadDaysAgo: 1,  startedYear: 2020, hasInstagram: false, monetized: true,  affiliates: false, sellsProducts: false, tags: ['ai-imagery','narration','documentary'] },
  { id: 'fc7',  channelName: 'WealthArchitect',    handle: '@wealtharchitect', platform: 'youtube', niche: 'Finance & Wealth', videoStyle: 'animation',     format: 'mixed',     subscribers: 420000,  monthlyViews: 3100000,  avgLength: '11:10', uploadsPerWeek: 2,  totalVideos: 155, shortsCount: 88,   shortsAvgViews: 190000,  estimatedAdRate: 15.5, lastUploadDaysAgo: 7,  startedYear: 2023, hasInstagram: true,  monetized: true,  affiliates: true,  sellsProducts: true,  tags: ['animation','personal-finance','investing'] },
  { id: 'fc8',  channelName: 'DarkPsychology',     handle: '@darkpsychology',  platform: 'youtube', niche: 'Psychology',       videoStyle: 'voiceover',     format: 'long-form', subscribers: 1800000, monthlyViews: 14000000, avgLength: '10:00', uploadsPerWeek: 4,  totalVideos: 510, shortsCount: 310,  shortsAvgViews: 1200000, estimatedAdRate: 5.8,  lastUploadDaysAgo: 2,  startedYear: 2020, hasInstagram: true,  monetized: true,  affiliates: false, sellsProducts: false, tags: ['voiceover','dark-psychology','storytelling'] },
  { id: 'fc9',  channelName: 'TechExplained',      handle: '@techexplained',   platform: 'youtube', niche: 'AI & Technology',  videoStyle: 'animation',     format: 'mixed',     subscribers: 2100000, monthlyViews: 16500000, avgLength: '7:30',  uploadsPerWeek: 5,  totalVideos: 740, shortsCount: 500,  shortsAvgViews: 870000,  estimatedAdRate: 11.0, lastUploadDaysAgo: 1,  startedYear: 2021, hasInstagram: true,  monetized: true,  affiliates: true,  sellsProducts: false, tags: ['animation','ai-tools','tech-news'] },
  { id: 'fc10', channelName: 'CriminalMinds360',   handle: '@criminalminds360',platform: 'youtube', niche: 'True Crime',       videoStyle: 'voiceover',     format: 'mixed',     subscribers: 870000,  monthlyViews: 6200000,  avgLength: '11:40', uploadsPerWeek: 3,  totalVideos: 330, shortsCount: 120,  shortsAvgViews: 410000,  estimatedAdRate: 6.0,  lastUploadDaysAgo: 5,  startedYear: 2022, hasInstagram: false, monetized: true,  affiliates: false, sellsProducts: false, tags: ['voiceover','stock-footage','crime'] },
  { id: 'fc11', channelName: 'StochasticAlpha',    handle: '@stochasticalpha', platform: 'youtube', niche: 'Finance & Wealth', videoStyle: 'screen-record', format: 'long-form', subscribers: 310000,  monthlyViews: 2800000,  avgLength: '18:20', uploadsPerWeek: 2,  totalVideos: 98,  shortsCount: 0,    shortsAvgViews: 0,       estimatedAdRate: 17.0, lastUploadDaysAgo: 10, startedYear: 2023, hasInstagram: false, monetized: false, affiliates: true,  sellsProducts: true,  tags: ['screen-record','trading','options'] },
  { id: 'fc12', channelName: 'MythBusterHQ',       handle: '@mythbusterhq',    platform: 'youtube', niche: 'Mysteries & Myths',videoStyle: 'voiceover',     format: 'long-form', subscribers: 1500000, monthlyViews: 11000000, avgLength: '13:00', uploadsPerWeek: 2,  totalVideos: 190, shortsCount: 90,   shortsAvgViews: 2800000, estimatedAdRate: 4.5,  lastUploadDaysAgo: 6,  startedYear: 2020, hasInstagram: false, monetized: true,  affiliates: false, sellsProducts: false, tags: ['voiceover','mysteries','documentary'] },
  // Instagram
  { id: 'fc13', channelName: 'CrimeShorts',        handle: '@crimeshorts',     platform: 'instagram', niche: 'True Crime',       videoStyle: 'voiceover',  format: 'shorts', subscribers: 820000,  monthlyViews: 9400000,  avgLength: '0:45', uploadsPerWeek: 7,  totalVideos: 890,  estimatedAdRate: 3.2, lastUploadDaysAgo: 1, startedYear: 2022, hasInstagram: true, monetized: true,  affiliates: false, sellsProducts: false, tags: ['reels','voiceover','crime'] },
  { id: 'fc14', channelName: 'MoneyMoves',         handle: '@moneymoves',      platform: 'instagram', niche: 'Finance & Wealth', videoStyle: 'animation',  format: 'shorts', subscribers: 1400000, monthlyViews: 18000000, avgLength: '0:30', uploadsPerWeek: 10, totalVideos: 1240, estimatedAdRate: 8.5, lastUploadDaysAgo: 0, startedYear: 2021, hasInstagram: true, monetized: true,  affiliates: true,  sellsProducts: true,  tags: ['reels','personal-finance','tips'] },
  { id: 'fc15', channelName: 'PsychFacts',         handle: '@psychfacts',      platform: 'instagram', niche: 'Psychology',       videoStyle: 'voiceover',  format: 'shorts', subscribers: 2200000, monthlyViews: 28000000, avgLength: '0:35', uploadsPerWeek: 7,  totalVideos: 2100, estimatedAdRate: 4.0, lastUploadDaysAgo: 1, startedYear: 2020, hasInstagram: true, monetized: true,  affiliates: false, sellsProducts: false, tags: ['reels','psychology','mindset'] },
  { id: 'fc16', channelName: 'SpaceDrops',         handle: '@spacedrops',      platform: 'instagram', niche: 'Science & Space',  videoStyle: 'ai-imagery', format: 'shorts', subscribers: 680000,  monthlyViews: 7200000,  avgLength: '0:50', uploadsPerWeek: 5,  totalVideos: 620,  estimatedAdRate: 5.0, lastUploadDaysAgo: 2, startedYear: 2023, hasInstagram: true, monetized: false, affiliates: false, sellsProducts: false, tags: ['reels','space','ai-imagery'] },
  { id: 'fc17', channelName: 'WealthHacks',        handle: '@wealthhacks',     platform: 'instagram', niche: 'Finance & Wealth', videoStyle: 'animation',  format: 'shorts', subscribers: 3100000, monthlyViews: 41000000, avgLength: '0:28', uploadsPerWeek: 14, totalVideos: 3800, estimatedAdRate: 9.2, lastUploadDaysAgo: 0, startedYear: 2020, hasInstagram: true, monetized: true,  affiliates: true,  sellsProducts: true,  tags: ['reels','investing','wealth'] },
  { id: 'fc18', channelName: 'HistoryIn60',        handle: '@historyin60',     platform: 'instagram', niche: 'History',          videoStyle: 'voiceover',  format: 'shorts', subscribers: 940000,  monthlyViews: 10500000, avgLength: '0:58', uploadsPerWeek: 7,  totalVideos: 1050, estimatedAdRate: 3.5, lastUploadDaysAgo: 1, startedYear: 2022, hasInstagram: true, monetized: true,  affiliates: false, sellsProducts: false, tags: ['reels','history','narration'] },
]

// ── Trends ───────────────────────────────────────────────────
export const TRENDS: TrendEntry[] = [
  { id: 't1',  niche: 'AI & Technology',   region: 'US', growthPercent: 148, searchInterest: [42,45,48,51,55,60,65,72,80,88,96,100], relatedSearches: ['AI tools 2027','Claude AI','Gemini Ultra'], isNew: false },
  { id: 't2',  niche: 'Quiet Luxury',      region: 'US', growthPercent: 92,  searchInterest: [20,22,25,28,34,40,48,55,62,70,78,88],  relatedSearches: ['Loro Piana','old money aesthetic','silent luxury brands'], isNew: true },
  { id: 't3',  niche: 'Longevity Science', region: 'US', growthPercent: 84,  searchInterest: [30,32,35,38,42,46,52,58,65,72,80,88],  relatedSearches: ['Bryan Johnson','Peter Attia','NMN supplements'], isNew: false },
  { id: 't4',  niche: 'Finance & Wealth',  region: 'US', growthPercent: 71,  searchInterest: [55,57,60,63,68,72,76,79,82,86,90,94],  relatedSearches: ['passive income 2027','dividend investing','FIRE movement'], isNew: false },
  { id: 't5',  niche: 'True Crime',        region: 'US', growthPercent: 65,  searchInterest: [60,62,65,65,67,70,72,75,78,80,84,88],  relatedSearches: ['unsolved murders','cold cases 2026','serial killers documentary'], isNew: false },
  { id: 't6',  niche: 'Stoicism',          region: 'US', growthPercent: 58,  searchInterest: [25,28,30,33,37,42,46,50,55,60,66,72],  relatedSearches: ['Marcus Aurelius','daily stoic','stoic habits'], isNew: true },
]

// ── Helpers ──────────────────────────────────────────────────
export function getChannel(id: string): Channel | undefined {
  return CHANNELS.find(c => c.id === id)
}

export function getChannelVideos(channelId: string): Video[] {
  return VIDEOS.filter(v => v.channelId === channelId)
}

export function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000)     return `${(n / 1_000).toFixed(0)}K`
  return String(n)
}
