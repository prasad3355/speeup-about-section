import { motion, useReducedMotion } from 'motion/react'

// Product images from the original page
const tomatoImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDL5sUSGfdNwUeaWJV_qJVAypqm94JffJBgBrprMpGUvRoQbRKsNl0vyTcM6CYvp14XZUw9FElCSJcSPTWDrPbuKYceVN38rIsCUR6DKDGbQZ3rn8anJAAnFDvWN0mbcfhx8o-FzhWz4DSouvdqxXDG1NQj2UkigrRtY9N741DtyIXRKs1ssqITreL-4P2zvGLlpYvspN7NcYzcIljDsm8Hhw5E8nXzjuavaX7a5cc'
const kraftBagImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDXMf8Wqh_nlpHFlx1fsfGkCzibqkrZHocNGad6yoVgtvXV9jghKIzIp3rdKAhLtv_wcnqWv7LsKSfrY3KiFgsgG8WrVuQpD3Mvvy7_23Jr1EfTPW9aVAp5xy4ETeZPE3cVBQb6snq8EKNDMIXrjE0Z9oIvui-fC0ABkQEh47AkSvzQxyV1IMGZ1dQ_pUfgshwsY9xgu5xQer8mlPShzV2WxPLMQfCD5e0UKfmHs5Q'

