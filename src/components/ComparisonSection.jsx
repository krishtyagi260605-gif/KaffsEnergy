import React from 'react';
import { Check } from './Icons';

export default function ComparisonSection() {
  const comparisons = [
    {
      feature: 'Speed of Focus',
      kaffs: '3–5 Minutes (Direct Oral)',
      energyDrinks: '30–45 Minutes',
      coffee: '25–40 Minutes',
    },
    {
      feature: 'Sugar & Calories',
      kaffs: '0g Sugar • 0 Calories',
      energyDrinks: '27g–54g High Sugar',
      coffee: '0–25g (Milk & Sugar)',
    },
    {
      feature: 'Liquid Volume & Bloat',
      kaffs: 'Zero liquid • Dry strip',
      energyDrinks: '250ml–500ml heavy can',
      coffee: '200ml–350ml hot/cold cup',
    },
    {
      feature: 'Portability',
      kaffs: 'Fits flat in phone case / wallet',
      energyDrinks: 'Needs backpack or fridge',
      coffee: 'Spills easily in car/metro',
    },
    {
      feature: 'Afternoon Crash',
      kaffs: 'Clean drop-off, no crash',
      energyDrinks: 'Severe sugar insulin crash',
      coffee: 'Late afternoon fatigue dip',
    },
    {
      feature: 'Cost Per Serving',
      kaffs: '₹33.90 – ₹39.00',
      energyDrinks: '₹125 – ₹160 / can',
      coffee: '₹180 – ₹280 / cup',
    },
  ];

  return (
    <section id="compare" className="py-20 sm:py-28 bg-[#FAFAFA] dark:bg-[#0B0D12] text-neutral-900 dark:text-neutral-100 border-t border-neutral-200/80 dark:border-white/[0.08] transition-colors duration-200">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-200/60 dark:bg-white/10 text-xs font-semibold text-neutral-700 dark:text-neutral-300">
            <span>The Daily Math</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
            Why Switch From Coffee & Drinks?
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Everything you need from caffeine, without the sugar crash, stained teeth, or ₹250 cafe bills.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto rounded-3xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#131620] shadow-sm">
          <table className="w-full text-left border-collapse min-w-[580px] text-xs">
            <thead>
              <tr className="border-b border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-white/[0.02]">
                <th className="p-4 sm:p-5 font-bold uppercase text-neutral-500 dark:text-neutral-400 w-2/5">
                  Comparison Metric
                </th>
                <th className="p-4 sm:p-5 font-black text-sm text-neutral-900 dark:text-white bg-neutral-100/70 dark:bg-white/10 border-x border-neutral-200 dark:border-white/10 text-center w-1/4">
                  ⚡ KAFF'S STRIP
                </th>
                <th className="p-4 sm:p-5 font-bold uppercase text-neutral-500 dark:text-neutral-400 text-center w-1/5">
                  Energy Drinks
                </th>
                <th className="p-4 sm:p-5 font-bold uppercase text-neutral-500 dark:text-neutral-400 text-center w-1/5">
                  Cafe Coffee
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 dark:divide-white/[0.05]">
              {comparisons.map((row, idx) => (
                <tr key={idx} className="hover:bg-neutral-50/50 dark:hover:bg-white/[0.02] transition-colors">
                  <td className="p-4 sm:p-5 font-medium text-neutral-900 dark:text-white">
                    {row.feature}
                  </td>
                  <td className="p-4 sm:p-5 font-bold text-emerald-600 dark:text-emerald-400 bg-neutral-50/80 dark:bg-white/[0.06] border-x border-neutral-200 dark:border-white/10 text-center">
                    <span className="inline-flex items-center justify-center gap-1">
                      <Check className="w-3.5 h-3.5" />
                      <span>{row.kaffs}</span>
                    </span>
                  </td>
                  <td className="p-4 sm:p-5 text-neutral-500 dark:text-neutral-400 text-center font-normal">
                    {row.energyDrinks}
                  </td>
                  <td className="p-4 sm:p-5 text-neutral-500 dark:text-neutral-400 text-center font-normal">
                    {row.coffee}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </section>
  );
}
