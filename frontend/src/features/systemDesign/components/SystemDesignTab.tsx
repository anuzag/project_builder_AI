import { useState, useEffect, useRef } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { FileText } from 'lucide-react'
import type { BlueprintData } from '@/store/blueprintStore'
import mermaid from 'mermaid'
import { sanitizeMermaid } from '@/lib/mermaid'

// Initialize Mermaid with a premium light theme with purple accents
mermaid.initialize({
  startOnLoad: false,
  theme: 'base',
  securityLevel: 'loose',
  themeVariables: {
    background: '#faf5ff',
    primaryColor: '#e9d5ff',
    primaryTextColor: '#1e293b',
    lineColor: '#a855f7',
    secondaryColor: '#f3e8ff',
    tertiaryColor: '#faf5ff',
    mainBkg: '#ffffff',
    nodeBorder: '#c084fc',
    actorBkg: '#f3e8ff',
    actorBorder: '#a855f7',
    signalColor: '#a855f7',
    signalLineColor: '#a855f7',
    labelTextColor: '#475569',
    loopBkg: '#f3e8ff',
    noteBkg: '#faf5ff',
    noteBorder: '#c084fc',
  }
})

export function MermaidDiagram({ chart }: { chart: string }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [svg, setSvg] = useState<string>('')
  const [error, setError] = useState<boolean>(false)

  useEffect(() => {
    if (!containerRef.current || !chart) return
    setError(false)
    const id = `mermaid-${Math.random().toString(36).substring(2, 11)}`
    
    containerRef.current.innerHTML = ''
    
    const sanitizedChart = sanitizeMermaid(chart);
    
    try {
      mermaid.render(id, sanitizedChart)
        .then(({ svg }) => {
          setSvg(svg)
        })
        .catch(err => {
          console.warn('Mermaid render error:', err)
          setError(true)
        })
    } catch (err) {
      console.warn('Mermaid render exception:', err)
      setError(true)
    }
  }, [chart])

  if (error) {
    return (
      <pre className="p-4 bg-purple-50/50 border border-purple-200 text-purple-700 text-xs font-mono rounded-xl overflow-x-auto">
        <code>{chart}</code>
      </pre>
    )
  }

  return (
    <div 
      ref={containerRef} 
      className="mermaid-container flex justify-center items-center my-6 p-6 bg-purple-50/40 backdrop-blur-md border border-purple-200/60 rounded-2xl shadow-sm overflow-x-auto select-none"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
}

interface SystemDesignTabProps {
  blueprint: BlueprintData
}

export function SystemDesignTab({ blueprint }: SystemDesignTabProps) {
  const content = blueprint.systemDesign || 'No system design document was generated for this blueprint.'

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto min-h-full bg-purple-50/30 rounded-2xl">
      <div className="flex items-center gap-3 mb-8 pb-4 border-b border-slate-200/60">
        <div className="p-2.5 rounded-xl bg-purple-100 text-purple-600 shadow-sm">
          <FileText className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">System Design Document</h2>
          <p className="text-slate-500 text-sm mt-0.5">Deep architectural insights, scaling strategies, and security protocols.</p>
        </div>
      </div>
      
      <div className="prose prose-slate prose-h2:text-purple-900 prose-h3:text-slate-800 prose-a:text-purple-600 prose-code:text-purple-700 max-w-none pb-20">
        <ReactMarkdown 
          remarkPlugins={[remarkGfm]}
          components={{
            code({ node, className, children, ...props }) {
              const match = /language-mermaid/.exec(className || '')
              const codeStr = String(children).replace(/\n$/, '')
              
              if (match) {
                return <MermaidDiagram chart={codeStr} />
              }
              
              return (
                <code className={className} {...props}>
                  {children}
                </code>
              )
            }
          }}
        >
          {content}
        </ReactMarkdown>
      </div>
    </div>
  )
}
