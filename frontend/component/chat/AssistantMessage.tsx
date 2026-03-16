'use client'

import type { ChatMessage } from '@/types'
import { PipelinePills } from './PipelinePills'
import { DetectionTags } from './DetectionTags'
import { FrameworkTabs } from '../prompt/FrameworkTabs'
import { ScorePanel } from '../prompt/ScorePanel'
import { LoadingDots } from '../ui/LoadingDots'
import { AugeLogo } from '../ui/Augelogo'

interface Props {
  message: ChatMessage
  index: number
}

export function AssistantMessage({ message, index }: Props) {
  const best       = message.bestFramework ?? 'crispy'
  const bestPrompt = message.generatedPrompts?.find((p) => p.frameworkId === best)
  const delay      = Math.min(index, 5) * 40

  return (
    <div
      role="article"
      aria-label="AugePrompt response"
      style={{
        animation: 'msgIn 0.3s cubic-bezier(0.16,1,0.3,1) both',
        animationDelay: `${delay}ms`,
      }}
    >
      {/* ── Header row ── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>

        {/* Avatar — AugeLogo at 28px */}
        <AugeLogo size={28} />

        <span style={{
          fontSize: 11, fontWeight: 700, color: '#34D399',
          textTransform: 'uppercase', letterSpacing: '0.1em',
        }}>
          AugePrompt
        </span>

        {message.isStreaming && (
          <span style={{
            fontSize: 11, color: '#555450',
            animation: 'subtlePulse 1.5s ease-in-out infinite',
          }}>
            · processing
          </span>
        )}

        {!message.isStreaming && message.generatedPrompts && (
          <span style={{
            fontSize: 10, color: '#34D399',
            background: 'rgba(52,211,153,0.08)',
            border: '1px solid rgba(52,211,153,0.15)',
            borderRadius: 99, padding: '1px 7px', fontWeight: 500,
          }}>
            done
          </span>
        )}
      </div>

      {/* ── Body ── */}
      <div style={{ paddingLeft: 38 }}>
        {message.isStreaming && !message.pipeline?.length && <LoadingDots />}

        {message.pipeline && message.pipeline.length > 0 && (
          <div style={{ marginBottom: 10 }}>
            <PipelinePills steps={message.pipeline} />
          </div>
        )}

        {(message.language || message.intent) && (
          <div style={{
            display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12,
            animation: 'slideUp 0.3s ease both',
          }}>
            <DetectionTags language={message.language} intent={message.intent} />
          </div>
        )}

        {message.generatedPrompts && message.generatedPrompts.length > 0 && (
          <div style={{ animation: 'slideUp 0.3s ease 0.08s both' }}>
            <FrameworkTabs prompts={message.generatedPrompts} defaultFramework={best} />
            {bestPrompt && <ScorePanel score={bestPrompt.score} style={{ marginTop: 12 }} />}
          </div>
        )}
      </div>

      <style>{`
        @keyframes msgIn       { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideUp     { from { opacity: 0; transform: translateY(6px);  } to { opacity: 1; transform: translateY(0); } }
        @keyframes subtlePulse { 0%,100% { opacity: 0.5; } 50% { opacity: 1; } }
      `}</style>
    </div>
  )
}