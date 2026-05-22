import { Product, Testimonial, FAQItem } from './types';

export const COLOR_OPTIONS = [
  { id: 'green', name: 'Classic Eco Green', price: 0, class: 'bg-[#1e3f20] border-[#2e5d31]' },
  { id: 'black', name: 'Cyber Stealth Black', price: 150, class: 'bg-[#171717] border-[#2a2a2a]' },
  { id: 'white', name: 'Alabaster White', price: 150, class: 'bg-stone-100 border-stone-300' },
  { id: 'custom', name: 'Fully Custom Vinyl Wrap', price: 450, class: 'bg-linear-to-tr from-green-500 via-blue-500 to-indigo-500 border-white' }
];

export const UPGRADE_OPTIONS = [
  { id: 'includeCashless', name: 'Nayax Onyx Contactless Reader', price: 350, description: 'Integrate Apple Pay, Google Pay, Visa/Mastercard directly on the machine with cellular capability.' },
  { id: 'includeCamera', name: 'FHD Internal Security Camera', price: 120, description: 'Increasable remote surveillance and photo confirmation when items are collected.' },
  { id: 'extendedWarranty', name: '3-Year Premium Support & Warranty', price: 800, description: 'Covers physical repairs, priority replacement parts, 24/7 on-site service dispatcher in the UK.' },
  { id: 'smartTelemetry', name: 'Smart Telemetry Pro Suite', price: 250, description: 'Cloud stock control, automatic out-of-stock SMS alerts, API hook, remote reboot software.' }
];

