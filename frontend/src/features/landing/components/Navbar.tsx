import { Button } from '@/components/ui/button'
import { Code2, Menu } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 inset-x-0 h-20 bg-white/60 backdrop-blur-xl border-b border-slate-200/60 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center shadow-md shadow-primary/20">
            <Code2 className="w-6 h-6 text-white" />
          </div>
          BuildFlow<span className="text-primary">AI</span>
        </Link>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 font-medium text-slate-600">
          <a href="#features" className="hover:text-primary transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-primary transition-colors">How it Works</a>
          <a href="#pricing" className="hover:text-primary transition-colors">Pricing</a>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Button variant="ghost" className="font-semibold text-slate-600">Log in</Button>
          <Button className="rounded-full shadow-md px-6">Get Started</Button>
        </div>

        {/* Mobile Nav Toggle */}
        <button 
          className="md:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <Menu className="w-6 h-6 text-slate-700" />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-0 right-0 bg-white border-b border-slate-200/60 p-4 shadow-lg md:hidden flex flex-col gap-4"
          >
            <a href="#features" className="text-lg font-medium text-slate-700 hover:text-primary">Features</a>
            <a href="#how-it-works" className="text-lg font-medium text-slate-700 hover:text-primary">How it Works</a>
            <a href="#pricing" className="text-lg font-medium text-slate-700 hover:text-primary">Pricing</a>
            <hr className="border-slate-200" />
            <Button variant="outline" className="w-full justify-center">Log in</Button>
            <Button className="w-full justify-center shadow-md">Get Started</Button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
