import type { DetectedLanguage, DetectedIntent } from '@/types'

interface Props {
  language?: DetectedLanguage
  intent?: DetectedIntent
}

export function DetectionTags({ language, intent }: Props) {
  return (
    <>
      {language && (
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: 5,
          fontSize: 11, fontWeight: 500,
          background: 'rgba(251,191,36,0.08)',
          color: '#FBBF24',
          border: '1px solid rgba(251,191,36,0.18)',
          borderRadius: 6, padding: '3px 8px',
        }}>
          {/* Globe SVG */}
          <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true">
            <circle cx="5.5" cy="5.5" r="4.5" stroke="currentColor" strokeWidth="1.1"/>
            <ellipse cx="5.5" cy="5.5" rx="2" ry="4.5" stroke="currentColor" strokeWidth="1.1"/>
            <path d="M1 5.5h9" stroke="currentColor" strokeWidth="1.1"/>
          </svg>
          {language.name}
        </span>
      )}
      {intent && (
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: 5,
          fontSize: 11, fontWeight: 500,
          background: 'rgba(139,92,246,0.1)',
          color: '#A78BFA',
          border: '1px solid rgba(139,92,246,0.18)',
          borderRadius: 6, padding: '3px 8px',
        }}>
          {/* Target SVG */}
          <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true">
            <circle cx="5.5" cy="5.5" r="4.5" stroke="currentColor" strokeWidth="1.1"/>
            <circle cx="5.5" cy="5.5" r="2"   stroke="currentColor" strokeWidth="1.1"/>
            <circle cx="5.5" cy="5.5" r="0.7"  fill="currentColor"/>
          </svg>
          {intent.label}
        </span>
      )}
    </>
  )
}