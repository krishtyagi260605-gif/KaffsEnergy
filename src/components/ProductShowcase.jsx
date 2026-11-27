import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingBag, Check } from './Icons';

function ProductCard({ sku, onAddToCart, isFeatured }) {
  const [selectedFlavor, setSelectedFlavor] = useState('Cool Mint');
  const currentImage =
    selectedFlavor === 'Coffee Clash' ? sku.coffeeImage : sku.image;

  return (
    <div
      className={`rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-200 bg-white dark:bg-[#0F1722] ${
        isFeatured
          ? 'border-2 border-[#0E92B2] dark:border-[#4AD0EE]/70 shadow-lg'
          : 'border border-slate-200 dark:border-white/10 shadow-sm'
      }`}
    >
      {/* Seamless Obsidian Studio Frame Matched to Packaging Backdrop */}
      <div className="relative h-72 sm:h-80 w-full bg-[#030509] flex items-center justify-center overflow-hidden border-b border-black/10 dark:border-white/10">
        <img
          key={`${sku.id}-${selectedFlavor}`}
          src={currentImage}
          alt={`${sku.title} - ${selectedFlavor}`}
          className={`w-full h-full object-contain transition-transform duration-500 hover:scale-[1.03] ${
            sku.id === 'kaffs-10' && selectedFlavor === 'Cool Mint'
              ? 'scale-[1.05] translate-y-1.5'
              : ''
          }`}
          loading="lazy"
        />

        {/* Smooth edge fade so packaging photos melt cleanly into the studio container */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030509] via-transparent to-[#030509]/35" />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#030509] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#030509] to-transparent" />

        {/* Clear Price / Pack Pills */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
          <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/15">
            {sku.strips} Strips • 40mg Each
          </span>

          <span
            className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
              isFeatured
                ? 'bg-[#4AD0EE] text-[#0A121C]'
                : 'bg-white text-[#0A121C]'
            }`}
          >
            {sku.badge}
          </span>
        </div>
      </div>

      {/* Clean Details & Controls Area */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
        <div className="space-y-4">
          {/* Title & Pricing */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0A121C] dark:text-white tracking-tight">
                {sku.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                {sku.saleUnitPrice} • Free Pan-India Shipping
              </p>
            </div>

            <div className="text-right shrink-0">
              <div className="flex items-baseline justify-end gap-2">
                <span className="text-xs text-slate-400 line-through">₹{sku.price}</span>
                <span className="text-2xl sm:text-3xl font-black text-[#0A121C] dark:text-white">
                  ₹{sku.salePrice}
                </span>
              </div>
              <span className="inline-block text-[10px] font-bold text-[#0C8BA8] dark:text-[#4AD0EE]">
                15% Early Black Friday OFF
              </span>
            </div>
          </div>

          {/* Flavor Selector */}
          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-white/[0.08]">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500 dark:text-slate-400 font-medium">Choose Flavor</span>
              <span className="font-bold text-[#0A121C] dark:text-white">{selectedFlavor}</span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedFlavor('Cool Mint')}
                className={`py-2.5 px-3 rounded-xl border text-xs font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 ${
                  selectedFlavor === 'Cool Mint'
                    ? 'bg-[#4AD0EE]/15 dark:bg-[#4AD0EE]/15 text-[#096F88] dark:text-[#4AD0EE] border-[#0E92B2] dark:border-[#4AD0EE]'
                    : 'bg-slate-50 dark:bg-white/[0.03] border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#24BFE0]" />
                <span>Cool Mint</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedFlavor('Coffee Clash')}
                className={`py-2.5 px-3 rounded-xl border text-xs font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 ${
                  selectedFlavor === 'Coffee Clash'
                    ? 'bg-amber-50 dark:bg-amber-500/15 text-amber-900 dark:text-amber-300 border-amber-500 dark:border-amber-400'
                    : 'bg-slate-50 dark:bg-white/[0.03] border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-full bg-amber-600" />
                <span>Coffee Clash</span>
              </button>
            </div>
          </div>
        </div>

        {/* Add to Bag Button */}
        <div className="space-y-2.5 pt-1">
          <button
            onClick={() => onAddToCart(sku, selectedFlavor)}
            className={`w-full py-3.5 rounded-full font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 shadow-sm ${
              isFeatured
                ? 'bg-[#0A121C] text-white hover:bg-[#172436] dark:bg-[#4AD0EE] dark:text-[#0A121C] dark:hover:bg-[#6ad9f2]'
                : 'bg-[#0A121C] text-white hover:bg-[#172436] dark:bg-white dark:text-[#0A121C] dark:hover:bg-slate-200'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Add {selectedFlavor} to Bag — ₹{sku.salePrice}</span>
          </button>

          <div className="flex items-center justify-center gap-4 text-[11px] text-slate-500 dark:text-slate-400 font-medium">
            <span className="flex items-center gap-1">
              <Check className="w-3.5 h-3.5 text-[#0E92B2] dark:text-[#4AD0EE]" />
              Zero Sugar
            </span>
            <span>•</span>
            <span>Dispatches in 2–3 weeks</span>
          </div>
        </div>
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
    <section
      id="shop"
      className="scroll-mt-24 py-14 sm:py-20 px-4 sm:px-6 bg-[#F7F9FB] dark:bg-[#080D14] text-[#0A121C] dark:text-slate-100 border-t border-slate-200/80 dark:border-white/[0.08] transition-colors duration-200"
    >
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="text-center space-y-2.5 max-w-xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0E92B2] dark:text-[#4AD0EE]">
            Early Black Friday • 15% OFF Applied Automatically
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0A121C] dark:text-white">
            Pick Your Pack & Flavor
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Free delivery across India. Have a founder voucher? Apply it inside the bag.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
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
