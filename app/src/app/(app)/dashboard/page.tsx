import Link from 'next/link'
import { Plus, Video, Calendar, TrendingUp, Zap, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Header } from '@/components/layout/header'
import { CHANNELS, VIDEOS, formatNumber, type Channel } from '@/lib/seed-data'

function ChannelCard({ channel }: { channel: Channel }) {
  const hasPost = channel.scheduledCount > 0
  const bothConnected = channel.youtubeConnected && channel.instagramConnected
  const noneConnected = !channel.youtubeConnected && !channel.instagramConnected

  return (
    <Link
      href={`/channels/${channel.id}/settings`}
      className="group relative flex flex-col glass rounded-[var(--radius-lg)] overflow-hidden hover:border-[rgba(56,189,248,0.30)] hover:-translate-y-0.5 transition-all duration-[250ms]"
    >
      {/* Air bar: 2px amber bar when post due today */}
      {hasPost && (
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#38BDF8] to-[#818CF8]" />
      )}

      <div className="p-5">
        {/* Top row */}
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-sm font-semibold text-[var(--color-text)] leading-tight">
              {channel.name}
            </h3>
            <span className="text-xs text-[var(--color-text-muted)] mt-0.5 block">
              {channel.niche.label}
            </span>
          </div>
          <Badge
            variant={channel.status === 'active' ? (channel.autopilotEnabled ? 'accent' : 'default') : 'default'}
            className={channel.status === 'paused' ? 'opacity-50' : ''}
          >
            {channel.autopilotEnabled && channel.status === 'active' ? 'Auto' : channel.status}
          </Badge>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 mt-4">
          <div>
            <p className="text-xs text-[var(--color-text-muted)]">Videos</p>
            <p className="text-sm font-medium text-[var(--color-text)] tabular">{channel.videoCount}</p>
          </div>
          <div>
            <p className="text-xs text-[var(--color-text-muted)]">Scheduled</p>
            <p className="text-sm font-medium text-[var(--color-text)] tabular">{channel.scheduledCount}</p>
          </div>
        </div>

        {/* Platform connection status */}
        <div className="flex items-center gap-1.5 mt-4 pt-4 border-t border-[var(--color-border)]">
          {noneConnected && (
            <span className="flex items-center gap-1 text-xs text-[var(--color-text-muted)]">
              <AlertCircle size={11} />
              No platforms connected
            </span>
          )}
          {channel.youtubeConnected && (
            <span className="text-xs text-[var(--color-text-secondary)] bg-[var(--color-surface-raised)] px-1.5 py-0.5 rounded-[var(--radius-sm)]">
              YouTube
            </span>
          )}
          {channel.instagramConnected && (
            <span className="text-xs text-[var(--color-text-secondary)] bg-[var(--color-surface-raised)] px-1.5 py-0.5 rounded-[var(--radius-sm)]">
              Instagram
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}

export default function DashboardPage() {
  const recentVideos = VIDEOS.slice(0, 5)
  const totalVideos = VIDEOS.length
  const readyVideos = VIDEOS.filter(v => v.status === 'ready').length
  const activeChannels = CHANNELS.filter(c => c.status === 'active').length

  return (
    <>
      <Header
        title="Dashboard"
        actions={
          <Button variant="secondary" size="sm" asChild>
            <Link href="/channels/new">
              <Plus size={14} />
              New channel
            </Link>
          </Button>
        }
      />

      <div className="pt-[52px]">
        <div className="px-6 py-6 max-w-[var(--content-max-width)]">

          {/* Quick stats */}
          <div className="grid grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Channels', value: CHANNELS.length,  icon: Zap,         sub: `${activeChannels} active` },
              { label: 'Videos made', value: totalVideos,   icon: Video,       sub: `${readyVideos} ready` },
              { label: 'Scheduled', value: CHANNELS.reduce((s, c) => s + c.scheduledCount, 0), icon: Calendar, sub: 'this week' },
              { label: 'Autopilot', value: CHANNELS.filter(c => c.autopilotEnabled).length, icon: TrendingUp, sub: 'channels running' },
            ].map((stat) => {
              const Icon = stat.icon
              return (
                <div key={stat.label} className="glass rounded-[var(--radius-lg)] p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-[var(--color-text-muted)]">{stat.label}</span>
                    <Icon size={13} className="text-[var(--color-text-muted)]" />
                  </div>
                  <p className="text-2xl font-semibold text-[var(--color-text)] tabular">{stat.value}</p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{stat.sub}</p>
                </div>
              )
            })}
          </div>

          {/* Channels */}
          <section className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-[var(--color-text)]">Channels</h2>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/channels/new">
                  <Plus size={13} />
                  Add channel
                </Link>
              </Button>
            </div>

            {CHANNELS.length === 0 ? (
              <div className="border border-dashed border-[var(--color-border)] rounded-[var(--radius-lg)] p-12 flex flex-col items-center gap-3">
                <p className="text-sm text-[var(--color-text-muted)]">No channels yet</p>
                <Button variant="primary" size="sm" asChild>
                  <Link href="/channels/new">Create your first channel</Link>
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-4">
                {CHANNELS.map(ch => <ChannelCard key={ch.id} channel={ch} />)}
                <Link
                  href="/channels/new"
                  className="flex flex-col items-center justify-center gap-2 border border-dashed border-[var(--color-border)] rounded-[var(--radius-lg)] p-5 text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)] hover:border-[var(--color-border-input)] transition-colors duration-[200ms] min-h-[140px]"
                >
                  <Plus size={20} />
                  <span className="text-sm">New channel</span>
                </Link>
              </div>
            )}
          </section>

          {/* Recent videos */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-[var(--color-text)]">Recent videos</h2>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/video/new">
                  <Plus size={13} />
                  Make video
                </Link>
              </Button>
            </div>

            {recentVideos.length === 0 ? (
              <div className="border border-dashed border-[var(--color-border)] rounded-[var(--radius-lg)] p-8 text-center">
                <p className="text-sm text-[var(--color-text-muted)]">No videos yet. Make your first.</p>
              </div>
            ) : (
              <div className="glass rounded-[var(--radius-lg)] overflow-hidden">
                {recentVideos.map((video, i) => {
                  const channel = CHANNELS.find(c => c.id === video.channelId)
                  const statusColor: Record<string, 'success' | 'warning' | 'danger' | 'default' | 'accent' | 'posting'> = {
                    ready: 'success',
                    generating_script: 'posting',
                    generating_images: 'posting',
                    generating_voice: 'posting',
                    generating_captions: 'posting',
                    assembling: 'posting',
                    failed: 'danger',
                    pending: 'default',
                  }
                  const statusLabel: Record<string, string> = {
                    ready: 'Ready',
                    generating_script: 'Scripting…',
                    generating_images: 'Scenes…',
                    generating_voice: 'Voice…',
                    generating_captions: 'Captions…',
                    assembling: 'Assembling…',
                    failed: 'Failed',
                    pending: 'Pending',
                  }

                  return (
                    <div
                      key={video.id}
                      className={`flex items-center gap-4 px-5 py-3.5 ${i < recentVideos.length - 1 ? 'border-b border-[var(--color-border)]' : ''}`}
                    >
                      {/* Thumbnail placeholder */}
                      <div className="w-14 h-8 rounded-[var(--radius-sm)] bg-[var(--color-surface-raised)] shrink-0 flex items-center justify-center">
                        <Video size={12} className="text-[var(--color-text-muted)]" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-[var(--color-text)] truncate">{video.topic}</p>
                        <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{channel?.name} · {video.format.replace('_', ' ')}</p>
                      </div>

                      <Badge variant={statusColor[video.status] ?? 'default'}>
                        {statusLabel[video.status]}
                      </Badge>

                      {video.status === 'ready' && (
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/video/${video.id}`}>View</Link>
                        </Button>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </section>
        </div>
      </div>
    </>
  )
}
