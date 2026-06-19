import { useState, useEffect } from 'react';
import { Product, ProductCustomization, CartItem } from './types';

// Importing Custom Sub-components
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import ProductCatalog from './components/ProductCatalog';
import Calculator from './components/Calculator';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import LeadContactForm from './components/LeadContactForm';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import ShopifyThemeHub from './components/ShopifyThemeHub';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isShopifyOpen, setIsShopifyOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  // Load cart from localStorage on mount (safe client-side check)
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('ecovending_quoted_cart');
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      }
    } catch (e) {
      console.warn('Failed to parse saved quoted cart:', e);
    }
  }, []);

  // Save cart to localStorage when changed
  const saveCartToStorage = (updatedCart: CartItem[]) => {
    setCartItems(updatedCart);
    try {
      localStorage.setItem('ecovending_quoted_cart', JSON.stringify(updatedCart));
    } catch (e) {
      console.warn('Failed to save quoted cart:', e);
    }
  };

  // Add customized machine to quote list
  const handleAddToCart = (product: Product, customization: ProductCustomization) => {
    // Generate unique ID based on chosen specifications to avoid combining mismatched custom types
    const specSignature = [
      product.id,
      customization.color,
      customization.includeCashless ? 'cashless' : 'no-cashless',
      customization.includeCamera ? 'cam' : 'no-cam',
      customization.extendedWarranty ? 'warranty' : 'no-warranty',
      customization.smartTelemetry ? 'telemetry' : 'no-telemetry'
    ].join('-');

    const existingIndex = cartItems.findIndex((item) => item.id === specSignature);

    if (existingIndex > -1) {
      const updated = [...cartItems];
      updated[existingIndex].quantity += 1;
      saveCartToStorage(updated);
    } else {
      const newItem: CartItem = {
        id: specSignature,
        product,
        customization,
        quantity: 1
      };
      saveCartToStorage([...cartItems, newItem]);
    }

    // Automatically slider reveal the quoted cart panel
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (itemId: string, newQty: number) => {
    if (newQty < 1) return;
    const updated = cartItems.map((item) => {
      if (item.id === itemId) {
        return { ...item, quantity: newQty };
      }
      return item;
    });
    saveCartToStorage(updated);
  };

  const handleRemoveItem = (itemId: string) => {
    const updated = cartItems.filter((item) => item.id !== itemId);
    saveCartToStorage(updated);
  };

  const handleClearCart = () => {
    saveCartToStorage([]);
  };

  // Smooth scroll helper
  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Track active section on scroll to update Header Indicators
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'features', 'catalog', 'calculator', 'faq', 'contact'];
      const scrollPosition = window.scrollY + 160;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="bg-natural-bg min-h-screen text-natural-text-primary selection:bg-natural-green-light selection:text-natural-green-dark overflow-x-hidden antialiased">
      {/* 1. Navbar */}
      <Header
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onScrollToSection={handleScrollToSection}
        activeSection={activeSection}
        onOpenShopify={() => setIsShopifyOpen(true)}
      />

      {/* 2. Brand Hero Section */}
      <Hero onScrollToSection={handleScrollToSection} />

      {/* 3. Core Features Spec Grid */}
      <Features />

      {/* 4. Interactive Machines Showroom (customisable models) */}
      <ProductCatalog onAddToCart={handleAddToCart} />

      {/* 5. Vending Margins ROI & Breakeven Calculator */}
      <Calculator />

      {/* 6. Partner/Corporate testimonial references */}
      <Testimonials />

      {/* 7. Collapsible filter FAQ answers book */}
      <FAQ />

      {/* 8. Registration contact portal for site survey schedule */}
      <LeadContactForm />

      {/* 9. Corporate Legal compliant bottom footer block */}
      <Footer onScrollToSection={handleScrollToSection} />

      {/* 10. Floating shopping items list Drawer context */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* 11. Shopify Theme Integration and Exporter modal hub */}
      <ShopifyThemeHub
        isOpen={isShopifyOpen}
        onClose={() => setIsShopifyOpen(false)}
      />
    </div>
  );
}
