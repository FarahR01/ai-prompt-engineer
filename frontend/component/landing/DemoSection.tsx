'use client'

import Link from 'next/link'
import { AugeLogo } from '../ui'

export function DemoSection() {
  return (
    <section
      id="demo"
      aria-labelledby="demo-title"
      style={{ padding: '0 24px 100px', position: 'relative', zIndex: 1 }}
    >
      <div className="lp-container">

        {/* ── Header ── */}
        <div style={{ textAlign: 'center', marginBottom: 32 }} className="l-reveal">
          <div
            className="section-tag"
            style={{ margin: '0 auto 12px', display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
              <circle cx="5" cy="5" r="4" stroke="currentColor" strokeWidth="1.2"/>
              <path d="M5 2.5v2.75L6.5 7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
            Live demo
          </div>
          <h2
            className="section-title dark"
            id="demo-title"
            style={{ marginBottom: 8 }}
          >
            See it in action
          </h2>
          <p style={{ color: 'rgba(249,247,243,0.45)', fontSize: 15 }}>
            A rough idea — transformed in seconds
          </p>
        </div>

        {/* ── Browser window ── */}
        <div
          className="l-reveal"
          style={{
            maxWidth: 800, margin: '0 auto',
            background: 'var(--dark-2)',
            border: '1px solid var(--dark-border)',
            borderRadius: 16, overflow: 'hidden',
            boxShadow: '0 0 0 1px rgba(255,255,255,0.03), 0 40px 80px rgba(0,0,0,0.5)',
          }}
        >
          {/* Title bar */}
          <div
            role="presentation"
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '12px 16px',
              background: 'var(--dark-3)',
              borderBottom: '1px solid var(--dark-border)',
            }}
          >
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#FF5F57', flexShrink: 0 }} aria-hidden="true" />
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#FEBC2E', flexShrink: 0 }} aria-hidden="true" />
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#28C840', flexShrink: 0 }} aria-hidden="true" />
            <span style={{
              flex: 1, textAlign: 'center',
              fontSize: 12, color: 'rgba(249,247,243,0.3)',
              fontFamily: 'var(--mono, JetBrains Mono, monospace)',
            }}>
              augeprompt.app/chat
            </span>
          </div>

          {/* Chat body */}
          <div style={{ padding: 24 }}>

            {/* Pipeline pills — Phase 1 visual */}
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 18 }}>
              {[
                { label: 'Language detection', done: true },
                { label: 'Prompt cleaning',    done: true },
                { label: 'Intent detection',   done: true },
                { label: 'Framework engine',   done: true },
                { label: 'Scoring',            done: true },
              ].map((pill) => (
                <span
                  key={pill.label}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 5,
                    fontSize: 11, fontWeight: 500,
                    padding: '4px 10px', borderRadius: 99,
                    border: '1px solid rgba(110,231,183,0.25)',
                    color: '#34D399',
                    background: 'rgba(45,92,74,0.2)',
                  }}
                >
                  <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#34D399', flexShrink: 0 }} aria-hidden="true" />
                  {pill.label}
                  <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
                    <path d="M1.5 4l2 2 3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              ))}
            </div>

            {/* User message bubble */}
            <div
              style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 20 }}
              role="article"
              aria-label="User input example"
            >
              <div style={{
                maxWidth: '80%',
                background: 'var(--dark-3)',
                border: '1px solid var(--dark-border)',
                borderRadius: '14px 14px 4px 14px',
                padding: '11px 15px',
                fontSize: 13,
                color: 'rgba(249,247,243,0.85)',
                lineHeight: 1.6,
              }}>
                i need to learn cloud like aws azure gcp but cant afford to pay, need free way to practice and deploy like real job
              </div>
            </div>

            {/* Detection tags — Phase 2 + 4 */}
            <div style={{ display: 'flex', gap: 6, marginBottom: 16, flexWrap: 'wrap' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: 5,
                fontSize: 11, fontWeight: 500,
                background: 'rgba(251,191,36,0.08)', color: '#FBBF24',
                border: '1px solid rgba(251,191,36,0.18)',
                borderRadius: 6, padding: '3px 8px',
              }}>
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true">
                  <circle cx="5.5" cy="5.5" r="4.5" stroke="currentColor" strokeWidth="1.1"/>
                  <ellipse cx="5.5" cy="5.5" rx="2" ry="4.5" stroke="currentColor" strokeWidth="1.1"/>
                  <path d="M1 5.5h9" stroke="currentColor" strokeWidth="1.1"/>
                </svg>
                English · 98%
              </span>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: 5,
                fontSize: 11, fontWeight: 500,
                background: 'rgba(139,92,246,0.1)', color: '#A78BFA',
                border: '1px solid rgba(139,92,246,0.18)',
                borderRadius: 6, padding: '3px 8px',
              }}>
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true">
                  <circle cx="5.5" cy="5.5" r="4.5" stroke="currentColor" strokeWidth="1.1"/>
                  <circle cx="5.5" cy="5.5" r="2"   stroke="currentColor" strokeWidth="1.1"/>
                  <circle cx="5.5" cy="5.5" r="0.7"  fill="currentColor"/>
                </svg>
                Technical — Cloud Setup
              </span>
            </div>

            {/* AI response — CRISPY framework result */}
            <div
              style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}
              role="article"
              aria-label="AugePrompt optimized output"
            >
              <AugeLogo size={28} style={{ flexShrink: 0 }} />

              <div style={{ flex: 1 }}>
                {/* Header row */}
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10,
                }}>
                  <span style={{
                    fontSize: 11, fontWeight: 700, color: '#34D399',
                    textTransform: 'uppercase', letterSpacing: '0.1em',
                  }}>
                    AugePrompt
                  </span>
                  <span style={{
                    fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em',
                    color: '#34D399', background: 'rgba(52,211,153,0.08)',
                    border: '1px solid rgba(52,211,153,0.2)', padding: '2px 8px', borderRadius: 20,
                  }}>
                    CRISPY · 9.1/10
                  </span>
                </div>

                {/* Framework tabs */}
                <div style={{ display: 'flex', gap: 5, marginBottom: 12, flexWrap: 'wrap' }}>
                  {[
                    { id: 'CRISPY', score: 9.1, active: true },
                    { id: 'CLEAR',  score: 8.4, active: false },
                    { id: 'CARE',   score: 7.8, active: false },
                    { id: 'COAST',  score: 8.0, active: false },
                  ].map((tab) => (
                    <span
                      key={tab.id}
                      style={{
                        display: 'inline-flex', alignItems: 'center', gap: 4,
                        fontSize: 11, fontWeight: 600,
                        padding: '4px 10px', borderRadius: 99, cursor: 'default',
                        border: tab.active
                          ? '1px solid rgba(110,231,183,0.25)'
                          : '1px solid rgba(255,255,255,0.08)',
                        background: tab.active ? 'rgba(45,92,74,0.6)' : 'transparent',
                        color: tab.active ? '#34D399' : 'rgba(249,247,243,0.4)',
                      }}
                    >
                      {tab.id}
                      <span style={{
                        fontSize: 10, fontWeight: 700,
                        color: tab.score >= 8 ? '#4ADE80' : tab.score >= 6 ? '#FBBF24' : '#F87171',
                      }}>
                        {tab.score}
                      </span>
                    </span>
                  ))}
                </div>

                {/* Result card — PromptResultCard */}
                <div style={{
                  background: 'var(--dark-3)',
                  border: '1px solid var(--dark-border)',
                  borderRadius: 10, overflow: 'hidden',
                }}>
                  {/* Card header */}
                  <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '8px 12px',
                    background: 'rgba(52,211,153,0.03)',
                    borderBottom: '1px solid var(--dark-border)',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <AugeLogo size={18} />
                      <span style={{ fontSize: 11, fontWeight: 700, color: '#34D399', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                        Optimized Prompt
                      </span>
                      <span style={{
                        fontSize: 10, fontWeight: 600, color: '#34D399',
                        background: 'rgba(45,92,74,0.6)', border: '1px solid rgba(110,231,183,0.22)',
                        borderRadius: 4, padding: '1px 6px',
                      }}>
                        CRISPY
                      </span>
                    </div>
                    <button
                      aria-label="Copy prompt"
                      style={{
                        width: 26, height: 26, borderRadius: 6,
                        border: '1px solid var(--dark-border)', background: 'transparent',
                        color: 'rgba(249,247,243,0.4)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                    >
                      <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true">
                        <rect x="3.5" y="3.5" width="6" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.1"/>
                        <path d="M7.5 3.5V2.5a1 1 0 0 0-1-1H2a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1H3" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
                      </svg>
                    </button>
                  </div>

                  {/* Sections — FrameworkSection[] for CRISPY */}
                  <div style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {[
                      { label: 'Context',     content: 'Modern cloud careers require hands-on experience with AWS, Azure, and GCP, yet real costs act as a barrier to entry.' },
                      { label: 'Role',        content: 'Act as a Cloud Architect and DevOps Mentor with 10+ years of enterprise infrastructure experience.' },
                      { label: 'Instruction', content: 'Design a zero-cost cloud emulation strategy enabling real-world skill development for deployment, networking, and orchestration.' },
                      { label: 'Specifics',   content: 'Cover LocalStack, Minikube/K3s, Terraform IaC, and free-tier strategies across AWS, Azure, GCP, and Oracle OCI with billing safeguards.' },
                      { label: 'Yield',       content: 'A step-by-step, production-grade study plan usable immediately.' },
                    ].map((s) => (
                      <div key={s.label}>
                        <span style={{ fontSize: 11, fontWeight: 700, color: 'rgba(249,247,243,0.95)', display: 'block', marginBottom: 2 }}>
                          {s.label}
                        </span>
                        <p style={{ fontSize: 12, color: 'rgba(249,247,243,0.65)', lineHeight: 1.6, margin: 0 }}>
                          {s.content}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Score panel preview — PromptScore */}
                <div style={{
                  marginTop: 10,
                  background: 'var(--dark-3)', border: '1px solid var(--dark-border)',
                  borderRadius: 10, padding: '12px 14px',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <span style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'rgba(249,247,243,0.3)' }}>
                      Prompt Quality
                    </span>
                    <span style={{ fontSize: 22, fontWeight: 700, color: '#4ADE80', lineHeight: 1 }}>
                      9.1<span style={{ fontSize: 11, color: 'rgba(249,247,243,0.3)', fontWeight: 400 }}>/10</span>
                    </span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 14px' }}>
                    {[
                      { label: 'Clarity',       val: 9 },
                      { label: 'Completeness',  val: 9 },
                      { label: 'Constraints',   val: 9 },
                      { label: 'Structure',     val: 9 },
                    ].map((m) => {
                      const color = m.val >= 8 ? '#4ADE80' : m.val >= 6 ? '#FBBF24' : '#F87171'
                      return (
                        <div key={m.label}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                            <span style={{ fontSize: 11, color: 'rgba(249,247,243,0.5)' }}>{m.label}</span>
                            <span style={{ fontSize: 11, fontWeight: 600, color }}>{m.val}</span>
                          </div>
                          <div style={{ height: 3, borderRadius: 99, background: 'rgba(255,255,255,0.08)' }}>
                            <div style={{ height: '100%', borderRadius: 99, background: color, width: `${m.val * 10}%` }} />
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Register gate */}
            <div style={{
              marginTop: 20, padding: 18,
              background: 'linear-gradient(135deg, rgba(52,211,153,0.06), rgba(52,211,153,0.02))',
              border: '1px solid rgba(52,211,153,0.2)', borderRadius: 12,
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              gap: 16, flexWrap: 'wrap',
            }} role="region" aria-label="Registration gate">
              <div style={{ fontSize: 13, color: 'rgba(249,247,243,0.75)', lineHeight: 1.5 }}>
                <strong style={{ color: 'var(--white)', display: 'block', fontSize: 14, marginBottom: 3 }}>
                  That was your free prompt 🎉
                </strong>
                Create a free account to keep optimizing — no credit card needed.
              </div>
              <Link
                href="/register"
                className="btn-primary"
                style={{ whiteSpace: 'nowrap', flexShrink: 0 }}
              >
                Create free account →
              </Link>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}