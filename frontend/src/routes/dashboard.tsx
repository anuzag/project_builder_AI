import { createFileRoute } from '@tanstack/react-router'
import { AppLayout } from '@/components/layout/AppLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, Database, Server, Cpu } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { useBlueprintStore } from '@/store/blueprintStore'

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
                    <CardTitle className="text-lg text-slate-900">{bp.title}</CardTitle>
                    <CardDescription>{bp.date}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-4 mt-auto">
                    <div className="flex items-center justify-between">
                      <span className="text-xs px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200 font-medium">
                        {bp.status}
                      </span>
                      <Button variant="ghost" size="sm" className="hover:bg-primary/5 text-primary font-medium" asChild>
                        <Link to="/blueprint">View Details</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </AppLayout>
  )
}
