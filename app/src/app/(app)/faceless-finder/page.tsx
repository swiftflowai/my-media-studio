'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import {
  Search, SlidersHorizontal, ChevronDown, X,
  Users, Eye, Clock, Upload, TrendingUp, ArrowRight,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Header } from '@/components/layout/header'
import { FACELESS_CHANNELS, formatNumber, type FacelessChannel } from '@/lib/seed-data'
import { cn } from '@/lib/utils'

// ── Filter types ──────────────────────────────────────────────
type Platform = 'youtube' | 'instagram'
type SortKey = 'subscribers' | 'monthlyViews' | 'uploadFreq' | 'adRate'

const NICHES = ['All niches', 'True Crime', 'Finance & Wealth', 'Science & Space', 'Psychology', 'History', 'AI & Technology', 'Mysteries & Myths']
const VIDEO_STYLES = ['All video styles', 'voiceover', 'animation', 'screen-record', 'ai-imagery', 'talking-head']
const FORMATS = ['All formats', 'long-form', 'shorts', 'mixed']
const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: 'subscribers',  label: 'Subscribers: high to low' },
  { key: 'monthlyViews', label: 'Monthly views: high to low' },
  { key: 'uploadFreq',   label: 'Upload frequency' },
  { key: 'adRate',       label: 'Ad rate: high to low' },
]

// ── Channel card ──────────────────────────────────────────────
function ChannelCard({ ch, onSelect }: { ch: FacelessChannel; onSelect: (c: FacelessChannel) => void }) {
  const lastUploadLabel =
    ch.lastUploadDaysAgo === 0 ? 'Today' :
    ch.lastUploadDaysAgo === 1 ? 'Yesterday' :
    `${ch.lastUploadDaysAgo} days ago`

  return (
    <div
      className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-lg)] p-4 hover:border-[var(--color-border-input)] transition-colors cursor-pointer"
      onClick={() => onSelect(ch)}
    >
      {/* Header row */}
      <div className="flex items-start gap-3 mb-4">
        {/* Avatar placeholder */}
        <div className="w-10 h-10 rounded-full bg-[var(--color-surface-raised)] border border-[var(--color-border)] flex items-center justify-center shrink-0 text-sm font-semibold text-[var(--color-text-muted)]">
          {ch.channelName[0]}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <p className="text-sm font-semibold text-[var(--color-text)] leading-tight">{ch.channelName}</p>
            {ch.monetized && (
              <span className="text-xs text-[var(--color-success)]" title="Monetized">✓</span>
            )}
          </div>
          <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{ch.handle}</p>
        </div>
        <Badge variant="default" className="shrink-0 capitalize">{ch.niche}</Badge>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-4 gap-2 mb-3">
        <div>
          <div className="flex items-center gap-1 mb-0.5">
            <Users size={10} className="text-[var(--color-text-muted)]" />
            <span className="text-xs text-[var(--color-text-muted)]">Subs</span>
          </div>
          <p className="text-sm font-semibold text-[var(--color-text)] tabular">{formatNumber(ch.subscribers)}</p>
        </div>
        <div>
          <div className="flex items-center gap-1 mb-0.5">
            <Upload size={10} className="text-[var(--color-text-muted)]" />
            <span className="text-xs text-[var(--color-text-muted)]">Uploads/wk</span>
          </div>
          <p className="text-sm font-semibold text-[var(--color-text)] tabular">{ch.uploadsPerWeek}×</p>
        </div>
        <div>
          <div className="flex items-center gap-1 mb-0.5">
            <Clock size={10} className="text-[var(--color-text-muted)]" />
            <span className="text-xs text-[var(--color-text-muted)]">Avg length</span>
          </div>
          <p className="text-sm font-semibold text-[var(--color-text)] tabular">{ch.avgLength}</p>
        </div>
        <div>
          <div className="flex items-center gap-1 mb-0.5">
            <Eye size={10} className="text-[var(--color-text-muted)]" />
            <span className="text-xs text-[var(--color-text-muted)]">Total</span>
          </div>
          <p className="text-sm font-semibold text-[var(--color-text)] tabular">{formatNumber(ch.totalVideos)}</p>
        </div>
      </div>

      {/* Monthly views + last upload */}
      <div className="flex items-center justify-between mb-3 py-2.5 border-t border-b border-[var(--color-border)]">
        <div>
          <span className="text-xs text-[var(--color-text-muted)]">Monthly views  </span>
          <span className="text-sm font-medium text-[var(--color-text)] tabular">{formatNumber(ch.monthlyViews)}</span>
        </div>
        <div className="text-right">
          <span className="text-xs text-[var(--color-text-muted)]">Last upload  </span>
          <span className="text-xs text-[var(--color-text-secondary)]">{lastUploadLabel}</span>
        </div>
      </div>

      {/* Shorts row (YouTube only) */}
      {ch.platform === 'youtube' && ch.shortsCount !== undefined && ch.shortsCount > 0 && (
        <div className="flex items-center gap-4 mb-3 text-xs text-[var(--color-text-muted)]">
          <span>Shorts: <span className="text-[var(--color-text-secondary)] font-medium">{formatNumber(ch.shortsCount)}</span></span>
          <span>Avg views: <span className="text-[var(--color-text-secondary)] font-medium">{formatNumber(ch.shortsAvgViews ?? 0)}</span></span>
          <span>Started: <span className="text-[var(--color-text-secondary)]">{ch.startedYear}</span></span>
        </div>
      )}

      {/* Instagram stats row */}
      {ch.platform === 'instagram' && (
        <div className="flex items-center gap-4 mb-3 text-xs text-[var(--color-text-muted)]">
          <span>Reels: <span className="text-[var(--color-text-secondary)] font-medium">{formatNumber(ch.totalVideos)}</span></span>
          <span>Started: <span className="text-[var(--color-text-secondary)]">{ch.startedYear}</span></span>
        </div>
      )}

      {/* Niche + ad rate */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs text-[var(--color-text-muted)]">Niche: </span>
          <span className="text-xs text-[var(--color-text-secondary)]">{ch.niche}</span>
          <span className="text-xs text-[var(--color-text-muted)]"> · </span>
          <span className="text-xs text-[var(--color-text-muted)]">
            typical ad rate <span className="text-[var(--color-text-secondary)]">${ch.estimatedAdRate.toFixed(1)}–${(ch.estimatedAdRate * 1.4).toFixed(1)}/1K</span>
          </span>
        </div>
      </div>

      {/* Tags + CTA */}
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-[var(--color-border)]">
        <div className="flex gap-1 flex-wrap">
          {ch.tags.slice(0, 3).map(t => (
            <span key={t} className="text-xs text-[var(--color-text-muted)] bg-[var(--color-surface-raised)] px-1.5 py-0.5 rounded-[var(--radius-sm)]">{t}</span>
          ))}
        </div>
        <Link
          href={`/video/new/topic?topic=Best+${encodeURIComponent(ch.niche)}+video+ideas`}
          className="text-xs text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] flex items-center gap-1 shrink-0 ml-2 transition-colors"
          onClick={e => e.stopPropagation()}
        >
          Make a video in this niche
          <ArrowRight size={10} />
        </Link>
      </div>
    </div>
  )
}

