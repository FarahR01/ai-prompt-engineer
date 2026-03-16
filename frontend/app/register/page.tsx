'use client'

import { useState, useCallback } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { PhoneInput }         from '@/component/auth/PhoneInput'
import {
  getPasswordStrength,
  isValidEmail,
  isValidName,
  isValidPhone,
} from '@/lib/authValidation'
import type { Country } from '@/lib/countries'
import { AugeLogo } from '@/component/ui/Augelogo'

/* ── Shared style tokens ─────────────────────────────────────────── */
const T = {
  bg:      '#111210',
  card:    '#161714',
  input:   '#1A1B19',
  el:      '#1F201E',
  hover:   '#252624',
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

/* ── Reusable field wrapper ─────────────────────────────────────── */
function Field({
  label, required = false, hint, error, children,
}: {
  label: string
  required?: boolean
  hint?: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
      <label style={{ fontSize: 12, fontWeight: 500, color: T.text2, display: 'flex', gap: 4 }}>
        {label}
        {required && <span style={{ color: T.error }} aria-hidden="true">*</span>}
      </label>
      {children}
      {hint && !error && (
        <p style={{ fontSize: 11, color: T.text3 }}>{hint}</p>
      )}
      {error && (
        <p style={{ fontSize: 11, color: T.error }} role="alert">{error}</p>
      )}
    </div>
  )
}

/* ── Text / email / password input ─────────────────────────────── */
function TextInput({
  type = 'text', placeholder, value, onChange,
  onPaste, autoComplete, error, id,
  rightSlot, disabled = false,
}: {
  type?: string
  placeholder?: string
  value: string
  onChange: (v: string) => void
  onPaste?: (e: React.ClipboardEvent) => void
  autoComplete?: string
  error?: boolean
  id?: string
  rightSlot?: React.ReactNode
  disabled?: boolean
}) {
  const [focused, setFocused] = useState(false)
  return (
    <div style={{
      display: 'flex', alignItems: 'center',
      borderRadius: 10, border: `1px solid ${error ? T.errorB : focused ? T.accentB : T.border}`,
      background: T.input, transition: 'border-color 0.15s',
      opacity: disabled ? 0.5 : 1,
    }}>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onPaste={onPaste}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        autoComplete={autoComplete}
        disabled={disabled}
        style={{
          flex: 1, height: 44, padding: '0 14px',
          background: 'transparent', border: 'none', outline: 'none',
          fontSize: 14, color: T.text1, fontFamily: 'inherit',
        }}
      />
      {rightSlot}
    </div>
  )
}

/* ── Eye toggle icon ─────────────────────────────────────────────── */
function EyeToggle({ visible, onToggle }: { visible: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={visible ? 'Hide password' : 'Show password'}
      style={{
        width: 38, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'transparent', border: 'none', cursor: 'pointer',
        color: T.text3, flexShrink: 0, transition: 'color 0.12s',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.color = T.text2 }}
      onMouseLeave={(e) => { e.currentTarget.style.color = T.text3 }}
    >
      {visible ? (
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
  )
}

/* ── Password strength bar ───────────────────────────────────────── */
function StrengthBar({ password }: { password: string }) {
  const s = getPasswordStrength(password)
  if (password.length === 0) return null

  return (
    <div style={{ marginTop: 6 }}>
      {/* Bar */}
      <div style={{ display: 'flex', gap: 3, marginBottom: 5 }}>
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            style={{
              flex: 1, height: 3, borderRadius: 99,
              background: i <= s.score ? s.color : 'rgba(255,255,255,0.07)',
              transition: 'background 0.2s',
            }}
          />
        ))}
      </div>

      {/* Label + checks */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
        <span style={{ fontSize: 11, color: s.color, fontWeight: 500 }}>{s.label}</span>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3px 12px' }}>
        {[
          { key: 'length',    label: '8+ characters' },
          { key: 'uppercase', label: 'Uppercase'     },
          { key: 'lowercase', label: 'Lowercase'     },
          { key: 'number',    label: 'Number'        },
          { key: 'special',   label: 'Symbol'        },
        ].map(({ key, label }) => (
          <span key={key} style={{
            fontSize: 10, color: s.checks[key as keyof typeof s.checks] ? '#34D399' : T.text3,
            display: 'flex', alignItems: 'center', gap: 3,
          }}>
            <span aria-hidden="true">{s.checks[key as keyof typeof s.checks] ? '✓' : '○'}</span>
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}

/* ════════════════════════════════════════════════════════════════════
   REGISTER PAGE
════════════════════════════════════════════════════════════════════ */
export default function RegisterPage() {
  const router = useRouter()

  const [firstName,    setFirstName]    = useState('')
  const [lastName,     setLastName]     = useState('')
  const [email,        setEmail]        = useState('')
  const [phone,        setPhone]        = useState('')
  const [phoneCountry, setPhoneCountry] = useState<Country | null>(null)
  const [password,     setPassword]     = useState('')
  const [confirm,      setConfirm]      = useState('')
  const [showPass,     setShowPass]     = useState(false)
  const [showConfirm,  setShowConfirm]  = useState(false)
  const [agreed,       setAgreed]       = useState(false)
  const [isLoading,    setIsLoading]    = useState(false)
  const [errors,       setErrors]       = useState<Record<string, string>>({})
  const [serverError,  setServerError]  = useState('')

  const pwStrength = getPasswordStrength(password)

  // Block paste on confirm password — security requirement
  const blockPaste = (e: React.ClipboardEvent) => {
    e.preventDefault()
  }

  const validate = (): boolean => {
    const e: Record<string, string> = {}
    if (!isValidName(firstName))   e.firstName = 'First name must be at least 2 characters'
    if (!isValidName(lastName))    e.lastName  = 'Last name must be at least 2 characters'
    if (!isValidEmail(email))      e.email     = 'Enter a valid email address'
    if (phone && !isValidPhone(phone.replace(/^\+\d+/, ''))) {
      e.phone = 'Enter a valid phone number (digits only)'
    }
    if (pwStrength.score < 2)      e.password  = 'Password is too weak — add uppercase, numbers or symbols'
    if (password !== confirm)      e.confirm   = 'Passwords do not match'
    if (!agreed)                   e.agreed    = 'You must accept the terms to continue'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault()
    setServerError('')
    if (!validate()) return

    setIsLoading(true)
    try {
      // Replace with your actual API call
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: firstName.trim(),
          lastName:  lastName.trim(),
          email:     email.trim().toLowerCase(),
          phone:     phone || undefined,
          password,
        }),
      })
      if (!res.ok) {
        const data = await res.json()
        setServerError(data?.message ?? 'Something went wrong. Please try again.')
        return
      }
      router.push('/chat')
    } catch {
      setServerError('Network error. Please check your connection.')
    } finally {
      setIsLoading(false)
    }
  }, [firstName, lastName, email, phone, password, confirm, agreed, router])

  return (
    <div style={{
      minHeight: '100vh', background: T.bg,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '40px 16px',
      fontFamily: "'DM Sans', system-ui, sans-serif",
    }}>
      <div style={{ width: '100%', maxWidth: 460 }}>

        {/* ── Logo ── */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 28 }}>
          <Link href="/" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textDecoration: 'none', marginBottom: 12 }}>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', inset: 0, borderRadius: 14, filter: 'blur(8px)', background: 'rgba(52,211,153,0.2)' }} />
              <AugeLogo size={48} style={{ position: 'relative', display: 'block', cursor: 'pointer' }} />
            </div>
          </Link>
          <div style={{ marginBottom: 12 }} />
          <h1 style={{ fontSize: 22, fontWeight: 700, color: T.text1, letterSpacing: '-0.4px', marginBottom: 4 }}>
            Create your account
          </h1>
          <p style={{ fontSize: 13, color: T.text3 }}>
            Already have one?{' '}
            <Link href="/login" style={{ color: T.accent, textDecoration: 'none', fontWeight: 500 }}>Log in</Link>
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

              {/* Name row */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <Field label="First name" required error={errors.firstName}>
                  <TextInput
                    id="firstName" value={firstName}
                    onChange={setFirstName}
                    placeholder="Farah"
                    autoComplete="given-name"
                    error={Boolean(errors.firstName)}
                  />
                </Field>
                <Field label="Last name" required error={errors.lastName}>
                  <TextInput
                    id="lastName" value={lastName}
                    onChange={setLastName}
                    placeholder="Rihane"
                    autoComplete="family-name"
                    error={Boolean(errors.lastName)}
                  />
                </Field>
              </div>

              {/* Email */}
              <Field label="Email address" required error={errors.email}>
                <TextInput
                  id="email" type="email" value={email}
                  onChange={setEmail}
                  placeholder="you@example.com"
                  autoComplete="email"
                  error={Boolean(errors.email)}
                />
              </Field>

              {/* Phone (optional) */}
              <Field
                label="Phone number"
                hint="Optional — choose your country first to auto-fill the dial code"
                error={errors.phone}
              >
                <PhoneInput
                  value={phone}
                  onChange={(full, local, country) => {
                    setPhone(full)
                    setPhoneCountry(country)
                  }}
                  error={errors.phone}
                />
              </Field>

              {/* Password */}
              <Field label="Password" required error={errors.password}>
                <TextInput
                  id="password"
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={setPassword}
                  placeholder="Min. 8 characters"
                  autoComplete="new-password"
                  error={Boolean(errors.password)}
                  rightSlot={<EyeToggle visible={showPass} onToggle={() => setShowPass((v) => !v)} />}
                />
                <StrengthBar password={password} />
              </Field>

              {/* Confirm password — paste disabled */}
              <Field
                label="Confirm password"
                required
                hint="Re-type your password — paste is disabled for security"
                error={errors.confirm}
              >
                <TextInput
                  id="confirm"
                  type={showConfirm ? 'text' : 'password'}
                  value={confirm}
                  onChange={setConfirm}
                  onPaste={blockPaste}
                  placeholder="Re-type your password"
                  autoComplete="off"
                  error={Boolean(errors.confirm)}
                  rightSlot={<EyeToggle visible={showConfirm} onToggle={() => setShowConfirm((v) => !v)} />}
                />
                {/* Match indicator */}
                {confirm.length > 0 && (
                  <p style={{ fontSize: 11, color: confirm === password ? '#34D399' : T.error, marginTop: 2 }}>
                    {confirm === password ? '✓ Passwords match' : '✗ Passwords do not match'}
                  </p>
                )}
              </Field>

              {/* Terms */}
              <div>
                <label style={{
                  display: 'flex', alignItems: 'flex-start', gap: 10,
                  cursor: 'pointer',
                }}>
                  <div
                    onClick={() => setAgreed((v) => !v)}
                    style={{
                      width: 18, height: 18, borderRadius: 5, flexShrink: 0, marginTop: 1,
                      border: `1.5px solid ${agreed ? T.accent : errors.agreed ? T.error : T.border2}`,
                      background: agreed ? 'rgba(52,211,153,0.15)' : 'transparent',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      cursor: 'pointer', transition: 'all 0.15s',
                    }}
                    role="checkbox"
                    aria-checked={agreed}
                    tabIndex={0}
                    onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') setAgreed((v) => !v) }}
                  >
                    {agreed && (
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                        <path d="M2 5l2.5 2.5 3.5-4" stroke="#34D399" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </div>
                  <span style={{ fontSize: 13, color: T.text2, lineHeight: 1.5 }}>
                    I agree to the{' '}
                    <Link href="/terms" style={{ color: T.accent, textDecoration: 'none' }}>Terms of Service</Link>
                    {' '}and{' '}
                    <Link href="/privacy" style={{ color: T.accent, textDecoration: 'none' }}>Privacy Policy</Link>
                  </span>
                </label>
                {errors.agreed && (
                  <p style={{ fontSize: 11, color: T.error, marginTop: 5 }} role="alert">{errors.agreed}</p>
                )}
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
                  transition: 'all 0.15s',
                  fontFamily: 'inherit',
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
                ) : (
                  <>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M7 1v12M2 6l5-5 5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Create free account
                  </>
                )}
              </button>

            </div>
          </form>
        </div>

        <p style={{ textAlign: 'center', fontSize: 11, color: T.text3, marginTop: 16 }}>
          No credit card required · Your prompts stay private
        </p>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        * { box-sizing: border-box; }
        input::placeholder { color: #555450; }
        input[type="search"]::-webkit-search-cancel-button { display: none; }
      `}</style>
    </div>
  )
}