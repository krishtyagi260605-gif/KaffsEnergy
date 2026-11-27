import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingBag, Check } from './Icons';

function ProductCard({ sku, onAddToCart, isFeatured }) {
  const [selectedFlavor, setSelectedFlavor] = useState('Cool Mint');

  const currentImage = selectedFlavor === 'Coffee Clash' ? (sku.coffeeImage || sku.image) : sku.image;

  return (
    <div
      className={`rounded-3xl p-6 sm:p-8 md:p-10 flex flex-col justify-between relative transition-all duration-300 ${
        isFeatured
          ? 'bg-white dark:bg-[#131620] border-2 border-neutral-900 dark:border-white/30 shadow-xl'
          : 'bg-white dark:bg-[#131620] border border-neutral-200 dark:border-white/10 shadow-sm hover:shadow-md'
      }`}
    >
      {/* Best Value / SKU Badge */}
      {sku.badge && (
        <div className="absolute top-5 right-5 sm:top-7 sm:right-7 z-20">
          <span
            className={`text-xs font-bold tracking-wider uppercase px-3 py-1 rounded-full shadow-xs ${
              isFeatured
                ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950'
                : 'bg-neutral-100 text-neutral-700 dark:bg-white/10 dark:text-neutral-300 border border-neutral-200 dark:border-white/15'
            }`}
          >
            {sku.badge}
          </span>
        </div>
      )}

      {/* Card Header Info */}
      <div className="space-y-1.5 pr-20 sm:pr-0">
        <h3 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
          {sku.title}
        </h3>
        <p className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
          {sku.strips} Fast-Dissolving Strips • 40mg Caffeine Per Strip
        </p>
      </div>

      {/* Product Packaging Render */}
      <div className="my-6 sm:my-8 flex items-center justify-center relative">
        <div className="w-full max-w-[210px] sm:max-w-[240px] aspect-[4/5] flex items-center justify-center rounded-2xl overflow-hidden transition-all duration-500">
          <img
            key={`${sku.id}-${selectedFlavor}`}
            src={currentImage}
            alt={`${sku.title} - ${selectedFlavor}`}
            className="w-full h-full object-contain filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.12)] dark:drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)] hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </div>
      </div>

      {/* Flavor Selection */}
      <div className="space-y-2.5 pt-4 border-t border-neutral-100 dark:border-white/[0.08]">
        <div className="flex items-center justify-between text-xs">
          <span className="text-neutral-500 dark:text-neutral-400 font-medium">Select Flavor:</span>
          <span className="font-bold text-neutral-900 dark:text-white">
            {selectedFlavor}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setSelectedFlavor('Cool Mint')}
            className={`py-3 px-3 rounded-2xl border text-xs font-semibold tracking-wide transition-all flex flex-col items-center justify-center gap-0.5 cursor-pointer active:scale-95 ${
              selectedFlavor === 'Cool Mint'
                ? 'bg-neutral-100 dark:bg-white/10 text-neutral-900 dark:text-white border-neutral-400 dark:border-white/40 shadow-xs'
                : 'bg-neutral-50 dark:bg-white/[0.02] border-neutral-200 dark:border-white/10 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
            }`}
          >
            <span className="flex items-center gap-1 font-bold">❄️ Cool Mint</span>
            <span className="text-[10px] opacity-75 font-normal">Arctic peppermint</span>
          </button>

          <button
            type="button"
            onClick={() => setSelectedFlavor('Coffee Clash')}
            className={`py-3 px-3 rounded-2xl border text-xs font-semibold tracking-wide transition-all flex flex-col items-center justify-center gap-0.5 cursor-pointer active:scale-95 ${
              selectedFlavor === 'Coffee Clash'
                ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 border-amber-300 dark:border-amber-500/40 shadow-xs'
                : 'bg-neutral-50 dark:bg-white/[0.02] border-neutral-200 dark:border-white/10 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
            }`}
          >
            <span className="flex items-center gap-1 font-bold">☕ Coffee Clash</span>
            <span className="text-[10px] opacity-75 font-normal">Dark roast espresso</span>
          </button>
        </div>
      </div>

      {/* Price & CTA */}
      <div className="space-y-3 pt-5">
        <div className="flex items-baseline justify-between">
          <div className="flex items-baseline gap-2.5">
            <span className="text-3xl sm:text-4xl font-black text-neutral-900 dark:text-white">
              ₹{sku.salePrice}
            </span>
            <span className="text-base text-neutral-400 line-through font-medium">
              ₹{sku.price}
            </span>
            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 px-2.5 py-0.5 rounded-full">
              15% OFF
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400 font-medium">
          <span>{sku.saleUnitPrice}</span>
          <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
            <Check className="w-3.5 h-3.5" /> Free Pan-India Delivery
          </span>
        </div>

        <button
          onClick={() => onAddToCart(sku, selectedFlavor)}
          className={`w-full py-4 rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer active:scale-95 shadow-md ${
            isFeatured
              ? 'bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200'
              : 'bg-neutral-800 text-white hover:bg-neutral-700 dark:bg-white/15 dark:text-white dark:hover:bg-white/25 border border-transparent'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>ADD TO BAG • ₹{sku.salePrice}</span>
        </button>
      </div>

    </div>
  );
}

export default function ProductShowcase() {
  const { addToCart, setIsCartOpen } = useCart();

  const skus = [
    {
      id: 'kaffs-5',
      title: 'Starter Pack (5 Strips)',
      price: 229,
      salePrice: 195,
      strips: 5,
      unitPrice: '₹45.80 / strip',
      saleUnitPrice: '₹39.00 / strip',
      badge: 'STARTER PACK',
      image: '/brand/kaffs-pack-5.png',
      coffeeImage: '/brand/kaffs-pack-5-coffee.jpg',
      isFeatured: false,
    },
    {
      id: 'kaffs-10',
      title: 'Power Pack (10 Strips)',
      price: 399,
      salePrice: 339,
      strips: 10,
      unitPrice: '₹39.90 / strip',
      saleUnitPrice: '₹33.90 / strip',
      badge: 'BEST VALUE',
      image: '/brand/kaffs-pack-10.png',
      coffeeImage: '/brand/kaffs-pack-10-coffee.jpg',
      isFeatured: true,
    },
  ];

  const handleAdd = (sku, selectedFlavor) => {
    addToCart(
      {
        id: sku.id,
        name: "KAFF'S energy",
        caffeine: '40mg',
        badge: sku.badge,
        color: selectedFlavor === 'Coffee Clash' ? 'amber' : 'cyan',
      },
      sku.strips,
      selectedFlavor || 'Cool Mint',
      sku.price
    );
    setIsCartOpen(true);
  };

  return (
    <section id="shop" className="py-20 sm:py-28 bg-[#FAFAFA] dark:bg-[#0B0D12] text-neutral-900 dark:text-neutral-100 border-t border-neutral-200/80 dark:border-white/[0.08] transition-colors duration-200">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full bg-neutral-200/60 dark:bg-white/10 text-neutral-800 dark:text-neutral-200">
            <span>🖤</span>
            <span>Early Black Friday Deal — Flat 15% OFF</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
            Choose Your Pack
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            15% discount applied automatically at checkout. Free shipping across India. Dispatches in 2–3 weeks.
          </p>
        </div>

        {/* Two Product Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {skus.map((sku) => (
            <ProductCard
              key={sku.id}
              sku={sku}
              onAddToCart={handleAdd}
              isFeatured={sku.isFeatured}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