export const PRODUCTS: Product[] = [
  {
    id: 'eco-36',
    name: '36 Slot Smart Locker',
    tagline: 'Compact, High-Margin Automated Retailer',
    description: 'The definitive solution for premium high-value items, electronic accessories, custom merchandise, vapes, cosmetics, or hotel convenience essentials. Designed to fit in tight corridors, active lobbies, or boutique shop fronts.',
    basePrice: 2850,
    image: 'https://images.unsplash.com/photo-1590247813693-5541d1c609fd?q=80&w=600&auto=format&fit=crop',
    popular: false,
    category: 'Full-Stand',
    specs: {
      slots: 36,
      capacity: '36 Independent Secure Locker Bays',
      dimensions: '1900mm (H) x 850mm (W) x 450mm (D)',
      weight: '210 kg',
      power: 'Low-energy smart standby 120W (Peak 250W)',
      screen: '15.6" Full HD Interactive Capacitive Touchscreen'
    }
  },
  {
    id: 'eco-60',
    name: '60 Slot Smart Locker',
    tagline: 'The Ultimate Automated Retail Standard',
    description: 'Our most sought-after machine, balancing an extensive inventory with a highly visual grid display. Suited for busy transportation centres, popular retail malls, university campuses, and residential complexes.',
    basePrice: 3950,
    image: 'https://images.unsplash.com/photo-1574634534894-89d7576c8259?q=80&w=600&auto=format&fit=crop',
    popular: true,
    category: 'Full-Stand',
    specs: {
      slots: 60,
      capacity: '60 Modular Configurable Locker Bays',
      dimensions: '1900mm (H) x 1150mm (W) x 550mm (D)',
      weight: '280 kg',
      power: 'Eco-standby sleep 150W (Peak 290W)',
      screen: '21.5" Custom Brightness Widescreen UI with anti-glare'
    }
  },
  {
    id: 'eco-120',
    name: '120 Slot Double Bay Charger',
    tagline: 'Maximum Capacity, Unmatched Presence',
    description: 'A structural double-bay beast constructed for extremely high-volume automated retail or click-and-collect fulfillment. Provides modular locker shelves that can be resized quickly to suit oversized parcels or items.',
    basePrice: 5950,
    image: 'https://images.unsplash.com/photo-1601597111158-2fceff270190?q=80&w=600&auto=format&fit=crop',
    popular: false,
    category: 'Full-Stand',
    specs: {
      slots: 120,
      capacity: '120 Dual-Bay Combined Locker Chambers',
      dimensions: '1900mm (H) x 2100mm (W) x 600mm (D)',
      weight: '460 kg',
      power: 'High-efficiency dual unit 280W (Peak 450W)',
      screen: 'Dual 21.5" Screens (or Single primary with high-speed node)'
    }
  },
  {
    id: 'eco-mounted',
    name: 'Mounted Smart Slimline',
    tagline: 'Ultra-Thin Wall Mounted Automated Retail',
    description: 'Engineering excellence minimized to fit directly onto wall partitions, structural pillars, or outdoor posts. Excellent for compact nightlife, office corridors, fitness gyms, or hotel guest quarters where footprint is critical.',
    basePrice: 1650,
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop',
    popular: false,
    category: 'Mounted',
    specs: {
      slots: 12,
      capacity: '12 High-Security Micro Locker Slots',
      dimensions: '1100mm (H) x 750mm (W) x 280mm (D)',
      weight: '95 kg',
      power: 'Ultra-low standby 45W (Peak 90W)',
      screen: '10.1" Integrated Touchpad Console with RFID'
    }
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Marcus Sterling',
    role: 'Operations Director',
    company: 'Apex Fitness & Gyms Ltd',
    quote: 'We replaced our old traditional coil vending machines with two EcoVending 60-slot lockers. It elevated our lobby instantly. We now sell premium sports protein tubs, shakers, and electronic earbuds with zero staff intervention. Revenue rose by 210% in six months.',
    rating: 5,
    logoText: 'APEX',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 't-2',
    name: 'Sarah Jenkins',
    role: 'Procurement Specialist',
    company: 'Metropoint Co-Working Spaces',
    quote: 'The Mounted Slimline units are absolute game-changers. We have them mounted on every floor offering tech accessories, cables, and organic fuel snacks. The telemetry alerts us only when a slot is empty, saving our facilities team valuable time.',
    rating: 5,
    logoText: 'METRO',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 't-3',
    name: 'Liam Davies',
    role: 'Founder',
    company: 'GreenRoute Hubs UK',
    quote: 'The Custom Vinyl Wrap branding EcoVending created for our brand was pristine. They helped us configure the lockers to accept odd-shaped sustainable goods, and the Nayax contactless payment terminal works brilliantly with zero dropouts.',
    rating: 5,
    logoText: 'GREENROUTE',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How do you restock and configure the slot sizes?',
    answer: 'Our smart lockers feature modular dividers. You can easily remove horizontal partitions or group double slots through the administration interface. When a purchase occurs, the specific electric relay triggers and pops open that locker door softly. Restocking is done securely via an admin access cards/codes or mobile app.',
    category: 'Operation'
  },
  {
    id: 'faq-2',
    question: 'Are the vending machines fully weatherproof?',
    answer: 'The eco-36, eco-60, and eco-120 machines are rated IP54 for indoor and semi-outdoor placements (covered walkways, high-protection train platforms, bus shelters). The heavy-duty 4.0mm industrial steel locks and dual-paned laminated glass protect against physical tampering and heavy rain.',
    category: 'Hardware'
  },
  {
    id: 'faq-3',
    question: 'Is there any monthly fee for using the telemetry system?',
    answer: 'We provide a life-time basic admin console (WIFI connected) for free. If you choose our Smart Telemetry Pro subscription (£25/month), you get cellular 4G fall-back ESIM card integration, instant text alerts when stocks fall below threshold, complete accounting sales charts, custom API Webhooks to sync with Shopify or WooCommerce, and full remote power-cycling diagnostics.',
    category: 'Software'
  },
  {
    id: 'faq-4',
    question: 'What is the standard delivery, installation, and setup timeframe?',
    answer: 'For machines finished in Classic Eco Green or Cyber Stealth, delivery typically takes 7-14 business days across the UK. For custom-branded vinyl wraps, our creative team schedules a digital design proof session within 48 hours, and delivery is accomplished within 15-20 days of proofs approval. Our trained technician team handles the full floor fixing, power integration, and merchant terminal configuration at the site.',
    category: 'Logistics'
  },
  {
    id: 'faq-5',
    question: 'Can we lease these machines instead of outright purchasing?',
    answer: 'Yes! We have competitive commercial leasing and rental Hire-Purchase agreements starting from £45/week for business entities, subject to soft credit approval. Simply complete our customized contact form below and check "Leasing options" to request quotes.',
    category: 'Finance'
  }
];
