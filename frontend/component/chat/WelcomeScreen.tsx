'use client'

import { useAppStore } from '@/store/useappstore'
import { AugeLogo } from '../ui/Augelogo'

const T = {
  elevated:     '#1F201E',
  border:       'rgba(255,255,255,0.07)',
  text1:        '#E8E6E0',
  text2:        '#8A8880',
  text3:        '#555450',
  accent:       '#34D399',
  accentDim:    'rgba(45,92,74,0.5)',
  accentBorder: 'rgba(110,231,183,0.22)',
}

const PROMPTS = [
  {
    category: 'Coding',
    text: 'A Python script that reads CSV files and generates charts',
    color: { bg: 'rgba(96,165,250,0.1)', fg: '#60A5FA', border: 'rgba(96,165,250,0.15)' },
    icon: (
      <svg width="14" height="14" viewBox="0 0 12 12" fill="none">
        <path d="M3.5 4L1 6l2.5 2M8.5 4L11 6l-2.5 2M7 2.5l-2 7"
          stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    category: 'Email',
    text: 'Apologize for a project delay professionally',
    color: { bg: 'rgba(167,139,250,0.1)', fg: '#A78BFA', border: 'rgba(167,139,250,0.15)' },
    icon: (
      <svg width="14" height="14" viewBox="0 0 12 12" fill="none">
        <rect x="1" y="2.5" width="10" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M1 4l5 3.5L11 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    category: 'Technical',
    text: 'Deploy an app on AWS with no prior experience',
    color: { bg: 'rgba(34,211,238,0.1)', fg: '#22D3EE', border: 'rgba(34,211,238,0.15)' },
    icon: (
      <svg width="14" height="14" viewBox="0 0 12 12" fill="none">
        <rect x="1" y="3" width="10" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M4 3V2a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
        <circle cx="6" cy="6.5" r="1" fill="currentColor"/>
      </svg>
    ),
  },
  {
    category: 'Research',
    text: 'Write a research paper introduction on AI ethics',
    color: { bg: 'rgba(52,211,153,0.1)', fg: '#34D399', border: 'rgba(52,211,153,0.15)' },
    icon: (
      <svg width="14" height="14" viewBox="0 0 12 12" fill="none">
        <circle cx="5" cy="5" r="3.5" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M8 8l2.5 2.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
  },
]

const LANGS = ['EN', 'FR', 'AR', 'ES', 'DE', '+10']

export function WelcomeScreen() {
  const { activeSessionId, createSession } = useAppStore()

  const handleClick = (text: string) => {
    const _id = activeSessionId ?? createSession()
    console.log('Template selected:', text)
  }

  return (
    <div style={{
      height: '100%', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '32px 24px', overflowY: 'auto',
    }}>
      <div style={{ width: '100%', maxWidth: 480, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

        {/* ── Hero logo mark ── */}
        <div
          aria-hidden="true"
          style={{ marginBottom: 24, animation: 'welcomeIn 0.5s ease both', position: 'relative' }}
        >
          {/* Outer pulse ring */}
          <div style={{
            position: 'absolute', inset: -10, borderRadius: 28,
            border: '1px solid rgba(52,211,153,0.1)',
            animation: 'iconPulse 3s ease-in-out infinite',
          }} />
          {/* Ambient glow */}
          <div style={{
            position: 'absolute', inset: 0, borderRadius: 20,
            filter: 'blur(16px)', background: 'rgba(52,211,153,0.18)',
          }} />
          {/* Logo */}
          <AugeLogo size={64} radiusFraction={0.28} style={{ position: 'relative', display: 'block' }} />
        </div>

        {/* Heading */}
        <h1 style={{
          fontSize: 28, fontWeight: 700, color: T.text1,
          letterSpacing: '-0.5px', lineHeight: 1.15, textAlign: 'center',
          marginBottom: 10, animation: 'welcomeIn 0.5s ease 0.1s both',
        }}>
          AugePrompt
        </h1>

        {/* Subtitle */}
        <p style={{
          fontSize: 14, color: T.text2, lineHeight: 1.7, textAlign: 'center',
          maxWidth: 380, marginBottom: 28,
          animation: 'welcomeIn 0.5s ease 0.2s both',
        }}>
          Write any rough idea in any language — I'll detect it, clean it, and
          turn it into a structured professional prompt.
        </p>

        {/* Example cards */}
        <div
          role="list"
          aria-label="Example prompts"
          style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr',
            gap: 10, width: '100%', marginBottom: 20,
            animation: 'welcomeIn 0.5s ease 0.3s both',
          }}
        >
          {PROMPTS.map((p) => (
            <button
              key={p.text}
              role="listitem"
              onClick={() => handleClick(p.text)}
              aria-label={`Use example: ${p.text}`}
              style={{
                background: T.elevated, border: `1px solid ${T.border}`,
                borderRadius: 12, padding: '14px 14px 12px',
                textAlign: 'left', cursor: 'pointer',
                transition: 'all 0.18s',
                display: 'flex', flexDirection: 'column', gap: 8,
                minHeight: 100,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = p.color.border
                e.currentTarget.style.transform = 'translateY(-1px)'
                e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.25)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = T.border
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
              onMouseDown={(e) => { e.currentTarget.style.transform = 'scale(0.99)' }}
              onMouseUp={(e) => { e.currentTarget.style.transform = 'translateY(-1px)' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <span style={{
                  width: 22, height: 22, borderRadius: 6,
                  background: p.color.bg, color: p.color.fg,
                  border: `1px solid ${p.color.border}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }} aria-hidden="true">
                  {p.icon}
                </span>
                <span style={{
                  fontSize: 10, fontWeight: 700,
                  textTransform: 'uppercase', letterSpacing: '0.1em',
                  color: p.color.fg,
                }}>
                  {p.category}
                </span>
              </div>
              <p style={{ fontSize: 12, color: T.text2, lineHeight: 1.55, margin: 0 }}
                className="welcome-card-text">
                {p.text}
              </p>
            </button>
          ))}
        </div>

        {/* Language badges */}
        <div
          style={{
            display: 'flex', alignItems: 'center', gap: 6,
            flexWrap: 'wrap', justifyContent: 'center',
            animation: 'welcomeIn 0.5s ease 0.4s both',
          }}
          aria-label="Supported languages"
        >
          <span style={{ fontSize: 11, color: T.text3 }}>Supports</span>
          {LANGS.map((lang) => (
            <span
              key={lang}
              aria-label={lang}
              style={{
                fontSize: 9, fontWeight: 600, color: T.text3,
                letterSpacing: '0.04em',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 99, padding: '2px 7px',
                transition: 'all 0.15s', cursor: 'default',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = T.text2
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.14)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = T.text3
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
              }}
            >
              {lang}
            </span>
          ))}
        </div>
      </div>

      <style>{`
        button:hover .welcome-card-text { color: #E8E6E0 !important; }
        @keyframes welcomeIn {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes iconPulse {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50%       { opacity: 0.8; transform: scale(1.06); }
        }
      `}</style>
    </div>
  )
}