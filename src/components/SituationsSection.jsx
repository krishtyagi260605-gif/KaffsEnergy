import React from 'react';
import { Briefcase, Car, Dumbbell, BookOpen, Check } from './Icons';

export default function SituationsSection() {
  const situations = [
    {
      time: 'Midday',
      tag: 'Work & Calls',
      title: 'Lock in before important calls.',
      description:
        'When your focus starts slipping mid-afternoon, one Cool Mint strip helps clear your head and keeps breath fresh in 30 seconds.',
      benefit: 'Fresh breath + clean alertness',
      Icon: Briefcase,
    },
    {
      time: 'Night',
      tag: 'Late Drives',
      title: 'Stay alert on long highway stretches.',
      description:
        'Keep a pack in your car console. Quick, one-handed, and easy to take on the move when you need steady attention.',
      benefit: 'Zero spills • Pocket ready',
      Icon: Car,
    },
    {
      time: 'Training',
      tag: 'Gym & Sports',
      title: 'Pre-session drive without feeling full.',
      description:
        'Two strips give 80mg clean caffeine right before heavy lifts or runs—no heavy liquids sloshing in your stomach.',
      benefit: 'Light on your stomach',
      Icon: Dumbbell,
    },
    {
      time: 'Late Hours',
      tag: 'Study & Sprints',
      title: 'Steady focus without racing heartbeats.',
      description:
        '40mg caffeine combined with L-theanine delivers calm clarity so you finish deep work without feeling shaky afterward.',
      benefit: 'Smooth finish, no crash',
      Icon: BookOpen,
    },
  ];

  return (
    <section
      id="situations"
      className="scroll-mt-24 py-14 sm:py-20 px-4 sm:px-6 bg-white dark:bg-[#0C121B] text-[#0A121C] dark:text-slate-100 border-t border-slate-200/80 dark:border-white/[0.08] transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0E92B2] dark:text-[#4AD0EE]">
              Everyday Focus
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0A121C] dark:text-white leading-tight">
              Get in the zone whenever your day demands it.
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md">
            Slip a thin pack into your wallet, bag, or pocket so clean focus is always within reach.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {situations.map((item, idx) => {
            const Icon = item.Icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#F7F9FB] dark:bg-[#111924] border border-slate-200/80 dark:border-white/[0.08] hover:border-[#0E92B2]/40 dark:hover:border-[#4AD0EE]/40 transition-all flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-xl bg-white dark:bg-white/[0.06] border border-slate-200 dark:border-white/10 flex items-center justify-center text-[#0E92B2] dark:text-[#4AD0EE]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {item.time}
                    </span>
                  </div>

                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1">
                      {item.tag}
                    </div>
                    <h3 className="text-base font-bold text-[#0A121C] dark:text-white leading-snug">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200/70 dark:border-white/[0.06] flex items-center gap-1.5 text-[11px] font-semibold text-[#0C8BA8] dark:text-[#4AD0EE]">
                  <Check className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.benefit}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
