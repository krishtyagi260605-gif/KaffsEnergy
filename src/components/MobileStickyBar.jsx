import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { PACK_10_MRP, PACK_10_SALE_PRICE } from '../data/packaging';
import { ShoppingBag, ArrowRight } from './Icons';

export default function MobileStickyBar() {
  const { isCartOpen, isCheckoutOpen, totalItemCount, setIsCartOpen } = useCart();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 360);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible || isCartOpen || isCheckoutOpen) return null;

  const scrollToShop = () => {
    const el = document.getElementById('shop');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <aside
      aria-label="Quick Order Bar"
      className="fixed bottom-0 left-0 right-0 z-40 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden"
    >
      <div className="max-w-md mx-auto bg-white/95 dark:bg-[#0F1722]/95 backdrop-blur-lg border border-slate-200 dark:border-white/15 rounded-2xl p-3 px-4 flex items-center justify-between shadow-xl">
        <div className="space-y-0.5">
          <div className="text-[10px] uppercase font-bold text-[#1F8E6B] dark:text-[#54C29F]">
            Pack of 10 Strips • Christmas 20% OFF
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-extrabold text-[#0A121C] dark:text-white">
              ₹{PACK_10_SALE_PRICE}
            </span>
            <span className="text-[11px] text-slate-400 line-through">₹{PACK_10_MRP}</span>
            <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">Free Shipping</span>
          </div>
        </div>

        {totalItemCount > 0 ? (
          <button
            onClick={() => setIsCartOpen(true)}
            className="py-2.5 px-4 rounded-full bg-[#0A121C] text-white dark:bg-[#54C29F] dark:text-[#0A121C] font-bold text-xs uppercase flex items-center gap-1.5 shadow-sm active:scale-95 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Bag ({totalItemCount})</span>
          </button>
        ) : (
          <button
            onClick={scrollToShop}
            className="py-2.5 px-4 rounded-full bg-[#0A121C] text-white dark:bg-[#54C29F] dark:text-[#0A121C] font-bold text-xs uppercase flex items-center gap-1 shadow-sm active:scale-95 cursor-pointer"
          >
            <span>Order Now</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        )}
      </div>
    </aside>
  );
}
