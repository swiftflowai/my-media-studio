import { notFound } from 'next/navigation'
import { Download, Calendar, Share2, RotateCcw, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Header } from '@/components/layout/header'
import { VIDEOS, CHANNELS } from '@/lib/seed-data'

export const instant = false

export default async function VideoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const video = VIDEOS.find(v => v.id === id)
  if (!video) notFound()

  const channel = CHANNELS.find(c => c.id === video.channelId)

  const scenes = Array.from({ length: 5 }, (_, i) => ({
    id: `scene-${i + 1}`,
    index: i + 1,
    description: [
      'Opening hook — dramatic reveal',
      'Context and background',
      'Rising tension / key detail',
      'Climax moment',
      'Resolution and call to action',
    ][i],
  }))

  return (
    <>
      <Header
        title={video.topic}
        actions={
          <>
            <Button variant="ghost" size="sm">
              <Share2 size={13} />
              Share
            </Button>
            <Button variant="ghost" size="sm">
              <Download size={13} />
              Download
            </Button>
            <Button variant="primary" size="sm">
              <Calendar size={13} />
              Schedule
            </Button>
          </>
        }
      />

      <div className="pt-[52px]">
        <div className="grid grid-cols-[1fr_320px] h-[calc(100vh-52px)]">

          {/* Main — video player */}
          <div className="flex flex-col items-center justify-center bg-[var(--color-bg)] p-8">
            {/* Video player placeholder */}
            <div className="relative w-full max-w-xs aspect-[9/16] bg-[var(--color-surface)] rounded-[var(--radius-lg)] border border-[var(--color-border)] flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                <button className="w-14 h-14 rounded-full bg-[var(--color-accent)] bg-opacity-90 flex items-center justify-center hover:bg-opacity-100 transition-opacity">
                  <Play size={22} className="text-[var(--color-on-accent)] ml-1" />
                </button>
                <div className="text-center px-6">
                  <p className="text-xs text-[var(--color-text-muted)]">
                    {video.durationSeconds ? `${video.durationSeconds}s` : '—'}
                  </p>
                </div>
              </div>

              {/* Fake waveform at bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-10 flex items-end justify-center gap-px px-4 pb-2">
                {Array.from({ length: 32 }, (_, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-[var(--color-border-input)] rounded-full"
                    style={{ height: `${Math.random() * 60 + 20}%` }}
                  />
                ))}
              </div>
            </div>

            {/* Playback controls */}
            <div className="flex items-center gap-4 mt-5">
              <div className="flex items-center gap-2">
                <div className="h-1 w-48 bg-[var(--color-surface-raised)] rounded-full">
                  <div className="h-1 w-16 bg-[var(--color-accent)] rounded-full" />
                </div>
                <span className="text-xs text-[var(--color-text-muted)] tabular">0:23 / 1:08</span>
              </div>
            </div>
          </div>

          {/* Sidebar — scene list + metadata */}
          <div className="border-l border-[var(--color-border)] bg-[var(--color-surface)] flex flex-col overflow-hidden">
            {/* Meta */}
            <div className="p-4 border-b border-[var(--color-border)]">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="success">Ready</Badge>
                <span className="text-xs text-[var(--color-text-muted)]">{channel?.name}</span>
              </div>
              <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed line-clamp-3">{video.topic}</p>
            </div>

            {/* Scenes */}
            <div className="flex-1 overflow-y-auto">
              <div className="p-3">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-medium text-[var(--color-text-secondary)]">Scenes</p>
                  <span className="text-xs text-[var(--color-text-muted)]">{scenes.length} scenes</span>
                </div>
                <div className="space-y-2">
                  {scenes.map(scene => (
                    <div
                      key={scene.id}
                      className="group flex gap-2.5 p-2.5 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] hover:border-[var(--color-border-input)] cursor-pointer transition-colors"
                    >
                      {/* Scene thumbnail placeholder */}
                      <div className="w-12 h-8 rounded-[var(--radius-sm)] bg-[var(--color-border)] shrink-0 flex items-center justify-center">
                        <span className="text-xs text-[var(--color-text-muted)]">{scene.index}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-[var(--color-text-secondary)] leading-tight line-clamp-2">
                          {scene.description}
                        </p>
                      </div>
                      <button className="opacity-0 group-hover:opacity-100 transition-opacity text-[var(--color-text-muted)] hover:text-[var(--color-accent)]">
                        <RotateCcw size={11} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer actions */}
            <div className="p-3 border-t border-[var(--color-border)] space-y-2">
              <Button variant="primary" size="md" className="w-full">
                <Calendar size={13} />
                Schedule to channels
              </Button>
              <Button variant="secondary" size="md" className="w-full">
                <Download size={13} />
                Download MP4
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
