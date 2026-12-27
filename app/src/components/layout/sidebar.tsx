'use client'

import { useRef, useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Logo3D } from '@/components/ui/logo-3d'

// ── Custom SVG icons with animated class hooks ───────────────

function IconOverview({ active }: { active: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className={active ? 'text-[var(--color-text)]' : 'text-[var(--color-text-muted)]'}>
      <rect x="1.5" y="1.5" width="6" height="6" rx="1.5" fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.2">
        {active && <animate attributeName="opacity" values="0;1" dur="0.3s" fill="freeze" />}
      </rect>
      <rect x="10.5" y="1.5" width="6" height="6" rx="1.5" fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.2" opacity={active ? 0.7 : 1}>
        {active && <animate attributeName="opacity" values="0;0.7" dur="0.3s" begin="0.08s" fill="freeze" />}
      </rect>
      <rect x="1.5" y="10.5" width="6" height="6" rx="1.5" fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.2" opacity={active ? 0.7 : 1}>
        {active && <animate attributeName="opacity" values="0;0.7" dur="0.3s" begin="0.12s" fill="freeze" />}
      </rect>
      <rect x="10.5" y="10.5" width="6" height="6" rx="1.5" fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.2" opacity={active ? 0.5 : 1}>
        {active && <animate attributeName="opacity" values="0;0.5" dur="0.3s" begin="0.16s" fill="freeze" />}
      </rect>
    </svg>
  )
}

function IconClapperboard({ active }: { active: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className={active ? 'text-[var(--color-text)]' : 'text-[var(--color-text-muted)]'}>
      <rect x="2" y="4" width="14" height="12" rx="2" stroke="currentColor" strokeWidth="1.2" fill={active ? 'rgba(255,255,255,0.08)' : 'none'} />
      <path d="M2 8h14" stroke="currentColor" strokeWidth="1.2" />
      <path d="M5 4l2 4M9 4l2 4M13 4l2 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        {active && <animate attributeName="stroke-dasharray" values="0 20;20 0" dur="0.4s" fill="freeze" />}
      </path>
    </svg>
  )
}

function IconCompass({ active }: { active: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className={active ? 'text-[var(--color-text)]' : 'text-[var(--color-text-muted)]'}>
      <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.2" />
      <path d="M11.5 6.5l-1.2 3.8-3.8 1.2 1.2-3.8z" fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round">
        {active && (
          <animateTransform attributeName="transform" type="rotate" from="0 9 9" to="360 9 9" dur="0.6s" fill="freeze" calcMode="spline" keySplines="0.16 1 0.3 1" />
        )}
      </path>
    </svg>
  )
}

function IconFlame({ active }: { active: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className={active ? 'text-[var(--color-text)]' : 'text-[var(--color-text-muted)]'}>
      <path d="M9 2c0 3-3 4.5-3 7.5a3.5 3.5 0 007 0c0-2-1.5-3-1.5-5C11.5 3.5 9 2 9 2z" fill={active ? 'rgba(255,255,255,0.1)' : 'none'} stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 16c-1.1 0-2-.7-2-1.8 0-1.2 2-2.7 2-2.7s2 1.5 2 2.7c0 1.1-.9 1.8-2 1.8z" fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.1">
        {active && <animate attributeName="opacity" values="0.4;1;0.7;1" dur="0.6s" fill="freeze" />}
      </path>
    </svg>
  )
}

function IconCalendarClock({ active }: { active: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className={active ? 'text-[var(--color-text)]' : 'text-[var(--color-text-muted)]'}>
      <rect x="2" y="3.5" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="1.2" fill={active ? 'rgba(255,255,255,0.08)' : 'none'} />
      <path d="M5 2v2.5M10 2v2.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M2 7.5h11" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="13.5" cy="13" r="3.5" stroke="currentColor" strokeWidth="1.2" fill="var(--color-bg)" />
      <path d="M13.5 11.5v1.5l1 1" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
        {active && (
          <animateTransform attributeName="transform" type="rotate" from="0 13.5 13" to="360 13.5 13" dur="0.5s" fill="freeze" calcMode="spline" keySplines="0.34 1.56 0.64 1" />
        )}
      </path>
    </svg>
  )
}

