import { createRootRoute, Outlet } from '@tanstack/react-router'

export const Route = createRootRoute({
  component: () => (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      <Outlet />
    </div>
  ),
})
