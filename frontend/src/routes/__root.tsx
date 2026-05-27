import { createRootRoute, Outlet } from '@tanstack/react-router'
import { useEffect } from 'react'
import { useAuthStore } from '@/store/authStore'

function RootComponent() {
  const checkSession = useAuthStore(state => state.checkSession)

  useEffect(() => {
    checkSession()
  }, [checkSession])

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      <Outlet />
    </div>
  )
}

export const Route = createRootRoute({
  component: RootComponent,
})
