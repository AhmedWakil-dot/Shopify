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
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-[#4a5d4a] font-bold">ENGINEERING EXCELLENCE</span>
          <h2 className="serif text-3xl sm:text-4xl font-bold text-[#1a241a] tracking-tight">
            Designed for Reliability, Built for Cashless Operations
          </h2>
          <div className="w-16 h-1 bg-[#4a5d4a] mx-auto rounded-full mt-2" />
          <p className="text-[#5a6b5a] text-sm sm:text-base leading-relaxed">
            Every EcoVending machine is built with precision, fusing state-of-the-art secure mechanical lockers with highly intuitive touch interfaces and 4G cloud operations.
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
