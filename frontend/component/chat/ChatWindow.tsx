'use client'

import { useEffect, useRef, useState, useMemo } from 'react'
import { UserMessage } from './UserMessage'
import { AssistantMessage } from './AssistantMessage'
import { WelcomeScreen } from './WelcomeScreen'
import { useAppStore } from '@/store/useappstore'

export function ChatWindow() {
  const activeSessionId = useAppStore((s) => s.activeSessionId)
  const sessions        = useAppStore((s) => s.sessions)

  const messages = useMemo(
    () => sessions.find((s) => s.id === activeSessionId)?.messages ?? [],
    [activeSessionId, sessions],
  )

  const bottomRef       = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)
  const prevId          = useRef(activeSessionId)

  /* Session switch fade */
  useEffect(() => {
    if (prevId.current !== activeSessionId) {
      setVisible(false)
      const t = setTimeout(() => { prevId.current = activeSessionId; setVisible(true) }, 150)
      return () => clearTimeout(t)
    }
  }, [activeSessionId])

  /* Auto-scroll */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages.length])

  if (messages.length === 0) return <WelcomeScreen />

  return (
    <div
      role="log"
      aria-label="Conversation"
      aria-live="polite"
      style={{
        height: '100%', overflowY: 'auto', padding: '24px 0',
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.15s ease',
        scrollbarWidth: 'thin',
        scrollbarColor: 'rgba(255,255,255,0.07) transparent',
      }}
    >
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '0 24px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        {messages.map((msg, i) =>
          msg.role === 'user'
            ? <UserMessage key={msg.id} message={msg} index={i} />
            : <AssistantMessage key={msg.id} message={msg} index={i} />,
        )}
        <div ref={bottomRef} aria-hidden="true" />
      </div>
    </div>
  )
}