import type { PipelineState } from '@/types'

interface Props {
  steps: PipelineState[]
}

// Per-status style tokens
const STATUS_STYLE: Record<string, { border: string; color: string; dot: string }> = {
  done:    { border: 'rgba(110,231,183,0.25)', color: '#34D399',  dot: '#34D399'  },
  running: { border: 'rgba(251,191,36,0.3)',   color: '#FBBF24',  dot: '#FBBF24'  },
  error:   { border: 'rgba(248,113,113,0.3)',  color: '#F87171',  dot: '#F87171'  },
  pending: { border: 'rgba(255,255,255,0.07)', color: '#555450',  dot: '#555450'  },
}

const STATUS_ICON: Record<string, React.ReactNode> = {
  done: (
    <svg width="9" height="9" viewBox="0 0 9 9" fill="none" aria-hidden="true"
      style={{ animation: 'fadeIn 0.2s ease both' }}>
      <path d="M1.5 4.5l2 2 4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  running: (
    <span aria-hidden="true" style={{
      width: 8, height: 8, borderRadius: '50%', display: 'inline-block',
      border: '1.5px solid rgba(251,191,36,0.3)',
      borderTopColor: '#FBBF24',
      animation: 'spin 0.7s linear infinite',
      flexShrink: 0,
    }} />
  ),
  error: (
    <svg width="9" height="9" viewBox="0 0 9 9" fill="none" aria-hidden="true">
      <path d="M1.5 1.5l6 6M7.5 1.5l-6 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  pending: (
    <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
      <circle cx="4" cy="4" r="3" stroke="currentColor" strokeWidth="1.2"/>
    </svg>
  ),
}

export function PipelinePills({ steps }: Props) {
  return (
    <div
      role="list"
      aria-label="Processing pipeline steps"
      style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}
    >
      {steps.map((step, i) => {
        const s = STATUS_STYLE[step.status] ?? STATUS_STYLE.pending

        return (
          <span
            key={step.step}
            role="listitem"
            aria-label={`${step.label}: ${step.status}`}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              fontSize: 11, fontWeight: 500,
              padding: '4px 9px', borderRadius: 99,
              border: `1px solid ${s.border}`,
              color: s.color,
              background: step.status === 'done'
                ? 'rgba(45,92,74,0.2)'
                : step.status === 'running'
                  ? 'rgba(251,191,36,0.06)'
                  : 'transparent',
              transition: 'all 0.3s',
              animation: 'pillIn 0.25s cubic-bezier(0.34,1.56,0.64,1) both',
              animationDelay: `${i * 55}ms`,
            }}
          >
            {/* Status dot — pulses on running */}
            <span
              aria-hidden="true"
              style={{
                width: 6, height: 6, borderRadius: '50%',
                background: s.dot, flexShrink: 0,
                animation: step.status === 'running'
                  ? 'dotPulse 1.2s ease-in-out infinite'
                  : 'none',
              }}
            />

            {/* Label */}
            <span>{step.label}</span>

            {/* Status icon */}
            {STATUS_ICON[step.status]}
          </span>
        )
      })}

      <style>{`
        @keyframes pillIn {
          from { opacity: 0; transform: scale(0.88); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes dotPulse {
          0%, 100% { opacity: 0.4; transform: scale(0.85); }
          50%       { opacity: 1;   transform: scale(1.1); }
        }
      `}</style>
    </div>
  )
}