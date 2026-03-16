const TAGS = ['Prompt Engineering', 'Web Development', 'DevOps', 'AI Integration', 'LLMs', 'Continuous Learning']

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      style={{ padding: '100px 24px', background: 'var(--dark-2)' }}
    >
      <div className="lp-container">
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: 80, alignItems: 'center', maxWidth: 960, margin: '0 auto',
        }} className="lp-about-grid">

          {/* Avatar column */}
          <div className="reveal" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
            <div style={{
              width: 140, height: 140, borderRadius: 24,
              background: 'linear-gradient(135deg, var(--accent-dim), #1a3d2e)',
              border: '1px solid rgba(52,211,153,0.25)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--serif, Syne, sans-serif)', fontSize: 52, fontWeight: 700,
              color: 'var(--accent)', letterSpacing: '-0.02em',
            }} aria-label="Farah Rihane initials FR">
              FR
            </div>
            <div>
              <div style={{ fontFamily: 'var(--serif, Syne, sans-serif)', fontSize: 22, fontWeight: 700, color: 'var(--white)', textAlign: 'center', letterSpacing: '-0.01em' }}>
                Farah Rihane
              </div>
              <div style={{ fontSize: 13, color: 'var(--accent)', textAlign: 'center', fontWeight: 500, letterSpacing: '0.04em', marginTop: 4 }}>
                Software Engineer
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }} role="list" aria-label="Social links">
              {[
                {
                  href: 'https://github.com/FarahR01',
                  label: "Farah's GitHub profile",
                  icon: (
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
                    </svg>
                  ),
                  text: 'GitHub',
                },
                {
                  href: 'https://www.linkedin.com/in/farah-rihane/',
                  label: "Farah's LinkedIn profile",
                  icon: (
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                      <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 01.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z"/>
                    </svg>
                  ),
                  text: 'LinkedIn',
                },
              ].map((s) => (
                <a
                  key={s.text}
                  href={s.href}
                  target="_blank" rel="noopener noreferrer"
                  role="listitem" aria-label={s.label}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 6,
                    fontSize: 12, color: 'rgba(249,247,243,0.5)',
                    textDecoration: 'none', padding: '7px 14px', borderRadius: 8,
                    border: '1px solid var(--dark-border)', background: 'var(--dark-3)',
                    transition: 'all 0.15s', fontWeight: 500,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--white)'
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'
                    e.currentTarget.style.background = 'var(--dark-4)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(249,247,243,0.5)'
                    e.currentTarget.style.borderColor = 'var(--dark-border)'
                    e.currentTarget.style.background = 'var(--dark-3)'
                  }}
                >
                  {s.icon}
                  {s.text}
                </a>
              ))}
            </div>
          </div>

          {/* Content column */}
          <div className="reveal" id="about-title">
            <div className="section-tag">The creator</div>
            <h2 className="section-title dark" style={{ marginBottom: 20 }}>
              Built from a real frustration
            </h2>
            {[
              <>I'm a <strong style={{ color: 'var(--white)', fontWeight: 500 }}>Software Engineer</strong> with a background in web development, programming, and DevOps. I've always been motivated by staying ahead of the curve — technology moves fast, and I love keeping up with it.</>,
              <>Like a lot of developers, I use AI agents daily — ChatGPT, Gemini, Grok. But I kept running into the same wall: <strong style={{ color: 'var(--white)', fontWeight: 500 }}>vague answers, hallucinations, misunderstood requests.</strong> The AI wasn't the problem — my prompts were.</>,
              <>After completing an <strong style={{ color: 'var(--white)', fontWeight: 500 }}>Intro to AI certification on DataCamp</strong>, I learned about prompt engineering frameworks, how to avoid false information, and how to structure requests properly. That knowledge changed everything. So I built AugePrompt — to make that knowledge available to everyone, automatically.</>,
            ].map((para, i) => (
              <p key={i} style={{ fontSize: 15, color: 'rgba(249,247,243,0.65)', lineHeight: 1.75, marginBottom: 28 }}>
                {para}
              </p>
            ))}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }} role="list" aria-label="Skills and interests">
              {TAGS.map((tag) => (
                <span key={tag} role="listitem" style={{
                  fontSize: 11, fontWeight: 500,
                  background: 'var(--dark-3)', border: '1px solid var(--dark-border)',
                  color: 'rgba(249,247,243,0.55)', padding: '4px 12px', borderRadius: 20,
                }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>

      <style>{`
        @media (max-width: 768px) { .lp-about-grid { grid-template-columns: 1fr !important; gap: 40px !important; } }
      `}</style>
    </section>
  )
}