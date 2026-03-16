const FEATURES = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.4"/>
        <ellipse cx="10" cy="10" rx="3.5" ry="8" stroke="currentColor" strokeWidth="1.4"/>
        <path d="M2 10h16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
    name: 'Any language',
    desc: 'Write in French, Arabic, Spanish, English — AugePrompt detects your language automatically and processes it natively.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M4 6h12M4 10h8M4 14h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="15" cy="14" r="3" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M14 14l.8.8 1.4-1.6" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    name: 'Prompt cleaning',
    desc: 'Grammar fixed, filler removed, meaning preserved. Your rough idea becomes a clear, structured request before the framework even touches it.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.4"/>
        <path d="M12 12l4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        <path d="M6 8h4M8 6v4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
    name: 'Intent detection',
    desc: 'The system understands what you actually want — coding help, an email, research, data analysis — and adapts the framework accordingly.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M10 2v16M4 8l6-6 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M6 14h8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeOpacity="0.5"/>
        <path d="M7 17h6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeOpacity="0.3"/>
      </svg>
    ),
    name: '5 frameworks',
    desc: 'CRISPY, CLEAR, CARE, COAST, Chain-of-Thought — generated in parallel. The best-scoring one is selected automatically.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M2 16h16M4 16V10m4-6v12m4-8v8m4-4v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    name: 'Quality score',
    desc: 'Every prompt is rated on clarity, completeness, constraints, and structure — so you know exactly how good your prompt is before you send it.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M4 10a6 6 0 0 1 12 0" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M16 10a6 6 0 0 1-12 0" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.4"/>
        <path d="M13.5 7.5l2.5 2.5-2.5 2.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    name: 'Self-improving loop',
    desc: 'Coming in v2 — the system critiques its own output and iterates until the score reaches a threshold. Fully automated prompt refinement.',
  },
]

export function FeaturesSection() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      style={{ background: 'var(--light)', color: 'var(--light-text)', padding: '100px 24px' }}
    >
      <div className="lp-container">
        <div className="reveal">
          <div className="section-tag light">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
              <path d="M5 1l1.2 2.4L9 4.1 6.5 6.5 7.1 9.5 5 8.3 2.9 9.5l.6-3L1 4.1l2.8-.7z"
                stroke="currentColor" strokeWidth="1" fill="none"/>
            </svg>
            Features
          </div>
          <h2 className="section-title light" id="features-title">Everything your prompts need</h2>
          <p className="section-sub light">Stop re-asking the same question 5 times. Get it right on the first try.</p>
        </div>

        <div className="reveal" style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 2,
        }}>
          {FEATURES.map((f, i) => (
            <div
              key={f.name}
              style={{
                padding: '32px 28px',
                background: 'var(--light)',
                border: '1px solid var(--light-3)',
                transition: 'background 0.2s',
                borderRadius: i === 0 ? '12px 0 0 12px' : i === FEATURES.length - 1 ? '0 12px 12px 0' : 0,
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--light-2)' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--light)' }}
            >
              <div style={{
                width: 44, height: 44, borderRadius: 10,
                background: 'rgba(52,211,153,0.12)', border: '1px solid rgba(52,211,153,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#0a5c38', marginBottom: 18,
              }} aria-hidden="true">
                {f.icon}
              </div>
              <div style={{
                fontFamily: 'var(--serif, Syne, sans-serif)',
                fontSize: 18, fontWeight: 600,
                color: 'var(--light-text)', marginBottom: 10, letterSpacing: '-0.01em',
              }}>
                {f.name}
              </div>
              <p style={{ fontSize: 14, color: 'var(--light-muted)', lineHeight: 1.65 }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}