'use client'

import { useAppStore } from '@/store/useappstore'
import { AugeLogo } from '../ui/Augelogo'

export function SidebarHeader() {
  const createSession = useAppStore((s) => s.createSession)

  return (
    <div style={{
      padding: '14px 12px 12px',
      borderBottom: '1px solid rgba(255,255,255,0.07)',
      flexShrink: 0,
    }}>

      {/* Brand row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>

        {/* Logo with ambient glow */}
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <div aria-hidden="true" style={{
            position: 'absolute', inset: 0, borderRadius: 10,
            filter: 'blur(7px)', background: 'rgba(52,211,153,0.22)',
          }} />
          <AugeLogo size={34} style={{ position: 'relative', display: 'block' }} />
        </div>

        {/* Name + sub-label */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontSize: 14, fontWeight: 700, color: '#E8E6E0',
            letterSpacing: '-0.3px', lineHeight: 1,
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>
            AugePrompt
          </div>
          <div style={{
            fontSize: 9, fontWeight: 600, color: '#4a4946',
            textTransform: 'uppercase', letterSpacing: '0.14em',
            marginTop: 3,
          }}>
            AI Engineer
          </div>
        </div>

        {/* v2 badge */}
        <div style={{
          fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em',
          background: 'rgba(45,92,74,0.6)', color: '#34D399',
          border: '1px solid rgba(110,231,183,0.22)',
          padding: '2px 6px', borderRadius: 4, flexShrink: 0,
        }}>
          v2
        </div>
      </div>

      {/* New session button */}
      <button
        onClick={() => createSession()}
        aria-label="Start a new prompt session (⌘N)"
        style={{
          width: '100%', display: 'flex', alignItems: 'center', gap: 10,
          padding: '9px 12px',
          background: 'linear-gradient(135deg, rgba(45,92,74,0.85), rgba(30,61,47,0.85))',
          border: '1px solid rgba(110,231,183,0.25)',
          borderRadius: 10, cursor: 'pointer',
          boxShadow: '0 1px 3px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.04)',
          transition: 'all 0.15s', position: 'relative', overflow: 'hidden',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = 'rgba(110,231,183,0.4)'
          e.currentTarget.style.boxShadow = '0 0 16px rgba(110,231,183,0.14), 0 2px 6px rgba(0,0,0,0.35)'
          e.currentTarget.style.transform = 'translateY(-1px)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = 'rgba(110,231,183,0.25)'
          e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.04)'
          e.currentTarget.style.transform = 'translateY(0)'
        }}
        onMouseDown={(e) => { e.currentTarget.style.transform = 'scale(0.98)' }}
        onMouseUp={(e) => { e.currentTarget.style.transform = 'translateY(-1px)' }}
      >
        {/* Plus icon */}
        <div
          aria-hidden="true"
          className="new-session-icon"
          style={{
            width: 20, height: 20,
            background: 'rgba(52,211,153,0.12)',
            border: '1px solid rgba(110,231,183,0.18)',
            borderRadius: 6, flexShrink: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'transform 0.2s',
          }}
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M5 1v8M1 5h8" stroke="#34D399" strokeWidth="1.7" strokeLinecap="round"/>
          </svg>
        </div>

        <span style={{ fontSize: 13, fontWeight: 600, color: '#34D399', flex: 1 }}>
          New session
        </span>

        <span style={{
          fontSize: 10, fontFamily: 'monospace', color: 'rgba(52,211,153,0.45)',
          background: 'rgba(0,0,0,0.25)', border: '1px solid rgba(110,231,183,0.1)',
          padding: '2px 6px', borderRadius: 4,
        }}>
          ⌘N
        </span>
      </button>

      <style>{`
        button:hover .new-session-icon { transform: rotate(90deg); }
      `}</style>
    </div>
  )
}