function IconSliders({ active }: { active: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className={active ? 'text-[var(--color-text)]' : 'text-[var(--color-text-muted)]'}>
      <line x1="2.5" y1="5" x2="15.5" y2="5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="2.5" y1="9" x2="15.5" y2="9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="2.5" y1="13" x2="15.5" y2="13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx={active ? '10' : '6'} cy="5" r="1.5" fill="var(--color-bg)" stroke="currentColor" strokeWidth="1.2">
        {active && <animate attributeName="cx" values="6;10" dur="0.35s" fill="freeze" calcMode="spline" keySplines="0.34 1.56 0.64 1" />}
      </circle>
      <circle cx={active ? '6' : '11'} cy="9" r="1.5" fill="var(--color-bg)" stroke="currentColor" strokeWidth="1.2">
        {active && <animate attributeName="cx" values="11;6" dur="0.35s" fill="freeze" begin="0.06s" calcMode="spline" keySplines="0.34 1.56 0.64 1" />}
      </circle>
      <circle cx={active ? '12' : '7.5'} cy="13" r="1.5" fill="var(--color-bg)" stroke="currentColor" strokeWidth="1.2">
        {active && <animate attributeName="cx" values="7.5;12" dur="0.35s" fill="freeze" begin="0.12s" calcMode="spline" keySplines="0.34 1.56 0.64 1" />}
      </circle>
    </svg>
  )
}

// ── 3D Logo mark — glass cube with play/media symbol ─────────

function LogoMark({ size = 30 }: { size?: number }) {
  const id = `logo-${size}`
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        {/* Main face gradient — top-left light source */}
        <linearGradient id={`${id}-face`} x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A5D8FF" />
          <stop offset="35%" stopColor="#60B4F6" />
          <stop offset="70%" stopColor="#818CF8" />
          <stop offset="100%" stopColor="#6366F1" />
        </linearGradient>

        {/* Bottom/right edge — darker for 3D depth */}
        <linearGradient id={`${id}-edge-b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5B6DE8" />
          <stop offset="100%" stopColor="#3730A3" />
        </linearGradient>
        <linearGradient id={`${id}-edge-r`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#5B6DE8" />
          <stop offset="100%" stopColor="#4338CA" />
        </linearGradient>

        {/* Glass specular reflection */}
        <linearGradient id={`${id}-sheen`} x1="0" y1="0" x2="30" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="white" stopOpacity="0.55" />
          <stop offset="40%" stopColor="white" stopOpacity="0.12" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </linearGradient>

        {/* Inner shadow for depth */}
        <radialGradient id={`${id}-inner-shadow`} cx="0.7" cy="0.7" r="0.6">
          <stop offset="0%" stopColor="#1e1b4b" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0" />
        </radialGradient>

        {/* Drop shadow filter */}
        <filter id={`${id}-shadow`} x="-20%" y="-10%" width="140%" height="150%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#1e1b4b" floodOpacity="0.5" />
          <feDropShadow dx="0" dy="1" stdDeviation="1" floodColor="#6366F1" floodOpacity="0.2" />
        </filter>

        {/* Glow behind logo */}
        <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
          <feColorMatrix in="blur" type="matrix" values="0 0 0 0 0.22  0 0 0 0 0.47  0 0 0 0 0.97  0 0 0 0.3 0" />
        </filter>
      </defs>

      {/* Ambient glow */}
      <rect x="6" y="6" width="28" height="28" rx="8" filter={`url(#${id}-glow)`} fill="#60B4F6" />

      {/* 3D extrusion — bottom edge */}
      <path d="M8 36 C8 38.2 9.8 40 12 40 L32 40 C34.2 40 36.5 38.2 36.5 36 L36.5 12 C36.5 10.5 36 10 36 10 L36 32 C36 34.2 34.2 36 32 36 Z" fill={`url(#${id}-edge-b)`} opacity="0.7" />

      {/* 3D extrusion — right edge */}
      <path d="M36 10 C38.2 10 36.5 10.5 36.5 12 L36.5 36 C36.5 38 36 36 36 36 L36 10 Z" fill={`url(#${id}-edge-r)`} opacity="0.5" />

      {/* Main face with shadow filter */}
      <rect x="2" y="2" width="34" height="34" rx="9" fill={`url(#${id}-face)`} filter={`url(#${id}-shadow)`} />

      {/* Inner shadow overlay for curvature */}
      <rect x="2" y="2" width="34" height="34" rx="9" fill={`url(#${id}-inner-shadow)`} />

      {/* Glass specular reflection — top-left curved highlight */}
      <path d="M6 2 L28 2 C28 2 20 4 14 10 C8 16 6 24 6 24 L6 6 C6 3.8 6 2 6 2 Z" fill={`url(#${id}-sheen)`} opacity="0.7" />

      {/* Secondary specular — thin top edge highlight */}
      <rect x="6" y="3" width="22" height="1" rx="0.5" fill="white" opacity="0.35" />

      {/* Media icon — stylized play triangle with depth */}
      {/* Back shadow of play icon */}
      <path d="M15.5 12.5 L15.5 27.5 L28.5 20 Z" fill="#1e1b4b" opacity="0.2" />

      {/* Play icon main face */}
      <path d="M15 12 L15 27 L28 19.5 Z" fill="white" opacity="0.95" />

      {/* Play icon inner shine */}
      <path d="M15 12 L15 19 L22 15 Z" fill="white" opacity="0.3" />

      {/* Small film strip notch marks — left side */}
      <rect x="3.5" y="8" width="2" height="1.5" rx="0.4" fill="white" opacity="0.15" />
      <rect x="3.5" y="12" width="2" height="1.5" rx="0.4" fill="white" opacity="0.12" />
      <rect x="3.5" y="16" width="2" height="1.5" rx="0.4" fill="white" opacity="0.10" />
      <rect x="3.5" y="20" width="2" height="1.5" rx="0.4" fill="white" opacity="0.08" />
    </svg>
  )
}

// ── Nav animation class map ─────────────────────────────────

const iconAnimClass: Record<string, string> = {
  '/dashboard':       'icon-anim-pop',
  '/video/new':       'icon-anim-rotate',
  '/faceless-finder':  'icon-anim-compass',
  '/trend-finder':    'icon-anim-flame',
  '/scheduler':       'icon-anim-clock',
  '/settings':        'icon-anim-sliders',
}

// ── Nav config ───────────────────────────────────────────────

const navItems = [
  { label: 'Overview',  href: '/dashboard',       Icon: IconOverview },
  { label: 'Create',    href: '/video/new',       Icon: IconClapperboard },
  { label: 'Discover',  href: '/faceless-finder',  Icon: IconCompass },
  { label: 'Trends',    href: '/trend-finder',    Icon: IconFlame },
  { label: 'Schedule',  href: '/scheduler',       Icon: IconCalendarClock },
]

// ── NavLink with animated icon ───────────────────────────────

function NavLink({ href, label, Icon }: { href: string; label: string; Icon: React.FC<{ active: boolean }> }) {
  const pathname = usePathname()
  const active = pathname === href || pathname.startsWith(href + '/')
  const prevActiveRef = useRef(active)
  const [justActivated, setJustActivated] = useState(false)

  useEffect(() => {
    if (active && !prevActiveRef.current) {
      setJustActivated(true)
      const timer = setTimeout(() => setJustActivated(false), 800)
      return () => clearTimeout(timer)
    }
    prevActiveRef.current = active
  }, [active])

  const animClass = justActivated ? iconAnimClass[href] || '' : ''

  return (
    <Link
      href={href}
      className={cn(
        'group relative flex items-center gap-3 h-[34px] px-2.5 rounded-[8px] text-[13px] transition-all duration-200',
        active
          ? 'nav-active-glow bg-[rgba(255,255,255,0.08)] text-[var(--color-text)] font-medium'
          : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)] hover:bg-[rgba(255,255,255,0.04)]'
      )}
    >
      {/* Left indicator bar */}
      {active && (
        <div className="nav-indicator absolute left-0 top-[6px] bottom-[6px] w-[2px] rounded-full bg-gradient-to-b from-[#38BDF8] to-[#818CF8]" />
      )}

      <span className={cn('relative', animClass, !active && 'nav-icon-hover')}>
        <Icon active={active} />
      </span>

      <span className="relative">{label}</span>

      {active && (
        <div className="nav-indicator ml-auto w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] shadow-[0_0_6px_rgba(56,189,248,0.6)]" />
      )}
    </Link>
  )
}

