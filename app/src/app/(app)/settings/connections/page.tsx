import Link from 'next/link'
import { Tv2, Camera, CheckCircle2, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Header } from '@/components/layout/header'
import { CHANNELS } from '@/lib/seed-data'

const SETTINGS_TABS = [
  { label: 'Profile',    href: '/settings' },
  { label: 'API Keys',   href: '/settings/api' },
  { label: 'Connections',href: '/settings/connections' },
  { label: 'AI Tools',   href: '/settings/ai-connector' },
  { label: 'Usage',      href: '/settings/usage' },
]

export default function ConnectionsPage() {
  return (
    <>
      <Header title="Settings" />
      <div className="pt-[52px]">
        <div className="px-6 py-6 max-w-3xl">
          <div className="flex gap-1 border-b border-[var(--color-border)] mb-8">
            {SETTINGS_TABS.map(tab => (
              <Link key={tab.href} href={tab.href} className={`px-4 pb-3 text-sm font-medium transition-colors ${tab.href === '/settings/connections' ? 'text-[var(--color-text)] border-b-2 border-[var(--color-accent)] -mb-px' : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]'}`}>
                {tab.label}
              </Link>
            ))}
          </div>

          <div className="space-y-6">
            {CHANNELS.map(ch => (
              <div key={ch.id} className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-lg)] overflow-hidden">
                <div className="px-4 py-3 border-b border-[var(--color-border)] bg-[var(--color-surface-raised)]">
                  <p className="text-sm font-semibold text-[var(--color-text)]">{ch.name}</p>
                  <p className="text-xs text-[var(--color-text-muted)]">{ch.niche.label}</p>
                </div>
                <div className="p-4 space-y-3">
                  {[
                    { id: 'youtube',   label: 'YouTube',   icon: Tv2,    connected: ch.youtubeConnected },
                    { id: 'instagram', label: 'Instagram', icon: Camera, connected: ch.instagramConnected },
                  ].map(platform => {
                    const Icon = platform.icon
                    return (
                      <div key={platform.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Icon size={18} className={platform.connected ? 'text-[var(--color-text-secondary)]' : 'text-[var(--color-text-muted)]'} />
                          <div>
                            <p className="text-sm text-[var(--color-text)]">{platform.label}</p>
                            {platform.connected ? (
                              <p className="text-xs text-[var(--color-success)] flex items-center gap-1">
                                <CheckCircle2 size={10} />
                                Connected
                              </p>
                            ) : (
                              <p className="text-xs text-[var(--color-text-muted)] flex items-center gap-1">
                                <AlertCircle size={10} />
                                Not connected
                              </p>
                            )}
                          </div>
                        </div>
                        <Button variant={platform.connected ? 'ghost' : 'secondary'} size="sm">
                          {platform.connected ? 'Disconnect' : 'Connect'}
                        </Button>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
