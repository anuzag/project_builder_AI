import { Layers, Database, Terminal, Zap } from 'lucide-react'
import type { BlueprintData } from '@/store/blueprintStore'
import { BlueprintCard } from '@/features/blueprint/components/BlueprintCard'
import { CodeViewer } from '@/features/blueprint/components/CodeViewer'

interface OverviewTabProps {
  blueprint: BlueprintData
}

export function OverviewTab({ blueprint }: OverviewTabProps) {
  return (
    <div className="p-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Project Metrics */}
        {blueprint.projectOverview && (
          <BlueprintCard title="Project Summary" className="lg:col-span-3">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                <div className="text-xs text-slate-500 uppercase font-semibold">Complexity</div>
                <div className="mt-1 font-medium text-slate-900">{blueprint.projectOverview.complexity}</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                <div className="text-xs text-slate-500 uppercase font-semibold">Est. Timeline</div>
                <div className="mt-1 font-medium text-slate-900">{blueprint.projectOverview.estimatedTimeline}</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                <div className="text-xs text-slate-500 uppercase font-semibold">Est. Budget</div>
                <div className="mt-1 font-medium text-slate-900">{blueprint.projectOverview.estimatedBudget}</div>
              </div>
              <div className="p-4 rounded-xl bg-purple-50 border border-purple-100">
                <div className="text-xs text-purple-600 uppercase font-semibold">AI Services</div>
                <div className="mt-1 font-medium text-purple-900">{blueprint?.techStack?.aiServices?.length || 0} Integrations</div>
              </div>
            </div>
          </BlueprintCard>
        )}

        {/* Tech Stack */}
        <BlueprintCard 
          title={<><Layers className="w-5 h-5 text-blue-500" /> Tech Stack</>}
          delay={0.1}
        >
          <div className="space-y-6">
            <div className="space-y-3">
              <div className="text-sm font-semibold text-slate-900">Frontend</div>
              <div className="flex flex-wrap gap-2">
                {(blueprint?.techStack?.frontend?.length ? blueprint.techStack.frontend : ['React', 'Tailwind CSS']).map(t => (
                  <span key={t} className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-700 shadow-sm">{t}</span>
                ))}
              </div>
            </div>
            <div className="space-y-3">
              <div className="text-sm font-semibold text-slate-900">Backend & DB</div>
              <div className="flex flex-wrap gap-2">
                {((blueprint?.techStack?.backend?.length || blueprint?.techStack?.database?.length) ? 
                  [...(blueprint?.techStack?.backend || []), ...(blueprint?.techStack?.database || [])] : 
                  ['Node.js', 'Express', 'PostgreSQL']).map(t => (
                  <span key={t} className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-700 shadow-sm">{t}</span>
                ))}
              </div>
            </div>
            {blueprint?.techStack?.aiServices && blueprint?.techStack?.aiServices.length > 0 && (
              <div className="space-y-3">
                <div className="text-sm font-semibold text-slate-900 flex items-center gap-1.5"><Zap className="w-4 h-4 text-purple-500"/> AI Engine</div>
                <div className="flex flex-wrap gap-2">
                  {blueprint?.techStack?.aiServices.map(t => (
                    <span key={t} className="px-2.5 py-1 rounded-md bg-purple-50 border border-purple-200 text-xs font-medium text-purple-700">{t}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </BlueprintCard>

        {/* Database Schema */}
        <BlueprintCard 
          title={<><Database className="w-5 h-5 text-primary" /> Schema Design</>}
          className="lg:col-span-2"
          contentClassName="p-0 h-[400px] lg:h-auto"
          delay={0.2}
        >
          <CodeViewer code={blueprint.databaseSchema || '-- Schema will be generated upon request --'} />
        </BlueprintCard>

        {/* API Endpoints */}
        <BlueprintCard 
          title={<><Terminal className="w-5 h-5 text-emerald-500" /> REST API Architecture</>}
          className="lg:col-span-3"
          contentClassName="p-0"
          delay={0.3}
        >
          <div className="divide-y divide-slate-200/60">
            {blueprint.apiRoutes?.length ? blueprint.apiRoutes.map((api, i) => (
              <div key={i} className="flex items-center gap-4 p-4 hover:bg-slate-50 transition-colors">
                <span className={`px-2 py-1 rounded text-xs font-bold w-16 text-center ${
                  api.method === 'GET' ? 'bg-blue-100 text-blue-700' :
                  api.method === 'POST' ? 'bg-emerald-100 text-emerald-700' :
                  api.method === 'PUT' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {api.method}
                </span>
                <code className="text-sm font-mono text-slate-800 bg-slate-100 px-2 py-0.5 rounded">{api.path}</code>
                <span className="text-sm text-slate-500 ml-auto hidden sm:block">{api.description}</span>
              </div>
            )) : (
              <div className="p-8 text-center text-slate-500 text-sm">No API endpoints defined yet.</div>
            )}
          </div>
        </BlueprintCard>

      </div>
    </div>
  )
}
