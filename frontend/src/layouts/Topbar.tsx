import { Menu, Search, Bell } from 'lucide-react'
import { useUIStore } from '@/store/uiStore'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useLocation } from '@tanstack/react-router'

export function Topbar() {
  const toggleSidebar = useUIStore((state) => state.toggleSidebar)
  const { pathname } = useLocation()

  const getPageTitle = () => {
    if (pathname === '/dashboard') return 'Dashboard'
    if (pathname === '/chat') return 'New Idea'
    if (pathname === '/blueprint') return 'Blueprints'
    return 'Dashboard'
  }

  return (
    <header className="h-16 flex items-center justify-between px-4 md:px-8 border-b border-slate-200/60 bg-white/60 backdrop-blur-xl z-10">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="md:hidden p-2 -ml-2 rounded-lg hover:bg-slate-100 text-slate-600 transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-semibold tracking-tight text-slate-900 hidden sm:block">
          {getPageTitle()}
        </h1>
      </div>

      <div className="flex items-center gap-3 md:gap-6">
        <div className="relative hidden md:flex items-center">
          <Search className="w-4 h-4 text-slate-400 absolute left-3" />
          <input 
            type="text" 
            placeholder="Search projects..." 
            className="h-9 w-64 rounded-full bg-slate-100 border-none pl-9 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>
        
        <button className="p-2 rounded-full hover:bg-slate-100 text-slate-600 relative transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-2 w-2 h-2 bg-primary rounded-full ring-2 ring-white"></span>
        </button>

        <Avatar className="w-8 h-8 border border-slate-200 shadow-sm cursor-pointer hover:ring-2 hover:ring-primary/20 transition-all">
          <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
          <AvatarFallback>User</AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}
