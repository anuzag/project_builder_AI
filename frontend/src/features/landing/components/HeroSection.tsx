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
            <div className="p-8 bg-slate-50 aspect-video flex items-center justify-center relative overflow-hidden">
               {/* Abstract Mockup Elements */}
               <div className="absolute inset-0 bg-gradient-to-br from-transparent to-primary/5"></div>
               <div className="w-full max-w-2xl space-y-4 relative z-10">
                 <div className="h-8 w-1/3 bg-slate-200 rounded-lg animate-pulse"></div>
                 <div className="h-4 w-full bg-slate-200 rounded-lg animate-pulse delay-75"></div>
                 <div className="h-4 w-5/6 bg-slate-200 rounded-lg animate-pulse delay-100"></div>
                 <div className="grid grid-cols-3 gap-4 pt-4">
                   <div className="h-32 bg-slate-200 rounded-xl animate-pulse delay-150"></div>
                   <div className="h-32 bg-slate-200 rounded-xl animate-pulse delay-200"></div>
                   <div className="h-32 bg-slate-200 rounded-xl animate-pulse delay-300"></div>
                 </div>
               </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
