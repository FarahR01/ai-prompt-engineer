'use client'

import Link from 'next/link'

const FREE_FEATURES: { included: boolean; text: string }[] = [
  { included: true,  text: 'Unlimited prompts (your API key)' },
  { included: true,  text: 'All 5 frameworks — CRISPY, CLEAR, CARE, COAST, CoT' },
  { included: true,  text: 'Local AI via Ollama (Mistral, Llama 3…)' },
  { included: true,  text: 'Prompt quality scoring (4 criteria)' },
  { included: true,  text: '10+ languages auto-detected' },
  { included: false, text: 'Prompt memory & similarity search' },
  { included: false, text: 'Analytics dashboard' },
]

const PRO_FEATURES: string[] = [
  'Everything in Free',
  'Hosted AI — no API key needed',
  '1,000 prompts / month',
  'Prompt memory (vector search, Phase 17)',
  'Analytics dashboard (Phase 18)',
  'Self-improving loop (Phase 16)',
  'Priority support',
]

function CheckIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true" style={{ flexShrink: 0, marginTop: 1 }}>
      <path d="M2 6.5l3 3 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function CrossIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true" style={{ flexShrink: 0, marginTop: 2 }}>
      <path d="M1.5 1.5l8 8M9.5 1.5l-8 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  )
}

