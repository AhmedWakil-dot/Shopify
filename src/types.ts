export interface ProductCustomization {
  color: string; // 'green' | 'black' | 'white' | 'custom'
  includeCashless: boolean;
  includeCamera: boolean;
  extendedWarranty: boolean;
  smartTelemetry: boolean;
}

export interface MachineSpecification {
  slots: number;
  capacity: string;
  dimensions: string;
  weight: string;
  power: string;
  screen: string;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  basePrice: number;
  image: string;
  popular?: boolean;
  specs: MachineSpecification;
  category: string;
}

export interface CartItem {
  id: string; // unique item id including selections
  product: Product;
  customization: ProductCustomization;
  quantity: number;
}

export interface LeadFormData {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  locationType: string;
  message: string;
  subscribeNewsletter: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
  logoText: string;
  avatar?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}
