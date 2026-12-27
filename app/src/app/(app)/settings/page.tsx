import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Header } from '@/components/layout/header'
import { Separator } from '@/components/ui/separator'

const SETTINGS_TABS = [
  { label: 'Profile',    href: '/settings' },
  { label: 'API Keys',   href: '/settings/api' },
  { label: 'Connections',href: '/settings/connections' },
  { label: 'AI Tools',   href: '/settings/ai-connector' },
  { label: 'Usage',      href: '/settings/usage' },
]

function SettingsLayout({ activeTab, children }: { activeTab: string; children: React.ReactNode }) {
  return (
    <>
      <Header title="Settings" />
      <div className="pt-[52px]">
        <div className="px-6 py-6 max-w-3xl">
          {/* Tabs */}
          <div className="flex gap-1 border-b border-[var(--color-border)] mb-8">
            {SETTINGS_TABS.map(tab => (
              <Link
                key={tab.href}
                href={tab.href}
                className={`px-4 pb-3 text-sm font-medium transition-colors ${
                  tab.href === activeTab
                    ? 'text-[var(--color-text)] border-b-2 border-[var(--color-accent)] -mb-px'
                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]'
                }`}
              >
                {tab.label}
              </Link>
            ))}
          </div>
          {children}
        </div>
      </div>
    </>
  )
}

export default function ProfileSettingsPage() {
  return (
    <SettingsLayout activeTab="/settings">
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[var(--color-text)] mb-2">First name</label>
            <Input defaultValue="Nizamudeen" />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--color-text)] mb-2">Last name</label>
            <Input defaultValue="Abdulkharim" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-[var(--color-text)] mb-2">Email</label>
          <Input type="email" defaultValue="nabdulkharim@gmail.com" />
        </div>
        <div>
          <label className="block text-sm font-medium text-[var(--color-text)] mb-2">Timezone</label>
          <select className="w-full h-9 rounded-[var(--radius-md)] border border-[var(--color-border-input)] bg-[var(--color-surface-raised)] px-3 text-sm text-[var(--color-text)] focus-visible:outline-none">
            <option>UTC+00:00 — London</option>
            <option>UTC+05:30 — Kolkata</option>
            <option>UTC-05:00 — New York</option>
            <option>UTC-08:00 — Los Angeles</option>
          </select>
        </div>

        <Separator />

        <div>
          <label className="block text-sm font-medium text-[var(--color-text)] mb-2">New password</label>
          <Input type="password" placeholder="Leave blank to keep current" />
        </div>

        <div className="flex justify-end">
          <Button variant="primary" size="md">Save changes</Button>
        </div>
      </div>
    </SettingsLayout>
  )
}
