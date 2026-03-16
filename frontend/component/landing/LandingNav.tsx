'use client'

import Link from 'next/link'
import { AugeLogo } from '../ui/Augelogo'

const LINKS = [
  { href: '#features',  label: 'Features'      },
  { href: '#how',       label: 'How it works'  },
  { href: '#pricing',   label: 'Pricing'       },
  { href: '#about',     label: 'About'         },
  { href: '#faq',       label: 'FAQ'           },
]

export function LandingNav() {
  return (
    <nav
      role="navigation"
      aria-label="Main navigation"
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: 'rgba(14,15,13,0.85)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 60, maxWidth: 1120, margin: '0 auto', padding: '0 24px',
      }}>

        {/* Logo */}
        <Link href="/" aria-label="AugePrompt home" style={{
          display: 'flex', alignItems: 'center', gap: 10,
          fontFamily: 'var(--serif, Syne, sans-serif)',
          fontSize: 16, fontWeight: 700,
          color: '#F9F7F3', textDecoration: 'none', letterSpacing: '-0.01em',
        }}>
          <div style={{ position: 'relative' }}>
            <div style={{
              position: 'absolute', inset: 0, borderRadius: 9,
              filter: 'blur(5px)', background: 'rgba(52,211,153,0.2)',
            }} aria-hidden="true" />
            <AugeLogo size={30} style={{ position: 'relative', display: 'block' }} />
          </div>
          AugePrompt
        </Link>

        {/* Nav links — hidden on mobile */}
        <ul style={{ display: 'flex', alignItems: 'center', gap: 28, listStyle: 'none' }}
          className="lp-nav-links">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} style={{
                fontSize: 13, color: 'rgba(249,247,243,0.65)',
                textDecoration: 'none', transition: 'color 0.15s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = '#F9F7F3' }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(249,247,243,0.65)' }}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Link href="/login" style={{
            fontSize: 13, color: 'rgba(249,247,243,0.65)',
            textDecoration: 'none', fontWeight: 500, transition: 'color 0.15s',
          }}
          onMouseEnter={(e: any) => { e.currentTarget.style.color = '#F9F7F3' }}
          onMouseLeave={(e: any) => { e.currentTarget.style.color = 'rgba(249,247,243,0.65)' }}
          >
            Log in
          </Link>
          <Link href="/register" className="btn-primary" style={{ padding: '9px 18px', fontSize: 13 }}>
            Get started free
          </Link>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) { .lp-nav-links { display: none !important; } }
      `}</style>
    </nav>
  )
}