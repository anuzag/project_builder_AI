import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Link } from '@tanstack/react-router'
import { ArrowRight, Terminal } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Decorators */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] -z-10 animate-pulse"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto space-y-8"
        >
          <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary shadow-sm backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
            BuildFlow AI is now in Beta
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1]">
            Turn Any Idea Into a Complete <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-500 to-blue-600">
              AI-Powered Blueprint
            </span>
          </h1>
          
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            The ultimate AI architect for your startup. Generate full system designs, database schemas, and codebase scaffolding just by describing your idea.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button size="lg" className="rounded-full px-8 h-14 text-lg shadow-xl shadow-primary/20 group w-full sm:w-auto" asChild>
              <Link to="/chat">
                Start Building Free
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-lg bg-white/60 backdrop-blur-md border-slate-200 hover:bg-slate-100 w-full sm:w-auto">
              <Terminal className="w-5 h-5 mr-2" />
              View Demo
            </Button>
          </div>
        </motion.div>

        {/* Dashboard Preview Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-20 relative max-w-5xl mx-auto"
        >
          <div className="rounded-2xl border border-slate-200/60 bg-white/80 backdrop-blur-xl shadow-2xl overflow-hidden">
            <div className="h-10 bg-slate-100/80 border-b border-slate-200/60 flex items-center px-4 gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            <div className="bg-slate-50 aspect-[16/10] sm:aspect-video flex items-start justify-center relative overflow-hidden p-0">
               <div className="absolute inset-0 bg-[#f8fafc]"></div>
               
               <div className="w-full h-full relative z-10 flex flex-col pt-0 text-left">
                 {/* Mock Tabs */}
                 <div className="flex items-center gap-4 sm:gap-6 px-4 sm:px-6 py-2 sm:py-3 border-b border-slate-200/60 bg-white/60 backdrop-blur-md shadow-[0_2px_10px_-3px_rgba(0,0,0,0.05)] z-20 shrink-0">
                   <div className="flex items-center gap-2 text-[10px] sm:text-xs font-bold text-slate-800 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200/60 shadow-sm">
                     <svg className="w-3.5 h-3.5 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="14" width="7" height="7" rx="1"></rect><rect x="3" y="14" width="7" height="7" rx="1"></rect></svg>
                     Overview
                   </div>
                   <div className="flex items-center gap-2 text-[10px] sm:text-xs font-medium text-slate-500">
                     <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
                     System Design
                   </div>
                   <div className="flex items-center gap-2 text-[10px] sm:text-xs font-medium text-slate-500">
                     <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>
                     Database Schema
                   </div>
                   <div className="items-center gap-2 text-xs font-medium text-slate-500 hidden sm:flex">
                     <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
                     API Specs
                   </div>
                 </div>
 
                 <div className="p-4 sm:p-6 space-y-4 flex-1 overflow-hidden pointer-events-none">
                   {/* Project Summary */}
                   <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-sm">
                     <h3 className="text-xs sm:text-sm font-bold text-slate-900 mb-3 sm:mb-4 tracking-tight">Project Summary</h3>
                     <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
                       <div className="bg-slate-50/80 p-2 sm:p-3 rounded-xl border border-slate-100">
                         <div className="text-[8px] sm:text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-0.5 sm:mb-1">Complexity</div>
                         <div className="text-[10px] sm:text-xs font-medium text-slate-800">Intermediate</div>
                       </div>
                       <div className="bg-slate-50/80 p-2 sm:p-3 rounded-xl border border-slate-100">
                         <div className="text-[8px] sm:text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-0.5 sm:mb-1">Est. Timeline</div>
                         <div className="text-[10px] sm:text-xs font-medium text-slate-800">3-4 Weeks</div>
                       </div>
                       <div className="bg-slate-50/80 p-2 sm:p-3 rounded-xl border border-slate-100">
                         <div className="text-[8px] sm:text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-0.5 sm:mb-1">Est. Budget</div>
                         <div className="text-[10px] sm:text-xs font-medium text-slate-800">$0 (Free Tier)</div>
                       </div>
                       <div className="bg-purple-50/50 p-2 sm:p-3 rounded-xl border border-purple-100/50">
                         <div className="text-[8px] sm:text-[9px] font-bold text-purple-600 uppercase tracking-wider mb-0.5 sm:mb-1">AI Services</div>
                         <div className="text-[10px] sm:text-xs font-medium text-purple-900">1 Integrations</div>
                       </div>
                     </div>
                   </div>
 
                   {/* Two Columns */}
                   <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 h-full pb-4">
                     {/* Tech Stack */}
                     <div className="sm:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-sm flex flex-col">
                       <div className="flex items-center justify-between mb-4 sm:mb-5">
                         <div className="p-1.5 rounded-lg bg-blue-50 text-blue-500">
                           <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 12 12 17 22 12"></polyline><polyline points="2 17 12 22 22 17"></polyline></svg>
                         </div>
                         <h3 className="text-[11px] sm:text-sm font-bold text-slate-900">Tech Stack</h3>
                       </div>
                       
                       <div className="space-y-3 sm:space-y-4">
                         <div>
                           <div className="text-[9px] sm:text-[11px] font-bold text-slate-800 mb-1.5 sm:mb-2">Frontend</div>
                           <div className="flex flex-wrap gap-1 sm:gap-1.5">
                             <span className="px-1.5 py-0.5 bg-blue-50 text-blue-600 text-[8px] sm:text-[9px] rounded-full font-medium border border-blue-100/50">React 19</span>
                             <span className="px-1.5 py-0.5 bg-blue-50 text-blue-600 text-[8px] sm:text-[9px] rounded-full font-medium border border-blue-100/50">Vite</span>
                             <span className="px-1.5 py-0.5 bg-blue-50 text-blue-600 text-[8px] sm:text-[9px] rounded-full font-medium border border-blue-100/50">Tailwind CSS</span>
                           </div>
                         </div>
                         
                         <div>
                           <div className="text-[9px] sm:text-[11px] font-bold text-slate-800 mb-1.5 sm:mb-2">Backend & DB</div>
                           <div className="flex flex-wrap gap-1 sm:gap-1.5">
                             <span className="px-1.5 py-0.5 bg-emerald-50 text-emerald-600 text-[8px] sm:text-[9px] rounded-full font-medium border border-emerald-100/50">Node.js</span>
                             <span className="px-1.5 py-0.5 bg-emerald-50 text-emerald-600 text-[8px] sm:text-[9px] rounded-full font-medium border border-emerald-100/50">Prisma ORM</span>
                           </div>
                         </div>
                       </div>
                     </div>
 
                     {/* Schema Design */}
                     <div className="hidden sm:flex col-span-7 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex-col">
                       <div className="flex items-center justify-between mb-4">
                         <div className="p-1.5 rounded-lg bg-slate-100 text-slate-600">
                           <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>
                         </div>
                         <h3 className="text-sm font-bold text-slate-900">Schema Design</h3>
                       </div>
                       
                       <div className="flex-1 bg-[#1e1e2e] rounded-xl p-0 overflow-hidden relative border border-slate-800 shadow-inner">
                         <div className="flex items-center justify-between px-4 py-2 bg-[#181825] border-b border-slate-800/60">
                           <div className="flex gap-1.5">
                             <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                             <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
                             <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                           </div>
                           <div className="text-[9px] font-mono text-slate-400 uppercase tracking-widest">SCHEMA.PRISMA</div>
                           <div></div>
                         </div>
                         <div className="p-4 space-y-1.5 font-mono text-[9px] md:text-[10px] leading-relaxed opacity-90">
                           <div className="text-slate-400"># Database Schema Documentation</div>
                           <div className="text-purple-400 mt-2">```mermaid</div>
                           <div className="text-blue-300">erDiagram</div>
                           <div className="text-slate-300 pl-4">User ||--o&#123; Project : "owns"</div>
                           <div className="text-slate-300 pl-4">Project ||--o| Blueprint : "has"</div>
                           <div className="text-purple-400">```</div>
                         </div>
                         <div className="absolute inset-0 bg-gradient-to-t from-[#1e1e2e] via-transparent to-transparent top-1/2"></div>
                       </div>
                     </div>
                   </div>
                 </div>
               </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
