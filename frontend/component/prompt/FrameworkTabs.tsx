'use client'

import { useState } from 'react'
import type { GeneratedPrompt, FrameworkId } from '@/types'
import { PromptResultCard } from './PromptResultCard'

const T = {
  text2:       '#8A8880',
  accent:      '#34D399',
  accentDim:   'rgba(45,92,74,0.6)',
  accentBorder:'rgba(110,231,183,0.25)',
  border:      'rgba(255,255,255,0.07)',
}

function scoreColor(val: number) {
  if (val >= 8) return '#4ADE80'
  if (val >= 6) return '#FBBF24'
  return '#F87171'
}

interface Props {
  prompts: GeneratedPrompt[]
  defaultFramework: FrameworkId
}

export function FrameworkTabs({ prompts, defaultFramework }: Props) {
  const [active, setActive] = useState<FrameworkId>(defaultFramework)
  const activePrompt = prompts.find((p) => p.frameworkId === active) ?? prompts[0]

  return (
    <div>
      {/* Tab row */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
        {prompts.map((p) => {
          const isActive = active === p.frameworkId
          return (
            <button
              key={p.frameworkId}
              onClick={() => setActive(p.frameworkId)}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 5,
                fontSize: 11, fontWeight: 600, fontFamily: 'inherit',
                padding: '5px 10px', borderRadius: 99, cursor: 'pointer',
                border: `1px solid ${isActive ? T.accentBorder : T.border}`,
                background: isActive ? T.accentDim : 'transparent',
                color: isActive ? T.accent : T.text2,
                transition: 'all 0.15s',
                letterSpacing: '0.02em',
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.borderColor = T.accentBorder
                  e.currentTarget.style.color = T.accent
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.borderColor = T.border
                  e.currentTarget.style.color = T.text2
                }
              }}
            >
              {p.frameworkName}
              <span style={{
                fontSize: 10, fontWeight: 700,
                color: scoreColor(p.score.overall),
                opacity: 0.9,
              }}>
                {p.score.overall}
              </span>
            </button>
          )
        })}
      </div>

      {activePrompt && <PromptResultCard prompt={activePrompt} />}
    </div>
  )
}