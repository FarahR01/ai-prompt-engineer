import Link from 'next/link'

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      style={{
        minHeight: '100vh',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        textAlign: 'center', padding: '100px 24px 80px',
        position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Glow blob */}
      <div aria-hidden="true" style={{
        position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)',
        width: 600, height: 400,
        background: 'radial-gradient(ellipse, rgba(52,211,153,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

        {/* Eyebrow */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          fontSize: 12, fontWeight: 500, letterSpacing: '0.08em',
          textTransform: 'uppercase', color: 'var(--accent)',
          background: 'var(--accent-soft)', border: '1px solid rgba(52,211,153,0.2)',
          padding: '5px 14px', borderRadius: 20, marginBottom: 28,
          animation: 'lp-fadeUp 0.6s ease both',
        }}>
          <span style={{
            width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)',
            animation: 'lp-pulse 2s ease-in-out infinite',
          }} aria-hidden="true" />
          Now in beta — try 1 prompt free
        </div>

        {/* Title */}
        <h1
          id="hero-title"
          style={{
            fontFamily: 'var(--serif, Syne, sans-serif)',
            fontSize: 'clamp(42px, 7vw, 80px)',
            fontWeight: 800, lineHeight: 1.05,
            letterSpacing: '-0.03em', color: 'var(--white)',
            maxWidth: 820, marginBottom: 24,
            animation: 'lp-fadeUp 0.6s ease 0.1s both',
          }}
        >
          Turn any rough idea into a{' '}
          <span style={{ color: 'var(--accent)' }}>perfect AI prompt</span>
        </h1>

        {/* Subtitle */}
        <p style={{
          fontSize: 'clamp(16px, 2vw, 19px)', color: 'rgba(249,247,243,0.6)',
          maxWidth: 540, lineHeight: 1.65, marginBottom: 40, fontWeight: 400,
          animation: 'lp-fadeUp 0.6s ease 0.2s both',
        }}>
          Stop getting vague, wrong, or hallucinated answers. AugePrompt transforms
          your messy requests into structured, professional prompts using proven frameworks —
          in any language.
        </p>

        {/* CTAs */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 12,
          flexWrap: 'wrap', justifyContent: 'center', marginBottom: 60,
          animation: 'lp-fadeUp 0.6s ease 0.3s both',
        }}>
          {/*
            ↓ Opens /chat directly — guest gets 1 free prompt.
              After that, RegisterDialog appears automatically.
          */}
          <Link
            href="/chat"
            className="btn-primary"
            aria-label="Try AugePrompt free — opens the chat, no sign-up needed for first prompt"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M7 1v12M2 6l5-5 5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Try free — no sign up
          </Link>
          <a href="#how" className="btn-ghost">See how it works</a>
        </div>

        {/* Trust strip */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 20,
          flexWrap: 'wrap', justifyContent: 'center',
          animation: 'lp-fadeUp 0.6s ease 0.4s both',
        }} role="list" aria-label="Key facts">
          {[
            'CRISPY · CLEAR · CARE · COAST frameworks',
            '10+ languages supported',
            'Works with any AI model',
          ].map((item) => (
            <div key={item} role="listitem" style={{
              display: 'flex', alignItems: 'center', gap: 6,
              fontSize: 12, color: 'rgba(249,247,243,0.4)',
            }}>
              <span style={{ color: 'var(--accent)' }} aria-hidden="true">✦</span>
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}