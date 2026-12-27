'use client'

import { cn } from '@/lib/utils'

interface Logo3DProps {
  size?: 'sm' | 'lg'
  className?: string
}

// ── Stacked Frames — outline, slight tilt ────────────────────

function FramesMark({ faceSize }: { faceSize: number }) {
  const sz = faceSize * 0.55
  const id = `fr-${faceSize}`
  return (
    <svg width={sz} height={sz} viewBox="0 0 36 36" fill="none">
      <defs>
        <filter id={`${id}-glow`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="1" result="blur" />
          <feColorMatrix in="blur" type="matrix"
            values="0 0 0 0 0.1  0 0 0 0 0.06  0 0 0 0 0.28  0 0 0 0.7 0" />
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Single frame — outline */}
      <rect x="5" y="8" width="26" height="20" rx="2.5" fill="none" stroke="rgba(30,27,75,0.8)" strokeWidth="2.2" filter={`url(#${id}-glow)`} />
      {/* Play triangle */}
      <path d="M14 14L14 24L23 19Z" fill="none" stroke="rgba(30,27,75,0.6)" strokeWidth="1.8" strokeLinejoin="round" filter={`url(#${id}-glow)`} />
    </svg>
  )
}

export function Logo3D({ size = 'sm', className }: Logo3DProps) {
  const isLarge = size === 'lg'
  const s = isLarge ? 80 : 32  // face size
  const half = s / 2
  const r = isLarge ? 18 : 8   // border radius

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

  return (
    <div
      className={cn('logo-3d-wrapper', isLarge && 'logo-3d-large', className)}
      style={{ width: s, height: s, perspective: isLarge ? 400 : 200 }}
    >
      {/* Ambient glow */}
      <div className="logo-ambient-glow" />

      {/* Revolving cube */}
      <div
        className="logo-3d-cube"
        style={{
          width: s,
          height: s,
          position: 'relative',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* FRONT — media icon, main gradient */}
        <div
          style={{
            ...faceBase,
            transform: `translateZ(${half}px)`,
            background: 'linear-gradient(135deg, #7DD3FC 0%, #60A5FA 25%, #818CF8 60%, #6366F1 100%)',
            boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.4), inset 0 -1px 2px rgba(99,102,241,0.3)',
            overflow: 'hidden',
          }}
        >
          <FramesMark faceSize={s} />
          {/* Glass sheen overlay */}
          <div className="logo-glass-sheen" />
          <div className="logo-specular-top" />
        </div>

        {/* BACK — media icon, deeper purple */}
        <div
          style={{
            ...faceBase,
            transform: `rotateY(180deg) translateZ(${half}px)`,
            background: 'linear-gradient(135deg, #6366F1 0%, #4F46E5 50%, #4338CA 100%)',
            boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.2)',
            overflow: 'hidden',
          }}
        >
          <FramesMark faceSize={s} />
        </div>

        {/* RIGHT — gradient edge */}
        <div
          style={{
            ...faceBase,
            transform: `rotateY(90deg) translateZ(${half}px)`,
            background: 'linear-gradient(180deg, #818CF8 0%, #6366F1 50%, #4338CA 100%)',
            boxShadow: 'inset 1px 0 1px rgba(255,255,255,0.12)',
            overflow: 'hidden',
          }}
        >
          <FramesMark faceSize={s} />
        </div>

        {/* LEFT — gradient edge */}
        <div
          style={{
            ...faceBase,
            transform: `rotateY(-90deg) translateZ(${half}px)`,
            background: 'linear-gradient(180deg, #7DD3FC 0%, #60A5FA 50%, #818CF8 100%)',
            boxShadow: 'inset -1px 0 1px rgba(255,255,255,0.12)',
            overflow: 'hidden',
          }}
        >
          <FramesMark faceSize={s} />
        </div>

        {/* TOP — lighter, catches light */}
        <div
          style={{
            ...faceBase,
            transform: `rotateX(90deg) translateZ(${half}px)`,
            background: 'linear-gradient(180deg, #A5D8FF 0%, #7DD3FC 50%, #60A5FA 100%)',
            boxShadow: 'inset 0 0 2px rgba(255,255,255,0.3)',
          }}
        />

        {/* BOTTOM — darkest */}
        <div
          style={{
            ...faceBase,
            transform: `rotateX(-90deg) translateZ(${half}px)`,
            background: 'linear-gradient(180deg, #4338CA 0%, #3730A3 50%, #312E81 100%)',
          }}
        />
      </div>

      {/* Floor reflection (large only) */}
      {isLarge && <div className="logo-reflection" />}

      {/* Floor shadow (large only) */}
      {isLarge && <div className="logo-floor-shadow" />}
    </div>
  )
}
