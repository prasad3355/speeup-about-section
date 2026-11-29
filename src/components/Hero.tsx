import { useState, useEffect, useRef } from 'react'
import { motion, useReducedMotion, useMotionValue, useSpring } from 'motion/react'

const tomatoImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDL5sUSGfdNwUeaWJV_qJVAypqm94JffJBgBrprMpGUvRoQbRKsNl0vyTcM6CYvp14XZUw9FElCSJcSPTWDrPbuKYceVN38rIsCUR6DKDGbQZ3rn8anJAAnFDvWN0mbcfhx8o-FzhWz4DSouvdqxXDG1NQj2UkigrRtY9N741DtyIXRKs1ssqITreL-4P2zvGLlpYvspN7NcYzcIljDsm8Hhw5E8nXzjuavaX7a5cc'
const kraftBagImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDXMf8Wqh_nlpHFlx1fsfGkCzibqkrZHocNGad6yoVgtvXV9jghKIzIp3rdKAhLtv_wcnqWv7LsKSfrY3KiFgsgG8WrVuQpD3Mvvy7_23Jr1EfTPW9aVAp5xy4ETeZPE3cVBQb6snq8EKNDMIXrjE0Z9oIvui-fC0ABkQEh47AkSvzQxyV1IMGZ1dQ_pUfgshwsY9xgu5xQer8mlPShzV2WxPLMQfCD5e0UKfmHs5Q'

