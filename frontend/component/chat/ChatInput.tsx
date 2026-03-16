'use client'

import { useState, useRef, useCallback, KeyboardEvent } from 'react'
import TextareaAutosize from 'react-textarea-autosize'
import { useAppStore }     from '@/store/useappstore'
import { buildInitialPipeline, advancePipeline } from '@/lib/pipeline/steps'
import type { PipelineStep } from '@/types'
import { useLocalStorage }  from '@/hooks/uselocalstorage'
import { useGuestLimitContext } from '../guest/GuestLimitContext'

const T = {
  surface:      '#191A18',
  input:        '#1A1B19',
  elevated:     '#1F201E',
  hover:        '#252624',
  border:       'rgba(255,255,255,0.07)',
  border2:      'rgba(255,255,255,0.10)',
  text1:        '#E8E6E0',
  text2:        '#8A8880',
  text3:        '#555450',
  accent:       '#34D399',
  accentDim:    'rgba(45,92,74,0.7)',
  accentBorder: 'rgba(110,231,183,0.25)',
  red:          '#F87171',
}

const PILLS = [
  {
    label: 'Coding',
    icon: (
      <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
        <path d="M3 2.5L1 5.5l2 3M8 2.5l2 3-2 3M6 1.5l-1 8"
          stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    label: 'Email',
    icon: (
      <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
        <rect x="1" y="2.5" width="9" height="6.5" rx="1.2" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M1 4l4.5 3L10 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    label: 'Analysis',
    icon: (
      <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
        <path d="M1.5 9.5h8M2.5 9.5V6.5m2.5 3V4.5m2.5 5V2.5m2.5 7V5.5"
          stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: 'Writing',
    icon: (
      <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
        <path d="M2 8.5l1.5-1.5 5-5a1 1 0 0 1 1.5 1.5l-5 5L3.5 10 2 8.5z"
          stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    label: 'Research',
    icon: (
      <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
        <circle cx="4.8" cy="4.8" r="3.2" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M7.3 7.3L9.5 9.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
  },
]

const CHAR_HINT = 80
const MAX_CHARS = 2000

export function ChatInput() {
  const [value, setValue]     = useState('')
  const [focused, setFocused] = useState(false)
  const [hintSeen, setHintSeen] = useLocalStorage('pf_hint_seen', false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const { activeSessionId, createSession, addMessage, updateMessage, setLoading, isLoading } = useAppStore()

  // ── Guest limit — triggers RegisterDialog after FREE_LIMIT prompts ──
  const { recordPrompt, isLimitReached } = useGuestLimitContext()

  const charCount = value.length
  const showCount = charCount > CHAR_HINT
  const isOver    = charCount > MAX_CHARS
  // Block send if guest has already hit the limit
  const canSend   = value.trim().length > 0 && !isLoading && !isOver && !isLimitReached

  const handleSend = useCallback(async () => {
    const trimmed = value.trim()
    if (!trimmed || isLoading || isOver || isLimitReached) return

    setValue('')
    setLoading(true)
    if (!hintSeen) setHintSeen(true)

    const sessionId    = activeSessionId ?? createSession()
    addMessage(sessionId, { role: 'user', content: trimmed })

    const pipeline    = buildInitialPipeline()
    const assistantId = addMessage(sessionId, {
      role: 'assistant', content: '', isStreaming: true, pipeline,
    })

    try {
      const advance = (step: PipelineStep, status: 'running' | 'done' | 'error') => {
        updateMessage(sessionId, assistantId, {
          pipeline: advancePipeline(
            useAppStore.getState().activeMessages().find((m) => m.id === assistantId)?.pipeline ?? pipeline,
            step, status,
          ),
        })
      }
      advance('language_detection', 'running')

      const res  = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed }),
      })
      const data = await res.json()

      updateMessage(sessionId, assistantId, {
        isStreaming: false,
        pipeline: buildInitialPipeline().map((s) => ({ ...s, status: 'done' as const })),
        language: data.language, intent: data.intent,
        generatedPrompts: data.generatedPrompts, bestFramework: data.bestFramework,
      })

      // ── Record the prompt AFTER success → may trigger RegisterDialog ──
      recordPrompt()

    } catch {
      updateMessage(sessionId, assistantId, {
        isStreaming: false, content: 'Something went wrong. Please try again.',
      })
    } finally {
      setLoading(false)
    }
  }, [value, isLoading, isOver, isLimitReached, activeSessionId, createSession, addMessage, updateMessage, setLoading, hintSeen, setHintSeen, recordPrompt])

  const handleKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() }
  }

  const handlePill = (label: string) => {
    textareaRef.current?.focus()
    if (!value.trim()) setValue(`[${label}] `)
  }

  const boxBorder = isOver
    ? '1px solid rgba(248,113,113,0.4)'
    : focused
      ? '1px solid rgba(110,231,183,0.35)'
      : `1px solid ${T.border}`

  const boxShadow = focused && !isOver
    ? '0 0 0 1px rgba(110,231,183,0.12), 0 0 10px rgba(110,231,183,0.08)'
    : 'none'

  return (
    <div
      role="region"
      aria-label="Prompt input"
      style={{
        borderTop: `1px solid ${T.border}`,
        background: T.surface,
        padding: '14px 20px 16px',
        flexShrink: 0,
      }}
    >
      <div style={{ maxWidth: 760, margin: '0 auto' }}>

        {/* Limit reached banner */}
        {isLimitReached && (
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            gap: 12, flexWrap: 'wrap',
            padding: '10px 14px', borderRadius: 10, marginBottom: 10,
            background: 'rgba(52,211,153,0.06)',
            border: '1px solid rgba(52,211,153,0.2)',
          }}>
            <p style={{ fontSize: 12, color: '#34D399', margin: 0, lineHeight: 1.5 }}>
              You've used your free prompt.{' '}
              <strong style={{ fontWeight: 600 }}>Register free</strong> to keep going.
            </p>
            <a
              href="/register"
              style={{
                fontSize: 12, fontWeight: 600, color: '#0a2e1f',
                background: '#34D399', border: 'none',
                padding: '5px 12px', borderRadius: 7,
                textDecoration: 'none', whiteSpace: 'nowrap', flexShrink: 0,
                transition: 'background 0.15s',
              }}
            >
              Create free account →
            </a>
          </div>
        )}

        {/* Input box */}
        <div style={{
          borderRadius: 12, border: boxBorder, boxShadow,
          background: T.input, padding: '12px 14px 10px',
          position: 'relative', transition: 'border-color 0.15s, box-shadow 0.15s',
          opacity: isLimitReached ? 0.5 : 1,
        }}>
          {focused && !isOver && (
            <div aria-hidden="true" style={{
              position: 'absolute', inset: 0, borderRadius: 12, pointerEvents: 'none',
              background: 'linear-gradient(135deg, rgba(110,231,183,0.025) 0%, transparent 60%)',
            }} />
          )}

          <TextareaAutosize
            ref={textareaRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKey}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder={
              isLimitReached
                ? 'Create a free account to keep prompting…'
                : 'Write your prompt in any language — rough drafts welcome…'
            }
            minRows={2}
            maxRows={8}
            disabled={isLoading || isLimitReached}
            aria-label="Prompt input area"
            aria-multiline="true"
            style={{
              width: '100%', background: 'transparent', outline: 'none',
              border: 'none', resize: 'none', fontFamily: 'inherit',
              fontSize: 13, color: T.text1, lineHeight: 1.7,
              opacity: (isLoading || isLimitReached) ? 0.5 : 1,
              transition: 'opacity 0.15s', position: 'relative', zIndex: 1,
              cursor: isLimitReached ? 'not-allowed' : 'text',
            }}
          />

          {/* Footer row */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8, gap: 8 }}>
            <div role="group" aria-label="Prompt category shortcuts" style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
              {PILLS.map((pill) => (
                <button
                  key={pill.label}
                  onClick={() => handlePill(pill.label)}
                  aria-label={`Use ${pill.label} category`}
                  disabled={isLoading || isLimitReached}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 5,
                    fontSize: 11, padding: '4px 8px', borderRadius: 6,
                    background: T.hover, border: '1px solid transparent',
                    color: T.text3, cursor: (isLoading || isLimitReached) ? 'not-allowed' : 'pointer',
                    transition: 'all 0.1s', fontFamily: 'inherit',
                    opacity: (isLoading || isLimitReached) ? 0.4 : 1,
                  }}
                  onMouseEnter={(e) => {
                    if (isLoading || isLimitReached) return
                    e.currentTarget.style.color = T.text2
                    e.currentTarget.style.background = T.elevated
                    e.currentTarget.style.borderColor = T.border
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = T.text3
                    e.currentTarget.style.background = T.hover
                    e.currentTarget.style.borderColor = 'transparent'
                  }}
                >
                  {pill.icon}
                  {pill.label}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
              <span
                aria-live="polite"
                style={{
                  fontSize: 11, fontVariantNumeric: 'tabular-nums',
                  color: isOver ? T.red : T.text3,
                  opacity: showCount ? 1 : 0, transition: 'opacity 0.2s',
                }}
              >
                {charCount}/{MAX_CHARS}
              </span>

              {/* Send button */}
              <button
                onClick={handleSend}
                disabled={!canSend}
                aria-label={isLoading ? 'Processing…' : isLimitReached ? 'Limit reached — create a free account' : 'Send prompt (Enter)'}
                title="Send (Enter) · New line (Shift+Enter)"
                style={{
                  width: 38, height: 38, borderRadius: 9, flexShrink: 0,
                  background: canSend ? T.accentDim : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${canSend ? T.accentBorder : T.border}`,
                  color: canSend ? T.accent : T.text3,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: canSend ? 'pointer' : 'not-allowed',
                  transition: 'all 0.12s',
                  boxShadow: canSend ? '0 2px 10px rgba(110,231,183,0.2)' : 'none',
                }}
                onMouseEnter={(e) => {
                  if (!canSend) return
                  e.currentTarget.style.background = 'rgba(61,122,98,0.8)'
                  e.currentTarget.style.boxShadow = '0 4px 16px rgba(110,231,183,0.28)'
                  e.currentTarget.style.transform = 'translateY(-1px)'
                }}
                onMouseLeave={(e) => {
                  if (!canSend) return
                  e.currentTarget.style.background = T.accentDim
                  e.currentTarget.style.boxShadow = '0 2px 10px rgba(110,231,183,0.2)'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
                onMouseDown={(e) => { if (canSend) e.currentTarget.style.transform = 'scale(0.91)' }}
                onMouseUp={(e)   => { if (canSend) e.currentTarget.style.transform = 'translateY(-1px)' }}
              >
                {isLoading ? (
                  <span aria-hidden="true" style={{
                    width: 14, height: 14, borderRadius: '50%',
                    border: '2px solid rgba(52,211,153,0.3)',
                    borderTopColor: T.accent,
                    display: 'inline-block',
                    animation: 'spin 0.7s linear infinite',
                  }} />
                ) : (
                  <svg width="15" height="15" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M7 12V2M2.5 6.5L7 2l4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom hint */}
        {!hintSeen && !isLimitReached ? (
          <p style={{ textAlign: 'center', fontSize: 11, color: T.text3, marginTop: 8 }}>
            AugePrompt detects language, cleans, and optimizes automatically
          </p>
        ) : !isLimitReached ? (
          <p style={{ textAlign: 'center', fontSize: 11, color: T.text3, marginTop: 6, opacity: 0.6 }}>
            <kbd style={{ fontFamily: 'monospace', fontSize: 10, background: T.elevated, border: `1px solid ${T.border}`, borderRadius: 4, padding: '1px 5px', color: T.text3 }}>Enter</kbd>
            {' '}to send ·{' '}
            <kbd style={{ fontFamily: 'monospace', fontSize: 10, background: T.elevated, border: `1px solid ${T.border}`, borderRadius: 4, padding: '1px 5px', color: T.text3 }}>Shift+Enter</kbd>
            {' '}for new line
          </p>
        ) : null}
      </div>

      <style>{`
        @keyframes spin   { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  )
}