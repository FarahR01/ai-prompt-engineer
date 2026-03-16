'use client'

import { useState } from 'react'
import Link from 'next/link'
import { isValidEmail } from '@/lib/authValidation'
import { AugeLogo } from '@/component/ui/Augelogo'

const T = {
  bg:      '#111210',
  card:    '#161714',
  input:   '#1A1B19',
  border:  'rgba(255,255,255,0.07)',
  border2: 'rgba(255,255,255,0.12)',
  text1:   '#E8E6E0',
  text2:   '#8A8880',
  text3:   '#555450',
  accent:  '#34D399',
  accentB: 'rgba(110,231,183,0.28)',
  accentD: 'rgba(45,92,74,0.7)',
  error:   '#F87171',
  errorB:  'rgba(248,113,113,0.3)',
}

export default function ForgotPasswordPage() {
  const [email,      setEmail]      = useState('')
  const [focused,    setFocused]    = useState(false)
  const [error,      setError]      = useState('')
  const [submitted,  setSubmitted]  = useState(false)
  const [isLoading,  setIsLoading]  = useState(false)
  const [serverError,setServerError]= useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setServerError('')
    setError('')

    if (!isValidEmail(email)) {
      setError('Enter a valid email address')
      return
    }

    setIsLoading(true)
    try {
      await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase() }),
      })
      // Always show success — never reveal if email exists
      setSubmitted(true)
    } catch {
      setServerError('Network error. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh', background: T.bg,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '40px 16px',
      fontFamily: "'DM Sans', system-ui, sans-serif",
    }}>
      <div style={{ width: '100%', maxWidth: 380 }}>

        {/* Logo */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 28 }}>
          <Link href="/" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textDecoration: 'none', marginBottom: 12 }}>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', inset: 0, borderRadius: 14, filter: 'blur(8px)', background: 'rgba(52,211,153,0.2)' }} aria-hidden="true" />
              <AugeLogo size={48} style={{ position: 'relative', display: 'block', cursor: 'pointer' }} />
            </div>
          </Link>
          <div style={{ marginBottom: 12 }} />
          <h1 style={{ fontSize: 22, fontWeight: 700, color: T.text1, letterSpacing: '-0.4px', marginBottom: 4 }}>
            Reset your password
          </h1>
          <p style={{ fontSize: 13, color: T.text3, textAlign: 'center', maxWidth: 280 }}>
            Enter your email and we'll send a reset link if an account exists.
          </p>
        </div>

        <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 14, padding: '28px 24px' }}>

          {submitted ? (
            /* Success state */
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, textAlign: 'center' }}>
              <div style={{
                width: 48, height: 48, borderRadius: '50%',
                background: 'rgba(52,211,153,0.1)', border: '1px solid rgba(52,211,153,0.25)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M4 10l4 4 8-8" stroke="#34D399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <p style={{ fontSize: 14, fontWeight: 600, color: T.text1, marginBottom: 6 }}>Check your inbox</p>
                <p style={{ fontSize: 13, color: T.text2, lineHeight: 1.6 }}>
                  If <strong style={{ color: T.text1 }}>{email}</strong> is registered, you'll receive a reset link within a few minutes.
                </p>
              </div>
              <Link
                href="/login"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  fontSize: 13, color: T.accent, textDecoration: 'none', fontWeight: 500,
                  marginTop: 4,
                }}
              >
                ← Back to login
              </Link>
            </div>
          ) : (
            /* Form state */
            <form onSubmit={handleSubmit} noValidate>
              {serverError && (
                <div style={{
                  padding: '10px 14px', borderRadius: 8, marginBottom: 16,
                  background: 'rgba(248,113,113,0.08)', border: `1px solid ${T.errorB}`,
                  fontSize: 13, color: T.error,
                }} role="alert">
                  {serverError}
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {/* Email */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  <label htmlFor="email" style={{ fontSize: 12, fontWeight: 500, color: T.text2 }}>
                    Email address
                  </label>
                  <div style={{
                    display: 'flex', alignItems: 'center', borderRadius: 10,
                    border: `1px solid ${error ? T.errorB : focused ? T.accentB : T.border}`,
                    background: T.input, transition: 'border-color 0.15s',
                  }}>
                    <input
                      id="email" type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onFocus={() => setFocused(true)}
                      onBlur={() => setFocused(false)}
                      autoComplete="email"
                      style={{
                        flex: 1, height: 44, padding: '0 14px',
                        background: 'transparent', border: 'none', outline: 'none',
                        fontSize: 14, color: T.text1, fontFamily: 'inherit',
                      }}
                    />
                  </div>
                  {error && <p style={{ fontSize: 11, color: T.error }} role="alert">{error}</p>}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isLoading}
                  style={{
                    width: '100%', height: 44, borderRadius: 10,
                    background: isLoading ? 'rgba(45,92,74,0.5)' : T.accentD,
                    border: `1px solid ${T.accentB}`,
                    color: T.accent, fontSize: 14, fontWeight: 600,
                    cursor: isLoading ? 'not-allowed' : 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                    transition: 'all 0.15s', fontFamily: 'inherit',
                  }}
                >
                  {isLoading ? (
                    <span style={{
                      width: 16, height: 16, borderRadius: '50%',
                      border: '2px solid rgba(52,211,153,0.3)',
                      borderTopColor: T.accent, display: 'inline-block',
                      animation: 'spin 0.7s linear infinite',
                    }} aria-hidden="true" />
                  ) : 'Send reset link'}
                </button>

                {/* Back */}
                <Link
                  href="/login"
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                    height: 40, borderRadius: 10,
                    border: `1px solid ${T.border}`,
                    color: T.text2, fontSize: 13, fontWeight: 500,
                    textDecoration: 'none', transition: 'all 0.15s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = T.text1
                    e.currentTarget.style.borderColor = T.border2
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = T.text2
                    e.currentTarget.style.borderColor = T.border
                  }}
                >
                  ← Back to login
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        * { box-sizing: border-box; }
        input::placeholder { color: #555450; }
      `}</style>
    </div>
  )
}