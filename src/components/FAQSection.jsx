import React, { useState } from 'react';
import { Plus, Minus } from './Icons';

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    {
      q: "How do KAFF'S strips work and how fast do they act?",
      a: 'Place one strip flat on your tongue. It melts cleanly in about 30 seconds and absorbs directly through the mouth so you feel clean focus within minutes—no water required.',
    },
    {
      q: 'How much caffeine and L-theanine are in one strip?',
      a: 'Each strip has 40mg of natural caffeine paired with 10mg L-theanine, plus Vitamin B6 and B12. Zero sugar and zero calories.',
    },
    {
      q: 'How many strips can I have in a day?',
      a: 'Most customers take 1 strip when they need calm focus or 2 strips before a workout. Follow standard daily caffeine guidance (stay under 400mg caffeine per day). Not for children, pregnant, or nursing women.',
    },
    {
      q: 'What flavors and packs are available right now?',
      a: 'We offer Cool Mint and Coffee Clash in Starter Packs (5 strips — ₹195) and Power Packs (10 strips — ₹339) with 15% Early Black Friday savings and free pan-India shipping.',
    },
    {
      q: 'When will my order arrive?',
      a: 'Batch 001 orders dispatch in 2–3 weeks with live SMS & WhatsApp tracking sent straight to your number once shipped.',
    },
  ];

  return (
    <section
      id="faq"
      className="scroll-mt-24 py-14 sm:py-20 px-4 sm:px-6 bg-white dark:bg-[#0C121B] text-[#0A121C] dark:text-slate-100 border-t border-slate-200/80 dark:border-white/[0.08] transition-colors duration-200"
    >
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0E92B2] dark:text-[#4AD0EE]">
            Questions
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0A121C] dark:text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="divide-y divide-slate-200 dark:divide-white/10 border-y border-slate-200 dark:border-white/10">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={idx} className="py-4 sm:py-5">
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="text-sm sm:text-base font-bold text-[#0A121C] dark:text-white group-hover:text-[#0E92B2] dark:group-hover:text-[#4AD0EE] transition-colors">
                    {faq.q}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400 shrink-0">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                {isOpen && (
                  <p className="pt-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
