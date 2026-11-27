import React from 'react';
import { Check } from './Icons';

export default function ComparisonSection() {
  const comparisons = [
    {
      feature: 'Time to Focus',
      kaffs: '3–5 Minutes (Oral)',
      energyDrinks: '30–45 Minutes',
      coffee: '25–40 Minutes',
    },
    {
      feature: 'Sugar & Calories',
      kaffs: '0g Sugar • 0 kcal',
      energyDrinks: '27g–54g Sugar',
      coffee: '0–25g (Milk/Sugar)',
    },
    {
      feature: 'Liquid & Portability',
      kaffs: 'Zero liquid • Wallet sized',
      energyDrinks: '250ml–500ml can',
      coffee: '250ml spillable cup',
    },
    {
      feature: 'Energy Crash',
      kaffs: 'Clean drop-off, no crash',
      energyDrinks: 'Heavy sugar crash',
      coffee: 'Afternoon dip',
    },
    {
      feature: 'Cost Per Serving',
      kaffs: '₹33.90 – ₹39.00',
      energyDrinks: '₹125 – ₹160',
      coffee: '₹180 – ₹280',
    },
  ];

  return (
    <section
      id="compare"
      className="scroll-mt-24 py-14 sm:py-20 px-4 sm:px-6 bg-white dark:bg-[#0C121B] text-[#0A121C] dark:text-slate-100 border-t border-slate-200/80 dark:border-white/[0.08] transition-colors duration-200"
    >
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0E92B2] dark:text-[#4AD0EE]">
            Side By Side
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0A121C] dark:text-white">
            Why Switch From Coffee & Energy Cans?
          </h2>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/10 bg-[#F7F9FB] dark:bg-[#0F1722] shadow-xs">
          <table className="w-full text-left border-collapse min-w-[540px] text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03]">
                <th className="p-4 font-bold uppercase text-slate-500 dark:text-slate-400 w-1/3">
                  Comparison
                </th>
                <th className="p-4 font-extrabold text-sm text-[#0A121C] dark:text-white bg-[#4AD0EE]/15 dark:bg-[#4AD0EE]/15 border-x border-[#0E92B2]/20 dark:border-[#4AD0EE]/25 text-center w-1/4">
                  KAFF'S Strips
                </th>
                <th className="p-4 font-bold uppercase text-slate-500 dark:text-slate-400 text-center w-1/5">
                  Energy Drinks
                </th>
                <th className="p-4 font-bold uppercase text-slate-500 dark:text-slate-400 text-center w-1/5">
                  Cafe Coffee
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/70 dark:divide-white/[0.06]">
              {comparisons.map((row, idx) => (
                <tr key={idx}>
                  <td className="p-4 font-semibold text-[#0A121C] dark:text-white">
                    {row.feature}
                  </td>
                  <td className="p-4 font-bold text-[#097B96] dark:text-[#4AD0EE] bg-[#4AD0EE]/10 dark:bg-[#4AD0EE]/[0.08] border-x border-[#0E92B2]/15 dark:border-[#4AD0EE]/20 text-center">
                    <span className="inline-flex items-center justify-center gap-1.5">
                      <Check className="w-3.5 h-3.5 shrink-0" />
                      <span>{row.kaffs}</span>
                    </span>
                  </td>
                  <td className="p-4 text-slate-500 dark:text-slate-400 text-center">
                    {row.energyDrinks}
                  </td>
                  <td className="p-4 text-slate-500 dark:text-slate-400 text-center">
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
