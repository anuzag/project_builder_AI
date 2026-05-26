import { BrainCircuit, Database, FileCode2, LineChart, Server, Workflow } from 'lucide-react'
import { motion } from 'framer-motion'

const features = [
  {
    icon: BrainCircuit,
    title: 'AI System Design',
    description: 'Instantly generate scalable architectures tailored to your specific product requirements.'
  },
  {
    icon: Server,
    title: 'Deployment Planning',
    description: 'Get automated infrastructure-as-code and DevOps pipelines ready for AWS, Vercel, or GCP.'
  },
  {
    icon: Database,
    title: 'Database Architecture',
    description: 'Optimized Prisma and PostgreSQL schemas generated instantly with relations intact.'
  },
  {
    icon: FileCode2,
    title: 'Prompt Sequencing',
    description: 'Export AI coding prompts that you can directly paste into Cursor or GitHub Copilot.'
  },
  {
    icon: Workflow,
    title: 'Workflow Visualization',
    description: 'View your entire application state and data flow before writing a single line of code.'
  },
  {
    icon: LineChart,
    title: 'Cost Estimation',
    description: 'Predictive AWS/Cloud pricing models based on your generated architecture footprint.'
  }
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-slate-50 border-t border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Everything you need to <span className="text-primary">ship faster</span>
          </h2>
          <p className="text-lg text-slate-600">
            BuildFlow AI eliminates the weeks spent on planning and architecting. Go straight from idea to execution with production-ready blueprints.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-white border border-slate-200/60 shadow-sm hover:shadow-md transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all">
                <feature.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-slate-900">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
