'use client'

import { useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { ChevronLeft, Play, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { VOICES, CHANNELS } from '@/lib/seed-data'
import { cn } from '@/lib/utils'

const ART_STYLES = [
  { id: 'cinematic-dark', label: 'Cinematic Dark', description: 'High contrast, moody' },
  { id: 'minimal-clean',  label: 'Minimal Clean',  description: 'White space, editorial' },
  { id: 'cosmic-glow',    label: 'Cosmic Glow',    description: 'Deep space, nebula tones' },
  { id: 'vintage-film',   label: 'Vintage Film',   description: 'Grain, warm tones' },
  { id: 'neon-urban',     label: 'Neon Urban',     description: 'City lights, neon' },
  { id: 'documentary',    label: 'Documentary',    description: 'Realistic, desaturated' },
]

const CAPTION_STYLES = [
  { id: 'bold-impact', label: 'Bold Impact',   description: 'Large, uppercase' },
  { id: 'elegant',     label: 'Elegant Serif', description: 'Clean, spaced' },
  { id: 'typewriter',  label: 'Typewriter',    description: 'Mono, animated' },
  { id: 'modern',      label: 'Modern Sans',   description: 'Minimal, bottom' },
  { id: 'gradient',    label: 'Gradient Pop',  description: 'Coloured highlights' },
  { id: 'subtitle',    label: 'Subtitle',      description: 'Small, standard' },
]

const MUSIC_PRESETS = [
  'Dark Cinematic',
  'Upbeat Energy',
  'Lo-fi Chill',
  'Orchestral Epic',
  'No music',
]

function SettingsForm() {
  const router = useRouter()
  const params = useSearchParams()
  const format   = params.get('format') ?? 'short'
  const channelId = params.get('channel') ?? ''
  const topic    = params.get('topic') ?? ''

  const channel = CHANNELS.find(c => c.id === channelId)

  const [voiceTab, setVoiceTab]       = useState<'all' | 'male' | 'female' | 'neutral'>('all')
  const [voiceId, setVoiceId]         = useState(channel?.voiceId ?? VOICES[0].id)
  const [artStyle, setArtStyle]       = useState(channel?.artStyle ?? '')
  const [captionStyle, setCaptionStyle] = useState(channel?.captionStyle ?? '')
  const [music, setMusic]             = useState('Dark Cinematic')
  const [glitch, setGlitch]           = useState(false)

  const voices = VOICES.filter(v => voiceTab === 'all' || v.gender === voiceTab)

  function canGenerate() {
    return voiceId && artStyle && captionStyle
  }

  function handleGenerate() {
    // In production: POST /api/videos/generate, then redirect to /video/new/generating?id=...
    router.push(`/video/new/generating?format=${format}&topic=${encodeURIComponent(topic)}`)
  }

  return (
    <div className="pt-[52px]">
      {/* Header */}
      <div className="fixed top-0 left-[var(--sidebar-width)] right-0 h-[52px] flex items-center justify-between px-6 bg-[var(--color-bg)] border-b border-[var(--color-border)] z-10">
        <div className="flex items-center">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-1.5 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors mr-4"
          >
            <ChevronLeft size={15} />
            Back
          </button>
          <h1 className="text-sm font-semibold text-[var(--color-text)]">New Video — Settings</h1>
        </div>
        <Button
          variant="primary"
          size="sm"
          disabled={!canGenerate()}
          onClick={handleGenerate}
        >
          <Sparkles size={13} />
          Generate video
        </Button>
      </div>

      <div className="px-6 py-8 max-w-3xl">
        {/* Topic summary */}
        <div className="p-3 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-md)] mb-8">
          <p className="text-xs text-[var(--color-text-muted)] mb-0.5">Topic</p>
          <p className="text-sm text-[var(--color-text)]">{topic || '—'}</p>
        </div>

        <div className="space-y-8">
          {/* Voice */}
          <section>
            <h2 className="text-sm font-semibold text-[var(--color-text)] mb-3">Narrator voice</h2>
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
                  onClick={() => setVoiceId(v.id)}
                  className={cn(
                    'flex items-center justify-between px-3 py-2.5 rounded-[var(--radius-md)] border text-left transition-colors duration-[120ms]',
                    voiceId === v.id
                      ? 'border-[var(--color-accent)] bg-[var(--color-accent)] bg-opacity-10'
                      : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-border-input)]'
                  )}
                >
                  <div>
                    <p className="text-sm font-medium text-[var(--color-text)]">{v.name}</p>
                    <p className="text-xs text-[var(--color-text-muted)]">{v.styleTag} · {v.gender}</p>
                  </div>
                  <button
                    className="w-6 h-6 rounded-full flex items-center justify-center bg-[var(--color-surface-raised)] hover:bg-[var(--color-border)] transition-colors"
                    onClick={e => e.stopPropagation()}
                    aria-label={`Play ${v.name} sample`}
                  >
                    <Play size={8} className="ml-0.5 text-[var(--color-text-secondary)]" />
                  </button>
                </button>
              ))}
            </div>
          </section>

          {/* Art style */}
          <section>
            <h2 className="text-sm font-semibold text-[var(--color-text)] mb-3">Scene art style</h2>
            <div className="grid grid-cols-3 gap-2">
              {ART_STYLES.map(s => (
                <button
                  key={s.id}
                  onClick={() => setArtStyle(s.id)}
                  className={cn(
                    'flex flex-col items-start px-3 py-2.5 rounded-[var(--radius-md)] border text-left transition-colors duration-[120ms]',
                    artStyle === s.id
                      ? 'border-[var(--color-accent)] bg-[var(--color-accent)] bg-opacity-10'
                      : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-border-input)]'
                  )}
                >
                  <span className="text-xs font-medium text-[var(--color-text)]">{s.label}</span>
                  <span className="text-xs text-[var(--color-text-muted)] mt-0.5">{s.description}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Caption style */}
          <section>
            <h2 className="text-sm font-semibold text-[var(--color-text)] mb-3">Caption style</h2>
            <div className="grid grid-cols-3 gap-2">
              {CAPTION_STYLES.map(s => (
                <button
                  key={s.id}
                  onClick={() => setCaptionStyle(s.id)}
                  className={cn(
                    'flex flex-col items-start px-3 py-2.5 rounded-[var(--radius-md)] border text-left transition-colors duration-[120ms]',
                    captionStyle === s.id
                      ? 'border-[var(--color-accent)] bg-[var(--color-accent)] bg-opacity-10'
                      : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-border-input)]'
                  )}
                >
                  <span className="text-xs font-medium text-[var(--color-text)]">{s.label}</span>
                  <span className="text-xs text-[var(--color-text-muted)] mt-0.5">{s.description}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Music */}
          <section>
            <h2 className="text-sm font-semibold text-[var(--color-text)] mb-3">Background music</h2>
            <div className="flex gap-2 flex-wrap">
              {MUSIC_PRESETS.map(m => (
                <button
                  key={m}
                  onClick={() => setMusic(m)}
                  className={cn(
                    'h-8 px-3 rounded-[var(--radius-sm)] border text-xs transition-colors duration-[120ms]',
                    music === m
                      ? 'border-[var(--color-accent)] bg-[var(--color-accent)] bg-opacity-10 text-[var(--color-text)] font-medium'
                      : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-input)]'
                  )}
                >
                  {m}
                </button>
              ))}
            </div>
          </section>

          {/* Effects */}
          <section>
            <h2 className="text-sm font-semibold text-[var(--color-text)] mb-3">Effects</h2>
            <label className="flex items-center justify-between p-3 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-md)] cursor-pointer hover:border-[var(--color-border-input)] transition-colors">
              <div>
                <p className="text-sm text-[var(--color-text)]">Glitch transitions</p>
                <p className="text-xs text-[var(--color-text-muted)] mt-0.5">Brief glitch effect between scenes</p>
              </div>
              <div
                role="switch"
                aria-checked={glitch}
                onClick={() => setGlitch(g => !g)}
                className={cn(
                  'w-9 h-5 rounded-full transition-colors duration-[120ms] relative',
                  glitch ? 'bg-[var(--color-accent)]' : 'bg-[var(--color-border-input)]'
                )}
              >
                <div className={cn(
                  'absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-[120ms]',
                  glitch ? 'translate-x-4' : 'translate-x-0.5'
                )} />
              </div>
            </label>
          </section>
        </div>

        {/* Footer CTA */}
        <div className="flex justify-end mt-10 pt-6 border-t border-[var(--color-border)]">
          <Button
            variant="primary"
            size="lg"
            disabled={!canGenerate()}
            onClick={handleGenerate}
          >
            <Sparkles size={16} />
            Generate video
          </Button>
        </div>
      </div>
    </div>
  )
}

export default function VideoSettingsPage() {
  return (
    <Suspense>
      <SettingsForm />
    </Suspense>
  )
}
