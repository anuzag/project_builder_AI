import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LayoutDashboard, Network, Milestone, TerminalSquare, FileJson, FileText, Database, Terminal, Maximize2, Minimize2 } from 'lucide-react'
import type { BlueprintData } from '@/store/blueprintStore'
import { OverviewTab } from './OverviewTab'
import { ArchitectureCanvas } from '@/features/architecture/components/ArchitectureCanvas'
import { RoadmapTimeline } from '@/features/roadmap/components/RoadmapTimeline'
import { PromptPipeline } from '@/features/promptPipeline/components/PromptPipeline'
import { ExportTab } from '@/features/export/components/ExportTab'
import { CodeViewer } from '@/features/blueprint/components/CodeViewer'
import { SystemDesignTab, MermaidDiagram } from '@/features/systemDesign/components/SystemDesignTab'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

interface WorkspaceTabsProps {
  blueprint: BlueprintData
}

type TabType = 'overview' | 'systemDesign' | 'databaseSchema' | 'apiRoutes' | 'architecture' | 'roadmap' | 'prompts' | 'export'

export function WorkspaceTabs({ blueprint }: WorkspaceTabsProps) {
  const [activeTab, setActiveTab] = useState<TabType>('overview')
  const [isFullscreen, setIsFullscreen] = useState(false)

  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'systemDesign', label: 'System Design', icon: FileText },
    { id: 'databaseSchema', label: 'Database Schema', icon: Database },
    { id: 'apiRoutes', label: 'API Specs', icon: Terminal },
    { id: 'architecture', label: 'Architecture', icon: Network },
    { id: 'roadmap', label: 'Roadmap', icon: Milestone },
    { id: 'prompts', label: 'AI Prompts', icon: TerminalSquare },
    { id: 'export', label: 'Export', icon: FileJson },
  ] as const

  return (
    <motion.div 
      layout
      transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
      className={
        isFullscreen 
          ? "fixed inset-4 md:inset-8 z-50 flex flex-col bg-white/60 backdrop-blur-3xl border border-slate-200/80 rounded-3xl shadow-2xl overflow-hidden" 
          : "flex flex-col h-full bg-white/40 backdrop-blur-xl border border-slate-200/60 rounded-2xl overflow-hidden shadow-sm"
      }
    >
      {/* Tab Navigation */}
      <div className="flex items-center gap-1 p-2 border-b border-slate-200/60 bg-slate-50/50 overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`relative flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                isActive ? 'text-primary' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100/50'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-white rounded-lg shadow-sm border border-slate-200/50"
                  style={{ zIndex: -1 }}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </button>
          )
        })}
        <button
          onClick={() => setIsFullscreen(!isFullscreen)}
          className="p-2 ml-auto text-slate-400 hover:text-slate-700 hover:bg-slate-200/50 rounded-lg transition-colors shrink-0"
          title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
        >
          {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
        </button>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-hidden relative bg-slate-50/30">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 overflow-y-auto"
          >
            {activeTab === 'overview' && <OverviewTab blueprint={blueprint} />}
            {activeTab === 'systemDesign' && <SystemDesignTab blueprint={blueprint} />}
            {activeTab === 'databaseSchema' && (
              <div className="p-6 md:p-10 max-w-5xl mx-auto">
                <div className="mb-6 shrink-0">
                  <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Database Schema & ER Diagram</h2>
                  <p className="text-slate-500 text-sm mt-0.5">Visual relational entity models and production-ready Prisma/SQL specifications.</p>
                </div>
                <div className="prose prose-slate prose-h3:text-slate-800 prose-code:text-purple-700 max-w-none pb-20">
                  <ReactMarkdown 
                    remarkPlugins={[remarkGfm]}
                    components={{
                      code({ node, className, children, ...props }) {
                        const match = /language-(\w+)/.exec(className || '')
                        const codeStr = String(children).replace(/\n$/, '')
                        
                        if (match && match[1] === 'mermaid') {
                          return <MermaidDiagram chart={codeStr} />
                        }
                        
                        if (match) {
                          return (
                            <div className="my-6 rounded-xl overflow-hidden shadow-sm border border-slate-200/60 h-[400px]">
                              <CodeViewer code={codeStr} />
                            </div>
                          )
                        }
                        
                        return (
                          <code className="bg-slate-100 text-purple-700 px-1.5 py-0.5 rounded-md text-sm font-mono border border-slate-200" {...props}>
                            {children}
                          </code>
                        )
                      }
                    }}
                  >
                    {blueprint.databaseSchema || 'No database schema generated yet.'}
                  </ReactMarkdown>
                </div>
              </div>
            )}
            {activeTab === 'apiRoutes' && (
              <div className="p-6 md:p-10 max-w-5xl mx-auto">
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-slate-900 tracking-tight">REST API Architecture</h2>
                  <p className="text-slate-500 text-sm mt-0.5">Communications specifications and complete endpoint mapping.</p>
                </div>
                <div className="bg-white border border-slate-200/60 rounded-2xl overflow-hidden shadow-sm divide-y divide-slate-200/60">
                  {blueprint.apiRoutes?.length ? blueprint.apiRoutes.map((api, i) => (
                    <div key={i} className="flex flex-col md:flex-row md:items-center gap-4 p-5 hover:bg-slate-50 transition-colors">
                      <div className="flex items-center gap-3 shrink-0">
                        <span className={`px-3 py-1.5 rounded-lg text-xs font-bold w-20 text-center tracking-wider ${
                          api.method === 'GET' ? 'bg-blue-100 border border-blue-200 text-blue-700' :
                          api.method === 'POST' ? 'bg-emerald-100 border border-emerald-200 text-emerald-700' :
                          api.method === 'PUT' ? 'bg-yellow-100 border border-yellow-200 text-yellow-700' :
                          'bg-red-100 border border-red-200 text-red-700'
                        }`}>
                          {api.method}
                        </span>
                        <code className="text-sm font-mono text-slate-800 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200/60">{api.path}</code>
                      </div>
                      <div className="text-sm text-slate-600 md:ml-4 flex-1">
                        {api.description}
                      </div>
                    </div>
                  )) : (
                    <div className="p-12 text-center text-slate-500 text-sm">No API endpoints defined yet.</div>
                  )}
                </div>
              </div>
            )}
            {activeTab === 'architecture' && <ArchitectureCanvas blueprint={blueprint} />}
            {activeTab === 'roadmap' && <RoadmapTimeline roadmap={blueprint.roadmap} />}
            {activeTab === 'prompts' && <PromptPipeline pipeline={blueprint.promptPipeline} />}
            {activeTab === 'export' && <ExportTab blueprint={blueprint} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
