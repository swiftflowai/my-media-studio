import { Header } from '@/components/layout/header'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Calendar, Trash2 } from 'lucide-react'

export const instant = false

export default async function PostDetailPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <>
      <Header title="Scheduled post" />
      <div className="pt-[52px] px-6 py-6 max-w-2xl">
        <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-lg)] p-5">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-[var(--color-text)]">The Zodiac Killer: Why the Case Remains Unsolved</h2>
              <p className="text-xs text-[var(--color-text-muted)] mt-0.5">CrimeVault · YouTube + Instagram</p>
            </div>
            <Badge variant="warning">Pending</Badge>
          </div>
          <div className="flex items-center gap-2 text-xs text-[var(--color-text-muted)] mb-6">
            <Calendar size={12} />
            Scheduled for Tue, Dec 30, 2026 at 9:00 AM UTC
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm">Edit</Button>
            <Button variant="primary" size="sm">Post now</Button>
            <Button variant="danger" size="sm">
              <Trash2 size={13} />
              Delete
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
