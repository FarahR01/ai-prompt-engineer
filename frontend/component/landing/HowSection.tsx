const STEPS = [
  { num: '01', name: 'Language detection', desc: 'Auto-detects your language with confidence score' },
  { num: '02', name: 'Prompt cleaning',    desc: 'Grammar, noise, filler — all removed' },
  { num: '03', name: 'Intent detection',   desc: 'Classifies task type and domain' },
  { num: '04', name: 'Framework generation', desc: '5 frameworks built in parallel' },
  { num: '05', name: 'Scoring & selection', desc: 'Best prompt selected by quality score' },
]

export function HowItWorksSection() {
  return (
    <section
      id="how"
      aria-labelledby="how-title"
      style={{ padding: '100px 24px', background: 'var(--dark)' }}
    >
      <div className="lp-container">
        <div style={{ textAlign: 'center' }} className="reveal">
          <div className="section-tag" style={{ margin: '0 auto 16px', display: 'inline-flex' }}>
            Process
          </div>
          <h2 className="section-title dark" id="how-title" style={{ marginBottom: 12 }}>
            From rough idea to perfect prompt
          </h2>
          <p className="section-sub dark" style={{ margin: '0 auto', textAlign: 'center' }}>
            9 steps, fully automated, in seconds
          </p>
        </div>

        {/* Steps row */}
        <div
          className="reveal"
          role="list"
          aria-label="Processing steps"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: 0, position: 'relative', marginTop: 56,
          }}
        >
          {/* Connector line */}
          <div aria-hidden="true" style={{
            position: 'absolute', top: 28, left: '10%', right: '10%',
            height: 1,
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), rgba(45,92,74,0.6), rgba(255,255,255,0.08), transparent)',
          }} />

          {STEPS.map((s) => (
            <div key={s.num} role="listitem" style={{ padding: 24, textAlign: 'center' }}>
              <div style={{
                width: 56, height: 56, borderRadius: '50%',
                background: 'var(--dark-2)', border: '1px solid var(--dark-border)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--mono, JetBrains Mono, monospace)',
                fontSize: 14, fontWeight: 500,
                color: 'var(--accent)', margin: '0 auto 18px',
                position: 'relative', zIndex: 1,
              }} aria-hidden="true">
                {s.num}
              </div>
              <div style={{
                fontFamily: 'var(--serif, Syne, sans-serif)',
                fontSize: 15, fontWeight: 600,
                color: 'var(--white)', marginBottom: 8,
              }}>
                {s.name}
              </div>
              <p style={{ fontSize: 12, color: 'rgba(249,247,243,0.45)', lineHeight: 1.6 }}>
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}