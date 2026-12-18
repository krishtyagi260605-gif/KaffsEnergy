import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import {
  PACKAGING_FORMATS,
  PACK_10_MRP,
  PACK_10_SALE_PRICE,
  PACK_10_STRIPS,
} from '../data/packaging';
import { ShoppingBag, Check } from './Icons';

function FlavorOrderCard({ flavor, accentHex, tagText, description, onAdd }) {
  const cardboardImg = PACKAGING_FORMATS[0].images[flavor];
  const tinImg = PACKAGING_FORMATS[1].images[flavor];
  const isCoffee = flavor === 'Coffee Clash';

  return (
    <div className="rounded-3xl bg-[#F5F7FA] dark:bg-[#0F1722] border border-slate-200/70 dark:border-white/[0.08] p-6 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:border-slate-300 dark:hover:border-white/20">
      {/* Header Row */}
      <div className="flex items-center justify-between text-xs mb-2">
        <span className="font-semibold text-slate-500 dark:text-slate-400">
          {PACK_10_STRIPS} Strips • 40mg each
        </span>
        <span
          className="text-[11px] font-bold px-2.5 py-0.5 rounded-full text-white"
          style={{ backgroundColor: accentHex }}
        >
          {tagText}
        </span>
      </div>

      {/* Both Packaging Boxes Displayed Side By Side */}
      <div className="my-5 grid grid-cols-2 gap-3 items-end">
        <div className="flex flex-col items-center space-y-2">
          <div className="h-40 sm:h-48 w-full flex items-center justify-center">
            <img
              src={cardboardImg}
              alt={`${flavor} 350 GSM Pocket Box`}
              className="h-full w-auto object-contain drop-shadow-[0_14px_18px_rgba(10,18,28,0.16)] dark:drop-shadow-[0_16px_24px_rgba(0,0,0,0.65)] transition-transform duration-300 hover:scale-105"
              loading="lazy"
            />
          </div>
          <span className="text-[10.5px] font-semibold text-slate-600 dark:text-slate-300 text-center">
            350 GSM Box (Now Shipping)
          </span>
        </div>

        <div className="flex flex-col items-center space-y-2">
          <div className="h-40 sm:h-48 w-full flex items-center justify-center">
            <img
              src={tinImg}
              alt={`${flavor} Slide-Top Metal Tin`}
              className="h-full w-auto object-contain drop-shadow-[0_14px_18px_rgba(10,18,28,0.16)] dark:drop-shadow-[0_16px_24px_rgba(0,0,0,0.65)] transition-transform duration-300 hover:scale-105"
              loading="lazy"
            />
          </div>
          <span className="text-[10.5px] font-semibold text-slate-500 dark:text-slate-400 text-center">
            Metal Slider Tin (Next Batch)
          </span>
        </div>
      </div>

      {/* Details & Pricing (Pack of 10 Only — ₹375) */}
      <div className="space-y-4 pt-3 border-t border-slate-200/70 dark:border-white/[0.08]">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-[#0A121C] dark:text-white">
              KAFF'S {flavor}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">{description}</p>
          </div>

          <div className="text-right shrink-0">
            <div className="flex items-baseline justify-end gap-2">
              <span className="text-xs text-slate-400 line-through">₹{PACK_10_MRP}</span>
              <span className="text-2xl font-extrabold text-[#0A121C] dark:text-white">
                ₹{PACK_10_SALE_PRICE}
              </span>
            </div>
            <span
              className={`text-[11px] font-semibold ${
                isCoffee
                  ? 'text-[#6D482D] dark:text-amber-400'
                  : 'text-[#1F8E6B] dark:text-[#54C29F]'
              }`}
            >
              20% OFF • ₹37.50 / strip
            </span>
          </div>
        </div>

        <button
          onClick={() => onAdd(flavor)}
          className="w-full py-3.5 rounded-full font-bold text-xs text-white transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 shadow-xs"
          style={{
            backgroundColor: isCoffee ? '#6D482D' : '#0A121C',
          }}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Add Pack of 10 to Bag — ₹{PACK_10_SALE_PRICE}</span>
        </button>

        <div className="flex items-center justify-center gap-3 text-[11px] text-slate-500 dark:text-slate-400 font-medium">
          <span className="inline-flex items-center gap-1">
            <Check className="w-3.5 h-3.5 text-[#1F8E6B] dark:text-[#54C29F]" />
            0g Sugar
          </span>
          <span>•</span>
          <span>Free Pan-India Shipping</span>
        </div>
      </div>
    </div>
  );
}

export default function ProductShowcase() {
  const { addToCart, setIsCartOpen } = useCart();
  const [compareFlavor, setCompareFlavor] = useState('Cool Mint');

  const handleAdd = (flavor) => {
    addToCart(
      {
        id: flavor === 'Coffee Clash' ? 'kaffs-10-coffee' : 'kaffs-10-mint',
        name: "KAFF'S energy",
        caffeine: '40mg',
        badge: '10 Strips Pack',
        color: flavor === 'Coffee Clash' ? 'brown' : 'mint',
      },
      PACK_10_STRIPS,
      flavor,
      PACK_10_MRP
    );
    setIsCartOpen(true);
  };

  return (
    <section
      id="shop"
      className="scroll-mt-24 py-14 sm:py-20 px-4 sm:px-6 bg-white dark:bg-[#080D14] text-[#0A121C] dark:text-slate-100 border-t border-slate-200/70 dark:border-white/[0.08] transition-colors duration-200"
    >
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Main Shop Header */}
        <div className="text-center space-y-2.5 max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1F8E6B] dark:text-[#54C29F]">
            Shop Pack of 10 • MRP ₹{PACK_10_MRP} → ₹{PACK_10_SALE_PRICE}
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0A121C] dark:text-white">
            Choose your flavor — 10 Strips Pack
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Batch 001 ships in our crisp 350 GSM pocket box and upgrades to the reusable slide-top metal tin later—exact same 10 strips, formula, print, and colors.
          </p>
        </div>

        {/* Side-by-Side 2 Flavor Order Cards (Each displaying Both Packaging Types Side by Side) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          <FlavorOrderCard
            flavor="Cool Mint"
            accentHex="#2B9B76"
            tagText="Seafoam Mint • 10 Strips"
            description="Fresh peppermint taste • 40mg caffeine + L-theanine"
            onAdd={handleAdd}
          />
          <FlavorOrderCard
            flavor="Coffee Clash"
            accentHex="#6D482D"
            tagText="Coffee Roast • 10 Strips"
            description="Rich roasted flavor • 40mg caffeine + L-theanine"
            onAdd={handleAdd}
          />
        </div>

        {/* Dedicated Side-by-Side Packaging Spec Showcase (350 GSM Box vs Slide-Top Steel Tin) */}
        <div className="rounded-3xl bg-[#F5F7FA] dark:bg-[#0F1722] border border-slate-200/70 dark:border-white/[0.08] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/70 dark:border-white/[0.08] pb-5">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#1F8E6B] dark:text-[#54C29F]">
                Two Packaging Formats • Same Print & Formula
              </span>
              <h3 className="text-lg sm:text-2xl font-extrabold text-[#0A121C] dark:text-white mt-0.5">
                350 GSM Pocket Box & Slide-Top Metal Tin
              </h3>
            </div>

            {/* Flavor Switcher for Side-by-Side View */}
            <div className="inline-flex items-center gap-1 bg-white dark:bg-white/[0.06] p-1 rounded-full border border-slate-200/80 dark:border-white/10 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setCompareFlavor('Cool Mint')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                  compareFlavor === 'Cool Mint'
                    ? 'bg-[#54C29F] text-[#0A121C] font-bold'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-current opacity-80" />
                <span>Cool Mint</span>
              </button>
              <button
                type="button"
                onClick={() => setCompareFlavor('Coffee Clash')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                  compareFlavor === 'Coffee Clash'
                    ? 'bg-[#6D482D] text-white font-bold'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-current opacity-80" />
                <span>Coffee Clash</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PACKAGING_FORMATS.map((pkg) => (
              <div
                key={pkg.id}
                className="rounded-2xl bg-white dark:bg-[#0B111A] border border-slate-200/70 dark:border-white/[0.08] p-5 sm:p-6 flex flex-col justify-between space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h4 className="text-base font-bold text-[#0A121C] dark:text-white">
                      {pkg.label}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {pkg.dimensions} • {pkg.finish}
                    </p>
                  </div>
                  <span
                    className={`text-[10.5px] font-bold px-2.5 py-1 rounded-full shrink-0 ${
                      pkg.active
                        ? 'bg-[#54C29F]/20 text-[#1B7F60] dark:text-[#54C29F]'
                        : 'bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {pkg.status}
                  </span>
                </div>

                <div className="h-44 sm:h-52 flex items-center justify-center py-2">
                  <img
                    key={`${pkg.id}-${compareFlavor}`}
                    src={pkg.images[compareFlavor]}
                    alt={`${compareFlavor} ${pkg.label}`}
                    className="animate-kaffs-enter h-full w-auto object-contain drop-shadow-[0_14px_20px_rgba(10,18,28,0.16)]"
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
