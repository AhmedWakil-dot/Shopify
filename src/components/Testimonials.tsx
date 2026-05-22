import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  return (
    <section className="py-20 sm:py-28 bg-[#fdfcf8] border-b border-[#d1d9cf]/40 text-left relative overflow-hidden">
      <div className="absolute inset-0 bg-radial-to-t from-[#f0f2ea]/20 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Text */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-[#4a5d4a] font-bold">PARTNER SUCCESS</span>
          <h2 className="serif text-3xl sm:text-4xl font-bold text-[#1a241a] tracking-tight">
            Trusted by Leading UK Establishments
          </h2>
          <div className="w-16 h-1 bg-[#4a5d4a] mx-auto rounded-full mt-2" />
          <p className="text-[#5a6b5a] text-sm sm:text-base leading-relaxed">
            From premier 24-hour physical fitness complexes to modern metropolitan corporate tech parks, EcoVending drives exceptional customer experiences and passive revenues.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-white border border-[#d1d9cf] rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-[#4a5d4a]/50 transition-all duration-300 relative group shadow-xs hover:shadow-md"
            >
              {/* Stars Row */}
              <div className="flex items-center space-x-1 text-[#7c9070] mb-5">
                {[...Array(t.rating)].map((_, i) => (
                  <span key={i} className="text-lg">★</span>
                ))}
              </div>

              {/* Quote Block */}
              <blockquote className="text-[#1a241a] text-xs sm:text-sm leading-relaxed mb-6 italic shrink-0 font-medium">
                "{t.quote}"
              </blockquote>

              {/* Author Row */}
              <div className="pt-5 border-t border-[#d1d9cf]/60 flex items-center justify-between">
                <div className="flex items-center space-x-3 text-left">
                  {t.avatar && (
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-10 h-10 rounded-full object-cover border border-[#d1d9cf] shrink-0"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  <div>
                    <p className="text-xs font-bold text-[#1a241a]">{t.name}</p>
                    <p className="text-[10px] text-[#5a6b5a] font-mono tracking-wide mt-0.5">{t.role}</p>
                  </div>
                </div>

                <div className="px-2.5 py-1 bg-[#f0f2ea] rounded-md border border-[#d1d9cf] text-[10px] font-bold text-[#4a5d4a] font-mono shadow-inner tracking-wider">
                  {t.logoText}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Logos banner */}
        <div className="mt-16 flex flex-wrap justify-center items-center gap-10 opacity-30 grayscale hover:grayscale-0 transition-all">
          <span className="text-sm font-bold tracking-widest text-[#4a5d4a] font-mono">FITNESS HUB UK</span>
          <span className="text-sm font-bold tracking-widest text-[#4a5d4a] font-mono">CONCOURSE CAPITAL</span>
          <span className="text-sm font-bold tracking-widest text-[#4a5d4a] font-mono">ECO LODGING CO</span>
          <span className="text-sm font-bold tracking-widest text-[#4a5d4a] font-mono">CITY TRANSIT LDN</span>
        </div>
      </div>
    </section>
  );
}
