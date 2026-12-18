import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { PACK_10_MRP, PACK_10_SALE_PRICE, PACK_10_STRIPS } from '../data/packaging';
import { ArrowRight, Star, Check, ShoppingBag } from './Icons';

export default function HeroSection() {
  const { addToCart, setIsCartOpen } = useCart();
  const [heroFlavor, setHeroFlavor] = useState('Cool Mint');
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const isCoffee = heroFlavor === 'Coffee Clash';

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleQuickAdd = () => {
    addToCart(
      {
        id: isCoffee ? 'kaffs-10-coffee' : 'kaffs-10-mint',
        name: "KAFF'S energy",
        caffeine: '40mg',
        badge: '10 Strips Pack',
        color: isCoffee ? 'brown' : 'mint',
      },
      PACK_10_STRIPS,
      heroFlavor,
      PACK_10_MRP
    );
    setIsCartOpen(true);
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-y * 8).toFixed(2)),
      ry: Number((x * 10).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section className="pt-28 sm:pt-36 pb-14 sm:pb-20 px-4 sm:px-6 bg-[#FFFFFF] dark:bg-[#080D14] text-[#0A121C] dark:text-slate-100 transition-colors duration-200 overflow-x-clip">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left: Clean Focus-First Hero Copy (Pack of 10 Only) */}
          <div className="lg:col-span-5 space-y-6 text-center lg:text-left relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F2F5F8] dark:bg-white/[0.07] text-xs font-semibold text-slate-700 dark:text-slate-200">
              <span className="w-2 h-2 rounded-full bg-[#54C29F]" />
              <span>10 Strips Pocket Pack • Early Black Friday 15% OFF</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-[50px] font-extrabold tracking-tight text-[#0A121C] dark:text-white leading-[1.08]">
                Energy and focus that{' '}
                <span className="text-[#1F8E6B] dark:text-[#54C29F]">
                  fits in your pocket.
                </span>
              </h1>
              <p className="text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                10 fast-dissolving oral strips powered by 40mg natural caffeine, L-theanine, and B-vitamins. Dissolves cleanly on your tongue in 30 seconds—same print, same formula in our slim 350 GSM pocket box and upcoming slide-top metal tin.
              </p>
            </div>

            {/* Clean Attributes */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#1F8E6B] dark:text-[#54C29F]" />
                40mg Natural Caffeine + L-Theanine
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#1F8E6B] dark:text-[#54C29F]" />
                10 Strips • 0g Sugar
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#1F8E6B] dark:text-[#54C29F]" />
                Free Shipping
              </span>
            </div>

            {/* Clean 1-line CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
              <button
                onClick={() => scrollTo('shop')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#0A121C] text-white hover:bg-[#172436] dark:bg-[#54C29F] dark:text-[#0A121C] dark:hover:bg-[#6ad4b2] font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 whitespace-nowrap shadow-sm active:scale-95 cursor-pointer"
              >
                <span>Shop Pack of 10 • ₹{PACK_10_SALE_PRICE}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                onClick={handleQuickAdd}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#F5F7FA] hover:bg-slate-200/70 dark:bg-white/[0.06] dark:hover:bg-white/10 text-[#0A121C] dark:text-white font-semibold text-xs border border-slate-200/80 dark:border-white/15 transition-all cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-[#1F8E6B] dark:text-[#54C29F] shrink-0" />
                <span>Add {heroFlavor} ({PACK_10_STRIPS} Strips)</span>
              </button>
            </div>

            {/* Rating */}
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
              <span>MRP ₹{PACK_10_MRP}</span>
            </div>
          </div>

          {/* Right: Animated Dual Packaging Stage — 350 GSM Cardboard Box & Slide-Top Metal Tin SIDE BY SIDE */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center space-y-5 pt-2">
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              onClick={() =>
                setHeroFlavor((prev) => (prev === 'Cool Mint' ? 'Coffee Clash' : 'Cool Mint'))
              }
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setHeroFlavor((prev) => (prev === 'Cool Mint' ? 'Coffee Clash' : 'Cool Mint'));
                }
              }}
              aria-label={`Switch flavor showcase (currently ${heroFlavor})`}
              className="relative min-h-[290px] sm:min-h-[370px] w-full max-w-2xl mx-auto flex flex-col items-center justify-center cursor-pointer select-none group px-2"
            >
              {/* Layer 1: Zooming Seafoam Mint / Coffee Amber Light Aura */}
              <div
                className="animate-kaffs-glow absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl pointer-events-none transition-colors duration-500"
                style={{
                  background: isCoffee
                    ? 'radial-gradient(circle, rgba(168,104,60,0.48) 0%, rgba(109,72,45,0.22) 48%, rgba(109,72,45,0) 76%)'
                    : 'radial-gradient(circle, rgba(84,194,159,0.52) 0%, rgba(82,204,163,0.24) 48%, rgba(84,194,159,0) 76%)',
                }}
              />

              {/* Layer 2: Rotating Soft Radiant Rays */}
              <div
                className="animate-kaffs-rays absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-2xl opacity-65 pointer-events-none transition-all duration-500"
                style={{
                  background: isCoffee
                    ? 'conic-gradient(from 0deg, transparent 0deg, rgba(180,115,72,0.42) 45deg, transparent 90deg, rgba(109,72,45,0.34) 180deg, transparent 225deg, rgba(180,115,72,0.38) 300deg, transparent 360deg)'
                    : 'conic-gradient(from 0deg, transparent 0deg, rgba(84,194,159,0.52) 45deg, transparent 90deg, rgba(54,175,137,0.36) 180deg, transparent 225deg, rgba(84,194,159,0.48) 300deg, transparent 360deg)',
                }}
              />

              {/* Layer 3: Expanding Energy Ripples */}
              <div
                className={`animate-kaffs-ripple absolute w-60 h-60 sm:w-72 sm:h-72 rounded-full pointer-events-none border-2 ${
                  isCoffee
                    ? 'border-[#8C5C3B]/45 dark:border-amber-600/40 shadow-[0_0_24px_rgba(109,72,45,0.22)]'
                    : 'border-[#54C29F]/55 dark:border-[#54C29F]/45 shadow-[0_0_26px_rgba(84,194,159,0.28)]'
                }`}
              />
              <div
                className={`animate-kaffs-ripple-delay absolute w-60 h-60 sm:w-72 sm:h-72 rounded-full pointer-events-none border ${
                  isCoffee ? 'border-[#8C5C3B]/35' : 'border-[#54C29F]/40'
                }`}
              />

              {/* Layer 4: Rising Micro Light Sparkles */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span
                  className={`animate-kaffs-particle-1 absolute -translate-x-32 translate-y-12 w-2 h-2 rounded-full blur-[1px] ${
                    isCoffee ? 'bg-amber-600' : 'bg-[#54C29F]'
                  }`}
                />
                <span
                  className={`animate-kaffs-particle-2 absolute translate-x-32 translate-y-10 w-2.5 h-2.5 rounded-full blur-[1px] ${
                    isCoffee ? 'bg-amber-500' : 'bg-[#6ED9B6]'
                  }`}
                />
                <span
                  className={`animate-kaffs-particle-3 absolute -translate-x-24 -translate-y-8 w-1.5 h-1.5 rounded-full ${
                    isCoffee ? 'bg-amber-500' : 'bg-[#54C29F]'
                  }`}
                />
                <span
                  className={`animate-kaffs-particle-4 absolute translate-x-24 -translate-y-10 w-2 h-2 rounded-full ${
                    isCoffee ? 'bg-amber-400' : 'bg-emerald-300'
                  }`}
                />
              </div>

              {/* Layer 5: 3D Tilt + Side-by-Side Both Boxes */}
              <div
                style={{
                  transform: `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  transition: 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="relative z-10 w-full flex items-center justify-center gap-3 sm:gap-6"
              >
                {/* Left Box: 350 GSM Pocket Box (Now Shipping) */}
                <div className="animate-kaffs-levitate flex flex-col items-center w-[46%] max-w-[235px]">
                  <img
                    key={`card-${heroFlavor}`}
                    src={
                      isCoffee
                        ? '/brand/pack-cardboard-10-coffee.png'
                        : '/brand/pack-cardboard-10-mint.png'
                    }
                    alt={`KAFF'S Energy ${heroFlavor} 350 GSM Pocket Box`}
                    className={`animate-kaffs-enter w-full h-36 sm:h-52 object-contain group-active:scale-95 transition-transform duration-150 ${
                      isCoffee
                        ? 'drop-shadow-[0_18px_22px_rgba(109,72,45,0.28)]'
                        : 'drop-shadow-[0_18px_22px_rgba(31,142,107,0.24)]'
                    }`}
                  />
                  <span className="mt-2.5 text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/90 dark:bg-[#0F1722]/90 border border-slate-200/80 dark:border-white/15 text-[#0A121C] dark:text-slate-100 shadow-2xs whitespace-nowrap">
                    350 GSM Box • Shipping Now
                  </span>
                </div>

                {/* Right Box: Slide-Top Metal Tin Slider (Upcoming Edition) */}
                <div className="animate-kaffs-levitate-alt flex flex-col items-center w-[48%] max-w-[260px]">
                  <img
                    key={`tin-${heroFlavor}`}
                    src={
                      isCoffee
                        ? '/brand/pack-tin-10-coffee.png'
                        : '/brand/pack-tin-10-mint.png'
                    }
                    alt={`KAFF'S Energy ${heroFlavor} Slide-Top Metal Tin`}
                    className={`animate-kaffs-enter w-full h-36 sm:h-52 object-contain group-active:scale-95 transition-transform duration-150 ${
                      isCoffee
                        ? 'drop-shadow-[0_18px_22px_rgba(109,72,45,0.28)]'
                        : 'drop-shadow-[0_18px_22px_rgba(31,142,107,0.24)]'
                    }`}
                  />
                  <span className="mt-2.5 text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/90 dark:bg-[#0F1722]/90 border border-slate-200/80 dark:border-white/15 text-[#0A121C] dark:text-slate-100 shadow-2xs whitespace-nowrap">
                    Slide-Top Metal Tin • Next Batch
                  </span>
                </div>
              </div>

              {/* Layer 6: Synchronized Soft Ground Contact Shadow */}
              <div
                className={`animate-kaffs-shadow w-56 sm:w-80 h-3.5 rounded-full blur-md mt-5 pointer-events-none transition-colors duration-500 ${
                  isCoffee
                    ? 'bg-[#6D482D]/35 dark:bg-[#8C5C3B]/30'
                    : 'bg-[#1F8E6B]/30 dark:bg-[#54C29F]/25'
                }`}
              />
            </div>

            {/* Clean Minimal Flavor Pill Below Dual Boxes */}
            <div className="inline-flex items-center gap-1.5 bg-[#F2F5F8] dark:bg-white/[0.06] p-1 rounded-full border border-slate-200/70 dark:border-white/10 relative z-10">
              <button
                type="button"
                onClick={() => setHeroFlavor('Cool Mint')}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                  !isCoffee
                    ? 'bg-white dark:bg-[#54C29F] text-[#0A121C] shadow-xs font-bold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-[#0A121C] dark:hover:text-white'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#54C29F]" />
                <span>Cool Mint</span>
              </button>
              <button
                type="button"
                onClick={() => setHeroFlavor('Coffee Clash')}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                  isCoffee
                    ? 'bg-white dark:bg-[#8C5C3B] text-[#0A121C] dark:text-white shadow-xs font-bold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-[#0A121C] dark:hover:text-white'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#6D482D]" />
                <span>Coffee Clash</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
