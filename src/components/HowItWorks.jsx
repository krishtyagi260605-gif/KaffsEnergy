import React from 'react';

export default function HowItWorks() {
  const steps = [
    {
      num: '01',
      title: 'Slide Out',
      timing: 'Instant',
      description: 'Pull a single sealed strip from the slim pocket box. Thin as paper, fits anywhere.',
    },
    {
      num: '02',
      title: 'Place on Tongue',
      timing: '1 Sec',
      description: 'Lay it flat on your tongue. Zero water, shaker bottle, or coffee machine needed.',
    },
    {
      num: '03',
      title: 'Dissolves Cleanly',
      timing: '30 Sec',
      description: 'Melts cleanly in 30 seconds in Cool Mint or Coffee Clash flavor with zero sticky grit.',
    },
    {
      num: '04',
      title: 'Feel the Clarity',
      timing: '3–5 Min',
      description: 'Absorbs rapidly through your mouth for smooth alertness without an energy drink crash.',
    },
  ];

  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 py-14 sm:py-20 px-4 sm:px-6 bg-[#F7F9FB] dark:bg-[#080D14] text-[#0A121C] dark:text-slate-100 border-t border-slate-200/80 dark:border-white/[0.08] transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="max-w-xl space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0E92B2] dark:text-[#4AD0EE]">
            How It Works
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0A121C] dark:text-white leading-tight">
            Clean energy in 4 simple steps.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s) => (
            <div
              key={s.num}
              className="p-6 rounded-2xl bg-white dark:bg-[#0F1722] border border-slate-200/80 dark:border-white/[0.08] space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-black px-2.5 py-1 rounded-lg bg-[#4AD0EE]/15 text-[#097B96] dark:text-[#4AD0EE]">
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
