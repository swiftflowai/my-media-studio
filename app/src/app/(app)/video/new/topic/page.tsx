'use client'

import { useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { ChevronLeft, ArrowRight, Lightbulb } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CHANNELS, NICHES } from '@/lib/seed-data'
import { cn } from '@/lib/utils'

const TOPIC_PROMPTS = [
  'The Zodiac Killer: Why the Case Remains Unsolved',
  "Warren Buffett's 5 Rules Nobody Talks About",
  'What Happens Inside a Black Hole',
  '10 Psychological Tricks Used in Marketing',
  'The Night Tesla Changed the World',
]

function TopicForm() {
  const router = useRouter()
  const params = useSearchParams()
  const format = params.get('format') ?? 'short'
  const prefilledTopic = params.get('topic') ?? ''

  const [topic, setTopic] = useState(prefilledTopic)
  const [channelId, setChannelId] = useState(CHANNELS[0]?.id ?? '')
  const [language, setLanguage] = useState('en')

  const selectedChannel = CHANNELS.find(c => c.id === channelId)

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
        <h1 className="text-sm font-semibold text-[var(--color-text)]">New Video — Topic</h1>
      </div>

      <div className="flex flex-col items-center px-6 py-10">
        <div className="w-full max-w-2xl space-y-6">

          {/* Channel selector */}
          <div>
            <label className="block text-sm font-medium text-[var(--color-text)] mb-2">
              Channel
            </label>
            <div className="flex gap-2 flex-wrap">
              {CHANNELS.filter(c => c.status !== 'archived').map(ch => (
                <button
                  key={ch.id}
                  onClick={() => setChannelId(ch.id)}
                  className={cn(
                    'flex items-center gap-2 h-9 px-3 rounded-[var(--radius-md)] border text-sm transition-colors duration-[120ms]',
                    channelId === ch.id
                      ? 'border-[var(--color-accent)] bg-[var(--color-accent)] bg-opacity-10 text-[var(--color-text)] font-medium'
                      : 'border-[var(--color-border)] bg-[var(--color-surface-raised)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-input)]'
                  )}
                >
                  {ch.name}
                  <span className="text-xs text-[var(--color-text-muted)]">{ch.niche.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Topic textarea */}
          <div>
            <label className="block text-sm font-medium text-[var(--color-text)] mb-2">
              Topic or prompt
            </label>
            <textarea
              value={topic}
              onChange={e => setTopic(e.target.value)}
              placeholder={`What's this video about? Be specific.\ne.g. "The 3 habits Warren Buffett uses every morning and why"`}
              rows={4}
              className="w-full rounded-[var(--radius-md)] border border-[var(--color-border-input)] bg-[var(--color-surface-raised)] px-3 py-2.5 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] resize-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:border-[var(--color-accent)] transition-colors"
              autoFocus
            />
            <p className="text-xs text-[var(--color-text-muted)] mt-1.5">
              {topic.length}/400 · More detail = better script
            </p>
          </div>

          {/* Quick prompts */}
          {selectedChannel && (
            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <Lightbulb size={12} className="text-[var(--color-text-muted)]" />
                <span className="text-xs text-[var(--color-text-muted)]">Ideas for {selectedChannel.niche.label}</span>
              </div>
              <div className="flex flex-col gap-1.5">
                {TOPIC_PROMPTS.slice(0, 3).map(p => (
                  <button
                    key={p}
                    onClick={() => setTopic(p)}
                    className="text-left text-xs text-[var(--color-text-secondary)] px-2.5 py-1.5 rounded-[var(--radius-sm)] bg-[var(--color-surface-raised)] border border-[var(--color-border)] hover:border-[var(--color-border-input)] hover:text-[var(--color-text)] transition-colors duration-[120ms]"
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Language */}
          <div>
            <label className="block text-sm font-medium text-[var(--color-text)] mb-2">
              Language
            </label>
            <select
              value={language}
              onChange={e => setLanguage(e.target.value)}
              className="h-9 rounded-[var(--radius-md)] border border-[var(--color-border-input)] bg-[var(--color-surface-raised)] px-3 text-sm text-[var(--color-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            >
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="de">German</option>
              <option value="pt">Portuguese</option>
              <option value="ar">Arabic</option>
            </select>
          </div>

          <div className="flex justify-end pt-2">
            <Button
              variant="primary"
              size="md"
              disabled={topic.trim().length < 10}
              onClick={() => router.push(`/video/new/settings?format=${format}&channel=${channelId}&topic=${encodeURIComponent(topic)}`)}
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

export default function TopicPage() {
  return (
    <Suspense>
      <TopicForm />
    </Suspense>
  )
}
