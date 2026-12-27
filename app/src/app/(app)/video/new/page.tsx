'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Video, Mic, Film, Layers, GripHorizontal, ChevronLeft, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const VIDEO_FORMATS = [
  {
    id: 'long_form',
    label: 'Long-form story',
    description: 'Full narrative with scenes, voiceover and captions. 60–90 seconds.',
    icon: Film,
    popular: true,
  },
  {
    id: 'short',
    label: 'Short / Reel',
    description: 'Punchy hook-driven video for Shorts and Reels. 30–45 seconds.',
    icon: Video,
    popular: true,
  },
  {
    id: 'podcast',
    label: 'Podcast clip',
    description: 'Talking-head style with waveform and transcript captions.',
    icon: Mic,
    popular: false,
  },
  {
    id: 'single_scene',
    label: 'Single scene',
    description: 'One AI image, one voiceover. Fast to produce.',
    icon: Layers,
    popular: false,
  },
  {
    id: 'drag_drop',
    label: 'Bring your own footage',
    description: 'Upload your scenes. We add voice, captions and music.',
    icon: GripHorizontal,
    popular: false,
  },
]

export default function VideoFormatPage() {
  const router = useRouter()
  const [selected, setSelected] = useState<string | null>(null)

  return (
    <div className="pt-[52px]">
      {/* Header */}
      <div className="fixed top-0 left-[var(--sidebar-width)] right-0 h-[52px] flex items-center px-6 bg-[var(--color-bg)] border-b border-[var(--color-border)] z-10">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-1.5 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors mr-4"
        >
          <ChevronLeft size={15} />
          Back
        </button>
        <h1 className="text-sm font-semibold text-[var(--color-text)]">New Video — Choose format</h1>
      </div>

      <div className="flex flex-col items-center px-6 py-10">
        <div className="w-full max-w-2xl">
          <p className="text-sm text-[var(--color-text-secondary)] mb-6">
            What kind of video are you making?
          </p>

          <div className="space-y-3">
            {VIDEO_FORMATS.map(fmt => {
              const Icon = fmt.icon
              return (
                <button
                  key={fmt.id}
                  onClick={() => setSelected(fmt.id)}
                  className={cn(
                    'w-full flex items-center gap-4 p-4 rounded-[var(--radius-lg)] border text-left transition-colors duration-[120ms]',
                    selected === fmt.id
                      ? 'border-[var(--color-accent)] bg-[var(--color-accent)] bg-opacity-[0.08]'
                      : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-border-input)]'
                  )}
                >
                  <div className={cn(
                    'w-10 h-10 rounded-[var(--radius-md)] flex items-center justify-center shrink-0',
                    selected === fmt.id ? 'bg-[var(--color-accent)] bg-opacity-20' : 'bg-[var(--color-surface-raised)]'
                  )}>
                    <Icon size={18} className={selected === fmt.id ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-secondary)]'} strokeWidth={1.5} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-[var(--color-text)]">{fmt.label}</span>
                      {fmt.popular && (
                        <span className="text-xs text-[var(--color-accent)] font-medium">Popular</span>
                      )}
                    </div>
                    <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{fmt.description}</p>
                  </div>
                  {selected === fmt.id && (
                    <div className="w-4 h-4 rounded-full bg-[var(--color-accent)] flex items-center justify-center shrink-0">
                      <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-on-accent)]" />
                    </div>
                  )}
                </button>
              )
            })}
          </div>

          <div className="flex justify-end mt-8">
            <Button
              variant="primary"
              size="md"
              disabled={!selected}
              onClick={() => router.push(`/video/new/topic?format=${selected}`)}
            >
              Continue
              <ArrowRight size={15} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
