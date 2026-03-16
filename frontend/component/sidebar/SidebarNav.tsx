'use client'

import { useState } from 'react'

const NAV_ITEMS = [
  {
    id: 'history', label: 'History', shortcut: '⌘H',
    icon: <svg width="13" height="13" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.3"/><path d="M7 4v3.5l2 1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  },
  {
    id: 'analytics', label: 'Analytics', shortcut: '⌘A',
    icon: <svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M1.5 12.5h11M3.5 12.5V8m3.5-5v9.5m3.5-6v6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
  },
  {
    id: 'settings', label: 'Settings', shortcut: '⌘,',
    icon: <svg width="13" height="13" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="2" stroke="currentColor" strokeWidth="1.3"/><path d="M7 1.5v1.8m0 7.4v1.8M1.5 7h1.8m7.4 0h1.8M3.1 3.1l1.3 1.3m5.2 5.2 1.3 1.3M3.1 10.9l1.3-1.3m5.2-5.2 1.3-1.3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
  },
]

export function SidebarNav() {
  const [activeNav, setActiveNav] = useState<string | null>(null)
  const [expanded, setExpanded] = useState(true)

  return (
    <nav
      aria-label="App navigation"
      style={{ flexShrink: 0, borderTop: '1px solid rgba(255,255,255,0.07)', background: 'linear-gradient(to top, rgba(0,0,0,0.14), transparent)' }}
    >
      {/* Toggle */}
      <button
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        aria-label={expanded ? 'Collapse tools' : 'Expand tools'}
        style={{
          width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '8px 12px', background: 'transparent', border: 'none', cursor: 'pointer',
          color: '#4a4946', transition: 'color 0.15s', fontSize: 'clamp(8px, 1vw, 9px)',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.color = '#8A8880' }}
        onMouseLeave={(e) => { e.currentTarget.style.color = '#4a4946' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
            <rect x="0.75" y="0.75" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.1"/>
            <rect x="6.25" y="0.75" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.1"/>
            <rect x="0.75" y="6.25" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.1"/>
            <rect x="6.25" y="6.25" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.1"/>
          </svg>
          <span style={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em' }}>
            Tools
          </span>
        </div>
        <svg
          width="10" height="10" viewBox="0 0 10 10" fill="none"
          style={{ transition: 'transform 0.2s', transform: expanded ? 'rotate(0deg)' : 'rotate(-90deg)' }}
        >
          <path d="M2 3.5l3 3 3-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {/* Items */}
      <div style={{
        maxHeight: expanded ? 160 : 0,
        overflow: 'hidden',
        opacity: expanded ? 1 : 0,
        transition: 'max-height 0.25s ease, opacity 0.2s ease',
        padding: expanded ? '0 6px 8px' : '0 6px',
        display: 'flex', flexDirection: 'column', gap: 1,
      }}>
        {NAV_ITEMS.map((item) => {
          const isActive = activeNav === item.id
          return (
            <div
              key={item.id}
              role="button"
              tabIndex={0}
              aria-pressed={isActive}
              aria-label={item.label}
              onClick={() => setActiveNav(isActive ? null : item.id)}
              onKeyDown={(e) => e.key === 'Enter' && setActiveNav(isActive ? null : item.id)}
              className="nav-item-row"
              style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '6px 8px', borderRadius: 6, cursor: 'pointer',
                border: `1px solid ${isActive ? 'rgba(110,231,183,0.18)' : 'transparent'}`,
                background: isActive ? 'rgba(45,92,74,0.4)' : 'transparent',
                color: isActive ? '#34D399' : '#8A8880',
                transition: 'all 0.12s', boxSizing: 'border-box',
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
                  e.currentTarget.style.color = '#E8E6E0'
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'
                }
                const sh = e.currentTarget.querySelector<HTMLElement>('.nav-shortcut')
                if (sh) sh.style.opacity = '0.65'
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.color = '#8A8880'
                  e.currentTarget.style.borderColor = 'transparent'
                }
                const sh = e.currentTarget.querySelector<HTMLElement>('.nav-shortcut')
                if (sh) sh.style.opacity = '0'
              }}
            >
              <span style={{ width: 16, height: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {item.icon}
              </span>
              <span style={{ fontSize: 'clamp(11px, 1.5vw, 12px)', fontWeight: 500, flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.label}</span>
              {isActive ? (
                <svg width="8" height="8" viewBox="0 0 8 8" fill="none" style={{ flexShrink: 0 }}>
                  <path d="M2 1.5l3 2.5-3 2.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ) : (
                <span
                  className="nav-shortcut hidden sm:inline"
                  style={{ fontSize: 9, fontFamily: 'monospace', color: '#4a4946', opacity: 0, transition: 'opacity 0.12s', flexShrink: 0 }}
                  aria-hidden="true"
                >
                  {item.shortcut}
                </span>
              )}
            </div>
          )
        })}
      </div>

      {/* Status bar */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '6px 12px 8px',
        borderTop: '1px solid rgba(255,255,255,0.04)',
        gap: 8,
        flexWrap: 'wrap',
      }}>
        <span style={{ fontSize: 8, color: '#3d3b38', whiteSpace: 'nowrap' }}>AugePrompt © {new Date().getFullYear()}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, whiteSpace: 'nowrap' }}>
          <div style={{
            width: 5, height: 5, borderRadius: '50%', background: '#4ADE80',
            boxShadow: '0 0 5px rgba(74,222,128,0.5)',
            animation: 'navOnlinePulse 2s ease-in-out infinite',
          }} aria-hidden="true" />
          <span style={{ fontSize: 8, color: '#3d3b38' }}>Online</span>
        </div>
      </div>

      <style>{`
        @keyframes navOnlinePulse {
          0%, 100% { opacity: 1; box-shadow: 0 0 5px rgba(74,222,128,0.5); }
          50% { opacity: 0.7; box-shadow: 0 0 10px rgba(74,222,128,0.7); }
        }
        
        @media (max-width: 640px) {
          .nav-shortcut {
            display: none !important;
          }
        }
      `}</style>
    </nav>
  )
}