'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Check, ChevronLeft, ChevronRight, Play, Tv2, Camera } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { NICHES, VOICES, type Niche, type Voice } from '@/lib/seed-data'

const STEPS = [
  { id: 1, label: 'Channel info' },
  { id: 2, label: 'Style & voice' },
  { id: 3, label: 'Connect' },
]

const ART_STYLES = [
  'Cinematic Dark',
  'Minimal Clean',
  'Cosmic Glow',
  'Vintage Film',
  'Neon Urban',
  'Editorial',
  'Documentary',
  'Illustration',
]

const CAPTION_STYLES = [
  'Bold Impact',
  'Elegant Serif',
  'Typewriter',
  'Modern Sans',
  'Handwritten',
  'Subtitle',
]

export default function CreateChannelPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    name: '',
    niche: null as Niche | null,
    customNiche: '',
    useCustomNiche: false,
    voice: null as Voice | null,
    artStyle: '',
    captionStyle: '',
    videoDuration: '60-70s' as '30-40s' | '60-70s',
  })
  const [voiceTab, setVoiceTab] = useState<'all' | 'male' | 'female' | 'neutral'>('all')

  const voices = VOICES.filter(v => voiceTab === 'all' || v.gender === voiceTab)

  function canProceed() {
    if (step === 1) return form.name.trim().length >= 2 && (form.niche !== null || form.customNiche.trim().length >= 2)
    if (step === 2) return form.voice !== null && form.artStyle !== '' && form.captionStyle !== ''
    return true
  }

  function handleNext() {
    if (step < 3) setStep(s => s + 1)
    else {
      // In production: POST /api/channels, then redirect
      router.push('/dashboard')
    }
  }

  return (
    <div className="min-h-[calc(100vh-52px)] mt-[52px] flex flex-col">
      {/* Header */}
      <div className="fixed top-0 left-[var(--sidebar-width)] right-0 h-[52px] flex items-center px-6 bg-[var(--color-bg)] border-b border-[var(--color-border)] z-10">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-1.5 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors mr-4"
        >
          <ChevronLeft size={15} />
          Back
        </button>
        <h1 className="text-sm font-semibold text-[var(--color-text)]">New Channel</h1>
      </div>

      <div className="flex-1 flex flex-col items-center px-6 py-10">
        {/* Step indicator */}
        <div className="flex items-center gap-2 mb-10">
          {STEPS.map((s, i) => {
            const done = step > s.id
            const active = step === s.id
            return (
              <div key={s.id} className="flex items-center gap-2">
                <div className="flex items-center gap-2">
                  <div className={cn(
                    'w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium transition-colors',
                    done  ? 'bg-[var(--color-accent)] text-[var(--color-on-accent)]' :
                    active ? 'bg-[var(--color-surface-raised)] border-2 border-[var(--color-accent)] text-[var(--color-accent)]' :
                             'bg-[var(--color-surface-raised)] text-[var(--color-text-muted)]'
                  )}>
                    {done ? <Check size={11} strokeWidth={3} /> : s.id}
                  </div>
                  <span className={cn(
                    'text-sm',
                    active ? 'text-[var(--color-text)] font-medium' : 'text-[var(--color-text-muted)]'
                  )}>
                    {s.label}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className="w-8 h-px bg-[var(--color-border)] mx-1" />
                )}
              </div>
            )
          })}
        </div>

        {/* Step content */}
        <div className="w-full max-w-xl">

          {/* Step 1: Channel info */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-[var(--color-text)] mb-2">
                  Channel name
                </label>
                <Input
                  placeholder="e.g. CrimeVault, WealthPulse…"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--color-text)] mb-1">
                  Niche
                </label>
                <p className="text-xs text-[var(--color-text-muted)] mb-3">
                  Defines the topic pool, CPM estimates, and autopilot prompts.
                </p>

                <div className="grid grid-cols-3 gap-2">
                  {NICHES.map(n => (
                    <button
                      key={n.id}
                      onClick={() => setForm(f => ({ ...f, niche: n, useCustomNiche: false }))}
                      className={cn(
                        'flex flex-col items-start px-3 py-2.5 rounded-[var(--radius-md)] border text-left transition-colors duration-[120ms]',
                        form.niche?.id === n.id && !form.useCustomNiche
                          ? 'border-[var(--color-accent)] bg-[var(--color-accent)] bg-opacity-10 text-[var(--color-text)]'
                          : 'border-[var(--color-border)] bg-[var(--color-surface-raised)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-input)] hover:text-[var(--color-text)]'
                      )}
                    >
                      <span className="text-xs font-medium leading-tight">{n.label}</span>
                      <span className="text-xs text-[var(--color-text-muted)] mt-0.5">
                        ${n.adRateLow}–${n.adRateHigh} CPM
                      </span>
                    </button>
                  ))}
                </div>

                <div className="mt-3">
                  <button
                    className={cn(
                      'text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)] transition-colors',
                      form.useCustomNiche && 'text-[var(--color-accent)]'
                    )}
                    onClick={() => setForm(f => ({ ...f, useCustomNiche: !f.useCustomNiche, niche: null }))}
                  >
                    {form.useCustomNiche ? '↩ Use a preset' : '+ Custom niche'}
                  </button>
                  {form.useCustomNiche && (
                    <Input
                      className="mt-2"
                      placeholder="Describe your niche…"
                      value={form.customNiche}
                      onChange={e => setForm(f => ({ ...f, customNiche: e.target.value }))}
                      autoFocus
                    />
                  )}
                </div>
              </div>

              {/* Duration */}
              <div>
                <label className="block text-sm font-medium text-[var(--color-text)] mb-2">
                  Default video duration
                </label>
                <div className="flex gap-2">
                  {(['30-40s', '60-70s'] as const).map(d => (
                    <button
                      key={d}
                      onClick={() => setForm(f => ({ ...f, videoDuration: d }))}
                      className={cn(
                        'flex-1 h-9 rounded-[var(--radius-md)] border text-sm transition-colors duration-[120ms]',
                        form.videoDuration === d
                          ? 'border-[var(--color-accent)] bg-[var(--color-accent)] bg-opacity-10 text-[var(--color-text)] font-medium'
                          : 'border-[var(--color-border)] bg-[var(--color-surface-raised)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-input)]'
                      )}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Style & voice */}
          {step === 2 && (
            <div className="space-y-6">
              {/* Voice picker */}
              <div>
                <label className="block text-sm font-medium text-[var(--color-text)] mb-3">
                  Narrator voice
                </label>

                {/* Tabs */}
                <div className="flex gap-1 mb-3 border-b border-[var(--color-border)]">
                  {(['all', 'male', 'female', 'neutral'] as const).map(tab => (
                    <button
                      key={tab}
                      onClick={() => setVoiceTab(tab)}
                      className={cn(
                        'px-3 pb-2 text-xs font-medium capitalize transition-colors',
                        voiceTab === tab
                          ? 'text-[var(--color-text)] border-b-2 border-[var(--color-accent)] -mb-px'
                          : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]'
                      )}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {voices.map(v => (
                    <button
                      key={v.id}
                      onClick={() => setForm(f => ({ ...f, voice: v }))}
                      className={cn(
                        'flex items-center justify-between px-3 py-2.5 rounded-[var(--radius-md)] border text-left transition-colors duration-[120ms]',
                        form.voice?.id === v.id
                          ? 'border-[var(--color-accent)] bg-[var(--color-accent)] bg-opacity-10'
                          : 'border-[var(--color-border)] bg-[var(--color-surface-raised)] hover:border-[var(--color-border-input)]'
                      )}
                    >
                      <div>
                        <p className="text-sm font-medium text-[var(--color-text)]">{v.name}</p>
                        <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{v.styleTag} · {v.gender}</p>
                      </div>
                      <button
                        className="w-6 h-6 rounded-full flex items-center justify-center bg-[var(--color-surface)] hover:bg-[var(--color-border)] transition-colors"
                        onClick={e => { e.stopPropagation(); /* play sample */ }}
                        aria-label={`Play ${v.name} sample`}
                      >
                        <Play size={8} className="ml-0.5 text-[var(--color-text-secondary)]" />
                      </button>
                    </button>
                  ))}
                </div>
              </div>

              {/* Art style */}
              <div>
                <label className="block text-sm font-medium text-[var(--color-text)] mb-2">
                  Scene art style
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {ART_STYLES.map(s => (
                    <button
                      key={s}
                      onClick={() => setForm(f => ({ ...f, artStyle: s }))}
                      className={cn(
                        'flex items-center justify-center h-9 rounded-[var(--radius-md)] border text-xs font-medium transition-colors duration-[120ms]',
                        form.artStyle === s
                          ? 'border-[var(--color-accent)] bg-[var(--color-accent)] bg-opacity-10 text-[var(--color-text)]'
                          : 'border-[var(--color-border)] bg-[var(--color-surface-raised)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-input)] hover:text-[var(--color-text)]'
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Caption style */}
              <div>
                <label className="block text-sm font-medium text-[var(--color-text)] mb-2">
                  Caption style
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {CAPTION_STYLES.map(s => (
                    <button
                      key={s}
                      onClick={() => setForm(f => ({ ...f, captionStyle: s }))}
                      className={cn(
                        'flex items-center justify-center h-9 rounded-[var(--radius-md)] border text-xs font-medium transition-colors duration-[120ms]',
                        form.captionStyle === s
                          ? 'border-[var(--color-accent)] bg-[var(--color-accent)] bg-opacity-10 text-[var(--color-text)]'
                          : 'border-[var(--color-border)] bg-[var(--color-surface-raised)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-input)] hover:text-[var(--color-text)]'
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Connect platforms */}
          {step === 3 && (
            <div className="space-y-4">
              <p className="text-sm text-[var(--color-text-secondary)] mb-6">
                Connect your social accounts. You can skip this and connect later in Settings.
              </p>

              {[
                { id: 'youtube', label: 'YouTube', icon: Tv2, hint: 'Requires a channel with auto-generated captions disabled' },
                { id: 'instagram', label: 'Instagram', icon: Camera, hint: 'Requires a Business or Creator account' },
              ].map(platform => {
                const Icon = platform.icon
                return (
                  <div
                    key={platform.id}
                    className="flex items-center justify-between p-4 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-lg)]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-[var(--radius-md)] bg-[var(--color-surface-raised)] flex items-center justify-center">
                        <Icon size={18} className="text-[var(--color-text-secondary)]" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[var(--color-text)]">{platform.label}</p>
                        <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{platform.hint}</p>
                      </div>
                    </div>
                    <Button variant="secondary" size="sm">
                      Connect
                    </Button>
                  </div>
                )
              })}

              <p className="text-xs text-[var(--color-text-muted)] pt-2">
                Social accounts are connected per channel in Settings → Connected Accounts.
              </p>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-[var(--color-border)]">
            <Button
              variant="ghost"
              size="md"
              onClick={() => step > 1 ? setStep(s => s - 1) : router.back()}
            >
              <ChevronLeft size={15} />
              {step === 1 ? 'Cancel' : 'Back'}
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={handleNext}
              disabled={!canProceed()}
            >
              {step === 3 ? 'Create channel' : 'Continue'}
              {step < 3 && <ChevronRight size={15} />}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