// ── Sidebar ──────────────────────────────────────────────────

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside
      style={{ width: 'var(--sidebar-width)' }}
      className="fixed left-0 top-0 bottom-0 flex flex-col z-20 bg-[rgba(8,13,26,0.65)] backdrop-blur-2xl border-r border-[rgba(255,255,255,0.06)]"
    >
      {/* Flowing edge glow */}
      <div className="sidebar-edge-glow" />

      {/* Brand */}
      <div className="flex items-center gap-3 px-3 h-[56px] shrink-0">
        <Logo3D size="sm" />
        <span className="text-[13px] font-semibold text-[var(--color-text)] tracking-[-0.01em]">
          Media Studio
        </span>
      </div>

      {/* Section label */}
      <div className="px-4 pt-4 pb-2">
        <span className="text-[10px] font-medium uppercase tracking-[0.08em] text-[var(--color-text-muted)]">
          Workspace
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 space-y-px overflow-y-auto">
        {navItems.map((item) => (
          <NavLink key={item.href} {...item} />
        ))}
      </nav>

      {/* Bottom */}
      <div className="px-2 py-3 border-t border-[rgba(255,255,255,0.06)]">
        <NavLink href="/settings" label="Settings" Icon={IconSliders} />

        {/* User */}
        <div className="flex items-center gap-2.5 px-2.5 mt-3 pt-3 border-t border-[rgba(255,255,255,0.06)]">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[rgba(56,189,248,0.3)] to-[rgba(129,140,248,0.3)] flex items-center justify-center text-[10px] font-medium text-[var(--color-text-secondary)]">
            N
          </div>
          <span className="text-[12px] text-[var(--color-text-muted)] truncate">nizamkharim</span>
        </div>
      </div>
    </aside>
  )
}
