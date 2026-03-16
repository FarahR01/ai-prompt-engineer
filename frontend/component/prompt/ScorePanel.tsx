import { useEffect, useRef } from 'react'
import type { PromptScore } from '@/types'

const T = {
  elevated: '#1F201E',
  hover:    '#252624',
  border:   'rgba(255,255,255,0.07)',
  text2:    '#8A8880',
  text3:    '#555450',
}

const METRICS: { key: keyof Omit<PromptScore, 'overall'>; label: string }[] = [
  { key: 'clarity',      label: 'Clarity'      },
  { key: 'completeness', label: 'Completeness' },
  { key: 'constraints',  label: 'Constraints'  },
  { key: 'structure',    label: 'Structure'    },
]

function scoreColor(val: number) {
  if (val >= 8) return '#4ADE80'
  if (val >= 6) return '#FBBF24'
  return '#F87171'
}

interface Props {
  score: PromptScore
  style?: React.CSSProperties
}

// Animated bar — mounts at 0%, fills to target on mount
function Bar({ value, color }: { value: number; color: string }) {
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = barRef.current
    if (!el) return
    // Start at 0, animate to target on next frame
    el.style.width = '0%'
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.style.width = `${(value / 10) * 100}%`
      })
    })
    return () => cancelAnimationFrame(raf)
  }, [value])

  return (
    <div style={{
      height: 4, borderRadius: 99, overflow: 'hidden',
      background: T.hover,
    }}>
      <div
        ref={barRef}
        style={{
          height: '100%', borderRadius: 99,
          background: color,
          width: '0%',
          transition: 'width 0.6s cubic-bezier(0.4,0,0.2,1)',
        }}
      />
    </div>
  )
}

export function ScorePanel({ score, style }: Props) {
  const overallColor = scoreColor(score.overall)

  return (
    <div style={{
      background: T.elevated,
      border: `1px solid ${T.border}`,
      borderRadius: 12,
      padding: '14px 16px',
      ...style,
    }}>
      {/* Header row */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        marginBottom: 14,
      }}>
        <span style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: T.text3 }}>
          Prompt Quality
        </span>

        {/* Overall score with ring */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 2 }}>
          <span style={{ fontSize: 24, fontWeight: 700, color: overallColor, lineHeight: 1 }}>
            {score.overall}
          </span>
          <span style={{ fontSize: 11, color: T.text3 }}>/10</span>
        </div>
      </div>

      {/* Metric bars — 2-col grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 16px' }}>
        {METRICS.map(({ key, label }) => {
          const val   = score[key]
          const color = scoreColor(val)
          return (
            <div key={key}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }}>
                <span style={{ fontSize: 11, color: T.text2 }}>{label}</span>
                <span style={{ fontSize: 11, fontWeight: 600, color, fontVariantNumeric: 'tabular-nums' }}>
                  {val}
                </span>
              </div>
              <Bar value={val} color={color} />
            </div>
          )
        })}
      </div>
    </div>
  )
}