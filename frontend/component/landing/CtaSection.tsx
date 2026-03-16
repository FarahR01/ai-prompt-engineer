import Link from 'next/link'
import { AugeLogo } from '../ui/Augelogo'

export function CtaSection() {
  return (
    <section
      aria-labelledby="cta-title"
      style={{ background: 'var(--dark)', padding: '100px 24px', textAlign: 'center' }}
    >
      <div className="lp-container" style={{ position: 'relative' }}>
        {/* Glow */}
        <div aria-hidden="true" style={{
          width: 500, height: 300, margin: '0 auto',
          background: 'radial-gradient(ellipse, rgba(52,211,153,0.1) 0%, transparent 70%)',
          position: 'absolute', left: '50%', transform: 'translateX(-50%)', pointerEvents: 'none',
        }} />

        <div className="reveal" style={{ position: 'relative' }}>
          <h2 id="cta-title" style={{
            fontFamily: 'var(--serif, Syne, sans-serif)',
            fontSize: 'clamp(32px, 5vw, 56px)',
            fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--white)',
            maxWidth: 600, margin: '0 auto 16px', lineHeight: 1.1,
          }}>
            Your next prompt deserves to work
          </h2>
          <p style={{
            fontSize: 16, color: 'rgba(249,247,243,0.5)', marginBottom: 36,
            maxWidth: 400, marginLeft: 'auto', marginRight: 'auto',
          }}>
            One free prompt. No sign-up. See the difference immediately.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            <a href="#demo" className="btn-primary">Try it now — free</a>
            <Link href="/register" className="btn-ghost">Create account</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export function LandingFooter() {
  return (
    <footer
      role="contentinfo"
      style={{ background: 'var(--dark-2)', borderTop: '1px solid var(--dark-border)', padding: '32px 24px' }}
    >
      <div style={{
        maxWidth: 1120, margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: 16,
      }}>
        {/* Logo wordmark */}
        <Link href="/" aria-label="AugePrompt" style={{
          display: 'flex', alignItems: 'center', gap: 8,
          fontFamily: 'var(--serif, Syne, sans-serif)', fontSize: 14, fontWeight: 700,
          color: 'rgba(249,247,243,0.5)', textDecoration: 'none',
        }}>
          <AugeLogo size={20} />
          AugePrompt
        </Link>

        <span style={{ fontSize: 12, color: 'rgba(249,247,243,0.3)' }}>
          © 2025 Farah Rihane. All rights reserved.
        </span>

        <nav aria-label="Footer links" style={{ display: 'flex', gap: 20 }}>
          {[
            { href: '#',                                    label: 'Privacy' },
            { href: '#',                                    label: 'Terms' },
            { href: 'https://github.com/FarahR01', label: 'GitHub', external: true },
          ].map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.external ? '_blank' : undefined}
              rel={l.external ? 'noopener noreferrer' : undefined}
              style={{ fontSize: 12, color: 'rgba(249,247,243,0.35)', textDecoration: 'none', transition: 'color 0.15s' }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'rgba(249,247,243,0.7)' }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(249,247,243,0.35)' }}
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}