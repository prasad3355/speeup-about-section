export default function Footer() {
  return (
    <footer className="w-full bg-[#102C21] text-[#F7F5EE] py-16 border-t border-[#F7F5EE]/5">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12">
          {/* Brand */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-2">
              <span className="font-[Manrope] font-black text-3xl text-[#F7F5EE] flex items-center tracking-tight">
                Speeup<span className="inline-block w-2.5 h-2.5 rounded-full bg-[#C8F45A] ml-1"></span>
              </span>
            </div>
            <p className="text-[14px] text-[#ECEAE2]/50 max-w-sm leading-relaxed">
              Hyperlocal quick-commerce born in Khallikote, Odisha. Direct origin harvest, artisanal pantry staples, delivered with measured velocity.
            </p>
            <span className="inline-block text-[10px] font-black uppercase tracking-widest text-[#C8F45A] bg-[#F7F5EE]/5 px-3 py-1.5 rounded border border-[#C8F45A]/20">
              Engineered for Bharat Tier-3
            </span>
          </div>

          {/* Contact */}
          <div className="md:col-span-4 space-y-4">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#ECEAE2]/40 block">
              Verified Provenance & HQ
            </span>
            <div className="space-y-3 text-[13px] text-[#ECEAE2]/50">
              <div className="flex items-start gap-2">
                <span className="material-symbols-outlined text-[18px] text-[#C8F45A]">pin_drop</span>
                <span>Khallikote HQ, Ganjam District, Odisha 761030</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-[#C8F45A]">mail</span>
                <a href="mailto:speeup18@gmail.com" className="hover:text-[#F7F5EE] transition-colors">
                  speeup18@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-[#C8F45A]">call</span>
                <a href="tel:+917846940429" className="hover:text-[#F7F5EE] transition-colors">
                  +91 7846940429
                </a>
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="md:col-span-3 space-y-4">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#ECEAE2]/40 block">
              Dispatches & Channels
            </span>
            <div className="flex flex-col gap-3">
              {[
                { label: 'Instagram Dispatch', href: '#' },
                { label: 'YouTube Field Logs', href: '#' },
                { label: 'Google Play Release', href: 'https://play.google.com', external: true },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="text-[13px] font-semibold text-[#ECEAE2]/40 hover:text-[#F7F5EE] flex items-center justify-between transition-colors group"
                >
                  <span>{link.label}</span>
                  <span className="material-symbols-outlined text-[16px] opacity-50 group-hover:opacity-100 transition-opacity">
                    {link.external ? 'download' : 'north_east'}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-[#F7F5EE]/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[12px] text-[#ECEAE2]/30">
            © 2025 Speeup Technologies Pvt. Ltd. All rights reserved. Khallikote, Odisha.
          </p>
          <div className="flex items-center gap-4 text-[11px] font-bold text-[#ECEAE2]/20">
            <span>DEV HANDOFF ACTIVE</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8F45A]"></span>
            <span>RELEASE 1.0.4 - OD-KH</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
