import { Link, useLocation, useNavigate } from '@tanstack/react-router'
import { LayoutDashboard, MessageSquarePlus, FileCode2, Settings, LogOut, Code2, LogIn } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useUIStore } from '@/store/uiStore'
import { useAuthStore } from '@/store/authStore'
import { useBlueprintStore } from '@/store/blueprintStore'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'

interface SidebarItemProps {
  icon: LucideIcon
  label: string
  to: string
  search?: Record<string, any>
}

function SidebarItem({ icon: Icon, label, to, search }: SidebarItemProps) {
  const { pathname, search: currentSearch } = useLocation()
  const isActive = pathname === to && (!search || (currentSearch as any).projectId === search.projectId)
  const setSidebarOpen = useUIStore((state) => state.setSidebarOpen)

  return (
    <Link
      to={to}
      search={search}
      onClick={() => setSidebarOpen(false)}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
        isActive 
          ? 'bg-slate-200 text-slate-900 shadow-sm' 
          : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
      }`}
    >
      <Icon className="w-4 h-4" />
      <span className="truncate">{label}</span>
    </Link>
  )
}

export function Sidebar() {
  const { isSidebarOpen, setSidebarOpen } = useUIStore()
  const { user, signOut } = useAuthStore()
  const { projects, fetchProjects } = useBlueprintStore()
  const navigate = useNavigate()

  useEffect(() => {
    if (user) {
      fetchProjects()
    }
  }, [user, fetchProjects])

  const handleSignOut = async () => {
    setSidebarOpen(false)
    await signOut()
    navigate({ to: '/' })
  }

  const SidebarContent = (
    <div className="flex flex-col h-full bg-white/80 backdrop-blur-xl border-r border-slate-200/60 w-64 shadow-xl md:shadow-none">
      <div className="h-16 flex items-center px-6 border-b border-slate-200/60">
        <Link to="/" onClick={() => setSidebarOpen(false)} className="flex items-center gap-2 font-bold text-lg tracking-tight">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center shadow-md shadow-primary/20">
            <Code2 className="w-5 h-5 text-white" />
          </div>
          BuildFlow<span className="text-primary">AI</span>
        </Link>
      </div>
      
      <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
        <SidebarItem icon={LayoutDashboard} label="Dashboard" to="/dashboard" />
        
        <div className="pt-2">
          <SidebarItem icon={MessageSquarePlus} label="New Idea" to="/chat" />
          
          {projects.length > 0 && (
            <div className="mt-4">
              <h3 className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Recent Blueprints</h3>
              <div className="ml-5 pl-4 border-l-2 border-slate-200/60 dark:border-slate-800 space-y-1 relative">
                {projects.slice(0, 8).map((p, index) => (
                  <div key={p.id} className="relative">
                    <div className="absolute -left-4 top-1/2 w-3 border-t-2 border-slate-200/60 dark:border-slate-800" />
                    <SidebarItem 
                      icon={FileCode2} 
                      label={p.title} 
                      to="/blueprint" 
                      search={{ projectId: p.id }} 
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>
      
      <div className="p-4 border-t border-slate-200/60 space-y-1">
        <SidebarItem icon={Settings} label="Settings" to="/settings" />
        {user ? (
          <button
            onClick={handleSignOut}
            className="flex w-full items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-slate-500 hover:text-slate-900 hover:bg-slate-100"
          >
            <LogOut className="w-4 h-4" />
            Log out
          </button>
        ) : (
          <SidebarItem icon={LogIn} label="Log in" to="/login" />
        )}
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-shrink-0 h-full z-20">
        {SidebarContent}
      </aside>

      {/* Mobile Sidebar (Drawer) */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 md:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', bounce: 0, duration: 0.3 }}
              className="fixed inset-y-0 left-0 z-50 md:hidden"
            >
              {SidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
