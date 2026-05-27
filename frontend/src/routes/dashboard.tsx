import { createFileRoute } from '@tanstack/react-router'
import { AppLayout } from '@/components/layout/AppLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, Database, Server, Cpu } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { useBlueprintStore } from '@/store/blueprintStore'
import { useAuthStore } from '@/store/authStore'
import { useEffect } from 'react'

export const Route = createFileRoute('/dashboard')({
  component: Dashboard,
})

const IconMap = {
  Server: Server,
  Database: Database,
  Cpu: Cpu
}

function Dashboard() {
  const projects = useBlueprintStore(state => state.projects)
  const fetchProjects = useBlueprintStore(state => state.fetchProjects)
  const user = useAuthStore(state => state.user)

  useEffect(() => {
    if (user) {
      fetchProjects()
    }
  }, [user, fetchProjects])

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h1>
            <p className="text-slate-500 mt-1">Manage your generated AI blueprints.</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-white shadow-md shadow-primary/20 w-full sm:w-auto" asChild>
            <Link to="/chat">
              <Plus className="w-4 h-4 mr-2" />
              New Blueprint
            </Link>
          </Button>
        </div>

        {!user ? (
          <div className="flex flex-col items-center justify-center p-12 bg-white/60 backdrop-blur-xl border border-slate-200/60 rounded-2xl shadow-sm text-center">
            <h3 className="text-xl font-semibold text-slate-800">Your session has expired</h3>
            <p className="text-slate-500 mt-2 mb-6 max-w-md">Please log in to view and manage your generated blueprints.</p>
            <Button asChild>
              <Link to="/login">Log In</Link>
            </Button>
          </div>
        ) : projects.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 bg-white/60 backdrop-blur-xl border border-slate-200/60 rounded-2xl shadow-sm text-center">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-4">
              <Server className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold text-slate-800">No blueprints yet</h3>
            <p className="text-slate-500 mt-2 mb-6 max-w-md">You haven't generated any AI architecture blueprints. Start a new chat to build your first project!</p>
            <Button asChild>
              <Link to="/chat">Create Blueprint</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((bp, i) => {
              const IconComponent = IconMap[bp.iconType] || Server
              return (
                <motion.div
                  key={bp.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="h-full bg-white/60 backdrop-blur-xl hover:bg-white transition-colors cursor-pointer border-slate-200/60 shadow-sm flex flex-col">
                    <CardHeader className="pb-3 border-b border-slate-100">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-2 shadow-inner">
                        <IconComponent className="w-5 h-5 text-primary" />
                      </div>
                      <CardTitle className="text-lg text-slate-900 line-clamp-1" title={bp.title}>{bp.title}</CardTitle>
                      <CardDescription>{bp.date}</CardDescription>
                    </CardHeader>
                    <CardContent className="pt-4 mt-auto">
                      <div className="flex items-center justify-between">
                        <span className="text-xs px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200 font-medium">
                          {bp.status}
                        </span>
                        <Button variant="ghost" size="sm" className="hover:bg-primary/5 text-primary font-medium" asChild>
                          <Link to="/blueprint" search={{ projectId: bp.id }}>View Details</Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        )}
      </div>
    </AppLayout>
  )
}
