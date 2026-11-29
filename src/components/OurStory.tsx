import { motion, useReducedMotion } from 'motion/react'

const marketImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBqI-YAe_vwz3var-zLghib_pVqCm-2MRBs1yRv4cVDaM6T2bVAzVg0JeXxKxoFnpRio17KWqk5dkXSrXVx6DUqr_Qub-Mp3Wl4_7OtRXGywRPi7c-qb00rQTQD0PueyokNzqSUmgyULf17KaQR9WB1sndaYgpT2PzWOWPejXIfUlM-MHfiBlxBAnyMbP9GuudlYQEfopqXtumIZfIObChOExTkA3DgMXrBLveCrF8'
const whatsappImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCj_gFtRor-p7VU2x22Fdup8ItxueKic-ExFa419C8dX558oge2wa_PsHRgsTkkHA9r2TyY4396xuViVZE4ljTgzIUB4NiF0oAxKdSGH8PlCH8S96qIhaihsPWMG3Q704OBq2bC87t2GWfuVqST8SHPIR653fcq5Fb25Mmc80huXV4zD0YUY0iTXLPu2yiJK8FPkz4n6QQ2daGDpOeJK-ETPUQepwHi_YBc2FlJ0vQ'
const riderImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjlVbRBPqtpcahzOABo3Kh1z9vo_WXXvK8u-kxusVgqaoV_EOH2opolgYJD_9dFTKDfp_l5BV4hyQpa_5htumQmft5iOjqoAKj3dZX5Yb9aPEd6bycMxOCZxzP16UynM2L-f23tQ5n0omQtrSq9Vs9Q4KJT-yPiCtVTUxWN99Sb1_bNn1Xin9cJ5E2jes0llgo8UpGt0lTnL-iVNykOuBTJEn7FabxfE04Vu90_m8'

const stories = [
  {
    num: '01',
    label: 'The Evening Rush',
    title: 'The Rural Gap',
    desc: 'Long commutes, fragmented market timings, and lack of inventory transparency forced tier-3 families to settle for stale surplus vegetables.',
    location: 'Ganjam District, 2024',
    img: marketImg,
    alt: 'Evening marketplace in Odisha with local vendor carts under tungsten bulbs',
  },
  {
    num: '02',
    label: 'The WhatsApp Experiment',
    title: 'Early Community Adoption',
    desc: 'Within 30 days of our basic messaging test, local Khallikote households made Speeup their morning pantry routine without ad spend.',
    location: 'Khallikote Pilot Hub',
    img: whatsappImg,
    alt: 'Handwritten order logs and smartphone showing vernacular delivery messages',
  },
  {
    num: '03',
    label: 'The Bharat Model',
    title: 'Dignified Local Employment',
    desc: 'We empower town youth with respectable living wages, route safety standards, and tech training right in their hometown.',
    location: 'Fulfillment Network',
    img: riderImg,
    alt: 'Local delivery partner wearing uniform smiling proudly with scooter',
  },
]

export default function OurStory() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="our-story" className="w-full bg-[#F7F5EE] py-16 sm:py-20 scroll-mt-20">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 space-y-12">
        {/* Headline & Provocation */}
        <div className="space-y-2 max-w-3xl">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#8A5A36] block">
            Origin Chronicles
          </span>
          <h2 className="font-[Manrope] font-bold text-3xl sm:text-4xl lg:text-[40px] text-[#102C21] tracking-tight leading-tight">
            Why Should Quick Commerce Stop at Metro Borders? Built in Khallikote, Odisha.
          </h2>
          <p className="text-[15px] sm:text-[17px] text-[#424844] leading-relaxed">
            Quick-commerce was universally declared viable only in Bengaluru, Gurugram, and Mumbai. We questioned that premise right here in Ganjam district.
          </p>
        </div>

        {/* Narrative Feature Quote Box */}
        <div className="bg-[#ECEAE2] p-6 sm:p-8 lg:p-10 rounded-2xl space-y-4 border border-black/5">
          <div className="flex items-start gap-4 sm:gap-6">
            <span className="material-symbols-outlined text-[#8A5A36] text-[36px] sm:text-[44px] shrink-0">
              format_quote
            </span>
            <div className="space-y-2">
              <p className="font-[Manrope] font-semibold text-lg sm:text-xl text-[#102C21] leading-relaxed">
                “In Khallikote, we watched our parents struggle to get fresh groceries after work hours. Kiranas would shut down early, and local produce had to be brought from weekly haats miles away. We started with 5 local merchant partnerships, one single delivery bike, and a WhatsApp broadcast list.”
              </p>
              <span className="text-[13px] font-bold text-[#8A5A36] block uppercase tracking-wider">
                — Chandan Sahu, Founder
              </span>
            </div>
          </div>
        </div>

        {/* 3 Documentary Story Photo Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stories.map((story, index) => (
            <motion.div
              key={story.num}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-xl p-5 space-y-4 shadow-sm border border-black/5 flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Image frame with soft mask & gentle scale reveal */}
                <div className="w-full h-52 rounded-lg overflow-hidden bg-[#ECEAE2] relative">
                  <motion.img
                    className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-104"
                    alt={story.alt}
                    src={story.img}
                    loading="lazy"
                    initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.04 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{
                      duration: 0.65,
                      delay: index * 0.12,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#8A5A36] block">
                  {story.num} / {story.label}
                </span>
                <h3 className="font-[Manrope] font-bold text-lg sm:text-xl text-[#102C21]">
                  {story.title}
                </h3>
                <p className="text-[13px] sm:text-[14px] text-[#424844] leading-relaxed">
                  {story.desc}
                </p>
              </div>
              <div className="pt-3 border-t border-black/5 text-[11px] text-gray-400 font-semibold">
                {story.location}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Ground Impact Bar */}
        <div className="bg-[#102C21] text-[#F7F5EE] rounded-2xl p-8 sm:p-10 shadow-lg border border-white/5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center">
            <div className="space-y-1">
              <span className="font-[Manrope] font-extrabold text-4xl sm:text-5xl text-[#C8F45A] block">3+</span>
              <span className="text-[11px] sm:text-[12px] font-semibold text-[#ECEAE2]/70 uppercase tracking-wider block">
                Dark Stores Operational
              </span>
            </div>
            <div className="space-y-1">
              <span className="font-[Manrope] font-extrabold text-4xl sm:text-5xl text-[#F7F5EE] block">15+</span>
              <span className="text-[11px] sm:text-[12px] font-semibold text-[#ECEAE2]/70 uppercase tracking-wider block">
                Local Livelihoods Created
              </span>
            </div>
            <div className="space-y-1">
              <span className="font-[Manrope] font-extrabold text-4xl sm:text-5xl text-[#C8F45A] block">50+</span>
              <span className="text-[11px] sm:text-[12px] font-semibold text-[#ECEAE2]/70 uppercase tracking-wider block">
                Villages & Wards Connected
              </span>
            </div>
            <div className="space-y-1">
              <span className="font-[Manrope] font-extrabold text-4xl sm:text-5xl text-[#F7F5EE] block">Rapid</span>
              <span className="text-[11px] sm:text-[12px] font-semibold text-[#ECEAE2]/70 uppercase tracking-wider block">
                Direct Dispatch Window
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
