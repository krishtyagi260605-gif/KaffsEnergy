import React, { useState } from 'react';
import { Plus, Minus } from './Icons';

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState(null);

  const faqs = [
    {
      q: 'How do KAFF\'S caffeine strips work?',
      a: 'Place a single strip directly on your tongue. It dissolves smoothly in 30 seconds, absorbing caffeine and nootropics directly through your oral mucosa into your bloodstream in 3–5 minutes. No water, no chewing, no waiting for stomach digestion.',
    },
    {
      q: 'How much caffeine is in each strip?',
      a: 'Each strip contains 40mg of pure caffeine (about the same as an espresso shot) combined with 10mg L-Theanine for smooth focus without jittery hands, plus Vitamin B6 and B12. Zero sugar, zero calories.',
    },
    {
      q: 'What flavors are available and what is the Early Black Friday price?',
      a: 'We offer two signature flavors: ❄️ Cool Mint (crisp arctic peppermint) and ☕ Coffee Clash (dark roast espresso). With our 15% OFF Early Black Friday Sale, the Starter Pack of 5 is ₹195 (MRP ₹229) and the Best Value Pack of 10 is ₹339 (MRP ₹399). Free delivery on all orders.',
    },
    {
      q: 'Can I use the founder001 coupon code?',
      a: 'Yes, if you have been gifted the founder001 coupon, enter it in the cart or checkout. It makes 1 unit of the Pack of 5 100% free (₹0). It is a single-use VIP voucher claimable once.',
    },
    {
      q: 'Is KAFF\'S safe and legally compliant?',
      a: 'Yes. KAFF\'S Energy is manufactured in state-of-the-art GMP-certified facilities (BonAiyu Health, FSSAI Lic. 11220302000169) and marketed under FSSAI Reg. No. 22726701000408. Formulated for healthy adults aged 18+.',
    },
    {
      q: 'When will my order arrive?',
      a: 'Batch 001 is currently in limited first-run production and dispatches within 2–3 weeks. Once dispatched, you receive live SMS and WhatsApp tracking to your doorstep.',
    },
  ];

  return (
    <section id="faq" className="py-20 sm:py-28 bg-[#FAFAFA] dark:bg-[#0B0D12] text-neutral-900 dark:text-neutral-100 border-t border-neutral-200/80 dark:border-white/[0.08] transition-colors duration-200">
      <div className="max-w-3xl mx-auto px-6 sm:px-8 space-y-10">
        
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-200/60 dark:bg-white/10 text-xs font-semibold text-neutral-700 dark:text-neutral-300">
            <span>Got Questions?</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="divide-y divide-neutral-200 dark:divide-white/10 border-y border-neutral-200 dark:border-white/10">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={idx} className="py-5">
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white group-hover:text-neutral-600 dark:group-hover:text-neutral-300 transition-colors">
                    {faq.q}
                  </span>
                  <span className="text-neutral-500 dark:text-neutral-400">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                {isOpen && (
                  <p className="pt-3 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal">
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
