/**
 * My Media Studio — Tailwind Config
 * All tokens wired from CSS custom properties.
 * Usage: bg-surface text-secondary border-border-input
 */
import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        ui:   ['Geist', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['Geist Mono', 'JetBrains Mono', 'Fira Code', 'monospace'],
      },
      fontSize: {
        xs:   ['11px', { lineHeight: '16px', letterSpacing: '0' }],
        sm:   ['13px', { lineHeight: '20px', letterSpacing: '0' }],
        base: ['14px', { lineHeight: '22px', letterSpacing: '0' }],
        md:   ['16px', { lineHeight: '24px', letterSpacing: '-0.01em' }],
        lg:   ['20px', { lineHeight: '28px', letterSpacing: '-0.02em' }],
        xl:   ['24px', { lineHeight: '32px', letterSpacing: '-0.02em' }],
        '2xl':['32px', { lineHeight: '40px', letterSpacing: '-0.03em' }],
        '3xl':['48px', { lineHeight: '56px', letterSpacing: '-0.04em' }],
      },
      colors: {
        bg:               'var(--color-bg)',
        surface:          'var(--color-surface)',
        'surface-raised': 'var(--color-surface-raised)',
        border:           'var(--color-border)',
        'border-input':   'var(--color-border-input)',
        text: {
          DEFAULT:   'var(--color-text)',
          secondary: 'var(--color-text-secondary)',
          muted:     'var(--color-text-muted)',
        },
        accent: {
          DEFAULT: 'var(--color-accent)',
          hover:   'var(--color-accent-hover)',
          on:      'var(--color-on-accent)',
        },
        danger: {
          DEFAULT: 'var(--color-danger)',
          surface: 'var(--color-danger-surface)',
        },
        success: {
          DEFAULT: 'var(--color-success)',
          surface: 'var(--color-success-surface)',
        },
        posting:  'var(--color-posting)',
        warning:  'var(--color-warning)',
        overlay:  'var(--color-overlay)',
      },
      spacing: {
        '1':  '4px',
        '2':  '8px',
        '3':  '12px',
        '4':  '16px',
        '5':  '20px',
        '6':  '24px',
        '8':  '32px',
        '10': '40px',
        '12': '48px',
        '16': '64px',
        '20': '80px',
        '24': '96px',
      },
      borderRadius: {
        sm:   'var(--radius-sm)',
        md:   'var(--radius-md)',
        lg:   'var(--radius-lg)',
        xl:   'var(--radius-xl)',
        full: 'var(--radius-full)',
      },
      boxShadow: {
        sm: 'var(--shadow-sm)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      transitionDuration: {
        fast:   '120ms',
        normal: '200ms',
        slow:   '320ms',
      },
      width: {
        sidebar: 'var(--sidebar-width)',
      },
      height: {
        header:     'var(--header-height)',
        'control-sm': 'var(--control-sm)',
        'control-md': 'var(--control-md)',
        'control-lg': 'var(--control-lg)',
        input:        'var(--input-height)',
      },
      maxWidth: {
        content: 'var(--content-max-width)',
      },
    },
  },
  plugins: [],
}

export default config
