'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Search, X, TrendingUp, ArrowRight } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Header } from '@/components/layout/header'
import { TRENDS, type TrendEntry, formatNumber } from '@/lib/seed-data'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

// ── Niche detail modal ────────────────────────────────────────
function TrendModal({ trend, onClose }: { trend: TrendEntry; onClose: () => void }) {
  const peak = Math.max(...trend.searchInterest)
  const monthLabels = MONTHS.slice(-trend.searchInterest.length)

  // Video ideas for this niche
  const videoIdeas = [
    `The Rise of ${trend.niche}: What Everyone Missed`,
    `${trend.niche} Explained in 10 Minutes`,
    `Why ${trend.niche} Is Taking Over in 2027`,
    `Shocking ${trend.niche} Facts Nobody Talks About`,
    `The Dark Side of ${trend.niche}`,
  ]

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'var(--color-overlay)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-xl)] overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between p-5 border-b border-[var(--color-border)]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <p className="text-base font-semibold text-[var(--color-text)]">{trend.niche}</p>
              {trend.isNew && <Badge variant="posting">New</Badge>}
            </div>
            <p className="text-sm text-[var(--color-success)] font-medium">+{trend.growthPercent}% growth · 12-month trend</p>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-[var(--radius-sm)] flex items-center justify-center text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface-raised)] transition-colors"
          >
            <X size={14} />
          </button>
        </div>

        {/* Chart */}
        <div className="p-5 border-b border-[var(--color-border)]">
          <p className="text-xs font-medium text-[var(--color-text-muted)] mb-3">Search interest over time</p>
          <div className="flex items-end gap-1 h-24">
            {trend.searchInterest.map((v, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full rounded-sm bg-[var(--color-accent)] transition-all"
                  style={{ height: `${(v / peak) * 88}px`, opacity: 0.5 + (v / peak) * 0.5 }}
                />
                <span className="text-[9px] text-[var(--color-text-muted)] rotate-45 origin-left mt-1 whitespace-nowrap">
                  {monthLabels[i]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Related searches */}
        <div className="p-5 border-b border-[var(--color-border)]">
          <p className="text-xs font-medium text-[var(--color-text-muted)] mb-2.5">Related searches</p>
          <div className="flex flex-wrap gap-2">
            {trend.relatedSearches.map(s => (
              <span
                key={s}
                className="text-xs bg-[var(--color-surface-raised)] border border-[var(--color-border)] text-[var(--color-text-secondary)] px-2.5 py-1 rounded-[var(--radius-md)]"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Video ideas */}
        <div className="p-5 border-b border-[var(--color-border)]">
          <p className="text-xs font-medium text-[var(--color-text-muted)] mb-2.5">Video ideas for this niche</p>
          <div className="space-y-1.5">
            {videoIdeas.map((idea, i) => (
              <Link
                key={i}
                href={`/video/new/topic?topic=${encodeURIComponent(idea)}`}
                className="flex items-center justify-between group px-3 py-2 rounded-[var(--radius-md)] hover:bg-[var(--color-surface-raised)] transition-colors"
                onClick={onClose}
              >
                <span className="text-sm text-[var(--color-text-secondary)] group-hover:text-[var(--color-text)] transition-colors">{idea}</span>
                <ArrowRight size={12} className="text-[var(--color-text-muted)] opacity-0 group-hover:opacity-100 transition-opacity shrink-0 ml-2" />
              </Link>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="p-5">
          <Button variant="primary" size="md" className="w-full" asChild>
            <Link
              href={`/video/new/topic?topic=${encodeURIComponent('Best ' + trend.niche + ' video ideas 2027')}`}
              onClick={onClose}
            >
              <TrendingUp size={14} />
              Make a video in this niche
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}

// ── Page ──────────────────────────────────────────────────────
export default function TrendFinderPage() {
  const [selected, setSelected] = useState<TrendEntry | null>(null)
  const [search, setSearch] = useState('')

  const filtered = TRENDS.filter(t =>
    t.niche.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      <Header title="Trend Finder" />

      <div className="pt-[52px]">
        <div className="px-6 py-6 max-w-[var(--content-max-width)]">

          {/* Controls */}
          <div className="flex items-center gap-3 mb-6">
            <div className="relative flex-1 max-w-sm">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
              <Input
                placeholder="Search niches…"
                className="pl-8"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <select className="h-9 rounded-[var(--radius-md)] border border-[var(--color-border-input)] bg-[var(--color-surface-raised)] px-3 text-sm text-[var(--color-text)] focus-visible:outline-none">
              <option>United States</option>
              <option>United Kingdom</option>
              <option>Global</option>
              <option>India</option>
              <option>Australia</option>
            </select>
            <select className="h-9 rounded-[var(--radius-md)] border border-[var(--color-border-input)] bg-[var(--color-surface-raised)] px-3 text-sm text-[var(--color-text)] focus-visible:outline-none">
              <option>Last 12 months</option>
              <option>Last 3 months</option>
              <option>Last month</option>
            </select>
          </div>

          {/* Trend list */}
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-lg)] overflow-hidden">
            <div className="grid grid-cols-[40px_1fr_120px_200px_auto] items-center px-5 py-2.5 border-b border-[var(--color-border)]">
              <span className="text-xs text-[var(--color-text-muted)]">#</span>
              <span className="text-xs text-[var(--color-text-muted)]">Niche</span>
              <span className="text-xs text-[var(--color-text-muted)]">Growth</span>
              <span className="text-xs text-[var(--color-text-muted)]">12-month interest</span>
              <span className="text-xs text-[var(--color-text-muted)]"></span>
            </div>

            {filtered.map((trend, i) => (
              <div
                key={trend.id}
                className={`grid grid-cols-[40px_1fr_120px_200px_auto] items-center px-5 py-4 ${i < filtered.length - 1 ? 'border-b border-[var(--color-border)]' : ''} hover:bg-[var(--color-surface-raised)] transition-colors cursor-pointer`}
                onClick={() => setSelected(trend)}
              >
                <span className="text-sm font-medium text-[var(--color-text-muted)] tabular">{i + 1}</span>

                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-[var(--color-text)]">{trend.niche}</span>
                  {trend.isNew && (
                    <span className="text-xs text-[var(--color-posting)] font-medium">New</span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-semibold text-[var(--color-success)] tabular">+{trend.growthPercent}%</span>
                </div>

                {/* Mini sparkline */}
                <div className="flex items-end gap-0.5 h-8">
                  {trend.searchInterest.map((v, idx) => (
                    <div
                      key={idx}
                      className="flex-1 bg-[var(--color-accent)] rounded-sm opacity-70"
                      style={{ height: `${v}%` }}
                    />
                  ))}
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={e => e.stopPropagation()}
                  asChild
                >
                  <Link href={`/video/new/topic?topic=${encodeURIComponent('Best ' + trend.niche + ' video ideas 2027')}`}>
                    Make video
                  </Link>
                </Button>
              </div>
            ))}

            {filtered.length === 0 && (
              <div className="px-5 py-10 text-center text-sm text-[var(--color-text-muted)]">
                No niches match your search
              </div>
            )}
          </div>
        </div>
      </div>

      {selected && (
        <TrendModal trend={selected} onClose={() => setSelected(null)} />
      )}
    </>
  )
}
