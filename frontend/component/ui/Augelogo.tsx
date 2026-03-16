/**
 * AugeLogo — the official AugePrompt icon
 *
 * Arrow-up + signal lines, dark green fill, accent stroke.
 * Replaces every ⚡ emoji instance in the codebase.
 *
 * Usage:
 *   <AugeLogo size={34} />   → sidebar header
 *   <AugeLogo size={28} />   → AssistantMessage avatar
 *   <AugeLogo size={64} />   → WelcomeScreen hero
 */

interface AugeLogoProps {
  size?: number
  /** Corner radius as fraction of size. Default 0.26 (≈ 9px at size=34) */
  radiusFraction?: number
  className?: string
  style?: React.CSSProperties
}

export function AugeLogo({
  size = 34,
  radiusFraction = 0.26,
  className,
  style,
}: AugeLogoProps) {
  const r  = Math.round(size * radiusFraction)
  const cx = size / 2
  // Arrow geometry — scales with size
  const arrowTop    = size * 0.16
  const arrowBottom = size * 0.74
  const arrowW      = size * 0.37   // half-width of arrow head
  const arrowMid    = size * 0.44   // y where arrowhead tips meet shaft
  // Signal lines (right side)
  const lx1  = size * 0.62          // line start x
  const lx2a = size * 0.82          // long line end
  const lx2b = size * 0.77          // mid line end
  const lx2c = size * 0.71          // short line end
  const ly1  = size * 0.62
  const ly2  = size * 0.72
  const ly3  = size * 0.82
  const sw   = Math.max(1.2, size * 0.075)  // stroke width
  const swl  = Math.max(1, size * 0.052)    // signal line stroke

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {/* Background tile */}
      <rect width={size} height={size} rx={r} fill="#1a2e24" />
      {/* Border ring */}
      <rect width={size} height={size} rx={r} fill="none" stroke="rgba(52,211,153,0.30)" strokeWidth="1" />

      {/* Arrow shaft — upward */}
      <line
        x1={cx} y1={arrowBottom}
        x2={cx} y2={arrowTop + size * 0.01}
        stroke="#34D399"
        strokeWidth={sw}
        strokeLinecap="round"
      />

      {/* Arrow head chevron */}
      <path
        d={`M${cx - arrowW} ${arrowMid} L${cx} ${arrowTop} L${cx + arrowW} ${arrowMid}`}
        stroke="#34D399"
        strokeWidth={sw}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Signal level lines — only render if there's enough space (size ≥ 22) */}
      {size >= 22 && (
        <>
          <line x1={lx1} y1={ly1} x2={lx2a} y2={ly1}
            stroke="#34D399" strokeWidth={swl} strokeLinecap="round" strokeOpacity="0.50" />
          <line x1={lx1} y1={ly2} x2={lx2b} y2={ly2}
            stroke="#34D399" strokeWidth={swl} strokeLinecap="round" strokeOpacity="0.30" />
          {size >= 30 && (
            <line x1={lx1} y1={ly3} x2={lx2c} y2={ly3}
              stroke="#34D399" strokeWidth={swl} strokeLinecap="round" strokeOpacity="0.15" />
          )}
        </>
      )}
    </svg>
  )
}