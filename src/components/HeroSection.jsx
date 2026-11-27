import React from 'react';
import { ArrowRight, Star, Check } from './Icons';

export default function HeroSection() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative pt-32 sm:pt-40 pb-16 sm:pb-24 px-6 sm:px-8 bg-[#FAFAFA] dark:bg-[#0B0D12] text-neutral-900 dark:text-neutral-100 border-b border-neutral-200/80 dark:border-white/[0.08] transition-colors duration-200 overflow-hidden">
      
      {/* Subtle Warm Background Glow (Soft & Natural, Not Laser Cyberpunk) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-amber-500/[0.03] dark:bg-cyan-500/[0.03] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* Left Column: Emotion, Relatable Problem, Clear CTA */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center sm:text-left">
            
            {/* Sale & Batch Badges */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 text-xs font-semibold shadow-xs">
                <span>🖤</span>
                <span>Early Black Friday: Flat 15% OFF</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 dark:bg-white/[0.08] text-neutral-700 dark:text-neutral-300 text-xs font-medium border border-neutral-200 dark:border-white/10">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Batch 001 Live • Free Delivery</span>
              </span>
            </div>

            {/* Human Emotional Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-neutral-900 dark:text-white leading-[1.05]">
                Instant energy for moments you <br className="hidden sm:inline" />
                <span className="text-neutral-500 dark:text-neutral-400">
                  can't wait for coffee.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 max-w-xl leading-relaxed mx-auto sm:mx-0">
                No cups to spill in traffic. No 3 PM sugar crashes. No heavy cans in your bag. Just one refreshing micro-strip that dissolves on your tongue in 30 seconds for 40mg of clean, calm focus.
              </p>
            </div>

            {/* Life Scenarios Chips */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1 text-xs font-medium text-neutral-600 dark:text-neutral-300">
              <span className="px-3 py-1 rounded-full bg-neutral-100 dark:bg-white/[0.06] border border-neutral-200/70 dark:border-white/10">
                ⚡ 3 PM Desk Slump
              </span>
              <span className="px-3 py-1 rounded-full bg-neutral-100 dark:bg-white/[0.06] border border-neutral-200/70 dark:border-white/10">
                🚗 Night Expressway Drives
              </span>
              <span className="px-3 py-1 rounded-full bg-neutral-100 dark:bg-white/[0.06] border border-neutral-200/70 dark:border-white/10">
                🏋️‍♂️ Pre-Workout
              </span>
              <span className="px-3 py-1 rounded-full bg-neutral-100 dark:bg-white/[0.06] border border-neutral-200/70 dark:border-white/10">
                📚 Midnight Study
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-3 pt-2">
              <button
                onClick={() => scrollTo('shop')}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 shadow-lg active:scale-95 cursor-pointer"
              >
                <span>CLAIM 15% OFF • FROM ₹195</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => scrollTo('reviews')}
                className="w-full sm:w-auto px-6 py-4 rounded-full bg-neutral-100 hover:bg-neutral-200 dark:bg-white/[0.06] dark:hover:bg-white/10 text-neutral-800 dark:text-neutral-200 font-semibold text-xs tracking-wide transition-all border border-neutral-200 dark:border-white/10 cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>Read 21 Reviews</span>
                <span className="text-amber-500 font-bold">★ 4.9</span>
              </button>
            </div>

            {/* Verified Backer Social Proof Bar */}
            <div className="flex items-center justify-center sm:justify-start gap-3 pt-1 text-xs text-neutral-500 dark:text-neutral-400">
              <div className="flex items-center text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="font-semibold text-neutral-800 dark:text-neutral-200">
                4.9 / 5.0
              </span>
              <span>•</span>
              <span>21 verified Indian buyers</span>
              <span>•</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-medium">Free Delivery</span>
            </div>

          </div>

          {/* Right Column: Clean, Elegant Product Showcase Card */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative w-full max-w-sm p-7 rounded-3xl bg-white dark:bg-[#13161F] border border-neutral-200/90 dark:border-white/10 shadow-[0_10px_35px_rgba(0,0,0,0.05)] transition-all">
              
              {/* Product Badge */}
              <div className="flex items-center justify-between pb-4 border-b border-neutral-100 dark:border-white/5 text-xs font-semibold">
                <span className="text-neutral-500 dark:text-neutral-400">
                  Starter Pack or Best Value 10-Pack
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 font-bold text-[10.5px]">
                  15% OFF NOW
                </span>
              </div>

              {/* Product Visual */}
              <div className="py-6 flex items-center justify-center">
                <img
                  src="/brand/kaffs-pack-10.png"
                  alt="KAFF'S Energy Oral Caffeine Strip Pack"
                  className="w-48 sm:w-56 h-auto object-contain drop-shadow-xl hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Flavor & Features Mini Strip */}
              <div className="space-y-3 pt-4 border-t border-neutral-100 dark:border-white/5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-neutral-900 dark:text-white">
                    Available in 2 Fresh Flavors
                  </span>
                  <span className="text-[11px] text-neutral-500">
                    40mg Caffeine / strip
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-neutral-50 dark:bg-white/[0.04] border border-neutral-200/80 dark:border-white/5 text-center">
                    <span className="font-bold block text-neutral-800 dark:text-neutral-200">❄️ Cool Mint</span>
                    <span className="text-[10px] text-neutral-500">Crisp peppermint</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-neutral-50 dark:bg-white/[0.04] border border-neutral-200/80 dark:border-white/5 text-center">
                    <span className="font-bold block text-neutral-800 dark:text-neutral-200">☕ Coffee Clash</span>
                    <span className="text-[10px] text-neutral-500">Dark roast espresso</span>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between text-[11px] text-neutral-500 dark:text-neutral-400 font-medium">
                  <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                    <Check className="w-3.5 h-3.5" /> Dissolves in 30s
                  </span>
                  <span>•</span>
                  <span>0 Sugar • 0 Calories</span>
                  <span>•</span>
                  <span>FSSAI Certified</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>

    </section>
  );
}
