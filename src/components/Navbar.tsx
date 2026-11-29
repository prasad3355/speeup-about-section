import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'

const navLinks = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Our Story', href: '#our-story' },
  { label: 'Team', href: '#team' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#102C21]/98 shadow-[0_4px_20px_rgba(0,0,0,0.25)] backdrop-blur-md'
          : 'bg-[#102C21]/95 backdrop-blur-md shadow-[0_1px_8px_rgba(16,44,33,0.08)]'
      }`}
    >
      <div className="h-20 w-full max-w-[1440px] mx-auto px-6 sm:px-10 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <span className="font-extrabold text-2xl tracking-tight text-[#F7F5EE] font-[Manrope] flex items-center">
            Speeup
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#C8F45A] ml-1"></span>
          </span>
          <span className="hidden sm:inline-block text-[11px] font-bold tracking-wider uppercase text-[#C8F45A] bg-[#00160e] px-2 py-0.5 rounded">
            Artisanal
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[14px] font-medium tracking-wide text-[#ECEAE2] hover:text-[#C8F45A] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <a
            href="https://play.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center gap-2 bg-[#C8F45A] text-[#102C21] font-bold text-[13px] px-5 py-2.5 rounded shadow-sm hover:bg-[#aeda40] transition-all active:translate-y-px"
          >
            <span className="material-symbols-outlined text-[18px]">download</span>
            <span>Get the app</span>
          </a>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden flex flex-col justify-center items-center gap-1.5 w-10 h-10 rounded text-[#F7F5EE] hover:bg-white/5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8F45A]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span className={`block w-6 h-0.5 bg-[#F7F5EE] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-[#F7F5EE] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-[#F7F5EE] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu with smooth slide and fade */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-[#102C21] border-t border-[#C8F45A]/15 px-6 py-5 space-y-4 shadow-xl overflow-hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block text-[15px] font-medium text-[#ECEAE2] hover:text-[#C8F45A] py-1.5 transition-colors border-b border-white/5"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://play.google.com"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 bg-[#C8F45A] text-[#102C21] font-bold text-[14px] px-5 py-3 rounded w-full shadow-md mt-2"
            >
              <span className="material-symbols-outlined text-[18px]">download</span>
              <span>Get the app</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
