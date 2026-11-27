import React from 'react';
import { ShieldCheck } from './Icons';

export default function ProductFeature() {
  const nutritionFacts = [
    { name: 'Caffeine', amount: '40mg', note: 'Clean alertness' },
    { name: 'L-Theanine', amount: '10mg', note: 'Smooth, jitter-free focus' },
    { name: 'Vitamin B6', amount: '1mg', note: '52.6% RDA' },
    { name: 'Vitamin B12', amount: '1mcg', note: '45.5% RDA' },
    { name: 'Sugar', amount: '0g', note: 'Zero calorie crash' },
  ];

  return (
    <section
      id="specifications"
      className="scroll-mt-24 py-14 sm:py-20 px-4 sm:px-6 bg-[#F7F9FB] dark:bg-[#080D14] text-[#0A121C] dark:text-slate-100 border-t border-slate-200/80 dark:border-white/[0.08] transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Clean Obsidian Packaging Preview */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#04070C] border border-slate-200/80 dark:border-white/10 overflow-hidden shadow-lg">
              <div className="relative h-72 sm:h-80 w-full flex items-center justify-center overflow-hidden bg-[#030509]">
                <img
                  src="/brand/kaffs-pack-10.png"
                  alt="KAFF'S Energy Packaging Label Specs"
                  className="w-full h-full object-contain scale-[1.04] translate-y-1"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04070C] via-transparent to-[#04070C]/35" />
                <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#04070C] to-transparent" />
              </div>

              <div className="px-5 py-3.5 bg-[#091119] border-t border-white/10 flex items-center justify-between text-[11px] text-slate-300">
                <span className="flex items-center gap-1.5 font-medium">
                  <ShieldCheck className="w-4 h-4 text-[#4AD0EE]" />
                  FSSAI Lic. 11220302000169
                </span>
                <span className="font-bold text-[#4AD0EE]">GMP Certified</span>
              </div>
            </div>
          </div>

          {/* Right: Packaging Nutrition Facts */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0E92B2] dark:text-[#4AD0EE]">
                Inside Every Strip
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0A121C] dark:text-white leading-tight">
                Balanced formula printed right on the box.
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Simple active ingredients engineered to boost Energy, Focus, Mind, and Endurance cleanly without fillers or sugar.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden bg-white dark:bg-[#0F1722]">
              <div className="px-4 py-3 bg-slate-50 dark:bg-white/[0.04] border-b border-slate-200 dark:border-white/10 font-bold text-xs uppercase tracking-wide text-slate-600 dark:text-slate-300">
                Nutritional Facts (Per Strip)
              </div>
              <div className="divide-y divide-slate-100 dark:divide-white/[0.05] text-xs">
                {nutritionFacts.map((row, i) => (
                  <div key={i} className="px-4 py-3 flex items-center justify-between">
                    <span className="font-semibold text-[#0A121C] dark:text-slate-200">
                      {row.name}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="font-extrabold text-[#0A121C] dark:text-white">
                        {row.amount}
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        {row.note}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-[#0F1722] border border-slate-200 dark:border-white/10 text-xs text-slate-600 dark:text-slate-300">
              <span className="font-bold text-[#0A121C] dark:text-white">
                Directions:
              </span>{' '}
              Place one strip on tongue. Dissolves in 30 seconds. Not recommended for children, pregnant or lactating women.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
