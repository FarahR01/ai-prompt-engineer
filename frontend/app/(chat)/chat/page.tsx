'use client'

import { useEffect } from 'react'
import { ChatWindow } from '@/component/chat/ChatWindow'
import { ChatInput } from '@/component/chat/ChatInput'
import { useAppStore } from '@/store/useappstore'

export default function ChatPage() {
  const { createSession, activeSessionId } = useAppStore()

  // Auto-create a session on first load
  useEffect(() => {
    if (!activeSessionId) {
      createSession()
    }
  }, [activeSessionId, createSession])

  return (
    <div className="flex flex-col h-full">
      <ChatWindow />
      <ChatInput />
    </div>
  )
}