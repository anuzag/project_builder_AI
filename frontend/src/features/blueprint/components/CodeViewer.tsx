import { ScrollArea } from '@/components/ui/scroll-area'
import { Copy } from 'lucide-react'

interface CodeViewerProps {
  code: string
}

export function CodeViewer({ code }: CodeViewerProps) {
  return (
    <div className="flex flex-col h-full bg-slate-950/80 backdrop-blur-3xl rounded-xl border border-slate-800/80 overflow-hidden shadow-2xl relative group">
      
      {/* Premium macOS-style Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-900/90 border-b border-slate-800/80 backdrop-blur-xl shrink-0 z-10">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80 border border-red-500/90 shadow-[0_0_10px_rgba(239,68,68,0.2)]"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/80 border border-yellow-500/90 shadow-[0_0_10px_rgba(234,179,8,0.2)]"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-500/80 border border-emerald-500/90 shadow-[0_0_10px_rgba(16,185,129,0.2)]"></div>
        </div>
        <div className="text-[11px] font-mono font-medium text-slate-400/80 tracking-widest uppercase">
          schema.prisma
        </div>
        <button 
          className="p-1.5 rounded-md hover:bg-slate-800 text-slate-500 hover:text-slate-300 transition-colors"
          onClick={() => navigator.clipboard.writeText(code)}
          title="Copy Code"
        >
          <Copy className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Code Area with Line Numbers and Glow */}
      <ScrollArea className="flex-1 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent pointer-events-none" />
        <div className="flex min-w-max p-4 relative z-0">
          
          {/* Line Numbers */}
          <div className="flex flex-col text-right select-none pr-4 mr-4 border-r border-slate-800/60 shrink-0">
            {code.split('\n').map((_, i) => (
              <span key={i} className="text-[13px] leading-relaxed font-mono text-slate-600/70 inline-block">
                {i + 1}
              </span>
            ))}
          </div>
          
          {/* Code Body */}
          <pre className="text-[13px] leading-relaxed font-mono">
            <code className="text-blue-300/90 drop-shadow-[0_0_8px_rgba(147,197,253,0.15)]">
              {code}
            </code>
          </pre>
        </div>
      </ScrollArea>
    </div>
  )
}
