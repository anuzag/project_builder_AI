import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface BlueprintCardProps {
  title: ReactNode
  children: ReactNode
  delay?: number
  className?: string
  contentClassName?: string
}

export function BlueprintCard({ title, children, delay = 0, className = '', contentClassName = 'p-6' }: BlueprintCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className={`flex flex-col ${className}`}
    >
      <Card className="h-full border-slate-200/60 shadow-sm overflow-hidden flex flex-col bg-white/60 backdrop-blur-xl">
        <CardHeader className="border-b border-slate-200/60 bg-slate-50/50">
          <CardTitle className="flex items-center justify-between text-lg">
            {title}
          </CardTitle>
        </CardHeader>
        <div className={`flex-1 ${contentClassName}`}>
          {children}
        </div>
      </Card>
    </motion.div>
  )
}
