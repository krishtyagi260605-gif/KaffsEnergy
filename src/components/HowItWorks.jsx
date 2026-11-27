import React from 'react';

export default function HowItWorks() {
  const steps = [
    {
      num: '01',
      title: 'Slide Out',
      timing: 'Instant',
      description: 'Slide out a single moisture-sealed strip from the pocket carton. Paper-flat, fits anywhere.',
      icon: '📂',
    },
    {
      num: '02',
      title: 'Place on Tongue',
      timing: '1 Second',
      description: 'Place the strip flat on your tongue. No water, no glass, no shaker bottle needed.',
      icon: '👅',
    },
    {
      num: '03',
      title: 'Dissolves Smoothly',
      timing: '30 Seconds',
      description: 'Melts on contact with your tongue in 30s, releasing crisp Cool Mint or roasted Coffee Clash flavor.',
      icon: '⚡',
    },
    {
      num: '04',
      title: 'Feel the Clarity',
      timing: '3–5 Minutes',
      description: 'Absorbs through your mouth directly into the bloodstream for smooth, jitter-free alertness.',
      icon: '🎯',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-white dark:bg-[#0E1017] text-neutral-900 dark:text-neutral-100 border-t border-neutral-200/80 dark:border-white/[0.08] transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 space-y-14">
        
        {/* Section Header */}
        <div className="max-w-xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 dark:bg-white/[0.06] text-xs font-semibold text-neutral-700 dark:text-neutral-300">
            <span>Simple & Fast</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-neutral-900 dark:text-white leading-[1.1]">
            Clean caffeine in 4 steps. <br />
            <span className="text-neutral-500 dark:text-neutral-400">Zero water required.</span>
          </h2>
          <p className="text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
            Designed for busy moments when you can't carry a drink or wait 45 minutes for stomach digestion.
          </p>
        </div>

        {/* 4 Step Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s) => (
            <div
              key={s.num}
              className="p-6 rounded-3xl bg-[#F9FAFB] dark:bg-[#131620] border border-neutral-200/80 dark:border-white/[0.08] shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:border-neutral-400 dark:hover:border-white/20 transition-all space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl">{s.icon}</span>
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-neutral-200 dark:bg-white/10 text-neutral-700 dark:text-neutral-300">
                  {s.timing}
                </span>
              </div>

              <div className="space-y-1.5 pt-2">
                <div className="text-xs font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">
                  Step {s.num}
                </div>
                <h3 className="text-xl font-bold text-neutral-900 dark:text-white">
                  {s.title}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal">
                {s.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
