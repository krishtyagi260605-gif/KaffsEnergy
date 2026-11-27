import React from 'react';
import { ArrowRight, Check } from './Icons';

export default function SituationsSection() {
  const situations = [
    {
      time: '3:15 PM',
      tag: 'THE AFTERNOON WALL',
      title: 'Back-to-back client calls, zero energy left.',
      description:
        'Cafeteria tea is sugary and causes a crash by 4 PM. Waiting 25 minutes for food delivery is too slow. One Cool Mint strip on your tongue melts in 30 seconds, giving you crisp focus and fresh breath before your camera turns on.',
      benefit: 'Fresh breath + instant alertness in 3 minutes',
      icon: '💼',
    },
    {
      time: '11:45 PM',
      tag: 'NIGHT HIGHWAY DRIVE',
      title: 'Heavy eyelids and 40 kilometers still to go.',
      description:
        'Sipping hot tea or juggling a takeaway cup at 90 km/h is dangerous. Slide out a moisture-sealed strip with one hand from your visor or pocket. Clean alertness without stopping at shady roadside dhabas.',
      benefit: 'One-handed, spill-proof alertness on the road',
      icon: '🚗',
    },
    {
      time: '6:30 PM',
      tag: 'CLEAN PRE-WORKOUT',
      title: 'Ready to lift, without 500ml of water in your gut.',
      description:
        'Chugging a shaker bottle full of artificial pre-workout right before squats leads to acid reflux and stomach slosh. Two strips deliver 80mg caffeine + L-theanine directly into your bloodstream with zero liquid bloat.',
      benefit: 'No stomach sloshing, zero jittery hands',
      icon: '🏋️‍♂️',
    },
    {
      time: '1:30 AM',
      tag: 'DEEP WORK & EXAMS',
      title: 'When your brain needs clarity, not heart-palpitations.',
      description:
        'Energy drinks give you 27g of sugar, racing heartbeats, and a brutal crash 90 minutes later. KAFF’S combines caffeine with calming L-theanine so your mind stays laser-focused, and you can still sleep when you finish.',
      benefit: 'Clean mental drive with zero crash afterward',
      icon: '🧠',
    },
  ];

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="situations"
      className="py-20 sm:py-28 bg-white dark:bg-[#0E1017] text-neutral-900 dark:text-neutral-100 border-t border-neutral-200/80 dark:border-white/[0.08] transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 dark:bg-white/[0.06] text-xs font-semibold text-neutral-700 dark:text-neutral-300">
            <span>Built For Real Life</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-neutral-900 dark:text-white leading-[1.1]">
            Why carry a beverage when <br />
            <span className="text-neutral-500 dark:text-neutral-400">
              all you need is the focus?
            </span>
          </h2>
          <p className="text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
            We love coffee, but hot cups, yellow teeth stains, spilled drinks in cars, and sugar-loaded energy cans don't work in fast moments.
          </p>
        </div>

        {/* 4 Life Scenarios Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {situations.map((item, idx) => (
            <div
              key={idx}
              className="p-7 sm:p-8 rounded-3xl bg-[#F9FAFB] dark:bg-[#131620] border border-neutral-200/80 dark:border-white/[0.08] shadow-[0_2px_12px_rgba(0,0,0,0.02)] hover:border-neutral-400 dark:hover:border-white/20 transition-all flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl">{item.icon}</span>
                    <span className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      {item.tag}
                    </span>
                  </div>
                  <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-neutral-200/60 dark:bg-white/10 text-neutral-700 dark:text-neutral-300">
                    {item.time}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white leading-snug">
                  {item.title}
                </h3>

                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-200/60 dark:border-white/[0.06] flex items-center justify-between text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <span className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5" />
                  <span>{item.benefit}</span>
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Quick CTA Bottom */}
        <div className="p-8 rounded-3xl bg-neutral-900 text-white dark:bg-[#181C26] dark:border dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-lg font-bold text-white">
              Try KAFF'S Energy with Early Black Friday Pricing
            </h4>
            <p className="text-xs text-neutral-400">
              Starter Pack of 5 from just ₹195 (was ₹229). Free delivery across all Indian PIN codes.
            </p>
          </div>

          <button
            onClick={() => scrollTo('shop')}
            className="px-7 py-3.5 rounded-full font-bold text-xs uppercase tracking-wider bg-white text-neutral-950 hover:bg-neutral-200 transition-all flex items-center gap-2 shrink-0 cursor-pointer shadow-md active:scale-95"
          >
            <span>CHOOSE YOUR PACK</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </section>
  );
}
