import { Leaf, Mail, Shield, Check } from 'lucide-react';

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Footer({ onScrollToSection }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#f0f2ea] border-t border-[#d1d9cf] pt-16 pb-8 text-left text-[#5a6b5a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Logo Brand information */}
          <div className="space-y-4">
            <div
              onClick={() => onScrollToSection('hero')}
              className="flex items-center space-x-2 cursor-pointer group"
            >
              <div className="bg-[#4a5d4a] rounded-lg p-2 text-[#fdfcf8] group-hover:scale-105 transition-transform shrink-0">
                <Leaf className="w-4 h-4" />
              </div>
              <div>
                <span className="text-lg font-bold tracking-tight text-[#1a241a] flex items-center">
                  Eco<span className="text-[#4a5d4a]">Vending</span>
                  <span className="ml-1.5 px-1 py-0.5 text-[8px] font-semibold bg-[#e9edde] text-[#4a5d4a] border border-[#d1d9cf] rounded">
                    UK
                  </span>
                </span>
                <p className="text-[9px] text-[#5a6b5a] tracking-wider uppercase font-mono font-bold">Automated Retail</p>
              </div>
            </div>

            <p className="text-xs text-[#5a6b5a] leading-relaxed pt-2">
              EcoVending UK is the leading provider of smart locker systems and touchless electronic convenience kiosks, supporting corporate centers, active gyms, and lifestyle hubs.
            </p>

            <div className="flex items-center space-x-2 text-[10px] text-[#5a6b5a] font-mono tracking-wider pt-2">
              <Shield className="w-3.5 h-3.5 text-[#4a5d4a] shrink-0" />
              <span>UK COMPLIANCE REGISTERED</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold text-[#4a5d4a] uppercase tracking-wider font-mono mb-4">
              Corporate Links
            </h4>
            <ul className="space-y-2.5 text-xs">
              {[
                { label: 'Why EcoVending', id: 'features' },
                { label: 'Machine Fleet Catalog', id: 'catalog' },
                { label: 'ROI Profit Calculator', id: 'calculator' },
                { label: 'Frequently Asked FAQs', id: 'faq' },
                { label: 'Request Site Survey', id: 'contact' }
              ].map((link, i) => (
                <li key={i}>
                  <button
                    onClick={() => onScrollToSection(link.id)}
                    className="hover:text-[#1a241a] transition-colors cursor-pointer text-[#5a6b5a] hover:underline"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Specs / Environmental standard check */}
          <div>
            <h4 className="text-xs font-bold text-[#4a5d4a] uppercase tracking-wider font-mono mb-4">
              Environmental Standard
            </h4>
            <ul className="space-y-2 text-[#5a6b5a] text-xs">
              {[
                'CE & UKCA Certified Hardware',
                'Recyclable SPCC Steel Frames',
                '90W Low standby power draws',
                'Reduced logistics carbon runs',
                'Fully paperless transactions'
              ].map((item, idx) => (
                <li key={idx} className="flex items-center space-x-2 text-[#5a6b5a]">
                  <Check className="w-3.5 h-3.5 text-[#4a5d4a] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal / Registered operations */}
          <div>
            <h4 className="text-xs font-bold text-[#4a5d4a] uppercase tracking-wider font-mono mb-4">
              UK Office & Registration
            </h4>
            <div className="space-y-3 text-xs text-[#5a6b5a] leading-relaxed">
              <p>
                <strong className="text-[#1a241a]">EcoVending Limited</strong>
                <br/>
                Registered Office:
                <br/>
                EcoVending House, Innovation Way, London, EC2A 1AB
              </p>
              <p className="font-mono text-[10px] text-[#7c9070] leading-normal">
                Company Registration Number: 09841203
                <br/>
                VAT Registration Number: GB 219 4005 11
              </p>
            </div>
          </div>
        </div>

        {/* Outer bottom credits footer strip */}
        <div className="pt-8 border-t border-[#d1d9cf] flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#5a6b5a] font-mono">
          <p>© {currentYear} EcoVending UK. All rights reserved.</p>
          <div className="flex space-x-3.5 mt-4 sm:mt-0">
            <span className="hover:text-[#1a241a] cursor-pointer">Privacy Charter</span>
            <span>•</span>
            <span className="hover:text-[#1a241a] cursor-pointer">Purchase Terms & Leases</span>
            <span>•</span>
            <span className="hover:text-[#1a241a] cursor-pointer">WEEE recycling registration</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
