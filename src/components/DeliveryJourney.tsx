import { useRef, useState, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface DeliveryStep {
  num: string
  stage: string
  time: string
  icon: string
  title: string
  subtitle: string
  metricLabel: string
  metricVal: string
  desc: string
}

const steps: DeliveryStep[] = [
  {
    num: '01',
    stage: 'Instant Confirmation',
    time: 'Fast processing',
    icon: 'touch_app',
    title: 'Browse & One-Tap Order',
    subtitle: 'Khallikote Main Server Node',
    metricLabel: 'Elapsed Time',
    metricVal: 'Instant Sync',
    desc: 'Designed with intuitive Odia and English vernacular tags. Customers add fresh essentials without heavy digital bloat, completing orders quickly with real-time inventory updates.',
  },
  {
    num: '02',
    stage: 'Quick Pack Window',
    time: 'Automated Shelving',
    icon: 'inventory_2',
    title: 'Smart Dark Store Pod Fulfillment',
    subtitle: 'Khallikote Mini-Pod Rack 04',
    metricLabel: 'Packing Window',
    metricVal: 'Direct From Racks',
    desc: 'Our micro-pod in Khallikote operates with zoned temperature storage for local dairy and crisp veggies. Pickers use handheld scanners to pack items into unbleached kraft carriers efficiently.',
  },
  {
    num: '03',
    stage: 'Hyperlocal Transit',
    time: 'Local Road Mastery',
    icon: 'two_wheeler',
    title: 'Lightning Last-Mile Rider Dispatch',
    subtitle: 'Navigating High School Lane',
    metricLabel: 'Transit Radius',
    metricVal: '1.8 km to ward',
    desc: 'Local delivery champions who understand Khallikote\'s specific lanes, temple landmarks, and rural approach roads take over. No wandering, no endless verification phone calls.',
  },
  {
    num: '04',
    stage: 'Measured Velocity',
    time: 'Freshness Checked',
    icon: 'verified',
    title: 'Smile Delivered at Your Doorstep',
    subtitle: 'UPI QR or Cash Finalized',
    metricLabel: 'Drop Care',
    metricVal: 'Fresh & Inspected',
    desc: 'Fresh produce arrives cool and undamaged. Inspect your goods immediately. Pay securely via instant UPI QR or paper rupee notes, with full support from our local Khallikote team.',
  },
]

export default function DeliveryJourney() {
  const [activeStep, setActiveStep] = useState(0)
  const shouldReduceMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current) return

    const isDesktop = window.matchMedia('(min-width: 1024px)').matches
    if (!isDesktop) return

    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, i) => {
        if (!card) return
        ScrollTrigger.create({
          trigger: card,
          start: 'top 60%',
          end: 'bottom 60%',
          onEnter: () => setActiveStep(i),
          onEnterBack: () => setActiveStep(i),
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [shouldReduceMotion])

  const step = steps[activeStep]

  const handleStepClick = (index: number) => {
    setActiveStep(index)
    const targetCard = cardsRef.current[index]
    if (targetCard) {
      targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="w-full bg-[#102C21] text-[#F7F5EE] py-16 sm:py-20 relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 space-y-12">
        {/* Section Header */}
        <div className="max-w-2xl space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#C8F45A] block">
            Execution Architecture
          </span>
          <h2 className="font-[Manrope] font-bold text-3xl sm:text-4xl lg:text-[40px] text-[#F7F5EE] tracking-tight leading-tight">
            Hyperlocal Precision — How Local Delivery Works
          </h2>
          <p className="text-[15px] sm:text-[17px] text-[#ECEAE2]/80 leading-relaxed">
            Engineered specifically for semi-urban density, unpaved rural arterial routes, and zero-compromise product freshness.
          </p>
        </div>

        {/* Split Interactive Stage Sequence */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Sticky Terminal / Radar Status */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
            <div className="bg-[#00160e] rounded-xl p-5 sm:p-6 shadow-xl border border-white/10">
              <div className="flex items-center justify-between pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#C8F45A] animate-pulse"></span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#C8F45A]">
                    Fulfillment Radar Active
                  </span>
                </div>
                <span className="bg-[#102C21] text-[#F7F5EE] text-[11px] font-semibold px-2.5 py-0.5 rounded">
                  Stage {step.num} / 04
                </span>
              </div>

              {/* Dynamic Status Graphic with Masked Reveal Scene Transitions */}
              <div className="w-full h-56 rounded bg-[#102C21] p-4 flex flex-col justify-between relative overflow-hidden border border-white/5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step.num}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12, filter: 'blur(3px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'none' }}
                    exit={shouldReduceMotion ? false : { opacity: 0, y: -12, filter: 'blur(3px)' }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between z-10">
                      <span className="text-[11px] text-[#ECEAE2]/70 uppercase">{step.metricLabel}</span>
                      <span className="font-[Manrope] font-bold text-lg text-[#C8F45A]">{step.metricVal}</span>
                    </div>

                    <div className="flex items-center justify-center my-auto z-10 text-center space-y-1.5">
                      <div>
                        <div className="w-14 h-14 rounded-full bg-[#00160e] flex items-center justify-center mx-auto text-[#C8F45A] shadow-md border border-[#C8F45A]/20 mb-2">
                          <span className="material-symbols-outlined text-[28px]">{step.icon}</span>
                        </div>
                        <span className="font-[Manrope] font-bold text-[15px] text-[#F7F5EE] block">{step.title}</span>
                        <span className="text-[12px] text-[#ECEAE2]/70 block">{step.subtitle}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between z-10 text-[10px] uppercase tracking-wider">
                      <span className="text-[#ECEAE2]/60">POD LOCATION</span>
                      <span className="text-[#C8F45A] font-bold">GANJAM CENTRAL</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Step Trigger Buttons */}
              <div className="pt-3 grid grid-cols-4 gap-2">
                {steps.map((s, index) => (
                  <button
                    key={s.num}
                    onClick={() => handleStepClick(index)}
                    className={`py-2 text-[12px] font-bold rounded transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8F45A] ${
                      activeStep === index
                        ? 'bg-[#C8F45A] text-[#102C21] shadow-sm'
                        : 'bg-[#102C21] text-[#ECEAE2]/70 hover:text-[#F7F5EE] hover:bg-white/5'
                    }`}
                  >
                    {s.num}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Scrolling Cards with Step Trail */}
          <div className="lg:col-span-7 space-y-4 relative pl-5 sm:pl-7">
            {/* Inactive Route spine line */}
            <div className="absolute left-1.5 top-6 bottom-6 w-0.5 bg-white/10" />

            {/* Active Lime Progress Line */}
            <motion.div
              className="absolute left-1.5 top-6 w-0.5 bg-[#C8F45A] shadow-[0_0_8px_#C8F45A] origin-top z-10"
              animate={{
                height: `${(activeStep / (steps.length - 1)) * 86}%`,
              }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.45,
                ease: [0.16, 1, 0.3, 1],
              }}
            />

            {steps.map((s, index) => (
              <div
                key={s.num}
                ref={(el) => { cardsRef.current[index] = el }}
                onClick={() => setActiveStep(index)}
                className={`p-5 sm:p-6 rounded-xl relative transition-all duration-300 cursor-pointer border ${
                  activeStep === index
                    ? 'bg-[#00160e] border-[#C8F45A]/30 shadow-lg'
                    : 'bg-[#00160e]/50 border-white/5 hover:bg-[#00160e]/80'
                }`}
              >
                {/* Dot marker */}
                <div
                  className={`absolute -left-[20px] top-6 w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 z-20 flex items-center justify-center ${
                    activeStep === index
                      ? 'bg-[#C8F45A] border-[#C8F45A] shadow-[0_0_10px_#C8F45A] scale-110'
                      : index < activeStep
                      ? 'bg-[#C8F45A] border-[#C8F45A]'
                      : 'bg-[#102C21] border-white/20'
                  }`}
                >
                  {activeStep === index && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#102C21] animate-ping" />
                  )}
                </div>

                <div className="flex items-center justify-between mb-1">
                  <span
                    className={`text-[11px] uppercase tracking-wider font-bold ${
                      activeStep === index ? 'text-[#C8F45A]' : 'text-[#ECEAE2]/60'
                    }`}
                  >
                    Stage {s.num} • {s.stage}
                  </span>
                  <span className="text-[11px] text-[#ECEAE2]/60">{s.time}</span>
                </div>

                <h3 className="font-[Manrope] font-bold text-lg sm:text-xl text-[#F7F5EE] mt-1">{s.title}</h3>
                <p className="text-[13px] sm:text-[14px] text-[#ECEAE2]/80 mt-2 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
