'use client'

import { useState } from 'react'

const FAQS = [
  {
    q: 'Do I need an API key to use AugePrompt?',
    a: 'On the Free plan, yes — you bring your own OpenAI, Anthropic, or other API key. You can also run a local model with Ollama (Mistral, Llama 3, etc.) at zero cost. On the Pro plan, the hosted API is included — no setup needed.',
  },
  {
    q: 'What AI models does AugePrompt support?',
    a: "It's model-agnostic. On Free: OpenAI (GPT-4o, GPT-4o-mini), Anthropic (Claude), or any local model via Ollama. On Pro: a hosted model is included, optimized for prompt engineering tasks.",
  },
  {
    q: 'What languages are supported?',
    a: 'AugePrompt detects and processes prompts in 10+ languages including English, French, Arabic, Spanish, German, Italian, Portuguese, Chinese, Japanese, and more. The optimized output is returned in the same language as your input.',
  },
  {
    q: 'What are CRISPY, CLEAR, CARE frameworks?',
    a: 'These are structured prompt engineering frameworks. CRISPY = Context, Role, Instruction, Specifics, Parameters, Yield. CLEAR = Context, List, Elaborate, Articulate, Refine. CARE = Context, Action, Result, Example. Each structures your request differently — AugePrompt generates all of them and picks the best-scoring one automatically.',
  },
  {
    q: 'Is my data stored or used to train models?',
    a: "On the Free plan, your prompts go directly to your own API key — they're subject to that provider's privacy policy, not ours. On Pro, prompts are processed through our hosted API and stored in your personal session history only. We never use your prompts to train any models.",
  },
  {
    q: 'Can I cancel the Pro plan anytime?',
    a: 'Yes — cancel anytime with no penalty. Your Pro features stay active until the end of the billing period, then you drop back to the Free plan automatically.',
  },
]

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      style={{ background: 'var(--light)', padding: '100px 24px' }}
    >
      <div className="lp-container">
        <div style={{ textAlign: 'center', marginBottom: 48 }} className="reveal">
          <div className="section-tag light" style={{ margin: '0 auto 16px', display: 'inline-flex' }}>FAQ</div>
          <h2 className="section-title light" id="faq-title">Common questions</h2>
        </div>

        <div className="reveal" style={{ maxWidth: 680, margin: '0 auto' }} role="list">
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i
            return (
              <div key={i} role="listitem" style={{ borderBottom: '1px solid var(--light-3)' }}>
                <button
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  style={{
                    width: '100%', display: 'flex', alignItems: 'center',
                    justifyContent: 'space-between', gap: 16,
                    padding: '20px 0', fontSize: 15, fontWeight: 500,
                    color: isOpen ? '#0a5c38' : 'var(--light-text)',
                    background: 'none', border: 'none', cursor: 'pointer',
                    textAlign: 'left', fontFamily: 'var(--sans)',
                    transition: 'color 0.15s',
                  }}
                  onMouseEnter={(e) => { if (!isOpen) e.currentTarget.style.color = '#0a5c38' }}
                  onMouseLeave={(e) => { if (!isOpen) e.currentTarget.style.color = 'var(--light-text)' }}
                >
                  {faq.q}
                  <span style={{
                    fontSize: 20, color: isOpen ? '#0a5c38' : 'var(--light-muted)',
                    flexShrink: 0, transition: 'transform 0.2s',
                    transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                    display: 'inline-block',
                  }} aria-hidden="true">
                    +
                  </span>
                </button>
                {isOpen && (
                  <div style={{
                    fontSize: 14, color: 'var(--light-muted)', lineHeight: 1.7, paddingBottom: 20,
                  }} role="region">
                    {faq.a}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}