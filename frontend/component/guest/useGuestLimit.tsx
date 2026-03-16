'use client'

import { useEffect, useState } from 'react'

const STORAGE_KEY = 'ap_guest_prompts'
const FREE_LIMIT  = 1

/** Returns how many prompts the guest has sent (persisted across page reloads). */
function getGuestCount(): number {
  if (typeof window === 'undefined') return 0
  return parseInt(localStorage.getItem(STORAGE_KEY) ?? '0', 10)
}

function incrementGuestCount(): number {
  const next = getGuestCount() + 1
  localStorage.setItem(STORAGE_KEY, String(next))
  return next
}

interface UseGuestLimitReturn {
  /** Call this after every successful prompt send */
  recordPrompt: () => void
  /** True when the register dialog should be shown */
  showRegisterDialog: boolean
  /** Dismiss the dialog (user clicks ✕ or "Maybe later") */
  dismissDialog: () => void
  /** How many prompts the guest has used */
  guestCount: number
  /** Whether the guest has hit or exceeded the free limit */
  isLimitReached: boolean
}

export function useGuestLimit(): UseGuestLimitReturn {
  const [guestCount, setGuestCount]           = useState(0)
  const [showRegisterDialog, setShowDialog]   = useState(false)

  // Hydrate from localStorage on mount
  useEffect(() => {
    setGuestCount(getGuestCount())
  }, [])

  const recordPrompt = () => {
    const next = incrementGuestCount()
    setGuestCount(next)
    if (next >= FREE_LIMIT) {
      setShowDialog(true)
    }
  }

  const dismissDialog = () => setShowDialog(false)

  return {
    recordPrompt,
    showRegisterDialog,
    dismissDialog,
    guestCount,
    isLimitReached: guestCount >= FREE_LIMIT,
  }
}