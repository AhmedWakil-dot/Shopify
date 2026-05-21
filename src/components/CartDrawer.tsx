import React, { useState } from 'react';
import { CartItem, LeadFormData } from '../types';
import { COLOR_OPTIONS, UPGRADE_OPTIONS } from '../data';
import { Trash2, Plus, Minus, CheckCircle, Info, X, Shield, Phone, Building } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, newQty: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [paymentOption, setPaymentOption] = useState<'outright' | 'lease-3y' | 'lease-5y'>('outright');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Form states
  const [formData, setFormData] = useState<Omit<LeadFormData, 'locationType' | 'message'>>({
    fullName: '',
    businessName: '',
    email: '',
    phone: '',
    subscribeNewsletter: true,
  });

  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  if (!isOpen) return null;

  const getSingleItemPrice = (item: CartItem) => {
    let total = item.product.basePrice;

    // Color wrap
    const colorOpt = COLOR_OPTIONS.find((c) => c.id === item.customization.color);
    if (colorOpt) total += colorOpt.price;

    // Upgrades
    UPGRADE_OPTIONS.forEach((opt) => {
      if (item.customization[opt.id as keyof Omit<typeof item.customization, 'color'>]) {
        total += opt.price;
      }
    });

    return total;
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((acc, item) => {
      return acc + (getSingleItemPrice(item) * item.quantity);
    }, 0);
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 }).format(val);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));

    if (formErrors[name]) {
      setFormErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: { [key: string]: string } = {};

    if (!formData.fullName.trim()) errors.fullName = 'Full name is required';
    if (!formData.businessName.trim()) errors.businessName = 'Business name is required';
    if (!formData.email.trim()) errors.email = 'Email address is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errors.email = 'Enter a valid email address';
    if (!formData.phone.trim()) errors.phone = 'Phone number is required';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);
    // Simulate API lead ingestion
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        setShowCheckoutModal(false);
        onClearCart();
        onClose();
      }, 5000);
    }, 1800);
  };

  return (
    <>
      <div className="fixed inset-0 bg-[#1a241a]/60 backdrop-blur-xs z-50 flex justify-end">
        {/* Backdrop clicking to close */}
        <div className="absolute inset-0 -z-10" onClick={onClose} />

        {/* Panel itself */}
        <div className="bg-[#fdfcf8] border-l border-[#d1d9cf] w-full max-w-md h-full flex flex-col justify-between shadow-2xl overflow-hidden text-left relative text-[#1a241a]">
          {/* Header */}
          <div className="p-5 bg-[#f0f2ea] border-b border-[#d1d9cf] flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="bg-[#e9edde] text-[#4a5d4a] p-1.5 rounded-lg border border-[#d1d9cf]">
                💼
              </span>
              <div>
                <h3 className="serif text-base font-bold text-[#1a241a]">Your Quoted Machines</h3>
                <p className="text-[10px] text-[#5a6b5a] mt-0.5">{cartItems.length} configurations selected</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-[#4a5d4a] hover:text-[#1a241a] bg-[#e9edde] hover:bg-[#d1d9cf] rounded-lg transition text-xs font-bold cursor-pointer"
            >
              Close ✕
            </button>
          </div>

          {/* Cart Contents Scroll area */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cartItems.length === 0 ? (
              <div className="py-20 text-center space-y-4 max-w-xs mx-auto">
                <span className="text-4xl block opacity-40">🛒</span>
                <h4 className="serif text-lg font-bold text-[#1a241a]">Your proposal list is empty</h4>
                <p className="text-xs text-[#5a6b5a] leading-normal">
                  Explore our machine showroom, select a size, and configure your specifications to verify custom quotes.
                </p>
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 bg-[#4a5d4a] hover:bg-[#3c4a3c] text-[#fdfcf8] font-bold text-xs sm:text-sm rounded-xl transition cursor-pointer"
                >
                  Explore Models
                </button>
              </div>
            ) : (
              cartItems.map((item) => {
                const singlePrice = getSingleItemPrice(item);
                const itemColor = COLOR_OPTIONS.find((c) => c.id === item.customization.color);
                const activeUpgrades = Object.keys(item.customization)
                  .filter((k) => k !== 'color' && item.customization[k as keyof typeof item.customization])
                  .map((k) => UPGRADE_OPTIONS.find((o) => o.id === k)?.name);

                return (
                  <div
                    key={item.id}
                    className="p-4 bg-white border border-[#d1d9cf] rounded-xl space-y-3 relative group shadow-xs"
                  >
                    {/* Delete item button */}
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="absolute top-4 right-4 text-[#7c9070] hover:text-rose-600 p-1 transition-colors cursor-pointer"
                      title="Remove Configuration"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    {/* Meta specifications details */}
                    <div className="text-left pr-8">
                      <span className="text-[9px] uppercase font-mono tracking-widest text-[#4a5d4a] font-bold">
                        {item.product.category}
                      </span>
                      <h4 className="serif text-sm font-bold text-[#1a241a] mt-0.5">{item.product.name}</h4>
                      <p className="text-[11px] text-[#5a6b5a] mt-1">
                        Finish: {itemColor?.name}
                      </p>

                      {activeUpgrades.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2.5">
                          {activeUpgrades.map((u, i) => (
                            <span
                              key={i}
                              className="text-[9px] px-1.5 py-0.5 bg-[#f0f2ea] text-[#4a5d4a] rounded border border-[#d1d9cf]/60 truncate max-w-[120px]"
                              title={u}
                            >
                              {u}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Quantity Selector + Price row */}
                    <div className="flex items-center justify-between pt-3 border-t border-[#d1d9cf]/50 mt-2">
                      <div className="flex items-center space-x-2.5 bg-[#f0f2ea] px-2 py-1.5 rounded-lg border border-[#d1d9cf]">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="text-[#4a5d4a] hover:text-[#1a241a] p-0.5 cursor-pointer disabled:opacity-40"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-bold text-[#1a241a] min-w-[20px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="text-[#4a5d4a] hover:text-[#1a241a] p-0.5 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-[10px] text-[#5a6b5a] block font-mono font-medium">Each: {formatCurrency(singlePrice)}</span>
                        <span className="text-sm font-bold text-[#1a241a]">{formatCurrency(singlePrice * item.quantity)}</span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Pricing summary Footer action */}
          {cartItems.length > 0 && (
            <div className="p-5 bg-[#f0f2ea] border-t border-[#d1d9cf] space-y-4">
              <div className="flex justify-between items-baseline">
                <span className="text-xs text-[#5a6b5a] font-semibold">Estimated Order Subtotal:</span>
                <span className="serif text-xl font-bold text-[#1a241a] font-mono">
                  {formatCurrency(calculateSubtotal())}
                </span>
              </div>

              <div className="p-3 bg-white border border-[#d1d9cf] rounded-xl flex items-start gap-2 text-[10px] text-[#5a6b5a] leading-relaxed">
                <Shield className="w-4 h-4 text-[#4a5d4a] shrink-0 mt-0.5" />
                <span>
                  Our price includes full system firmware diagnostics, active remote control API setups, and standard standard 12-month parts warranty. Delivery & on-site installation bolt charges estimated during lead review.
                </span>
              </div>

              <button
                onClick={() => setShowCheckoutModal(true)}
                className="w-full py-4 bg-[#4a5d4a] hover:bg-[#3c4a3c] text-[#fdfcf8] font-bold rounded-xl shadow-md shadow-[#4a5d4a]/10 flex items-center justify-center space-x-2 text-sm transition-colors cursor-pointer"
              >
                <span>Request Custom Quote & Lease Options</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Checkout proposal form modal */}
      {showCheckoutModal && (
        <div className="fixed inset-0 bg-[#1a241a]/60 backdrop-blur-md flex items-center justify-center z-50 p-4 overflow-y-auto text-[#1a241a]">
          <div className="bg-[#fdfcf8] border border-[#d1d9cf] rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden text-left">
            <div className="p-5 bg-[#f0f2ea] border-b border-[#d1d9cf] flex justify-between items-center">
              <div>
                <h3 className="serif text-lg font-bold text-[#1a241a]">Commercial Proposal Request</h3>
                <p className="text-xs text-[#5a6b5a] mt-0.5">Submit details to receive pro-forma invoices & setup survey dates</p>
              </div>
              <button
                onClick={() => setShowCheckoutModal(false)}
                className="text-[#4a5d4a] hover:text-[#1a241a] p-1.5 text-sm bg-[#e9edde] hover:bg-[#d1d9cf] rounded-lg cursor-pointer font-bold"
                disabled={isSubmitting || isSuccess}
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4">
              {isSuccess ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-16 h-16 bg-[#e9edde] border border-[#d1d9cf] text-[#4a5d4a] rounded-full flex items-center justify-center mx-auto text-4xl animate-bounce font-bold">
                    ✓
                  </div>
                  <h4 className="serif text-xl font-bold text-[#1a241a]">Proposal Request Ingested!</h4>
                  <div className="space-y-2 max-w-sm mx-auto">
                    <p className="text-xs text-[#5a6b5a] leading-normal">
                      Excellent—our UK Commercial Sales Director has logged your requested specs. An email containing your structural PDF pro-forma invoice and scheduling queries will land inside <strong>{formData.email}</strong> by tomorrow.
                    </p>
                    <p className="text-[11px] text-[#7c9070] font-mono">
                      Ticket Ref ID: EV-2026-{(1000 + Math.floor(Math.random()*9000))}
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                  {/* Summary cost line */}
                  <div className="p-3 bg-[#f0f2ea] border border-[#d1d9cf] rounded-xl flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#5a6b5a]">Selected Equipment List:</span>
                    <span className="serif text-sm font-bold text-[#1a241a]">
                      {cartItems.length} machines • {formatCurrency(calculateSubtotal())}
                    </span>
                  </div>

                  {/* Payment option */}
                  <div>
                    <label className="text-xs font-bold text-[#5a6b5a] block mb-2 font-mono uppercase tracking-wider">
                      Desired Finance / Payment Structure:
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {[
                        { id: 'outright', label: 'Outright Invoice', desc: 'Pay 100% upfront.' },
                        { id: 'lease-3y', label: '3-Year Lease', desc: 'From £35/wk.' },
                        { id: 'lease-5y', label: '5-Year Lease', desc: 'From £24/wk.' }
                      ].map((item) => (
                        <div
                          key={item.id}
                          onClick={() => setPaymentOption(item.id as any)}
                          className={`p-3 rounded-xl border flex flex-col items-start cursor-pointer select-none text-left transition ${
                            paymentOption === item.id
                              ? 'bg-[#e9edde] border-[#4a5d4a] text-[#4a5d4a] ring-1 ring-[#4a5d4a]'
                              : 'bg-white border-[#d1d9cf] text-[#5a6b5a] hover:border-[#4a5d4a]/40'
                          }`}
                        >
                          <span className="text-xs font-bold">{item.label}</span>
                          <span className="text-[10px] text-[#5a6b5a] mt-1 leading-normal">{item.desc}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-2">
                    <div>
                      <label className="text-[11px] font-bold text-[#5a6b5a] block mb-1">Company / Trading Name</label>
                      <div className="relative">
                        <span className="absolute left-3 top-2.5 text-[#7c9070] text-xs">
                          <Building className="w-4 h-4" />
                        </span>
                        <input
                          type="text"
                          name="businessName"
                          placeholder="e.g. Apex Gyms UK"
                          value={formData.businessName}
                          onChange={handleInputChange}
                          className="w-full bg-white border border-[#d1d9cf] text-xs rounded-xl p-2.5 pl-9 text-[#1a241a] focus:outline-hidden focus:border-[#4a5d4a] focus:ring-1 focus:ring-[#4a5d4a]"
                        />
                      </div>
                      {formErrors.businessName && (
                        <span className="text-[10px] text-rose-700 font-bold mt-1 block">{formErrors.businessName}</span>
                      )}
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-[#5a6b5a] block mb-1">Contact Name</label>
                      <input
                        type="text"
                        name="fullName"
                        placeholder="John Doe"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        className="w-full bg-white border border-[#d1d9cf] text-xs rounded-xl p-2.5 text-[#1a241a] focus:outline-hidden focus:border-[#4a5d4a] focus:ring-1 focus:ring-[#4a5d4a]"
                      />
                      {formErrors.fullName && (
                        <span className="text-[10px] text-rose-700 font-bold mt-1 block">{formErrors.fullName}</span>
                      )}
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-[#5a6b5a] block mb-1">Company Email</label>
                      <input
                        type="email"
                        name="email"
                        placeholder="operations@apexgyms.co.uk"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full bg-white border border-[#d1d9cf] text-xs rounded-xl p-2.5 text-[#1a241a] focus:outline-hidden focus:border-[#4a5d4a] focus:ring-1 focus:ring-[#4a5d4a]"
                      />
                      {formErrors.email && (
                        <span className="text-[10px] text-rose-700 font-bold mt-1 block">{formErrors.email}</span>
                      )}
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-[#5a6b5a] block mb-1">Mobile / Direct Phone</label>
                      <div className="relative">
                        <span className="absolute left-3 top-2.5 text-[#7c9070] text-xs font-mono">
                          <Phone className="w-3.5 h-3.5" />
                        </span>
                        <input
                          type="tel"
                          name="phone"
                          placeholder="07123 456789"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full bg-white border border-[#d1d9cf] text-xs rounded-xl p-2.5 pl-9 text-[#1a241a] focus:outline-hidden focus:border-[#4a5d4a] focus:ring-1 focus:ring-[#4a5d4a]"
                        />
                      </div>
                      {formErrors.phone && (
                        <span className="text-[10px] text-rose-700 font-bold mt-1 block">{formErrors.phone}</span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start space-x-2 text-[10px] text-[#5a6b5a] pt-1">
                    <input
                      type="checkbox"
                      id="newsletter"
                      name="subscribeNewsletter"
                      checked={formData.subscribeNewsletter}
                      onChange={(e) => setFormData(p => ({ ...p, subscribeNewsletter: e.target.checked }))}
                      className="mt-0.5 accent-[#4a5d4a]"
                    />
                    <label htmlFor="newsletter" className="select-none cursor-pointer text-[#2d3a2d]">
                      I agree to receive quarterly EcoVending commercial reports, hardware software launch circulars, and promotional leasing updates.
                    </label>
                  </div>

                  {/* Submission triggers */}
                  <button
                    type="submit"
                    className="w-full py-4 bg-[#4a5d4a] hover:bg-[#3c4a3c] text-[#fdfcf8] font-bold rounded-xl shadow-md mt-4 flex items-center justify-center space-x-2 text-sm cursor-pointer"
                    disabled={isSubmitting}
                  >
                    <span>{isSubmitting ? 'Transmitting Ingestion Portal...' : 'Submit Specs & Generate Proposal'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
