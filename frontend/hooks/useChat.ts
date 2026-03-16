'use client'

import { useCallback } from 'react'
import { buildInitialPipeline } from '@/lib/pipeline/steps'
import type { PipelineStep } from '@/types'
import { useAppStore } from '@/store/useappstore'

// ─────────────────────────────────────────────────────────────────────────────
// useChat — handles message sending and pipeline orchestration
// ─────────────────────────────────────────────────────────────────────────────

export function useChat() {
  const {
    activeSessionId,
    createSession,
    addMessage,
    updateMessage,
    setLoading,
    isLoading,
  } = useAppStore()

  const sendMessage = useCallback(
    async (content: string) => {
      const trimmed = content.trim()
      if (!trimmed || isLoading) return

      setLoading(true)

      // Ensure active session exists
      const sessionId = activeSessionId ?? createSession()

      // Add user message
      addMessage(sessionId, { role: 'user', content: trimmed })

      // Add assistant placeholder
      const initialPipeline = buildInitialPipeline()
      const assistantId = addMessage(sessionId, {
        role: 'assistant',
        content: '',
        isStreaming: true,
        pipeline: initialPipeline,
      })

      // Helper: get current pipeline from store and advance a step
      const advanceStep = (step: PipelineStep, status: 'running' | 'done' | 'error') => {
        const currentMessages = useAppStore.getState().activeMessages()
        const currentMsg = currentMessages.find((m) => m.id === assistantId)
        const currentPipeline = currentMsg?.pipeline ?? initialPipeline
        const updated = currentPipeline.map((s) =>
          s.step === step ? { ...s, status } : s,
        )
        updateMessage(sessionId, assistantId, { pipeline: updated })
      }

      try {
        advanceStep('language_detection', 'running')

        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: trimmed }),
        })

        if (!res.ok) throw new Error('API error')

        const data = await res.json()

        // Mark all pipeline steps done
        const donePipeline = buildInitialPipeline().map((s) => ({
          ...s,
          status: 'done' as const,
        }))

        updateMessage(sessionId, assistantId, {
          isStreaming: false,
          pipeline: donePipeline,
          language: data.language,
          intent: data.intent,
          generatedPrompts: data.generatedPrompts,
          bestFramework: data.bestFramework,
        })
      } catch (err) {
        const errorPipeline = buildInitialPipeline().map((s) => ({
          ...s,
          status: 'error' as const,
        }))
        updateMessage(sessionId, assistantId, {
          isStreaming: false,
          pipeline: errorPipeline,
          content: 'Something went wrong. Please try again.',
        })
      } finally {
        setLoading(false)
      }
    },
    [activeSessionId, createSession, addMessage, updateMessage, setLoading, isLoading],
  )

  return { sendMessage, isLoading }
}