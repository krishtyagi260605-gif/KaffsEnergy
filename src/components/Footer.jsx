import React, { useState } from 'react';
import { X, ShieldCheck } from './Icons';

export default function Footer() {
  const [activePolicy, setActivePolicy] = useState(null);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const policies = {
    privacy: {
      title: 'Privacy Policy',
      content: (
        <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          <p>
            At <strong>KAFF'S ENERGY</strong>, we protect your personal information.
          </p>
          <h4 className="text-[#0A121C] dark:text-white font-bold uppercase tracking-wider text-xs pt-2">
            1. Information We Collect
          </h4>
          <p>
            We collect your name, shipping address, phone number, and email solely for shipping updates and order support.
          </p>
          <h4 className="text-[#0A121C] dark:text-white font-bold uppercase tracking-wider text-xs pt-2">
            2. Payment Security
          </h4>
          <p>
            Payments are encrypted and processed via RBI-authorized aggregator <strong>Cashfree Payments India Pvt. Ltd.</strong>
          </p>
        </div>
      ),
    },
    terms: {
      title: 'Terms & Conditions',
      content: (
        <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          <p>
            By ordering on <strong>kaffsenergy.shop</strong>, you agree to our batch production & product terms:
          </p>
          <p>
            Pack of 10 Strips is priced at ₹375 (MRP ₹469 incl. of all taxes) during our Christmas Sale. Orders dispatch in our 350 GSM pocket box with SMS/WhatsApp tracking. Each strip contains 40mg caffeine (adults 18+ only; not for children, pregnant, or lactating women).
          </p>
        </div>
      ),
    },
    shipping: {
      title: 'Shipping & Delivery',
      content: (
        <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          <p>
            We deliver free across all serviceable Indian PIN codes. Batch 001 dispatches within 2–3 weeks, followed by 2–5 business day courier delivery.
          </p>
        </div>
      ),
    },
    returns: {
      title: 'Returns & Refunds',
      content: (
        <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          <p>
            Consumable strips cannot be returned once opened. For damaged or wrong deliveries, message WhatsApp <strong>+91 9315060525</strong> within 48 hours with package photos for a free replacement.
          </p>
        </div>
      ),
    },
  };

  return (
    <footer className="bg-[#F2F5F8] dark:bg-[#05080D] border-t border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Brand Column using Official Logo */}
          <div className="md:col-span-5 space-y-3.5">
            <div>
              <img
                src="/brand/logo-light.png"
                alt="KAFF'S Energy"
                className="h-5 w-auto object-contain block dark:hidden"
              />
              <img
                src="/brand/logo-dark.png"
                alt="KAFF'S Energy"
                className="h-5 w-auto object-contain hidden dark:block"
              />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
              40mg fast-dissolving oral caffeine strips powered by natural caffeine, L-theanine, and B-vitamins. Clean focus that fits in your pocket.
            </p>
            <div className="text-xs font-semibold text-[#0A121C] dark:text-slate-300">
              WhatsApp Support: +91 9315060525
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0A121C] dark:text-white">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <button onClick={() => scrollTo('situations')} className="hover:text-[#1F8E6B] dark:hover:text-[#54C29F] cursor-pointer">
                  Why Strips
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('shop')} className="hover:text-[#1F8E6B] dark:hover:text-[#54C29F] cursor-pointer">
                  Shop Pack of 10 (20% OFF)
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('reviews')} className="hover:text-[#1F8E6B] dark:hover:text-[#54C29F] cursor-pointer">
                  Customer Reviews (★ 4.9)
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('specifications')} className="hover:text-[#1F8E6B] dark:hover:text-[#54C29F] cursor-pointer">
                  Ingredients & Label
                </button>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div className="md:col-span-4 space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0A121C] dark:text-white">
              Policies
            </h4>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium">
              <button onClick={() => setActivePolicy('privacy')} className="hover:text-[#1F8E6B] dark:hover:text-[#54C29F] cursor-pointer">
                Privacy Policy
              </button>
              <button onClick={() => setActivePolicy('terms')} className="hover:text-[#1F8E6B] dark:hover:text-[#54C29F] cursor-pointer">
                Terms of Service
              </button>
              <button onClick={() => setActivePolicy('shipping')} className="hover:text-[#1F8E6B] dark:hover:text-[#54C29F] cursor-pointer">
                Shipping Policy
              </button>
              <button onClick={() => setActivePolicy('returns')} className="hover:text-[#1F8E6B] dark:hover:text-[#54C29F] cursor-pointer">
                Returns Policy
              </button>
            </div>
          </div>
        </div>

        {/* Exact New Packaging Regulatory Info */}
        <div className="pt-6 border-t border-slate-200 dark:border-white/10 space-y-2 text-[11px] text-slate-500 dark:text-slate-400">
          <p>
            Manufactured by BonAiyu Health Pvt. Ltd., Bengaluru (FSSAI Lic. No.: 11220302000169) • GMP Certified • Marketed by KAFF'S Energy, Ghaziabad, UP-201017 (FSSAI Reg. No.: 22726701000403).
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-1 text-slate-400 dark:text-slate-500">
            <span>© {new Date().getFullYear()} KAFF'S ENERGY. All rights reserved.</span>
            <span>Ghaziabad, UP-201017, India</span>
          </div>
        </div>
      </div>

      {/* Policy Modal */}
      {activePolicy && policies[activePolicy] && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#0F1722] border border-slate-200 dark:border-white/10 rounded-3xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-6 space-y-4 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-3">
              <div className="flex items-center gap-2 text-[#0A121C] dark:text-white">
                <ShieldCheck className="w-4 h-4 text-[#1F8E6B] dark:text-[#54C29F]" />
                <h3 className="text-base font-bold">{policies[activePolicy].title}</h3>
              </div>
              <button
                onClick={() => setActivePolicy(null)}
                className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-white bg-slate-100 dark:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div>{policies[activePolicy].content}</div>
          </div>
        </div>
      )}
    </footer>
  );
}
