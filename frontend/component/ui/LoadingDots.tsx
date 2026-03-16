// ── LoadingDots ───────────────────────────────────────────────────
// Three composable variants:
//   <LoadingDots />                   — standalone accent dots (default)
//   <LoadingDots variant="label" />   — dots + "Generating…" label
//   <LoadingDots variant="bubble" />  — muted dots for inside a message bubble

export type LoadingDotsVariant = 'default' | 'label' | 'bubble'

interface LoadingDotsProps {
  variant?: LoadingDotsVariant
  label?: string
}

export function LoadingDots({ variant = 'default', label = 'Generating' }: LoadingDotsProps) {
  if (variant === 'bubble') return <BubbleDots />
  if (variant === 'label')  return <LabelDots label={label} />
  return <DefaultDots />
}

// ── Variant: standalone accent pulse ─────────────────────────────
function DefaultDots() {
  return (
    <div
      role="status"
      aria-label="Loading"
      style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '6px 0' }}
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          aria-hidden="true"
          style={{
            display: 'block',
            width: 6, height: 6, borderRadius: '50%',
            background: '#34D399',
            animation: 'ldPulse 1.4s ease-in-out infinite',
            animationDelay: `${i * 0.18}s`,
          }}
        />
      ))}
      <LoadingDotsStyles />
    </div>
  )
}

// ── Variant: label + small bounce dots ───────────────────────────
function LabelDots({ label }: { label: string }) {
  return (
    <div
      role="status"
      aria-label={label}
      style={{ display: 'flex', alignItems: 'center', gap: 8 }}
    >
      <span style={{ fontSize: 12, color: '#8A8880' }}>{label}</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            aria-hidden="true"
            style={{
              display: 'block',
              width: 4, height: 4, borderRadius: '50%',
              background: '#34D399', opacity: 0.6,
              animation: 'ldBounce 1.2s ease-in-out infinite',
              animationDelay: `${i * 0.15}s`,
            }}
          />
        ))}
      </div>
      <LoadingDotsStyles />
    </div>
  )
}

// ── Variant: muted dots for inside a message bubble ───────────────
function BubbleDots() {
  return (
    <div
      role="status"
      aria-label="Thinking"
      style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '2px 0' }}
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          aria-hidden="true"
          style={{
            display: 'block',
            width: 5, height: 5, borderRadius: '50%',
            background: '#8A8880',
            animation: 'ldFade 1.4s ease-in-out infinite',
            animationDelay: `${i * 0.2}s`,
          }}
        />
      ))}
      <LoadingDotsStyles />
    </div>
  )
}

// ── Keyframes injected once ───────────────────────────────────────
// Using a component so keyframes are co-located and not duplicated in globals
function LoadingDotsStyles() {
  return (
    <style>{`
      @keyframes ldPulse {
        0%, 60%, 100% { transform: scale(0.6); opacity: 0.3; }
        30%            { transform: scale(1);   opacity: 1;   }
      }
      @keyframes ldBounce {
        0%, 80%, 100% { transform: translateY(0);   opacity: 0.35; }
        40%            { transform: translateY(-4px); opacity: 1;   }
      }
      @keyframes ldFade {
        0%, 60%, 100% { opacity: 0.2; transform: scale(0.7); }
        30%            { opacity: 1;   transform: scale(1);   }
      }
      @media (prefers-reduced-motion: reduce) {
        [style*="ldPulse"], [style*="ldBounce"], [style*="ldFade"] {
          animation: none !important;
          opacity: 0.5 !important;
        }
      }
    `}</style>
  )
}