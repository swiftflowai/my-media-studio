'use client'

import { useState } from 'react'
import { Plus, Calendar, List, LayoutGrid, X, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Header } from '@/components/layout/header'
import { Badge } from '@/components/ui/badge'
import { CHANNELS, VIDEOS } from '@/lib/seed-data'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const HOURS = ['9 AM', '12 PM', '3 PM', '6 PM', '9 PM']

const PLATFORMS = ['YouTube', 'Instagram', 'TikTok']
const TIME_SLOTS = [
  '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM',
  '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM',
]

// ── Schedule Post Modal (S17) ─────────────────────────────────
function ScheduleModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState<'pick' | 'confirm'>('pick')
  const [selectedVideo, setSelectedVideo] = useState(VIDEOS[0].id)
  const [selectedChannel, setSelectedChannel] = useState(CHANNELS[0].id)
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['YouTube'])
  const [selectedDate, setSelectedDate] = useState('2026-12-30')
  const [selectedTime, setSelectedTime] = useState('9:00 AM')
  const [caption, setCaption] = useState('')

  const togglePlatform = (p: string) => {
    setSelectedPlatforms(prev =>
      prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]
    )
  }

  const chosenVideo = VIDEOS.find(v => v.id === selectedVideo)
  const chosenChannel = CHANNELS.find(c => c.id === selectedChannel)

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
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--color-border)]">
          <p className="text-sm font-semibold text-[var(--color-text)]">Schedule post</p>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-[var(--radius-sm)] flex items-center justify-center text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface-raised)] transition-colors"
          >
            <X size={14} />
          </button>
        </div>

        <div className="p-5 space-y-5 max-h-[70vh] overflow-y-auto">

          {/* Video picker */}
          <div>
            <label className="block text-xs font-medium text-[var(--color-text-muted)] mb-2">Video</label>
            <div className="relative">
              <select
                value={selectedVideo}
                onChange={e => setSelectedVideo(e.target.value)}
                className="w-full h-9 pl-3 pr-8 rounded-[var(--radius-md)] border border-[var(--color-border-input)] bg-[var(--color-surface-raised)] text-sm text-[var(--color-text)] appearance-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--color-accent)]"
              >
                {VIDEOS.map(v => (
                  <option key={v.id} value={v.id}>{v.topic}</option>
                ))}
              </select>
              <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] pointer-events-none" />
            </div>
          </div>

          {/* Channel */}
          <div>
            <label className="block text-xs font-medium text-[var(--color-text-muted)] mb-2">Channel</label>
            <div className="relative">
              <select
                value={selectedChannel}
                onChange={e => setSelectedChannel(e.target.value)}
                className="w-full h-9 pl-3 pr-8 rounded-[var(--radius-md)] border border-[var(--color-border-input)] bg-[var(--color-surface-raised)] text-sm text-[var(--color-text)] appearance-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--color-accent)]"
              >
                {CHANNELS.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
              <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] pointer-events-none" />
            </div>
          </div>

          {/* Platform selection */}
          <div>
            <label className="block text-xs font-medium text-[var(--color-text-muted)] mb-2">Platforms</label>
            <div className="flex gap-2">
              {PLATFORMS.map(p => (
                <button
                  key={p}
                  onClick={() => togglePlatform(p)}
                  className={`h-8 px-3 rounded-[var(--radius-md)] border text-xs font-medium transition-colors ${
                    selectedPlatforms.includes(p)
                      ? 'border-[var(--color-accent)] bg-[var(--color-accent)] bg-opacity-10 text-[var(--color-text)]'
                      : 'border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-border-input)]'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Date + time */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[var(--color-text-muted)] mb-2">Date</label>
              <input
                type="date"
                value={selectedDate}
                onChange={e => setSelectedDate(e.target.value)}
                className="w-full h-9 px-3 rounded-[var(--radius-md)] border border-[var(--color-border-input)] bg-[var(--color-surface-raised)] text-sm text-[var(--color-text)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--color-accent)] [color-scheme:dark]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--color-text-muted)] mb-2">Time (UTC)</label>
              <div className="relative">
                <select
                  value={selectedTime}
                  onChange={e => setSelectedTime(e.target.value)}
                  className="w-full h-9 pl-3 pr-8 rounded-[var(--radius-md)] border border-[var(--color-border-input)] bg-[var(--color-surface-raised)] text-sm text-[var(--color-text)] appearance-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--color-accent)]"
                >
                  {TIME_SLOTS.map(t => <option key={t}>{t}</option>)}
                </select>
                <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Caption */}
          <div>
            <label className="block text-xs font-medium text-[var(--color-text-muted)] mb-2">Caption / description <span className="text-[var(--color-text-muted)] font-normal">(optional)</span></label>
            <textarea
              value={caption}
              onChange={e => setCaption(e.target.value)}
              placeholder="Add a caption for social posts…"
              rows={3}
              className="w-full px-3 py-2 rounded-[var(--radius-md)] border border-[var(--color-border-input)] bg-[var(--color-surface-raised)] text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--color-accent)] resize-none"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-5 py-4 border-t border-[var(--color-border)] bg-[var(--color-surface-raised)]">
          <div className="text-xs text-[var(--color-text-muted)]">
            {selectedPlatforms.length > 0
              ? `Posting to ${selectedPlatforms.join(' + ')}`
              : 'No platforms selected'}
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" onClick={onClose}>Cancel</Button>
            <Button
              variant="primary"
              size="sm"
              onClick={onClose}
              disabled={selectedPlatforms.length === 0}
            >
              Schedule
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Page ──────────────────────────────────────────────────────
export default function SchedulerPage() {
  const [showModal, setShowModal] = useState(false)

  return (
    <>
      <Header
        title="Content Calendar"
        actions={
          <Button variant="primary" size="sm" onClick={() => setShowModal(true)}>
            <Plus size={14} />
            Schedule post
          </Button>
        }
      />

      <div className="pt-[52px]">
        <div className="px-6 py-6 max-w-[var(--content-max-width)]">

          {/* View tabs + channel filter */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-1 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-md)] p-0.5">
              {[
                { icon: Calendar, label: 'Week' },
                { icon: LayoutGrid, label: 'Month' },
                { icon: List, label: 'List' },
              ].map((v, i) => {
                const Icon = v.icon
                return (
                  <button
                    key={v.label}
                    className={`flex items-center gap-1.5 h-7 px-3 rounded-[var(--radius-sm)] text-xs font-medium transition-colors ${i === 0 ? 'bg-[var(--color-surface-raised)] text-[var(--color-text)]' : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]'}`}
                  >
                    <Icon size={12} />
                    {v.label}
                  </button>
                )
              })}
            </div>
            <div className="flex gap-2">
              {CHANNELS.map(ch => (
                <button
                  key={ch.id}
                  className="text-xs text-[var(--color-text-secondary)] px-2.5 py-1 rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-border-input)] transition-colors"
                >
                  {ch.name}
                </button>
              ))}
            </div>
          </div>

          {/* Week grid */}
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-lg)] overflow-hidden">
            {/* Day headers */}
            <div className="grid grid-cols-7 border-b border-[var(--color-border)]">
              {DAYS.map(d => (
                <div key={d} className="px-3 py-2.5 text-xs font-medium text-[var(--color-text-muted)] border-r last:border-r-0 border-[var(--color-border)]">
                  {d}
                </div>
              ))}
            </div>

            {/* Time slots */}
            {HOURS.map(hour => (
              <div key={hour} className="grid grid-cols-7 border-b last:border-b-0 border-[var(--color-border)]">
                {DAYS.map((day, i) => (
                  <div
                    key={day}
                    className="relative min-h-16 px-2 py-1.5 border-r last:border-r-0 border-[var(--color-border)] hover:bg-[var(--color-surface-raised)] transition-colors cursor-pointer group"
                    onClick={() => setShowModal(true)}
                  >
                    {i === 0 && (
                      <span className="text-xs text-[var(--color-text-muted)] absolute -left-0 top-1 text-right w-full pr-3">
                        {hour}
                      </span>
                    )}
                    {/* Sample scheduled posts */}
                    {day === 'Tue' && hour === '9 AM' && (
                      <div className="mt-4 bg-[var(--color-accent)] bg-opacity-15 border border-[var(--color-accent)] border-opacity-40 rounded-[var(--radius-sm)] px-2 py-1">
                        <p className="text-xs font-medium text-[var(--color-text)] truncate">Zodiac Killer</p>
                        <p className="text-xs text-[var(--color-text-muted)]">CrimeVault · YT</p>
                      </div>
                    )}
                    {day === 'Thu' && hour === '6 PM' && (
                      <div className="mt-4 bg-[var(--color-posting)] bg-opacity-15 border border-[var(--color-posting)] border-opacity-40 rounded-[var(--radius-sm)] px-2 py-1">
                        <p className="text-xs font-medium text-[var(--color-text)] truncate">Buffett 5 Rules</p>
                        <p className="text-xs text-[var(--color-text-muted)]">WealthPulse · IG</p>
                      </div>
                    )}
                    <button className="absolute inset-0 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                      <span className="w-6 h-6 rounded-full bg-[var(--color-surface-raised)] border border-[var(--color-border)] flex items-center justify-center">
                        <Plus size={11} className="text-[var(--color-text-muted)]" />
                      </span>
                    </button>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {showModal && <ScheduleModal onClose={() => setShowModal(false)} />}
    </>
  )
}
