'use client'

import Link from 'next/link'

export default function TermsPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#111210' }}>
      {/* Navigation Header */}
      <div style={{
        padding: '16px 24px',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        backgroundColor: '#161714',
      }}>
        <Link
          href="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 13,
            color: '#34D399',
            textDecoration: 'none',
            fontWeight: 500,
            transition: 'color 0.15s',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.color = '#2DD4BF' }}
          onMouseLeave={(e) => { e.currentTarget.style.color = '#34D399' }}
        >
          ← Back to home
        </Link>
      </div>

      {/* Content */}
      <div style={{ maxWidth: '1024px', margin: '0 auto', padding: '48px 24px', color: '#E8E6E0' }}>
        <h1 style={{ fontSize: '40px', fontWeight: 'bold', marginBottom: '24px' }}>Terms of Service</h1>
        <p style={{ fontSize: '16px', lineHeight: '1.6' }}>Terms of service content goes here.</p>
      </div>
    </div>
  )
}
