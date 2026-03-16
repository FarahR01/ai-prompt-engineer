'use client'

import { useAppStore } from '@/store/useappstore'

// ── Types ─────────────────────────────────────────────────────────
interface IconBtnProps {
  label: string
  shortcut?: string
  onClick?: () => void
  prominent?: boolean
  children: React.ReactNode
}

// ── Tooltip-equipped icon button ──────────────────────────────────
function IconBtn({ label, shortcut, onClick, prominent = false, children }: IconBtnProps) {
  const tip = shortcut ? `${label} (${shortcut})` : label

  return (
    <div style={{ position: 'relative' }} className="ibtn-wrap">
      <button
        aria-label={label}
        title={tip}
        onClick={onClick}
        style={{
          width: prominent ? 32 : 30,
          height: prominent ? 32 : 30,
          borderRadius: 8,
          border: prominent
            ? '1px solid rgba(110,231,183,0.28)'
            : '1px solid rgba(255,255,255,0.08)',
          background: prominent ? 'rgba(45,92,74,0.75)' : 'transparent',
          color: prominent ? '#34D399' : '#8A8880',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', flexShrink: 0,
          transition: 'all 0.13s',
          boxShadow: prominent ? '0 0 10px rgba(110,231,183,0.16)' : 'none',
        }}
        onMouseEnter={(e) => {
          if (prominent) {
            e.currentTarget.style.background = 'rgba(61,122,98,0.85)'
            e.currentTarget.style.boxShadow = '0 0 16px rgba(110,231,183,0.28)'
          } else {
            e.currentTarget.style.background = '#1c1d1a'
            e.currentTarget.style.color = '#E8E6E0'
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.13)'
          }
          // show tooltip
          const tip = e.currentTarget.parentElement?.querySelector<HTMLElement>('.ibtn-tip')
          if (tip) { tip.style.opacity = '1'; tip.style.transform = 'translateY(0)' }
        }}
        onMouseLeave={(e) => {
          if (prominent) {
            e.currentTarget.style.background = 'rgba(45,92,74,0.75)'
            e.currentTarget.style.boxShadow = '0 0 10px rgba(110,231,183,0.16)'
          } else {
            e.currentTarget.style.background = 'transparent'
            e.currentTarget.style.color = '#8A8880'
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
          }
          const tip = e.currentTarget.parentElement?.querySelector<HTMLElement>('.ibtn-tip')
          if (tip) { tip.style.opacity = '0'; tip.style.transform = 'translateY(3px)' }
        }}
        onMouseDown={(e) => { e.currentTarget.style.transform = 'scale(0.93)' }}
        onMouseUp={(e) => { e.currentTarget.style.transform = 'scale(1)' }}
      >
        {children}
      </button>

      {/* Tooltip */}
      {shortcut && (
        <div
          className="ibtn-tip"
          aria-hidden="true"
          style={{
            position: 'absolute', top: 'calc(100% + 7px)', right: 0,
            background: '#222320',
            border: '1px solid rgba(255,255,255,0.09)',
            borderRadius: 6, padding: '4px 8px',
            fontSize: 10, color: '#8A8880',
            whiteSpace: 'nowrap', pointerEvents: 'none',
            opacity: 0, transform: 'translateY(3px)',
            transition: 'opacity 0.15s, transform 0.15s',
            zIndex: 50,
          }}
        >
          {tip}
        </div>
      )}
    </div>
  )
}

// ── Vertical divider ──────────────────────────────────────────────
function VDivider() {
  return (
    <div
      aria-hidden="true"
      style={{ width: 1, height: 18, background: 'rgba(255,255,255,0.07)', flexShrink: 0 }}
    />
  )
}

// ── Topbar ────────────────────────────────────────────────────────
export function Topbar() {
  const { toggleSidebar, activeSession } = useAppStore()
  const session = activeSession()
  const sessionName = session?.title?.trim() || 'No active session'

  return (
    <header
      role="banner"
      style={{
        height: 52,
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 14px',
        gap: 12,
        background: '#191A18',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      {/* ── LEFT: toggle + breadcrumb + badge ── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>

        <IconBtn label="Toggle sidebar" shortcut="⌘B" onClick={toggleSidebar}>
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
            <path d="M1.5 3h10M1.5 6.5h10M1.5 10h10"
              stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
          </svg>
        </IconBtn>

        <VDivider />

        {/* Breadcrumb */}
        <div
          style={{ display: 'flex', alignItems: 'center', gap: 7, minWidth: 0 }}
          aria-label="Current location"
        >
          <span style={{ fontSize: 13, fontWeight: 600, color: '#E8E6E0', whiteSpace: 'nowrap' }}>
            Prompt Optimizer
          </span>
          <span style={{ fontSize: 11, color: '#4a4946', flexShrink: 0 }} aria-hidden="true">/</span>
          <span
            style={{
              fontSize: 12, color: '#8A8880',
              overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis',
              maxWidth: 'clamp(80px, 20vw, 200px)',
            }}
            title={sessionName}
          >
            {sessionName}
          </span>
        </div>

        {/* Framework badge — hidden on very small screens via container query fallback */}
        <div
          style={{
            display: 'flex', alignItems: 'center', gap: 5,
            fontSize: 10, fontWeight: 600, letterSpacing: '0.08em',
            color: '#34D399',
            background: 'rgba(45,92,74,0.6)',
            border: '1px solid rgba(110,231,183,0.22)',
            padding: '3px 9px', borderRadius: 99,
            whiteSpace: 'nowrap', flexShrink: 0,
          }}
          aria-label="Active frameworks: CRISPY, CLEAR, CARE"
          className="fw-badge"
        >
          <span
            aria-hidden="true"
            style={{ width: 4, height: 4, borderRadius: '50%', background: '#34D399', opacity: 0.6, flexShrink: 0 }}
          />
          CRISPY · CLEAR · CARE
        </div>
      </div>

      {/* ── RIGHT: action buttons ── */}
      <div
        role="toolbar"
        aria-label="Session actions"
        style={{ display: 'flex', alignItems: 'center', gap: 5, flexShrink: 0 }}
      >
        <IconBtn label="Prompt history" shortcut="⌘K">
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
            <circle cx="6.5" cy="6.5" r="5.5" stroke="currentColor" strokeWidth="1.2"/>
            <path d="M6.5 3.5v3.25l1.8 1.3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </IconBtn>

        <IconBtn label="Copy best prompt" shortcut="⌘C" prominent>
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
            <rect x="4.5" y="4.5" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
            <path d="M8.5 4.5V3a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v4.5a1 1 0 0 0 1 1h1.5"
              stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
        </IconBtn>

        <IconBtn label="Export session" shortcut="⌘E">
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
            <path d="M6.5 1.5v7M3.5 5.5l3 3 3-3M2 9.5v1a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1v-1"
              stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </IconBtn>
      </div>

      {/* Hide badge on very small containers */}
      <style>{`
        @media (max-width: 520px) { .fw-badge { display: none !important; } }
      `}</style>
    </header>
  )
}