export default function Hero() {
  const shouldReduceMotion = useReducedMotion()

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const heroVariants: any = {
    hidden: shouldReduceMotion ? {} : { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const staggerContainer: any = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  }

  return (
    <section className="relative w-full bg-[#102C21] text-[#F7F5EE] overflow-hidden pt-20">
      {/* Atmospheric glows */}
      <div className="absolute -top-32 -left-32 w-[600px] h-[600px] bg-[#C8F45A]/8 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[480px] h-[480px] bg-[#8A5A36]/20 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-5 md:px-10 pt-16 pb-16 relative z-10">
        {/* Tagline pill */}
        <motion.div
          className="flex flex-wrap items-center gap-3 mb-8"
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#F7F5EE]/10 text-[#C8F45A] text-[11px] font-bold uppercase tracking-widest rounded border border-[#C8F45A]/20">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8F45A] animate-pulse"></span>
            Origin: Khallikote, Ganjam
          </span>
          <span className="text-[#ECEAE2]/60 text-[11px] font-semibold uppercase tracking-widest">
            Odisha's First Hyperlocal Node
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Manifesto */}
          <motion.div
            className="lg:col-span-6 space-y-7"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              variants={heroVariants}
              className="font-[Manrope] font-black text-5xl sm:text-6xl lg:text-[64px] leading-[1.05] tracking-[-0.03em] text-[#F7F5EE]"
            >
              Your neighbourhood store.{' '}
              <span className="text-[#C8F45A]">A tap away.</span>
            </motion.h1>

            <motion.p
              variants={heroVariants}
              className="text-[17px] leading-relaxed text-[#ECEAE2]/70 max-w-xl"
            >
              Shop fresh morning harvest, regional pantry staples, and everyday essentials with Speeup. 
              Hand-picked at our Khallikote pod, delivered straight to your door in under 30 minutes.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={heroVariants} className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="https://play.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#C8F45A] text-[#102C21] font-bold text-[14px] px-6 py-3.5 rounded hover:bg-[#aeda40] transition-all shadow-lg shadow-[#C8F45A]/20 active:scale-95"
              >
                <span className="material-symbols-outlined text-[20px]">download</span>
                Get the App
              </a>
              <a
                href="#showcase"
                className="inline-flex items-center gap-2 border border-[#F7F5EE]/20 text-[#F7F5EE] font-semibold text-[14px] px-6 py-3.5 rounded hover:bg-[#F7F5EE]/5 transition-all"
              >
                <span className="material-symbols-outlined text-[20px]">language</span>
                Shop on Web
                <span className="text-[9px] font-bold tracking-widest uppercase bg-[#8A5A36]/40 text-[#C8F45A] px-1.5 py-0.5 rounded ml-1">
                  Preview
                </span>
              </a>
            </motion.div>

            {/* Metric bar */}
            <motion.div variants={heroVariants} className="grid grid-cols-3 gap-3 pt-4 max-w-lg">
              {[
                { val: '≤30m', label: 'Guaranteed Drop' },
                { val: '1,000+', label: 'Happy Families', light: true },
                { val: 'Pod 01', label: 'Khallikote Central' },
              ].map((m) => (
                <div key={m.label} className="p-4 bg-[#F7F5EE]/5 rounded-lg border border-[#F7F5EE]/8 backdrop-blur-sm">
                  <span className={`font-[Manrope] font-black text-xl block ${m.light ? 'text-[#F7F5EE]' : 'text-[#C8F45A]'}`}>
                    {m.val}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#ECEAE2]/50 block mt-0.5">
                    {m.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Product images composition */}
          <motion.div
            className="lg:col-span-6 relative mt-8 lg:mt-0"
            initial={shouldReduceMotion ? undefined : { opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* SVG Route trail */}
            <svg
              className="absolute -top-10 -right-8 w-72 h-96 pointer-events-none text-[#C8F45A]/20 z-0"
              fill="none"
              viewBox="0 0 300 400"
            >
              <path
                d="M 280 20 C 120 40 40 180 80 280 C 110 350 20 380 10 400"
                stroke="currentColor"
                strokeDasharray="6 6"
                strokeWidth="2.5"
              />
            </svg>

            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-5">
              {/* Phone Mockup */}
              <div className="w-full sm:w-[280px] bg-[#0a1f17] text-[#F7F5EE] p-3 rounded-2xl shadow-2xl shadow-black/40 flex-shrink-0 border border-[#F7F5EE]/5">
                <div className="bg-[#F7F5EE] text-[#102C21] rounded-xl p-3 space-y-3 overflow-hidden">
                  {/* Mock header */}
                  <div className="flex items-center justify-between pb-2">
                    <div className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[#8A5A36] text-[18px]">location_on</span>
                      <span className="text-[11px] font-bold text-[#102C21]">Khallikote Hub • 18m</span>
                    </div>
                    <span className="w-2 h-2 rounded-full bg-[#C8F45A]"></span>
                  </div>
                  {/* Product image */}
                  <div className="w-full h-44 rounded overflow-hidden relative">
                    <img
                      src={tomatoImg}
                      alt="Fresh Ganjam Country Tomatoes"
                      className="w-full h-full object-cover"
                      loading="eager"
                    />
                    <div className="absolute bottom-2 left-2 bg-[#102C21] text-[#C8F45A] text-[10px] font-bold px-2 py-0.5 rounded">
                      Ganjam Country Tomatoes
                    </div>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="font-[Manrope] font-black text-[18px] text-[#102C21]">₹34</span>
                    <span className="text-[12px] text-[#102C21]/40 line-through">₹45</span>
                  </div>
                  <p className="text-[11px] text-[#102C21]/50">500g • Harvested Today 06:30 AM</p>
                  <div className="w-full bg-[#C8F45A] text-[#102C21] text-[11px] font-black py-2 rounded flex items-center justify-center gap-1">
                    ADDED TO BASKET
                    <span className="material-symbols-outlined text-[14px]">check</span>
                  </div>
                </div>
              </div>

              {/* Kraft tote card */}
              <div className="w-full sm:w-[300px] bg-[#ECEAE2] p-4 rounded-2xl shadow-xl -mt-6 sm:mt-10 sm:-ml-5 z-20 border border-[#102C21]/8">
                <div className="w-full h-60 rounded-xl overflow-hidden relative mb-3">
                  <img
                    src={kraftBagImg}
                    alt="Kraft paper grocery tote with fresh vegetables"
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                  <div className="absolute top-2 right-2 bg-[#8A5A36] text-[#F7F5EE] text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded">
                    Eco-Kraft Pack
                  </div>
                </div>
                <span className="text-[9px] font-bold uppercase tracking-widest text-[#8A5A36] block">Zero Plastic Single-Use</span>
                <p className="font-[Manrope] font-bold text-[16px] text-[#102C21] mt-1">Curated Pantry Bundle</p>
                <p className="text-[12px] text-[#102C21]/50 mt-0.5">Hand-inspected heirloom staples in breathable unbleached kraft.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Lime transition strip */}
      <div className="w-full h-2 bg-[#C8F45A]" />
    </section>
  )
}