export function PricingSection() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      style={{ background: 'var(--light-2)', padding: '100px 24px' }}
    >
      <div className="lp-container">

        {/* Header */}
        <div style={{ textAlign: 'center' }} className="l-reveal">
          <div
            className="section-tag light"
            style={{ margin: '0 auto 16px', display: 'inline-flex' }}
          >
            Pricing
          </div>
          <h2
            className="section-title light"
            id="pricing-title"
            style={{ marginBottom: 12 }}
          >
            Simple, honest pricing
          </h2>
          <p
            className="section-sub light"
            style={{ margin: '0 auto 40px', textAlign: 'center' }}
          >
            Start free with your own AI — upgrade when you need more
          </p>
        </div>

        {/* Cards grid */}
        <div
          className="l-reveal"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 16,
            maxWidth: 820,
            margin: '0 auto',
          }}
        >

          {/* ── Free ── */}
          <div
            style={{
              background: 'var(--light)',
              border: '1px solid var(--light-3)',
              borderRadius: 16, padding: 32,
              position: 'relative',
              transition: 'transform 0.18s',
              display: 'flex', flexDirection: 'column',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)' }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)' }}
          >
            <div style={{
              fontSize: 11, fontWeight: 600, letterSpacing: '0.1em',
              textTransform: 'uppercase', marginBottom: 12,
              color: 'var(--light-muted)',
            }}>
              Free
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 4 }}>
              <span style={{
                fontFamily: 'var(--serif, Syne, sans-serif)',
                fontSize: 42, fontWeight: 800,
                letterSpacing: '-0.03em', lineHeight: 1,
                color: 'var(--light-text)',
              }}>
                $0
              </span>
            </div>
            <div style={{ fontSize: 13, color: 'var(--light-muted)', marginBottom: 6 }}>forever</div>

            <div style={{
              fontSize: 11, lineHeight: 1.5,
              background: 'var(--light-2)', color: 'var(--light-muted)',
              padding: '7px 10px', borderRadius: 7, marginBottom: 24,
            }}>
              Requires your own API key or a local model via Ollama — you control your costs completely.
            </div>

            <div style={{ height: 1, background: 'var(--light-3)', marginBottom: 20 }} />

            <ul style={{ listStyle: 'none', marginBottom: 28, flex: 1 }} aria-label="Free plan features">
              {FREE_FEATURES.map((f) => (
                <li key={f.text} style={{
                  display: 'flex', alignItems: 'flex-start', gap: 8,
                  fontSize: 13, lineHeight: 1.5, marginBottom: 10,
                  color: 'var(--light-muted)',
                }}>
                  <span style={{ color: f.included ? '#34D399' : '#ccc' }} aria-label={f.included ? 'Included' : 'Not included'}>
                    {f.included ? <CheckIcon /> : <CrossIcon />}
                  </span>
                  {f.text}
                </li>
              ))}
            </ul>

            <button
              onClick={() => { window.location.href = '/register' }}
              style={{
                width: '100%', padding: 12, borderRadius: 10,
                fontFamily: 'var(--sans)', fontSize: 14, fontWeight: 600,
                cursor: 'pointer',
                background: 'var(--light-2)', color: 'var(--light-text)',
                border: '1px solid var(--light-3)', transition: 'background 0.15s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--light-3)' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--light-2)' }}
            >
              Get started free
            </button>
          </div>

          {/* ── Pro ── */}
          <div
            style={{
              background: 'var(--dark-2)',
              border: '1px solid rgba(52,211,183,0.3)',
              borderRadius: 16, padding: 32,
              position: 'relative', color: 'var(--white)',
              transition: 'transform 0.18s',
              display: 'flex', flexDirection: 'column',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)' }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)' }}
          >
            {/* Most popular badge */}
            <div
              aria-label="Recommended plan"
              style={{
                position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)',
                background: 'var(--accent)', color: '#0a2e1f',
                fontSize: 10, fontWeight: 700, letterSpacing: '0.08em',
                textTransform: 'uppercase', padding: '4px 14px',
                borderRadius: 20, whiteSpace: 'nowrap',
              }}
            >
              Most popular
            </div>

            <div style={{
              fontSize: 11, fontWeight: 600, letterSpacing: '0.1em',
              textTransform: 'uppercase', marginBottom: 12,
              color: 'var(--accent)',
            }}>
              Pro
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 4 }}>
              <span style={{
                fontFamily: 'var(--serif, Syne, sans-serif)',
                fontSize: 42, fontWeight: 800,
                letterSpacing: '-0.03em', lineHeight: 1,
                color: 'var(--white)',
              }}>
                $9
              </span>
            </div>
            <div style={{ fontSize: 13, color: 'rgba(249,247,243,0.5)', marginBottom: 6 }}>
              per month
            </div>

            <div style={{
              fontSize: 11, lineHeight: 1.5,
              background: 'rgba(52,211,153,0.08)', color: 'rgba(249,247,243,0.6)',
              padding: '7px 10px', borderRadius: 7, marginBottom: 24,
            }}>
              Hosted AI included — no setup, no key management. Just open and prompt.
            </div>

            <div style={{ height: 1, background: 'var(--dark-border)', marginBottom: 20 }} />

            <ul style={{ listStyle: 'none', marginBottom: 28, flex: 1 }} aria-label="Pro plan features">
              {PRO_FEATURES.map((f) => (
                <li key={f} style={{
                  display: 'flex', alignItems: 'flex-start', gap: 8,
                  fontSize: 13, lineHeight: 1.5, marginBottom: 10,
                  color: 'rgba(249,247,243,0.75)',
                }}>
                  <span style={{ color: 'var(--accent)' }} aria-label="Included">
                    <CheckIcon />
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <button
              onClick={() => { window.location.href = '/register?plan=pro' }}
              style={{
                width: '100%', padding: 12, borderRadius: 10,
                fontFamily: 'var(--sans)', fontSize: 14, fontWeight: 600,
                cursor: 'pointer', border: 'none',
                background: 'var(--accent)', color: '#0a2e1f',
                transition: 'background 0.15s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = '#5DDFAD' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--accent)' }}
            >
              Start Pro — $9/mo
            </button>
          </div>

        </div>

        {/* Footer note */}
        <p
          className="l-reveal"
          style={{
            textAlign: 'center', fontSize: 12,
            color: 'var(--light-muted)', marginTop: 24,
          }}
        >
          No credit card required for Free. Cancel Pro anytime.
        </p>

      </div>
    </section>
  )
}