import { useState, useEffect } from 'react'

const navLinks = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Our Story', href: '#our-story' },
  { label: 'Team', href: '#team' },
  { label: 'Web Store', href: '#showcase', badge: 'Pending' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#102C21]/98 shadow-[0_2px_24px_rgba(16,44,33,0.18)] backdrop-blur-md'
          : 'bg-[#102C21]/95 backdrop-blur-md'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <span className="font-black text-2xl tracking-tight text-[#F7F5EE] font-[Manrope]">
            Speeup<span className="inline-block w-2.5 h-2.5 rounded-full bg-[#C8F45A] ml-1 align-middle"></span>
          </span>
          <span className="hidden sm:inline text-[10px] font-bold tracking-widest uppercase text-[#C8F45A] bg-[#102C21] border border-[#C8F45A]/30 px-2 py-0.5 rounded">
            Artisanal
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-semibold tracking-wide text-[#ECEAE2] hover:text-[#C8F45A] transition-colors flex items-center gap-1.5"
            >
              {link.label}
              {link.badge && (
                <span className="text-[9px] font-bold tracking-widest uppercase bg-[#8A5A36]/30 text-[#C8F45A] px-1.5 py-0.5 rounded">
                  {link.badge}
                </span>
              )}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <a
            href="https://play.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 bg-[#C8F45A] text-[#102C21] font-bold text-[13px] px-5 py-2.5 rounded hover:bg-[#aeda40] transition-all active:scale-95"
          >
            <span className="material-symbols-outlined text-[18px]">download</span>
            Get App
          </a>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-0.5 bg-[#F7F5EE] transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-[#F7F5EE] transition-all ${menuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-[#F7F5EE] transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-[#102C21] border-t border-[#C8F45A]/10 px-5 py-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block text-[14px] font-semibold text-[#ECEAE2] hover:text-[#C8F45A] py-2 border-b border-white/5"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://play.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#C8F45A] text-[#102C21] font-bold text-[13px] px-5 py-2.5 rounded w-full justify-center mt-2"
          >
            Download App
          </a>
        </div>
      )}
    </header>
  )
}
