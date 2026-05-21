import { useState } from 'react';
import { PRODUCTS } from '../data';
import { Coins, TrendingUp, HelpCircle, Activity } from 'lucide-react';

export default function Calculator() {
  const [selectedMachineId, setSelectedMachineId] = useState<string>('eco-60');
  const [dailyFootfall, setDailyFootfall] = useState<number>(800);
  const [conversionRate, setConversionRate] = useState<number>(2.5); // percentage
  const [averageItemPrice, setAverageItemPrice] = useState<number>(8); // GBP
  const [margin, setMargin] = useState<number>(60); // profit margin percent

  const selectedMachine = PRODUCTS.find((p) => p.id === selectedMachineId) || PRODUCTS[1];

  // Mathematical calculations
  const dailyTransactions = (dailyFootfall * (conversionRate / 100));
  const dailyRevenue = dailyTransactions * averageItemPrice;
  const dailyProfit = dailyRevenue * (margin / 100);

  const monthlyRevenue = dailyRevenue * 30;
  const monthlyProfit = dailyProfit * 30;
  const annualProfit = monthlyProfit * 12;

  // Months to Break Even
  const monthsToBreakEven = selectedMachine.basePrice / (monthlyProfit > 0 ? monthlyProfit : 1);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <section id="calculator" className="py-20 sm:py-28 bg-[#f0f2ea] border-b border-[#d1d9cf]/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Typography */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-[#4a5d4a] font-bold">FINANCIAL MODELING</span>
          <h2 className="serif text-3xl sm:text-4xl font-bold text-[#1a241a] tracking-tight">
            Calculate Your Vending Profit & ROI
          </h2>
          <div className="w-16 h-1 bg-[#4a5d4a] mx-auto rounded-full mt-2" />
          <p className="text-[#5a6b5a] text-sm sm:text-base leading-relaxed">
            Drag the sliders to estimate how many sales your location can trigger, your expected net business margins, and when you can pay back the machine capital.
          </p>
        </div>

        {/* Calculator Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 max-w-6xl mx-auto">
          {/* Controls Form Frame (7 cols) */}
          <div className="lg:col-span-7 bg-white/60 border border-[#d1d9cf] rounded-2xl p-6 sm:p-8 space-y-6 text-left shadow-sm">
            <h3 className="serif text-lg font-bold text-[#1a241a] mb-4">1. Model Your Daily Demographics</h3>

            {/* Selector: Choose machine */}
            <div>
              <label className="text-xs font-bold text-[#5a6b5a] uppercase tracking-wider block mb-2 font-mono">
                Select Base Machine Cost model
              </label>
              <div className="grid grid-cols-2 gap-2">
                {PRODUCTS.map((machine) => (
                  <button
                    key={machine.id}
                    onClick={() => setSelectedMachineId(machine.id)}
                    className={`p-3 text-xs rounded-xl border flex flex-col items-start transition cursor-pointer select-none text-left ${
                      selectedMachineId === machine.id
                        ? 'bg-[#e9edde] border-[#4a5d4a] text-[#4a5d4a] ring-1 ring-[#4a5d4a]'
                        : 'bg-[#fdfcf8] border-[#d1d9cf] text-[#5a6b5a] hover:border-[#4a5d4a]/40'
                    }`}
                  >
                    <span className="font-bold">{machine.name}</span>
                    <span className="text-[10px] text-[#5a6b5a] mt-1 font-mono">
                      Cost: {formatCurrency(machine.basePrice)}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Slider 1: Footfall */}
            <div className="space-y-2">
              <div className="flex justify-between items-baseline">
                <span className="text-xs font-bold text-[#5a6b5a] uppercase font-mono">Daily Passerby Footfall</span>
                <span className="text-lg font-bold text-[#4a5d4a]">{dailyFootfall.toLocaleString()} visitors</span>
              </div>
              <input
                type="range"
                min="100"
                max="5000"
                step="50"
                value={dailyFootfall}
                onChange={(e) => setDailyFootfall(Number(e.target.value))}
                className="w-full accent-[#4a5d4a] bg-[#e9edde] h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-[#5a6b5a] uppercase font-mono">
                <span>100 visitors</span>
                <span>5,000 visitors</span>
              </div>
            </div>

            {/* Slider 2: Conversion rate */}
            <div className="space-y-2">
              <div className="flex justify-between items-baseline">
                <span className="text-xs font-bold text-[#5a6b5a] uppercase font-mono">Purchase Conversion Rate</span>
                <span className="text-lg font-bold text-[#4a5d4a]">{conversionRate.toFixed(1)}%</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="12.0"
                step="0.5"
                value={conversionRate}
                onChange={(e) => setConversionRate(Number(e.target.value))}
                className="w-full accent-[#4a5d4a] bg-[#e9edde] h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-[#5a6b5a] uppercase font-mono border-t border-transparent">
                <span>0.5% (Very low)</span>
                <span>Best Gyms: 5%-8%</span>
                <span>12.0% (High)</span>
              </div>
            </div>

            {/* Slider 3: Average price */}
            <div className="space-y-2">
              <div className="flex justify-between items-baseline">
                <span className="text-xs font-bold text-[#5a6b5a] uppercase font-mono">Average Item Retail Price</span>
                <span className="text-lg font-bold text-[#4a5d4a]">{formatCurrency(averageItemPrice)}</span>
              </div>
              <input
                type="range"
                min="1"
                max="50"
                step="1"
                value={averageItemPrice}
                onChange={(e) => setAverageItemPrice(Number(e.target.value))}
                className="w-full accent-[#4a5d4a] bg-[#e9edde] h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-[#5a6b5a] uppercase font-mono">
                <span>£1.00</span>
                <span>£50.00</span>
              </div>
            </div>

            {/* Slider 4: Profit Margin */}
            <div className="space-y-2">
              <div className="flex justify-between items-baseline">
                <span className="text-xs font-bold text-[#5a6b5a] uppercase font-mono">Average Product Profit Margin</span>
                <span className="text-lg font-bold text-[#4a5d4a]">{margin}% margin</span>
              </div>
              <input
                type="range"
                min="20"
                max="90"
                step="5"
                value={margin}
                onChange={(e) => setMargin(Number(e.target.value))}
                className="w-full accent-[#4a5d4a] bg-[#e9edde] h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-[#5a6b5a] uppercase font-mono">
                <span>20% (Low Margin)</span>
                <span>90% (e.g. Vapes / Electronics)</span>
              </div>
            </div>
          </div>

          {/* Results Block (5 cols) */}
          <div className="lg:col-span-5 bg-white border border-[#d1d9cf] shadow-md rounded-2xl p-6 sm:p-8 flex flex-col justify-between text-left">
            <div>
              <h3 className="serif text-lg font-bold text-[#1a241a] mb-6 flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-[#4a5d4a]" />
                <span>2. Projected Business Yields</span>
              </h3>

              <div className="space-y-5">
                {/* Math values */}
                <div className="flex justify-between py-3 border-b border-[#d1d9cf]/40">
                  <span className="text-xs text-[#5a6b5a]">Products sold daily:</span>
                  <span className="text-sm font-bold text-[#1a241a] font-mono">{dailyTransactions.toFixed(1)} units</span>
                </div>
                <div className="flex justify-between py-3 border-b border-[#d1d9cf]/40">
                  <span className="text-xs text-[#5a6b5a] font-medium">Estimated Daily Net Profit:</span>
                  <span className="text-sm font-bold text-[#4a5d4a] font-mono">{formatCurrency(dailyProfit)}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-[#d1d9cf]/40">
                  <span className="text-xs text-[#5a6b5a]">Monthly Gross Revenue:</span>
                  <span className="text-sm font-bold text-[#1a241a] font-mono">{formatCurrency(monthlyRevenue)}</span>
                </div>

                {/* Primary Profit highlighted box */}
                <div className="p-4 bg-[#e9edde] border border-[#d1d9cf] rounded-xl font-sans mt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase text-[#5a6b5a] font-mono tracking-wider block">Estimated Monthly Net Profit</span>
                      <span className="serif text-2xl sm:text-3xl font-bold text-[#1a241a] leading-none mt-1 inline-block">
                        {formatCurrency(monthlyProfit)}
                      </span>
                    </div>
                    <div className="bg-[#4a5d4a]/10 text-[#4a5d4a] rounded-xl p-2.5">
                      <Coins className="w-5 h-5 text-[#4a5d4a]" />
                    </div>
                  </div>
                </div>

                {/* Return On Investment highlighted box */}
                <div className="p-4 bg-[#f0f2ea] border border-[#d1d9cf] rounded-xl flex items-center justify-between text-xs mt-3">
                  <div>
                    <span className="text-[#5a6b5a] block uppercase font-mono text-[9px] tracking-widest">Breakeven Time on Capital</span>
                    <p className="text-sm text-[#1a241a] font-semibold mt-1">
                      {monthsToBreakEven <= 1 ? (
                        <span className="text-[#4a5d4a] font-bold">Under 30 days!</span>
                      ) : (
                        <span>
                          Approx. <strong className="text-[#1a241a] text-base font-extrabold font-mono">{monthsToBreakEven.toFixed(1)}</strong> months
                        </span>
                      )}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-[#5a6b5a] block uppercase font-mono text-[9px] tracking-widest">Annual Net Return</span>
                    <span className="text-sm text-[#4a5d4a] font-bold font-mono inline-block mt-1">
                      +{formatCurrency(annualProfit)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Advisory disclaimer */}
            <div className="border-t border-[#d1d9cf]/40 pt-6 mt-6 flex gap-3 text-[10px] text-[#5a6b5a] leading-normal">
              <HelpCircle className="w-4 h-4 text-[#7c9070] shrink-0 mt-0.5" />
              <span>
                Calculations are indicative based on typical automated locker demographics in the United Kingdom and do not include product costs, electricity, local location rent cuts, or VAT.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
