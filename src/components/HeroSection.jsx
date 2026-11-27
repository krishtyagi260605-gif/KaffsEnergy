import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { ArrowRight, Star, Check, ShoppingBag } from './Icons';

export default function HeroSection() {
  const { addToCart, setIsCartOpen } = useCart();
  const [heroFlavor, setHeroFlavor] = useState('Cool Mint');

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleQuickAdd = () => {
    addToCart(
      {
        id: 'kaffs-5',
        name: "KAFF'S energy",
        caffeine: '40mg',
        badge: 'STARTER PACK',
        color: heroFlavor === 'Coffee Clash' ? 'amber' : 'cyan',
      },
      5,
      heroFlavor,
      229
    );
    setIsCartOpen(true);
  };

  return (
    <section className="pt-28 sm:pt-32 pb-14 sm:pb-20 px-4 sm:px-6 bg-[#F7F9FB] dark:bg-[#080D14] text-[#0A121C] dark:text-slate-100 transition-colors duration-200">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Emotional Value Prop & Direct Purchase */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-white/[0.07] border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-700 dark:text-slate-200 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#16A3C4] dark:bg-[#4AD0EE]" />
              <span>Early Black Friday — 15% OFF Live</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-[#0A121C] dark:text-white leading-[1.08]">
                Clean energy for moments{' '}
                <span className="text-[#0E92B2] dark:text-[#4AD0EE]">
                  coffee is too slow.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                No hot cups to spill, no heavy sugary cans. Place one thin micro-strip on your tongue — dissolves cleanly in 30 seconds for calm, steady focus anywhere.
              </p>
            </div>

            {/* Key Quick Specs Pill Row */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#0E92B2] dark:text-[#4AD0EE]" />
                40mg Caffeine + L-Theanine
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#0E92B2] dark:text-[#4AD0EE]" />
                Zero Sugar & Zero Bloat
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#0E92B2] dark:text-[#4AD0EE]" />
                Free Delivery
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
              <button
                onClick={() => scrollTo('shop')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#0A121C] text-white hover:bg-[#172436] dark:bg-[#4AD0EE] dark:text-[#0A121C] dark:hover:bg-[#6ad9f2] font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md active:scale-95 cursor-pointer"
              >
                <span>Choose Pack • From ₹195</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={handleQuickAdd}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white hover:bg-slate-100 dark:bg-white/[0.06] dark:hover:bg-white/10 text-[#0A121C] dark:text-white font-semibold text-xs border border-slate-200 dark:border-white/15 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-[#0E92B2] dark:text-[#4AD0EE]" />
                <span>Quick Add 5-Pack ({heroFlavor})</span>
              </button>
            </div>

            {/* Social Proof Row */}
            <div className="flex items-center justify-center lg:justify-start gap-2.5 pt-1 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-0.5 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <button
                onClick={() => scrollTo('reviews')}
                className="font-semibold text-[#0A121C] dark:text-slate-200 hover:underline cursor-pointer"
              >
                4.9 / 5 Average Rating
              </button>
              <span>•</span>
              <span>FSSAI Certified</span>
            </div>
          </div>

          {/* Right: Packaging Studio Showcase (Matched Seamlessly to Dark Packaging Photos) */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-[#04070C] border border-slate-200/80 dark:border-white/10 shadow-xl overflow-hidden">
              {/* Studio Product Photo Frame */}
              <div className="relative h-72 sm:h-96 w-full flex items-center justify-center overflow-hidden bg-[#030509]">
                <img
                  key={heroFlavor}
                  src={
                    heroFlavor === 'Coffee Clash'
                      ? '/brand/kaffs-pack-10-coffee.jpg'
                      : '/brand/kaffs-pack-10.png'
                  }
                  alt={`KAFF'S Energy ${heroFlavor} Packaging`}
                  className={`w-full h-full object-contain transition-transform duration-500 hover:scale-[1.03] ${
                    heroFlavor === 'Cool Mint' ? 'scale-[1.06] translate-y-2' : ''
                  }`}
                />
                {/* Soft edge fade to match #030509 seamlessly so no cropped edges ever show */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04070C] via-transparent to-[#04070C]/40" />
                <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#04070C] to-transparent" />
                <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#04070C] to-transparent" />

                {/* Top Overlay Spec Tag */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[11px] font-semibold">
                  <span className="px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/15">
                    40mg Caffeine • 10 Strips
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#4AD0EE] text-[#0A121C] font-bold">
                    Save 15% Now
                  </span>
                </div>
              </div>

              {/* Interactive Flavor Switcher Bar Matching Packaging Accents */}
              <div className="p-4 sm:p-5 bg-[#091119] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-center sm:text-left">
                  <div className="text-xs font-bold text-white">Preview Packaging Flavor</div>
                  <div className="text-[11px] text-slate-400">
                    {heroFlavor === 'Cool Mint'
                      ? 'Icy peppermint finish • Fresh breath'
                      : 'Roasted dark espresso notes • Zero crash'}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 bg-white/[0.06] p-1 rounded-full border border-white/10">
                  <button
                    type="button"
                    onClick={() => setHeroFlavor('Cool Mint')}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                      heroFlavor === 'Cool Mint'
                        ? 'bg-[#4AD0EE] text-[#0A121C] font-bold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full bg-current opacity-80" />
                    Cool Mint
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeroFlavor('Coffee Clash')}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                      heroFlavor === 'Coffee Clash'
                        ? 'bg-amber-400 text-[#0A121C] font-bold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full bg-current opacity-80" />
                    Coffee Clash
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
