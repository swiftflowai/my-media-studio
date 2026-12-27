import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Header } from '@/components/layout/header'
import { getChannel, NICHES, VOICES } from '@/lib/seed-data'

export const instant = false

export default async function ChannelSettingsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const channel = getChannel(id)
  if (!channel) notFound()

  return (
    <>
      <Header
        title={`${channel.name} — Settings`}
        actions={
          <Button variant="primary" size="sm">Save changes</Button>
        }
      />

      <div className="pt-[52px]">
        <div className="px-6 py-6 max-w-2xl">
          <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors mb-6">
            <ChevronLeft size={14} />
            Dashboard
          </Link>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-[var(--color-text)] mb-2">Channel name</label>
              <Input defaultValue={channel.name} />
            </div>

            <div>
              <label className="block text-sm font-medium text-[var(--color-text)] mb-2">Status</label>
              <div className="flex gap-2">
                {(['active', 'paused'] as const).map(s => (
                  <button
                    key={s}
                    className={`h-9 px-4 rounded-[var(--radius-md)] border text-sm capitalize transition-colors ${
                      channel.status === s
                        ? 'border-[var(--color-accent)] bg-[var(--color-accent)] bg-opacity-10 text-[var(--color-text)] font-medium'
                        : 'border-[var(--color-border)] bg-[var(--color-surface-raised)] text-[var(--color-text-secondary)]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[var(--color-text)] mb-2">Niche</label>
              <p className="text-xs text-[var(--color-text-muted)] mb-2">Current: <Badge variant="default">{channel.niche.label}</Badge></p>
            </div>

            {/* Danger zone */}
            <div className="border border-[var(--color-danger)] border-opacity-30 bg-[var(--color-danger-surface)] rounded-[var(--radius-lg)] p-4 mt-10">
              <h3 className="text-sm font-semibold text-[var(--color-danger)] mb-1">Delete channel</h3>
              <p className="text-xs text-[var(--color-text-secondary)] mb-3">
                This removes all videos, settings and social connections for {channel.name}. It cannot be undone.
              </p>
              <Button variant="danger" size="sm">Delete channel</Button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
