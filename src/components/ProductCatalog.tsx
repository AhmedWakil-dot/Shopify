import { useState } from 'react';
import { Product, ProductCustomization } from '../types';
import { PRODUCTS, COLOR_OPTIONS, UPGRADE_OPTIONS } from '../data';
import { Settings, Info, Check, Plus, ShoppingCart, HelpCircle } from 'lucide-react';

interface ProductCatalogProps {
  onAddToCart: (product: Product, customization: ProductCustomization) => void;
}

export default function ProductCatalog({ onAddToCart }: ProductCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeConfigureProduct, setActiveConfigureProduct] = useState<Product | null>(null);
  const [modalTab, setModalTab] = useState<'build' | 'specs'>('build');

  // Customization State inside the Modal
  const [customization, setCustomization] = useState<ProductCustomization>({
    color: 'green',
    includeCashless: false,
    includeCamera: false,
    extendedWarranty: false,
    smartTelemetry: false,
  });

  const categories = ['All', 'Full-Stand', 'Mounted'];

  const filteredProducts = selectedCategory === 'All'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === selectedCategory);

  const handleOpenConfigure = (product: Product) => {
    setActiveConfigureProduct(product);
    setModalTab('build');
    setCustomization({
      color: 'green',
      includeCashless: false,
      includeCamera: false,
      extendedWarranty: false,
      smartTelemetry: false,
    });
  };

  const handleCloseConfigure = () => {
    setActiveConfigureProduct(null);
  };

  const handleToggleUpgrade = (key: keyof Omit<ProductCustomization, 'color'>) => {
    setCustomization((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleColorChange = (colorId: string) => {
    setCustomization((prev) => ({
      ...prev,
      color: colorId,
    }));
  };

  // Live Price Calculation
  const calculateConfiguredPrice = () => {
    if (!activeConfigureProduct) return 0;
    let total = activeConfigureProduct.basePrice;

    // Color cost
    const selectedColor = COLOR_OPTIONS.find((c) => c.id === customization.color);
    if (selectedColor) {
      total += selectedColor.price;
    }

    // Upgrades
    UPGRADE_OPTIONS.forEach((opt) => {
      if (customization[opt.id as keyof Omit<ProductCustomization, 'color'>]) {
        total += opt.price;
      }
    });

    return total;
  };

  const handleConfirmAddToCart = () => {
    if (!activeConfigureProduct) return;
    onAddToCart(activeConfigureProduct, { ...customization });
    handleCloseConfigure();
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(val);
  };

  return (
    <section id="catalog" className="py-20 bg-[#fdfcf8] relative border-b border-[#d1d9cf]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Text */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-[#4a5d4a] font-bold">PRODUCT SHOWROOM</span>
          <h2 className="serif text-3xl sm:text-4xl font-bold text-[#1a241a] tracking-tight">
            Our Automated Retail Fleet
          </h2>
          <div className="w-16 h-1 bg-[#4a5d4a] mx-auto rounded-full mt-2" />
          <p className="text-[#5a6b5a] text-sm sm:text-base leading-relaxed">
            Select a base machine size and interactively configure your external wraps, security extensions, and cash terminals with instant transparent pricing.
          </p>
        </div>

        {/* Tab Filter Links */}
        <div className="flex justify-center items-center space-x-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#4a5d4a] text-[#fdfcf8] font-bold shadow-md'
                  : 'bg-[#e9edde] text-[#4a5d4a] hover:bg-[#d1d9cf]/60 border border-[#d1d9cf]'
              }`}
            >
              {cat === 'All' ? 'All Machines' : cat}
            </button>
          ))}
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto justify-center">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className={`bg-white/70 border border-[#d1d9cf] rounded-2xl flex flex-col overflow-hidden transition-all duration-300 hover:scale-[1.01] hover:shadow-lg relative ${
                product.popular ? 'ring-2 ring-[#7c9070]/60 shadow-md' : 'shadow-sm'
              }`}
            >
              {/* Popular Star Badge */}
              {product.popular && (
                <div className="absolute top-4 right-4 bg-[#7c9070] text-[#fdfcf8] text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm z-10">
                  Most Popular
                </div>
              )}

              {/* Product Visual Container */}
              <div className="relative aspect-4/3 bg-[#f0f2ea] flex items-center justify-center p-6 border-b border-[#d1d9cf]/40 overflow-hidden group">
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-[#4a5d4a]/5 group-hover:bg-transparent transition-colors" />
              </div>

              {/* Pricing & Description */}
              <div className="p-6 flex-1 flex flex-col text-left">
                <div className="mb-2">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#4a5d4a] font-bold">
                    {product.category} UNIT
                  </span>
                  <h3 className="serif text-xl font-bold text-[#1a241a] mt-0.5">{product.name}</h3>
                </div>

                <p className="text-xs text-[#5a6b5a] font-mono italic mb-4">{product.tagline}</p>
                <p className="text-[#5a6b5a] text-[#5a6b5a] text-xs sm:text-sm leading-relaxed flex-1">{product.description}</p>

                {/* Specs quick grid */}
                <div className="grid grid-cols-2 gap-y-2 gap-x-4 border-t border-b border-[#d1d9cf]/50 py-3.5 my-4 text-[11px] font-mono text-[#5a6b5a]">
                  <div className="flex justify-between border-r border-[#d1d9cf]/50 pr-4">
                    <span>Slots:</span>
                    <span className="text-[#1a241a] font-bold">{product.specs.slots}</span>
                  </div>
                  <div className="flex justify-between pl-2">
                    <span>Screen:</span>
                    <span className="text-[#1a241a] font-bold truncate max-w-[80px]" title={product.specs.screen}>
                      {product.specs.screen.split(' ')[0]}
                    </span>
                  </div>
                </div>

                {/* Pricing & CTA Button */}
                <div className="flex items-center justify-between pt-2">
                  <div>
                    <span className="text-[10px] text-[#5a6b5a] uppercase block font-mono">Starter Price</span>
                    <span className="text-xl font-extrabold text-[#1a241a]">{formatCurrency(product.basePrice)}</span>
                  </div>

                  <button
                    onClick={() => handleOpenConfigure(product)}
                    className="px-4 py-2.5 bg-[#4a5d4a] hover:bg-[#3c4a3c] text-[#fdfcf8] font-semibold text-xs sm:text-sm rounded-xl flex items-center space-x-1.5 transition-colors cursor-pointer"
                  >
                    <Settings className="w-4 h-4" />
                    <span>Build & Customise</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic configuration Modal */}
        {activeConfigureProduct && (
          <div className="fixed inset-0 bg-[#1a241a]/60 backdrop-blur-md flex items-center justify-center z-50 p-4 overflow-y-auto">
            <div className="bg-[#fdfcf8] border border-[#d1d9cf] rounded-2xl w-full max-w-4xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
              {/* Modal Header */}
              <div className="bg-[#f0f2ea] p-5 border-b border-[#d1d9cf] flex items-center justify-between">
                <div>
                  <h3 className="serif text-xl font-bold text-[#1a241a] flex items-center gap-2">
                    <span>Configure {activeConfigureProduct.name}</span>
                  </h3>
                  <p className="text-xs text-[#5a6b5a] mt-0.5">Custom engineer modifications to match your site requirements</p>
                </div>
                <button
                  onClick={handleCloseConfigure}
                  className="bg-[#e9edde] hover:bg-[#d1d9cf] text-[#4a5d4a] hover:text-[#1a241a] p-2 rounded-xl transition cursor-pointer font-bold"
                >
                  ✕
                </button>
              </div>

              {/* Mode Selection Tabs (Configuration vs Spec sheets) */}
              <div className="border-b border-[#d1d9cf]/60 flex bg-[#f0f2ea]/60">
                <button
                  onClick={() => setModalTab('build')}
                  className={`flex-1 py-3 text-sm font-semibold border-b-2 transition ${
                    modalTab === 'build'
                      ? 'border-[#4a5d4a] text-[#4a5d4a] bg-white/40'
                      : 'border-transparent text-[#5a6b5a] hover:text-[#1a241a] hover:bg-[#e9edde]/40'
                  }`}
                >
                  1. Customize & Options
                </button>
                <button
                  onClick={() => setModalTab('specs')}
                  className={`flex-1 py-3 text-sm font-semibold border-b-2 transition ${
                    modalTab === 'specs'
                      ? 'border-[#4a5d4a] text-[#4a5d4a] bg-white/40'
                      : 'border-transparent text-[#5a6b5a] hover:text-[#1a241a] hover:bg-[#e9edde]/40'
                  }`}
                >
                  2. Technical Specifications
                </button>
              </div>

              {/* Modal Content Scroll Frame */}
              <div className="flex-1 overflow-y-auto p-6 sm:p-8">
                {modalTab === 'build' ? (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-left">
                    {/* Design Controls */}
                    <div className="space-y-6">
                      {/* Step A: Color vinyl wrap */}
                      <div>
                        <h4 className="serif text-sm font-bold text-[#1a241a] mb-3">A. Color Vinyl Wrap Option</h4>
                        <div className="grid grid-cols-2 gap-3">
                          {COLOR_OPTIONS.map((opt) => (
                            <button
                              key={opt.id}
                              onClick={() => handleColorChange(opt.id)}
                              className={`p-3.5 rounded-xl border flex flex-col items-start transition cursor-pointer ${
                                customization.color === opt.id
                                  ? 'bg-[#e9edde] border-[#4a5d4a] ring-1 ring-[#4a5d4a]'
                                  : 'bg-white border-[#d1d9cf] hover:border-[#5a6b5a]'
                              }`}
                            >
                              <div className="flex items-center space-x-2">
                                <span className={`w-3.5 h-3.5 rounded-full border border-black/10 ${opt.class}`} />
                                <span className="text-xs font-bold text-[#1a241a]">{opt.name.split(' ')[0]}</span>
                              </div>
                              <span className="text-[10px] text-[#5a6b5a] mt-2 font-mono">
                                {opt.price === 0 ? 'Included' : `+${formatCurrency(opt.price)}`}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Step B: Advanced upgrades */}
                      <div>
                        <h4 className="serif text-sm font-bold text-[#1a241a] mb-3">B. Hardware & Service Upgrades</h4>
                        <div className="space-y-3">
                          {UPGRADE_OPTIONS.map((opt) => (
                            <div
                              key={opt.id}
                              onClick={() => handleToggleUpgrade(opt.id as keyof Omit<ProductCustomization, 'color'>)}
                              className={`p-3.5 rounded-xl border flex items-start gap-3 cursor-pointer select-none transition ${
                                customization[opt.id as keyof Omit<ProductCustomization, 'color'>]
                                  ? 'bg-[#e9edde]/50 border-[#4a5d4a]'
                                  : 'bg-white border-[#d1d9cf] hover:border-[#5a6b5a]/40'
                              }`}
                            >
                              <div className="mt-0.5 shrink-0">
                                <div
                                  className={`w-5 h-5 rounded-md border flex items-center justify-center transition ${
                                    customization[opt.id as keyof Omit<ProductCustomization, 'color'>]
                                      ? 'bg-[#4a5d4a] border-[#4a5d4a] text-[#fdfcf8]'
                                      : 'border-[#d1d9cf]'
                                  }`}
                                >
                                  {customization[opt.id as keyof Omit<ProductCustomization, 'color'>] && (
                                    <Check className="w-3.5 h-3.5 stroke-[3px]" />
                                  )}
                                </div>
                              </div>
                              <div className="flex-1 text-left">
                                <div className="flex justify-between items-baseline">
                                  <span className="text-xs font-bold text-[#1a241a]">{opt.name}</span>
                                  <span className="text-xs font-semibold font-mono text-[#4a5d4a]">
                                    +{formatCurrency(opt.price)}
                                  </span>
                                </div>
                                <p className="text-[11px] text-[#5a6b5a] mt-1.5 leading-relaxed">
                                  {opt.description}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Configuration Summary & Pricing Calculator */}
                    <div className="bg-[#f0f2ea]/90 border border-[#d1d9cf] rounded-2xl p-6 flex flex-col justify-between h-fit space-y-6">
                      <div>
                        <h4 className="text-sm font-bold text-[#4a5d4a] mb-4 uppercase tracking-wider font-mono pb-2 border-b border-[#d1d9cf]">
                          Configuration Summary
                        </h4>

                        <div className="space-y-3.5 text-xs">
                          {/* Base Item */}
                          <div className="flex justify-between font-semibold text-[#1a241a]">
                            <span>Base Machine Unit ({activeConfigureProduct.specs.slots} Shelves):</span>
                            <span>{formatCurrency(activeConfigureProduct.basePrice)}</span>
                          </div>

                          {/* Color Wrapper choice */}
                          <div className="flex justify-between text-[#5a6b5a]">
                            <span>
                              Color Wrap: {COLOR_OPTIONS.find((c) => c.id === customization.color)?.name}
                            </span>
                            <span className="font-mono">
                              {customization.color === 'green'
                                ? 'Included'
                                : `+${formatCurrency(COLOR_OPTIONS.find((c) => c.id === customization.color)?.price || 0)}`}
                            </span>
                          </div>

                          {/* Active upgrades list */}
                          {Object.keys(customization)
                            .filter((k) => k !== 'color' && customization[k as keyof ProductCustomization])
                            .map((k) => {
                              const matchingOption = UPGRADE_OPTIONS.find((o) => o.id === k);
                              return (
                                <div key={k} className="flex justify-between text-[#4a5d4a] text-[11px] pl-3 border-l-2 border-[#4a5d4a]">
                                  <span>{matchingOption?.name}</span>
                                  <span className="font-mono">+{formatCurrency(matchingOption?.price || 0)}</span>
                                </div>
                              );
                            })}
                        </div>
                      </div>

                      {/* Cash out details */}
                      <div className="pt-4 border-t border-[#d1d9cf]">
                        <div className="flex justify-between items-baseline mb-4">
                          <span className="text-sm font-semibold text-[#1a241a]">Estimated Unit Price:</span>
                          <span className="serif text-2xl font-bold text-[#1a241a]">
                            {formatCurrency(calculateConfiguredPrice())}
                          </span>
                        </div>

                        {customization.smartTelemetry && (
                          <div className="p-3 bg-[#e9edde] border border-[#d1d9cf] rounded-xl mb-4 flex items-center gap-2.5">
                            <Info className="w-4 h-4 text-[#4a5d4a] shrink-0" />
                            <span className="text-[10px] text-[#5a6b5a]">
                              Smart Telemetry Pro Suite includes a recurring subscription of <strong>£25/month</strong> (cellular eSIM network costs inclusive in the UK).
                            </span>
                          </div>
                        )}

                        <button
                          onClick={handleConfirmAddToCart}
                          className="w-full py-4 bg-[#4a5d4a] hover:bg-[#3c4a3c] text-[#fdfcf8] font-bold rounded-xl shadow-md shadow-[#4a5d4a]/10 flex items-center justify-center space-x-2 text-sm transition-colors cursor-pointer"
                        >
                          <ShoppingCart className="w-4 h-4" />
                          <span>Add Customized Configuration to Cart</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  // Specifications Tab Text Sheets
                  <div className="text-left space-y-6 max-w-2xl mx-auto py-4">
                    <h4 className="serif text-base font-bold text-[#4a5d4a] mb-4 border-b border-[#d1d9cf] pb-2 uppercase tracking-wide">
                      Technical Validation sheet
                    </h4>

                    <div className="space-y-4 font-mono text-xs sm:text-sm">
                      {[
                        { label: 'Bays/Slots Configuration', value: activeConfigureProduct.specs.capacity },
                        { label: 'Total Physical Dimensions', value: activeConfigureProduct.specs.dimensions },
                        { label: 'Estimated Unladen Weight', value: activeConfigureProduct.specs.weight },
                        { label: 'Power Draw Rating', value: activeConfigureProduct.specs.power },
                        { label: 'Display Console Interface', value: activeConfigureProduct.specs.screen },
                        { label: 'Housing Composition', value: '4mm heavy duty laser-cut structure carbon steel with IP54 rating' },
                        { label: 'Internal Shelves Voltage', value: 'Safe low-volt DC 12V relays' },
                      ].map((item, idx) => (
                        <div key={idx} className="grid grid-cols-1 sm:grid-cols-2 py-3 border-b border-[#d1d9cf]/40 gap-1">
                          <span className="text-[#5a6b5a] font-medium">{item.label}:</span>
                          <span className="text-[#1a241a] font-bold">{item.value}</span>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 bg-[#f0f2ea] border border-[#d1d9cf] rounded-xl flex items-start gap-3 mt-6">
                      <HelpCircle className="w-5 h-5 text-[#4a5d4a] shrink-0 mt-0.5" />
                      <div className="text-xs text-[#2d3a2d] leading-relaxed">
                        <strong>Planning note:</strong> Ground anchorage is highly recommended for safety. Our setup team supplies structural anchor bolt fixes matching UK HSE standards. Outdoor locations require weather shelters or semi-protective awnings to shield tactile touch panels.
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
