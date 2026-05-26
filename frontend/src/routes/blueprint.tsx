import { createFileRoute } from '@tanstack/react-router'
import { AppLayout } from '@/components/layout/AppLayout'
import { Button } from '@/components/ui/button'
import { Download, Play } from 'lucide-react'
import { useBlueprintStore } from '@/store/blueprintStore'
import { WorkspaceTabs } from '@/features/workspace/components/WorkspaceTabs'

export const Route = createFileRoute('/blueprint')({
  component: BlueprintWorkspace,
})

function BlueprintWorkspace() {
  const { currentBlueprint, projects } = useBlueprintStore()
  
  const currentProject = projects[0]

  if (!currentBlueprint || !currentProject) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-full">
          <p className="text-slate-500">No blueprint generated yet. Start a new idea in chat!</p>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto space-y-6 pb-20 h-full flex flex-col">
        {/* Workspace Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">
                {currentBlueprint.projectOverview?.projectName || currentProject.title}
              </span>
            </h1>
            <p className="text-slate-500 mt-1">
              {currentBlueprint.projectOverview?.description || "Generated AI Architecture"}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="bg-white/60 backdrop-blur-md">
              <Download className="w-4 h-4 mr-2" />
              Export Spec
            </Button>
            <Button className="shadow-[0_0_20px_rgba(var(--primary),0.4)]">
              <Play className="w-4 h-4 mr-2" />
              Deploy Project
            </Button>
          </div>
        </div>

        {/* Tabbed Workspace Interface */}
        <div className="flex-1 mt-4">
          <WorkspaceTabs blueprint={currentBlueprint} />
        </div>
      </div>
    </AppLayout>
  )
}
