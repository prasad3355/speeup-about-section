import { motion, useReducedMotion } from 'motion/react'

interface LeadershipMember {
  name: string
  role: string
  badge: string
  bio: string
  img: string
  imgPosition: string
}

interface TeamMember {
  name: string
  role: string
  bio: string
  img: string
  imgPosition: string
}

const leaders: LeadershipMember[] = [
  {
    name: 'Chandan Sahu',
    role: 'Founder & CEO',
    badge: 'Founder & CEO',
    bio: "Leading Speeup's rural quick-commerce network. Oversees strategic partnerships, dark store expansion, and direct farmer linkages across Ganjam.",
    img: '/assets/images/team/founder.png',
    imgPosition: 'object-[center_12%]',
  },
  {
    name: 'Prasad Swain',
    role: 'Chief Technology Officer',
    badge: 'Chief Technology Officer',
    bio: 'Directs proprietary inventory indexing, route routing, and dark store automation systems. Engineered the ultra-lightweight client for low-bandwidth conditions.',
    img: '/assets/images/team/cto.jpg',
    imgPosition: 'object-[center_15%]',
  },
]

// Silu Swain removed per instructions. Remaining team members: Gagan, British, Chinmaya
const groundTeam: TeamMember[] = [
  {
    name: 'Gagan Kochiary',
    role: 'Investor & Manager',
    bio: 'Capital allocation, dark store economics, and regional business growth.',
    img: '/assets/images/team/investor-2.jpg',
    imgPosition: 'object-[center_15%]',
  },
  {
    name: 'British Pradhan',
    role: 'Inventory Management',
    bio: 'Oversees SKU availability, cold-chain standards, and daily fresh stock rotation.',
    img: '/assets/images/team/inventry-manager.png',
    imgPosition: 'object-[center_18%]',
  },
  {
    name: 'Chinmaya',
    role: 'Delivery Executive',
    bio: 'Khallikote route specialist ensuring rapid, safe doorstep dispatch with cold-chain care.',
    img: '/assets/images/team/delivery-executive2.jpeg',
    imgPosition: 'object-[center_15%]',
  },
]

export default function Team() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="team" className="w-full bg-[#ECEAE2] py-16 sm:py-24 scroll-mt-20">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 space-y-12 sm:space-y-16">
        {/* Section Header */}
        <div className="space-y-2 text-center max-w-2xl mx-auto">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#4d6700] block">
            People & Operations
          </span>
          <h2 className="font-[Manrope] font-bold text-3xl sm:text-4xl text-[#102C21] tracking-tight leading-tight">
            Meet the Team Behind Speeup
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#424844] leading-relaxed">
            Driven by speed, powered by purpose in Odisha. Building infrastructure where it matters most.
          </p>
        </div>

        {/* Featured Leadership Row — noticeably smaller (around 240px wide, 4:5 ratio), side-by-side centered */}
        <div className="flex flex-col sm:flex-row justify-center items-stretch gap-6 sm:gap-8 max-w-3xl mx-auto">
          {leaders.map((leader, index) => (
            <motion.div
              key={leader.name}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: index * 0.1 }}
              className="w-full sm:w-[260px] bg-white rounded-2xl overflow-hidden shadow-sm border border-black/8 flex flex-col group hover:shadow-md transition-shadow"
            >
              {/* Compact 4:5 aspect portrait frame (approx 240-260px wide, ~300-325px high) */}
              <div className="w-full h-[300px] sm:h-[320px] aspect-[4/5] overflow-hidden bg-[#E2E0D8] relative shrink-0">
                <img
                  src={leader.img}
                  alt={leader.name}
                  className={`w-full h-full object-cover ${leader.imgPosition} transition-transform duration-600 ease-out group-hover:scale-103`}
                  loading="lazy"
                />
                <div className="absolute top-3 left-3">
                  <span className="inline-block px-2.5 py-0.5 bg-[#102C21]/90 backdrop-blur-xs text-[#C8F45A] font-bold text-[10px] uppercase tracking-wider rounded">
                    {leader.badge}
                  </span>
                </div>
              </div>

              {/* Typography below photo */}
              <div className="p-5 flex flex-col justify-between flex-1 space-y-2 bg-white">
                <div>
                  <h3 className="font-[Manrope] font-bold text-xl text-[#102C21] leading-tight">
                    {leader.name}
                  </h3>
                  <span className="text-[12px] font-semibold text-[#4d6700] uppercase tracking-wider block mt-0.5">
                    {leader.role}
                  </span>
                </div>
                <p className="text-[13px] text-[#424844] leading-relaxed pt-1 border-t border-black/5">
                  {leader.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Ground Execution Team Grid (Gagan, British, Chinmaya) */}
        <div className="space-y-6 max-w-4xl mx-auto pt-4">
          <div className="border-t border-black/10 pt-8 flex items-center justify-between">
            <h3 className="font-[Manrope] font-bold text-xl sm:text-2xl text-[#102C21]">
              Ground Operations & Growth
            </h3>
            <span className="text-[12px] font-semibold text-[#8A5A36] uppercase tracking-wider">
              Khallikote Hub Team
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {groundTeam.map((member, index) => (
              <motion.div
                key={member.name}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.3, delay: index * 0.08 }}
                className="bg-white rounded-xl overflow-hidden shadow-sm border border-black/8 flex flex-col justify-between group hover:shadow-md transition-shadow"
              >
                <div>
                  {/* Stable reserved portrait frame */}
                  <div className="w-full h-48 aspect-[4/3] overflow-hidden bg-[#E2E0D8]">
                    <img
                      src={member.img}
                      alt={member.name}
                      className={`w-full h-full object-cover ${member.imgPosition} transition-transform duration-600 ease-out group-hover:scale-103`}
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4 space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#4d6700] block">
                      {member.role}
                    </span>
                    <h4 className="font-[Manrope] font-bold text-[17px] text-[#102C21]">
                      {member.name}
                    </h4>
                    <p className="text-[12px] text-[#424844] leading-relaxed mt-1">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
