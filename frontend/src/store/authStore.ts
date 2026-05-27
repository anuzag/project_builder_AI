import { create } from 'zustand'
import { insforge } from '@/lib/insforge'

interface AuthState {
  user: any | null
  isLoading: boolean
  setUser: (user: any | null) => void
  checkSession: () => Promise<void>
  signOut: () => Promise<void>
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,
  setUser: (user) => set({ user }),
  checkSession: async () => {
    try {
      const { data, error } = await insforge.auth.getCurrentUser()
      if (data?.user) {
        set({ user: data.user })
      } else {
        set({ user: null })
      }
    } catch (err) {
      console.error("Session check failed", err)
      set({ user: null })
    } finally {
      set({ isLoading: false })
    }
  },
  signOut: async () => {
    set({ isLoading: true })
    await insforge.auth.signOut()
    set({ user: null, isLoading: false })
  }
}))
