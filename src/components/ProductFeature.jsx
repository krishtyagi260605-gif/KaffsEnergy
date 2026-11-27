import React from 'react';

export default function ProductFeature() {
  const nutritionFacts = [
    { name: 'Caffeine', amount: '40mg', rda: 'Pure Alertness' },
    { name: 'L-Theanine', amount: '10mg', rda: 'Smooth, Jitter-Free Focus' },
    { name: 'Vitamin B6', amount: '1mg', rda: '52.6% RDA (Cognitive Drive)' },
    { name: 'Vitamin B12', amount: '1mcg', rda: '45.5% RDA (Cellular Energy)' },
    { name: 'Sugar', amount: '0g', rda: 'Zero Calorie Crash' },
  ];

  return (
    <section id="specifications" className="py-20 sm:py-28 bg-white dark:bg-[#0E1017] text-neutral-900 dark:text-neutral-100 border-t border-neutral-200/80 dark:border-white/[0.08] transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Product Packaging Visual */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative w-full max-w-sm p-6 rounded-3xl bg-neutral-50 dark:bg-[#131620] border border-neutral-200/90 dark:border-white/10 shadow-sm flex flex-col items-center">
              <img
                src="/brand/kaffs-pack-10.png"
                alt="KAFF'S Energy 40mg Caffeine Strip Box"
                className="w-full max-w-[260px] h-auto object-contain filter drop-shadow-md hover:scale-102 transition-transform duration-500"
                loading="lazy"
              />

              <div className="w-full pt-4 mt-4 border-t border-neutral-200 dark:border-white/10 flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
                <span>FSSAI Lic. 11220302000169</span>
                <span className="font-semibold text-neutral-700 dark:text-neutral-300">GMP Certified</span>
              </div>
            </div>
          </div>

          {/* Right: Clean Formulation Copy & Nutrition Breakdown */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 dark:bg-white/[0.06] text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                <span>Authentic Formulation Facts</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-neutral-900 dark:text-white leading-[1.1]">
                Bioactive nootropics. <br />
                <span className="text-neutral-500 dark:text-neutral-400">
                  Zero fillers or sugar.
                </span>
              </h2>
              <p className="text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                Formulated to deliver steady alertness without the heart-flutter or afternoon crash. Directly from the packaging label:
              </p>
            </div>

            {/* Packaging Benefits Pillars */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
              <span className="px-3.5 py-1.5 rounded-full bg-neutral-100 dark:bg-white/[0.06] text-neutral-800 dark:text-neutral-200 font-semibold border border-neutral-200 dark:border-white/10">
                ⚡ ENERGY
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-neutral-100 dark:bg-white/[0.06] text-neutral-800 dark:text-neutral-200 font-semibold border border-neutral-200 dark:border-white/10">
                🎯 FOCUS
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-neutral-100 dark:bg-white/[0.06] text-neutral-800 dark:text-neutral-200 font-semibold border border-neutral-200 dark:border-white/10">
                🧠 MIND
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-neutral-100 dark:bg-white/[0.06] text-neutral-800 dark:text-neutral-200 font-semibold border border-neutral-200 dark:border-white/10">
                🏃 ENDURANCE
              </span>
            </div>

            {/* Nutrition Breakdown Card */}
            <div className="rounded-2xl border border-neutral-200 dark:border-white/10 overflow-hidden bg-neutral-50/50 dark:bg-[#131620]">
              <div className="p-3.5 bg-neutral-100 dark:bg-white/5 border-b border-neutral-200 dark:border-white/10 font-bold text-xs uppercase tracking-wide text-neutral-700 dark:text-neutral-300">
                Nutritional Facts (Per Strip)
              </div>
              <div className="divide-y divide-neutral-200/60 dark:divide-white/[0.05] text-xs">
                {nutritionFacts.map((row, i) => (
                  <div key={i} className="p-3.5 flex items-center justify-between">
                    <span className="font-semibold text-neutral-800 dark:text-neutral-200">
                      {row.name}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-neutral-900 dark:text-white">
                        {row.amount}
                      </span>
                      <span className="text-[11px] text-neutral-500 dark:text-neutral-400 font-medium">
                        ({row.rda})
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Usage Instructions from Box */}
            <div className="p-4 rounded-2xl bg-neutral-100/60 dark:bg-white/[0.04] border border-neutral-200 dark:border-white/10 text-xs text-neutral-600 dark:text-neutral-300 space-y-1">
              <span className="font-bold text-neutral-900 dark:text-white block">
                Official Packaging Directions:
              </span>
              <p>
                "Place one strip on tongue. Dissolves in 30s. Not recommended for children, pregnant or lactating women."
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
