'use client'

const s = 100
const half = s / 2
const r = 20

const faceBase: React.CSSProperties = {
  position: 'absolute',
  width: s,
  height: s,
  borderRadius: r,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backfaceVisibility: 'visible',
}

const glowFilter = (id: string) => `
  <filter id="${id}" x="-20%" y="-20%" width="140%" height="140%">
    <feGaussianBlur in="SourceGraphic" stdDeviation="1" result="blur"/>
    <feColorMatrix in="blur" type="matrix" values="0 0 0 0 0.1 0 0 0 0 0.06 0 0 0 0 0.28 0 0 0 0.7 0"/>
    <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
`

// ── V1: Original outline, slight tilt ───────────────────────
function FramesV1() {
  const sz = s * 0.55
  return (
    <svg width={sz} height={sz} viewBox="0 0 36 36" fill="none">
      <defs dangerouslySetInnerHTML={{ __html: glowFilter('v1') }} />
      <rect x="8" y="6" width="20" height="14" rx="2.5" stroke="rgba(30,27,75,0.55)" strokeWidth="2" transform="rotate(-6 18 13)" filter="url(#v1)" />
      <rect x="6" y="12" width="24" height="16" rx="2.5" stroke="rgba(30,27,75,0.8)" strokeWidth="2.2" filter="url(#v1)" />
      <path d="M15 17L15 25L22 21Z" fill="none" stroke="rgba(30,27,75,0.6)" strokeWidth="1.8" strokeLinejoin="round" filter="url(#v1)" />
    </svg>
  )
}

// ── V2: Filled back frame, outline front, steeper angle ─────
function FramesV2() {
  const sz = s * 0.55
  return (
    <svg width={sz} height={sz} viewBox="0 0 36 36" fill="none">
      <defs dangerouslySetInnerHTML={{ __html: glowFilter('v2') }} />
      <rect x="8" y="5" width="20" height="14" rx="2.5" fill="rgba(30,27,75,0.25)" stroke="rgba(30,27,75,0.5)" strokeWidth="1.8" transform="rotate(-12 18 12)" filter="url(#v2)" />
      <rect x="6" y="13" width="24" height="16" rx="2.5" fill="none" stroke="rgba(30,27,75,0.8)" strokeWidth="2.2" filter="url(#v2)" />
      <path d="M15 18L15 26L22 22Z" fill="none" stroke="rgba(30,27,75,0.6)" strokeWidth="1.8" strokeLinejoin="round" filter="url(#v2)" />
    </svg>
  )
}

// ── V3: Both frames filled, white tinted, fan spread ────────
function FramesV3() {
  const sz = s * 0.55
  return (
    <svg width={sz} height={sz} viewBox="0 0 36 36" fill="none">
      <defs dangerouslySetInnerHTML={{ __html: glowFilter('v3') }} />
      {/* Back frame — tilted left */}
      <rect x="7" y="5" width="20" height="14" rx="2.5" fill="rgba(255,255,255,0.12)" stroke="rgba(30,27,75,0.5)" strokeWidth="1.6" transform="rotate(-10 17 12)" filter="url(#v3)" />
      {/* Front frame — filled */}
      <rect x="6" y="13" width="24" height="16" rx="2.5" fill="rgba(255,255,255,0.18)" stroke="rgba(30,27,75,0.75)" strokeWidth="2" filter="url(#v3)" />
      <path d="M15 18L15 26L22 22Z" fill="rgba(30,27,75,0.35)" stroke="rgba(30,27,75,0.6)" strokeWidth="1.5" strokeLinejoin="round" filter="url(#v3)" />
    </svg>
  )
}

// ── V4: Full dark fill, no play icon, offset stack ──────────
function FramesV4() {
  const sz = s * 0.55
  return (
    <svg width={sz} height={sz} viewBox="0 0 36 36" fill="none">
      <defs dangerouslySetInnerHTML={{ __html: glowFilter('v4') }} />
      {/* Back frame */}
      <rect x="10" y="4" width="19" height="13" rx="2" fill="rgba(30,27,75,0.3)" stroke="rgba(30,27,75,0.5)" strokeWidth="1.6" transform="rotate(-8 19 10)" filter="url(#v4)" />
      {/* Middle frame hint */}
      <rect x="8" y="10" width="21" height="14" rx="2.2" fill="rgba(30,27,75,0.18)" stroke="rgba(30,27,75,0.4)" strokeWidth="1.4" transform="rotate(-3 18 17)" filter="url(#v4)" />
      {/* Front frame */}
      <rect x="5" y="15" width="24" height="16" rx="2.5" fill="rgba(30,27,75,0.4)" stroke="rgba(30,27,75,0.8)" strokeWidth="2" filter="url(#v4)" />
    </svg>
  )
}

