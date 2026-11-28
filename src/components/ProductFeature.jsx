import React from 'react';
import { ShieldCheck } from './Icons';

export default function ProductFeature() {
  const ingredients = [
    {
      name: 'Natural Caffeine',
      dose: '40mg',
      description:
        'Just the right amount of clean, balanced energy to give you a smooth lift and help you lock into your zone.',
    },
    {
      name: 'L-Theanine',
      dose: '10mg',
      description:
        'Naturally found in green tea, it softens the edge of caffeine so you stay focused and calm without jitters.',
    },
    {
      name: 'Vitamin B6',
      dose: '1mg (52.6% RDA)',
      description:
        'Essential for a steady state of mind—supporting normal cognitive function when deadlines pile up.',
    },
    {
      name: 'Vitamin B12',
      dose: '1mcg (45.5% RDA)',
      description:
        'Helps your body turn everyday nutrition into real cellular energy so you power through without slumps.',
    },
  ];

  return (
    <section
      id="specifications"
      className="scroll-mt-24 py-14 sm:py-20 px-4 sm:px-6 bg-[#F7F9FB] dark:bg-[#080D14] text-[#0A121C] dark:text-slate-100 border-t border-slate-200/80 dark:border-white/[0.08] transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto space-y-10">
        {/* NeuroGum-inspired Clean Ingredients Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0E92B2] dark:text-[#4AD0EE]">
            Ingredients
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0A121C] dark:text-white leading-tight">
            Clean ingredients, zero crash.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Four active ingredients inside a sugar-free strip designed to keep your energy smooth, sharp, and steady.
          </p>
        </div>

        {/* 4 Ingredient Cards in Conversational Non-AI Tone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ingredients.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white dark:bg-[#0F1722] border border-slate-200/80 dark:border-white/[0.08] flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-extrabold text-[#0A121C] dark:text-white">
                    {item.name}
                  </h3>
                </div>
                <span className="inline-block text-xs font-bold px-2.5 py-1 rounded-full bg-[#4AD0EE]/15 text-[#097B96] dark:text-[#4AD0EE]">
                  {item.dose}
                </span>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Packaging Specs & Usage Bar */}
        <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0F1722] border border-slate-200/80 dark:border-white/[0.08] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs">
          <div className="space-y-1">
            <span className="font-bold text-[#0A121C] dark:text-white">
              Directions & Nutrition Label:
            </span>
            <p className="text-slate-600 dark:text-slate-300">
              Place one strip on your tongue—dissolves in 30s. Sugar 0g • Energy • Focus • Mind • Endurance.
            </p>
          </div>

          <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-600 dark:text-slate-300 shrink-0">
            <span className="inline-flex items-center gap-1.5 text-[#0E92B2] dark:text-[#4AD0EE]">
              <ShieldCheck className="w-4 h-4" />
              FSSAI Lic. 11220302000169
            </span>
            <span>•</span>
            <span>GMP Certified</span>
          </div>
        </div>
      </div>
    </section>
  );
}
