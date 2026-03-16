'use client'

import { useState, useRef, useEffect } from 'react'
import { COUNTRIES, detectDefaultCountry } from '@/lib/countries'
import type { Country } from '@/lib/countries'

const T = {
  bg:      '#1A1B19',
  bg2:     '#1F201E',
  bg3:     '#252624',
  border:  'rgba(255,255,255,0.07)',
  border2: 'rgba(255,255,255,0.12)',
  text1:   '#E8E6E0',
  text2:   '#8A8880',
  text3:   '#555450',
  accent:  '#34D399',
  accentB: 'rgba(110,231,183,0.3)',
  error:   '#F87171',
  errorB:  'rgba(248,113,113,0.3)',
}

interface PhoneInputProps {
  value:    string
  onChange: (full: string, local: string, country: Country) => void
  error?:   string
}

export function PhoneInput({ value, onChange, error }: PhoneInputProps) {
  const [country,      setCountry]      = useState<Country>(detectDefaultCountry)
  const [localNumber,  setLocalNumber]  = useState('')
  const [searchQuery,  setSearchQuery]  = useState('')
  const [dropOpen,     setDropOpen]     = useState(false)
  const [focused,      setFocused]      = useState(false)
  const dropRef   = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) {
        setDropOpen(false)
        setSearchQuery('')
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  // Focus search when dropdown opens
  useEffect(() => {
    if (dropOpen) setTimeout(() => searchRef.current?.focus(), 50)
  }, [dropOpen])

  const handleCountrySelect = (c: Country) => {
    setCountry(c)
    setDropOpen(false)
    setSearchQuery('')
    onChange(`${c.dial}${localNumber}`, localNumber, c)
  }

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Only digits and spaces
    const raw = e.target.value.replace(/[^\d\s]/g, '')
    setLocalNumber(raw)
    onChange(`${country.dial}${raw}`, raw, country)
  }

  const filtered = COUNTRIES.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.dial.includes(searchQuery) ||
      c.code.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const hasError  = Boolean(error)
  const outerBorder = hasError
    ? T.errorB
    : focused
      ? T.accentB
      : T.border

  return (
    <div>
      <div style={{
        display: 'flex', borderRadius: 10,
        border: `1px solid ${outerBorder}`,
        background: T.bg,
        transition: 'border-color 0.15s',
        overflow: 'visible',
        position: 'relative',
      }}>
        {/* Country selector button */}
        <div ref={dropRef} style={{ position: 'relative', flexShrink: 0 }}>
          <button
            type="button"
            onClick={() => setDropOpen((v) => !v)}
            aria-label={`Selected country: ${country.name} ${country.dial}`}
            aria-expanded={dropOpen}
            aria-haspopup="listbox"
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '0 10px 0 12px', height: 44,
              background: 'transparent', border: 'none',
              borderRight: `1px solid ${T.border}`,
              cursor: 'pointer', outline: 'none',
              borderRadius: '10px 0 0 10px',
              transition: 'background 0.12s',
              minWidth: 90,
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = T.bg2 }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}
          >
            <span style={{ fontSize: 18, lineHeight: 1 }}>{country.flag}</span>
            <span style={{ fontSize: 12, fontWeight: 500, color: T.text2, fontFamily: 'monospace' }}>
              {country.dial}
            </span>
            <svg
              width="9" height="9" viewBox="0 0 9 9" fill="none"
              style={{ color: T.text3, transition: 'transform 0.15s', transform: dropOpen ? 'rotate(180deg)' : 'rotate(0)' }}
              aria-hidden="true"
            >
              <path d="M1.5 3l3 3 3-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          {/* Dropdown */}
          {dropOpen && (
            <div
              role="listbox"
              aria-label="Select country"
              style={{
                position: 'absolute', top: 'calc(100% + 6px)', left: 0,
                width: 280, maxHeight: 280,
                background: T.bg2, border: `1px solid ${T.border2}`,
                borderRadius: 10, overflow: 'hidden',
                zIndex: 100,
                boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                animation: 'dropIn 0.15s ease both',
              }}
            >
              {/* Search */}
              <div style={{ padding: '8px 10px', borderBottom: `1px solid ${T.border}` }}>
                <div style={{ position: 'relative' }}>
                  <svg
                    style={{ position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)', color: T.text3, pointerEvents: 'none' }}
                    width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true"
                  >
                    <circle cx="4.5" cy="4.5" r="3.5" stroke="currentColor" strokeWidth="1.2"/>
                    <path d="M7.2 7.2L9.5 9.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
                  </svg>
                  <input
                    ref={searchRef}
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search country…"
                    style={{
                      width: '100%', height: 32, paddingLeft: 26, paddingRight: 8,
                      background: T.bg3, border: `1px solid ${T.border}`,
                      borderRadius: 7, fontSize: 12, color: T.text1,
                      fontFamily: 'inherit', outline: 'none',
                    }}
                    onFocus={(e) => { e.currentTarget.style.borderColor = T.accentB }}
                    onBlur={(e)  => { e.currentTarget.style.borderColor = T.border }}
                  />
                </div>
              </div>

              {/* List */}
              <div style={{ overflowY: 'auto', maxHeight: 220, scrollbarWidth: 'thin' }}>
                {filtered.length === 0 ? (
                  <p style={{ padding: '12px', fontSize: 12, color: T.text3, textAlign: 'center' }}>No results</p>
                ) : filtered.map((c) => (
                  <button
                    key={c.code}
                    type="button"
                    role="option"
                    aria-selected={c.code === country.code}
                    onClick={() => handleCountrySelect(c)}
                    style={{
                      width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                      padding: '8px 12px', background: c.code === country.code ? 'rgba(52,211,153,0.08)' : 'transparent',
                      border: 'none', cursor: 'pointer', textAlign: 'left',
                      transition: 'background 0.1s',
                    }}
                    onMouseEnter={(e) => { if (c.code !== country.code) e.currentTarget.style.background = 'rgba(255,255,255,0.04)' }}
                    onMouseLeave={(e) => { if (c.code !== country.code) e.currentTarget.style.background = 'transparent' }}
                  >
                    <span style={{ fontSize: 16 }}>{c.flag}</span>
                    <span style={{ flex: 1, fontSize: 12, color: T.text1 }}>{c.name}</span>
                    <span style={{ fontSize: 11, color: T.text3, fontFamily: 'monospace' }}>{c.dial}</span>
                    {c.code === country.code && (
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                        <path d="M2 5l2.5 2.5 3.5-4" stroke="#34D399" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Number input */}
        <input
          type="tel"
          inputMode="numeric"
          value={localNumber}
          onChange={handleNumberChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="6 12 34 56 78"
          aria-label="Phone number"
          style={{
            flex: 1, height: 44, padding: '0 14px',
            background: 'transparent', border: 'none', outline: 'none',
            fontSize: 14, color: T.text1, fontFamily: 'inherit',
          }}
        />
      </div>

      {error && (
        <p style={{ fontSize: 11, color: T.error, marginTop: 5 }} role="alert">
          {error}
        </p>
      )}

      <style>{`
        @keyframes dropIn {
          from { opacity: 0; transform: translateY(-4px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}