import React from 'react';
import { ArrowRight } from './Icons';

export default function BrandClosing() {
  const scrollToShop = () => {
    const el = document.getElementById('shop');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-24 sm:py-36 bg-white dark:bg-[#0E1017] border-t border-neutral-200/80 dark:border-white/[0.08] relative overflow-hidden text-center transition-colors duration-200">
      <div className="max-w-3xl mx-auto px-6 sm:px-8 space-y-6">
        
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 dark:bg-white/[0.06] text-xs font-semibold text-neutral-700 dark:text-neutral-300">
          <span>Batch 001 Allocation Live</span>
        </div>

        <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-neutral-900 dark:text-white leading-[1.08]">
          Focus that moves as fast <br />
          <span className="text-neutral-500 dark:text-neutral-400">
            as the rest of your life.
          </span>
        </h2>

        <p className="text-base text-neutral-600 dark:text-neutral-300 max-w-lg mx-auto font-normal">
          Keep a pack in your wallet, car, or gym bag. Clean energy whenever you need it most.
        </p>

        <div className="pt-4">
          <button
            onClick={scrollToShop}
            className="px-8 sm:px-10 py-4 sm:py-4.5 rounded-full bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 font-bold text-xs uppercase tracking-wider transition-all inline-flex items-center gap-2.5 shadow-xl active:scale-95 cursor-pointer"
          >
            <span>CLAIM EARLY BLACK FRIDAY • FROM ₹195</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </section>
  );
}
