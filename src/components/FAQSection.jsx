import React, { useState } from 'react';
import { Plus, Minus } from './Icons';

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    {
      q: "How do KAFF'S caffeine strips work?",
      a: 'Place one strip on your tongue. It dissolves smoothly in about 30 seconds and absorbs directly into your bloodstream so you feel clean focus in 3–5 minutes—no water needed.',
    },
    {
      q: 'How much caffeine is in one strip?',
      a: 'Each strip delivers 40mg of caffeine (roughly one light espresso) paired with 10mg L-Theanine for calm alertness, plus Vitamin B6 and B12. Zero sugar and zero calories.',
    },
    {
      q: 'What flavors & discounts are live right now?',
      a: 'Available in Cool Mint and Coffee Clash. With Early Black Friday 15% OFF automatically applied, the Pack of 5 is ₹195 (MRP ₹229) and Pack of 10 is ₹339 (MRP ₹399) with free pan-India shipping.',
    },
    {
      q: 'How do I claim a coupon like founder001?',
      a: 'Add a Pack of 5 to your bag (or apply code directly inside your bag/checkout). Single-use founder vouchers reduce 1 Pack of 5 to ₹0 immediately.',
    },
    {
      q: 'When does Batch 001 ship?',
      a: 'Batch 001 dispatches within 2–3 weeks of pre-order confirmation. You receive live SMS & WhatsApp courier tracking once shipped.',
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
