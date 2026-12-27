'use client'

import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all duration-[200ms] ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)] disabled:pointer-events-none disabled:opacity-40 select-none',
  {
    variants: {
      variant: {
        primary:   'bg-gradient-to-br from-[#38BDF8] to-[#818CF8] text-[var(--color-on-accent)] font-semibold shadow-[0_4px_20px_rgba(56,189,248,0.3),inset_0_1px_0_rgba(255,255,255,0.3)] hover:shadow-[0_8px_32px_rgba(56,189,248,0.45),inset_0_1px_0_rgba(255,255,255,0.3)] hover:-translate-y-px',
        secondary: 'bg-[rgba(255,255,255,0.08)] text-[var(--color-text)] border border-[rgba(255,255,255,0.18)] backdrop-blur-sm hover:bg-[rgba(255,255,255,0.14)] hover:border-[rgba(255,255,255,0.30)]',
        ghost:     'text-[var(--color-text-secondary)] hover:text-[var(--color-text)] hover:bg-[rgba(255,255,255,0.08)]',
        danger:    'bg-[rgba(251,113,133,0.12)] text-[var(--color-danger)] border border-[rgba(251,113,133,0.25)] hover:bg-[rgba(251,113,133,0.20)] hover:border-[rgba(251,113,133,0.40)]',
      },
      size: {
        sm: 'h-8 px-3.5 text-xs rounded-[var(--radius-full)]',
        md: 'h-9 px-5 text-sm rounded-[var(--radius-full)]',
        lg: 'h-11 px-6 text-base rounded-[var(--radius-full)]',
      },
    },
    defaultVariants: {
      variant: 'secondary',
      size: 'md',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  loading?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, loading, children, disabled, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={disabled || loading}
        aria-busy={loading}
        {...props}
      >
        {loading ? (
          <>
            <span className="inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden />
            <span>{children}</span>
          </>
        ) : children}
      </Comp>
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
