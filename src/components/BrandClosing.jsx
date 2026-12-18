import React from 'react';
import { ArrowRight } from './Icons';

export default function BrandClosing() {
  const scrollToShop = () => {
    const el = document.getElementById('shop');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 bg-[#080D14] text-white border-t border-white/10">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div className="space-y-1.5">
          <div className="text-xs font-bold uppercase tracking-wider text-[#54C29F]">
            Batch 001 • 15% Early Black Friday OFF
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Ready to carry focus in your pocket?
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Pack of 10 Strips • ₹399 (MRP ₹469) • Free delivery across India.
          </p>
        </div>

        <button
          onClick={scrollToShop}
          className="px-7 py-3.5 rounded-full bg-[#54C29F] text-[#0A121C] hover:bg-[#6ad4b2] font-bold text-xs uppercase tracking-wider transition-all inline-flex items-center gap-2 shrink-0 cursor-pointer active:scale-95 shadow-lg"
        >
          <span>Shop Pack of 10 — ₹399</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </section>
  );
}
