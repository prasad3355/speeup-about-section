import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'

const marketImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBqI-YAe_vwz3var-zLghib_pVqCm-2MRBs1yRv4cVDaM6T2bVAzVg0JeXxKxoFnpRio17KWqk5dkXSrXVx6DUqr_Qub-Mp3Wl4_7OtRXGywRPi7c-qb00rQTQD0PueyokNzqSUmgyULf17KaQR9WB1sndaYgpT2PzWOWPejXIfUlM-MHfiBlxBAnyMbP9GuudlYQEfopqXtumIZfIObChOExTkA3DgMXrBLveCrF8'
const whatsappImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCj_gFtRor-p7VU2x22Fdup8ItxueKic-ExFa419C8dX558oge2wa_PsHRgsTkkHA9r2TyY4396xuViVZE4ljTgzIUB4NiF0oAxKdSGH8PlCH8S96qIhaihsPWMG3Q704OBq2bC87t2GWfuVqST8SHPIR653fcq5Fb25Mmc80huXV4zD0YUY0iTXLPu2yiJK8FPkz4n6QQ2daGDpOeJK-ETPUQepwHi_YBc2FlJ0vQ'
const riderImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjlVbRBPqtpcahzOABo3Kh1z9vo_WXXvK8u-kxusVgqaoV_EOH2opolgYJD_9dFTKDfp_h8V4hyQpa_5htumQmft5iOjqoAKj3dZX5Yb9aPEd6bycMxOCZxzP16UynM2L-f23tQ5n0omQtrSq9Vs9Q4KJT-yPiCtVTUxWN99Sb1_bNn1Xin9cJ5E2jes0llgo8UpGt0lTnL-iVNykOuBTJEn7FabxfE04Vu90_m8'

const stories = [
  {
    img: marketImg,
    num: '01',
    label: 'The Evening Rush',
    title: 'The Rural Gap',
    desc: 'Long commutes, fragmented market timings, and lack of inventory transparency forced tier-3 families to settle for stale surplus vegetables.',
    footer: 'Ganjam District, 2024',
  },
  {
    img: whatsappImg,
    num: '02',
    label: 'The WhatsApp Experiment',
    title: 'First 100 Loyal Homes',
    desc: 'Within 30 days of our basic messaging test, 100 Khallikote households made Speeup their morning pantry routine without spending a rupee on ads.',
    footer: 'Khallikote Pilot Hub',
  },
  {
    img: riderImg,
    num: '03',
    label: 'The Bharat Model',
    title: 'Dignified Local Employment',
    desc: 'We empower town youth with respectable living wages, route safety standards, and tech training right in their hometown.',
    footer: 'Fulfillment Network',
  },
]

const impacts = [
  { val: '3+', label: 'Dark Stores Operational', lime: true },
  { val: '15+', label: 'Local Livelihoods Created', lime: false },
  { val: '50+', label: 'Villages & Wards Connected', lime: true },
  { val: '≤30m', label: 'Average Turnaround Time', lime: false },
]

export default function OurStory() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="our-story" className="w-full bg-[#F7F5EE] py-20">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-14">
        {/* Header */}
        <div className="max-w-3xl">
          <span className="text-[11px] font-black uppercase tracking-widest text-[#8A5A36] block mb-2">
            Origin Chronicles
          </span>
          <h2 className="font-[Manrope] font-black text-4xl sm:text-5xl text-[#102C21] leading-[1.1] tracking-[-0.025em] mb-3">
            Why Should Quick Commerce Stop at Metro Borders?
          </h2>
          <p className="text-[16px] text-[#102C21]/60 leading-relaxed">
            Quick-commerce was universally declared viable only in Bengaluru, Gurugram, and Mumbai.{' '}
            We questioned that premise right here in Ganjam district.
          </p>
        </div>

        {/* Founder quote */}
        <div className="bg-[#102C21] p-7 lg:p-10 rounded-2xl flex items-start gap-5">
          <span className="material-symbols-outlined text-[#C8F45A] text-[36px] flex-shrink-0">format_quote</span>
          <div>
            <p className="font-[Manrope] font-bold text-lg sm:text-xl text-[#F7F5EE] leading-snug mb-3">
              "In Khallikote, we watched our parents struggle to get fresh groceries after work hours. Kiranas would shut down early, and local produce had to be brought from weekly haats miles away. We started with 5 local merchant partnerships, one single delivery bike, and a WhatsApp broadcast list."
            </p>
            <span className="text-[13px] font-bold text-[#8A5A36]">— Chandan Sahu, Founder</span>
          </div>
        </div>

        {/* Story cards */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stories.map((s, i) => (
            <motion.div
              key={i}
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#ECEAE2] rounded-2xl p-5 flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="w-full h-52 rounded-xl overflow-hidden mb-4">
                  <img src={s.img} alt={s.title} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <span className="text-[9px] font-black uppercase tracking-widest text-[#8A5A36] block mb-1">
                  {s.num} / {s.label}
                </span>
                <h3 className="font-[Manrope] font-bold text-lg text-[#102C21] mb-2">{s.title}</h3>
                <p className="text-[13px] text-[#102C21]/60 leading-relaxed">{s.desc}</p>
              </div>
              <div className="pt-4 text-[11px] font-semibold text-[#102C21]/30 border-t border-[#102C21]/8 mt-4">
                {s.footer}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Impact stats */}
        <div className="bg-[#102C21] text-[#F7F5EE] rounded-2xl p-8 lg:p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {impacts.map((m, i) => (
              <motion.div
                key={i}
                initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="space-y-1"
              >
                <span
                  className={`font-[Manrope] font-black text-5xl sm:text-6xl block ${
                    m.lime ? 'text-[#C8F45A]' : 'text-[#F7F5EE]'
                  }`}
                >
                  {m.val}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#ECEAE2]/40 block">
                  {m.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
