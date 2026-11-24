import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'

// Real team photos - paths relative to public folder (we'll copy assets)
const TEAM_BASE = './assets/images/team/'

interface Leader {
  name: string
  role: string
  roleColor: string
  img: string
  imgPosition: string
  bio: string
  badge: string
}

interface Member {
  name: string
  role: string
  img: string
  imgPosition: string
  bio: string
}

const leaders: Leader[] = [
  {
    name: 'Chandan Sahu',
    role: 'Founder & CEO',
    roleColor: '#C8F45A',
    img: `${TEAM_BASE}founder.png`,
    imgPosition: 'object-top',
    badge: 'Founder & CEO',
    bio: 'Architect of Odisha\'s first rural quick-commerce network. Oversees strategic partnerships and direct farmer linkages across Ganjam district.',
  },
  {
    name: 'Prasad Swain',
    role: 'Chief Technology Officer',
    roleColor: '#C8F45A',
    img: `${TEAM_BASE}cto.jpg`,
    imgPosition: 'object-top',
    badge: 'CTO',
    bio: 'Directs our proprietary inventory indexing and route optimisation systems. Engineered the zero-lag Android client for 3G conditions.',
  },
]

// NOTE: "Silu Swain" is listed in the original page. The user mentioned "Milu" may be a name mismatch.
// Keeping "Silu Swain" and flagging this for confirmation.
// Removed: Badal (Operations-Manager.jpeg), delivery-executive2.jpeg, WhatsApp Image (Sankar Kochiary / Chinmaya)
const members: Member[] = [
  {
    name: 'Silu Swain',
    role: 'Investor & Head of Operations',
    img: `${TEAM_BASE}investor.jpg`,
    imgPosition: 'object-center',
    bio: 'Dark store protocol management and physical pod deployment lead.',
  },
  {
    name: 'Gagan Kochiary',
    role: 'Investor & Manager',
    img: `${TEAM_BASE}investor 2.jpg`,
    imgPosition: 'object-center',
    bio: 'Capital allocation and regional business expansion strategist.',
  },
  {
    name: 'British Pradhan',
    role: 'Inventory Management',
    img: `${TEAM_BASE}inventry-manager.png`,
    imgPosition: 'object-top',
    bio: 'Guarantees 100% SKU availability and fresh stock rotation daily.',
  },
  {
    name: 'Delivery Executive',
    role: 'Ground Operations',
    img: `${TEAM_BASE}Delivery-executive.png`,
    imgPosition: 'object-center',
    bio: 'Last-mile specialist upholding customer satisfaction and cold-chain care.',
  },
]

export default function Team() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="team" className="w-full bg-[#ECEAE2] py-20">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-14">
        {/* Header */}
        <div className="max-w-2xl">
          <span className="text-[11px] font-black uppercase tracking-widest text-[#8A5A36] block mb-2">
            People & Operations
          </span>
          <h2 className="font-[Manrope] font-black text-4xl sm:text-5xl text-[#102C21] leading-[1.1] tracking-[-0.025em] mb-3">
            Meet the Team Behind Speeup
          </h2>
          <p className="text-[16px] text-[#102C21]/60 leading-relaxed">
            Driven by speed, powered by purpose in Odisha. Building infrastructure where it matters most.
          </p>
        </div>

        {/* ⚠️ Name mismatch notice */}
        <div className="bg-[#8A5A36]/10 border border-[#8A5A36]/30 rounded-xl p-4 flex items-start gap-3">
          <span className="material-symbols-outlined text-[#8A5A36] text-[20px] flex-shrink-0 mt-0.5">info</span>
          <p className="text-[13px] text-[#8A5A36] leading-relaxed">
            <strong>Name check needed:</strong> The original page lists "Silu Swain" as Investor & Head of Ops, 
            but your instructions mention removing "Milu." These may be the same person with a different spelling. 
            Silu's card is kept as-is until you confirm whether "Silu" and "Milu" are the same person.
          </p>
        </div>

        {/* Leadership — 2 large portrait cards */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {leaders.map((leader, i) => (
            <motion.div
              key={i}
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#F7F5EE] rounded-2xl overflow-hidden shadow-sm group"
            >
              {/* Large portrait */}
              <div className="w-full h-[380px] sm:h-[420px] lg:h-[460px] overflow-hidden relative">
                <img
                  src={leader.img}
                  alt={`${leader.name} - ${leader.role}`}
                  className={`w-full h-full object-cover ${leader.imgPosition} transition-transform duration-700 group-hover:scale-105`}
                  loading="lazy"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#102C21]/80 via-transparent to-transparent" />
                {/* Badge on image */}
                <div className="absolute bottom-4 left-4">
                  <span className="inline-block px-3 py-1 bg-[#C8F45A] text-[#102C21] text-[10px] font-black uppercase tracking-widest rounded mb-2">
                    {leader.badge}
                  </span>
                </div>
              </div>
              {/* Info below */}
              <div className="p-6 space-y-2">
                <h3 className="font-[Manrope] font-black text-2xl text-[#102C21]">{leader.name}</h3>
                <p className="text-[14px] text-[#102C21]/60 leading-relaxed">{leader.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Ground team grid */}
        <div>
          <h3 className="font-[Manrope] font-bold text-xl text-[#102C21] mb-6 opacity-60 uppercase tracking-wider text-[14px]">
            Ground Execution Team
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {members.map((m, i) => (
              <motion.div
                key={i}
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="bg-[#F7F5EE] rounded-2xl overflow-hidden shadow-sm group"
              >
                <div className="w-full h-52 overflow-hidden">
                  <img
                    src={m.img}
                    alt={m.name}
                    className={`w-full h-full object-cover ${m.imgPosition} transition-transform duration-500 group-hover:scale-105`}
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <span className="text-[9px] font-black uppercase tracking-widest text-[#8A5A36] block mb-0.5">
                    {m.role}
                  </span>
                  <h4 className="font-[Manrope] font-bold text-[16px] text-[#102C21] mb-1">{m.name}</h4>
                  <p className="text-[12px] text-[#102C21]/50 leading-relaxed">{m.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
