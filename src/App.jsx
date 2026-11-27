import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SituationsSection from './components/SituationsSection';
import ProductShowcase from './components/ProductShowcase';
import ReviewsSection from './components/ReviewsSection';
import HowItWorks from './components/HowItWorks';
import ComparisonSection from './components/ComparisonSection';
import ProductFeature from './components/ProductFeature';
import FAQSection from './components/FAQSection';
import BrandClosing from './components/BrandClosing';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import MobileStickyBar from './components/MobileStickyBar';
import AdminPortal from './components/AdminPortal';

export default function App() {
  const [isAdminRoute, setIsAdminRoute] = useState(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      return path === '/admin' || path === '/admin/' || hash === '#admin';
    }
    return false;
  });

  useEffect(() => {
    const handleRouteChange = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      setIsAdminRoute(path === '/admin' || path === '/admin/' || hash === '#admin');
    };

    window.addEventListener('popstate', handleRouteChange);
    window.addEventListener('hashchange', handleRouteChange);
    return () => {
      window.removeEventListener('popstate', handleRouteChange);
      window.removeEventListener('hashchange', handleRouteChange);
    };
  }, []);

  const handleExitAdmin = () => {
    if (typeof window !== 'undefined' && window.history) {
      window.history.pushState(null, '', '/');
    }
    setIsAdminRoute(false);
  };

  if (isAdminRoute) {
    return <AdminPortal onExit={handleExitAdmin} />;
  }

  return (
    <ThemeProvider>
      <CartProvider>
        <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#0B0D12] text-neutral-900 dark:text-neutral-100 font-sans selection:bg-neutral-900 selection:text-white dark:selection:bg-white dark:selection:text-black transition-colors duration-200">
          
          {/* Navigation Bar with Light/Dark/System Theme Toggle & Cart */}
          <Navbar />

          {/* 01 — Hero (Top Emotion: Why Buy, 30s Dissolve, Relatable Hook, 4.9 Rating) */}
          <HeroSection />

          {/* 02 — Everyday Situations (3 PM Slump, Highway Drives, Pre-Workout, Deep Work) */}
          <SituationsSection />

          {/* 03 — Shop Early Black Friday (5-Pack ₹195, 10-Pack ₹339 — 15% OFF) */}
          <ProductShowcase />

          {/* 04 — Verified Customer Reviews (21 Reviews, 4.9 Rating, Interactive Review Modal) */}
          <ReviewsSection />

          {/* 05 — How It Works (Slide Out, Place on Tongue, 30s Dissolve, Clean Focus) */}
          <HowItWorks />

          {/* 06 — Real-World Comparison (KAFF'S vs Energy Drinks vs Cafe Coffee) */}
          <ComparisonSection />

          {/* 07 — Product Specifications Downward (Packaging Nutrition Breakdown & Nootropics) */}
          <ProductFeature />

          {/* 08 — Frequently Asked Questions */}
          <FAQSection />

          {/* 09 — Final Human Brand Closing */}
          <BrandClosing />

          {/* 10 — Clean Footer with Legal Policies & FSSAI Licensing */}
          <Footer />

          {/* Mobile Floating Quick-Buy Bar */}
          <MobileStickyBar />

          {/* E-Commerce Drawer & Checkout Modals (Cashfree + founder001 Free Pass) */}
          <CartDrawer />
          <CheckoutModal />

        </div>
      </CartProvider>
    </ThemeProvider>
  );
}