// ── Channel detail modal ──────────────────────────────────────
function ChannelModal({ ch, onClose }: { ch: FacelessChannel; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'var(--color-overlay)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-xl)] overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Modal header */}
        <div className="flex items-start justify-between p-5 border-b border-[var(--color-border)]">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[var(--color-surface-raised)] border border-[var(--color-border)] flex items-center justify-center text-base font-semibold text-[var(--color-text-muted)]">
              {ch.channelName[0]}
            </div>
            <div>
              <p className="text-base font-semibold text-[var(--color-text)]">{ch.channelName}</p>
              <p className="text-sm text-[var(--color-text-muted)]">{ch.handle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-[var(--radius-sm)] flex items-center justify-center text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface-raised)] transition-colors"
          >
            <X size={14} />
          </button>
        </div>

        {/* Stats */}
        <div className="p-5 grid grid-cols-2 gap-4">
          {[
            { label: 'Subscribers',    value: formatNumber(ch.subscribers) },
            { label: 'Monthly views',  value: formatNumber(ch.monthlyViews) },
            { label: 'Uploads/week',   value: `${ch.uploadsPerWeek}×` },
            { label: 'Avg length',     value: ch.avgLength },
            { label: 'Total videos',   value: formatNumber(ch.totalVideos) },
            { label: 'Est. ad rate',   value: `$${ch.estimatedAdRate.toFixed(1)}–${(ch.estimatedAdRate * 1.4).toFixed(1)}/1K views` },
            ...(ch.platform === 'youtube' && ch.shortsCount ? [
              { label: 'Shorts',       value: formatNumber(ch.shortsCount) },
              { label: 'Shorts avg views', value: formatNumber(ch.shortsAvgViews ?? 0) },
            ] : []),
            { label: 'Started',        value: String(ch.startedYear) },
            { label: 'Last upload',    value: ch.lastUploadDaysAgo === 0 ? 'Today' : ch.lastUploadDaysAgo === 1 ? 'Yesterday' : `${ch.lastUploadDaysAgo} days ago` },
          ].map(stat => (
            <div key={stat.label} className="bg-[var(--color-surface-raised)] rounded-[var(--radius-md)] p-3">
              <p className="text-xs text-[var(--color-text-muted)] mb-1">{stat.label}</p>
              <p className="text-sm font-semibold text-[var(--color-text)] tabular">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Badges */}
        <div className="px-5 pb-4 flex flex-wrap gap-2">
          <Badge variant="default">{ch.niche}</Badge>
          <Badge variant="default" className="capitalize">{ch.videoStyle}</Badge>
          <Badge variant="default" className="capitalize">{ch.format}</Badge>
          {ch.monetized   && <Badge variant="success">Monetized</Badge>}
          {ch.affiliates  && <Badge variant="default">Affiliates</Badge>}
          {ch.sellsProducts && <Badge variant="default">Sells products</Badge>}
          {ch.hasInstagram  && <Badge variant="posting">Has Instagram</Badge>}
        </div>

        {/* CTA */}
        <div className="px-5 pb-5">
          <Button variant="primary" size="md" className="w-full" asChild>
            <Link href={`/video/new/topic?topic=Best+${encodeURIComponent(ch.niche)}+video+ideas`}>
              <TrendingUp size={14} />
              Make a video in this niche
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}

// ── Dropdown helper ───────────────────────────────────────────
function FilterSelect({
  value, options, onChange, className,
}: {
  value: string
  options: string[]
  onChange: (v: string) => void
  className?: string
}) {
  return (
    <div className={cn('relative', className)}>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="h-8 pl-3 pr-7 rounded-[var(--radius-md)] border border-[var(--color-border-input)] bg-[var(--color-surface-raised)] text-xs text-[var(--color-text)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--color-accent)] appearance-none cursor-pointer hover:border-[var(--color-text-muted)] transition-colors"
      >
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
      <ChevronDown size={11} className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] pointer-events-none" />
    </div>
  )
}

// ── Main page ─────────────────────────────────────────────────
export default function FacelessFinderPage() {
  const [platform, setPlatform]       = useState<Platform>('youtube')
  const [query, setQuery]             = useState('')
  const [niche, setNiche]             = useState('All niches')
  const [videoStyle, setVideoStyle]   = useState('All video styles')
  const [format, setFormat]           = useState('All formats')
  const [sort, setSort]               = useState<SortKey>('subscribers')
  // Tag filters (boolean toggles)
  const [onlyMonetized, setOnlyMonetized]     = useState(false)
  const [onlyAffiliates, setOnlyAffiliates]   = useState(false)
  const [onlyHasInstagram, setOnlyHasInstagram] = useState(false)
  const [onlySellsProducts, setOnlySellsProducts] = useState(false)
  const [selected, setSelected]       = useState<FacelessChannel | null>(null)

  const filtered = useMemo(() => {
    let list = FACELESS_CHANNELS.filter(c => c.platform === platform)

    if (query.trim()) {
      const q = query.toLowerCase()
      list = list.filter(c =>
        c.channelName.toLowerCase().includes(q) ||
        c.handle.toLowerCase().includes(q) ||
        c.niche.toLowerCase().includes(q)
      )
    }
    if (niche !== 'All niches')           list = list.filter(c => c.niche === niche)
    if (videoStyle !== 'All video styles') list = list.filter(c => c.videoStyle === videoStyle)
    if (format !== 'All formats')          list = list.filter(c => c.format === format)
    if (onlyMonetized)                     list = list.filter(c => c.monetized)
    if (onlyAffiliates)                    list = list.filter(c => c.affiliates)
    if (onlyHasInstagram)                  list = list.filter(c => c.hasInstagram)
    if (onlySellsProducts)                 list = list.filter(c => c.sellsProducts)

    return list.sort((a, b) => {
      if (sort === 'subscribers')  return b.subscribers - a.subscribers
      if (sort === 'monthlyViews') return b.monthlyViews - a.monthlyViews
      if (sort === 'uploadFreq')   return b.uploadsPerWeek - a.uploadsPerWeek
      if (sort === 'adRate')       return b.estimatedAdRate - a.estimatedAdRate
      return 0
    })
  }, [platform, query, niche, videoStyle, format, sort, onlyMonetized, onlyAffiliates, onlyHasInstagram, onlySellsProducts])

  const anyTagActive = onlyMonetized || onlyAffiliates || onlyHasInstagram || onlySellsProducts
  const totalForPlatform = FACELESS_CHANNELS.filter(c => c.platform === platform).length

  function clearFilters() {
    setQuery('')
    setNiche('All niches')
    setVideoStyle('All video styles')
    setFormat('All formats')
    setOnlyMonetized(false)
    setOnlyAffiliates(false)
    setOnlyHasInstagram(false)
    setOnlySellsProducts(false)
  }

  return (
    <>
      <Header title="Faceless Finder" />

      <div className="pt-[52px]">
        <div className="px-6 py-5 max-w-[var(--content-max-width)]">

          {/* Platform tabs */}
          <div className="flex items-center justify-center gap-2 mb-6">
            {(['youtube', 'instagram'] as Platform[]).map(p => (
              <button
                key={p}
                onClick={() => { setPlatform(p); clearFilters() }}
                className={cn(
                  'flex items-center gap-2 h-9 px-5 rounded-[var(--radius-full)] border text-sm font-medium transition-colors duration-[120ms]',
                  platform === p
                    ? 'bg-[var(--color-surface-raised)] border-[var(--color-border-input)] text-[var(--color-text)]'
                    : 'border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)] hover:border-[var(--color-border-input)]'
                )}
              >
                {p === 'youtube'   && <span className="text-[#FF0000] text-base leading-none">▶</span>}
                {p === 'instagram' && <span className="text-[#E1306C] text-xs leading-none">◉</span>}
                <span className="capitalize">{p}</span>
              </button>
            ))}
          </div>

          {/* Filter bar */}
          <div className="flex items-center gap-2 flex-wrap mb-3">
            {/* Search */}
            <div className="relative">
              <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search channels, keywords…"
                className="h-8 pl-8 pr-3 w-52 rounded-[var(--radius-md)] border border-[var(--color-border-input)] bg-[var(--color-surface-raised)] text-xs text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--color-accent)] transition-colors"
              />
            </div>

            <FilterSelect value={niche}       options={NICHES}        onChange={setNiche} />
            <FilterSelect value={videoStyle}  options={VIDEO_STYLES}  onChange={setVideoStyle} />
            <FilterSelect value={format}      options={FORMATS}       onChange={setFormat} />

            {/* Sort */}
            <div className="relative ml-auto">
              <select
                value={sort}
                onChange={e => setSort(e.target.value as SortKey)}
                className="h-8 pl-3 pr-7 rounded-[var(--radius-md)] border border-[var(--color-border-input)] bg-[var(--color-surface-raised)] text-xs text-[var(--color-text)] focus-visible:outline-none appearance-none cursor-pointer hover:border-[var(--color-text-muted)] transition-colors"
              >
                {SORT_OPTIONS.map(o => <option key={o.key} value={o.key}>{o.label}</option>)}
              </select>
              <ChevronDown size={11} className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] pointer-events-none" />
            </div>
          </div>

          {/* Tag filter pills */}
          <div className="flex items-center gap-2 mb-4 flex-wrap">
            {[
              { label: `Monetization confirmed (${FACELESS_CHANNELS.filter(c => c.platform === platform && c.monetized).length})`,    active: onlyMonetized,     toggle: () => setOnlyMonetized(v => !v) },
              { label: `Affiliates (${FACELESS_CHANNELS.filter(c => c.platform === platform && c.affiliates).length})`,               active: onlyAffiliates,    toggle: () => setOnlyAffiliates(v => !v) },
              { label: `Has Instagram account (${FACELESS_CHANNELS.filter(c => c.platform === platform && c.hasInstagram).length})`,  active: onlyHasInstagram,  toggle: () => setOnlyHasInstagram(v => !v) },
              { label: `Sells products (${FACELESS_CHANNELS.filter(c => c.platform === platform && c.sellsProducts).length})`,        active: onlySellsProducts, toggle: () => setOnlySellsProducts(v => !v) },
            ].map(tag => (
              <button
                key={tag.label}
                onClick={tag.toggle}
                className={cn(
                  'flex items-center gap-1.5 h-7 px-2.5 rounded-[var(--radius-sm)] border text-xs transition-colors duration-[120ms]',
                  tag.active
                    ? 'bg-[var(--color-accent)] bg-opacity-15 border-[var(--color-accent)] border-opacity-50 text-[var(--color-accent)] font-medium'
                    : 'border-[var(--color-border)] bg-[var(--color-surface-raised)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-input)] hover:text-[var(--color-text)]'
                )}
              >
                {tag.active && <X size={9} strokeWidth={2.5} />}
                {tag.label}
              </button>
            ))}

            {/* Result count */}
            <div className="ml-auto flex items-center gap-3">
              {(anyTagActive || query || niche !== 'All niches' || videoStyle !== 'All video styles' || format !== 'All formats') && (
                <button
                  onClick={clearFilters}
                  className="text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)] transition-colors"
                >
                  Clear filters
                </button>
              )}
              <span className="text-xs text-[var(--color-text-muted)] tabular">
                {filtered.length} of {totalForPlatform} channels
              </span>
            </div>
          </div>

          {/* Channel grid */}
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-16 text-center">
              <p className="text-sm text-[var(--color-text-muted)]">No channels match these filters.</p>
              <Button variant="ghost" size="sm" onClick={clearFilters}>Clear filters</Button>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-4">
              {filtered.map(ch => (
                <ChannelCard key={ch.id} ch={ch} onSelect={setSelected} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Detail modal */}
      {selected && (
        <ChannelModal ch={selected} onClose={() => setSelected(null)} />
      )}
    </>
  )
}
