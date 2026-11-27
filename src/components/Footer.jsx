import React, { useState } from 'react';
import { X, ShieldCheck } from './Icons';

export default function Footer() {
  const [activePolicy, setActivePolicy] = useState(null); // 'privacy', 'terms', 'shipping', 'returns', 'contact'

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const policies = {
    privacy: {
      title: 'Privacy Policy',
      content: (
        <div className="space-y-4 text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal">
          <p>
            At <strong>KAFF'S ENERGY</strong>, we are committed to protecting your personal information.
          </p>
          <h4 className="text-neutral-900 dark:text-white font-bold uppercase tracking-wider text-xs pt-2">1. Information We Collect</h4>
          <p>
            When you place a pre-order, we collect your name, shipping address, mobile phone number, and email address solely for fulfilling your order, providing tracking updates, and customer support.
          </p>
          <h4 className="text-neutral-900 dark:text-white font-bold uppercase tracking-wider text-xs pt-2">2. Payment Security</h4>
          <p>
            We do not store or process debit/credit card numbers or UPI PINs. All payments are encrypted and processed through RBI-authorized payment aggregator <strong>Cashfree Payments India Pvt. Ltd.</strong> (PCI-DSS Level 1 compliant).
          </p>
          <h4 className="text-neutral-900 dark:text-white font-bold uppercase tracking-wider text-xs pt-2">3. Data Sharing</h4>
          <p>
            We never sell, trade, or rent your personal information to third parties. Customer address details are shared only with registered logistics partners (e.g. Delhivery/Bluedart) for delivery fulfillment.
          </p>
        </div>
      ),
    },
    terms: {
      title: 'Terms & Conditions',
      content: (
        <div className="space-y-4 text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal">
          <p>
            By placing an order on <strong>kaffsenergy.shop</strong>, you agree to the following terms:
          </p>
          <h4 className="text-neutral-900 dark:text-white font-bold uppercase tracking-wider text-xs pt-2">1. Batch 001 Orders</h4>
          <p>
            Batch 001 orders are produced in limited founder quantities. Orders dispatch within 2 to 3 weeks of confirmation. Real-time courier tracking numbers are sent via SMS/WhatsApp upon dispatch.
          </p>
          <h4 className="text-neutral-900 dark:text-white font-bold uppercase tracking-wider text-xs pt-2">2. Pricing & Currency</h4>
          <p>
            All prices are in Indian Rupees (INR) inclusive of applicable taxes. Pack of 5 is priced at ₹195 (MRP ₹229), and Pack of 10 at ₹339 (MRP ₹399) during the Early Black Friday Sale — 15% OFF. Free delivery on all orders.
          </p>
          <h4 className="text-neutral-900 dark:text-white font-bold uppercase tracking-wider text-xs pt-2">3. Product Consumption</h4>
          <p>
            KAFF'S Energy oral dissolving strips contain 40mg caffeine per strip. Intended for healthy adults aged 18+. Not recommended for children, pregnant or nursing women, or individuals sensitive to caffeine.
          </p>
        </div>
      ),
    },
    shipping: {
      title: 'Shipping & Delivery Policy',
      content: (
        <div className="space-y-4 text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal">
          <p>
            We deliver to all serviceable PIN codes across India via premier courier networks.
          </p>
          <h4 className="text-neutral-900 dark:text-white font-bold uppercase tracking-wider text-xs pt-2">1. Dispatch Timeline</h4>
          <p>
            Batch 001 pre-orders will dispatch within <strong>2 to 3 weeks</strong> of placement. Subsequent production batches dispatch within 24 to 48 hours of order confirmation.
          </p>
          <h4 className="text-neutral-900 dark:text-white font-bold uppercase tracking-wider text-xs pt-2">2. Delivery Timeframes</h4>
          <p>
            Once dispatched, standard delivery timelines are 2 to 5 business days depending on location. Free shipping across India.
          </p>
        </div>
      ),
    },
    returns: {
      title: 'Returns & Refund Policy',
      content: (
        <div className="space-y-4 text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal">
          <p>
            Due to the consumable nature of nutraceutical caffeine strips, we cannot accept returns once the security seal is broken.
          </p>
          <h4 className="text-neutral-900 dark:text-white font-bold uppercase tracking-wider text-xs pt-2">Damaged or Incorrect Items</h4>
          <p>
            If your order arrives damaged, defective, or incorrect, contact us on WhatsApp (+91 9315060525) within 48 hours of delivery with photos of the outer box and packaging. We will dispatch a free replacement immediately.
          </p>
        </div>
      ),
    },
  };

  return (
    <footer className="bg-neutral-100 dark:bg-[#07090E] border-t border-neutral-200 dark:border-white/10 text-neutral-600 dark:text-neutral-400 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 py-16 sm:py-20 space-y-12">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black tracking-tight text-neutral-900 dark:text-white">
                KAFF'S
              </span>
              <span className="text-[11px] font-bold tracking-[0.2em] text-neutral-500 uppercase">
                ENERGY
              </span>
            </div>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-sm leading-relaxed">
              Fast-dissolving oral caffeine strips powered by bioactive nootropics. Clean energy engineered for your daily routine.
            </p>
            <div className="text-xs font-medium text-neutral-700 dark:text-neutral-300">
              WhatsApp Support: +91 9315060525
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 dark:text-white">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <button onClick={() => scrollTo('situations')} className="hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer">
                  When to Use
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('shop')} className="hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer">
                  Shop Packs (15% OFF)
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('reviews')} className="hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer">
                  Customer Reviews (★ 4.9)
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('how-it-works')} className="hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer">
                  How It Works
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('specifications')} className="hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer">
                  Formula & Nutrition Facts
                </button>
              </li>
            </ul>
          </div>

          {/* Legal Policies */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 dark:text-white">
              Policies
            </h4>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium">
              <button onClick={() => setActivePolicy('privacy')} className="hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer">
                Privacy Policy
              </button>
              <button onClick={() => setActivePolicy('terms')} className="hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer">
                Terms of Service
              </button>
              <button onClick={() => setActivePolicy('shipping')} className="hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer">
                Shipping Policy
              </button>
              <button onClick={() => setActivePolicy('returns')} className="hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer">
                Returns Policy
              </button>
            </div>
          </div>

        </div>

        {/* Regulatory Information */}
        <div className="pt-8 border-t border-neutral-200 dark:border-white/10 space-y-3 text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>FSSAI Registered • GMP Certified Facilities</span>
          </div>
          <p>
            Manufactured by BonAiyu Health Pvt Ltd (fssai Lic. 11220302000169). Marketed by Kaffs Energy Ghaziabad (fssai Reg. No. 22726701000408). Not recommended for children, pregnant or lactating women.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs pt-3 text-neutral-400 dark:text-neutral-500">
            <div>
              © {new Date().getFullYear()} KAFF'S ENERGY. All rights reserved.
            </div>
            <div>
              Origin: Ghaziabad, Uttar Pradesh, India
            </div>
          </div>
        </div>

      </div>

      {/* Policy Modal */}
      {activePolicy && policies[activePolicy] && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#131620] border border-neutral-200 dark:border-white/10 rounded-3xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 space-y-5 shadow-2xl relative">
            
            <div className="flex items-center justify-between border-b border-neutral-200 dark:border-white/10 pb-4">
              <div className="flex items-center gap-2 text-neutral-900 dark:text-white">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <h3 className="text-base font-bold">
                  {policies[activePolicy].title}
                </h3>
              </div>
              <button
                onClick={() => setActivePolicy(null)}
                className="p-1.5 rounded-full text-neutral-400 hover:text-neutral-700 dark:hover:text-white bg-neutral-100 dark:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              {policies[activePolicy].content}
            </div>

            <div className="pt-3 border-t border-neutral-200 dark:border-white/10 text-right">
              <button
                onClick={() => setActivePolicy(null)}
                className="px-5 py-2 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 font-bold text-xs uppercase cursor-pointer"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}
    </footer>
  );
}
