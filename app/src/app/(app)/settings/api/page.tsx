import Link from 'next/link'
import { Plus, Copy, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Header } from '@/components/layout/header'

const SETTINGS_TABS = [
  { label: 'Profile',    href: '/settings' },
  { label: 'API Keys',   href: '/settings/api' },
  { label: 'Connections',href: '/settings/connections' },
  { label: 'AI Tools',   href: '/settings/ai-connector' },
  { label: 'Usage',      href: '/settings/usage' },
]

const API_KEYS = [
  { id: 'k1', name: 'Production key', prefix: 'mms_live_7x2k…', created: 'Dec 15, 2026', lastUsed: '2 hours ago' },
  { id: 'k2', name: 'Dev local',      prefix: 'mms_live_9zAb…', created: 'Dec 20, 2026', lastUsed: 'Dec 26, 2026' },
]

export default function APIKeysPage() {
  return (
    <>
      <Header title="Settings" />
      <div className="pt-[52px]">
        <div className="px-6 py-6 max-w-3xl">
          <div className="flex gap-1 border-b border-[var(--color-border)] mb-8">
            {SETTINGS_TABS.map(tab => (
              <Link key={tab.href} href={tab.href} className={`px-4 pb-3 text-sm font-medium transition-colors ${tab.href === '/settings/api' ? 'text-[var(--color-text)] border-b-2 border-[var(--color-accent)] -mb-px' : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]'}`}>
                {tab.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-[var(--color-text)]">API Keys</h2>
              <p className="text-xs text-[var(--color-text-muted)] mt-0.5">Use these to call My Media Studio from external tools or scripts.</p>
            </div>
            <Button variant="primary" size="sm">
              <Plus size={13} />
              Create key
            </Button>
          </div>

          <div className="space-y-2">
            {API_KEYS.map(key => (
              <div key={key.id} className="flex items-center justify-between p-4 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-lg)]">
                <div>
                  <p className="text-sm font-medium text-[var(--color-text)]">{key.name}</p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
                    <span className="font-mono">{key.prefix}</span> · Created {key.created} · Last used {key.lastUsed}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" aria-label="Copy key">
                    <Copy size={13} />
                  </Button>
                  <Button variant="ghost" size="sm" aria-label="Revoke key" className="text-[var(--color-danger)] hover:text-[var(--color-danger)]">
                    <Trash2 size={13} />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
