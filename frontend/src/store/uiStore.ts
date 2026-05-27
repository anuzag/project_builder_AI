import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface UIState {
  isSidebarOpen: boolean
  theme: 'light' | 'dark'
  font: 'inter' | 'geist'
  toggleSidebar: () => void
  setSidebarOpen: (isOpen: boolean) => void
  setTheme: (theme: 'light' | 'dark') => void
  setFont: (font: 'inter' | 'geist') => void
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      isSidebarOpen: false,
      theme: 'light',
      font: 'inter',
      toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
      setSidebarOpen: (isOpen) => set({ isSidebarOpen: isOpen }),
      setTheme: (theme) => set({ theme }),
      setFont: (font) => set({ font }),
    }),
    {
      name: 'ui-storage',
      partialize: (state) => ({ theme: state.theme, font: state.font }),
    }
  )
)
