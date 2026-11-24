import { motion, useReducedMotion } from 'motion/react'

const tomatoImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDL5sUSGfdNwUeaWJV_qJVAypqm94JffJBgBrprMpGUvRoQbRKsNl0vyTcM6CYvp14XZUw9FElCSJcSPTWDrPbuKYceVN38rIsCUR6DKDGbQZ3rn8anJAAnFDvWN0mbcfhx8o-FzhWz4DSouvdqxXDG1NQj2UkigrRtY9N741DtyIXRKs1ssqITreL-4P2zvGLlpYvspN7NcYzcIljDsm8Hhw5E8nXzjuavaX7a5cc'
const kraftBagImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDXMf8Wqh_nlpHFlx1fsfGkCzibqkrZHocNGad6yoVgtvXV9jghKIzIp3rdKAhLtv_wcnqWv7LsKSfrY3KiFgsgG8WrVuQpD3Mvvy7_23Jr1EfTPW9aVAp5xy4ETeZPE3cVBQb6snq8EKNDMIXrjE0Z9oIvui-fC0ABkQEh47AkSvzQxyV1IMGZ1dQ_pUfgshwsY9xgu5xQer8mlPShzV2WxPLMQfCD5e0UKfmHs5Q'

export default function Hero() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="relative w-full bg-[#102C21] text-[#F7F5EE] overflow-hidden pt-20">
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
          {/* Left Column: Manifesto & Action */}
          <motion.div
            className="lg:col-span-6 space-y-6"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <h1 className="font-[Manrope] font-extrabold text-4xl sm:text-5xl lg:text-[54px] leading-[1.1] tracking-[-0.03em] text-[#F7F5EE]">
              Your neighbourhood store. <br className="hidden sm:inline" />
              <span className="text-[#C8F45A]">A tap away.</span>
            </h1>

            <p className="text-[16px] sm:text-[18px] leading-relaxed text-[#ECEAE2]/85 max-w-xl">
              Shop fresh morning harvest, regional pantry staples, and everyday essentials with Speeup. Hand-picked at our Khallikote pod, delivered straight to your door with measured, respectful velocity.
            </p>

            {/* Action Stack */}
            <div className="pt-2">
              <a
                href="https://play.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-[#C8F45A] text-[#102C21] font-bold text-[15px] px-8 py-3.5 rounded shadow-md hover:bg-[#aeda40] transition-all active:translate-y-px"
              >
                <span className="material-symbols-outlined text-[20px]">download</span>
                <span>Get the app</span>
              </a>
            </div>

            {/* Clean Architectural Metrics Bar */}
            <div className="pt-4 grid grid-cols-3 gap-3 sm:gap-4 max-w-lg">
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
            </div>
          </motion.div>

          {/* Right Column: Harmonious Artisanal Composition */}
          <motion.div
            className="lg:col-span-6 relative mt-4 lg:mt-0 flex justify-center"
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
          >
            {/* SVG route line */}
            <svg
              className="absolute -top-8 -right-4 w-64 h-80 pointer-events-none text-[#C8F45A]/20 z-0 hidden sm:block"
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

            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-0 w-full max-w-lg">
              {/* Phone Mockup Card */}
              <div className="w-full sm:w-[260px] bg-[#00160e] text-[#F7F5EE] p-3 rounded-2xl shadow-xl shrink-0 border border-white/10">
                <div className="bg-[#F7F5EE] text-[#102C21] rounded-xl p-3 space-y-2.5 overflow-hidden">
                  <div className="flex items-center justify-between pb-1">
                    <div className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[#8A5A36] text-[17px]">location_on</span>
                      <span className="text-[11px] font-bold text-[#102C21]">Khallikote Hub • 18m</span>
                    </div>
                    <span className="w-2 h-2 rounded-full bg-[#C8F45A]"></span>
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
              </div>

              {/* Kraft Grocery Tote Bundle Card */}
              <div className="w-full sm:w-[290px] bg-[#F7F5EE] text-[#102C21] p-4 rounded-2xl shadow-xl sm:-ml-6 sm:mt-10 z-20 border border-[#102C21]/10 shrink-0">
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
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Transition Line */}
      <div className="w-full h-2 bg-[#C8F45A]" />
    </section>
  )
}
