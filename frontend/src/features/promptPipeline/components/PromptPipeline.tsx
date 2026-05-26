import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Copy, ChevronDown, ChevronUp, Terminal } from 'lucide-react'
import type { BlueprintData } from '@/store/blueprintStore'
import { useBlueprintStore } from '@/store/blueprintStore'
import { Button } from '@/components/ui/button'

interface PromptPipelineProps {
  pipeline: BlueprintData['promptPipeline']
}

export function PromptPipeline({ pipeline }: PromptPipelineProps) {
  const [expandedStep, setExpandedStep] = useState<number | null>(0)
  const [copiedStep, setCopiedStep] = useState<number | null>(null)
  const { completedPrompts, markPromptComplete } = useBlueprintStore()

  if (!pipeline || pipeline.length === 0) {
    return (
      <div className="h-full flex items-center justify-center text-slate-500">
        No prompt pipeline generated for this project.
      </div>
    )
  }

  const handleCopy = async (prompt: string, stepIndex: number) => {
    await navigator.clipboard.writeText(prompt)
    setCopiedStep(stepIndex)
    setTimeout(() => setCopiedStep(null), 2000)
  }

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-4">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Terminal className="w-5 h-5 text-purple-600" />
            AI Execution Pipeline
          </h2>
          <p className="text-sm text-slate-500 mt-1">Copy these prompts sequentially into your AI editor (Cursor/Windsurf) to build the app.</p>
        </div>
        <div className="text-sm font-medium px-3 py-1 bg-purple-100 text-purple-700 rounded-full">
          {completedPrompts.length} / {pipeline.length} Completed
        </div>
      </div>

      <div className="space-y-4">
        {pipeline.map((step, index) => {
          const isExpanded = expandedStep === index
          const isCompleted = completedPrompts.includes(step.title)

          return (
            <motion.div 
              key={index}
              layout
              className={`bg-white border rounded-xl overflow-hidden transition-all duration-200 ${
                isCompleted ? 'border-emerald-200 shadow-[0_0_15px_rgba(16,185,129,0.1)]' : 'border-slate-200 shadow-sm'
              }`}
            >
              <div 
                className={`p-4 flex items-center justify-between cursor-pointer select-none ${
                  isCompleted ? 'bg-emerald-50/50' : 'bg-white hover:bg-slate-50'
                }`}
                onClick={() => setExpandedStep(isExpanded ? null : index)}
              >
                <div className="flex items-center gap-4">
                  <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold ${
                    isCompleted ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {isCompleted ? <Check className="w-4 h-4" /> : step.step}
                  </div>
                  <div>
                    <h3 className={`font-semibold ${isCompleted ? 'text-emerald-900' : 'text-slate-900'}`}>
                      {step.title}
                    </h3>
                    {step.description && !isExpanded && (
                      <p className="text-sm text-slate-500 truncate max-w-md">{step.description}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`h-8 ${isCompleted ? 'text-emerald-600 hover:text-emerald-700 hover:bg-emerald-100' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation()
                      markPromptComplete(step.title)
                    }}
                  >
                    <Check className={`w-4 h-4 mr-1.5 ${isCompleted ? 'opacity-100' : 'opacity-30'}`} />
                    {isCompleted ? 'Completed' : 'Mark Done'}
                  </Button>
                  {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                </div>
              </div>

              {isExpanded && (
                <div className="p-4 pt-0 border-t border-slate-100">
                  {step.description && (
                    <p className="text-sm text-slate-600 mb-4 mt-4">{step.description}</p>
                  )}
                  <div className="relative group mt-4">
                    <div className="absolute right-2 top-2">
                      <Button 
                        size="sm" 
                        variant="secondary" 
                        className="h-8 bg-white/10 hover:bg-white/20 text-emerald-50 backdrop-blur-md border border-white/20"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleCopy(step.prompt, index)
                        }}
                      >
                        {copiedStep === index ? (
                          <><Check className="w-3 h-3 mr-1.5" /> Copied</>
                        ) : (
                          <><Copy className="w-3 h-3 mr-1.5" /> Copy Prompt</>
                        )}
                      </Button>
                    </div>
                    <pre className="p-4 bg-slate-950 text-emerald-400 text-sm font-mono rounded-lg overflow-x-auto whitespace-pre-wrap">
                      <code>{step.prompt}</code>
                    </pre>
                  </div>
                </div>
              )}
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
