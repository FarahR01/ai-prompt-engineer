'use client'

import { cn } from '@/lib/cn'
import { SidebarHeader } from './SidebarHeader'
import { SidebarHistory } from './SidebarHistory'
import { SidebarNav } from './SidebarNav'
import { useAppStore } from '@/store/useappstore'

export function Sidebar() {
  const sidebarOpen = useAppStore((s) => s.sidebarOpen)
  const toggleSidebar = useAppStore((s) => s.toggleSidebar)

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/50 lg:hidden transition-opacity duration-200"
          aria-hidden="true"
          onClick={toggleSidebar}
          role="button"
          tabIndex={-1}
          onKeyDown={(e) => e.key === 'Escape' && toggleSidebar()}
        />
      )}

      <aside
        aria-hidden={!sidebarOpen}
        className="relative z-30 flex flex-col h-[100dvh] transition-[width,min-width] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] w-full sm:w-[260px] lg:w-[260px] touch-pan-y overflow-x-hidden"
        style={{
          width: sidebarOpen ? 'min(100vw, 260px)' : 0,
          minWidth: sidebarOpen ? 'min(100vw, 260px)' : 0,
          overflow: 'hidden',
          background: '#161714',
          borderRight: '1px solid rgba(255,255,255,0.07)',
          pointerEvents: sidebarOpen ? 'auto' : 'none',
          WebkitOverflowScrolling: 'touch',
        }}
      >
        {/* Ambient top glow */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0,
            background: 'radial-gradient(ellipse 140% 60% at 50% 0%, rgba(110,231,183,0.055) 0%, transparent 100%)',
          }}
        />

        <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>
          <SidebarHeader />

          <div
            style={{ flex: 1, minHeight: 0, overflowY: 'auto', overflowX: 'hidden', scrollbarWidth: 'thin', scrollbarColor: 'rgba(255,255,255,0.06) transparent', WebkitOverflowScrolling: 'touch' }}
            className="sidebar-scroll-region"
            role="region"
            aria-label="Sidebar content"
          >
            <SidebarHistory />
          </div>

          <SidebarNav />
        </div>
      </aside>

      <style>{`
        .sidebar-scroll-region {
          -webkit-overflow-scrolling: touch;
          scroll-behavior: smooth;
        }
        
        .sidebar-scroll-region::-webkit-scrollbar { width: 3px; }
        .sidebar-scroll-region::-webkit-scrollbar-track { background: transparent; }
        .sidebar-scroll-region::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.06); border-radius: 99px; }
        .sidebar-scroll-region::-webkit-scrollbar-thumb:hover { background: rgba(110,231,183,0.2); }
        
        @media (max-width: 640px) {
          .sidebar-scroll-region::-webkit-scrollbar { width: 4px; }
        }
      `}</style>
    </>
  )
}