'use client'

import { useState, useCallback } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { isValidEmail } from '@/lib/authValidation'
import { AugeLogo } from '@/component/ui/Augelogo'

const T = {
  bg:      '#111210',
  card:    '#161714',
  input:   '#1A1B19',
  el:      '#1F201E',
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

function Field({
  label, error, children,
}: {
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
      <label style={{ fontSize: 12, fontWeight: 500, color: T.text2 }}>{label}</label>
      {children}
      {error && <p style={{ fontSize: 11, color: T.error }} role="alert">{error}</p>}
    </div>
  )
}

export default function LoginPage() {
  const router = useRouter()

  const [email,        setEmail]        = useState('')
  const [password,     setPassword]     = useState('')
  const [showPass,     setShowPass]     = useState(false)
  const [rememberMe,   setRememberMe]   = useState(false)
  const [isLoading,    setIsLoading]    = useState(false)
  const [errors,       setErrors]       = useState<Record<string, string>>({})
  const [serverError,  setServerError]  = useState('')

  const validate = (): boolean => {
    const e: Record<string, string> = {}
    if (!isValidEmail(email)) e.email    = 'Enter a valid email address'
    if (password.length < 1)  e.password = 'Password is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault()
    setServerError('')
    if (!validate()) return

    setIsLoading(true)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email:      email.trim().toLowerCase(),
          password,
          rememberMe,
        }),
      })
      if (!res.ok) {
        const data = await res.json()
        // Deliberately vague error — don't reveal if email exists
        setServerError(data?.message ?? 'Invalid email or password')
        return
      }
      router.push('/chat')
    } catch {
      setServerError('Network error. Please check your connection.')
    } finally {
      setIsLoading(false)
    }
  }, [email, password, rememberMe, router])

  const [focused, setFocused] = useState<string | null>(null)

  return (
    <div style={{
      minHeight: '100vh', background: T.bg,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '40px 16px',
      fontFamily: "'DM Sans', system-ui, sans-serif",
    }}>
      <div style={{ width: '100%', maxWidth: 400 }}>

        {/* ── Logo ── */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 28 }}>
          <Link href="/" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textDecoration: 'none', marginBottom: 12 }}>
            <div style={{ position: 'relative' }}>
              <div style={{
                position: 'absolute', inset: 0, borderRadius: 14,
                filter: 'blur(8px)', background: 'rgba(52,211,153,0.2)',
              }} aria-hidden="true" />
              <AugeLogo size={48} style={{ position: 'relative', display: 'block', cursor: 'pointer' }} />
            </div>
          </Link>
          <div style={{ marginBottom: 12 }} />
          <h1 style={{ fontSize: 22, fontWeight: 700, color: T.text1, letterSpacing: '-0.4px', marginBottom: 4 }}>
            Welcome back
          </h1>
          <p style={{ fontSize: 13, color: T.text3 }}>
            No account?{' '}
            <Link href="/register" style={{ color: T.accent, textDecoration: 'none', fontWeight: 500 }}>
              Create one free
            </Link>
          </p>
        </div>

        {/* ── Card ── */}
        <div style={{
          background: T.card,
          border: `1px solid ${T.border}`,
          borderRadius: 14, padding: '28px 24px',
        }}>

          {serverError && (
            <div style={{
              padding: '10px 14px', borderRadius: 8, marginBottom: 20,
              background: 'rgba(248,113,113,0.08)', border: `1px solid ${T.errorB}`,
              fontSize: 13, color: T.error,
            }} role="alert">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

              {/* Email */}
              <Field label="Email address" error={errors.email}>
                <div style={{
                  display: 'flex', alignItems: 'center',
                  borderRadius: 10,
                  border: `1px solid ${errors.email ? T.errorB : focused === 'email' ? T.accentB : T.border}`,
                  background: T.input, transition: 'border-color 0.15s',
                }}>
                  <input
                    type="email"
                    id="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setFocused('email')}
                    onBlur={() => setFocused(null)}
                    autoComplete="email"
                    style={{
                      flex: 1, height: 44, padding: '0 14px',
                      background: 'transparent', border: 'none', outline: 'none',
                      fontSize: 14, color: T.text1, fontFamily: 'inherit',
                    }}
                  />
                </div>
              </Field>

              {/* Password */}
              <Field label="Password" error={errors.password}>
                <div style={{
                  display: 'flex', alignItems: 'center',
                  borderRadius: 10,
                  border: `1px solid ${errors.password ? T.errorB : focused === 'password' ? T.accentB : T.border}`,
                  background: T.input, transition: 'border-color 0.15s',
                }}>
                  <input
                    type={showPass ? 'text' : 'password'}
                    id="password"
                    placeholder="Your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={() => setFocused('password')}
                    onBlur={() => setFocused(null)}
                    autoComplete="current-password"
                    style={{
                      flex: 1, height: 44, padding: '0 14px',
                      background: 'transparent', border: 'none', outline: 'none',
                      fontSize: 14, color: T.text1, fontFamily: 'inherit',
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    aria-label={showPass ? 'Hide password' : 'Show password'}
                    style={{
                      width: 38, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: 'transparent', border: 'none', cursor: 'pointer',
                      color: T.text3, flexShrink: 0, transition: 'color 0.12s',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = T.text2 }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = T.text3 }}
                  >
                    {showPass ? (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="M2 8s2-4 6-4 6 4 6 4-2 4-6 4-6-4-6-4z" stroke="currentColor" strokeWidth="1.3"/>
                        <circle cx="8" cy="8" r="1.5" stroke="currentColor" strokeWidth="1.3"/>
                        <path d="M3 3l10 10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
                      </svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="M2 8s2-4 6-4 6 4 6 4-2 4-6 4-6-4-6-4z" stroke="currentColor" strokeWidth="1.3"/>
                        <circle cx="8" cy="8" r="1.5" stroke="currentColor" strokeWidth="1.3"/>
                      </svg>
                    )}
                  </button>
                </div>
              </Field>

              {/* Remember + Forgot */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                  <div
                    onClick={() => setRememberMe((v) => !v)}
                    style={{
                      width: 16, height: 16, borderRadius: 4, flexShrink: 0,
                      border: `1.5px solid ${rememberMe ? T.accent : T.border2}`,
                      background: rememberMe ? 'rgba(52,211,153,0.15)' : 'transparent',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      cursor: 'pointer', transition: 'all 0.15s',
                    }}
                    role="checkbox"
                    aria-checked={rememberMe}
                    tabIndex={0}
                    onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') setRememberMe((v) => !v) }}
                  >
                    {rememberMe && (
                      <svg width="9" height="9" viewBox="0 0 9 9" fill="none" aria-hidden="true">
                        <path d="M1.5 4.5l2 2 3.5-4" stroke="#34D399" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </div>
                  <span style={{ fontSize: 12, color: T.text2 }}>Remember me</span>
                </label>

                <Link
                  href="/forgot-password"
                  style={{ fontSize: 12, color: T.accent, textDecoration: 'none', fontWeight: 500 }}
                >
                  Forgot password?
                </Link>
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
                  boxShadow: '0 0 12px rgba(52,211,153,0.12)',
                }}
                onMouseEnter={(e) => {
                  if (!isLoading) e.currentTarget.style.boxShadow = '0 0 20px rgba(52,211,153,0.22)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = '0 0 12px rgba(52,211,153,0.12)'
                }}
              >
                {isLoading ? (
                  <span style={{
                    width: 16, height: 16, borderRadius: '50%',
                    border: '2px solid rgba(52,211,153,0.3)',
                    borderTopColor: T.accent, display: 'inline-block',
                    animation: 'spin 0.7s linear infinite',
                  }} aria-hidden="true" />
                ) : 'Log in to AugePrompt'}
              </button>

              {/* Divider */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '4px 0' }}>
                <div style={{ flex: 1, height: 1, background: T.border }} aria-hidden="true" />
                <span style={{ fontSize: 11, color: T.text3 }}>or continue with</span>
                <div style={{ flex: 1, height: 1, background: T.border }} aria-hidden="true" />
              </div>

              {/* Guest option */}
              <Link
                href="/chat"
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  height: 44, borderRadius: 10,
                  border: `1px solid ${T.border}`,
                  background: 'transparent',
                  color: T.text2, fontSize: 13, fontWeight: 500,
                  textDecoration: 'none', transition: 'all 0.15s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = T.border2
                  e.currentTarget.style.color = T.text1
                  e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = T.border
                  e.currentTarget.style.color = T.text2
                  e.currentTarget.style.background = 'transparent'
                }}
              >
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                  <circle cx="6.5" cy="4.5" r="2.5" stroke="currentColor" strokeWidth="1.3"/>
                  <path d="M1.5 11.5c0-2.76 2.24-5 5-5s5 2.24 5 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
                </svg>
                Continue as guest (1 free prompt)
              </Link>

            </div>
          </form>
        </div>

        <p style={{ textAlign: 'center', fontSize: 11, color: T.text3, marginTop: 16 }}>
          Protected by end-to-end encryption · No credit card needed
        </p>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        * { box-sizing: border-box; }
        input::placeholder { color: #555450; }
      `}</style>
    </div>
  )
}