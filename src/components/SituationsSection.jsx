import React from 'react';
import { Briefcase, Car, Dumbbell, BookOpen, Check } from './Icons';

export default function SituationsSection() {
  const situations = [
    {
      time: '3:15 PM',
      tag: 'Work & Calls',
      title: 'Beat the afternoon wall before calls.',
      description:
        'Skip heavy milk tea or waiting 25 minutes for delivery coffee. One Cool Mint strip melts in 30 seconds for crisp focus and fresh breath.',
      benefit: 'Fresh breath + clean alertness',
      Icon: Briefcase,
    },
    {
      time: '11:45 PM',
      tag: 'Highway Drives',
      title: 'Stay sharp without roadside stops.',
      description:
        'No juggling hot spillable cups at 90 km/h. Slide out one sealed strip with one hand from your car console or pocket.',
      benefit: 'One-handed & spill-proof',
      Icon: Car,
    },
    {
      time: '6:30 PM',
      tag: 'Gym & Workouts',
      title: 'Lift heavy without water bloat.',
      description:
        'Chugging 500ml of sugary pre-workout before squats slows you down. Two strips give 80mg clean caffeine with zero liquid slosh.',
      benefit: 'Zero stomach discomfort',
      Icon: Dumbbell,
    },
    {
      time: '1:30 AM',
      tag: 'Study & Coding',
      title: 'Deep focus with no racing heart.',
      description:
        'Caffeine paired with 10mg L-Theanine delivers smooth, calm drive through late sprints — without a sugar crash afterward.',
      benefit: 'Jitter-free, steady taper',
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
              Built For Daily Life
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0A121C] dark:text-white leading-tight">
              All the focus of coffee, without carrying a cup.
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md">
            Keep a slim box in your pocket, wallet, or glovebox for any moment your energy dips.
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
                    <span className="text-[11px] font-mono font-semibold text-slate-500 dark:text-slate-400">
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
