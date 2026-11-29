import { motion, useReducedMotion } from 'motion/react'

export default function CTA() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="w-full bg-[#102C21] text-[#F7F5EE] py-16 sm:py-20 relative overflow-hidden">
      {/* Subtle ambient lime glow in background */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[450px] h-[450px] bg-[#C8F45A]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 relative z-10">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#00160e] rounded-2xl p-7 sm:p-10 lg:p-14 border border-white/10 shadow-2xl relative overflow-hidden"
        >
          {/* Lime pulse wave on entrance */}
          {!shouldReduceMotion && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: [0.8, 1.3, 1.6], opacity: [0, 0.25, 0] }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: 'easeOut', delay: 0.1 }}
              className="absolute top-10 left-10 w-28 h-28 rounded-full bg-[#C8F45A] blur-xl pointer-events-none -z-0"
            />
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            {/* Left Content */}
            <div className="lg:col-span-8 space-y-5">
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#102C21] text-[#C8F45A] text-[11px] font-bold uppercase tracking-wider rounded relative">
                <span className="relative flex h-2 w-2">
                  {!shouldReduceMotion && (
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C8F45A] opacity-75" />
                  )}
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C8F45A]" />
                </span>
                Join the Movement
              </span>
              <h2 className="font-[Manrope] font-bold text-3xl sm:text-4xl lg:text-[42px] text-[#F7F5EE] tracking-tight leading-tight">
                Ready to Experience Hyperlocal Speed in Khallikote?
              </h2>
              <p className="text-[15px] sm:text-[17px] text-[#ECEAE2]/80 max-w-xl leading-relaxed">
                Download the app today for prompt delivery of farm produce, household essentials, and authentic regional staples.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <motion.a
                  whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
                  whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
                  className="inline-flex items-center gap-2 bg-[#C8F45A] text-[#102C21] font-bold text-[14px] px-6 py-3 rounded shadow-md hover:bg-[#aeda40] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  href="https://play.google.com"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span className="material-symbols-outlined text-[20px]">download</span>
                  <span>Download on Google Play</span>
                </motion.a>
                <motion.a
                  whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
                  whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
                  className="inline-flex items-center gap-2 bg-[#102C21] text-[#F7F5EE] border border-white/15 font-semibold text-[14px] px-6 py-3 rounded hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8F45A]"
                  href="mailto:speeup18@gmail.com"
                >
                  <span className="material-symbols-outlined text-[20px]">handshake</span>
                  <span>Partner With Speeup</span>
                </motion.a>
              </div>
            </div>

            {/* Right Dispatch Helpline Box */}
            <div className="lg:col-span-4 p-5 sm:p-6 bg-[#102C21] rounded-xl border border-white/10 space-y-4">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#C8F45A] block">
                Direct Dispatch Helpline
              </span>
              <div className="space-y-3 text-[13px] sm:text-[14px] text-[#ECEAE2]/80">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[18px] text-[#C8F45A]">call</span>
                  <a href="tel:+917846940429" className="font-bold text-[#F7F5EE] hover:text-[#C8F45A] transition-colors focus:outline-none focus-visible:underline">
                    +91 7846940429
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[18px] text-[#C8F45A]">mail</span>
                  <a href="mailto:speeup18@gmail.com" className="hover:text-[#F7F5EE] transition-colors focus:outline-none focus-visible:underline">
                    speeup18@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[18px] text-[#C8F45A]">schedule</span>
                  <span>06:30 AM – 10:30 PM Daily</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
