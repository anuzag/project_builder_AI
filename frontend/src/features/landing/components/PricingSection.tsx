import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'

const tiers = [
  {
    name: 'Free',
    price: '$0',
    description: 'Perfect for exploring startup ideas.',
    features: ['3 Blueprints per month', 'Basic Architecture', 'Standard AI Models', 'Community Support'],
    buttonText: 'Get Started',
    popular: false
  },
  {
    name: 'Pro',
    price: '$29',
    period: '/mo',
    description: 'For indie hackers and solo founders.',
    features: ['Unlimited Blueprints', 'Advanced System Design', 'GPT-4o Integration', 'Export to Cursor/Copilot', 'Priority Support'],
    buttonText: 'Upgrade to Pro',
    popular: true
  },
  {
    name: 'Team',
    price: '$99',
    period: '/mo',
    description: 'For agencies and dev teams.',
    features: ['Everything in Pro', 'Collaborative Workspaces', 'Custom DevOps Templates', 'Dedicated Account Manager', 'SSO & SLA'],
    buttonText: 'Contact Sales',
    popular: false
  }
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-lg text-slate-600">
            Invest in architecture today, save thousands in engineering costs tomorrow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative flex flex-col p-8 rounded-3xl ${
                tier.popular 
                  ? 'bg-slate-900 text-white shadow-2xl scale-105 z-10 ring-2 ring-primary ring-offset-2 ring-offset-slate-50' 
                  : 'bg-white text-slate-900 border border-slate-200 shadow-sm'
              }`}
            >
              {tier.popular && (
                <div className="absolute top-0 inset-x-0 flex justify-center -translate-y-1/2">
                  <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="mb-6">
                <h3 className={`text-xl font-bold mb-2 ${tier.popular ? 'text-white' : 'text-slate-900'}`}>{tier.name}</h3>
                <p className={`text-sm ${tier.popular ? 'text-slate-300' : 'text-slate-500'}`}>{tier.description}</p>
              </div>
              
              <div className="mb-6">
                <span className="text-4xl font-extrabold">{tier.price}</span>
                {tier.period && <span className={tier.popular ? 'text-slate-300' : 'text-slate-500'}>{tier.period}</span>}
              </div>
              
              <ul className="space-y-4 mb-8 flex-1">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 flex-shrink-0 ${tier.popular ? 'text-primary' : 'text-primary'}`} />
                    <span className={`text-sm ${tier.popular ? 'text-slate-300' : 'text-slate-600'}`}>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Button 
                variant={tier.popular ? 'default' : 'outline'} 
                className={`w-full rounded-xl h-12 ${
                  tier.popular ? 'bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20' : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                {tier.buttonText}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
