'use client'

import { useState } from 'react'
import { PROMPT_TEMPLATES } from '@/lib/templates'
import type { TemplateCategory } from '@/types'
import { useAppStore } from '@/store/useappstore'

// ── Pure SVG icons — no emoji, no OS rendering issues ──────────────
const ICON: Record<TemplateCategory, React.ReactNode> = {
  coding: (
    <svg width="13" height="13" viewBox="0 0 12 12" fill="none">
      <path d="M3.5 4L1 6l2.5 2M8.5 4L11 6l-2.5 2M7 2.5l-2 7"
        stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  email: (
    <svg width="13" height="13" viewBox="0 0 12 12" fill="none">
      <rect x="1" y="2.5" width="10" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
      <path d="M1 4l5 3.5L11 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  research: (
    <svg width="13" height="13" viewBox="0 0 12 12" fill="none">
      <circle cx="5" cy="5" r="3.5" stroke="currentColor" strokeWidth="1.2"/>
      <path d="M8 8l2.5 2.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  marketing: (
    <svg width="13" height="13" viewBox="0 0 12 12" fill="none">
      <path d="M2 8.5L9 2M9 2H5.5M9 2v3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  data_analysis: (
    <svg width="13" height="13" viewBox="0 0 12 12" fill="none">
      <path d="M1.5 10.5h9M3 10.5V7m3-5v8.5m3-5.5v5.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  ),
  writing: (
    <svg width="13" height="13" viewBox="0 0 12 12" fill="none">
      <path d="M2 9.5h3L9.5 5l-2-2L3 7.5V9.5z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
      <path d="M8 3.5l.5-.5a1 1 0 0 1 1.5 1.5l-.5.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  ),
}

const CHIP_COLOR: Record<TemplateCategory, { bg: string; fg: string }> = {
  coding:        { bg: 'rgba(96,165,250,0.12)',  fg: '#60A5FA' },
  email:         { bg: 'rgba(167,139,250,0.12)', fg: '#A78BFA' },
  research:      { bg: 'rgba(52,211,153,0.12)',  fg: '#34D399' },
  marketing:     { bg: 'rgba(251,146,60,0.12)',  fg: '#FB923C' },
  data_analysis: { bg: 'rgba(34,211,238,0.12)',  fg: '#22D3EE' },
  writing:       { bg: 'rgba(248,113,113,0.12)', fg: '#F87171' },
}

// ── Tiny shared helpers ────────────────────────────────────────────
const S = {
  secLabel: {
    display: 'flex', alignItems: 'center', gap: 10,
    padding: '6px 16px 6px',
  } as React.CSSProperties,
  secText: {
    fontSize: 9, fontWeight: 700, textTransform: 'uppercase' as const,
    letterSpacing: '0.14em', color: '#4a4946', whiteSpace: 'nowrap' as const,
  },
  secLine: { flex: 1, height: 1, background: 'rgba(255,255,255,0.05)' } as React.CSSProperties,
  rowBase: {
    display: 'flex', alignItems: 'center', gap: 9,
    padding: '7px 10px', borderRadius: 8, cursor: 'pointer',
    border: '1px solid transparent', transition: 'background 0.12s, border-color 0.12s',
    position: 'relative' as const,
  },
  actBtn: {
    width: 20, height: 20, borderRadius: 4, border: 'none', background: 'transparent',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: '#4a4946', cursor: 'pointer', transition: 'color 0.1s, background 0.1s', flexShrink: 0,
  } as React.CSSProperties,
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div style={S.secLabel}>
      <span style={S.secText}>{children}</span>
      <div style={S.secLine} aria-hidden="true" />
    </div>
  )
}

export function SidebarHistory() {
  const { sessions, activeSessionId, setActiveSession, deleteSession, renameSession, sidebarOpen, setSidebarOpen } = useAppStore()
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')

  const filtered = sessions.filter((s) =>
    s.title.toLowerCase().includes(query.trim().toLowerCase()),
  )
  const recent = filtered.slice(0, 12)

  const handleRename = (id: string, current: string) => {
    const next = window.prompt('Rename session', current)
    if (next?.trim()) renameSession(id, next.trim())
  }

  const handleSessionSelect = (id: string) => {
    setActiveSession(id)
    // Auto-close sidebar on mobile/tablet
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setSidebarOpen(false)
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', padding: 'max(4px, clamp(4px, 1vw, 6px)) 0 8px' }}>

      {/* ══ RECENT ══ */}
      <section aria-label="Recent sessions">
        {/* Header row with search toggle */}
        <div style={{ display: 'flex', alignItems: 'center', padding: 'clamp(4px, 1vw, 6px) clamp(10px, 2vw, 16px) clamp(4px, 1vw, 6px)', gap: 6 }}>
          <span style={{ ...S.secText, fontSize: 'clamp(7px, 1.2vw, 9px)' }}>Recent</span>
          <div style={{ ...S.secLine, marginLeft: 'clamp(6px, 1vw, 10px)' }} aria-hidden="true" />
          <button
            onClick={() => { setSearchOpen((v) => !v); if (searchOpen) setQuery('') }}
            aria-label={searchOpen ? 'Close search' : 'Search sessions'}
            style={{
              marginLeft: 'clamp(4px, 1vw, 8px)', width: 18, height: 18, borderRadius: 4,
              border: 'none', cursor: 'pointer', flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: searchOpen ? 'rgba(45,92,74,0.5)' : 'transparent',
              color: searchOpen ? '#34D399' : '#4a4946',
              transition: 'all 0.15s',
            }}
          >
            {searchOpen
              ? <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><path d="M1 1l6 6M7 1L1 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              : <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><circle cx="4.2" cy="4.2" r="2.8" stroke="currentColor" strokeWidth="1.3"/><path d="M6.3 6.3 8.5 8.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>
            }
          </button>
        </div>

        {/* Search input */}
        {searchOpen && (
          <div style={{ padding: '0 clamp(6px, 1.5vw, 10px) clamp(4px, 1vw, 6px)' }}>
            <div style={{ position: 'relative' }}>
              <svg style={{ position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#4a4946' }}
                width="10" height="10" viewBox="0 0 10 10" fill="none">
                <circle cx="4.2" cy="4.2" r="2.8" stroke="currentColor" strokeWidth="1.3"/>
                <path d="M6.3 6.3 8.5 8.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
              </svg>
              <input
                type="search" value={query} onChange={(e) => setQuery(e.target.value)}
                placeholder="Search…" autoFocus aria-label="Search sessions"
                style={{
                  width: '100%', height: 'clamp(28px, 5vw, 32px)', paddingLeft: 24, paddingRight: 8,
                  borderRadius: 6, fontSize: 'clamp(11px, 1.5vw, 12px)', outline: 'none',
                  background: '#1A1B19', border: '1px solid rgba(255,255,255,0.07)',
                  color: '#E8E6E0', fontFamily: 'inherit', transition: 'border-color 0.15s',
                }}
                onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(110,231,183,0.3)' }}
                onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)' }}
              />
            </div>
          </div>
        )}

        {/* Session list */}
        <div style={{ padding: '0 clamp(6px, 1.5vw, 8px)', display: 'flex', flexDirection: 'column', gap: 1 }}>
          {sessions.length === 0 ? (
            <div style={{
              margin: '0 1px', padding: 'clamp(12px, 3vw, 16px) clamp(8px, 2vw, 12px)', borderRadius: 8,
              border: '1px dashed rgba(255,255,255,0.07)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, textAlign: 'center',
            }}>
              <div style={{
                width: 'clamp(24px, 4vw, 32px)', height: 'clamp(24px, 4vw, 32px)', borderRadius: 6, background: '#1c1d1a',
                border: '1px solid rgba(255,255,255,0.07)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4a4946',
              }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <rect x="2" y="2" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="1.2"/>
                  <path d="M5 7h4M7 5v4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                </svg>
              </div>
              <p style={{ fontSize: 'clamp(9px, 1.2vw, 11px)', color: '#4a4946', lineHeight: 1.4 }}>
                No sessions yet.<br />Hit + to start
              </p>
            </div>
          ) : recent.length === 0 ? (
            <p style={{ fontSize: 'clamp(9px, 1.2vw, 11px)', color: '#4a4946', padding: '3px 8px' }}>No matches</p>
          ) : (
            recent.map((session) => {
              const isActive = activeSessionId === session.id
              return (
                <div
                  key={session.id}
                  style={{
                    ...S.rowBase,
                    padding: 'clamp(5px, 1.5vw, 7px) clamp(6px, 1.5vw, 10px)',
                    gap: 6,
                    background: isActive ? 'rgba(45,92,74,0.4)' : 'transparent',
                    borderColor: isActive ? 'rgba(110,231,183,0.18)' : 'transparent',
                  }}
                  className="session-row"
                  onClick={() => handleSessionSelect(session.id)}
                  role="button"
                  aria-label={`Switch to: ${session.title}`}
                  aria-current={isActive ? 'page' : undefined}
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && handleSessionSelect(session.id)}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'
                    }
                    const actions = e.currentTarget.querySelector<HTMLElement>('.row-actions')
                    if (actions) actions.style.opacity = '1'
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'transparent'
                      e.currentTarget.style.borderColor = 'transparent'
                    }
                    const actions = e.currentTarget.querySelector<HTMLElement>('.row-actions')
                    if (actions) actions.style.opacity = '0'
                  }}
                >
                  {/* Dot */}
                  <div style={{
                    width: isActive ? 5 : 4, height: isActive ? 5 : 4,
                    borderRadius: '50%', flexShrink: 0, transition: 'all 0.15s',
                    background: isActive ? '#34D399' : 'rgba(255,255,255,0.18)',
                    boxShadow: isActive ? '0 0 6px rgba(52,211,153,0.7)' : 'none',
                  }} aria-hidden="true" />

                  {/* Title */}
                  <span style={{
                    fontSize: 'clamp(10px, 1.5vw, 12px)', fontWeight: 500, flex: 1,
                    color: isActive ? '#E8E6E0' : '#8A8880',
                    overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis',
                    transition: 'color 0.12s', paddingRight: 'clamp(20px, 4vw, 28px)',
                  }}>
                    {session.title}
                  </span>

                  {/* Actions */}
                  <div
                    className="row-actions"
                    style={{
                      position: 'absolute', right: 'clamp(4px, 1vw, 8px)', top: '50%', transform: 'translateY(-50%)',
                      display: 'flex', gap: 1, opacity: 0, transition: 'opacity 0.12s',
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      aria-label="Rename" title="Rename"
                      style={{ ...S.actBtn, width: 16, height: 16 }}
                      onClick={() => handleRename(session.id, session.title)}
                      onMouseEnter={(e) => { e.currentTarget.style.color = '#E8E6E0'; e.currentTarget.style.background = 'rgba(255,255,255,0.06)' }}
                      onMouseLeave={(e) => { e.currentTarget.style.color = '#4a4946'; e.currentTarget.style.background = 'transparent' }}
                    >
                      <svg width="9" height="9" viewBox="0 0 10 10" fill="none">
                        <path d="M1.5 8h2L8 3.5 6.5 2l-5 5V8z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round"/>
                        <path d="M6.2 2.3L7.7 3.8" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
                      </svg>
                    </button>
                    <button
                      aria-label="Delete" title="Delete"
                      style={{ ...S.actBtn, width: 16, height: 16 }}
                      onClick={() => deleteSession(session.id)}
                      onMouseEnter={(e) => { e.currentTarget.style.color = '#F87171'; e.currentTarget.style.background = 'rgba(248,113,113,0.1)' }}
                      onMouseLeave={(e) => { e.currentTarget.style.color = '#4a4946'; e.currentTarget.style.background = 'transparent' }}
                    >
                      <svg width="8" height="8" viewBox="0 0 9 9" fill="none">
                        <path d="M1 1l7 7M8 1L1 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                      </svg>
                    </button>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </section>

      {/* Divider */}
      <div style={{ height: 1, background: 'rgba(255,255,255,0.05)', margin: 'clamp(6px, 1.5vw, 10px) clamp(10px, 2vw, 14px)' }} aria-hidden="true" />

      {/* ══ TEMPLATES ══ */}
      <section aria-label="Prompt templates">
        <SectionLabel>Templates</SectionLabel>
        <div style={{ padding: '0 clamp(6px, 1.5vw, 8px)', display: 'flex', flexDirection: 'column', gap: 1 }}>
          {PROMPT_TEMPLATES.map((tpl) => {
            const c = CHIP_COLOR[tpl.category] ?? { bg: 'rgba(255,255,255,0.06)', fg: '#8A8880' }
            return (
              <div
                key={tpl.id}
                role="button"
                tabIndex={0}
                aria-label={`${tpl.title} — ${tpl.description}`}
                title={tpl.description}
                className="tpl-row"
                style={{
                  ...S.rowBase,
                  padding: 'clamp(5px, 1.5vw, 7px) clamp(6px, 1.5vw, 10px)',
                  gap: 6,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'
                  const arrow = e.currentTarget.querySelector<HTMLElement>('.tpl-arrow')
                  if (arrow) { arrow.style.opacity = '1'; arrow.style.transform = 'translateX(0)' }
                  const chip = e.currentTarget.querySelector<HTMLElement>('.tpl-chip')
                  if (chip) chip.style.transform = 'scale(1.1)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.borderColor = 'transparent'
                  const arrow = e.currentTarget.querySelector<HTMLElement>('.tpl-arrow')
                  if (arrow) { arrow.style.opacity = '0'; arrow.style.transform = 'translateX(-4px)' }
                  const chip = e.currentTarget.querySelector<HTMLElement>('.tpl-chip')
                  if (chip) chip.style.transform = 'scale(1)'
                }}
              >
                {/* Icon chip */}
                <div
                  className="tpl-chip"
                  aria-hidden="true"
                  style={{
                    width: 'clamp(20px, 3vw, 26px)', height: 'clamp(20px, 3vw, 26px)', borderRadius: 6, flexShrink: 0,
                    background: c.bg, border: '1px solid rgba(255,255,255,0.07)',
                    color: c.fg, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'transform 0.15s',
                  }}
                >
                  {ICON[tpl.category]}
                </div>

                <span style={{ fontSize: 'clamp(10px, 1.5vw, 12px)', fontWeight: 500, color: '#8A8880', flex: 1, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis', transition: 'color 0.12s', minWidth: 0 }}>
                  {tpl.title}
                </span>

                <svg
                  className="tpl-arrow"
                  style={{ opacity: 0, transform: 'translateX(-4px)', transition: 'all 0.15s', color: '#4a4946', flexShrink: 0, display: 'none' }}
                  width="10" height="10" viewBox="0 0 10 10" fill="none"
                >
                  <path d="M2.5 5h5M5 2.5l2.5 2.5L5 7.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            )
          })}
        </div>
      </section>

      <div style={{ height: 'clamp(6px, 1.5vw, 8px)' }} aria-hidden="true" />

      <style>{`
        @media (hover: hover) {
          .tpl-arrow {
            display: block;
          }
        }
        @media (max-width: 640px) {
          .tpl-arrow {
            display: none !important;
          }
        }
      `}</style>
    </div>
  )
}