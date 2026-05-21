import React, { useState } from 'react';
import { LeadFormData } from '../types';
import { Mail, Phone, MapPin, CheckCircle, Info, Calendar, HelpCircle, User, Building } from 'lucide-react';

export default function LeadContactForm() {
  const [formData, setFormData] = useState<LeadFormData & { postcode: string }>({
    fullName: '',
    businessName: '',
    email: '',
    phone: '',
    locationType: 'Gym / Fitness Facility',
    postcode: '',
    message: '',
    subscribeNewsletter: true,
  });

  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const locationTypes = [
    'Gym / Fitness Facility',
    'Hotel / Lodging Venue',
    'Corporate / Co-working Office',
    'Retail Mall / Concourse Space',
    'Transportation Terminal Hub',
    'University / School Campus',
    'Hospital / Healthcare Centre',
    'Other Commercial Property'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: name === 'subscribeNewsletter' ? checked : value,
    }));

    if (formErrors[name]) {
      setFormErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: { [key: string]: string } = {};

    if (!formData.fullName.trim()) errors.fullName = 'Full name is required';
    if (!formData.businessName.trim()) errors.businessName = 'Business name is required';
    if (!formData.postcode.trim()) errors.postcode = 'Trading Postcode is required for site surveys';
    if (!formData.email.trim()) errors.email = 'Email address is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errors.email = 'Enter a valid email address';
    if (!formData.phone.trim()) errors.phone = 'Phone number is required';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);

    // Simulate database booking schedule
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 bg-[#fdfcf8] relative border-b border-[#d1d9cf]/50 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-stretch max-w-6xl mx-auto">
          {/* Info Column (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 text-[#1a241a]">
            <div className="space-y-6">
              <span className="text-xs font-mono uppercase tracking-widest text-[#4a5d4a] font-bold">UK WIDE COVERAGE</span>
              <h2 className="serif text-3xl sm:text-4xl font-bold text-[#1a241a] tracking-tight leading-tight">
                Schedule Your Free Site & Survey Consultation
              </h2>
              <div className="w-12 h-1 bg-[#4a5d4a] rounded-full" />
              <p className="text-[#5a6b5a] text-sm leading-relaxed">
                Connect with an EcoVending logistics planner today. We will physically evaluate your floor space, review electrical sockets coordinates, model expected monthly margins, and present lease pricing terms.
              </p>
            </div>

            {/* Quick benefits row */}
            <div className="space-y-5 bg-[#f0f2ea]/70 border border-[#d1d9cf]/80 p-5 rounded-2xl">
              {[
                { title: 'Zero Site Booking Fee', desc: 'Our survey and custom vinyl proofs are 100% free of obligations.' },
                { title: 'UK-Wide Technicians', desc: 'Deployments, repairs, and support dispatches are coordinated directly in Britain.' },
                { title: 'merchant account support', desc: 'We assist with Nayax and merchant merchant setups for instant bank transfers.' }
              ].map((b, i) => (
                <div key={i} className="flex gap-3">
                  <span className="bg-[#4a5d4a] text-[#fdfcf8] font-extrabold text-xs h-6 w-6 rounded-full flex items-center justify-center shrink-0">✓</span>
                  <div>
                    <h4 className="text-xs font-bold text-[#1a241a] capitalize">{b.title}</h4>
                    <p className="text-[11px] text-[#5a6b5a] mt-0.5 leading-normal">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Helpline details */}
            <div className="space-y-3 font-mono text-xs text-[#5a6b5a] pt-4 border-t border-[#d1d9cf]">
              <div className="flex items-center space-x-3">
                <span className="text-[#4a5d4a]">📍</span>
                <span>EcoVending House, Innovation Way, London, EC2A 1AB</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-[#4a5d4a]">📞</span>
                <span>0333 456 7890 (Mon-Fri, 9am - 5:30pm)</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-[#4a5d4a]">✉️</span>
                <span>partners@ecovending.uk</span>
              </div>
            </div>
          </div>

          {/* Form Column (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#d1d9cf] rounded-2xl p-6 sm:p-8 shadow-md relative h-full flex flex-col justify-center text-[#1a241a]">
              {isSuccess ? (
                <div className="py-12 text-center space-y-5 max-w-md mx-auto">
                  <div className="w-16 h-16 bg-[#e9edde] border border-[#d1d9cf] text-[#4a5d4a] rounded-full flex items-center justify-center mx-auto text-4xl animate-pulse font-bold">
                    📆
                  </div>
                  <h3 className="serif text-2xl font-bold text-[#1a241a]">Consultation Site Booked!</h3>
                  <div className="space-y-3">
                    <p className="text-xs text-[#5a6b5a] leading-relaxed">
                      Thank you, <strong>{formData.fullName}</strong>. A regional logistics planner from EcoVending will call you on <strong>{formData.phone}</strong> inside 4 operational hours to confirm postal coordinates and finalize details.
                    </p>
                    <p className="text-[11px] text-[#7c9070] font-mono">
                      Site Ticket Ref: EV-SRV-{(2000 + Math.floor(Math.random()*8000))}
                    </p>
                  </div>
                  <button
                    onClick={() => setIsSuccess(false)}
                    className="px-6 py-2.5 bg-[#e9edde] hover:bg-[#d1d9cf] text-[#4a5d4a] text-xs font-bold rounded-xl transition cursor-pointer"
                  >
                    Send Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="serif text-base font-bold text-[#1a241a] mb-2 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#4a5d4a]" />
                    <span>Submit Free Site Survey Registration</span>
                  </h3>

                  {/* Fields group */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="text-[11px] font-bold text-[#5a6b5a] block mb-1">Company / Facility Name</label>
                      <div className="relative">
                        <span className="absolute left-3 top-2.5 text-[#7c9070]">
                          <Building className="w-4 h-4" />
                        </span>
                        <input
                          type="text"
                          name="businessName"
                          placeholder="e.g. London Squash Club"
                          value={formData.businessName}
                          onChange={handleInputChange}
                          className="w-full bg-[#fdfcf8] border border-[#d1d9cf] text-xs rounded-xl p-2.5 pl-9 text-[#1a241a] focus:outline-hidden focus:border-[#4a5d4a] focus:ring-1 focus:ring-[#4a5d4a] transition-all font-sans"
                        />
                      </div>
                      {formErrors.businessName && (
                        <span className="text-[10px] text-rose-700 font-bold mt-1 block">{formErrors.businessName}</span>
                      )}
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-[#5a6b5a] block mb-1">Contact Name</label>
                      <div className="relative">
                        <span className="absolute left-3 top-2.5 text-[#7c9070]">
                          <User className="w-4 h-4" />
                        </span>
                        <input
                          type="text"
                          name="fullName"
                          placeholder="e.g. Richard Wright"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          className="w-full bg-[#fdfcf8] border border-[#d1d9cf] text-xs rounded-xl p-2.5 pl-9 text-[#1a241a] focus:outline-hidden focus:border-[#4a5d4a] focus:ring-1 focus:ring-[#4a5d4a] transition-all font-sans"
                        />
                      </div>
                      {formErrors.fullName && (
                        <span className="text-[10px] text-rose-700 font-bold mt-1 block">{formErrors.fullName}</span>
                      )}
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-[#5a6b5a] block mb-1 font-mono">Business Email</label>
                      <div className="relative">
                        <span className="absolute left-3 top-2.5 text-[#7c9070] text-xs font-mono">@</span>
                        <input
                          type="email"
                          name="email"
                          placeholder="richard@wrightwellness.co.uk"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full bg-[#fdfcf8] border border-[#d1d9cf] text-xs rounded-xl p-2.5 pl-8 text-[#1a241a] focus:outline-hidden focus:border-[#4a5d4a] focus:ring-1 focus:ring-[#4a5d4a] transition-all font-mono"
                        />
                      </div>
                      {formErrors.email && (
                        <span className="text-[10px] text-rose-700 font-bold mt-1 block">{formErrors.email}</span>
                      )}
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-[#5a6b5a] block mb-1">Mobile / Direct Phone Number</label>
                      <div className="relative">
                        <span className="absolute left-3 top-2.5 text-[#5a6b5a] text-xs font-mono">📞</span>
                        <input
                          type="tel"
                          name="phone"
                          placeholder="e.g. 07700 900077"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full bg-[#fdfcf8] border border-[#d1d9cf] text-xs rounded-xl p-2.5 pl-8 text-[#1a241a] focus:outline-hidden focus:border-[#4a5d4a] focus:ring-1 focus:ring-[#4a5d4a] transition-all font-sans"
                        />
                      </div>
                      {formErrors.phone && (
                        <span className="text-[10px] text-rose-700 font-bold mt-1 block">{formErrors.phone}</span>
                      )}
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-[#5a6b5a] block mb-1">Trading Postcode (For Survey Schedule)</label>
                      <div className="relative">
                        <span className="absolute left-3 top-2.5 text-[#5a6b5a] text-xs">📍</span>
                        <input
                          type="text"
                          name="postcode"
                          placeholder="e.g. SW1A 1AA"
                          value={formData.postcode}
                          onChange={handleInputChange}
                          className="w-full bg-[#fdfcf8] border border-[#d1d9cf] text-xs rounded-xl p-2.5 pl-8 text-[#1a241a] uppercase focus:outline-hidden focus:border-[#4a5d4a] focus:ring-1 focus:ring-[#4a5d4a] transition-all font-mono"
                        />
                      </div>
                      {formErrors.postcode && (
                        <span className="text-[10px] text-rose-700 font-bold mt-1 block">{formErrors.postcode}</span>
                      )}
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-[#5a6b5a] block mb-1 font-mono">Commercial Sector Category</label>
                      <select
                        name="locationType"
                        value={formData.locationType}
                        onChange={handleInputChange}
                        className="w-full bg-[#fdfcf8] text-xs rounded-xl p-2.5 border border-[#d1d9cf] text-[#1a241a] focus:outline-hidden focus:border-[#4a5d4a]"
                      >
                        {locationTypes.map((t) => (
                          <option key={t} value={t} className="bg-white text-[#1a241a] text-xs p-1">
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-[#5a6b5a] block mb-1">Custom Requirements / Placements Details</label>
                    <textarea
                      name="message"
                      rows={3}
                      placeholder="e.g. We want to place an Eco-60 in our active strength-zone. Sockets are nearby. Custom branding wrap needed."
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full bg-[#fdfcf8] border border-[#d1d9cf] text-xs rounded-xl p-2.5 text-[#1a241a] focus:outline-hidden focus:border-[#4a5d4a] focus:ring-1 focus:ring-[#4a5d4a] transition-all"
                    />
                  </div>

                  <div className="flex items-start space-x-2 text-[10px] text-[#5a6b5a] pt-1">
                    <input
                      type="checkbox"
                      id="newsletterForm"
                      name="subscribeNewsletter"
                      checked={formData.subscribeNewsletter}
                      onChange={(e) => setFormData(p => ({ ...p, subscribeNewsletter: e.target.checked }))}
                      className="mt-0.5 accent-[#4a5d4a]"
                    />
                    <label htmlFor="newsletterForm" className="select-none cursor-pointer text-[#2d3a2d]">
                      I agree to submit this registration form and consent to being contacted for a zero-obligation UK physical site survey of our property.
                    </label>
                  </div>

                  {/* Submission triggers */}
                  <button
                    type="submit"
                    className="w-full py-4 bg-[#4a5d4a] hover:bg-[#3c4a3c] text-[#fdfcf8] font-bold rounded-xl shadow-md mt-4 flex items-center justify-center space-x-2 text-sm transition-colors cursor-pointer"
                    disabled={isSubmitting}
                  >
                    <span>{isSubmitting ? 'Transmitting Registration Details...' : 'Request Free On-Site Survey Now'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
