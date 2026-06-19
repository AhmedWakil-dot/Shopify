import { useState, useEffect } from 'react';
import { ShoppingBag, Phone, Menu, X, Leaf, CheckCircle, Layers } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onScrollToSection: (sectionId: string) => void;
  activeSection: string;
  onOpenShopify: () => void;
}

export default function Header({
  cartCount,
  onOpenCart,
  onScrollToSection,
  activeSection,
  onOpenShopify,
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'hero', label: 'Home' },
    { id: 'features', label: 'Why EcoVending' },
    { id: 'catalog', label: 'Machines' },
    { id: 'calculator', label: 'ROI Calculator' },
    { id: 'faq', label: 'FAQs' },
  ];

  const handleLinkClick = (id: string) => {
    setIsMobileMenuOpen(false);
    onScrollToSection(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#fdfcf8]/90 backdrop-blur-md border-b border-[#d1d9cf]/40 py-3 shadow-md'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div
            onClick={() => handleLinkClick('hero')}
            className="flex items-center space-x-2.5 cursor-pointer group"
          >
            <div className="bg-[#4a5d4a] rounded-lg p-2 text-[#fdfcf8] shadow-lg shadow-[#4a5d4a]/10 group-hover:scale-105 transition-transform">
              <Leaf className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-[#1a241a] flex items-center">
                Eco<span className="text-[#7c9070]">Vending</span>
                <span className="ml-1 px-1.5 py-0.5 text-[9px] font-semibold bg-[#e9edde] text-[#4a5d4a] border border-[#d1d9cf] rounded">
                  UK
                </span>
              </span>
              <p className="text-[10px] text-[#5a6b5a] tracking-wider uppercase font-mono">Automated Retail</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`text-sm font-medium transition-all duration-200 cursor-pointer relative py-1 ${
                  activeSection === link.id
                    ? 'text-[#4a5d4a] font-semibold'
                    : 'text-[#5a6b5a] hover:text-[#1a241a]'
                }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#4a5d4a] rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={onOpenShopify}
              className="flex items-center space-x-1.5 bg-emerald-700/10 text-emerald-800 hover:bg-emerald-700/15 hover:text-emerald-900 border border-[#d1d9cf] px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Shopify Theme Exporter</span>
            </button>

            <button
              onClick={() => handleLinkClick('contact')}
              className="flex items-center space-x-1.5 text-[#5a6b5a] hover:text-[#1a241a] text-sm font-medium hover:underline transition cursor-pointer"
            >
              <Phone className="w-4 h-4 text-[#4a5d4a]" />
              <span>Request Consultation</span>
            </button>

            {/* Cart Button */}
            <button
              id="cart-trigger-btn"
              onClick={onOpenCart}
              className="relative p-2.5 bg-[#e9edde] hover:bg-[#d1d9cf] text-[#4a5d4a] rounded-full border border-[#d1d9cf]/50 transition group"
              aria-label="Toggle Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5 group-hover:text-[#1a241a] transition-colors" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#4a5d4a] text-[#fdfcf8] text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse scale-100 group-hover:scale-110 transition-transform">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Right Bar */}
          <div className="flex md:hidden items-center space-x-3">
            {/* Cart Button Mobile */}
            <button
              onClick={onOpenCart}
              className="relative p-2 bg-[#e9edde] text-[#4a5d4a] rounded-full border border-[#d1d9cf]/55"
              aria-label="Toggle Shopping Cart"
            >
              <ShoppingBag className="w-5 h-55" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#4a5d4a] text-[#fdfcf8] text-[10px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Burger Menu */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-[#5a6b5a] hover:text-[#1a241a] transition"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#fdfcf8] border-b border-[#d1d9cf] absolute left-0 right-0 top-full px-4 py-6 space-y-4 shadow-xl">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`text-left text-base py-2 border-b border-[#d1d9cf]/30 ${
                  activeSection === link.id
                    ? 'text-[#4a5d4a] font-semibold pl-2'
                    : 'text-[#5a6b5a] hover:text-[#1a241a] pl-0'
                } transition-all`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenShopify();
              }}
              className="flex items-center space-x-2 text-emerald-800 text-base font-medium pt-2 border-b border-[#d1d9cf]/30 pb-3"
            >
              <Layers className="w-5 h-5 text-emerald-700" />
              <span>Shopify Theme Exporter</span>
            </button>

            <button
              onClick={() => handleLinkClick('contact')}
              className="flex items-center space-x-2 text-[#4a5d4a] text-base font-medium pt-2"
            >
              <Phone className="w-5 h-5" />
              <span>Contact our UK Sales Team</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
