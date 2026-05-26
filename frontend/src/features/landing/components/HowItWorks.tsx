import { motion } from 'framer-motion'
import { MessageSquare, Cpu, FileJson, Rocket } from 'lucide-react'

const steps = [
  {
    icon: MessageSquare,
    title: '1. Describe Your Idea',
    description: 'Chat with BuildFlow AI in plain English. Explain what you want to build, who it is for, and your core features.'
  },
  {
    icon: Cpu,
    title: '2. AI Analysis',
    description: 'Our proprietary models analyze your requirements against modern architecture patterns and best practices.'
  },
  {
    icon: FileJson,
    title: '3. Blueprint Generation',
    description: 'Instantly receive a comprehensive technical blueprint including database schemas, API routes, and tech stack.'
  },
  {
    icon: Rocket,
    title: '4. Build Faster',
    description: 'Export your blueprint directly into coding prompts for Cursor or Copilot and start building immediately.'
  }
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            How BuildFlow AI Works
          </h2>
          <p className="text-lg text-slate-600">
            A streamlined workflow designed to save you hundreds of hours of architectural planning.
          </p>
        </div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-slate-100 -z-10"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="relative flex flex-col items-center text-center group"
              >
                <div className="w-24 h-24 rounded-full bg-slate-50 border-8 border-white shadow-sm flex items-center justify-center mb-6 relative z-10 group-hover:scale-110 group-hover:border-primary/10 transition-all duration-300">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
