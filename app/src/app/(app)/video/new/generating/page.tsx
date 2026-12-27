'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Check, AlertCircle, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const STEPS = [
  { id: 'script',    label: 'Writing script',         duration: 4000 },
  { id: 'images',    label: 'Generating scenes',       duration: 8000 },
  { id: 'voice',     label: 'Recording voiceover',     duration: 5000 },
  { id: 'captions',  label: 'Syncing captions',        duration: 3000 },
  { id: 'assemble',  label: 'Assembling video',        duration: 4000 },
]

type StepStatus = 'pending' | 'active' | 'done' | 'error'

function GeneratingPage() {
  const router = useRouter()
  const params = useSearchParams()
  const topic  = params.get('topic') ?? 'Your video'

  const [stepStatuses, setStepStatuses] = useState<StepStatus[]>(
    STEPS.map((_, i) => i === 0 ? 'active' : 'pending')
  )
  const [failed, setFailed] = useState(false)

  const activeIndex = stepStatuses.findIndex(s => s === 'active')
  const doneCount   = stepStatuses.filter(s => s === 'done').length
  const progress    = (doneCount / STEPS.length) * 100

  useEffect(() => {
    if (failed) return

    const idx = stepStatuses.findIndex(s => s === 'active')
    if (idx === -1) return

    const timer = setTimeout(() => {
      setStepStatuses(prev => {
        const next = [...prev]
        next[idx] = 'done'
        if (idx + 1 < STEPS.length) next[idx + 1] = 'active'
        return next
      })
    }, STEPS[idx].duration)

    return () => clearTimeout(timer)
  }, [stepStatuses, failed])

  const allDone = stepStatuses.every(s => s === 'done')

  useEffect(() => {
    if (allDone) {
      const t = setTimeout(() => router.push('/video/vid1'), 1200)
      return () => clearTimeout(t)
    }
  }, [allDone, router])

  return (
    <div className="pt-[52px] min-h-[calc(100vh-52px)] flex flex-col">
      {/* Header */}
      <div className="fixed top-0 left-[var(--sidebar-width)] right-0 h-[52px] flex items-center px-6 bg-[var(--color-bg)] border-b border-[var(--color-border)] z-10">
        <h1 className="text-sm font-semibold text-[var(--color-text)]">Generating video</h1>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-10">
        <div className="w-full max-w-md">

          {/* Topic */}
          <p className="text-xs text-[var(--color-text-muted)] text-center mb-1">Topic</p>
          <p className="text-sm font-medium text-[var(--color-text)] text-center mb-8 leading-snug">{topic}</p>

          {/* Progress bar */}
          <div className="h-1 bg-[var(--color-surface-raised)] rounded-full mb-8 overflow-hidden">
            <div
              className="h-full bg-[var(--color-accent)] rounded-full transition-all duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ width: `${allDone ? 100 : progress}%` }}
            />
          </div>

          {/* Steps */}
          <div className="space-y-3">
            {STEPS.map((step, i) => {
              const status = stepStatuses[i]
              return (
                <div
                  key={step.id}
                  className={cn(
                    'flex items-center gap-3 p-3.5 rounded-[var(--radius-md)] border transition-all duration-[200ms]',
                    status === 'active' ? 'border-[var(--color-accent)] bg-[var(--color-accent)] bg-opacity-[0.06]' :
                    status === 'done'   ? 'border-[var(--color-border)] bg-[var(--color-surface)]' :
                    status === 'error'  ? 'border-[var(--color-danger)] bg-[var(--color-danger-surface)]' :
                                         'border-[var(--color-border)] bg-transparent opacity-50'
                  )}
                >
                  {/* Status icon */}
                  <div className={cn(
                    'w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors',
                    status === 'done'   ? 'bg-[var(--color-success)]' :
                    status === 'active' ? 'bg-[var(--color-accent)]' :
                    status === 'error'  ? 'bg-[var(--color-danger)]' :
                                         'bg-[var(--color-surface-raised)]'
                  )}>
                    {status === 'done'  && <Check size={11} strokeWidth={3} className="text-[var(--color-bg)]" />}
                    {status === 'error' && <AlertCircle size={11} className="text-white" />}
                    {status === 'active' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-[var(--color-on-accent)] animate-pulse" />
                    )}
                    {status === 'pending' && (
                      <div className="w-2 h-2 rounded-full bg-[var(--color-border-input)]" />
                    )}
                  </div>

                  <span className={cn(
                    'text-sm transition-colors',
                    status === 'active'  ? 'text-[var(--color-text)] font-medium' :
                    status === 'done'    ? 'text-[var(--color-text-secondary)]' :
                    status === 'error'   ? 'text-[var(--color-danger)]' :
                                          'text-[var(--color-text-muted)]'
                  )}>
                    {step.label}
                  </span>

                  {status === 'active' && (
                    <span className="ml-auto text-xs text-[var(--color-text-muted)]">
                      {step.id === 'images' ? 'Processing scenes…' : 'Working…'}
                    </span>
                  )}
                  {status === 'done' && (
                    <span className="ml-auto text-xs text-[var(--color-text-muted)]">Done</span>
                  )}
                </div>
              )
            })}
          </div>

          {/* Error state */}
          {failed && (
            <div className="mt-6 p-4 bg-[var(--color-danger-surface)] border border-[var(--color-danger)] border-opacity-30 rounded-[var(--radius-md)]">
              <p className="text-sm text-[var(--color-danger)] font-medium mb-1">Generation failed</p>
              <p className="text-xs text-[var(--color-text-secondary)] mb-3">
                Scene generation timed out. Your topic and settings are saved.
              </p>
              <Button variant="secondary" size="sm">
                <RefreshCw size={13} />
                Retry with same settings
              </Button>
            </div>
          )}

          {allDone && !failed && (
            <div className="mt-6 text-center">
              <p className="text-sm text-[var(--color-success)] font-medium">Video ready — opening preview…</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function GeneratingRoute() {
  return (
    <Suspense>
      <GeneratingPage />
    </Suspense>
  )
}
