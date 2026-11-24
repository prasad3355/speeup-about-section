import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'

const corianderImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDV6Xt-0m8RezkDLWKBGVYosXm7F4z4EkFH_h34RowZFrLb7_871Ijj5lJaKffeNlvqM2eZPQ9xJk5ok-Ma3xGwoQEiY0NtspkAe9UfD-xEDdOUt37zDQV91bK6uynj4VxJuuiAIlwI5xwLABy26x6ka-m1DGDbnEPIz8QA9R1Qu0H-T69ll-SyC7Vif63E9A3Ib4r9Y8YuOW8_TvHNnEVOg9mhuxH6altY5HWvDd8'

type Tab = 'phone' | 'web'

export default function AppShowcase() {
  const [activeTab, setActiveTab] = useState<Tab>('phone')
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="showcase" className="w-full bg-[#F7F5EE] py-20">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-14">
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-[11px] font-black uppercase tracking-widest text-[#8A5A36] block mb-2">
              Frictionless Experience
            </span>
            <h2 className="font-[Manrope] font-black text-4xl sm:text-5xl text-[#102C21] leading-[1.1] tracking-[-0.025em] mb-3">
              Designed for Speed —<br className="hidden sm:block" /> Two Ways to Shop
            </h2>
            <p className="text-[16px] text-[#102C21]/60 leading-relaxed">
              Ultra-responsive on mobile browsers, blazing fast on our native Android engine built for tier-3 telecom conditions.
            </p>
          </div>

          {/* Tab switcher */}
          <div
            role="tablist"
            aria-label="Device Platform Switcher"
            className="inline-flex p-1 bg-[#ECEAE2] rounded-lg self-start md:self-auto"
          >
            {(['phone', 'web'] as Tab[]).map((tab) => (
              <button
                key={tab}
                role="tab"
                aria-selected={activeTab === tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2.5 text-[13px] font-bold rounded-md transition-all ${
                  activeTab === tab
                    ? 'bg-[#102C21] text-[#F7F5EE] shadow-sm'
                    : 'text-[#102C21]/50 hover:text-[#102C21]'
                }`}
              >
                {tab === 'phone' ? 'Smartphone App' : 'Web Store Browser'}
              </button>
            ))}
          </div>
        </div>

        {/* Showcase frame */}
        <div className="w-full bg-[#102C21] text-[#F7F5EE] rounded-2xl p-6 lg:p-12 shadow-2xl shadow-[#102C21]/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#C8F45A]/5 rounded-full blur-[80px] pointer-events-none" />

          <AnimatePresence mode="wait">
            {activeTab === 'phone' ? (
              <motion.div
                key="phone"
                initial={shouldReduceMotion ? undefined : { opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, x: 20 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
              >
                {/* Phone mockup */}
                <div className="lg:col-span-5 flex justify-center">
                  <div className="w-full max-w-[320px] bg-[#0a1f17] rounded-2xl p-3 shadow-2xl border border-[#F7F5EE]/5">
                    <div className="bg-[#F7F5EE] rounded-xl p-4 space-y-4 text-[#102C21]">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-[#8A5A36] text-[20px]">store</span>
                          <div>
                            <span className="text-[12px] font-black block">Speeup Khallikote</span>
                            <span className="text-[10px] text-[#102C21]/40">Delivering to: Hospital Road</span>
                          </div>
                        </div>
                        <span className="material-symbols-outlined text-[#102C21]/30 text-[20px]">notifications</span>
                      </div>
                      <div className="bg-[#ECEAE2] px-3 py-2 rounded flex items-center gap-2">
                        <span className="material-symbols-outlined text-[#102C21]/30 text-[18px]">search</span>
                        <input
                          className="bg-transparent text-[12px] text-[#102C21] w-full focus:outline-none"
                          readOnly
                          value="Search 'Alu', 'Piaja', spices, dairy..."
                        />
                      </div>
                      <div className="flex items-center gap-2 overflow-x-auto pb-1">
                        {['Farm Fresh', 'Dairy & Paneer', 'Odisha Spices'].map((cat, i) => (
                          <span
                            key={cat}
                            className={`px-3 py-1 text-[11px] font-bold rounded whitespace-nowrap ${
                              i === 0
                                ? 'bg-[#C8F45A] text-[#102C21]'
                                : 'bg-[#ECEAE2] text-[#102C21]/60'
                            }`}
                          >
                            {cat}
                          </span>
                        ))}
                      </div>
                      <div className="p-3 bg-[#F7F5EE] rounded border border-[#102C21]/8 flex items-center justify-between shadow-sm">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded overflow-hidden">
                            <img src={corianderImg} alt="Farm coriander" className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <span className="text-[12px] font-bold block">Farm Coriander</span>
                            <span className="text-[11px] text-[#102C21]/40">100g • ₹12</span>
                          </div>
                        </div>
                        <div className="flex items-center bg-[#102C21] text-[#F7F5EE] rounded px-2 py-1 gap-2 text-[12px] font-bold">
                          <span className="text-[#C8F45A]">-</span>
                          <span>1</span>
                          <span className="text-[#C8F45A]">+</span>
                        </div>
                      </div>
                      <div className="bg-[#102C21] text-[#F7F5EE] p-3 rounded flex items-center justify-between">
                        <div>
                          <span className="text-[11px] font-black text-[#C8F45A] block">1 ITEM | ₹34</span>
                          <span className="text-[10px] text-[#F7F5EE]/40">Express Dispatch Ready</span>
                        </div>
                        <button className="bg-[#C8F45A] text-[#102C21] text-[11px] font-black px-3 py-1.5 rounded flex items-center gap-1">
                          CHECKOUT
                          <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Features */}
                <div className="lg:col-span-7 space-y-5">
                  <span className="inline-block px-3 py-1 bg-[#F7F5EE]/10 text-[#C8F45A] text-[11px] font-black uppercase tracking-widest rounded">
                    Android Native Engine
                  </span>
                  <h3 className="font-[Manrope] font-black text-3xl sm:text-4xl text-[#F7F5EE] leading-[1.1] tracking-tight">
                    Pared Down for Extreme Speed on Low-Bandwidth
                  </h3>
                  <p className="text-[15px] text-[#ECEAE2]/60 leading-relaxed">
                    We engineered the Speeup smartphone client to consume under 8MB of memory. It loads instantaneous inventory matrices even on rural 2G/3G fluctuations, allowing users in Ganjam to place urgent grocery requisitions in under 60 seconds.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    {[
                      {
                        icon: 'offline_bolt',
                        title: 'Zero-Lag Search',
                        desc: 'Pre-cached vernacular dictionary recognizes regional Odia & Hindi phonetics effortlessly.',
                      },
                      {
                        icon: 'payments',
                        title: 'Dynamic UPI / Cash-on-Arrival',
                        desc: 'Pay smoothly using any UPI scanner app at your door, or hand exact change to our rider.',
                      },
                    ].map((f) => (
                      <div key={f.title} className="p-4 bg-[#F7F5EE]/5 rounded-xl border border-[#F7F5EE]/8">
                        <span className="material-symbols-outlined text-[#C8F45A] text-[22px] mb-2 block">{f.icon}</span>
                        <span className="text-[13px] font-bold text-[#F7F5EE] block">{f.title}</span>
                        <p className="text-[12px] text-[#ECEAE2]/50 mt-1 leading-relaxed">{f.desc}</p>
                      </div>
                    ))}
                  </div>
                  <a
                    href="https://play.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#C8F45A] text-[#102C21] font-bold text-[13px] px-5 py-2.5 rounded hover:bg-[#aeda40] transition-all mt-2"
                  >
                    <span className="material-symbols-outlined text-[18px]">android</span>
                    Download APK or via Play Store
                  </a>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="web"
                initial={shouldReduceMotion ? undefined : { opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, x: -20 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
              >
                <div className="lg:col-span-7 space-y-5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#8A5A36]/30 text-[#C8F45A] text-[11px] font-black uppercase tracking-widest rounded">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C8F45A]"></span>
                    Under Architecture Review & Dev Handoff
                  </div>
                  <h3 className="font-[Manrope] font-black text-3xl sm:text-4xl text-[#F7F5EE] leading-[1.1] tracking-tight">
                    Browser-First Ordering for Desktop & Tablets
                  </h3>
                  <p className="text-[15px] text-[#ECEAE2]/60 leading-relaxed">
                    For offices, schools, and institutional buyers in Khallikote, Speeup Web will offer a comprehensive multi-cart desktop dashboard. Real-time batch pricing, automated GST invoices, and bulk harvest reservations directly from Ganjam farmers.
                  </p>
                  <div className="p-4 bg-[#F7F5EE]/5 rounded-xl border border-[#F7F5EE]/8">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[12px] font-bold text-[#C8F45A]">Web Checkout Engine Progress</span>
                      <span className="text-[12px] font-bold text-[#F7F5EE]">84% Core Complete</span>
                    </div>
                    <div className="w-full h-2 bg-[#F7F5EE]/10 rounded-full overflow-hidden">
                      <div className="w-[84%] h-full bg-[#C8F45A] rounded-full" />
                    </div>
                  </div>
                  <p className="text-[13px] text-[#ECEAE2]/40">
                    Target rollout: Q3 2025. Contact{' '}
                    <a href="mailto:speeup18@gmail.com" className="text-[#C8F45A] underline">
                      speeup18@gmail.com
                    </a>{' '}
                    for early B2B merchant access.
                  </p>
                </div>

                {/* Browser mockup */}
                <div className="lg:col-span-5">
                  <div className="bg-[#0a1f17] rounded-xl overflow-hidden shadow-2xl border border-[#F7F5EE]/5">
                    <div className="bg-[#102C21] px-4 py-2.5 flex items-center gap-2">
                      <div className="flex gap-1.5">
                        <span className="w-3 h-3 rounded-full bg-red-400/70"></span>
                        <span className="w-3 h-3 rounded-full bg-[#C8F45A]/70"></span>
                        <span className="w-3 h-3 rounded-full bg-green-400/40"></span>
                      </div>
                      <div className="bg-[#0a1f17] text-[#ECEAE2]/40 text-[11px] px-3 py-1 rounded flex-1 flex items-center justify-between">
                        <span>speeup.in/store/khallikote</span>
                        <span className="material-symbols-outlined text-[13px]">lock</span>
                      </div>
                    </div>
                    <div className="p-5 bg-[#F7F5EE] text-[#102C21] space-y-3">
                      <div className="flex justify-between items-center pb-2">
                        <span className="font-[Manrope] font-black text-[16px]">Speeup Web Portal</span>
                        <span className="px-2 py-0.5 bg-[#ECEAE2] text-[#102C21]/40 text-[10px] font-bold rounded">STAGING</span>
                      </div>
                      <div className="w-full h-40 bg-[#ECEAE2] rounded-lg flex items-center justify-center p-4 text-center">
                        <div className="space-y-1">
                          <span className="material-symbols-outlined text-[#102C21]/30 text-[32px]">desktop_windows</span>
                          <p className="text-[13px] font-bold text-[#102C21]">Interactive Web Store Preview</p>
                          <p className="text-[11px] text-[#102C21]/40">Full catalog, subscriptions, and institutional invoicing.</p>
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
