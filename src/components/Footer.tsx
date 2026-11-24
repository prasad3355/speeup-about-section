export default function Footer() {
  return (
    <footer className="w-full bg-[#102C21] text-[#F7F5EE] py-16 border-t border-white/10">
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-12">
          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col justify-between pr-0 lg:pr-8 space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="font-[Manrope] font-extrabold text-2xl sm:text-3xl text-[#F7F5EE] tracking-tight flex items-center">
                  Speeup
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#C8F45A] ml-1"></span>
                </span>
              </div>
              <p className="text-[14px] text-[#ECEAE2]/80 max-w-sm leading-relaxed">
                Hyperlocal quick-commerce born in Khallikote, Odisha. Direct origin harvest, artisanal pantry staples, delivered with measured velocity.
              </p>
            </div>
            <div className="pt-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#C8F45A] bg-[#00160e] px-3 py-1 rounded inline-block border border-white/5">
                Khallikote Hyperlocal Node
              </span>
            </div>
          </div>

          {/* Provenance & HQ */}
          <div className="md:col-span-4 space-y-3">
            <span className="text-[12px] font-bold text-[#ECEAE2]/60 uppercase tracking-wider block">
              Verified Provenance & HQ
            </span>
            <div className="space-y-2 text-[14px] text-[#ECEAE2]/80">
              <div className="flex items-start gap-2">
                <span className="material-symbols-outlined text-[18px] text-[#C8F45A] shrink-0 mt-0.5">
                  pin_drop
                </span>
                <span>Khallikote HQ, Ganjam District, Odisha 761030</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-[#C8F45A] shrink-0">
                  mail
                </span>
                <a className="hover:text-[#C8F45A] transition-colors" href="mailto:speeup18@gmail.com">
                  speeup18@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-[#C8F45A] shrink-0">
                  call
                </span>
                <a className="hover:text-[#C8F45A] transition-colors" href="tel:+917846940429">
                  +91 7846940429
                </a>
              </div>
            </div>
          </div>

          {/* Dispatches & Channels */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-[12px] font-bold text-[#ECEAE2]/60 uppercase tracking-wider block">
              Dispatches & Channels
            </span>
            <div className="flex flex-col gap-2">
              <a
                className="text-[14px] text-[#ECEAE2]/80 hover:text-[#C8F45A] transition-colors flex items-center justify-between py-1"
                href="https://www.instagram.com"
                rel="noopener noreferrer"
                target="_blank"
              >
                <span>Instagram Dispatch</span>
                <span className="material-symbols-outlined text-[16px]">north_east</span>
              </a>
              <a
                className="text-[14px] text-[#ECEAE2]/80 hover:text-[#C8F45A] transition-colors flex items-center justify-between py-1"
                href="https://www.youtube.com"
                rel="noopener noreferrer"
                target="_blank"
              >
                <span>YouTube Field Logs</span>
                <span className="material-symbols-outlined text-[16px]">north_east</span>
              </a>
              <a
                className="text-[14px] text-[#C8F45A] hover:text-[#aeda40] transition-colors flex items-center justify-between py-1 font-semibold"
                href="https://play.google.com"
                rel="noopener noreferrer"
                target="_blank"
              >
                <span>Google Play Release</span>
                <span className="material-symbols-outlined text-[16px]">download</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#ECEAE2]/60">
          <p>© 2025 Speeup Technologies Pvt. Ltd. All rights reserved. Khallikote, Odisha.</p>
          <div className="flex items-center gap-2">
            <span>Fast, Fresh, Local</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8F45A]"></span>
            <span>Khallikote Central</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
