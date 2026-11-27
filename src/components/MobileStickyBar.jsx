import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingBag, ArrowRight } from './Icons';

export default function MobileStickyBar() {
  const { isCartOpen, isCheckoutOpen, totalItemCount, setIsCartOpen } = useCart();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past 300px
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible || isCartOpen || isCheckoutOpen) return null;

  const scrollToShop = () => {
    const el = document.getElementById('shop');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <aside 
      aria-label="Quick Mobile Pre-Order Bar"
      className="fixed bottom-0 left-0 right-0 z-40 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-gradient-to-t from-white via-white/95 to-transparent dark:from-[#0B0D12] dark:via-[#0B0D12]/95 backdrop-blur-xl md:hidden transition-all duration-300"
    >
      <div className="max-w-md mx-auto bg-white/95 dark:bg-[#131620]/95 border border-neutral-200 dark:border-white/10 rounded-2xl p-3 px-4 flex items-center justify-between shadow-2xl">
        
        {/* Left Info */}
        <div className="space-y-0.5">
          <div className="text-[10.5px] uppercase font-bold text-neutral-700 dark:text-neutral-300">
            🖤 Early Black Friday • 15% OFF
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-base font-extrabold text-neutral-900 dark:text-white">FROM ₹195</span>
            <span className="text-[11px] text-neutral-400 line-through">₹229</span>
            <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">Free Shipping</span>
          </div>
        </div>

        {/* Right CTA Button */}
        <div className="flex items-center gap-2">
          {totalItemCount > 0 ? (
            <button
              onClick={() => setIsCartOpen(true)}
              className="py-2.5 px-4 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 font-bold text-xs uppercase flex items-center gap-1.5 shadow-md active:scale-95 transition-transform cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>BAG ({totalItemCount})</span>
            </button>
          ) : (
            <button
              onClick={scrollToShop}
              className="py-2.5 px-4 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 font-bold text-xs uppercase flex items-center gap-1 shadow-md active:scale-95 transition-transform cursor-pointer"
            >
              <span>CLAIM</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </div>

      </div>
    </aside>
  );
}
