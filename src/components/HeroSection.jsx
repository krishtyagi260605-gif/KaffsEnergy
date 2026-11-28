import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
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
        id: 'kaffs-5',
        name: "KAFF'S energy",
        caffeine: '40mg',
        badge: 'Starter Pack',
        color: isCoffee ? 'amber' : 'cyan',
      },
      5,
      heroFlavor,
      229
    );
    setIsCartOpen(true);
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-y * 10).toFixed(2)),
      ry: Number((x * 12).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section className="pt-28 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 bg-[#FFFFFF] dark:bg-[#080D14] text-[#0A121C] dark:text-slate-100 transition-colors duration-200 overflow-x-clip">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Clean Focus-First Hero Copy */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F2F5F8] dark:bg-white/[0.07] text-xs font-semibold text-slate-700 dark:text-slate-200">
              <span className="w-2 h-2 rounded-full bg-[#16A3C4] dark:bg-[#4AD0EE]" />
              <span>Early Black Friday — 15% OFF</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#0A121C] dark:text-white leading-[1.08]">
                Energy and focus that{' '}
                <span className="text-[#0E92B2] dark:text-[#4AD0EE]">
                  fits in your pocket.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Fast-dissolving oral caffeine strips made with 40mg natural caffeine, L-theanine, and B-vitamins. Dissolves cleanly on your tongue in 30 seconds for steady focus anywhere you go.
              </p>
            </div>

            {/* Clean Attributes */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#0E92B2] dark:text-[#4AD0EE]" />
                40mg Natural Caffeine + L-Theanine
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#0E92B2] dark:text-[#4AD0EE]" />
                0g Sugar • No Crash
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#0E92B2] dark:text-[#4AD0EE]" />
                Free Shipping
              </span>
            </div>

            {/* Single-line Clean Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
              <button
                onClick={() => scrollTo('shop')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#0A121C] text-white hover:bg-[#172436] dark:bg-[#4AD0EE] dark:text-[#0A121C] dark:hover:bg-[#6ad9f2] font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 whitespace-nowrap shadow-sm active:scale-95 cursor-pointer"
              >
                <span>Shop Packs • From ₹195</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                onClick={handleQuickAdd}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#F5F7FA] hover:bg-slate-200/70 dark:bg-white/[0.06] dark:hover:bg-white/10 text-[#0A121C] dark:text-white font-semibold text-xs border border-slate-200/80 dark:border-white/15 transition-all cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-[#0E92B2] dark:text-[#4AD0EE] shrink-0" />
                <span>Quick Add 5-Pack</span>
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
              <span>FSSAI Certified</span>
            </div>
          </div>

          {/* Right: Dynamic Blue/Amber Energy Light & 3D Levitating Box Showcase */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center space-y-5 pt-2">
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
              className="relative h-80 sm:h-[400px] w-full max-w-md mx-auto flex flex-col items-center justify-center cursor-pointer select-none group"
            >
              {/* Layer 1: Soft Zooming Radial Blue / Amber Light Bloom */}
              <div
                className="animate-kaffs-glow absolute w-72 h-72 sm:w-88 sm:h-88 rounded-full blur-3xl pointer-events-none transition-colors duration-500"
                style={{
                  background: isCoffee
                    ? 'radial-gradient(circle, rgba(245,158,11,0.52) 0%, rgba(217,119,6,0.22) 48%, rgba(245,158,11,0) 75%)'
                    : 'radial-gradient(circle, rgba(56,189,248,0.58) 0%, rgba(14,165,233,0.28) 46%, rgba(56,189,248,0) 75%)',
                }}
              />

              {/* Layer 2: Rotating Soft Radiant Light Rays Behind Carton */}
              <div
                className="animate-kaffs-rays absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full blur-2xl opacity-65 pointer-events-none transition-all duration-500"
                style={{
                  background: isCoffee
                    ? 'conic-gradient(from 0deg, transparent 0deg, rgba(251,191,36,0.45) 45deg, transparent 90deg, rgba(245,158,11,0.35) 180deg, transparent 225deg, rgba(251,191,36,0.4) 300deg, transparent 360deg)'
                    : 'conic-gradient(from 0deg, transparent 0deg, rgba(74,208,238,0.55) 45deg, transparent 90deg, rgba(14,165,233,0.4) 180deg, transparent 225deg, rgba(56,189,248,0.5) 300deg, transparent 360deg)',
                }}
              />

              {/* Layer 3: Expanding Luminous Energy Pulse Rings */}
              <div
                className={`animate-kaffs-ripple absolute w-56 h-56 sm:w-64 sm:h-64 rounded-full pointer-events-none border-2 ${
                  isCoffee
                    ? 'border-amber-400/50 dark:border-amber-400/45 shadow-[0_0_24px_rgba(245,158,11,0.25)]'
                    : 'border-[#38BDF8]/55 dark:border-[#4AD0EE]/50 shadow-[0_0_26px_rgba(56,189,248,0.3)]'
                }`}
              />
              <div
                className={`animate-kaffs-ripple-delay absolute w-56 h-56 sm:w-64 sm:h-64 rounded-full pointer-events-none border ${
                  isCoffee
                    ? 'border-amber-300/40'
                    : 'border-[#4AD0EE]/45'
                }`}
              />

              {/* Layer 4: Rising Micro Light Sparkles */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span
                  className={`animate-kaffs-particle-1 absolute -translate-x-24 translate-y-12 w-2 h-2 rounded-full blur-[1px] ${
                    isCoffee ? 'bg-amber-400' : 'bg-[#38BDF8]'
                  }`}
                />
                <span
                  className={`animate-kaffs-particle-2 absolute translate-x-24 translate-y-10 w-2.5 h-2.5 rounded-full blur-[1px] ${
                    isCoffee ? 'bg-amber-300' : 'bg-[#4AD0EE]'
                  }`}
                />
                <span
                  className={`animate-kaffs-particle-3 absolute -translate-x-28 -translate-y-4 w-1.5 h-1.5 rounded-full ${
                    isCoffee ? 'bg-amber-400' : 'bg-sky-300'
                  }`}
                />
                <span
                  className={`animate-kaffs-particle-4 absolute translate-x-28 -translate-y-8 w-2 h-2 rounded-full ${
                    isCoffee ? 'bg-amber-300' : 'bg-cyan-300'
                  }`}
                />
              </div>

              {/* Layer 5: 3D Tilt + Dynamic Levitating Carton */}
              <div
                style={{
                  transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  transition: 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="relative z-10 flex items-center justify-center"
              >
                <div className="animate-kaffs-levitate">
                  <img
                    key={heroFlavor}
                    src={isCoffee ? '/brand/box-10-coffee.png' : '/brand/box-10-mint.png'}
                    alt={`KAFF'S Energy ${heroFlavor} Packaging`}
                    className={`animate-kaffs-enter h-64 sm:h-80 w-auto object-contain group-active:scale-95 transition-transform duration-150 ${
                      isCoffee
                        ? 'drop-shadow-[0_22px_28px_rgba(180,83,9,0.28)] dark:drop-shadow-[0_24px_34px_rgba(245,158,11,0.22)]'
                        : 'drop-shadow-[0_22px_28px_rgba(2,132,199,0.28)] dark:drop-shadow-[0_24px_34px_rgba(56,189,248,0.24)]'
                    }`}
                  />
                </div>
              </div>

              {/* Layer 6: Synchronized Blue-Tinted Ground Contact Shadow */}
              <div
                className={`animate-kaffs-shadow w-40 sm:w-48 h-4 rounded-full blur-md mt-4 pointer-events-none transition-colors duration-500 ${
                  isCoffee
                    ? 'bg-amber-900/40 dark:bg-amber-500/30'
                    : 'bg-sky-900/40 dark:bg-cyan-400/30'
                }`}
              />
            </div>

            {/* Clean Minimal Flavor Pill Below Box */}
            <div className="inline-flex items-center gap-1.5 bg-[#F2F5F8] dark:bg-white/[0.06] p-1 rounded-full border border-slate-200/70 dark:border-white/10 relative z-10">
              <button
                type="button"
                onClick={() => setHeroFlavor('Cool Mint')}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                  !isCoffee
                    ? 'bg-white dark:bg-[#4AD0EE] text-[#0A121C] shadow-xs font-bold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-[#0A121C] dark:hover:text-white'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-[#19B6D8]" />
                <span>Cool Mint</span>
              </button>
              <button
                type="button"
                onClick={() => setHeroFlavor('Coffee Clash')}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                  isCoffee
                    ? 'bg-white dark:bg-amber-400 text-[#0A121C] shadow-xs font-bold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-[#0A121C] dark:hover:text-white'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                <span>Coffee Clash</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
