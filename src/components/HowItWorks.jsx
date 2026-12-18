import React from 'react';

export default function HowItWorks() {
  const steps = [
    {
      num: '01',
      title: 'Peel a strip',
      timing: 'Instant',
      description: 'Slide a single moisture-sealed strip from your pocket box or metal tin.',
    },
    {
      num: '02',
      title: 'Place on tongue',
      timing: '1 Sec',
      description: 'Put it straight on your tongue—no water, cups, or shakers needed.',
    },
    {
      num: '03',
      title: 'Melts cleanly',
      timing: '30 Sec',
      description: 'Dissolves quickly on your tongue in Cool Mint or Coffee Clash.',
    },
    {
      num: '04',
      title: 'Feel the focus',
      timing: 'Minutes',
      description: 'Steady alertness without jitters or a heavy sugar drop later.',
    },
  ];

  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 py-14 sm:py-20 px-4 sm:px-6 bg-[#F7F9FB] dark:bg-[#080D14] text-[#0A121C] dark:text-slate-100 border-t border-slate-200/80 dark:border-white/[0.08] transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="max-w-xl space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1F8E6B] dark:text-[#54C29F]">
            How It Works
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0A121C] dark:text-white leading-tight">
            Clean focus in 4 quick steps.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s) => (
            <div
              key={s.num}
              className="p-6 rounded-2xl bg-white dark:bg-[#0F1722] border border-slate-200/80 dark:border-white/[0.08] space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-black px-2.5 py-1 rounded-lg bg-[#54C29F]/15 text-[#1B7F60] dark:text-[#54C29F]">
                  {s.num}
                </span>
                <span className="text-[11px] font-mono font-semibold text-slate-500 dark:text-slate-400">
                  {s.timing}
                </span>
              </div>

              <h3 className="text-base font-bold text-[#0A121C] dark:text-white pt-1">
                {s.title}
              </h3>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
