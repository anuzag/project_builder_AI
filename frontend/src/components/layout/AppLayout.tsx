import type { ReactNode } from 'react'
import { useEffect } from 'react'
import { Sidebar } from '@/layouts/Sidebar'
import { Topbar } from '@/layouts/Topbar'
import { useUIStore } from '@/store/uiStore'

export function AppLayout({ children }: { children: ReactNode }) {
  const { theme, font } = useUIStore()

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }

    if (font === 'geist') {
      root.style.fontFamily = 'Geist, sans-serif'
    } else {
      root.style.fontFamily = 'Inter, sans-serif'
    }
  }, [theme, font])

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors">
      <Sidebar />
      
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative z-30">
        <Topbar />
        
        {/* Top ambient glow */}
        <div className="absolute top-16 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>
        <div className="absolute top-16 inset-x-0 h-32 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none"></div>
        
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8">
          {children}
        </div>
      </main>
    </div>
  )
}
