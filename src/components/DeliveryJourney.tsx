import { useRef, useState, useEffect } from 'react'
import { useReducedMotion } from 'motion/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    num: '01',
    stage: 'Instant Confirmation',
    time: '≤ 60 seconds',
    icon: 'touch_app',
    title: 'Browse & One-Tap Order',
    subtitle: 'Khallikote Main Server Node',
    metricLabel: 'Elapsed Time',
    metricVal: '≤ 60 seconds',
    desc: 'Designed with intuitive Odia and English vernacular tags. Customers add fresh essentials without heavy digital bloat, completing orders in under a minute with real-time stock sync.',
  },
  {
    num: '02',
    stage: '4-Min Pack Window',
    time: 'Automated Shelving',
    icon: 'inventory_2',
    title: 'Smart Dark Store Pod Fulfillment',
    subtitle: 'Khallikote Mini-Pod Rack 04',
    metricLabel: 'Packing SLA',
    metricVal: '4 Minutes Max',
    desc: 'Our micro-pod in Khallikote operates with zoned temperature storage for local dairy and crisp veggies. Pickers use handheld scanners to bag items into unbleached kraft carriers within 240 seconds.',
  },
  {
    num: '03',
    stage: 'Hyperlocal Transit',
    time: 'Local Road Mastery',
    icon: 'two_wheeler',
    title: 'Lightning Last-Mile Rider Dispatch',
    subtitle: 'Navigating High School Lane',
    metricLabel: 'Last-Mile Radius',
    metricVal: '1.8 km to ward',
    desc: 'Local delivery champions who understand Khallikote\'s specific lanes, temple landmarks, and rural approach roads take over. No wandering, no endless verification phone calls.',
  },
  {
    num: '04',
    stage: 'Measured Velocity',
    time: 'Guaranteed Fresh',
    icon: 'verified',
    title: 'Smile Delivered at Your Doorstep',
    subtitle: 'UPI QR or Cash Finalized',
    metricLabel: 'Drop Assurance',
    metricVal: '100% Fresh',
    desc: 'Fresh produce arrives cool and undamaged. Inspect your goods immediately. Pay securely via instant UPI QR or paper rupee notes, with our 100% zero-hassle fresh replacement promise.',
  },
]

export default function DeliveryJourney() {
  const [activeStep, setActiveStep] = useState(0)
  const shouldReduceMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement[]>([])

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current) return

    const isDesktop = window.matchMedia('(min-width: 1024px)').matches
    if (!isDesktop) return

    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, i) => {
        if (!card) return
        ScrollTrigger.create({
          trigger: card,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => setActiveStep(i),
          onEnterBack: () => setActiveStep(i),
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [shouldReduceMotion])

  const step = steps[activeStep]

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="w-full bg-[#102C21] text-[#F7F5EE] py-20 relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-14">
        {/* Header */}
        <div className="max-w-2xl">
          <span className="text-[11px] font-black uppercase tracking-widest text-[#C8F45A] block mb-2">
            Execution Architecture
          </span>
          <h2 className="font-[Manrope] font-black text-4xl sm:text-5xl text-[#F7F5EE] leading-[1.1] tracking-[-0.025em] mb-3">
            Hyperlocal Precision —<br className="hidden sm:block" /> How 30-Min Delivery Works
          </h2>
          <p className="text-[16px] text-[#ECEAE2]/60 leading-relaxed">
            Engineered specifically for semi-urban density, unpaved rural arterial routes, and zero-compromise product freshness.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Sticky status panel */}
          <div ref={stickyRef} className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
            <div className="bg-[#0a1f17] rounded-2xl p-6 shadow-xl border border-[#F7F5EE]/5">
              <div className="flex items-center justify-between pb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#C8F45A] animate-pulse"></span>
                  <span className="text-[11px] font-black uppercase tracking-widest text-[#C8F45A]">
                    Fulfillment Radar Active
                  </span>
                </div>
                <span className="bg-[#F7F5EE]/5 text-[#ECEAE2]/60 text-[11px] font-bold px-2 py-0.5 rounded">
                  Stage {String(activeStep + 1).padStart(2, '0')} / 04
                </span>
              </div>

              {/* Status graphic */}
              <div className="w-full h-56 rounded-xl bg-[#102C21] p-4 flex flex-col justify-between border border-[#F7F5EE]/5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-[#ECEAE2]/40 uppercase">{step.metricLabel}</span>
                  <span className="font-[Manrope] font-black text-lg text-[#C8F45A]">{step.metricVal}</span>
                </div>
                <div className="flex items-center justify-center my-auto">
                  <div className="text-center space-y-2">
                    <div className="w-16 h-16 rounded-full bg-[#0a1f17] flex items-center justify-center mx-auto text-[#C8F45A] border border-[#C8F45A]/20">
                      <span className="material-symbols-outlined text-[30px]">{step.icon}</span>
                    </div>
                    <span className="font-[Manrope] font-bold text-[14px] text-[#F7F5EE] block">{step.title}</span>
                    <span className="text-[11px] text-[#ECEAE2]/40 block">{step.subtitle}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#ECEAE2]/30">POD LOCATION</span>
                  <span className="text-[10px] font-bold tracking-wider text-[#C8F45A]">GANJAM CENTRAL</span>
                </div>
              </div>

              {/* Step buttons */}
              <div className="pt-4 grid grid-cols-4 gap-2">
                {steps.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveStep(i)}
                    className={`py-2 text-[13px] font-black rounded-lg transition-all ${
                      activeStep === i
                        ? 'bg-[#C8F45A] text-[#102C21]'
                        : 'bg-[#F7F5EE]/5 text-[#ECEAE2]/40 hover:text-[#F7F5EE]'
                    }`}
                  >
                    {s.num}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Scrolling step cards */}
          <div className="lg:col-span-7 space-y-5 relative pl-6 lg:pl-10">
            {/* Spine line */}
            <div className="absolute left-0 top-6 bottom-6 w-0.5 bg-[#F7F5EE]/10" />

            {steps.map((s, i) => (
              <div
                key={i}
                ref={(el) => { if (el) cardsRef.current[i] = el }}
                onClick={() => setActiveStep(i)}
                className={`p-6 rounded-2xl relative transition-all duration-400 cursor-pointer ${
                  activeStep === i
                    ? 'bg-[#0a1f17] border border-[#C8F45A]/20 shadow-lg shadow-[#C8F45A]/5'
                    : 'bg-[#F7F5EE]/3 border border-[#F7F5EE]/5 hover:bg-[#F7F5EE]/5'
                }`}
              >
                {/* Timeline dot */}
                <div
                  className={`absolute -left-[25px] top-6 w-3 h-3 rounded-full border-2 transition-all ${
                    activeStep === i
                      ? 'bg-[#C8F45A] border-[#C8F45A]'
                      : 'bg-transparent border-[#F7F5EE]/20'
                  }`}
                />
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[11px] font-black uppercase tracking-widest ${
                    activeStep === i ? 'text-[#C8F45A]' : 'text-[#ECEAE2]/30'
                  }`}>
                    Stage {s.num} • {s.stage}
                  </span>
                  <span className="text-[11px] text-[#ECEAE2]/30">{s.time}</span>
                </div>
                <h3 className="font-[Manrope] font-bold text-xl text-[#F7F5EE] mb-2">{s.title}</h3>
                <p className="text-[14px] text-[#ECEAE2]/50 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