export default function Hero() {
  const shouldReduceMotion = useReducedMotion()
  const [isMobile, setIsMobile] = useState(false)
  const heroRef = useRef<HTMLElement>(null)

  // Subtle pointer parallax on desktop (applied to visual cluster only)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 90, damping: 25 })
  const springY = useSpring(mouseY, { stiffness: 90, damping: 25 })

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion || isMobile || !heroRef.current) return
    const rect = heroRef.current.getBoundingClientRect()
    const xRel = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2)
    const yRel = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2)
    // Keep travel subtle (max ±8px horizontal, ±6px vertical)
    mouseX.set(Math.max(-1, Math.min(1, xRel)) * 8)
    mouseY.set(Math.max(-1, Math.min(1, yRel)) * 6)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full bg-[#102C21] text-[#F7F5EE] overflow-hidden pt-20"
    >
      {/* Ambient background glows */}
      <div className="absolute -top-32 -left-32 w-[600px] h-[600px] bg-[#C8F45A]/8 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[480px] h-[480px] bg-[#8A5A36]/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 pt-10 sm:pt-14 pb-14 sm:pb-18 relative z-10">
        {/* Origin Pill */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#00160e] text-[#C8F45A] font-bold text-[11px] uppercase tracking-wider rounded">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8F45A] animate-pulse"></span>
            Origin: Khallikote, Ganjam
          </span>
          <span className="text-[#a4c0b2] font-semibold text-[11px] uppercase tracking-wider">
            Khallikote Hyperlocal Node
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Manifesto & Action (Always Rock-Solid & Stable) */}
          <div className="lg:col-span-6 space-y-6">
            {/* Soft Masked Line-by-Line Headline Reveal — 80ms stagger, fully settled ~850ms */}
            <h1 className="font-[Manrope] font-extrabold text-4xl sm:text-5xl lg:text-[54px] leading-[1.1] tracking-[-0.03em] text-[#F7F5EE]">
              <span className="block overflow-hidden py-0.5">
                <motion.span
                  className="block"
                  initial={shouldReduceMotion ? false : { y: isMobile ? 18 : 32, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: isMobile ? 0.55 : 0.72,
                    delay: 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  Your neighbourhood store.
                </motion.span>
              </span>
              <span className="block overflow-hidden py-0.5">
                <motion.span
                  className="block text-[#C8F45A]"
                  initial={shouldReduceMotion ? false : { y: isMobile ? 18 : 32, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: isMobile ? 0.55 : 0.72,
                    delay: 0.13, // 80ms stagger
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  A tap away.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: isMobile ? 10 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: isMobile ? 0.5 : 0.65,
                delay: 0.22,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="text-[16px] sm:text-[18px] leading-relaxed text-[#ECEAE2]/85 max-w-xl"
            >
              Shop fresh morning harvest, regional pantry staples, and everyday essentials with Speeup. Hand-picked at our Khallikote pod, delivered straight to your door with measured, respectful velocity.
            </motion.p>

            {/* Action Stack — immediately interactive with tactile press feedback */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: isMobile ? 10 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: isMobile ? 0.5 : 0.6,
                delay: 0.28,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="pt-2"
            >
              <a
                href="https://play.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-[#C8F45A] text-[#102C21] font-bold text-[15px] px-8 py-3.5 rounded shadow-md hover:bg-[#aeda40] hover:shadow-lg transition-all active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span className="material-symbols-outlined text-[20px]">download</span>
                <span>Get the app</span>
              </a>
            </motion.div>

            {/* Clean Architectural Metrics Bar */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: isMobile ? 10 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: isMobile ? 0.5 : 0.65,
                delay: 0.34,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="pt-4 grid grid-cols-3 gap-3 sm:gap-4 max-w-lg"
            >
              <div className="p-3.5 bg-[#00160e] rounded border border-white/5">
                <span className="font-[Manrope] font-bold text-lg text-[#C8F45A] block">Rapid Drop</span>
                <span className="text-[11px] font-semibold text-[#ECEAE2]/60 uppercase tracking-wider block mt-0.5">Pod Dispatch</span>
              </div>
              <div className="p-3.5 bg-[#00160e] rounded border border-white/5">
                <span className="font-[Manrope] font-bold text-lg text-[#F7F5EE] block">Fresh Daily</span>
                <span className="text-[11px] font-semibold text-[#ECEAE2]/60 uppercase tracking-wider block mt-0.5">Farm Harvest</span>
              </div>
              <div className="p-3.5 bg-[#00160e] rounded border border-white/5">
                <span className="font-[Manrope] font-bold text-lg text-[#C8F45A] block">Pod 01</span>
                <span className="text-[11px] font-semibold text-[#ECEAE2]/60 uppercase tracking-wider block mt-0.5">Khallikote Central</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Harmonious Artisanal Composition with subtle pointer parallax on desktop */}
          <div className="lg:col-span-6 relative mt-4 lg:mt-0 flex justify-center">
            {/* SVG lime route line drawn from behind visual + traveling pulse */}
            <svg
              className="absolute -top-8 -right-4 w-64 h-80 pointer-events-none z-0 hidden sm:block overflow-visible"
              fill="none"
              viewBox="0 0 300 400"
            >
              {/* Base subtle guide line */}
              <path
                d="M 280 20 C 120 40 40 180 80 280 C 110 350 20 380 10 400"
                stroke="#C8F45A"
                strokeOpacity="0.12"
                strokeDasharray="6 6"
                strokeWidth="2.5"
              />
              {/* Animated drawing lime route */}
              <motion.path
                d="M 280 20 C 120 40 40 180 80 280 C 110 350 20 380 10 400"
                stroke="#C8F45A"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.7 }}
                transition={{
                  duration: 1.1,
                  delay: 0.35,
                  ease: [0.16, 1, 0.3, 1],
                }}
              />
              {/* Traveling pulse dot along route */}
              {!shouldReduceMotion && (
                <motion.circle
                  r="4"
                  fill="#C8F45A"
                  className="filter drop-shadow-[0_0_6px_#C8F45A]"
                  initial={{ opacity: 0, offsetDistance: '0%' }}
                  animate={{
                    opacity: [0, 1, 1, 0],
                    offsetDistance: ['0%', '100%'],
                  }}
                  transition={{
                    duration: 1.3,
                    delay: 1.1,
                    ease: 'easeInOut',
                  }}
                  style={{
                    offsetPath: "path('M 280 20 C 120 40 40 180 80 280 C 110 350 20 380 10 400')",
                  }}
                />
              )}
            </svg>

            {/* Visual cluster with subtle pointer parallax on desktop */}
            <motion.div
              style={{
                x: shouldReduceMotion ? 0 : springX,
                y: shouldReduceMotion ? 0 : springY,
              }}
              className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-0 w-full max-w-lg will-change-transform"
            >
              {/* Phone Mockup Card — enters first with subtle depth scale */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: isMobile ? 12 : 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: isMobile ? 0.55 : 0.7,
                  delay: 0.18,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="w-full sm:w-[260px] bg-[#00160e] text-[#F7F5EE] p-3 rounded-2xl shadow-xl shrink-0 border border-white/10"
              >
                <div className="bg-[#F7F5EE] text-[#102C21] rounded-xl p-3 space-y-2.5 overflow-hidden">
                  <div className="flex items-center justify-between pb-1">
                    <div className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[#8A5A36] text-[17px]">location_on</span>
                      <span className="text-[11px] font-bold text-[#102C21]">Khallikote Hub • 18m</span>
                    </div>
                    <span className="w-2 h-2 rounded-full bg-[#C8F45A] animate-pulse"></span>
                  </div>

                  {/* Reserved stable container */}
                  <div className="w-full h-40 aspect-[16/10] rounded-lg overflow-hidden bg-[#ECEAE2] relative">
                    <img
                      className="w-full h-full object-cover object-center"
                      alt="Ganjam Country Tomatoes"
                      src={tomatoImg}
                      loading="eager"
                    />
                    <div className="absolute bottom-2 left-2 bg-[#102C21]/90 backdrop-blur-xs text-[#C8F45A] text-[10px] font-bold px-2 py-0.5 rounded">
                      Ganjam Tomatoes
                    </div>
                  </div>

                  <div className="flex items-baseline justify-between pt-0.5">
                    <div>
                      <span className="font-[Manrope] font-bold text-lg text-[#102C21]">₹34</span>
                      <span className="text-[11px] text-gray-500 ml-1.5">/ 500g</span>
                    </div>
                    <span className="text-[10px] text-gray-500">Morning Pick</span>
                  </div>

                  <div className="w-full bg-[#C8F45A] text-[#102C21] text-[11px] py-2 rounded flex items-center justify-center gap-1 font-bold">
                    <span>ADDED TO BASKET</span>
                    <span className="material-symbols-outlined text-[15px]">check</span>
                  </div>
                </div>
              </motion.div>

              {/* Kraft Grocery Tote Bundle Card — enters slightly after with depth layer */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: isMobile ? 12 : 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: isMobile ? 0.6 : 0.75,
                  delay: 0.28,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="w-full sm:w-[290px] bg-[#F7F5EE] text-[#102C21] p-4 rounded-2xl shadow-xl sm:-ml-6 sm:mt-10 z-20 border border-[#102C21]/10 shrink-0"
              >
                <div className="w-full h-48 aspect-[4/3] rounded-xl overflow-hidden bg-[#ECEAE2] relative mb-3">
                  <img
                    className="w-full h-full object-cover object-center"
                    alt="Rustic brown kraft paper grocery tote bag"
                    src={kraftBagImg}
                    loading="eager"
                  />
                  <div className="absolute top-2 right-2 bg-[#8A5A36] text-[#F7F5EE] text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                    Eco-Kraft Pack
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8A5A36] block">
                    Zero Plastic Single-Use
                  </span>
                  <p className="font-[Manrope] font-bold text-[16px] text-[#102C21]">Curated Pantry Bundle</p>
                  <p className="text-[12px] text-gray-600 leading-snug">
                    Hand-inspected heirloom staples packed in breathable unbleached kraft envelopes.
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Decorative Transition Line */}
      <div className="w-full h-2 bg-[#C8F45A]" />
    </section>
  )
}
