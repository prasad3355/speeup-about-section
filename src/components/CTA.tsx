import { useState } from 'react'

export default function CTA() {
  const [handoffOpen, setHandoffOpen] = useState(false)

  return (
    <section className="w-full bg-[#102C21] text-[#F7F5EE] py-20 relative overflow-hidden">
      <div className="absolute -top-32 right-0 w-96 h-96 bg-[#C8F45A]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-6 relative z-10">
        {/* Main CTA card */}
        <div className="bg-[#0a1f17] rounded-2xl p-8 lg:p-14 border border-[#F7F5EE]/5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#F7F5EE]/5 text-[#C8F45A] text-[11px] font-black uppercase tracking-widest rounded border border-[#C8F45A]/20">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C8F45A]"></span>
                Join the Movement
              </span>
              <h2 className="font-[Manrope] font-black text-4xl sm:text-5xl text-[#F7F5EE] leading-[1.1] tracking-[-0.025em]">
                Ready to Experience Hyperlocal Speed in Khallikote?
              </h2>
              <p className="text-[16px] text-[#ECEAE2]/60 max-w-xl leading-relaxed">
                Download the app today for guaranteed 30-minute delivery of farm produce, household essentials, and authentic regional staples.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="https://play.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#C8F45A] text-[#102C21] font-black text-[14px] px-6 py-3.5 rounded hover:bg-[#aeda40] transition-all shadow-lg shadow-[#C8F45A]/20 active:scale-95"
                >
                  <span className="material-symbols-outlined text-[20px]">download</span>
                  Download on Google Play
                </a>
                <a
                  href="mailto:speeup18@gmail.com"
                  className="inline-flex items-center gap-2 border border-[#F7F5EE]/15 text-[#F7F5EE] font-semibold text-[14px] px-6 py-3.5 rounded hover:bg-[#F7F5EE]/5 transition-all"
                >
                  <span className="material-symbols-outlined text-[20px]">handshake</span>
                  Partner With Speeup
                </a>
              </div>
            </div>

            {/* Contact info */}
            <div className="lg:col-span-4 bg-[#102C21] rounded-xl p-6 space-y-4 border border-[#F7F5EE]/5">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#C8F45A] block">
                Direct Dispatch Helpline
              </span>
              <div className="space-y-3 text-[14px] text-[#ECEAE2]/60">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[18px] text-[#C8F45A]">call</span>
                  <span className="font-bold text-[#F7F5EE]">+91 7846940429</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[18px] text-[#C8F45A]">mail</span>
                  <a href="mailto:speeup18@gmail.com" className="hover:text-[#F7F5EE] transition-colors">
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
        </div>

        {/* Developer handoff accordion */}
        <div className="bg-[#F7F5EE]/3 rounded-xl border border-[#F7F5EE]/8">
          <button
            className="w-full flex items-center justify-between p-5 text-[12px] font-bold uppercase tracking-widest text-[#ECEAE2]/40 hover:text-[#ECEAE2]/70 transition-colors"
            onClick={() => setHandoffOpen(!handoffOpen)}
          >
            <span className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px] text-[#C8F45A]">code</span>
              Developer Handoff: GSAP & Kinetic Motion Spec
            </span>
            <span className="material-symbols-outlined text-[18px]">
              {handoffOpen ? 'expand_less' : 'expand_more'}
            </span>
          </button>
          {handoffOpen && (
            <div className="px-5 pb-5 space-y-2 text-[13px] text-[#ECEAE2]/40 border-t border-[#F7F5EE]/5 pt-4">
              <p>
                <code className="text-[#C8F45A]">ScrollTrigger</code>: Stage cards trigger active state at viewport center with 400ms cubic ease.
              </p>
              <p>
                <code className="text-[#C8F45A]">Route SVG</code>: Animate <code className="text-[#C8F45A]">strokeDashoffset</code> synchronously with scroll progress index.
              </p>
              <p>
                <code className="text-[#C8F45A]">Performance Note</code>: Zero heavy 3D assets loaded. Core bundle weight preserved under 180KB for tier-3 connectivity.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
