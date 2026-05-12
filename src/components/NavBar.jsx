import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, CheckCircle } from 'lucide-react'

export default function NavBar({ sections, activeSection, completedWorlds, onNavClick }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const progress = (completedWorlds.size / 8) * 100

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-transparent'
      }`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Brand name only */}
          <button
            onClick={() => onNavClick('hero')}
            className="font-fredoka text-2xl text-[#FF6B35] hover:opacity-80 transition-opacity"
          >
            Vifinity
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {sections.slice(1).map((section) => {
              const isActive = activeSection === section.id
              const isDone = completedWorlds.has(section.id)
              return (
                <button
                  key={section.id}
                  onClick={() => onNavClick(section.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 transition-all ${
                    isActive
                      ? 'bg-[#FF6B35] text-white'
                      : 'text-gray-500 hover:bg-orange-50 hover:text-gray-700'
                  }`}
                >
                  {isDone && <CheckCircle size={12} className="shrink-0" />}
                  {section.emoji} {section.label.split(' ').slice(1).join(' ')}
                </button>
              )
            })}
          </div>

          {/* Progress + mobile toggle */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 bg-orange-50 rounded-full px-4 py-2 border border-orange-200">
              <span className="text-xs font-bold text-gray-500">Progress</span>
              <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#FF6B35] to-[#FFD700]"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>
              <span className="text-xs font-bold text-[#FF6B35]">{completedWorlds.size}/8</span>
            </div>

            <button
              className="lg:hidden p-2 rounded-lg bg-orange-50 border border-orange-200"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              className="lg:hidden mt-2 flex flex-wrap gap-2 pb-2"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              {sections.slice(1).map((section) => {
                const isDone = completedWorlds.has(section.id)
                return (
                  <button
                    key={section.id}
                    onClick={() => { onNavClick(section.id); setMenuOpen(false) }}
                    className="px-3 py-1.5 rounded-full text-xs font-bold bg-orange-50 text-gray-600 hover:bg-orange-100 flex items-center gap-1"
                  >
                    {isDone && <CheckCircle size={11} />}
                    {section.emoji} {section.label.split(' ').slice(1).join(' ')}
                  </button>
                )
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  )
}
