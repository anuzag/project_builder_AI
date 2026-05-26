import { motion } from 'framer-motion'
import { CalendarDays, CheckCircle2 } from 'lucide-react'
import type { BlueprintData } from '@/store/blueprintStore'

interface RoadmapTimelineProps {
  roadmap: BlueprintData['roadmap']
}

export function RoadmapTimeline({ roadmap }: RoadmapTimelineProps) {
  if (!roadmap || roadmap.length === 0) {
    return (
      <div className="h-full flex items-center justify-center text-slate-500">
        No roadmap available for this blueprint.
      </div>
    )
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="relative border-l-2 border-slate-200/60 ml-4 space-y-12 pb-12">
        {roadmap.map((phase, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.15 }}
            className="relative pl-8"
          >
            {/* Timeline dot */}
            <div className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-white border-4 border-primary shadow-sm" />
            
            <div className="bg-white border border-slate-200/60 shadow-sm rounded-xl p-6 relative overflow-hidden group hover:border-primary/30 transition-colors">
              <div className="absolute top-0 left-0 w-1 h-full bg-primary/20 group-hover:bg-primary transition-colors" />
              
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{phase.phase}</h3>
                  {phase.duration && (
                    <div className="flex items-center gap-1.5 text-sm text-slate-500 mt-1">
                      <CalendarDays className="w-4 h-4" />
                      {phase.duration}
                    </div>
                  )}
                </div>
                <div className="text-xs font-semibold px-2 py-1 bg-slate-100 text-slate-600 rounded-md">
                  Phase {i + 1}
                </div>
              </div>

              <div className="space-y-3">
                {phase.tasks.map((task, j) => (
                  <div key={j} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-slate-700 text-sm leading-relaxed">{task}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
