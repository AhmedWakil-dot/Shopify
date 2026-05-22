import { Leaf, Shield, Cpu, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Hero({ onScrollToSection }: HeroProps) {
  return (
    <section id="hero" className="relative min-h-screen bg-[#fdfcf8] flex items-center pt-24 overflow-hidden">
      {/* Dynamic Ambient Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1517502884422-41eaaced0168?q=80&w=1600&auto=format&fit=crop"
          alt="State of the art automated retail lounge"
          className="w-full h-full object-cover opacity-[0.11] scale-105 select-none"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#fdfcf8] via-[#fdfcf8]/90 to-transparent" />
        <div className="absolute inset-0 bg-radial-to-r from-[#e9edde]/30 via-transparent to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Main Copy */}
          <div className="lg:col-span-7 space-y-8 text-left">
            {/* Eco Pledge Pill */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-[#e9edde] border border-[#d1d9cf] rounded-full">
              <Leaf className="w-4 h-4 text-[#4a5d4a] animate-pulse" />
              <span className="text-xs font-semibold tracking-wide text-[#4a5d4a] uppercase">
                Carbon Neutral Automated Retail • UK Manufactured
              </span>
            </div>

            {/* Display Typography Heading */}
            <h1 className="serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#1a241a] leading-tight">
              We Rent Floor Space <br/>
              <span className="italic text-[#7c9070] font-normal">
                For Smart Vending
              </span>
            </h1>

            <p className="text-base text-[#5a6b5a] max-w-xl leading-relaxed">
              Earn reliable passive income. We rent 1–2m² of spare floor space to place smart lockers, or we lease fully cashless smart machines directly to you.
            </p>

            {/* Stats row inside hero */}
            <div className="grid grid-cols-3 gap-4 py-4 border-y border-[#d1d9cf]/60 max-w-xl">
              <div>
                <p className="text-2xl sm:text-3xl font-bold serif text-[#1a241a]">2.4k+</p>
                <p className="text-xs text-[#5a6b5a] font-mono mt-1 uppercase tracking-wider">Machines Active</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold serif text-[#4a5d4a]">99.8%</p>
                <p className="text-xs text-[#5a6b5a] font-mono mt-1 uppercase tracking-wider">Hardware Uptime</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold serif text-[#1a241a]">£4.2M+</p>
                <p className="text-xs text-[#5a6b5a] font-mono mt-1 uppercase tracking-wider">Sales Processed</p>
              </div>
            </div>

            {/* Click CTA Triggers */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={() => onScrollToSection('contact')}
                className="px-8 py-4 bg-[#4a5d4a] hover:bg-[#3c4a3c] text-[#fdfcf8] font-semibold rounded-xl shadow-md shadow-[#4a5d4a]/10 flex items-center justify-center space-x-2 transition-all hover:translate-y-[-2px] cursor-pointer"
              >
                <span>Rent Your Space to Us</span>
                <ArrowRight className="w-5 h-5 text-[#fdfcf8]" />
              </button>

              <button
                onClick={() => onScrollToSection('catalog')}
                className="px-8 py-4 bg-transparent hover:bg-[#e9edde]/50 text-[#4a5d4a] font-semibold rounded-xl border-2 border-[#d1d9cf] flex items-center justify-center space-x-2 transition-all hover:translate-y-[-2px] cursor-pointer"
              >
                <span>Lease a Smart Locker</span>
              </button>
            </div>
          </div>

          {/* Side Glassmorphic Spec Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md bg-white/60 backdrop-blur-md border border-[#d1d9cf] rounded-2xl p-6 sm:p-8 shadow-md relative overflow-hidden flex flex-col animate-fade-in">
              <div className="absolute top-4 right-4 z-10">
                <span className="w-2.5 h-2.5 rounded-full bg-[#7c9070] animate-ping inline-block" />
              </div>

              {/* Placement Stock Showcase */}
              <div className="relative h-48 w-full rounded-xl overflow-hidden mb-6 border border-[#d1d9cf]/80 shadow-xs group shrink-0">
                <img
                  src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=650&auto=format&fit=crop"
                  alt="Modern athletic health club lounge with EcoVending smart locker placement"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <span className="absolute bottom-3 left-3 bg-[#e9edde] text-[#4a5d4a] text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider font-mono shadow-xs">
                  Active fitness lounge placement
                </span>
              </div>

              <h3 className="serif text-lg font-bold text-[#1a241a] mb-5 flex items-center space-x-2">
                <Cpu className="w-5 h-5 text-[#4a5d4a]" />
                <span>The Smart Locker Standard</span>
              </h3>

              <div className="space-y-5">
                {[
                  {
                    title: 'Widescreen Interaction',
                    desc: 'Fully customized, high-brightness touchscreen interface displaying item details, stock updates, and checkout flow.',
                    icon: Cpu
                  },
                  {
                    title: '90W High Efficiency',
                    desc: 'Low eco wattage rating with intelligent dormant sleep mode when no sensory movement occurs.',
                    icon: Leaf
                  },
                  {
                    title: 'Bank-Grade Physical Hull',
                    desc: 'Constructed with double reinforced SPCC structural carbon steel and dual security laminate safety glass panes.',
                    icon: Shield
                  }
                ].map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="bg-[#e9edde] rounded-xl p-2.5 h-10 w-10 flex items-center justify-center border border-[#d1d9cf]/40 shrink-0">
                      <item.icon className="w-5 h-5 text-[#4a5d4a]" />
                    </div>
                    <div className="text-left">
                      <h4 className="text-sm font-semibold text-[#1a241a]">{item.title}</h4>
                      <p className="text-xs text-[#5a6b5a] mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Trust Banner */}
              <div className="mt-8 pt-6 border-t border-[#d1d9cf]/40 flex items-center justify-between text-[11px] text-[#5a6b5a] font-mono">
                <span>CERTIFICATIONS:</span>
                <span className="text-[#1a241a] font-medium">CE • UKCA • RoHS • WEEE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
