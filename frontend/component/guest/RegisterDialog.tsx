'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { useGuestLimitContext } from './GuestLimitContext'
import { AugeLogo } from '../ui/Augelogo'

const PERKS = [
  'Unlimited prompts with your own API key',
  'All 5 frameworks — CRISPY, CLEAR, CARE, COAST, CoT',
  'Prompt quality scoring on every result',
  '10+ languages auto-detected',
]

export function RegisterDialog() {
  const { showRegisterDialog, dismissDialog } = useGuestLimitContext()
  const dialogRef  = useRef<HTMLDivElement>(null)
  const closeRef   = useRef<HTMLButtonElement>(null)

  /* Trap focus + close on Escape */
  useEffect(() => {
    if (!showRegisterDialog) return

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismissDialog()
    }
    window.addEventListener('keydown', handleKey)
    closeRef.current?.focus()
    return () => window.removeEventListener('keydown', handleKey)
  }, [showRegisterDialog, dismissDialog])

  /* Prevent body scroll while open */
  useEffect(() => {
    document.body.style.overflow = showRegisterDialog ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [showRegisterDialog])

  if (!showRegisterDialog) return null

  return (
    /* Backdrop */
    <div
      role="presentation"
      onClick={(e) => { if (e.target === e.currentTarget) dismissDialog() }}
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        background: 'rgba(0,0,0,0.65)',
        backdropFilter: 'blur(6px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '24px 16px',
        animation: 'dialogBackdropIn 0.2s ease both',
      }}
    >
      {/* Dialog card */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        aria-describedby="dialog-desc"
        style={{
          background: '#161714',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 16, padding: '32px 28px',
          maxWidth: 440, width: '100%',
          position: 'relative',
          animation: 'dialogCardIn 0.25s cubic-bezier(0.16,1,0.3,1) both',
          boxShadow: '0 0 0 1px rgba(255,255,255,0.03), 0 32px 64px rgba(0,0,0,0.6)',
        }}
      >
        {/* Close button */}
        <button
          ref={closeRef}
          onClick={dismissDialog}
          aria-label="Close dialog"
          style={{
            position: 'absolute', top: 14, right: 14,
            width: 28, height: 28, borderRadius: 8,
            border: '1px solid rgba(255,255,255,0.08)',
            background: 'transparent', color: '#555450',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', transition: 'all 0.12s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = '#E8E6E0'
            e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = '#555450'
            e.currentTarget.style.background = 'transparent'
          }}
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
            <path d="M1 1l8 8M9 1L1 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>

        {/* Header */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: 24 }}>
          {/* Logo + glow */}
          <div style={{ position: 'relative', marginBottom: 16 }}>
            <div style={{
              position: 'absolute', inset: 0, borderRadius: 14,
              filter: 'blur(10px)', background: 'rgba(52,211,153,0.22)',
            }} aria-hidden="true" />
            <AugeLogo size={52} style={{ position: 'relative', display: 'block' }} />
          </div>

          {/* Eyebrow */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            fontSize: 11, fontWeight: 600, letterSpacing: '0.08em',
            textTransform: 'uppercase', color: '#34D399',
            background: 'rgba(52,211,153,0.08)',
            border: '1px solid rgba(52,211,153,0.2)',
            padding: '3px 12px', borderRadius: 20, marginBottom: 14,
          }}>
            <span style={{
              width: 5, height: 5, borderRadius: '50%', background: '#34D399',
              animation: 'dotPulse 1.5s ease-in-out infinite',
            }} aria-hidden="true" />
            Free prompt used
          </div>

          <h2
            id="dialog-title"
            style={{
              fontSize: 22, fontWeight: 700, color: '#E8E6E0',
              letterSpacing: '-0.4px', lineHeight: 1.2, marginBottom: 10,
            }}
          >
            You've seen what AugePrompt can do
          </h2>

          <p
            id="dialog-desc"
            style={{ fontSize: 14, color: '#8A8880', lineHeight: 1.65, maxWidth: 340 }}
          >
            Create a free account to keep optimizing — unlimited prompts with your own API key, all frameworks, no credit card.
          </p>
        </div>

        {/* Perk list */}
        <ul style={{ listStyle: 'none', marginBottom: 24, display: 'flex', flexDirection: 'column', gap: 9 }}>
          {PERKS.map((p) => (
            <li key={p} style={{ display: 'flex', alignItems: 'flex-start', gap: 9, fontSize: 13, color: '#8A8880', lineHeight: 1.5 }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" style={{ flexShrink: 0, marginTop: 1 }}>
                <circle cx="7" cy="7" r="6" fill="rgba(52,211,153,0.12)" stroke="rgba(52,211,153,0.25)" strokeWidth="1"/>
                <path d="M4.5 7l2 2 3-3" stroke="#34D399" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {p}
            </li>
          ))}
        </ul>

        {/* CTA buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <Link
            href="/register"
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              padding: '12px 24px', borderRadius: 10,
              background: 'linear-gradient(135deg, rgba(45,92,74,0.9), rgba(30,61,47,0.9))',
              border: '1px solid rgba(110,231,183,0.28)',
              color: '#34D399', fontSize: 14, fontWeight: 600,
              textDecoration: 'none', transition: 'all 0.15s',
              boxShadow: '0 0 16px rgba(52,211,153,0.12)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(110,231,183,0.45)'
              e.currentTarget.style.boxShadow = '0 0 24px rgba(52,211,153,0.2)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(110,231,183,0.28)'
              e.currentTarget.style.boxShadow = '0 0 16px rgba(52,211,153,0.12)'
            }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M7 1v12M2 6l5-5 5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Create free account
          </Link>

          <Link
            href="/login"
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: '11px 24px', borderRadius: 10,
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.07)',
              color: '#8A8880', fontSize: 14, fontWeight: 500,
              textDecoration: 'none', transition: 'all 0.15s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#E8E6E0'
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.14)'
              e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#8A8880'
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
              e.currentTarget.style.background = 'transparent'
            }}
          >
            Already have an account? Log in
          </Link>

          <button
            onClick={dismissDialog}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontSize: 12, color: '#555450', padding: '6px 0',
              transition: 'color 0.15s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = '#8A8880' }}
            onMouseLeave={(e) => { e.currentTarget.style.color = '#555450' }}
          >
            Maybe later
          </button>
        </div>

        {/* Privacy note */}
        <p style={{ textAlign: 'center', fontSize: 11, color: '#3d3b38', marginTop: 14 }}>
          No credit card required · Your prompts stay private
        </p>
      </div>

      <style>{`
        @keyframes dialogBackdropIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes dialogCardIn {
          from { opacity: 0; transform: translateY(16px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes dotPulse {
          0%,100% { opacity: 1; }
          50%      { opacity: 0.4; }
        }
      `}</style>
    </div>
  )
}