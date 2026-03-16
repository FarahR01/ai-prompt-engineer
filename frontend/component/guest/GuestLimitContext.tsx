'use client'

import { createContext, useContext, ReactNode } from 'react'
import { useGuestLimit } from './useGuestLimit'

type GuestLimitContextValue = ReturnType<typeof useGuestLimit>

const GuestLimitContext = createContext<GuestLimitContextValue | null>(null)

export function GuestLimitProvider({ children }: { children: ReactNode }) {
  const value = useGuestLimit()
  return (
    <GuestLimitContext.Provider value={value}>
      {children}
    </GuestLimitContext.Provider>
  )
}

export function useGuestLimitContext(): GuestLimitContextValue {
  const ctx = useContext(GuestLimitContext)
  if (!ctx) throw new Error('useGuestLimitContext must be used inside GuestLimitProvider')
  return ctx
}