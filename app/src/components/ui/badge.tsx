import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-[var(--radius-full)] px-2.5 py-0.5 text-xs font-medium tabular-nums',
  {
    variants: {
      variant: {
        default:  'bg-[rgba(255,255,255,0.08)] text-[var(--color-text-secondary)] border border-[rgba(255,255,255,0.12)]',
        accent:   'bg-[rgba(56,189,248,0.12)] text-[var(--color-accent)] border border-[rgba(56,189,248,0.20)]',
        success:  'bg-[rgba(52,211,153,0.12)] text-[var(--color-success)] border border-[rgba(52,211,153,0.20)]',
        danger:   'bg-[rgba(251,113,133,0.12)] text-[var(--color-danger)] border border-[rgba(251,113,133,0.20)]',
        posting:  'bg-[rgba(129,140,248,0.12)] text-[var(--color-posting)] border border-[rgba(129,140,248,0.20)]',
        warning:  'bg-[rgba(251,191,36,0.12)] text-[var(--color-warning)] border border-[rgba(251,191,36,0.20)]',
      },
    },
    defaultVariants: { variant: 'default' },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