// ── V5: White filled frames, crossed at center ──────────────
function FramesV5() {
  const sz = s * 0.58
  return (
    <svg width={sz} height={sz} viewBox="0 0 36 36" fill="none">
      <defs dangerouslySetInnerHTML={{ __html: glowFilter('v5') }} />
      {/* Back frame — tilted right */}
      <rect x="9" y="7" width="18" height="12" rx="2" fill="rgba(255,255,255,0.1)" stroke="rgba(30,27,75,0.45)" strokeWidth="1.6" transform="rotate(8 18 13)" filter="url(#v5)" />
      {/* Front frame — tilted left */}
      <rect x="7" y="14" width="22" height="15" rx="2.5" fill="rgba(255,255,255,0.2)" stroke="rgba(30,27,75,0.8)" strokeWidth="2" transform="rotate(-4 18 21)" filter="url(#v5)" />
      {/* Play triangle */}
      <path d="M15 19L15 26L21 22.5Z" fill="rgba(255,255,255,0.3)" stroke="rgba(30,27,75,0.55)" strokeWidth="1.5" strokeLinejoin="round" filter="url(#v5)" />
    </svg>
  )
}

// ── V6: Gradient filled, sharp angle, bold ──────────────────
function FramesV6() {
  const sz = s * 0.58
  return (
    <svg width={sz} height={sz} viewBox="0 0 36 36" fill="none">
      <defs dangerouslySetInnerHTML={{ __html: glowFilter('v6') + `
        <linearGradient id="v6-fill" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="rgba(30,27,75,0.15)"/>
          <stop offset="100%" stop-color="rgba(30,27,75,0.45)"/>
        </linearGradient>
      `}} />
      {/* Back frame — steep tilt */}
      <rect x="9" y="4" width="19" height="13" rx="2" fill="rgba(30,27,75,0.15)" stroke="rgba(30,27,75,0.45)" strokeWidth="1.8" transform="rotate(-15 18 10)" filter="url(#v6)" />
      {/* Front frame — gradient filled */}
      <rect x="5" y="14" width="24" height="16" rx="2.5" fill="url(#v6-fill)" stroke="rgba(30,27,75,0.85)" strokeWidth="2.2" filter="url(#v6)" />
      {/* Play triangle — filled dark */}
      <path d="M14 19L14 27L22 23Z" fill="rgba(30,27,75,0.5)" stroke="rgba(30,27,75,0.7)" strokeWidth="1.4" strokeLinejoin="round" filter="url(#v6)" />
    </svg>
  )
}

// ── Cube wrapper ────────────────────────────────────────────

function LogoCube({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex flex-col items-center gap-5">
      <div
        className="logo-3d-wrapper logo-3d-large"
        style={{ width: s, height: s, perspective: 500 }}
      >
        <div className="logo-ambient-glow" />
        <div
          className="logo-3d-cube"
          style={{ width: s, height: s, position: 'relative', transformStyle: 'preserve-3d' }}
        >
          <div style={{
            ...faceBase,
            transform: `translateZ(${half}px)`,
            background: 'linear-gradient(135deg, #7DD3FC 0%, #60A5FA 25%, #818CF8 60%, #6366F1 100%)',
            boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.4), inset 0 -1px 2px rgba(99,102,241,0.3)',
            overflow: 'hidden',
          }}>
            {icon}
            <div className="logo-glass-sheen" />
            <div className="logo-specular-top" />
          </div>
          <div style={{
            ...faceBase,
            transform: `rotateY(180deg) translateZ(${half}px)`,
            background: 'linear-gradient(135deg, #6366F1 0%, #4F46E5 50%, #4338CA 100%)',
            overflow: 'hidden',
          }}>{icon}</div>
          <div style={{
            ...faceBase,
            transform: `rotateY(90deg) translateZ(${half}px)`,
            background: 'linear-gradient(180deg, #818CF8 0%, #6366F1 50%, #4338CA 100%)',
            overflow: 'hidden',
          }}>{icon}</div>
          <div style={{
            ...faceBase,
            transform: `rotateY(-90deg) translateZ(${half}px)`,
            background: 'linear-gradient(180deg, #7DD3FC 0%, #60A5FA 50%, #818CF8 100%)',
            overflow: 'hidden',
          }}>{icon}</div>
          <div style={{
            ...faceBase,
            transform: `rotateX(90deg) translateZ(${half}px)`,
            background: 'linear-gradient(180deg, #A5D8FF 0%, #7DD3FC 50%, #60A5FA 100%)',
          }} />
          <div style={{
            ...faceBase,
            transform: `rotateX(-90deg) translateZ(${half}px)`,
            background: 'linear-gradient(180deg, #4338CA 0%, #3730A3 50%, #312E81 100%)',
          }} />
        </div>
        <div className="logo-reflection" />
        <div className="logo-floor-shadow" />
      </div>
      <span className="text-[11px] font-medium text-[var(--color-text)] text-center max-w-[120px] leading-tight">{label}</span>
    </div>
  )
}

export default function LogoComparePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-8 gap-10">
      <h1 className="text-lg font-semibold text-[var(--color-text)]">Stacked Frames -- Variations</h1>
      <div className="flex gap-14 items-end flex-wrap justify-center">
        <LogoCube icon={<FramesV1 />} label="V1: Outline, slight tilt" />
        <LogoCube icon={<FramesV2 />} label="V2: Filled back, steeper angle" />
        <LogoCube icon={<FramesV3 />} label="V3: Both white-filled, fan spread" />
        <LogoCube icon={<FramesV4 />} label="V4: Triple stack, dark fill, no play" />
        <LogoCube icon={<FramesV5 />} label="V5: Crossed frames, white fill" />
        <LogoCube icon={<FramesV6 />} label="V6: Gradient fill, steep tilt, bold" />
      </div>
    </div>
  )
}
