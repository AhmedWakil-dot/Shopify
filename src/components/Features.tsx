import { Settings, Shield, Cpu, Activity, BarChart, Server } from 'lucide-react';

export default function Features() {
  const features = [
    {
      title: 'Full Custom Vinyl Wrapping',
      desc: 'Our design department creates custom graphics matching your space’s guidelines. Fully wrap your machines in corporate colors, fitness mottos, or retail aesthetics.',
      icon: Settings,
      stat: '100%'
    },
    {
      title: 'High-Tensile Industrial Security',
      desc: 'Formed from 4.0mm heavy gauge steel plating. Lock sensors confirm secure slot sealing on every transaction, fully discouraging vandalism, theft, or product tampering.',
      icon: Shield,
      stat: '4.0mm'
    },
    {
      title: 'Real-Time Edge Stock Telemetry',
      desc: 'Our wireless cloud backoffice communicates precise inventory metrics. Never make unnecessary visual physical inspections or service drives to machines.',
      icon: Activity,
      stat: '98%+'
    },
    {
      title: 'Smart Energy Consumption',
      desc: 'Engineered with specialized intelligent dormancy modes and advanced LED lighting grids that switch off during inactive, silent evening hours.',
      icon: Cpu,
      stat: '90W'
    },
    {
      title: 'Interactive Sales Accounting',
      desc: 'Provides exhaustive charts on daily, weekly, and monthly transactions. Export directly to CSV or hook into smart APIs to coordinate accounting.',
      icon: BarChart,
      stat: 'API'
    },
    {
      title: 'Cellular eSIM Fallback',
      desc: 'Every machine comes equipped with an internal multi-network cellular eSIM back-up layer. Keeps working smoothly if local router networks disconnect.',
      icon: Server,
      stat: '4G'
    }
  ];

  return (
    <section id="features" className="py-20 sm:py-28 bg-[#f0f2ea] relative border-b border-[#d1d9cf]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Text */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-[#4a5d4a] font-bold">STRESS-FREE LEASING</span>
          <h2 className="serif text-3xl font-bold text-[#1a241a] tracking-tight">
            How Location Leasing Works
          </h2>
          <div className="w-16 h-1 bg-[#4a5d4a] mx-auto rounded-full mt-2" />
          <p className="text-[#5a6b5a] text-sm leading-relaxed">
            We handle delivery, contactless telemetry configuration, and automated restock management. Turn 1m² into pure passive returns.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-white/40 border border-[#d1d9cf]/60 rounded-2xl p-6 hover:border-[#4a5d4a]/40 transition-all hover:translate-y-[-4px] hover:bg-white/70 group relative overflow-hidden"
            >
              {/* Stat tag */}
              <div className="absolute top-0 right-0 p-4 font-mono text-[10px] font-bold text-[#5a6b5a]/60 group-hover:text-[#4a5d4a] transition-colors">
                {feature.stat}
              </div>

              {/* Icon */}
              <div className="bg-[#e9edde] rounded-xl p-3 h-12 w-12 flex items-center justify-center border border-[#d1d9cf]/50 mb-6 group-hover:bg-[#e9edde]/80 group-hover:border-[#4a5d4a]/30 transition-all">
                <feature.icon className="w-6 h-6 text-[#4a5d4a]" />
              </div>

              {/* Text */}
              <h3 className="serif text-lg font-bold text-[#1a241a] group-hover:text-[#4a5d4a] transition-colors">
                {feature.title}
              </h3>
              <p className="text-[#5a6b5a] text-xs sm:text-sm mt-3 leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Placement Sectors Stock Showcase Row */}
        <div className="mt-20 space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-[#4a5d4a] font-bold">PRIME SPACES WANTED</span>
            <h3 className="serif text-2xl sm:text-3xl font-bold text-[#1a241a]">Target Locations We Rent</h3>
            <p className="text-[#5a6b5a] text-sm">We rent 1–2m² floor plots. Earn steady monthly rental payments for hosting our cashless smart vending lockers.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                title: "Fitness & Gym Lobbies",
                img: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=600&auto=format&fit=crop",
                products: "Whey blends, energy pods, gym gear, and sports hydration.",
                tagline: "Active Spaces"
              },
              {
                title: "Office Co-Working Hubs",
                img: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=600&auto=format&fit=crop",
                products: "Smart charge kits, cords, organic fuel snacks, and hot drip cups.",
                tagline: "Tech Lobbies"
              },
              {
                title: "Hotels & Lodging Halls",
                img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=600&auto=format&fit=crop",
                products: "Premium travel supplies, dental kits, sleep aids, and snacks.",
                tagline: "Elevator Halls"
              }
            ].map((sector, index) => (
              <div key={index} className="bg-white border border-[#d1d9cf] rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all group">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={sector.img}
                    alt={sector.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  <span className="absolute bottom-3 left-3 bg-[#e9edde] text-[#4a5d4a] text-[9px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider font-mono">
                    {sector.tagline}
                  </span>
                </div>
                <div className="p-5 text-left space-y-2">
                  <h4 className="serif text-base font-bold text-[#1a241a]">{sector.title}</h4>
                  <p className="text-xs text-[#5a6b5a] leading-relaxed">
                    <strong className="text-[#4a5d4a] font-mono uppercase tracking-wide text-[9px] block mb-0.5">What We Stock:</strong>
                    {sector.products}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Value badges banner */}
        <div className="mt-16 bg-[#e9edde] rounded-2xl p-8 border border-[#d1d9cf] flex flex-wrap justify-around items-center gap-6">
          <div className="flex items-center space-x-3">
            <span className="text-[#4a5d4a] font-bold text-2xl">✓</span>
            <span className="text-[#1a241a] text-sm font-semibold">UK Parts Supply</span>
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-[#4a5d4a] font-bold text-2xl">✓</span>
            <span className="text-[#1a241a] text-sm font-semibold">Free Site Survey Planning</span>
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-[#4a5d4a] font-bold text-2xl">✓</span>
            <span className="text-[#1a241a] text-sm font-semibold">CE & RoHS Certified Hardware</span>
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-[#4a5d4a] font-bold text-2xl">✓</span>
            <span className="text-[#1a241a] text-sm font-semibold">Full API Client Webhooks</span>
          </div>
        </div>
      </div>
    </section>
  );
}
