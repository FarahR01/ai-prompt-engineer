import type { ChatMessage } from '@/types'

interface Props {
  message: ChatMessage
  index: number
}

export function UserMessage({ message, index }: Props) {
  const delay = Math.min(index, 5) * 40

  return (
    <div
      role="article"
      aria-label="Your message"
      style={{
        display: 'flex', justifyContent: 'flex-end',
        animation: 'msgIn 0.3s cubic-bezier(0.16,1,0.3,1) both',
        animationDelay: `${delay}ms`,
      }}
    >
      <div style={{
        maxWidth: '82%',
        background: '#1F201E',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: '14px 14px 4px 14px',
        padding: '10px 14px',
        fontSize: 13,
        color: '#E8E6E0',
        lineHeight: 1.65,
        boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
      }}>
        {message.content}
      </div>

      <style>{`
        @keyframes msgIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}