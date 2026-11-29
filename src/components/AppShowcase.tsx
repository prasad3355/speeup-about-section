import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'

const corianderImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDV6Xt-0m8RezkDLWKBGVYosXm7F4z4EkFH_h34RowZFrLb7_871Ijj5lJaKffeNlvqM2eZPQ9xJk5ok-Ma3xGwoQEiY0NtspkAe9UfD-xEDdOUt37zDQV91bK6uynj4VxJuuiAIlwI5xwLABy26x6ka-m1DGDbnEPIz8QA9R1Qu0H-T69ll-SyC7Vif63E9A3Ib4r9Y8YuOW8_TvHNnEVOg9mhuxH6altY5HWvDd8'

type PlatformTab = 'phone' | 'web'

export default function AppShowcase() {
  const [activeTab, setActiveTab] = useState<PlatformTab>('phone')
  const [direction, setDirection] = useState(1)
  const shouldReduceMotion = useReducedMotion()

  const handleTabChange = (tab: PlatformTab) => {
    if (tab === activeTab) return
    setDirection(tab === 'web' ? 1 : -1)
    setActiveTab(tab)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault()
      handleTabChange('web')
      document.getElementById('tab-web')?.focus()
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault()
      handleTabChange('phone')
      document.getElementById('tab-phone')?.focus()
    }
  }

  const slideVariants = {
    enter: (dir: number) => ({
      opacity: 0,
      x: shouldReduceMotion ? 0 : dir > 0 ? 16 : -16,
      filter: shouldReduceMotion ? 'none' : 'blur(2px)',
    }),
    center: {
      opacity: 1,
      x: 0,
      filter: 'none',
    },
    exit: (dir: number) => ({
      opacity: 0,
      x: shouldReduceMotion ? 0 : dir < 0 ? 16 : -16,
      filter: shouldReduceMotion ? 'none' : 'blur(2px)',
    }),
  }

  return (
    <section id="showcase" className="w-full bg-[#F7F5EE] py-20 sm:py-28 scroll-mt-20">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 space-y-12 sm:space-y-16">
        {/* Section Header & Segmented Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
          <div className="space-y-2.5 max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#4d6700] block">
              Frictionless Experience
            </span>
            <h2 className="font-[Manrope] font-bold text-3xl sm:text-4xl lg:text-[42px] text-[#102C21] tracking-tight leading-tight">
              Designed for Speed — Two Ways to Shop
            </h2>
            <p className="text-[15px] sm:text-[17px] text-[#424844] leading-relaxed">
              Ultra-responsive on mobile browsers, blazing fast on our native Android engine built for tier-3 telecom conditions.
            </p>
          </div>

          {/* Device Platform Switcher — comfortable tap targets with sliding indicator */}
          <div
            aria-label="Device Platform Switcher"
            className="relative inline-flex p-1.5 bg-[#ECEAE2] rounded-xl self-start md:self-auto border border-black/8 shadow-xs"
            role="tablist"
          >
            <button
              id="tab-phone"
              role="tab"
              aria-selected={activeTab === 'phone'}
              aria-controls="view-phone"
              tabIndex={activeTab === 'phone' ? 0 : -1}
              onClick={() => handleTabChange('phone')}
              onKeyDown={handleKeyDown}
              className={`relative z-10 px-6 py-3 font-bold text-[14px] rounded-lg transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#102C21] ${
                activeTab === 'phone'
                  ? 'text-[#F7F5EE]'
                  : 'text-[#424844] hover:text-[#102C21]'
              }`}
            >
              {activeTab === 'phone' && (
                <motion.div
                  layoutId="activeTabIndicator"
                  className="absolute inset-0 bg-[#102C21] rounded-lg shadow-sm -z-10"
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                />
              )}
              Smartphone App
            </button>
            <button
              id="tab-web"
              role="tab"
              aria-selected={activeTab === 'web'}
              aria-controls="view-web"
              tabIndex={activeTab === 'web' ? 0 : -1}
              onClick={() => handleTabChange('web')}
              onKeyDown={handleKeyDown}
              className={`relative z-10 px-6 py-3 font-bold text-[14px] rounded-lg transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#102C21] ${
                activeTab === 'web'
                  ? 'text-[#F7F5EE]'
                  : 'text-[#424844] hover:text-[#102C21]'
              }`}
            >
              {activeTab === 'web' && (
                <motion.div
                  layoutId="activeTabIndicator"
                  className="absolute inset-0 bg-[#102C21] rounded-lg shadow-sm -z-10"
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                />
              )}
              Web Store Browser
            </button>
          </div>
        </div>

        {/* Main Showcase Container with Natural Shadows, Depth & Stable Dimensions */}
        <div className="w-full min-h-[540px] bg-[#102C21] text-[#F7F5EE] rounded-3xl p-7 sm:p-12 lg:p-16 shadow-2xl relative overflow-hidden border border-white/5 flex flex-col justify-center">
          <AnimatePresence mode="wait" custom={direction}>
            {activeTab === 'phone' ? (
              <motion.div
                key="phone"
                id="view-phone"
                role="tabpanel"
                aria-labelledby="tab-phone"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                {/* Mock Phone Display with object-contain & stable reserve */}
                <div className="lg:col-span-5 flex justify-center">
                  <div className="w-full max-w-[340px] bg-[#00160e] rounded-3xl p-3.5 shadow-2xl border border-white/10 shrink-0">
                    <div className="bg-[#F7F5EE] rounded-2xl p-4 space-y-4 text-[#102C21]">
                      {/* Location & Status Bar */}
                      <div className="flex items-center justify-between pb-1 border-b border-black/5">
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-[#4d6700] text-[20px]">store</span>
                          <div>
                            <span className="text-[13px] font-bold text-[#102C21] block leading-tight">Speeup Khallikote</span>
                            <span className="text-[11px] text-gray-500 block">Delivering to: Hospital Road</span>
                          </div>
                        </div>
                        <span className="material-symbols-outlined text-gray-400 text-[20px]">notifications</span>
                      </div>

                      {/* Vernacular Search Bar */}
                      <div className="bg-[#ECEAE2] px-3.5 py-2.5 rounded-lg flex items-center gap-2.5">
                        <span className="material-symbols-outlined text-gray-500 text-[18px]">search</span>
                        <input
                          className="bg-transparent text-[13px] text-[#102C21] w-full focus:outline-none cursor-default"
                          readOnly
                          type="text"
                          value="Search 'Alu', 'Piaja', spices..."
                        />
                      </div>

                      {/* Category Chips */}
                      <div className="flex items-center gap-2 overflow-x-auto pb-1">
                        <span className="px-3 py-1 bg-[#C8F45A] text-[#102C21] text-[11px] rounded-md font-bold whitespace-nowrap">
                          Farm Fresh
                        </span>
                        <span className="px-3 py-1 bg-[#ECEAE2] text-[#102C21] text-[11px] rounded-md whitespace-nowrap font-medium">
                          Dairy & Paneer
                        </span>
                        <span className="px-3 py-1 bg-[#ECEAE2] text-[#102C21] text-[11px] rounded-md whitespace-nowrap font-medium">
                          Odisha Spices
                        </span>
                      </div>

                      {/* Produce Item Card with stable reserved aspect ratio */}
                      <div className="p-3 bg-white rounded-xl border border-black/8 flex items-center justify-between shadow-xs">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-lg bg-[#ECEAE2] overflow-hidden shrink-0">
                            <img
                              className="w-full h-full object-cover object-center"
                              alt="Farm Coriander"
                              src={corianderImg}
                              loading="lazy"
                            />
                          </div>
                          <div>
                            <span className="text-[13px] font-bold text-[#102C21] block">Farm Coriander</span>
                            <span className="text-[11px] text-gray-500 block">100g • ₹12</span>
                          </div>
                        </div>
                        <div className="flex items-center bg-[#102C21] text-[#F7F5EE] rounded-md px-2.5 py-1 gap-2 text-[12px] font-bold">
                          <span className="text-[#C8F45A]">-</span>
                          <span>1</span>
                          <span className="text-[#C8F45A]">+</span>
                        </div>
                      </div>

                      {/* Checkout Bottom Sheet */}
                      <div className="bg-[#102C21] text-[#F7F5EE] p-3.5 rounded-xl flex items-center justify-between">
                        <div>
                          <span className="text-[11px] text-[#C8F45A] uppercase block font-bold tracking-wider">1 ITEM | ₹34</span>
                          <span className="text-[10px] text-[#ECEAE2]/70 block">Ready for Dispatch</span>
                        </div>
                        <button className="bg-[#C8F45A] text-[#102C21] text-[12px] px-3.5 py-1.5 rounded-md font-bold flex items-center gap-1 hover:bg-[#aeda40] transition-colors">
                          <span>CHECKOUT</span>
                          <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Feature Breakdown */}
                <div className="lg:col-span-7 space-y-6">
                  <span className="px-3 py-1 bg-[#00160e] text-[#C8F45A] text-[11px] uppercase tracking-wider rounded-md font-bold inline-block border border-white/5">
                    Android Native Engine
                  </span>
                  <h3 className="font-[Manrope] font-bold text-2xl sm:text-3xl lg:text-[34px] text-[#F7F5EE] leading-snug">
                    Pared Down for Extreme Speed on Low-Bandwidth
                  </h3>
                  <p className="text-[15px] sm:text-[17px] text-[#ECEAE2]/80 leading-relaxed">
                    We engineered the Speeup smartphone client to consume under 8MB of memory. It loads instantaneous inventory matrices even on rural 2G/3G fluctuations, allowing users in Ganjam to place urgent grocery requisitions in under 60 seconds.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div className="p-4 bg-[#00160e] rounded-xl border border-white/5 space-y-1">
                      <span className="material-symbols-outlined text-[#C8F45A] text-[24px] block">offline_bolt</span>
                      <span className="text-[14px] font-bold text-[#F7F5EE] block">Zero-Lag Search</span>
                      <p className="text-[12px] text-[#ECEAE2]/70 leading-relaxed">
                        Pre-cached vernacular dictionary recognizes regional Odia & Hindi phonetics effortlessly.
                      </p>
                    </div>
                    <div className="p-4 bg-[#00160e] rounded-xl border border-white/5 space-y-1">
                      <span className="material-symbols-outlined text-[#C8F45A] text-[24px] block">payments</span>
                      <span className="text-[14px] font-bold text-[#F7F5EE] block">Dynamic UPI / Cash-on-Arrival</span>
                      <p className="text-[12px] text-[#ECEAE2]/70 leading-relaxed">
                        Pay smoothly using any UPI scanner app at your door, or hand exact change to our rider.
                      </p>
                    </div>
                  </div>

                  <div className="pt-2">
                    <a
                      className="inline-flex items-center gap-2 bg-[#C8F45A] text-[#102C21] font-bold text-[14px] px-6 py-3 rounded-lg shadow-sm hover:bg-[#aeda40] transition-all active:translate-y-px"
                      href="https://play.google.com"
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <span className="material-symbols-outlined text-[19px]">android</span>
                      <span>Download APK or via Play Store</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="web"
                id="view-web"
                role="tabpanel"
                aria-labelledby="tab-web"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#230d00] text-[#ffdcc5] text-[11px] font-bold uppercase tracking-wider rounded-md border border-white/5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C8F45A]"></span>
                    Desktop & Tablet Ordering
                  </div>

                  <h3 className="font-[Manrope] font-bold text-2xl sm:text-3xl lg:text-[34px] text-[#F7F5EE] leading-snug">
                    Browser-First Ordering for Desktop & Tablets
                  </h3>

                  <p className="text-[15px] sm:text-[17px] text-[#ECEAE2]/80 leading-relaxed">
                    For offices, schools, and institutional buyers in Khallikote, Speeup Web will offer a comprehensive multi-cart desktop dashboard. Real-time batch pricing, automated GST invoices, and bulk harvest reservations directly from Ganjam farmers.
                  </p>

                  <div className="p-4 bg-[#00160e] rounded-xl border border-white/5 space-y-2.5">
                    <div className="flex items-center justify-between text-[13px]">
                      <span className="font-bold text-[#C8F45A]">Web Platform Development Progress</span>
                      <span className="font-semibold text-[#F7F5EE]">84% Complete</span>
                    </div>
                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="w-[84%] h-full bg-[#C8F45A]"></div>
                    </div>
                  </div>

                  <p className="text-[13px] text-[#ECEAE2]/70">
                    Target rollout: Q3 2025. Contact{' '}
                    <a className="text-[#C8F45A] underline hover:text-[#aeda40]" href="mailto:speeup18@gmail.com">
                      speeup18@gmail.com
                    </a>{' '}
                    for institutional inquiries.
                  </p>
                </div>

                {/* Web Frame Simulation with clearly identified illustrative preview */}
                <div className="lg:col-span-5">
                  <div className="bg-[#00160e] rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                    {/* Browser Address Bar */}
                    <div className="bg-[#102C21] px-4 py-2.5 flex items-center gap-2.5 border-b border-white/5">
                      <div className="flex gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#ba1a1a]"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-[#C8F45A]"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-[#727974]"></span>
                      </div>
                      <div className="bg-[#00160e] text-[#ECEAE2]/70 text-[11px] px-3 py-1 rounded-md w-full flex items-center justify-between">
                        <span>speeup.in/store/khallikote</span>
                        <span className="material-symbols-outlined text-[13px]">lock</span>
                      </div>
                    </div>

                    {/* Content Screen - Identified as Illustrative Preview */}
                    <div className="p-5 bg-[#F7F5EE] text-[#102C21] space-y-3.5">
                      <div className="flex justify-between items-center pb-1">
                        <span className="font-[Manrope] font-bold text-[16px] text-[#102C21]">Speeup Web Portal</span>
                        <span className="px-2 py-0.5 bg-[#ECEAE2] text-[#424844] text-[10px] font-bold rounded uppercase tracking-wider">
                          Illustrative Preview
                        </span>
                      </div>
                      <div className="w-full h-44 bg-[#ECEAE2] rounded-xl flex items-center justify-center p-4 text-center border border-black/5">
                        <div className="space-y-1.5">
                          <span className="material-symbols-outlined text-[#102C21] text-[34px]">desktop_windows</span>
                          <p className="font-bold text-[14px] text-[#102C21]">Multi-Cart Desktop Experience</p>
                          <p className="text-[12px] text-gray-600 max-w-xs">
                            Full catalog, recurring subscriptions, and institutional invoicing module.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
