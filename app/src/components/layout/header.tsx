import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

interface HeaderProps {
  title?: string
  actions?: React.ReactNode
}

export function Header({ title, actions }: HeaderProps) {
  return (
    <header
      style={{ height: 'var(--header-height)' }}
      className="fixed top-0 right-0 left-[var(--sidebar-width)] flex items-center justify-between px-6 z-10 bg-[rgba(8,13,26,0.50)] backdrop-blur-xl border-b border-[rgba(255,255,255,0.06)]"
    >
      <h1 className="text-[13px] font-medium text-[var(--color-text-secondary)]">
        {title}
      </h1>
      <div className="flex items-center gap-1.5">
        {actions}
        <Button variant="primary" size="sm" asChild>
          <Link href="/video/new">
            <Plus size={13} strokeWidth={2} />
            New video
          </Link>
        </Button>
      </div>
    </header>
  )
}
