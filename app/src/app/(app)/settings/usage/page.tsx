import Link from 'next/link'
import { Header } from '@/components/layout/header'

const SETTINGS_TABS = [
  { label: 'Profile',    href: '/settings' },
  { label: 'API Keys',   href: '/settings/api' },
  { label: 'Connections',href: '/settings/connections' },
  { label: 'AI Tools',   href: '/settings/ai-connector' },
  { label: 'Usage',      href: '/settings/usage' },
]

const USAGE_ITEMS = [
  { label: 'Videos generated', used: 17, total: 50,  unit: 'videos' },
  { label: 'AI images',        used: 240,total: 1000, unit: 'images' },
  { label: 'Voiceover minutes',used: 42, total: 120,  unit: 'min'    },
  { label: 'AI script tokens', used: 1.2,total: 5,    unit: 'M tok'  },
]

export default function UsagePage() {
  return (
    <>
      <Header title="Settings" />
      <div className="pt-[52px]">
        <div className="px-6 py-6 max-w-3xl">
          <div className="flex gap-1 border-b border-[var(--color-border)] mb-8">
            {SETTINGS_TABS.map(tab => (
              <Link key={tab.href} href={tab.href} className={`px-4 pb-3 text-sm font-medium transition-colors ${tab.href === '/settings/usage' ? 'text-[var(--color-text)] border-b-2 border-[var(--color-accent)] -mb-px' : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]'}`}>
                {tab.label}
              </Link>
            ))}
          </div>

          <div className="space-y-5">
            {USAGE_ITEMS.map(item => {
              const pct = Math.round((item.used / item.total) * 100)
              const warn = pct > 80
              return (
                <div key={item.label}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm text-[var(--color-text)]">{item.label}</span>
                    <span className="text-xs text-[var(--color-text-muted)] tabular">
                      {item.used} / {item.total} {item.unit}
                    </span>
                  </div>
                  <div className="h-1.5 bg-[var(--color-surface-raised)] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: warn ? 'var(--color-warning)' : 'var(--color-accent)',
                      }}
                    />
                  </div>
                  <p className="text-xs text-[var(--color-text-muted)] mt-1">{pct}% used · Resets in 4 days</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </>
  )
}
