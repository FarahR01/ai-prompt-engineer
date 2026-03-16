import { create } from 'zustand'
import { v4 as uuid } from 'uuid'
import type {
  ChatSession,
  ChatMessage,
  FrameworkId,
  GeneratedPrompt,
} from '@/types'

// ─────────────────────────────────────────────────────────────────────────────
// Store Shape
// ─────────────────────────────────────────────────────────────────────────────

interface AppStore {
  // Sessions
  sessions: ChatSession[]
  activeSessionId: string | null

  // UI State
  sidebarOpen: boolean
  activeFramework: FrameworkId
  isLoading: boolean

  // Actions — Sessions
  createSession: () => string
  setActiveSession: (id: string) => void
  deleteSession: (id: string) => void
  renameSession: (id: string, title: string) => void

  // Actions — Messages
  addMessage: (sessionId: string, message: Omit<ChatMessage, 'id' | 'timestamp'>) => string
  updateMessage: (sessionId: string, messageId: string, patch: Partial<ChatMessage>) => void

  // Actions — UI
  toggleSidebar: () => void
  setSidebarOpen: (open: boolean) => void
  setActiveFramework: (fw: FrameworkId) => void
  setLoading: (v: boolean) => void

  // Selectors
  activeSession: () => ChatSession | null
  activeMessages: () => ChatMessage[]
}

// ─────────────────────────────────────────────────────────────────────────────
// Store Implementation
// ─────────────────────────────────────────────────────────────────────────────

function makeSession(title = 'New session'): ChatSession {
  const now = new Date()
  return {
    id: uuid(),
    title,
    createdAt: now,
    updatedAt: now,
    messages: [],
    messageCount: 0,
  }
}

export const useAppStore = create<AppStore>((set, get) => ({
  sessions: [],
  activeSessionId: null,
  sidebarOpen: true,
  activeFramework: 'crispy',
  isLoading: false,

  // ── Sessions ──────────────────────────────────────────────────
  createSession() {
    const session = makeSession()
    set((s) => ({
      sessions: [session, ...s.sessions],
      activeSessionId: session.id,
    }))
    return session.id
  },

  setActiveSession(id) {
    set({ activeSessionId: id })
  },

  deleteSession(id) {
    set((s) => {
      const sessions = s.sessions.filter((s) => s.id !== id)
      const activeSessionId =
        s.activeSessionId === id
          ? (sessions[0]?.id ?? null)
          : s.activeSessionId
      return { sessions, activeSessionId }
    })
  },

  renameSession(id, title) {
    const nextTitle = title.trim()
    if (!nextTitle) return

    set((s) => ({
      sessions: s.sessions.map((session) =>
        session.id === id
          ? { ...session, title: nextTitle, updatedAt: new Date() }
          : session,
      ),
    }))
  },

  // ── Messages ──────────────────────────────────────────────────
  addMessage(sessionId, message) {
    const id = uuid()
    const msg: ChatMessage = { id, timestamp: new Date(), ...message }
    set((s) => ({
      sessions: s.sessions.map((session) =>
        session.id === sessionId
          ? {
              ...session,
              messages: [...session.messages, msg],
              messageCount: session.messageCount + 1,
              updatedAt: new Date(),
              title:
                session.messageCount === 0 && message.role === 'user'
                  ? message.content.slice(0, 50)
                  : session.title,
            }
          : session,
      ),
    }))
    return id
  },

  updateMessage(sessionId, messageId, patch) {
    set((s) => ({
      sessions: s.sessions.map((session) =>
        session.id === sessionId
          ? {
              ...session,
              messages: session.messages.map((m) =>
                m.id === messageId ? { ...m, ...patch } : m,
              ),
            }
          : session,
      ),
    }))
  },

  // ── UI ────────────────────────────────────────────────────────
  toggleSidebar() {
    set((s) => ({ sidebarOpen: !s.sidebarOpen }))
  },
  setSidebarOpen(open) {
    set({ sidebarOpen: open })
  },
  setActiveFramework(fw) {
    set({ activeFramework: fw })
  },
  setLoading(v) {
    set({ isLoading: v })
  },

  // ── Selectors ─────────────────────────────────────────────────
  activeSession() {
    const { sessions, activeSessionId } = get()
    return sessions.find((s) => s.id === activeSessionId) ?? null
  },
  activeMessages() {
    return get().activeSession()?.messages ?? []
  },
}))