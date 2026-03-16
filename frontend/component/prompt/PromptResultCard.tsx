'use client'

import { useState } from 'react'
import type { GeneratedPrompt } from '@/types'

const T = {
  elevated:     '#1F201E',
  border:       'rgba(255,255,255,0.07)',
  border2:      'rgba(255,255,255,0.10)',
  text1:        '#E8E6E0',
  text2:        '#8A8880',
  text3:        '#555450',
  accent:       '#34D399',
  accentDim:    'rgba(45,92,74,0.55)',
  accentBorder: 'rgba(110,231,183,0.22)',
}

interface Props {
  prompt: GeneratedPrompt
}

export function PromptResultCard({ prompt }: Props) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(prompt.fullPrompt)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div
      style={{
        background: T.elevated,
        border: `1px solid ${T.border}`,
        borderRadius: 12,
        overflow: 'hidden',
        animation: 'slideUp 0.3s ease both',
      }}
    >
      {/* Card header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '10px 14px',
        background: 'rgba(110,231,183,0.03)',
        borderBottom: `1px solid ${T.border}`,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {/* Lightning icon instead of emoji */}
          <span style={{
            width: 20, height: 20, borderRadius: 6,
            background: T.accentDim, border: `1px solid ${T.accentBorder}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }} aria-hidden="true">
            <svg width="9" height="10" viewBox="0 0 9 10" fill="none">
              <path d="M5.5 1L1 5.5h3.5L3 9l5.5-5H5L5.5 1z"
                fill="#34D399" stroke="#34D399" strokeWidth="0.4" strokeLinejoin="round"/>
            </svg>
          </span>

          <span style={{ fontSize: 11, fontWeight: 700, color: T.accent, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Optimized Prompt
          </span>

          <span style={{
            fontSize: 10, fontWeight: 600, color: T.accent,
            background: T.accentDim, border: `1px solid ${T.accentBorder}`,
            borderRadius: 5, padding: '1px 6px',
          }}>
            {prompt.frameworkName}
          </span>
        </div>

        {/* Copy button */}
        <button
          onClick={handleCopy}
          aria-label={copied ? 'Copied!' : 'Copy prompt to clipboard'}
          title={copied ? 'Copied!' : 'Copy prompt'}
          style={{
            width: 28, height: 28, borderRadius: 7,
            border: `1px solid ${copied ? T.accentBorder : T.border}`,
            background: copied ? T.accentDim : 'transparent',
            color: copied ? T.accent : T.text2,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', transition: 'all 0.15s', flexShrink: 0,
          }}
          onMouseEnter={(e) => {
            if (!copied) {
              e.currentTarget.style.borderColor = T.border2
              e.currentTarget.style.color = T.text1
              e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
            }
          }}
          onMouseLeave={(e) => {
            if (!copied) {
              e.currentTarget.style.borderColor = T.border
              e.currentTarget.style.color = T.text2
              e.currentTarget.style.background = 'transparent'
            }
          }}
        >
          {copied ? (
            /* Checkmark */
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true">
              <path d="M1.5 5.5l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          ) : (
            /* Copy icon */
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true">
              <rect x="3.5" y="3.5" width="6" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.1"/>
              <path d="M7.5 3.5V2.5a1 1 0 0 0-1-1H2a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1H3" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
            </svg>
          )}
        </button>
      </div>

      {/* Prompt sections */}
      <div style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {prompt.sections.map((section) => (
          <div key={section.key}>
            <span style={{ fontSize: 11, fontWeight: 700, color: T.text1, display: 'block', marginBottom: 3 }}>
              {section.label}
            </span>
            <p style={{ fontSize: 13, color: T.text2, lineHeight: 1.65, margin: 0 }}>
              {section.content}
            </p>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes slideUp { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  )
}