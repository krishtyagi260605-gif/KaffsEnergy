import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SituationsSection from './components/SituationsSection';
import ProductShowcase from './components/ProductShowcase';
import ProductFeature from './components/ProductFeature';
import HowItWorks from './components/HowItWorks';
import ComparisonSection from './components/ComparisonSection';
import ReviewsSection from './components/ReviewsSection';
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
        <div className="min-h-screen bg-[#F7F9FB] dark:bg-[#080D14] text-[#0A121C] dark:text-slate-100 font-sans selection:bg-[#4AD0EE] selection:text-[#0A121C] transition-colors duration-200">
          <Navbar />
          <HeroSection />
          <SituationsSection />
          <ProductShowcase />
          <ProductFeature />
          <HowItWorks />
          <ComparisonSection />
          <ReviewsSection />
          <FAQSection />
          <BrandClosing />
          <Footer />
          <MobileStickyBar />
          <CartDrawer />
          <CheckoutModal />
        </div>
      </CartProvider>
    </ThemeProvider>
  );
}
