'use client'

import { Topbar }              from '@/component/layout/Topbar'
import { Sidebar }             from '@/component/sidebar/Sidebar'
import { GuestLimitProvider }  from '@/component/guest/GuestLimitContext'
import { RegisterDialog } from '@/component/guest/RegisterDialog'

export default function ChatLayout({ children }: { children: React.ReactNode }) {
  return (
    /* GuestLimitProvider wraps everything so both ChatInput
       and RegisterDialog share the same guest state */
    <GuestLimitProvider>
      <div style={{
        display: 'flex',
        height: '100vh',
        overflow: 'hidden',
        background: '#111210',
      }}>
        <Sidebar />
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          minWidth: 0,
          overflow: 'hidden',
        }}>
          <Topbar />
          <main style={{
            flex: 1,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}>
            {children}
          </main>
        </div>
      </div>

      {/* Rendered at root level so it overlays everything */}
      <RegisterDialog />
    </GuestLimitProvider>
  )
}